import type { ImageMetadata } from 'astro';
import type { Dil } from './yollar';
import { adres } from './yollar';
import ampul from '../assets/urun-ampul.png';
import priz from '../assets/urun-priz.png';
import kamera from '../assets/urun-kamera.png';
import kilit from '../assets/urun-kilit.png';
import duman from '../assets/urun-duman.png';
import merkez from '../assets/urun-merkez.png';

type Iki<T = string> = { tr: T; en: T };
export type Tur = 'isik' | 'enerji' | 'guvenlik' | 'merkez';
export interface Urun { id: string; slug: Iki; tur: Tur; gorsel: ImageMetadata; ad: Iki; alt: Iki; ozet: Iki; metin: Iki; ozellik: Iki<string[]>; kurulum: Iki<string[]>; odalar: string[]; benzer: string[] }

export const turler: { id: Tur | 'hepsi'; ad: Iki }[] = [
  { id: 'hepsi', ad: { tr: 'Tümü', en: 'All' } },
  { id: 'isik', ad: { tr: 'Aydınlatma', en: 'Lighting' } },
  { id: 'enerji', ad: { tr: 'Enerji', en: 'Energy' } },
  { id: 'guvenlik', ad: { tr: 'Güvenlik', en: 'Security' } },
  { id: 'merkez', ad: { tr: 'Merkez', en: 'Hub' } },
];
export const turAdi = (t: Tur, d: Dil) => turler.find((x) => x.id === t)!.ad[d];

