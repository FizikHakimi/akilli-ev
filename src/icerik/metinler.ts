import type { Dil } from './yollar';

// Arayüzdeki bütün metinler iki dilde yan yana durur; eksik çeviri derlemede hata verir.
const tr = {
  logo: 'AKILLI EV',
  siteAdi: 'Akıllı Ev',
  atla: 'İçeriğe geç',
  menu: { ac: 'Menüyü aç', kapat: 'Menüyü kapat', ad: 'Ana menü', anasayfa: 'Ana Sayfa', odalar: 'Odalar', urunler: 'Ürünler', iletisim: 'İletişim', dil: 'EN', dilUzun: 'Switch to English' },
  isik: { ad: 'Salonun ışığı', sahne: 'Sahne', onceki: 'Önceki sahne', sonraki: 'Sonraki sahne', lamba: 'Lamba', renk: 'Şerit rengi', sabah: 'Sabah', aksam: 'Akşam', film: 'Film', gece: 'Gece', yesil: 'Yeşil', kehribar: 'Kehribar', mavi: 'Mavi', mor: 'Mor', pembe: 'Pembe', oynat: 'Günü oynat', telefon: 'Telefon', telefonAd: 'Akıllı Ev uygulaması', telefonKapat: 'Telefonu kapat', salon: 'Salon', salonAlt: 'Bütün cihazlar bağlı', perde: 'Perde', led: 'LED şerit', tavan: 'Tavan', koltuk: 'Koltuk', perdeUstu: 'Perde', spot: 'Tavan spotu', akis: 'Renk akışı', acik: 'açık', kapali: 'kapalı',
    ozet: { sabah: 'Günaydın. Perde açılıyor, ışıklar söndü.', aksam: 'Akşam oldu. Perde iniyor, lambalar yandı.', film: 'Film başlıyor. Işık kısıldı, LED mavi.', gece: 'İyi geceler. Yalnız gece ışığı açık.' } },
  onceki: 'Önceki fotoğraf', sonraki: 'Sonraki fotoğraf',
  oncekiOda: 'Önceki oda', sonrakiOda: 'Sonraki oda',
  devam: 'Devamı',
  kahraman: {
    ust: 'Burası', yesil: 'Akıllı', beyaz: 'Evinizin', ikinci: 'Merkezi',
    metin: 'Işığı, ısıyı, kapıyı ve kamerayı tek yerden yöneten bir düzen kurmanıza yardım ediyoruz.',
    buton: 'Ürünleri Gör',
  },
  odalarBolumu: { on: 'Her', yesil: 'Oda', son: 'Hazır', alt: 'Akıllı ev düzenini oda oda kuruyoruz' },
  film: { on: 'Bir', yesil: 'Dakikada', son: 'Akıllı Ev', baslikDuz: 'Bir dakikada Akıllı Ev', alt: 'Perdeyi, ışığı, telefonu ve sayfaları gösteren kısa tanıtım filmi', izle: 'Filmi izle', metin: 'Filmin yazılı hâli', altyazi: 'Türkçe' },
  urunlerBolumu: { yesil: 'Akıllı', on: '', son: 'Ürünler', tumunu: 'Tümünü Gör', suz: 'Ürünleri süz', liste: 'Ürün listesi' },
  kapanis: { baslik: 'Hangi odadan başlamak istersiniz?', metin: 'Evinizi birkaç cümleyle anlatın, size uygun cihaz listesini birlikte çıkaralım.', buton: 'Bize Yazın' },
  odalarSayfasi: {
    ust: 'Oda oda', yesil: 'Yaşayan', son: 'Odalar', metin: 'Her odanın ihtiyacı ayrı. Önce ne istediğinize bakıyoruz, sonra cihaz seçiyoruz.',
    cihazlar: 'Bu odadaki cihazlar',
    sahneBaslik: { on: 'Bir', yesil: 'Sahne', son: 'Seçin' }, sahneAlt: 'Tek dokunuşla ev nasıl değişiyor, buradan deneyin.', sahneSec: 'Sahne',
    incele: 'İncele', isik: 'Işık', perde: 'Perde', isi: 'Isı', kapi: 'Kapı', kamera: 'Kamera',
  },
  urunlerSayfasi: { ust: 'Evinize göre', yesil: 'Akıllı', son: 'Ürünler', metin: 'Altı temel cihaz. Hepsi aynı merkeze bağlanır, istediğiniz sırayla eklenir.' },
  urun: { ekle: 'Listeme ekle', cikar: 'Listemden çıkar', geri: 'Tüm ürünler', ozellik: 'Özellikler', kurulum: 'Kurulum', sor: 'Bu Ürünü Sorun', benzer: 'Birlikte iyi çalışır', oda: 'Uygun odalar' },
  iletisim: {
    ust: 'Bize ulaşın', yesil: 'Evinizi', son: 'Anlatın', metin: 'Formu doldurun, listenize eklediğiniz ürünler de mesajınızla birlikte gelsin.',
    form: 'İletişim formu', zorunlu: 'Yıldızlı alanlar zorunludur.', ad: 'Ad soyad', eposta: 'E-posta', konu: 'Konu', konuSec: 'Bir konu seçin', konular: ['Yeni kurulum', 'Ürün sorusu', 'Var olan sisteme ekleme', 'Diğer'],
    mesaj: 'Mesajınız', onay: 'Bilgilerimin bu mesajı yanıtlamak için kullanılmasını kabul ediyorum.', gonder: 'Gönder', gonderiliyor: 'Kontrol ediliyor…',
    listem: 'Listenizdeki ürünler', bos: 'Listeniz boş. Ürün kartlarındaki sepet düğmesiyle ekleyebilirsiniz.',
    adresBaslik: 'Adres', adres: ['Akdeniz Üniversitesi', 'Teknik Bilimler Meslek Yüksekokulu', 'Konyaaltı, Antalya'], epostaBaslik: 'E-posta',
    hata: { ozet: 'Formda düzeltilecek alanlar var.', ad: 'Adınızı ve soyadınızı yazın.', eposta: 'Geçerli bir e-posta yazın, örneğin ad@ornek.com.', konu: 'Bir konu seçin.', mesaj: 'En az 10 karakterlik bir mesaj yazın.', onay: 'Devam etmek için bu kutuyu işaretleyin.' },
    tamam: 'Form eksiksiz, teşekkürler.', tamamMetin: 'Bu bir ders projesi olduğu için form bir sunucuya mesaj iletmez. Mesajınız gerçekten ulaşsın isterseniz e-posta olarak gönderebilirsiniz.', epostaGonder: 'E-posta Olarak Gönder', yeni: 'Yeni mesaj yaz',
  },
  yok: { ust: 'Hata 404', yesil: 'Işıklar', son: 'Kapalı', metin: 'Aradığınız sayfa burada değil. Adres değişmiş ya da yanlış yazılmış olabilir. Feneri gezdirin ya da ışığı açın.', buton: 'Ana Sayfaya Dön' },
  altbilgi: { tanim: 'Işık, ısı ve güvenliği tek merkezde toplayan akıllı ev tanıtım sitesi.', sayfalar: 'Sayfalar', iletisim: 'İletişim', not: 'Web Tasarımının Temelleri dersi final projesi. Ürünler ve hizmetler örnektir.', tasarim: 'Arayüz tasarımı', uyarlama: 'akıllı ev konusuna uyarlandı', foto: 'Fotoğraflar' },
};

