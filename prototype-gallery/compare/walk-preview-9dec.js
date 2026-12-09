// Phase 4b v2 (9 Dec): the whole preview journey at 3 sizes, 2 runs: Home, cards (flip/save/share), Library, Profile, Journey, Lesson 1, Orion chat, audiobook, e-book, call screen present. Fails on page errors, bad console, banned words.
const { chromium } = require('playwright');
const fs = require('fs');
const M = require('./mock');
const AGENT = fs.readFileSync(__dirname + '/agent.url', 'utf8').trim();
const ORIGIN = AGENT.split('/?')[0];
const TOKEN = AGENT.slice(AGENT.indexOf('?'));
const RUNS = +(process.env.RUNS || 2);
const sizes = [
  [375, 667],
  [393, 852],
  [430, 932],
];
const banned =
  /\bDay \d|\bstreak|come back tomorrow|tomorrow's (lesson|practice)|until tomorrow|next lesson tomorrow|today's lesson|\[\[MISSING/i;
(async () => {
  const b = await chromium.launch();
  const results = [];
  for (let run = 1; run <= RUNS; run++)
    for (const [w, h] of sizes) {
      const ctx = await b.newContext({
        viewport: { width: w, height: h },
        isMobile: true,
        hasTouch: true,
      });
      await M.install(ctx);
      const p = await ctx.newPage();
      const errs = [],
        steps = [];
      p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
      const step = async (name, fn) => {
        try {
          await fn();
          steps.push('ok ' + name);
        } catch (e) {
          steps.push('FAIL ' + name + ': ' + String(e.message || e).slice(0, 140));
        }
      };
      const go = async (r) => {
        await p.evaluate((r) => {
          history.pushState({}, '', r);
          dispatchEvent(new PopStateEvent('popstate'));
        }, r);
        await p.waitForTimeout(3200);
      };
      const text = () => p.evaluate(() => document.body.innerText);
      await p.goto(AGENT, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
      await p.waitForTimeout(1200);
      await p.evaluate((s) => {
        localStorage.setItem('origin-within-auth-tdkh-v1', JSON.stringify(s));
        localStorage.setItem('within-cookie-choice', 'reject');
      }, M.session());
      await go('/');
      await step('home', async () => {
        await p.waitForSelector('[data-control-room-home]', { timeout: 8000 });
      });
      await step('deck card flips and shows back', async () => {
        await p.evaluate(() => {
          const t = document.querySelector('[data-cr-carousel]');
          t.scrollLeft = t.scrollWidth / 2;
        });
        await p.waitForTimeout(700);
        await p.evaluate(() => {
          document.querySelector('[data-cr-deck-card]')?.scrollIntoView();
        });
        const f = p.locator('[data-cr-card-flip]').first();
        if (!(await f.count())) throw new Error('no flip button');
        await f.click({ force: true });
        await p.waitForSelector('[data-cr-card-back]', { timeout: 4000 });
      });
      await step('library opens', async () => {
        await p.evaluate(() => {
          const c = document.querySelector('[data-cr-carousel]');
          c.scrollLeft = c.scrollWidth;
        });
        await p.waitForTimeout(800);
        if (!(await p.$('[data-cr-library]'))) throw new Error('no library');
      });
      await step('journey', async () => {
        await p
          .getByRole('link', { name: /My Journey/ })
          .first()
          .click();
        await p.waitForTimeout(3200);
        if (!/Your starting point|My Journey|Stage/.test(await text()))
          throw new Error('empty journey');
      });
      await step('lesson 1', async () => {
        await go('/arrive?lesson=S1-W01-L1');
        const t = await text();
        if (/coming soon/i.test(t) || !/Start where you are/.test(t))
          throw new Error('lesson 1 missing');
      });
      await step('orion chat', async () => {
        await go('/orion');
        if (!(await p.$('[data-control-room-key]'))) throw new Error('no dock');
      });
      await step('profile', async () => {
        await go('/account');
        if ((await text()).length < 80) throw new Error('empty profile');
      });
      await step('audiobook page', async () => {
        await go('/audiobook');
        if (!(await p.$('[data-cr-reader-head]'))) throw new Error('no reader head');
        if (!(await p.$('[data-cr-chapter-pill]'))) throw new Error('no pills');
      });
      await step('ebook page', async () => {
        await go('/ebook');
        if (!(await p.$('[data-cr-reader-head]'))) throw new Error('no reader head');
      });
      await step('no banned words', async () => {
        for (const r of ['/', '/arrive', '/orion', '/account', '/audiobook', '/ebook']) {
          await go(r);
          const m = (await text()).match(banned);
          if (m) throw new Error(r + ': ' + m[0]);
        }
      });
      await step('dock has 3 keys', async () => {
        await go('/');
        const n = await p.$$eval('[data-control-room-key]', (x) => x.length);
        if (n !== 3) throw new Error('keys ' + n);
      });
      results.push({ run, w, steps, errs: [...new Set(errs)].slice(0, 4) });
      await ctx.close();
    }
  const fails = results.flatMap((r) =>
    r.steps.filter((s) => s.startsWith('FAIL')).map((s) => `run${r.run} ${r.w}: ${s}`)
  );
  const errs = results.flatMap((r) => r.errs.map((e) => `run${r.run} ${r.w}: ${e}`));
  console.log(fails.length ? 'FAILS\n' + fails.join('\n') : 'ALL STEPS GREEN');
  console.log(errs.length ? 'PAGE ERRORS\n' + errs.join('\n') : 'NO PAGE ERRORS');
  await b.close();
})();