export const urunler: Urun[] = [
  {
    id: 'ampul', slug: { tr: 'akilli-ampul', en: 'smart-bulb' }, tur: 'isik', gorsel: ampul, odalar: ['salon', 'yatak-odasi', 'calisma-odasi'], benzer: ['merkez', 'priz', 'kamera'],
    ad: { tr: 'Akıllı Ampul', en: 'Smart Bulb' }, alt: { tr: 'Yanan beyaz akıllı ampul', en: 'White smart bulb, switched on' },
    ozet: { tr: 'Parlaklığı ve rengi günün saatine göre değişen ampul.', en: 'A bulb that changes brightness and tone with the time of day.' },
    metin: { tr: 'Var olan duya takılır, elektrikçi gerekmez. Sabah beyaz, akşam sarı ışık verir; isterseniz elle de ayarlarsınız. Duvardaki anahtar çalışmaya devam eder.', en: 'It fits your existing socket, so you do not need an electrician. It gives white light in the morning and warm light in the evening, and you can always set it by hand. Your wall switch keeps working.' },
    ozellik: { tr: ['Kısılabilir ışık, sıcak ve soğuk beyaz', 'Zamanlayıcı ve gün doğumu ayarı', 'Oda oda gruplama'], en: ['Dimmable, warm to cool white', 'Timer and sunrise setting', 'Grouping by room'] },
    kurulum: { tr: ['Eski ampulü çıkarın, yenisini takın.', 'Merkezde “Cihaz ekle” düğmesine basın.', 'Ampule bir oda adı verin.'], en: ['Swap the old bulb for the new one.', 'Press “Add device” on the hub.', 'Give the bulb a room name.'] },
  },
  {
    id: 'priz', slug: { tr: 'akilli-priz', en: 'smart-plug' }, tur: 'enerji', gorsel: priz, odalar: ['calisma-odasi', 'mutfak', 'salon'], benzer: ['ampul', 'merkez', 'duman'],
    ad: { tr: 'Akıllı Priz', en: 'Smart Plug' }, alt: { tr: 'Beyaz, yuvarlak akıllı priz', en: 'Round white smart plug' },
    ozet: { tr: 'Takılan cihazı uzaktan açıp kapatır, harcadığı elektriği gösterir.', en: 'Switches whatever you plug in and shows the power it uses.' },
    metin: { tr: 'Ütüyü açık mı bıraktım sorusunun cevabı. Prize takılan cihazı telefondan kapatır, belli saatlerde kendisi açıp kapatır. Hangi cihazın ne kadar harcadığını günlük olarak görürsünüz.', en: 'The answer to “did I leave the iron on?” Turn the device off from your phone or let the plug follow a schedule. You can see day by day which device uses the most.' },
    ozellik: { tr: ['Anlık ve günlük tüketim', 'Zamanlayıcı', 'Üzerinde elle açma düğmesi'], en: ['Live and daily usage', 'Schedule', 'Manual button on the plug'] },
    kurulum: { tr: ['Prizi duvara takın.', 'Işığı yanıp sönene kadar düğmesine basılı tutun.', 'Merkezden prizi seçip adlandırın.'], en: ['Plug it into the wall.', 'Hold the button until the light blinks.', 'Choose the plug on the hub and name it.'] },
  },
  {
    id: 'kamera', slug: { tr: 'ic-mekan-kamerasi', en: 'indoor-camera' }, tur: 'guvenlik', gorsel: kamera, odalar: ['calisma-odasi', 'salon'], benzer: ['kilit', 'merkez', 'ampul'],
    ad: { tr: 'İç Mekân Kamerası', en: 'Indoor Camera' }, alt: { tr: 'Dönen başlıklı beyaz ev kamerası', en: 'White home camera with a rotating head' },
    ozet: { tr: 'Evde yokken hareketi haber verir, siz gelince kendini kapatır.', en: 'Alerts you to movement while you are out and turns itself off when you are back.' },
    metin: { tr: 'Başlığı dönen kamera odanın tamamını görür. Kapı kilidiyle birlikte çalışır: siz eve girince görüntü almayı bırakır, çıkınca yeniden başlar. Kayıtlar evdeki merkezde durur.', en: 'The rotating head covers the whole room. It works together with the door lock: it stops recording when you come in and starts again when you leave. Recordings stay on the hub in your home.' },
    ozellik: { tr: ['Dönen başlık ve gece görüşü', 'Evdeyken otomatik kapanma', 'Kayıtlar evde saklanır'], en: ['Rotating head and night vision', 'Turns off while you are home', 'Recordings are kept at home'] },
    kurulum: { tr: ['Kamerayı odayı gören bir rafa koyun.', 'Merkezdeki karekodu kameraya gösterin.', 'İzlenmesini istemediğiniz alanı seçin.'], en: ['Put the camera on a shelf facing the room.', 'Show it the QR code on the hub.', 'Mark any area you do not want watched.'] },
  },
  {
    id: 'kilit', slug: { tr: 'akilli-kilit', en: 'smart-lock' }, tur: 'guvenlik', gorsel: kilit, odalar: ['salon'], benzer: ['kamera', 'merkez', 'duman'],
    ad: { tr: 'Akıllı Kilit', en: 'Smart Lock' }, alt: { tr: 'Kart okuyuculu siyah akıllı kapı kilidi', en: 'Black smart door lock with a card reader' },
    ozet: { tr: 'Kapıyı kart, şifre ya da telefonla açar, arkanızdan kilitler.', en: 'Opens with a card, code or phone, and locks behind you.' },
    metin: { tr: 'Anahtar taşımadan eve girersiniz, misafire yalnızca o gün çalışan bir şifre verirsiniz. Kapı açık kalırsa telefonunuza haber gelir. Pili bitmeden günler önce uyarır, mekanik anahtar da yedekte kalır.', en: 'Come home without a key and give guests a code that works for one day only. If the door is left open, your phone lets you know. It warns you days before the battery runs out, and the physical key remains as a backup.' },
    ozellik: { tr: ['Kart, şifre ve telefonla açma', 'Süreli misafir şifresi', 'Otomatik kilitleme'], en: ['Card, code and phone entry', 'Temporary guest codes', 'Automatic locking'] },
    kurulum: { tr: ['Kapı kalınlığını ölçüp bize yazın.', 'Montajı ekibimiz yapar.', 'Kartları ve şifreleri merkezde tanımlayın.'], en: ['Measure the door and send us the size.', 'Our team fits the lock.', 'Set up cards and codes on the hub.'] },
  },
  {
    id: 'duman', slug: { tr: 'duman-dedektoru', en: 'smoke-detector' }, tur: 'guvenlik', gorsel: duman, odalar: ['mutfak', 'yatak-odasi'], benzer: ['priz', 'merkez', 'kamera'],
    ad: { tr: 'Duman Dedektörü', en: 'Smoke Detector' }, alt: { tr: 'Yuvarlak, beyaz duman dedektörü', en: 'Round white smoke detector' },
    ozet: { tr: 'Duman algılayınca hem evde hem telefonunuzda alarm verir.', en: 'Sounds the alarm at home and on your phone when it senses smoke.' },
    metin: { tr: 'Tavana yapıştırılır, kendi piliyle çalışır. Duman algıladığında evdeki bütün ışıkları açar, bağlı prizleri kapatır ve telefonunuza haber verir. İnternet kesik olsa da sesli alarmı çalışır.', en: 'It sticks to the ceiling and runs on its own battery. When it senses smoke it turns on every light, shuts connected plugs and alerts your phone. The siren works even if the internet is down.' },
    ozellik: { tr: ['Sesli alarm ve telefon bildirimi', 'Prizleri kapatma, ışıkları açma', 'Aylık otomatik test'], en: ['Siren and phone alert', 'Shuts plugs and turns on lights', 'Automatic monthly test'] },
    kurulum: { tr: ['Tavanın ortasına yakın bir yere yapıştırın.', 'Deneme düğmesine basın.', 'Merkezde haber verilecek kişileri seçin.'], en: ['Stick it near the middle of the ceiling.', 'Press the test button.', 'Choose who gets notified on the hub.'] },
  },
  {
    id: 'merkez', slug: { tr: 'ev-merkezi', en: 'home-hub' }, tur: 'merkez', gorsel: merkez, odalar: ['salon', 'mutfak', 'yatak-odasi'], benzer: ['ampul', 'kilit', 'priz'],
    ad: { tr: 'Ev Merkezi', en: 'Home Hub' }, alt: { tr: 'Hoparlörlü, yuvarlak beyaz ev merkezi', en: 'Round white home hub with a speaker' },
    ozet: { tr: 'Bütün cihazları birbirine bağlar, sahneleri çalıştırır.', en: 'Connects every device and runs your scenes.' },
    metin: { tr: 'Evdeki cihazların konuştuğu yer. Ampul, priz, kilit ve kamera buraya bağlanır; “Film” ya da “İyi geceler” dediğinizde hepsini birlikte ayarlar. İnternet kesilse de evin içindeki düzen çalışmaya devam eder.', en: 'This is where the devices in your home talk to each other. Bulbs, plugs, locks and cameras connect here, and when you say “Film” or “Good night” it sets them all together. Your home keeps working even when the internet does not.' },
    ozellik: { tr: ['Sahne ve zamanlama', 'Sesle kontrol', 'İnternetsiz çalışma'], en: ['Scenes and schedules', 'Voice control', 'Works offline'] },
    kurulum: { tr: ['Merkezi evin ortasına yakın bir yere koyun.', 'Fişe takıp ışığının yeşile dönmesini bekleyin.', 'Cihazları sırayla ekleyin.'], en: ['Place the hub near the middle of your home.', 'Plug it in and wait for the green light.', 'Add your devices one by one.'] },
  },
];
export const urunAdresi = (u: Urun, d: Dil) => adres((d === 'tr' ? 'urunler/' : 'en/products/') + u.slug[d] + '/');
export const urunBul = (id: string) => urunler.find((u) => u.id === id)!;