type Metin = typeof tr;

const en: Metin = {
  logo: 'SMART HOME',
  siteAdi: 'Smart Home',
  atla: 'Skip to content',
  menu: { ac: 'Open menu', kapat: 'Close menu', ad: 'Main menu', anasayfa: 'Home', odalar: 'Rooms', urunler: 'Products', iletisim: 'Contact Us', dil: 'TR', dilUzun: 'Türkçeye geç' },
  isik: { ad: 'Living room lights', sahne: 'Scene', onceki: 'Previous scene', sonraki: 'Next scene', lamba: 'Lamp', renk: 'Strip colour', sabah: 'Morning', aksam: 'Evening', film: 'Film', gece: 'Night', yesil: 'Green', kehribar: 'Amber', mavi: 'Blue', mor: 'Purple', pembe: 'Pink', oynat: 'Play the day', telefon: 'Phone', telefonAd: 'Smart Home app', telefonKapat: 'Close the phone', salon: 'Living Room', salonAlt: 'All devices connected', perde: 'Blind', led: 'LED strip', tavan: 'Ceiling', koltuk: 'Sofa', perdeUstu: 'Curtain', spot: 'Ceiling spots', akis: 'Colour flow', acik: 'on', kapali: 'off',
    ozet: { sabah: 'Good morning. Blind going up, lights off.', aksam: 'Evening. Blind coming down, lamps on.', film: 'Film time. Lights dimmed, LED blue.', gece: 'Good night. Only the night light is on.' } },
  onceki: 'Previous photo', sonraki: 'Next photo',
  oncekiOda: 'Previous room', sonrakiOda: 'Next room',
  devam: 'Read More',
  kahraman: {
    ust: 'This is', yesil: 'Smart', beyaz: 'Home', ikinci: 'Living Center',
    metin: 'We help you set up a home where lights, heating, doors and cameras are run from one place.',
    buton: 'See Our Products',
  },
  odalarBolumu: { on: 'All', yesil: 'About', son: 'Rooms', alt: 'We set up a smart home one room at a time' },
  film: { on: 'Smart Home in', yesil: 'One Minute', son: '', baslikDuz: 'Smart Home in one minute', alt: 'A short film of the blind, the lights, the phone and the pages', izle: 'Watch the film', metin: 'Read the film as text', altyazi: 'English' },
  urunlerBolumu: { yesil: 'Our', on: '', son: 'Products', tumunu: 'See All', suz: 'Filter products', liste: 'Product list' },
  kapanis: { baslik: 'Which room should we start with?', metin: 'Tell us about your home in a few sentences and we will work out the right list of devices together.', buton: 'Write to Us' },
  odalarSayfasi: {
    ust: 'Room by room', yesil: 'Living', son: 'Rooms', metin: 'Every room needs something different. We look at what you want first, then choose the devices.',
    cihazlar: 'Devices in this room',
    sahneBaslik: { on: 'Pick a', yesil: 'Scene', son: '' }, sahneAlt: 'See how one tap changes the whole home.', sahneSec: 'Scene',
    incele: 'View', isik: 'Lights', perde: 'Curtains', isi: 'Heating', kapi: 'Door', kamera: 'Camera',
  },
  urunlerSayfasi: { ust: 'For your home', yesil: 'Smart', son: 'Products', metin: 'Six basic devices. They all connect to the same hub and you can add them in any order.' },
  urun: { ekle: 'Add to my list', cikar: 'Remove from my list', geri: 'All products', ozellik: 'Features', kurulum: 'Setup', sor: 'Ask About This', benzer: 'Works well with', oda: 'Good for' },
  iletisim: {
    ust: 'Get in touch', yesil: 'Tell Us', son: 'About Home', metin: 'Fill in the form and the products on your list will come along with your message.',
    form: 'Contact form', zorunlu: 'Fields with a star are required.', ad: 'Full name', eposta: 'Email', konu: 'Subject', konuSec: 'Choose a subject', konular: ['New setup', 'Product question', 'Adding to an existing system', 'Other'],
    mesaj: 'Your message', onay: 'I agree that my details are used to answer this message.', gonder: 'Send', gonderiliyor: 'Checking…',
    listem: 'Products on your list', bos: 'Your list is empty. Use the cart button on a product card to add one.',
    adresBaslik: 'Address', adres: ['Akdeniz University', 'Vocational School of Technical Sciences', 'Konyaaltı, Antalya, Türkiye'], epostaBaslik: 'Email',
    hata: { ozet: 'Some fields need your attention.', ad: 'Enter your first and last name.', eposta: 'Enter a valid email, such as name@example.com.', konu: 'Choose a subject.', mesaj: 'Write a message of at least 10 characters.', onay: 'Tick this box to continue.' },
    tamam: 'The form is complete, thank you.', tamamMetin: 'This is a course project, so the form does not deliver messages to a server. If you want your message to reach us, you can send it as an email.', epostaGonder: 'Send as Email', yeni: 'Write a new message',
  },
  yok: { ust: 'Error 404', yesil: 'Lights', son: 'Out', metin: 'The page you are looking for is not here. The address may have changed or been mistyped. Move the torch around or turn the lights on.', buton: 'Back to Home' },
  altbilgi: { tanim: 'A smart home showcase that brings lighting, heating and security together in one hub.', sayfalar: 'Pages', iletisim: 'Contact', not: 'Final project for the Fundamentals of Web Design course. Products and services are examples.', tasarim: 'Interface design', uyarlama: 'adapted to the smart home topic', foto: 'Photos' },
};

export const metinler: Record<Dil, Metin> = { tr, en };
export const EPOSTA = 'emrecanacik@gmail.com';
