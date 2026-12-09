const { chromium } = require('playwright');
const fs = require('fs');
const M = require('./mock');
const AGENT = fs.readFileSync(__dirname + '/agent.url', 'utf8').trim();
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await M.install(ctx);
  const p = await ctx.newPage();
  await p.goto(AGENT, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(1200);
  await p.evaluate((s) => {
    localStorage.setItem('origin-within-auth-tdkh-v1', JSON.stringify(s));
    localStorage.setItem('within-cookie-choice', 'reject');
  }, M.session());
  for (const route of ['/arrive', '/account']) {
    await p.evaluate((r) => {
      history.pushState({}, '', r);
      dispatchEvent(new PopStateEvent('popstate'));
    }, route);
    await p.waitForTimeout(4000);
    console.log(
      route,
      JSON.stringify(
        await p.evaluate(() => {
          const out = [];
          for (const [x, y] of [
            [16, 300],
            [40, 300],
          ]) {
            const els = document
              .elementsFromPoint(x, y)
              .map((e) => {
                const cs = getComputedStyle(e),
                  r = e.getBoundingClientRect();
                return {
                  t: e.tagName.toLowerCase(),
                  c: (e.className && e.className.baseVal === undefined
                    ? String(e.className)
                    : ''
                  ).slice(0, 60),
                  bg: cs.backgroundColor,
                  bi: cs.backgroundImage.slice(0, 40),
                  op: cs.opacity,
                  l: Math.round(r.left),
                  w: Math.round(r.width),
                };
              })
              .filter((o) => o.bg !== 'rgba(0, 0, 0, 0)' || o.bi !== 'none');
            out.push({ x, els });
          }
          return out;
        })
      )
    );
  }
  await b.close();
})();
