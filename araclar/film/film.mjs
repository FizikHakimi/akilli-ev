// Filmin karelerini çizer: node film.mjs <dil> <sahne> <klasör> [an,an,...]
// Yapılmış siteyi (dist) ve film sayfasını tek adresten sunar; saat Playwright'ın sahte saatidir, kareler hep aynı çıkar.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(process.env.MODULLER || import.meta.url)('playwright');
const [, , dil, no, klasor, anlar] = process.argv, FPS = 25, D = process.env.DIST || 'dist', burasi = path.dirname(new URL(import.meta.url).pathname);
const tur = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', jpg: 'image/jpeg', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', avif: 'image/avif' };
const sunucu = http.createServer((i, c) => { let y = decodeURIComponent(i.url.split('?')[0]); if (y.endsWith('/')) y += 'index.html'; const f = y.startsWith('/film/') ? path.join(burasi, y.slice(6)) : path.join(D, y); fs.readFile(f, (h, v) => { if (h) { c.writeHead(404); return c.end(); } c.writeHead(200, { 'content-type': tur[f.split('.').pop()] || 'application/octet-stream' }); c.end(v); }); });
await new Promise((r) => sunucu.listen(0, r)); const U = `http://localhost:${sunucu.address().port}`;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--disable-gpu', '--headless=new', '--font-render-hinting=none'] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5, locale: dil })).newPage();
p.on('pageerror', (e) => console.log('HATA', dil, no, e.message));
await p.clock.install({ time: new Date('2026-12-27T19:45:00') });
const adim = async (ms) => { await p.clock.runFor(ms); };
if (no === '6') { // listede iki ürünle açılsın
  await p.goto(U + (dil === 'en' ? '/en/products/' : '/urunler/')); await p.evaluate(() => [...document.querySelectorAll('.kart[data-tur=guvenlik] [data-liste]')].slice(0, 2).forEach((x) => x.click()));
}
await p.goto(`${U}/film/film.html?dil=${dil}&s=${no}`); await p.evaluate(() => kur());
for (let i = 0; i < 20; i++) { await adim(200); await new Promise((r) => setTimeout(r, 60)); }
await p.evaluate(() => hazir()); await p.evaluate(() => s.bas()); for (let i = 0; i < 12; i++) { await adim(400); await p.evaluate(() => animler(0, true)); await new Promise((r) => setTimeout(r, 40)); }
await p.evaluate(() => document.querySelectorAll('iframe').forEach((f) => f.contentDocument.querySelector('.ada')?.classList.remove('acik')));
const N = Math.round(await p.evaluate(() => SURE) * FPS), sec = anlar && new Set(anlar.split(',').map((x) => Math.round(x * FPS)));
fs.mkdirSync(klasor, { recursive: true });
for (let i = 0; i < N; i++) {
  await adim(1000 / FPS); await p.evaluate((t) => { ciz(t); animler(t); }, i / FPS); await adim(1);
  if (!sec || sec.has(i)) await p.screenshot({ path: `${klasor}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 });
}
await b.close(); sunucu.close();
