// Tanıtım filminin metni. Altyazı dosyası (.vtt) ve sayfadaki yazılı hâl aynı listeden çıkar.
import type { Dil } from './yollar';
export const sure = 'PT1M1S';
type Satir = [bas: number, son: number, metin: string];
export const satirlar: Record<Dil, Satir[]> = {
  tr: [
    [0, 4.4, '[Yumuşak müzik] Akıllı Ev. Işık, perde ve ısı tek yerden.'],
    [4.8, 9.4, 'Ev güne uyar. Sabah perde açılır, oda aydınlanır.'],
    [9.4, 13.8, 'Akşam perde iner, lambalar ve LED’ler sırayla yanar.'],
    [14.2, 20.2, 'Kontrol sizde. Telefondan film sahnesini ve LED rengini seçin.'],
    [20.2, 25.6, 'Parlaklığı kısın ya da perdeyi açın, oda o anda değişir.'],
    [26, 31.8, 'Odalar sayfasında ısıyı çevirin ve bir sahne deneyin.'],
    [31.8, 34.6, 'Fotoğraftaki noktalar hangi cihazın nerede olduğunu gösterir.'],
    [35, 42.6, 'Ürünleri türe göre süzün, beğendiklerinizi listeye ekleyin.'],
    [43, 49.2, 'İletişim formunda listeniz hazır. Adınızı ve mesajınızı yazın.'],
    [49.6, 55.6, 'Site telefonda, tablette ve bilgisayarda, Türkçe ve İngilizce açılır.'],
    [56, 61, 'Akıllı Ev: akilliev.emrecanacik.com.tr'],
  ],
  en: [
    [0, 4.4, '[Soft music] Smart Home. Lights, blinds and heating, from one place.'],
    [4.8, 9.4, 'The home follows the day. In the morning the blind goes up and light comes in.'],
    [9.4, 13.8, 'In the evening the blind comes down and the lamps and LEDs light in turn.'],
    [14.2, 20.2, 'You are in control. Pick the film scene and an LED colour on the phone.'],
    [20.2, 25.6, 'Dim the strip or open the blind, and the room changes at once.'],
    [26, 31.8, 'On the Rooms page, turn the heating dial and try a scene.'],
    [31.8, 34.6, 'The dots on the photo show which device goes where.'],
    [35, 42.6, 'Filter the products by type and add the ones you like to your list.'],
    [43, 49.2, 'Your list is ready in the contact form. Add your name and message.'],
    [49.6, 55.6, 'The site works on phone, tablet and computer, in Turkish and English.'],
    [56, 61, 'Smart Home: akilliev.emrecanacik.com.tr/en'],
  ],
};
const an = (s: number) => `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(3).padStart(6, '0')}`;
export const vtt = (dil: Dil) => 'WEBVTT\n\n' + satirlar[dil].map(([a, b, m]) => `${an(a)} --> ${an(b)}\n${m}\n`).join('\n');
export const kisa = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
