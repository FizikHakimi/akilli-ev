// Cam efektinin iki eki: farenin altında parıltı ve cam kenarında ışık kırılması.
const kucukHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1) Parıltı ve hafif eğilme: farenin yerini CSS değişkenine yaz
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('.isilti, [data-egil]').forEach((k) => {
    k.addEventListener('pointermove', (e) => {
      const r = k.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      k.style.setProperty('--fx', `${x * 100}%`);
      k.style.setProperty('--fy', `${y * 100}%`);
      if (!kucukHareket && 'egil' in k.dataset) {
        k.style.setProperty('--ex', `${(0.5 - y) * 9}deg`);
        k.style.setProperty('--ey', `${(x - 0.5) * 11}deg`);
      }
    });
    k.addEventListener('pointerleave', () => { k.style.removeProperty('--ex'); k.style.removeProperty('--ey'); });
  });
}

// 2) Kırılma: camın kenarına yaklaşan pikseller içe doğru kayar, tıpkı kalın camdaki gibi.
//    Her panelin ölçüsüne göre bir yön haritası çizilir ve SVG filtresine verilir.
//    SVG filtreli arka planı bugün yalnız Chromium tarayıcılar çiziyor; diğerlerinde bulanık cam kalır.
const marka = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? [];
const chromium = marka.some((b) => b.brand === 'Chromium');
const genisEkran = matchMedia('(min-width: 60rem)').matches;
const NS = 'http://www.w3.org/2000/svg';

const harita = (w: number, h: number, yaricap: number, kenar: number) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!; const v = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    // yuvarlatılmış dikdörtgenin kenarına uzaklık ve dışa bakan yön
    const qx = Math.abs(x + 0.5 - w / 2) - (w / 2 - yaricap), qy = Math.abs(y + 0.5 - h / 2) - (h / 2 - yaricap);
    const kose = qx > 0 && qy > 0, uz = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
    const d = yaricap - (kose ? uz : Math.max(qx, qy));
    let nx = 0, ny = 0;
    if (kose) { nx = qx / uz; ny = qy / uz; } else if (qx > qy) nx = 1; else ny = 1;
    if (x < w / 2) nx = -nx; if (y < h / 2) ny = -ny;
    const t = Math.min(Math.max(d / kenar, 0), 1), guc = (1 - Math.sqrt(1 - (1 - t) ** 2)) * -1;
    const i = (y * w + x) * 4;
    v.data[i] = 128 + nx * guc * 127; v.data[i + 1] = 128 + ny * guc * 127; v.data[i + 2] = 128; v.data[i + 3] = 255;
  }
  g.putImageData(v, 0, 0);
  return c.toDataURL();
};

const kir = () => {
  const kok = document.createElementNS(NS, 'svg');
  kok.setAttribute('width', '0'); kok.setAttribute('height', '0'); kok.setAttribute('aria-hidden', 'true'); kok.style.position = 'absolute';
  document.body.append(kok);
  document.querySelectorAll<HTMLElement>('[data-kir]').forEach((el, n) => {
    const guc = Number(el.dataset.kir) || 60;
    const kur = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const yaricap = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const id = `kirilma-${n}`;
      kok.querySelector('#' + id)?.remove();
      const f = document.createElementNS(NS, 'filter');
      f.id = id; f.setAttribute('x', '0'); f.setAttribute('y', '0'); f.setAttribute('width', '100%'); f.setAttribute('height', '100%'); f.setAttribute('color-interpolation-filters', 'sRGB');
      f.innerHTML = `<feGaussianBlur in="SourceGraphic" stdDeviation="${el.dataset.bulanik ?? 7}" result="b"/><feImage href="${harita(w, h, yaricap, Math.min(38, h / 2.2))}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="h"/><feDisplacementMap in="b" in2="h" scale="${guc}" xChannelSelector="R" yChannelSelector="G"/>`;
      kok.append(f);
      el.style.setProperty('--kirilma', `url(#${id}) saturate(1.7)`);
    };
    let bekle = 0;
    new ResizeObserver(() => { clearTimeout(bekle); bekle = window.setTimeout(kur, 120); }).observe(el);
  });
};
if (chromium && genisEkran && !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
  const basla = () => (window.requestIdleCallback ?? setTimeout)(kir);
  if (document.readyState === 'complete') basla(); else addEventListener('load', basla);
}
