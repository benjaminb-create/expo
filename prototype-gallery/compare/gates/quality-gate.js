/* ORIGIN WITHIN quality gate (phase 6, 11 Dec 2026).
 * Before every publish: one screenshot per key page (visual regression against a baseline), an axe scan (WCAG 2.1 A/AA),
 * a sideways-scroll check and a list of tap targets under 44 px. jsdom specs cannot see CSS; this does.
 *
 * Usage (from a folder where playwright, axe-core, pixelmatch and pngjs resolve):
 *   GATE_EMAIL=... GATE_PW=... node quality-gate.js <previewUrl> <outDir> [baselineDir]
 * The password is read from the environment only; never commit it.
 * Exit code 1 when an axe violation of impact "serious"/"critical" or a sideways scroll is found. */
const fs = require('fs'),
  path = require('path');
const { chromium } = require('playwright');
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch');

const SIGNED_OUT = ['/start', '/account', '/account-create'];
const SIGNED_IN = [
  '/',
  '/arrive',
  '/programmes',
  '/kompasset',
  '/orion',
  '/support',
  '/membership',
  '/clarity-preview',
  '/family-relationships',
  '/account',
];
const name = (tag, p) => tag + (p === '/' ? '-home' : p.replace(/[/?=&]+/g, '-'));

(async () => {
  const [, , url, outDir, baseDir] = process.argv;
  const email = process.env.GATE_EMAIL,
    pw = process.env.GATE_PW;
  if (!url || !outDir || !email || !pw) {
    console.error(
      'Usage: GATE_EMAIL=.. GATE_PW=.. node quality-gate.js <previewUrl> <outDir> [baselineDir]'
    );
    process.exit(2);
  }
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const mk = async () => {
    const ctx = await b.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    return ctx.newPage();
  };
  const go = (p, x) =>
    p.evaluate((x) => {
      history.pushState({}, '', x);
      dispatchEvent(new PopStateEvent('popstate'));
    }, x);
  const report = [];
  const check = async (p, tag, route) => {
    await go(p, route);
    await p.waitForTimeout(7000);
    const file = path.join(outDir, name(tag, route) + '.png');
    await p.screenshot({ path: file });
    await p.evaluate(axeSource);
    const axe = await p.evaluate(async () => {
      const r = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      });
      return r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        help: v.help,
        targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
      }));
    });
    const layout = await p.evaluate(() => {
      const de = document.documentElement;
      const small = [...document.querySelectorAll('a,button,[role=button],input,select,textarea')]
        .filter((e) => {
          const r = e.getBoundingClientRect(),
            s = getComputedStyle(e);
          return (
            r.width > 0 &&
            r.height > 0 &&
            s.visibility !== 'hidden' &&
            r.bottom > 0 &&
            r.top < innerHeight &&
            (r.width < 44 || r.height < 44) &&
            !e.closest('[aria-hidden=true]')
          );
        })
        .slice(0, 8)
        .map((e) => {
          const r = e.getBoundingClientRect();
          return `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`;
        });
      return {
        sideways: de.scrollWidth > de.clientWidth + 1,
        scrollWidth: de.scrollWidth,
        smallTargets: small,
      };
    });
    let diff = null;
    if (baseDir && fs.existsSync(path.join(baseDir, path.basename(file)))) {
      const A = PNG.sync.read(fs.readFileSync(path.join(baseDir, path.basename(file)))),
        B = PNG.sync.read(fs.readFileSync(file));
      if (A.width === B.width && A.height === B.height) {
        const out = new PNG({ width: A.width, height: A.height });
        const n = pixelmatch(A.data, B.data, out.data, A.width, A.height, { threshold: 0.15 });
        diff = Math.round((n / (A.width * A.height)) * 1000) / 10;
        if (diff > 0.5) fs.writeFileSync(file.replace(/\.png$/, '.diff.png'), PNG.sync.write(out));
      } else diff = 'size changed';
    }
    const row = { page: tag + ' ' + route, axe, ...layout, diffPercent: diff };
    report.push(row);
    console.log(
      `${row.page}: axe ${axe.length} (${axe.map((v) => v.id + ':' + v.impact + 'x' + v.nodes).join(', ') || 'clean'}) | sideways ${layout.sideways} | small targets ${layout.smallTargets.length} | diff ${diff ?? 'no baseline'}`
    );
  };
  const out = await mk();
  await out.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await out.waitForTimeout(20000);
  await out
    .getByRole('button', { name: 'Reject' })
    .click()
    .catch(() => {});
  for (const r of SIGNED_OUT) await check(out, 'out', r);
  await out.context().close();
  const p = await mk();
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await go(p, '/account');
  await p.waitForTimeout(20000);
  await p
    .getByRole('button', { name: 'Reject' })
    .click()
    .catch(() => {});
  await p.waitForTimeout(800);
  await p.locator('input[type=email]').fill(email);
  await p.locator('input[type=password]').fill(pw);
  await p.locator('form button[type=submit]').first().click();
  await p.waitForTimeout(10000);
  for (const r of SIGNED_IN) await check(p, 'in', r);
  await b.close();
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1));
  const blocking = report.filter(
    (r) => r.sideways || r.axe.some((v) => v.impact === 'serious' || v.impact === 'critical')
  );
  console.log(
    `\nGATE: ${blocking.length ? 'FAIL' : 'PASS'} — ${report.length} pages, ${blocking.length} blocking`
  );
  process.exit(blocking.length ? 1 : 0);
})().catch((e) => {
  console.error(e.message);
  process.exit(2);
});
