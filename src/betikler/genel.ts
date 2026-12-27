// 1) Kaydırınca beliren bloklar
const bloklar = document.querySelectorAll<HTMLElement>('[data-belir]');
const goster = (e: Element) => e.classList.add('gorundu');
if ('IntersectionObserver' in window) {
  const izle = new IntersectionObserver((k) => k.forEach((x) => { if (x.isIntersecting) { goster(x.target); izle.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  bloklar.forEach((b) => izle.observe(b));
} else bloklar.forEach(goster);

// 2) Fotoğraf kaydırıcı: hem ana görselde hem odalar bölümünde aynı kod çalışır
document.querySelectorAll<HTMLElement>('[data-kaydirici]').forEach((k) => {
  const kareler = [...k.querySelectorAll<HTMLElement>('[data-kare]')];
  const durum = k.querySelector<HTMLElement>('[data-durum]');
  let sira = 0;
  const git = (n: number) => {
    sira = (n + kareler.length) % kareler.length;
    kareler.forEach((x, i) => { x.classList.toggle('etkin', i === sira); x.setAttribute('aria-hidden', String(i !== sira)); });
    const y = k.querySelector('[data-yazi-kare]'); if (y) y.textContent = kareler[sira].dataset.kare!;
    if (durum) durum.textContent = `${sira + 1}/${kareler.length}: ${kareler[sira].dataset.kare}`;
  };
  k.querySelectorAll<HTMLButtonElement>('[data-yon]').forEach((b) => b.addEventListener('click', () => git(sira + Number(b.dataset.yon))));
  let bas = 0;
  k.addEventListener('touchstart', (e) => { bas = e.changedTouches[0].clientX; }, { passive: true });
  k.addEventListener('touchend', (e) => { const f = e.changedTouches[0].clientX - bas; if (Math.abs(f) > 48) git(sira + (f < 0 ? 1 : -1)); }, { passive: true });
});

// 3) Ürün listem: seçimler yalnızca bu tarayıcıda durur, iletişim formunda görünür
const oku = (): string[] => { try { return JSON.parse(localStorage.getItem('listem') ?? '[]'); } catch { return []; } };
const yazListe = (l: string[]) => { try { localStorage.setItem('listem', JSON.stringify(l)); } catch {} };
const listeDugmeleri = document.querySelectorAll<HTMLButtonElement>('[data-liste]');
const tazele = () => {
  const l = oku();
  listeDugmeleri.forEach((b) => {
    const var_ = l.includes(b.dataset.liste!);
    b.setAttribute('aria-pressed', String(var_));
    const y = b.querySelector('[data-yazi]');
    if (y) y.textContent = var_ ? b.dataset.cikar! : b.dataset.ekle!;
  });
};
listeDugmeleri.forEach((b) => b.addEventListener('click', () => {
  const l = oku(); const id = b.dataset.liste!;
  yazListe(l.includes(id) ? l.filter((x) => x !== id) : [...l, id]); tazele();
}));
tazele();

// 4) Ürün süzgeci
document.querySelectorAll<HTMLElement>('[data-suzgec]').forEach((s) => {
  const en = Number(s.dataset.enCok ?? 99);
  const kartlar = [...s.querySelectorAll<HTMLElement>('[data-tur]')];
  const uygula = (tur: string) => { let n = 0; kartlar.forEach((k) => { const uygun = tur === 'hepsi' || k.dataset.tur === tur; k.hidden = !uygun || ++n > en; if (!k.hidden) goster(k); }); };
  // Seçili sekmenin arkasındaki cam mercek
  const mercek = s.querySelector<HTMLElement>('.mercek');
  const kay = () => { const b = s.querySelector<HTMLElement>('[data-sec][aria-pressed=true]'); if (!mercek || !b) return; mercek.style.setProperty('--mx', `${b.offsetLeft}px`); mercek.style.setProperty('--mw', `${b.offsetWidth}px`); mercek.classList.add('kuruldu'); };
  document.fonts.ready.then(kay); addEventListener('resize', kay);
  s.querySelectorAll<HTMLButtonElement>('[data-sec]').forEach((b) => b.addEventListener('click', () => {
    s.querySelectorAll('[data-sec]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    kay(); uygula(b.dataset.sec!);
  }));
});
