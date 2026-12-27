// Işık kumandası: sahne seçimi, lamba kısma ve şerit rengi, fotoğraf katmanlarının saydamlığını değiştirir.
type Ayar = { gun: number; lamba: number; spot: number; serit: number; renk?: string };
const sahneler: Record<string, Ayar> = {
  sabah: { gun: 1, lamba: 0, spot: 0, serit: 0 },
  aksam: { gun: 0, lamba: 1, spot: 0.75, serit: 0.26 },
  film: { gun: 0, lamba: 0.22, spot: 0, serit: 0.85 },
  gece: { gun: 0, lamba: 0, spot: 0, serit: 0.12 },
};
const sira = Object.keys(sahneler);

document.querySelectorAll<HTMLElement>('[data-isik]').forEach((alan) => {
  const oda = alan.querySelector<HTMLElement>('[data-katman]')!;
  const kumanda = alan.querySelector<HTMLElement>('[data-kumanda]')!;
  const radyolar = [...kumanda.querySelectorAll<HTMLInputElement>('input[name=isik-sahne]')];
  const kisici = kumanda.querySelector<HTMLInputElement>('[data-lamba]')!;
  const yazi = kumanda.querySelector('[data-yuzde]')!;
  const durum = kumanda.querySelector('[data-durum]')!;

  // Katmanlar sayfa açıldıktan sonra iner, ilk görüntüyü bekletmez
  let hazir: Promise<unknown> | undefined;
  const indir = () => (hazir ??= Promise.all([...oda.querySelectorAll<HTMLImageElement>('img[data-src]')].map((i) => { i.srcset = i.dataset.set!; i.src = i.dataset.src!; return i.decode().catch(() => {}); }))
    .then(() => { oda.style.setProperty('--maske', `url(${oda.dataset.maske})`); }));
  // İlk dokunuşa kadar tek parça fotoğraf görünür, sonra katmanlar devreye girer
  const canlan = () => indir().then(() => oda.classList.add('canli'));
  const sonra = () => setTimeout(indir, 1500);
  if (document.readyState === 'complete') sonra(); else addEventListener('load', sonra);

  const lambaYaz = (v: number) => {
    kisici.value = String(Math.round(v * 100)); yazi.textContent = `%${kisici.value}`;
    kisici.style.setProperty('--v', `${kisici.value}%`); kisici.style.setProperty('--p', String(v));
    oda.style.setProperty('--lamba', String(v));
  };
  const uygula = (ad: string) => {
    canlan();
    const s = sahneler[ad];
    oda.classList.remove('surukle');
    oda.style.setProperty('--gun', String(s.gun)); oda.style.setProperty('--spot', String(s.spot)); oda.style.setProperty('--serit', String(s.serit));
    lambaYaz(s.lamba);
    kumanda.style.setProperty('--sira', String(sira.indexOf(ad)));
    const r = radyolar[sira.indexOf(ad)]; r.checked = true;
    durum.textContent = r.nextElementSibling!.textContent;
    alan.dataset.sahne = ad;
    alan.dispatchEvent(new CustomEvent('sahne', { detail: ad }));
  };
  radyolar.forEach((r) => r.addEventListener('change', () => uygula(r.value)));
  kisici.addEventListener('input', () => {
    canlan();
    // Gündüz lambayı açmak perdeyi kapatır, yoksa ışığı görünmez
    if (alan.dataset.sahne === 'sabah') { const v = Number(kisici.value) / 100; uygula('aksam'); lambaYaz(v); return; }
    oda.classList.add('surukle'); lambaYaz(Number(kisici.value) / 100);
  });
  kumanda.querySelectorAll<HTMLInputElement>('input[name=isik-renk]').forEach((r) => r.addEventListener('change', () => {
    canlan(); oda.style.setProperty('--renk', `rgb(${r.value})`);
    if (Number(oda.style.getPropertyValue('--serit') || 0.26) < 0.6) oda.style.setProperty('--serit', '0.7');
    oda.style.setProperty('--gun', '0');
  }));
  kumanda.querySelectorAll<HTMLButtonElement>('[data-yon]').forEach((b) => b.addEventListener('click', () => {
    const simdi = sira.indexOf(alan.dataset.sahne ?? 'aksam');
    uygula(sira[(simdi + Number(b.dataset.yon) + sira.length) % sira.length]);
  }));
});
