export type Dil = 'tr' | 'en';
export type SayfaAdi = 'anasayfa' | 'odalar' | 'urunler' | 'iletisim' | 'yok';

const yollar: Record<SayfaAdi, Record<Dil, string>> = {
  anasayfa: { tr: '', en: 'en/' },
  odalar: { tr: 'odalar/', en: 'en/rooms/' },
  urunler: { tr: 'urunler/', en: 'en/products/' },
  iletisim: { tr: 'iletisim/', en: 'en/contact/' },
  yok: { tr: '404.html', en: 'en/404/' },
};

const kok = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const adres = (yol: string) => kok + yol;
export const sayfa = (ad: SayfaAdi, dil: Dil) => adres(yollar[ad][dil]);
export const digerDil = (dil: Dil): Dil => (dil === 'tr' ? 'en' : 'tr');
