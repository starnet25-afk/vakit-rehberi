// Türkiye fethi: "Beni oku" ve tiyolar · Designed ByNoKTa
// Bir kural değişirse burası da değişmeli.
import { e, $, pencere, kapat } from './ortak.js';
const KISA = [['1', 'Haritadan bir ile, sonra ilçeye, sonra köye dokun.'], ['2', '10 soruluk yarışı geç, köy senin olsun. En az 6 doğru lazım.'], ['3', 'Sarı çizginin içinde köy köy ilerle.'], ['4', 'Köyleri topla ilçeyi al, ilçeleri topla ili al.']];
const BOLUM = [
  ['🚩', 'Köy, ilçe ve il almak', ['Köy için 10 soruda 6, ilçe için 7, il için 8 doğru gerekir. Büyüdükçe sorular zorlaşır.', 'İlçeyi alabilmek için o ilçedeki köy ve mahallelerin en az yüzde 75\'i senin ya da takımının olmalı. Kaç köyün kaldığı ilçe ekranında yazar.', 'İli alabilmek için o ilden 3 ilçeniz olmalı.', 'İlçeyi alan oraya kaymakam, ili alan vali olur. Unvanın haritadaki bayrağında görünür.', 'Köy 1, ilçe 5, il 25 puandır. Aynı yeri günde bir kez deneyebilirsin.']],
  ['🧭', 'Nereye saldırabilirim?', ['İlk bayrağını istediğin köye dikersin.', 'Sonra kendi ilçendeki ve sınır komşusu ilçelerdeki köylere gidersin. Sarı çizgi bu cepheyi gösterir.', 'Günde bir uzak sefer hakkın var: sınırın dışındaki bir köyü daha zor sorularla denersin. Alırsan orada yeni cephen açılır.', 'Hiç yerin kalmazsa yine istediğin yerden başlarsın. Adalar ve boğazlar köprü ya da vapurla bağlıdır.']],
  ['🛡️', 'Sahipli yere saldırmak, savunmak', ['Başkasının yerine saldırınca o da aynı 10 soruyu çözer. Bunun için 24 saati vardır.', 'Çok bilen kazanır, eşitlikte hızlı olan. Gelmezse yeri alırkenki puanı onun yerine savunur.', 'Yeni alınan ya da korunan yer 24 saat saldırıya kapalıdır.']],
  ['🔥', 'İntikam', ['Köyünü kaybettiysen 24 saat içinde geri almayı deneyebilirsin.', 'İntikamda sınır ve koruma sayılmaz. Meydan okuman bir kez savunulursa intikam hakkın biter.', 'Dikkat: geri aldığın köy için rakibinin de intikam hakkı doğar.']],
  ['⚔️', 'VS atmak', ['Haritada yeşil halkalı yüz o an çevrimiçidir. Dokun, VS at.', 'İkiniz de ortaya birer köy koyarsınız. 5 soruyu aynı anda çözersiniz, kazanan ötekinin köyünü alır.', '5 sorunun 2\'si sayı sorusudur. İkiniz de bilemezseniz en yakın tahmin puanı alır.', 'Berabere biterse köyler yerinde kalır. Rakibin yerine dokununca da çevrimiçiyse VS düğmesi çıkar.']],
  ['🤝', 'Takım', ['En çok 5 kişi olursunuz. Menüden Takım\'a gir, kur ve kodu arkadaşına gönder.', 'Topraklarınız tek renge boyanır. İlçe için yüzde 75\'i, il için 3 ilçeyi birlikte doldurursunuz.', 'Birbirinizin sınırından da ilerlersiniz. Takım arkadaşının yerine saldıramazsın.']],
  ['🎨', 'Bayrağın', ['Bayrağım\'a gir: rengini, desenini, simgesini seç "Kendi bayrağını çiz" ile parmağınla resmini yap ya da "Resim yükle" ile galerinden ekle.', 'Ana ekranda adına dokununca profiline kendi resmini de koyabilirsin. Resmi uygunsuz olan birinin yerlerine dokunup resimlerini gizleyebilirsin.', 'Aldığın köyler haritada senin rengine, kaymakam olduğun ilçe bayrağına boyanır. Herkes görür.', 'Takımdaysan rengi takımın kurucusu seçer.']]
];
/** ilk: oyuna ilk girişte kendiliğinden açılır */
export function beniOku(ilk) {
  localStorage.setItem('cb_oku', '1'); pencere('Beni oku', e('p', 'Amaç: Türkiye haritasını bilginle ele geçirmek.'), e('ol.foku', KISA.map(([n, m]) => e('li', e('b', n), e('span', m)))), e('div.fokub', BOLUM.map(([s, ad, l]) => e('details', e('summary', e('i', s), ad), e('ul', l.map(x => e('li', x)))))), e('p.not', 'Haritanın üstündeki "Beni oku" düğmesi burayı hep açar. Köylerin haritadaki noktaları temsilîdir.'), e('button.ana', { onclick: kapat }, ilk ? 'Anladım, başlayalım' : 'Anladım')); $('.pencere').scrollTop = 0;
}
export const okudu = () => !!localStorage.getItem('cb_oku');
// [anahtar, yazı, ne zaman uygun]. Uygun olanlardan en az gösterileni seçilir; baştakiler önceliklidir.
const TIYO = [
  ['ilk', 'İlk bayrak için az köylü bir ilçe seç: yüzde 75\'i daha çabuk dolar.', F => !F.benim().length],
  ['intikam', 'İntikam hakkın var! Koruma altında olsa bile 24 saat içinde köyüne saldırabilirsin.', F => F.intikamlar().length],
  ['savun', 'Kuşatılan yerini savunmayı unutma. Gelmezsen alırkenki puanın savunur.', F => F.du?.some(d => d.sav === F.D.ben.id)],
  ['uzak', 'Uzak sefer hakkın duruyor. Günde bir kez sınırının dışında yeni cephe açabilirsin.', F => F.benim().length && !F.D.hak.u],
  ['takim', 'Yüzde 75 tek başına uzun sürer. Menüden takım kur, köyleri birlikte toplayın.', F => !F.D.deneme && F.benim().length > 1 && !F.D.takim(F.D.ben.id)],
  ['bayrak', 'Bayrağını kendin çizebilirsin: Bayrağım, sonra Kendi bayrağını çiz.', F => F.benim().length && !F.D.by.has(F.D.ben.id)],
  ['vs', 'Haritada yeşil halkalı biri var. Yüzüne dokun, VS at, köyünü kap.', F => F.vs?.l?.length && F.benim().length],
  ['hiz', 'Eşitlikte hızlı olan kazanır. Bildiğin soruda oyalanma.', () => 1],
  ['bos', 'Bilmiyorsan da bir şık işaretle: boş bırakmak da yanlış sayılır.', () => 1],
  ['puan', 'Yüksek puanla aldığın yeri korumak kolaydır: sen gelmezsen o puan savunur.', () => 1],
  ['koruma', 'Yeni aldığın yer 24 saat güvende. O sırada komşu köye geç.', F => F.benim().length],
  ['ara', 'İlçeyi açınca köyünün adını arayabilirsin. Kendi köyünü aldın mı?', () => 1],
  ['yerim', 'Üstteki adına dokun: bütün yerlerini görür, istediğine atlarsın.', F => F.benim().length > 1],
  ['tahmin', 'VS\'de sayıyı bilmiyorsan boş bırakma: en yakın tahmin puan alır.', F => F.vs],
  ['ucuz', 'VS\'de ortaya en az önemli köyünü koy. Cephenin ucundakini sakla.', F => F.vs && F.benim().length > 1],
  ['gunluk', 'Bir köyü kaçırdıysan üzülme: aynı ilçedeki başka köyü hemen deneyebilirsin.', () => 1]
];
export function tiyo(F) { let g = {}; try { g = JSON.parse(localStorage.getItem('cb_tiyo')) || {}; } catch { } const l = TIYO.filter(t => t[2](F)).map((t, i) => [t, (g[t[0]] || 0) * 100 + i]).sort((a, b) => a[1] - b[1]), t = l[0][0]; g[t[0]] = (g[t[0]] || 0) + 1; localStorage.setItem('cb_tiyo', JSON.stringify(g)); return t[1]; }
export const tiyoEl = F => { const s = e('span', tiyo(F)); return e('button.ftiyo', { onclick: () => { s.textContent = tiyo(F); }, 'aria-label': 'Tiyo. Dokun, başkasını göster' }, e('b', 'Tiyo'), s); };
