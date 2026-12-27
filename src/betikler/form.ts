// İletişim formu: alan alan doğrulama, erişilebilir hata mesajları, tamamlandı ekranı.
const form = document.getElementById('form') as HTMLFormElement;
const hata = JSON.parse(form.dataset.hata!) as Record<string, string>;
const ozet = form.querySelector<HTMLElement>('.ozet')!;
const tamam = document.getElementById('tamam')!;
const gonder = form.querySelector<HTMLButtonElement>('[type=submit]')!;
type Alan = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const alanlar = ['ad', 'eposta', 'konu', 'mesaj', 'onay'].map((id) => document.getElementById(id) as Alan);

const gecerli = (a: Alan) => {
  const d = a.value.trim();
  if (a.id === 'ad') return d.split(/\s+/).length >= 2 && d.length >= 5;
  if (a.id === 'eposta') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d);
  if (a.id === 'mesaj') return d.length >= 10;
  if (a.id === 'onay') return (a as HTMLInputElement).checked;
  return d !== '';
};
const isaretle = (a: Alan) => {
  const tamamMi = gecerli(a);
  a.setAttribute('aria-invalid', String(!tamamMi));
  document.getElementById(a.id + '-hata')!.textContent = tamamMi ? '' : hata[a.id];
  return tamamMi;
};
alanlar.forEach((a) => {
  a.addEventListener('blur', () => { if (a.value && a.id !== 'onay') isaretle(a); });
  a.addEventListener(a.id === 'onay' || a.id === 'konu' ? 'change' : 'input', () => {
    if (a.getAttribute('aria-invalid') === 'true') isaretle(a);
    if (alanlar.every((x) => x.getAttribute('aria-invalid') !== 'true')) ozet.hidden = true;
  });
});

// Ürün listesi
const liste = document.getElementById('liste')!;
const adlar = JSON.parse(liste.dataset.adlar!) as Record<string, string>;
let secili: string[] = [];
try { secili = (JSON.parse(localStorage.getItem('listem') ?? '[]') as string[]).filter((i) => adlar[i]); } catch {}
secili.forEach((i) => { const li = document.createElement('li'); li.textContent = adlar[i]; liste.append(li); });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const hatali = alanlar.filter((a) => !isaretle(a));
  ozet.hidden = hatali.length === 0;
  if (hatali.length) { ozet.textContent = hata.ozet; hatali[0].focus(); return; }
  const yazi = gonder.textContent;
  gonder.disabled = true; gonder.textContent = form.dataset.bekle!;
  await new Promise((r) => setTimeout(r, 700));
  gonder.disabled = false; gonder.textContent = yazi;
  const [ad, eposta, konu, mesaj] = alanlar.map((a) => a.value.trim());
  const govde = [mesaj, secili.map((i) => '- ' + adlar[i]).join('\n'), `${ad}\n${eposta}`].filter(Boolean).join('\n\n');
  (document.getElementById('posta') as HTMLAnchorElement).href = `mailto:${form.dataset.eposta}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(govde)}`;
  form.hidden = true; tamam.hidden = false; tamam.focus();
});
document.getElementById('yeni')!.addEventListener('click', () => {
  form.reset(); alanlar.forEach((a) => a.removeAttribute('aria-invalid'));
  tamam.hidden = true; form.hidden = false; alanlar[0].focus();
});
