// Arama motorlarına verilen sayfa listesi: her sayfanın TR ve EN adresi.
import { sayfa, type Dil } from './yollar';
import { urunler, urunAdresi } from './urunler';
import { metinler } from './metinler';
type Kayit = { ad: Record<Dil, string>; yol: Record<Dil, string>; ozet: Record<Dil, string> };
const cift = (f: (d: Dil) => string) => ({ tr: f('tr'), en: f('en') });
export const harita: Kayit[] = [
  { ad: cift((d) => metinler[d].menu.anasayfa), yol: cift((d) => sayfa('anasayfa', d)), ozet: cift((d) => metinler[d].kahraman.metin) },
  { ad: cift((d) => metinler[d].menu.odalar), yol: cift((d) => sayfa('odalar', d)), ozet: cift((d) => metinler[d].odalarSayfasi.metin) },
  { ad: cift((d) => metinler[d].menu.urunler), yol: cift((d) => sayfa('urunler', d)), ozet: cift((d) => metinler[d].urunlerSayfasi.metin) },
  ...urunler.map((u) => ({ ad: u.ad, yol: cift((d) => urunAdresi(u, d)), ozet: u.ozet })),
  { ad: cift((d) => metinler[d].menu.iletisim), yol: cift((d) => sayfa('iletisim', d)), ozet: cift((d) => metinler[d].iletisim.metin) },
];
