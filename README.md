# Akıllı Ev

Işık, ısı ve güvenlik cihazlarını oda oda tanıtan, Türkçe ve İngilizce tanıtım sitesi. Akdeniz Üniversitesi **MBIL 113 Web Tasarımının Temelleri** dersi final projesi.

**Canlı site:** https://akilliev.emrecanacik.com.tr

**Tanıtım videosu:** https://youtu.be/FP-u8EB0vlU

## Sayfalar

| Türkçe | English |
|---|---|
| `/` | `/en/` |
| `/odalar/` | `/en/rooms/` |
| `/urunler/` ve 6 ürün sayfası | `/en/products/` + 6 |
| `/iletisim/` | `/en/contact/` |
| `/404.html` | `/en/404/` |

## Teknolojiler

- [Astro](https://astro.build) (statik HTML üretir), TypeScript, düz CSS
- Cam efekti: CSS `backdrop-filter` ve SVG kırılma filtresi, elle yazıldı (`src/betikler/cam.ts`)
- Değişen salon: tek fotoğraftan `araclar/isik.py` ile üretilen gündüz, gece, lamba, spot ve LED katmanları; pencere ve stor perde de aynı programla çizildi
- Telefon: sahne, perde, lamba ve LED ayarı fotoğrafla aynı durumu paylaşır (`src/betikler/isik.ts`)
- Tanıtım filmi: sitenin gerçek sayfaları Playwright ile kare kare çizilir, ffmpeg ile birleştirilir, müziği Python üretir (`araclar/film/`)
- Work Sans ve Roboto, siteyle birlikte sunulur (Fontsource)
- Görseller derlemede WebP'ye çevrilir ve ekran boyuna göre seçilir

## Kurulum

Node.js 22.23 veya üstü gerekir.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hazır site dist/ klasörüne yazılır
npm run preview
```

Yayın adresi derlerken verilir:

```bash
SITE=https://alan-adi.com npm run build
SITE=https://kullanici.github.io BASE=/repo-adi/ npm run build
```

Filmi yeniden üretmek (Playwright, ffmpeg ve Python gerekir):

```bash
npm run build
araclar/film/hepsi.sh kareler
python3 araclar/film/ses.py ses.wav
araclar/film/kur.sh kareler tr ses.wav src/assets/tanitim-tr.mp4
```

## Klasörler

- `src/stiller/degiskenler.css`: stil rehberi. Renk, yazı ve boşlukların hepsi burada
- `src/icerik/`: iki dilin metinleri, ürünler ve odalar
- `src/bilesenler/`: üst menü, alt bilgi, buton, kart gibi parçalar
- `src/sayfalar/`: sayfa gövdeleri. TR ve EN aynı gövdeyi kullanır
- `src/pages/`: adresler
- `src/betikler/`: menü, kaydırıcı, süzgeç, ışık kumandası, cam ve form kodu

## Kaynaklar

- Arayüz tasarımı: [Free Furniture Responsive Landing Page](https://www.figma.com/community/file/1377644520349162373/free-furniture-responsive-landing-page), Huma Studio, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Konu akıllı eve uyarlandı, yüzeylere cam efekti eklendi; iç sayfalar aynı parçalarla genişletildi.
- Fotoğraflar: [Pexels](https://www.pexels.com/license/)
