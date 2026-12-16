/**
 * Generates public/og.png (1200×630), the preview image shown when the site is
 * shared on LinkedIn and other platforms. Text comes from src/data/profile.yaml.
 *
 * Usage: npm run og   (requires Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`)
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = fileURLToPath(new URL('..', import.meta.url));
const { main: profile } = parse(readFileSync(`${root}src/data/profile.yaml`, 'utf8'));
// Inlined as a data URL: pages opened with setContent() cannot load file:// URLs.
const font = `data:font/woff2;base64,${readFileSync(
  `${root}node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2`,
).toString('base64')}`;
const asDataUrl = (path) => `data:image/${path.split('.').pop()};base64,${readFileSync(`${root}public${path}`).toString('base64')}`;
const initials = profile.name
  .split(/\s+/)
  .map((p) => p[0])
  .join('')
  .toUpperCase();

const html = `<!doctype html><html><head><style>
@font-face { font-family: Jakarta; src: url('${font}') format('woff2'); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; font-family: Jakarta, sans-serif; color: #fff;
  background: linear-gradient(180deg, #0d3b37 0%, #121212 70%); display: flex; align-items: center; padding: 0 80px; gap: 64px; }
.avatar { flex: none; width: 260px; height: 260px; border-radius: 50%; display: grid; place-items: center;
  font-size: 104px; font-weight: 800; letter-spacing: -2px;
  background: radial-gradient(120% 90% at 0% 0%, rgb(255 255 255 / .18), transparent 55%), linear-gradient(135deg, #0f766e, #1e3a8a);
  box-shadow: 0 30px 60px rgb(0 0 0 / .45); }
.eyebrow { font-size: 22px; font-weight: 700; letter-spacing: 5px; text-transform: uppercase; color: #b3b3b3; }
h1 { font-size: 84px; font-weight: 800; letter-spacing: -2.5px; line-height: 1.05; margin-top: 12px; }
p { font-size: 30px; line-height: 1.4; margin-top: 22px; max-width: 700px; }
.pill { display: inline-block; margin-top: 30px; background: #2dd4bf; color: #042f2b; font-weight: 800; font-size: 24px; padding: 14px 28px; border-radius: 999px; }
</style></head><body>
${profile.photo ? `<img class="avatar" src="${asDataUrl(profile.photo)}" style="object-fit:cover">` : `<div class="avatar">${initials}</div>`}
<div>
  <div class="eyebrow">${profile.role}</div>
  <h1>${profile.name}</h1>
  <p>${profile.headline}</p>
  <div class="pill">${profile.availability}</div>
</div>
</body></html>`;

// require() (unlike import) also finds a globally installed Playwright via NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await browser.close();
console.log('public/og.png written');
