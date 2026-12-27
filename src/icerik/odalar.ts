import type { ImageMetadata } from 'astro';
import salon from '../assets/salon-perde.jpg';
import yatak from '../assets/yatak-odasi.jpg';
import calisma from '../assets/calisma-odasi.jpg';
import mutfak from '../assets/mutfak-panel.jpg';

type Iki = { tr: string; en: string };
export interface Oda { id: string; gorsel: ImageMetadata; konum: string; ad: Iki; alt: Iki; kisa: Iki; uzun: Iki; cihazlar: string[]; noktalar: { cihaz: string; x: number; y: number }[] }

export const odalar: Oda[] = [
  {
    id: 'salon', gorsel: salon, konum: '38% 50%', cihazlar: ['ampul', 'merkez', 'priz'], noktalar: [{ cihaz: 'ampul', x: 15, y: 47 }, { cihaz: 'priz', x: 58, y: 60 }, { cihaz: 'merkez', x: 67.5, y: 62 }],
    ad: { tr: 'Salon', en: 'Living Room' },
    alt: { tr: 'Mavi koltuklu, tül perdeli ve tavan spotlu bir salon', en: 'Living room with a blue sofa, sheer curtains and ceiling spots' },
    kisa: { tr: 'Günün en çok geçtiği oda. Işık ve ses film başlarken kendiliğinden ayarlanır.', en: 'The room where most of the day happens. Light and sound set themselves when a film starts.' },
    uzun: { tr: 'Salonda aynı ışık hem okumaya hem film izlemeye yetmez. Tavan spotlarını ve lambayı ayrı gruplara alıyoruz; siz yalnızca ne yapacağınızı seçiyorsunuz. Televizyonun prizi gece tamamen kapanır, bekleme elektriği harcamaz.', en: 'One kind of light is never right for both reading and watching films. We put the ceiling spots and the lamp in separate groups, and you just choose what you are doing. The TV socket switches off completely at night, so nothing is left on standby.' },
  },
  {
    id: 'yatak-odasi', gorsel: yatak, konum: '30% 50%', cihazlar: ['ampul', 'duman', 'merkez'], noktalar: [{ cihaz: 'ampul', x: 22.8, y: 50 }, { cihaz: 'duman', x: 51, y: 14 }],
    ad: { tr: 'Yatak Odası', en: 'Bedroom' },
    alt: { tr: 'Yuvarlak başucu lambaları yanan, perdeleri açık bir yatak odası', en: 'Bedroom with round bedside lamps on and the curtains open' },
    kisa: { tr: 'Sabah ışığı yavaşça açılır, gece tek dokunuşla bütün ev kapanır.', en: 'Morning light fades in slowly, and one tap at night turns the whole home off.' },
    uzun: { tr: 'Sabah alarmdan on beş dakika önce başucu lambası kısık bir ışıkla başlar ve yavaşça açılır. Gece yatarken tek düğme bütün evin ışığını söndürür, kapının kilitli olduğunu kontrol eder. Duman dedektörü uyurken de çalışır.', en: 'Fifteen minutes before your alarm, the bedside lamp starts dim and slowly brightens. At night a single button turns off every light and checks that the door is locked. The smoke detector keeps working while you sleep.' },
  },
  {
    id: 'calisma-odasi', gorsel: calisma, konum: '40% 50%', cihazlar: ['priz', 'ampul', 'kamera'], noktalar: [{ cihaz: 'priz', x: 41, y: 66 }],
    ad: { tr: 'Çalışma Odası', en: 'Office' },
    alt: { tr: 'Beyaz masada dizüstü bilgisayar ve fincan', en: 'Laptop and cup on a white desk' },
    kisa: { tr: 'Masaya oturunca ışık parlar, iş bitince bütün cihazların fişi çekilmiş gibi olur.', en: 'The light brightens when you sit down, and everything powers off when you finish.' },
    uzun: { tr: 'Çalışırken beyaz ve parlak, akşam sarı ve yumuşak ışık. Bilgisayar, ekran ve yazıcı tek akıllı prize bağlanır; işiniz bitince üçü birden kapanır. Priz ne kadar elektrik harcandığını da gösterir.', en: 'White and bright light while you work, warm and soft in the evening. The computer, screen and printer share one smart plug and switch off together when you are done. The plug also shows how much power was used.' },
  },
  {
    id: 'mutfak', gorsel: mutfak, konum: '50% 50%', cihazlar: ['duman', 'priz', 'merkez'], noktalar: [{ cihaz: 'merkez', x: 46, y: 47 }, { cihaz: 'priz', x: 76, y: 60 }],
    ad: { tr: 'Mutfak', en: 'Kitchen' },
    alt: { tr: 'Mutfak duvarındaki dokunmatik ekrandan ısıyı ayarlayan bir el', en: 'A hand setting the temperature on a touchscreen on the kitchen wall' },
    kisa: { tr: 'Duvardaki ekran evin tamamını gösterir, elleriniz doluyken sesle de çalışır.', en: 'The wall screen shows the whole home and also listens when your hands are full.' },
    uzun: { tr: 'Mutfak evin en çok uğranan yeri olduğu için ana ekranı buraya koyuyoruz. Isıyı, açık kalan ışığı ve kapıyı buradan görürsünüz. Duman dedektörü alarm verdiğinde ocağın prizi kapanır ve telefonunuza haber gelir.', en: 'The kitchen is the place everyone passes through, so the main screen goes here. You can see the heating, any light left on and the door at a glance. If the smoke detector goes off, the hob socket shuts down and your phone is notified.' },
  },
];
