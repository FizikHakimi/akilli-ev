// Evin durumu tek yerde tutulur. Kumanda, telefon ve fotoğraf aynı duruma bakar:
// biri değişince hepsi birlikte güncellenir.
type Bolge = 't' | 'k' | 'p';
type Durum = { sahne: string; gun: number; perde: number; lamba: number; spot: number; led: number; bolge: Bolge[]; renk: string };
const sahneler: Record<string, Omit<Durum, 'sahne'>> = {
  sabah: { gun: 1, perde: 0, lamba: 0, spot: 0, led: 0, bolge: ['t', 'k'], renk: '92 204 107' },
  aksam: { gun: 0, perde: 1, lamba: 1, spot: 0.75, led: 0.42, bolge: ['t'], renk: '92 204 107' },
  film: { gun: 0, perde: 1, lamba: 0.12, spot: 0, led: 1, bolge: ['t', 'k', 'p'], renk: '70 120 255' },
  gece: { gun: 0, perde: 1, lamba: 0, spot: 0, led: 0.2, bolge: ['k'], renk: '255 150 60' },
};
const sira = Object.keys(sahneler);

document.querySelectorAll<HTMLElement>('[data-isik]').forEach((alan) => {
  const oda = alan.querySelector<HTMLElement>('[data-katman]')!;
  const hepsi = <T extends Element>(s: string) => [...alan.querySelectorAll<T>(s)];
  const durumYazi = alan.querySelector<HTMLElement>('[data-durum]')!;
  const ileti = alan.querySelector<HTMLElement>('[data-ileti]');
  const d: Durum = { sahne: 'aksam', ...structuredClone(sahneler.aksam) };

  // Katmanlar sayfa açıldıktan sonra iner, ilk görüntüyü bekletmez
  let hazir: Promise<unknown> | undefined;
  const indir = () => (hazir ??= Promise.all([
    ...hepsi<HTMLImageElement>('[data-katman] img[data-src]').map((i) => { if (i.dataset.set) i.srcset = i.dataset.set; i.src = i.dataset.src!; return i.decode().catch(() => {}); }),
    ...hepsi<HTMLElement>('[data-maske]').map((m) => { const i = new Image(); i.src = m.dataset.maske!; m.style.setProperty('--m', `url(${m.dataset.maske})`); return i.decode().catch(() => {}); }),
  ]));
  const sonra = () => setTimeout(indir, 1500);
  if (document.readyState === 'complete') sonra(); else addEventListener('load', sonra);

  const kareBekle = () => new Promise<void>((t) => requestAnimationFrame(() => requestAnimationFrame(() => t())));
  const yaz = async (surukle = false) => {
    // Denetimler hemen, fotoğraf katmanlar inince değişir
    hepsi<HTMLInputElement>('[data-sahne-sec]').forEach((r) => (r.checked = r.value === d.sahne));
    hepsi<HTMLElement>('.sahneler').forEach((s) => s.style.setProperty('--sira', String(sira.indexOf(d.sahne))));
    hepsi<HTMLInputElement>('[data-ayar]').forEach((i) => {
      const v = Math.round((i.dataset.ayar === 'perde' ? 1 - d.perde : d[i.dataset.ayar as 'lamba' | 'led']) * 100);
      i.value = String(v); i.style.setProperty('--v', `${v}%`); i.style.setProperty('--p', String(v / 100));
      const y = i.closest('label')!.querySelector('[data-yuzde]'); if (y) y.textContent = document.documentElement.lang === 'en' ? `${v}%` : `%${v}`;
    });
    hepsi('[data-bolge]').forEach((b) => b.setAttribute('aria-pressed', String(d.bolge.includes((b as HTMLElement).dataset.bolge as Bolge))));
    hepsi('[data-spot]').forEach((b) => b.setAttribute('aria-pressed', String(d.spot > 0)));
    hepsi<HTMLInputElement>('[data-renk]').forEach((r) => (r.checked = r.value === d.renk));
    alan.dataset.sahne = d.sahne; alan.style.setProperty('--ekran-renk', `rgb(${d.renk})`);
    await indir();
    if (!oda.classList.contains('canli')) { oda.classList.add('canli'); await kareBekle(); }
    oda.classList.toggle('surukle', surukle);
    const s = oda.style;
    for (const a of ['gun', 'perde', 'lamba', 'spot', 'led'] as const) s.setProperty(`--${a}`, String(d[a]));
    for (const b of ['t', 'k', 'p'] as const) s.setProperty(`--b${b}`, d.bolge.includes(b) ? '1' : '0');
    s.setProperty('--renk', `rgb(${d.renk})`);
  };

  // Telefonun üstündeki bildirim: ev ne yapıyorsa kısaca yazar
  let ilet = 0;
  const bildir = (y: string) => { if (!ileti) return; ileti.textContent = y; ileti.parentElement!.classList.add('acik'); clearTimeout(ilet); ilet = window.setTimeout(() => ileti.parentElement!.classList.remove('acik'), 2600); };

  const sahne = (ad: string) => {
    Object.assign(d, { sahne: ad }, structuredClone(sahneler[ad])); akis(false); yaz();
    const r = alan.querySelector<HTMLInputElement>(`[data-sahne-sec][value=${ad}]`)!;
    durumYazi.textContent = r.dataset.ozet!; bildir(r.dataset.ozet!);
    alan.dispatchEvent(new CustomEvent('sahne', { detail: ad }));
  };
  const akis = (ac: boolean) => { oda.classList.toggle('akis', ac); hepsi('[data-akis]').forEach((b) => b.setAttribute('aria-pressed', String(ac))); };

  hepsi<HTMLInputElement>('[data-sahne-sec]').forEach((r) => r.addEventListener('change', () => { oynat(false); sahne(r.value); }));
  hepsi<HTMLInputElement>('[data-ayar]').forEach((i) => i.addEventListener('input', () => {
    oynat(false);
    const v = Number(i.value) / 100, a = i.dataset.ayar as 'perde' | 'lamba' | 'led';
    if (a === 'perde') d.perde = 1 - v; else d[a] = v;
    // Gündüz lambayı ya da LED'i açmak akşama geçirir, yoksa ışığı görünmez
    if (a !== 'perde' && d.gun) { d.gun = 0; d.perde = 1; d.sahne = 'aksam'; yaz(); return; }
    yaz(true);
  }));
  hepsi<HTMLElement>('[data-bolge]').forEach((b) => b.addEventListener('click', () => {
    const z = b.dataset.bolge as Bolge;
    d.bolge = d.bolge.includes(z) ? d.bolge.filter((x) => x !== z) : [...d.bolge, z];
    if (d.bolge.length && d.led < 0.3) d.led = 0.8;
    d.gun = 0; if (d.sahne === 'sabah') { d.sahne = 'aksam'; d.perde = 1; }
    yaz(); bildir(`${b.dataset.ad}: ${d.bolge.includes(z) ? b.dataset.acik : b.dataset.kapali}`);
  }));
  hepsi<HTMLElement>('[data-spot]').forEach((b) => b.addEventListener('click', () => { d.spot = d.spot ? 0 : 0.85; d.gun = 0; if (d.sahne === 'sabah') { d.sahne = 'aksam'; d.perde = 1; } yaz(); }));
  hepsi<HTMLInputElement>('[data-renk]').forEach((r) => r.addEventListener('change', () => {
    akis(false); d.renk = r.value; d.led = Math.max(d.led, 0.75); d.gun = 0; if (!d.bolge.length) d.bolge = ['t', 'k'];
    if (d.sahne === 'sabah') { d.sahne = 'aksam'; d.perde = 1; }
    yaz();
  }));
  hepsi<HTMLElement>('[data-akis]').forEach((b) => b.addEventListener('click', () => {
    const ac = b.getAttribute('aria-pressed') !== 'true';
    if (ac) { d.gun = 0; d.led = Math.max(d.led, 0.8); d.bolge = ['t', 'k', 'p']; if (d.sahne === 'sabah') { d.sahne = 'film'; d.perde = 1; } yaz(); }
    akis(ac);
  }));
  hepsi<HTMLButtonElement>('[data-yon]').forEach((b) => b.addEventListener('click', () => { oynat(false); sahne(sira[(sira.indexOf(d.sahne) + Number(b.dataset.yon) + sira.length) % sira.length]); }));

  // Günü oynat: sabahtan geceye dört sahne art arda
  let saat = 0;
  const oynat = (ac: boolean) => {
    clearInterval(saat);
    hepsi<HTMLElement>('[data-oynat]').forEach((b) => { b.setAttribute('aria-pressed', String(ac)); });
    if (!ac) return;
    let n = 0; sahne(sira[0]);
    saat = window.setInterval(() => { if (++n >= sira.length) return oynat(false); sahne(sira[n]); }, 5000);
  };
  hepsi<HTMLElement>('[data-oynat]').forEach((b) => b.addEventListener('click', () => oynat(b.getAttribute('aria-pressed') !== 'true')));

  // Telefon
  const telefon = alan.querySelector<HTMLElement>('[data-telefon]');
  const dugme = alan.querySelector<HTMLButtonElement>('[data-telefon-ac]');
  if (telefon && dugme) {
    const ac = (v: boolean) => { telefon.classList.toggle('acik', v); dugme.setAttribute('aria-expanded', String(v)); if (v) indir(); };
    dugme.addEventListener('click', () => { const v = dugme.getAttribute('aria-expanded') !== 'true'; ac(v); if (v) setTimeout(() => telefon.focus({ preventScroll: true }), 60); /* önce görünür olmalı */ if (v && matchMedia('(max-width: 59.99rem)').matches) alan.scrollIntoView({ block: 'start' }); });
    telefon.querySelector('[data-telefon-kapat]')!.addEventListener('click', () => { ac(false); dugme.focus(); });
    telefon.addEventListener('keydown', (e) => { if (e.key === 'Escape' && getComputedStyle(dugme).display !== 'none') { ac(false); dugme.focus(); } });
    const saatYaz = () => { telefon.querySelector('time')!.textContent = new Date().toLocaleTimeString(document.documentElement.lang, { hour: '2-digit', minute: '2-digit', hour12: false }); };
    saatYaz(); setInterval(saatYaz, 20000);
  }
});
