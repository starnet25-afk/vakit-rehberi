// Bitki düellosu: 72 bitki ve soru üretimi. Sıra img/b/<sıra>.webp ile aynıdır, değişmesin (albüm de bu sırayı saklar).
import { karma } from './banka.js';
const HAM = `Ak dut|Morus alba|Dutgiller|İpek böceği neredeyse yalnızca dut yaprağı yer.|Ak dutun yaprağıyla hangi hayvan beslenip değerli bir iplik üretir?|İpek böceği|Bal arısı|Kelebek balığı|Karınca
İncir|Ficus carica|Dutgiller|İncirin çiçekleri görünmez, meyve sandığımız kesenin içinde açar.|İncirin çiçekleri nerededir?|Meyvenin içinde|Dalın ucunda|Kökün dibinde|Yaprağın altında
Nar|Punica granatum|Kınagiller|Narın tanelerindeki etli kısım, tohumun sulu kabuğudur.|Nardan yapılan ve salataya dökülen ekşi sos hangisidir?|Nar ekşisi|Sumak|Pekmez|Tahin
Zeytin|Olea europaea|Zeytingiller|Yeşil ve siyah zeytin aynı ağaçtan toplanır, fark olgunluktadır.|Yeşil zeytinle siyah zeytin arasındaki asıl fark nedir?|Olgunluk derecesi|Ağacın cinsi|Ağacın boyu|Çekirdek sayısı
Ceviz|Juglans regia|Cevizgiller|Cevizin yeşil kabuğu eli koyu kahverengiye boyar.|Taze cevizin yeşil kabuğuna dokununca elin ne olur?|Koyu kahverengi olur|Maviye döner|Parlar|Hiçbir şey olmaz
Kestane|Castanea sativa|Kayıngiller|Yenen kestane dikenli bir kılıfın içinde büyür.|Kestaneyi közlemeden önce kabuğu neden çizilir?|Patlamasın diye|Renk alsın diye|Süs olsun diye|Soğusun diye
Kiraz|Prunus avium|Gülgiller|Latince adı "kuş kirazı" gibi bir anlama gelir, çünkü kuşlar bayılır.|Kiraz adının, eski adı Kerasus olan hangi ilimizden geldiği anlatılır?|Giresun|Isparta|Malatya|Bursa
Portakal|Citrus × sinensis|Sedefotugiller|Portakal ağacında aynı anda hem çiçek hem meyve bulunabilir.|Portakal hangi vitaminiyle ünlüdür?|C vitamini|D vitamini|B12 vitamini|K vitamini
Üzüm asması|Vitis vinifera|Asmagiller|Asma, ince bıyıklarıyla tutunarak tırmanır.|Hangi yemek asma yaprağıyla yapılır?|Yaprak sarma|Karnıyarık|İçli köfte|Keşkek
Antep fıstığı|Pistacia vera|Sakızağacıgiller|Erkek ve dişi ağaçları ayrıdır, yalnızca dişi ağaç fıstık verir.|Antep fıstığının meyvesini hangi ağaç verir?|Yalnızca dişi ağaç|Yalnızca erkek ağaç|İkisi de|Yaşlı ağaçlar
Fındık|Corylus avellana|Huşgiller|Dünyada en çok fındık üreten ülke Türkiye'dir.|Dünyada en çok fındığı hangi ülke üretir?|Türkiye|İtalya|İspanya|Brezilya
Çay|Camellia sinensis|Çaygiller|Siyah çay da yeşil çay da bu bitkinin yaprağından yapılır.|Yeşil çayla siyah çayı ayıran nedir?|Yaprağın işlenme biçimi|Farklı bitkiler olmaları|Suyun sıcaklığı|Bardağın şekli
Ayva|Cydonia oblonga|Gülgiller|Ayva pişince sarıdan pembeye, kırmızıya döner.|Ayva uzun süre pişince rengi neye döner?|Pembeye, kırmızıya|Yeşile|Maviye|Siyaha
Muz|Musa × paradisiaca|Muzgiller|Muz aslında ağaç değil, dev bir ottur; gövdesi iç içe geçmiş yapraklardır.|Muz bitkisi aslında nedir?|Dev bir ot|Bir palmiye|Bir çam türü|Bir sarmaşık
Hurma palmiyesi|Phoenix dactylifera|Palmiyegiller|Palmiyelerin gövdesinde odunlu ağaçlardaki gibi yıllık halkalar olmaz.|Ramazanda iftarın ilk lokması sayılan meyvesi hangisidir?|Hurma|Ceviz|Erik|Kiraz
Kızılçam|Pinus brutia|Çamgiller|Akdeniz ve Ege kıyı ormanlarının başlıca ağacıdır.|Kızılçam ormanları en çok hangi kıyılarımızda görülür?|Akdeniz ve Ege|Doğu Karadeniz|Van Gölü çevresi|Ağrı Dağı etekleri
Toros sediri|Cedrus libani|Çamgiller|Lübnan bayrağındaki ağaç bu sedirdir.|Bu ağaç hangi ülkenin bayrağında yer alır?|Lübnan|Kanada|Yunanistan|Mısır
Çınar|Platanus orientalis|Çınargiller|Yüzyıllarca yaşar; köy meydanlarındaki ulu çınarlar bunun örneğidir.|Çınarın gövdesi neden alacalı görünür?|Kabuğu pul pul döküldüğü için|Boyandığı için|Yosun tuttuğu için|Güneşte yandığı için
Meşe|Quercus robur|Kayıngiller|Meyvesine palamut denir, sincapların kışlığıdır.|Meşenin meyvesine ne denir?|Palamut|Kozalak|Başak|Kapsül
Ihlamur|Tilia × europaea|Ebegümecigiller|Ihlamur çayı yaprağından çok çiçeğinden demlenir.|Ihlamur çayı en çok bitkinin neresinden yapılır?|Çiçeğinden|Kökünden|Tohumundan|Reçinesinden
Salkım söğüt|Salix babylonica|Söğütgiller|Su kenarını sever, dalı suya konunca kolayca kök salar.|Söğüt en çok nereyi sever?|Su kenarını|Çölü|Kayalık zirveleri|Kumsalı
Servi|Cupressus sempervirens|Servigiller|Latince adındaki "sempervirens", her zaman yeşil demektir.|Latince adındaki "sempervirens" ne demektir?|Her zaman yeşil|Çok uzun|Hızlı büyüyen|Kokulu
Ardıç|Juniperus communis|Servigiller|Ardıcın mavi "meyvesi" aslında etli bir kozalaktır.|Ardıcın mavi, yuvarlak "meyvesi" aslında nedir?|Etli bir kozalak|Bir çiçek|Bir yumru|Bir fındık
Yalancı akasya|Robinia pseudoacacia|Baklagiller|Akasya balı diye satılan balın kaynağı bu ağacın çiçekleridir.|Bu ağacın kokulu beyaz salkımlarından arılar ne yapar?|Akasya balı|Çam balı|Kestane balı|Kekik balı
Huş|Betula pendula|Huşgiller|Beyaz kabuğu kâğıt gibi ince ince soyulur.|Huş ağacını uzaktan tanıtan özellik nedir?|Beyaz gövdesi|Mavi yaprağı|Dikenleri|Dev meyvesi
At kestanesi|Aesculus hippocastanum|Sabunağacıgiller|Tohumu yenen kestaneye benzer ama yenmez, zehirlidir.|At kestanesi hakkında hangisi doğrudur?|Yenmez, zehirlidir|En lezzetli kestanedir|Yalnız çiğ yenir|Unundan ekmek yapılır
Defne|Laurus nobilis|Defnegiller|Eski Yunan'da kazananlara defne dalından taç takılırdı.|Eski Yunan'da defne dalından ne yapılırdı?|Zafer tacı|Gemi halatı|Kılıç|Yazı kâğıdı
Lale|Tulipa gesneriana|Zambakgiller|Lale, Hollanda'ya 16. yüzyılda Osmanlı topraklarından gitti.|Osmanlı'da hangi döneme bu çiçeğin adı verilmiştir?|Lale Devri|Tanzimat|Kuruluş Dönemi|Meşrutiyet
Gül|Rosa|Gülgiller|Gül yağı için en çok Isparta'da gül yetiştirilir.|Gül bahçeleri ve gül yağıyla ünlü ilimiz hangisidir?|Isparta|Rize|Edirne|Kars
Papatya|Matricaria chamomilla|Papatyagiller|Ortadaki sarı göbek, yüzlerce minik çiçekten oluşur.|Papatyanın sarı göbeği aslında nedir?|Yüzlerce minik çiçek|Tek bir tohum|Bal damlası|Yaprak
Ayçiçeği|Helianthus annuus|Papatyagiller|Genç ayçiçekleri gün boyu güneşi izler, olgunlaşınca doğuya dönük kalır.|Olgun ayçiçekleri genelde hangi yöne bakar?|Doğuya|Batıya|Kuzeye|Yere
Gelincik|Papaver rhoeas|Haşhaşgiller|Buğday tarlalarının kırmızı konuğudur, koparınca çabucak solar.|Gelincik hangi bitkinin yakın akrabasıdır?|Haşhaş|Ayçiçeği|Lale|Gül
Lavanta|Lavandula angustifolia|Ballıbabagiller|Isparta'nın Kuyucak köyü lavanta tarlalarıyla ünlüdür.|Lavanta kesesi dolaba en çok neden konur?|Güzel koku ve güve için|Nem artsın diye|Işık versin diye|Isıtsın diye
Sümbül|Hyacinthus orientalis|Kuşkonmazgiller|Evde, yalnızca su dolu bir vazoda bile çiçek açabilir.|Sümbül neyden büyür?|Soğandan|Çekirdekten fidan olan ağaçtan|Mantardan|Yosundan
Nergis|Narcissus|Nergisgiller|Adını, sudaki yansımasına âşık olan Narkissos'tan alır.|Efsanedeki Narkissos neye âşık olmuştu?|Kendi yansımasına|Bir kuşa|Denize|Aya
Kardelen|Galanthus|Nergisgiller|Toros Dağları kardelen soğanlarıyla dünyaca tanınır.|Kardelen adını nereden alır?|Karın içinden çıkıp açmasından|Karda yenmesinden|Kar gibi erimesinden|Yalnız kutuplarda olmasından
Orkide|Phalaenopsis|Salepgiller|Salep, yabani orkidelerin yumrularından yapılır.|Hangi kış içeceği yabani orkidelerin yumrusundan yapılır?|Salep|Boza|Ihlamur|Şalgam
Ortanca|Hydrangea macrophylla|Ortancagiller|Asitli toprakta çiçekleri mavi, kireçli toprakta pembe olur.|Ortancanın çiçeği mavi mi pembe mi olacak, neye bağlıdır?|Toprağın asitliğine|Ay'ın evresine|Saksının rengine|Sulama saatine
Hercai menekşe|Viola × wittrockiana|Menekşegiller|Soğuğa dayanır, kışın park ve refüjleri renklendirir.|Hercai menekşe parklarda en çok ne zaman dikilir?|Sonbaharda, kışı renklendirsin diye|Yalnız ağustosta|Hiç dikilmez, yabanidir|Yalnız çöl sıcağında
Karanfil|Dianthus caryophyllus|Karanfilgiller|Çaya atılan baharat karanfil bambaşka bir ağacın tomurcuğudur.|Çaya atılan karanfil bu çiçekten mi gelir?|Hayır, başka bir ağacın tomurcuğu|Evet, tohumu|Evet, kökü|Evet, kuru yaprağı
Zambak|Lilium candidum|Zambakgiller|Zambak kediler için çok zehirlidir, kedili eve konmamalı.|Zambak evdeki hangi hayvan için çok tehlikelidir?|Kedi|Kaplumbağa|Papağan|Balık
Begonvil|Bougainvillea|Gecesefasıgiller|Renkli kısımlar yaprak benzeri brakte; asıl çiçek ortadaki küçük beyazdır.|Begonvilin pembe, mor renkli kısımları aslında nedir?|Renkli yapraklar|Taç yaprak|Meyve|Kök
Sardunya|Pelargonium|Turnagagasıgiller|Dalından koparılan parça toprağa dikilince yeni bitki olur.|Sardunya evde en kolay nasıl çoğaltılır?|Dalından çelik alarak|Yaprağını kaynatarak|Çiçeğini kurutarak|Tuzlu suyla
Manolya|Magnolia × soulangeana|Manolyagiller|Manolyalar o kadar eskidir ki ilk ortaya çıktıklarında arılar henüz yoktu.|Manolyayı ilk çağlarda en çok kim tozlaştırıyordu?|Böcekler (kınkanatlılar)|Yarasalar|Balıklar|İnsanlar
Şakayık|Paeonia lactiflora|Şakayıkgiller|Türkiye'de yabani şakayıklara ayı gülü de denir.|Türkiye'de yabani şakayığa halk arasında ne denir?|Ayı gülü|Kurt pençesi|Aslanağzı|Devedikeni
Domates|Solanum lycopersicum|Patlıcangiller|Anavatanı Güney Amerika'dır, bilim insanına göre meyvedir.|Domates bitki bilimine göre nedir?|Meyve|Kök|Yaprak|Tohum
Patlıcan|Solanum melongena|Patlıcangiller|Domates, biber ve patatesle aynı ailedendir.|Hangisi patlıcanın akrabasıdır?|Domates|Havuç|Ispanak|Salatalık
Biber|Capsicum annuum|Patlıcangiller|Acılığı kapsaisin verir; kuşlar bu acıyı hissetmez.|Biberin acısını hangi hayvanlar hissetmez?|Kuşlar|Köpekler|Kediler|İnekler
Pamuk|Gossypium hirsutum|Ebegümecigiller|Pamuk lifleri aslında tohumun üzerindeki tüylerdir.|Pamuk lifi bitkinin neresinden gelir?|Tohumun üstündeki tüylerden|Kökünden|Yaprağından|Gövde kabuğundan
Buğday|Triticum aestivum|Buğdaygiller|İlk kez Bereketli Hilal'de, Karacadağ çevresinin de içinde olduğu bölgede tarıma alındı.|Buğdayın ilk ehlileştirildiği yerlerden sayılan Karacadağ hangi bölgemizdedir?|Güneydoğu Anadolu|Marmara|Ege|Karadeniz
Mısır|Zea mays|Buğdaygiller|Tepedeki püskül erkek, koçan dişi çiçektir.|Mısır hangi kıtadan dünyaya yayılmıştır?|Amerika|Afrika|Avrupa|Avustralya
Enginar|Cynara cardunculus|Papatyagiller|Yediğimiz kısım açmamış çiçek tomurcuğudur.|Enginarın yediğimiz yeri nedir?|Açmamış çiçeği|Kökü|Meyvesi|Tohumu
Balkabağı|Cucurbita maxima|Kabakgiller|Dünyadaki en büyük meyveler balkabaklarıdır, bir tonu aşanlar yetiştirildi.|Yarışma balkabakları ne kadar ağır olabilir?|Bir tondan fazla|En çok 5 kilo|En çok 20 kilo|En çok 50 kilo
Çilek|Fragaria × ananassa|Gülgiller|Üstündeki minik taneler çileğin gerçek meyveleridir.|Çileğin üstündeki minik taneler nedir?|Çileğin gerçek meyveleri|Böcek yumurtası|Kum|Yaprak artığı
Nane|Mentha spicata|Ballıbabagiller|Mentol dilde soğuk algılayıcılarını uyarır, serinlik hissi bundandır.|Nane ağzı neden serinletir?|Mentol soğuk algısını uyardığı için|İçinde buz olduğu için|Suyu dondurduğu için|Tuzlu olduğu için
Fesleğen|Ocimum basilicum|Ballıbabagiller|Yaprağına elinle dokunup elini koklarsan kokusu daha güzel çıkar.|İtalyanların fesleğenle yaptığı yeşil makarna sosu hangisidir?|Pesto|Bolonez|Alfredo|Arabiata
Kekik|Thymus vulgaris|Ballıbabagiller|Kokusunu timol gibi uçucu yağlardan alır.|Kekik suyu nasıl elde edilir?|Damıtılarak|Dondurularak|Kavrularak|Mayalanarak
Biberiye|Salvia rosmarinus|Ballıbabagiller|Eski adı Rosmarinus'tu, 2017'den beri adaçaylarıyla aynı cinste sayılıyor.|Biberiye en çok hangi yemeklere yakışır?|Fırında et ve patatese|Sütlaca|Aşureye|Dondurmaya
Maydanoz|Petroselinum crispum|Maydanozgiller|Havuç, dereotu ve kişnişle aynı ailedendir.|Hangisi maydanozun akrabasıdır?|Havuç|Nane|Ispanak|Roka
Adaçayı|Salvia officinalis|Ballıbabagiller|Salvia adı Latincede iyileştirmek, sağlıkla ilgilidir.|Adaçayının yaprağı nasıldır?|Gümüşi yeşil ve kadifemsi|Kırmızı ve dikenli|Saydam|İğne gibi sivri
Sarımsak|Allium sativum|Nergisgiller|Keskin kokusu ancak diş kesilince ya da ezilince ortaya çıkar.|Türkiye'nin sarımsağıyla ünlü ilçesi hangisidir?|Taşköprü|Alaçatı|Ürgüp|Sapanca
Isırgan|Urtica dioica|Isırgangiller|Tüyleri minik iğneler gibidir, pişirince yakması geçer.|Isırganın yakması nasıl geçer?|Pişirince|Güneşte bırakınca|Üfleyince|Hiç geçmez
Safran|Crocus sativus|Süsengiller|Bir kilo safran için yüz binden fazla çiçek gerekir.|Hangi ilçemiz adını bu bitkiden alır?|Safranbolu|Beypazarı|Göynük|Mudurnu
Aloe vera|Aloe vera|Çirişotugiller|Yaprağının içindeki jel krem ve losyonlarda kullanılır.|Aloe vera suyunu nerede saklar?|Yapraklarında|Çiçeğinde|Saksısında|Dikenlerinde
Dikenli incir|Opuntia ficus-indica|Kaktüsgiller|Yassı yeşil parçalar yaprak değil, gövdedir.|Dikenli incirin yassı yeşil parçaları aslında nedir?|Gövdesi|Yaprağı|Meyvesi|Kökü
Deve tabanı|Monstera deliciosa|Yılanyastığıgiller|Yaprakları büyüdükçe delinir ve yarılır.|Deve tabanının yaprağını ünlü yapan nedir?|Yarıkları ve delikleri|Kırmızı rengi|Dikenleri|Parlayan uçları
Paşa kılıcı|Dracaena trifasciata|Kuşkonmazgiller|Az suyla yaşar, evde en zor ölen bitkilerdendir.|Paşa kılıcını en çok ne öldürür?|Fazla su|Az su|Gölge|Küçük saksı
Kauçuk|Ficus elastica|Dutgiller|Dalı kesilince beyaz, sütümsü bir özsu akar; incirin akrabasıdır.|Salondaki kauçuk, hangi meyvenin yakın akrabasıdır?|İncir|Elma|Muz|Portakal
Barış çiçeği|Spathiphyllum wallisii|Yılanyastığıgiller|Susayınca yapraklarını yere sarkıtır, sulanınca birkaç saatte doğrulur.|Barış çiçeği susadığını nasıl belli eder?|Yaprakları sarkar|Rengi maviye döner|Ses çıkarır|Yeni çiçek açar
Atatürk çiçeği|Euphorbia pulcherrima|Sütleğengiller|Kırmızı kısımlar yapraktır; anavatanı Meksika'dır.|Atatürk çiçeğinin anavatanı neresidir?|Meksika|Çin|Norveç|Mısır
Aşk merdiveni|Nephrolepis exaltata|Eğreltiler|Eğreltidir: çiçek açmaz, tohum vermez, sporla çoğalır.|Aşk merdiveni nasıl çoğalır?|Sporla|Tohumla|Yumurtayla|Kozalakla
Sinekkapan|Dionaea muscipula|Güneşgülügiller|Kapanı, tüylerine kısa sürede iki kez dokunulunca kapanır.|Sinekkapan kapanını ne zaman kapatır?|Tüylerine iki kez dokunulunca|Gece olunca|Yağmur yağınca|Her saat başı`;
export const BITKI = HAM.split('\n').map((s, i) => { const [ad, la, aile, bilgi, soru, ...c] = s.split('|'); return { i, ad, la, aile, bilgi, soru, c }; });
const GRUP = [['Ağaçlar', 0, 27], ['Çiçekler', 27, 45], ['Tarla ve bahçe', 45, 54], ['Mutfak otları', 54, 63], ['Ev bitkileri', 63, 72]];
export const GRUPLAR = GRUP.map(([ad, a, b]) => ({ ad, l: BITKI.slice(a, b) }));
/** Aynı gruptan üç yanlış; f ile benzeyen (aynı aile gibi) olanlar elenir */
const yanlis = (b, r, f = () => true) => karma(GRUPLAR.find(g => g.l.includes(b)).l.filter(x => x !== b && f(x)), r).slice(0, 3);
const TIP = ['ad', 'yakin', 'bilgi', 'resim', 'ad', 'latin', 'bilgi', 'yakin', 'resim', 'aile'];
/** n soru. tip: ad (resim → ad), yakin (yakından başlar), resim (ad → dört resim), latin, aile, bilgi. gor: son sorulan bitkiler */
export function bitkiSor(n, r = Math.random, gor = []) {
  const s = karma(BITKI.filter(b => !gor.includes(b.i)), r).slice(0, n), tip = ['ad', ...karma(Array.from({ length: n - 1 }, (_, i) => TIP[(i + 1) % 10]), r)];
  return s.map((b, i) => {
    const t = tip[i]; let d, y, soru;
    if (t === 'resim') { d = b.i; y = yanlis(b, r).map(x => x.i); soru = `Hangisi ${b.ad.toLocaleLowerCase('tr').replace('atatürk', 'Atatürk').replace('antep', 'Antep').replace('toros', 'Toros')}?`; }
    else if (t === 'latin') { d = b.la; y = yanlis(b, r, x => x.la !== x.ad).map(x => x.la); soru = 'Bilimsel adı hangisi?'; if (b.la === b.ad) return yap('bilgi', b, b.soru, b.c[0], b.c.slice(1), r); }
    else if (t === 'aile') { d = b.aile; const a = karma([...new Set(BITKI.map(x => x.aile))].filter(x => x !== d), r); y = a.slice(0, 3); soru = 'Hangi aileden?'; }
    else if (t === 'bilgi') { [d, ...y] = b.c; soru = b.soru; }
    else { d = b.ad; y = yanlis(b, r).map(x => x.ad); soru = t === 'yakin' ? 'Yakından bak, hangi bitki?' : 'Bu hangi bitki?'; }
    return yap(t, b, soru, d, y, r);
  });
}
const yap = (tip, b, s, dogru, y, r) => { const c = karma([dogru, ...y], r); return { tip, b: b.i, k: GRUP.find(([, a, z]) => b.i >= a && b.i < z)[0], s, c, d: c.indexOf(dogru) }; };
