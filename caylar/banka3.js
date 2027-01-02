// arac/soru.mjs üretir, elle değiştirme (kaynak: ham/soru) · Designed ByNoKTa
const ac = g => Object.entries(g).flatMap(([k, s]) => s.split('\n').map(l => [k, ...l.split('|')]));
export const EK3 = ac({
  'Tarih': "Malazgirt'te Bizans ordusunun başındaki imparator kimdi?|Romen Diyojen|Konstantin|Justinianus|Herakleios\n\
Miryokefalon Savaşı hangi devletle Bizans arasında yapıldı?|Anadolu Selçuklu Devleti|Osmanlı Devleti|Büyük Selçuklu Devleti|Safevî Devleti\n\
Anadolu Selçuklularının Moğollara yenildiği 1243 tarihli savaş hangisidir?|Kösedağ|Miryokefalon|Malazgirt|Dandanakan\n\
Göktürk Kitabeleri günümüzde hangi ülkededir?|Moğolistan|Kazakistan|Çin|Türkiye\n\
Truva kazılarıyla ünlenen Alman kimdir?|Heinrich Schliemann|Carl Humann|Howard Carter|Theodor Mommsen\n\
Tutankhamun'un mezarını 1922'de bulan arkeolog kimdir?|Howard Carter|Heinrich Schliemann|Arthur Evans|Osman Hamdi Bey\n\
Yerleşik hayata geçen ilk Türk devleti olarak bilinen hangisidir?|Uygurlar|Göktürkler|Avrupa Hunları|Kırgızlar\n\
İslamiyeti kabul eden ilk büyük Türk devletlerinden, Satuk Buğra Han'ın devleti hangisidir?|Karahanlılar|Göktürkler|Uygurlar|Avarlar\n\
Babür Devleti nerede kuruldu?|Hindistan|Mısır|Anadolu|Balkanlar\n\
Birinci Haçlı Seferi sırasında Anadolu Selçuklu sultanı kimdi?|I. Kılıç Arslan|Alparslan|Melikşah|II. Kılıç Arslan\n\
Osmanlı tarihinde Fetret Devri hangi savaştan sonra başladı?|Ankara Savaşı|Varna Savaşı|Niğbolu Savaşı|Çaldıran Savaşı\n\
Fetret Devri'ni bitirip devleti yeniden toparlayan padişah kimdir?|Çelebi Mehmed|II. Murad|Musa Çelebi|Yıldırım Bayezid\n\
Rumeli Hisarı'nı yaptıran padişah kimdir?|Fatih Sultan Mehmed|Yıldırım Bayezid|II. Bayezid|Kanuni Sultan Süleyman\n\
İstanbul'un fethinde kullanılan büyük topların döküm ustası kimdir?|Urban|Lagari Hasan Çelebi|Humbaracı Ahmed Paşa|Baron de Tott\n\
İstanbul fethedildiğinde Bizans imparatoru kimdi?|XI. Konstantinos|Romen Diyojen|I. Justinianus|VIII. Mihail\n\
Fatih Sultan Mehmed'in hocası kimdir?|Akşemseddin|Şeyh Edebali|Ebussuud Efendi|Zenbilli Ali Efendi\n\
Osman Gazi'nin kayınpederi ve manevi yol göstericisi kimdir?|Şeyh Edebali|Akşemseddin|Hacı Bayram Veli|Molla Gürani\n\
Trabzon Rum İmparatorluğu'na son veren padişah kimdir?|Fatih Sultan Mehmed|II. Bayezid|Yavuz Sultan Selim|II. Murad\n\
Mısır'ı Osmanlı topraklarına katan padişah kimdir?|Yavuz Sultan Selim|Kanuni Sultan Süleyman|Fatih Sultan Mehmed|II. Selim\n\
Mercidabık ve Ridaniye savaşları hangi devlete karşı yapıldı?|Memlükler|Safevîler|Akkoyunlular|Venedik\n\
Mohaç Meydan Savaşı hangi ülkeye karşı yapıldı?|Macaristan|Lehistan|Venedik|Rusya\n\
Osmanlı donanmasının ağır yenilgi aldığı 1571 tarihli deniz savaşı hangisidir?|İnebahtı|Preveze|Çeşme|Navarin\n\
Kıbrıs hangi padişah döneminde Osmanlı topraklarına katıldı?|II. Selim|Kanuni Sultan Süleyman|III. Murad|Yavuz Sultan Selim\n\
Kanuni Sultan Süleyman hangi kale kuşatması sırasında vefat etti?|Zigetvar|Viyana|Belgrad|Rodos\n\
Birinci Viyana Kuşatması hangi padişah zamanında yapıldı?|Kanuni Sultan Süleyman|IV. Mehmed|II. Selim|IV. Murad\n\
Osmanlı'nın ilk büyük toprak kaybı olarak bilinen 1699 antlaşması hangisidir?|Karlofça|Pasarofça|Küçük Kaynarca|Zitvatorok\n\
Lale Devri hangi antlaşmadan sonra başladı?|Pasarofça|Karlofça|Kasr-ı Şirin|Edirne\n\
Bugünkü Türkiye-İran sınırının temeli sayılan 1639 antlaşması hangisidir?|Kasr-ı Şirin|Amasya|Nasuh Paşa|Ferhat Paşa\n\
Bağdat'ı 1638'de geri alan padişah kimdir?|IV. Murad|Kanuni Sultan Süleyman|I. Ahmed|IV. Mehmed\n\
Sultanahmet Camii'ni yaptıran padişah kimdir?|I. Ahmed|Fatih Sultan Mehmed|III. Ahmed|II. Bayezid\n\
Nizam-ı Cedid yeniliklerini başlatan padişah kimdir?|III. Selim|II. Mahmud|I. Abdülmecid|III. Mustafa\n\
Yeniçeri Ocağı'nın kaldırılmasına ne ad verilir?|Vaka-i Hayriye|Vaka-i Vakvakiye|Sened-i İttifak|Islahat\n\
Osmanlı'nın ilk anayasası hangisidir?|Kanun-i Esasi|Sened-i İttifak|Mecelle|Teşkilat-ı Esasiye\n\
Dolmabahçe Sarayı'nı yaptıran padişah kimdir?|Abdülmecid|Abdülaziz|II. Abdülhamid|II. Mahmud\n\
Osmanlı Devleti'nin son padişahı kimdir?|VI. Mehmed Vahdeddin|V. Mehmed Reşad|II. Abdülhamid|Abdülmecid Efendi\n\
Son Osmanlı halifesi kimdir?|Abdülmecid Efendi|Vahdeddin|Mehmed Reşad|II. Abdülhamid\n\
Plevne Savunması'nın kahramanı kimdir?|Gazi Osman Paşa|Gazi Ahmed Muhtar Paşa|Enver Paşa|Fahreddin Paşa\n\
93 Harbi olarak bilinen savaş hangi ülkeyle yapıldı?|Rusya|Avusturya|İngiltere|İtalya\n\
Erzurum'da Aziziye Tabyası savunmasının simge ismi kimdir?|Nene Hatun|Kara Fatma|Halide Edip|Şerife Bacı\n\
Trablusgarp Savaşı hangi ülkeyle yapıldı?|İtalya|Fransa|İngiltere|İspanya\n\
Saraybosna'da 1914'te öldürülen veliaht kimdir?|Franz Ferdinand|Franz Joseph|II. Wilhelm|II. Nikolay\n\
Kut'ül Amare Zaferi hangi ülkeye karşı kazanıldı?|İngiltere|Rusya|Fransa|İtalya\n\
Çanakkale'de mermiyi tek başına sırtlayan topçu kimdir?|Seyit Onbaşı|Yahya Çavuş|Hasan Tahsin|Şahin Bey\n\
Çanakkale Boğazı'na mayın döken ünlü gemi hangisidir?|Nusret|Hamidiye|Yavuz|Bandırma\n\
Atatürk'ün 'Size ölmeyi emrediyorum' dediği alay hangisidir?|57. Alay|27. Alay|19. Alay|72. Alay\n\
Atatürk'ü Samsun'a götüren gemi hangisidir?|Bandırma Vapuru|Nusret|Alemdar|Hamidiye\n\
İzmir'in işgalinde ilk kurşunu atan gazeteci kimdir?|Hasan Tahsin|Yunus Nadi|Ahmed Emin|Falih Rıfkı\n\
Erzurum Kongresi hangi ayda başladı?|Temmuz 1919|Eylül 1919|Mayıs 1919|Nisan 1920\n\
Sivas Kongresi hangi ayda toplandı?|Eylül 1919|Temmuz 1919|Haziran 1919|Ocak 1920\n\
TBMM hangi tarihte açıldı?|23 Nisan 1920|29 Ekim 1923|19 Mayıs 1919|30 Ağustos 1922\n\
Osmanlı'nın imzaladığı ama hiç yürürlüğe girmeyen 1920 antlaşması hangisidir?|Sevr|Lozan|Mudanya|Mondros\n\
TBMM'nin imzaladığı ilk uluslararası antlaşma hangisidir?|Gümrü|Moskova|Kars|Ankara\n\
'Hattı müdafaa yoktur, sathı müdafaa vardır' sözü hangi savaşta söylendi?|Sakarya|Büyük Taarruz|Birinci İnönü|Çanakkale\n\
Sakarya Meydan Savaşı yaklaşık kaç gün sürdü?|22 gün|7 gün|45 gün|90 gün\n\
Atatürk'e gazilik unvanı ve mareşallik rütbesi hangi savaştan sonra verildi?|Sakarya|Çanakkale|İkinci İnönü|Büyük Taarruz\n\
Büyük Taarruz hangi gün başladı?|26 Ağustos 1922|30 Ağustos 1922|9 Eylül 1922|13 Eylül 1921\n\
İzmir'in kurtuluş günü hangisidir?|9 Eylül 1922|30 Ağustos 1922|6 Ekim 1923|11 Ekim 1922\n\
Lozan'da Türk heyetinin başkanı kimdi?|İsmet İnönü|Rauf Orbay|Kâzım Karabekir|Fethi Okyar\n\
Tevhid-i Tedrisat Kanunu hangi alanla ilgilidir?|Eğitim|Vergi|Askerlik|Tarım\n\
Türk Medeni Kanunu hangi ülkeden örnek alındı?|İsviçre|Fransa|Almanya|İtalya\n\
Türkiye'nin ilk siyasi partisi hangisidir?|Cumhuriyet Halk Fırkası|Demokrat Parti|Serbest Cumhuriyet Fırkası|Terakkiperver Cumhuriyet Fırkası\n\
Boğazların Türkiye'ye bırakıldığı 1936 sözleşmesi hangisidir?|Montrö|Lozan|Sevr|Balkan Paktı\n\
Atatürk'ün Nutuk'u okuduğu yıl hangisidir?|1927|1923|1933|1938\n\
Dünyanın ilk kadın savaş pilotu olarak tanınan Türk kimdir?|Sabiha Gökçen|Bedriye Tahir|Vecihi Hürkuş|Afet İnan\n\
Türkiye'nin üçüncü cumhurbaşkanı kimdir?|Celal Bayar|İsmet İnönü|Cemal Gürsel|Cevdet Sunay\n\
Türk askeri 1950'de hangi savaş için Asya'ya gitti?|Kore Savaşı|Vietnam Savaşı|Çin İç Savaşı|Körfez Savaşı\n\
Marmara Depremi hangi tarihte oldu?|17 Ağustos 1999|12 Kasım 1999|17 Ağustos 1998|23 Ekim 2011\n\
Roma'nın ilk imparatoru kimdir?|Augustus|Jül Sezar|Neron|Trajan\n\
'Veni, vidi, vici' sözüyle bilinen Romalı kimdir?|Jül Sezar|Augustus|Neron|Hadrianus\n\
Jül Sezar 'Geldim, gördüm, yendim' sözünü bugünkü hangi ilimizdeki zafer üzerine söyledi?|Tokat|Çorum|Sivas|Amasya\n\
Roma yakılırken lir çaldığı anlatılan imparator kimdir?|Neron|Caligula|Augustus|Trajan\n\
Büyük İskender'in hocası kimdir?|Aristoteles|Sokrates|Platon|Pisagor\n\
Büyük İskender hangi ülkenin kralıydı?|Makedonya|Sparta|Pers|Trakya\n\
Gordion düğümünü kılıcıyla kesen kimdir?|Büyük İskender|Kral Midas|Kroisos|Dara\n\
Zenginliğiyle dillere destan, 'Karun' diye bilinen Lidya kralı kimdir?|Kroisos|Midas|Hattuşili|Argişti\n\
Tarihin bilinen ilk yazılı barış antlaşması hangisidir?|Kadeş|Apameia|Amasya|Westfalya\n\
Babil'in ünlü kanunlarını yaptıran kral kimdir?|Hammurabi|Nabukadnezar|Sargon|Asurbanipal\n\
Yüz Yıl Savaşları hangi iki ülke arasında oldu?|İngiltere ve Fransa|İspanya ve Portekiz|Almanya ve Rusya|Hollanda ve İngiltere\n\
Fransa'yı Yüz Yıl Savaşları'nda yüreklendiren genç kız kimdir?|Jeanne d'Arc|Marie Antoinette|Josephine|Charlotte Corday\n\
Avrupa'da 14. yüzyılda milyonlarca kişiyi öldüren salgın hangisidir?|Veba|Kolera|Çiçek|İspanyol gribi\n\
Matbaayı Avrupa'da hareketli harflerle geliştiren kimdir?|Johannes Gutenberg|Leonardo da Vinci|Martin Luther|Galileo Galilei\n\
Reform hareketini 95 teziyle başlatan kimdir?|Martin Luther|Jean Calvin|Erasmus|Thomas More\n\
Rönesans hangi ülkede başladı?|İtalya|Fransa|Hollanda|İngiltere\n\
Dünyanın çevresini dolaşan ilk seferi başlatan denizci kimdir?|Macellan|Kristof Kolomb|Vasco da Gama|James Cook\n\
Ümit Burnu'nu dolaşıp Hindistan'a deniz yoluyla ulaşan kimdir?|Vasco da Gama|Macellan|Amerigo Vespucci|Bartolomeu Dias\n\
Amerika kıtasının adı kimden gelir?|Amerigo Vespucci|Kristof Kolomb|Amerikan yerlileri|Hernan Cortes\n\
ABD'nin ilk başkanı kimdir?|George Washington|Abraham Lincoln|Thomas Jefferson|Benjamin Franklin\n\
ABD'de köleliği kaldıran başkan olarak bilinen kimdir?|Abraham Lincoln|George Washington|Theodore Roosevelt|John F. Kennedy\n\
Bastille baskını hangi ülkenin tarihinde dönüm noktasıdır?|Fransa|İspanya|İngiltere|Belçika\n\
Fransız İhtilali'nde giyotinle idam edilen kral kimdir?|XVI. Louis|XIV. Louis|Napolyon|I. François\n\
'Güneş Kral' diye anılan Fransa kralı kimdir?|XIV. Louis|XVI. Louis|IV. Henri|I. François\n\
Napolyon'un son yenilgisi olan savaş hangisidir?|Waterloo|Austerlitz|Trafalgar|Leipzig\n\
Napolyon'un öldüğü ada hangisidir?|Saint Helena|Elba|Korsika|Malta\n\
Napolyon'un doğduğu ada hangisidir?|Korsika|Elba|Sardinya|Sicilya\n\
Sanayi Devrimi hangi ülkede başladı?|İngiltere|Almanya|ABD|Fransa\n\
Rusya'nın son çarı kimdir?|II. Nikolay|Büyük Petro|III. Aleksandr|Korkunç İvan\n\
Almanya'nın birliğini sağlayan 'Demir Şansölye' kimdir?|Otto von Bismarck|II. Wilhelm|Metternich|Hindenburg\n\
'Bir hayalim var' konuşmasıyla bilinen kimdir?|Martin Luther King|Malcolm X|Nelson Mandela|Barack Obama\n\
İkinci Dünya Savaşı Almanya'nın hangi ülkeye saldırmasıyla başladı?|Polonya|Fransa|Rusya|Belçika\n\
Japonya'nın 1941'de saldırdığı ABD üssü hangisidir?|Pearl Harbor|Guam|Midway|San Diego\n\
İlk atom bombası hangi şehre atıldı?|Hiroşima|Nagazaki|Tokyo|Osaka\n\
İkinci Dünya Savaşı sırasında günlük tutan Yahudi kız kimdir?|Anne Frank|Sophie Scholl|Jeanne d'Arc|Helen Keller\n\
Güney Amerika'nın bağımsızlığında 'Kurtarıcı' diye anılan kimdir?|Simon Bolivar|Fidel Castro|Che Guevara|Pancho Villa\n\
Glasnost ve perestroyka politikalarıyla bilinen lider kimdir?|Mihail Gorbaçov|Boris Yeltsin|Nikita Kruşçev|Leonid Brejnev\n\
Libya'da İtalyanlara karşı direnişin simge ismi kimdir?|Ömer Muhtar|Cemal Abdünnasır|Emir Abdülkadir|Habib Burgiba\n\
Süveyş Kanalı'nı 1956'da millileştiren Mısır lideri kimdir?|Cemal Abdünnasır|Enver Sedat|Hüsnü Mübarek|Kral Faruk\n\
Osmanlı ordusunda devşirme yoluyla asker yetiştiren ocak hangisidir?|Yeniçeri Ocağı|Nizam-ı Cedid|Asakir-i Mansure|Tımarlı Sipahi\n\
Osmanlı sarayında devlet adamı yetiştiren okul hangisidir?|Enderun|Mülkiye|Harbiye|Galata\n\
'On Binlerin Dönüşü'nü yazan Yunan tarihçi kimdir?|Ksenophon|Herodot|Thukydides|Homeros\n\
'Tarihin babası' diye anılan Halikarnaslı kimdir?|Herodot|Homeros|Strabon|Thales\n\
İpek Yolu hangi ülkeden başlardı?|Çin|Hindistan|İran|Mısır\n\
İnkaların dağ başındaki ünlü kenti hangisidir?|Machu Picchu|Chichen Itza|Tikal|Teotihuacan\n\
Vikingler hangi bölgenin halkıydı?|İskandinavya|Balkanlar|İber Yarımadası|Kafkasya\n\
Japonya'da askeri yöneticiye verilen unvan hangisidir?|Şogun|Samuray|Ninja|Geyşa\n\
Cengiz Han'ın asıl adı nedir?|Temuçin|Kubilay|Ögeday|Toluy\n\
Mostar Köprüsü hangi ülkededir?|Bosna-Hersek|Kuzey Makedonya|Sırbistan|Arnavutluk\n\
Ünlü Türk denizci Seydi Ali Reis'in gezi kitabı hangisidir?|Mir'atü'l-Memalik|Kitab-ı Bahriye|Seyahatname|Cihannüma",
  'Genel': "Dünya Kadınlar Günü hangi gündür?|8 Mart|14 Şubat|1 Mayıs|21 Mart\n\
Türkiye'de Öğretmenler Günü hangi gündür?|24 Kasım|10 Kasım|29 Ekim|5 Ekim\n\
Dünya Çevre Günü hangi gündür?|5 Haziran|22 Nisan|1 Mayıs|16 Ekim\n\
Satrançta oyun başında her oyuncunun kaç piyonu vardır?|8|6|10|12\n\
Satrançta L biçiminde hareket eden taş hangisidir?|At|Fil|Kale|Vezir\n\
Tavlada rakibin hiç pul toplayamadan oyunu kaybetmesine ne denir?|Mars|Kapı|Kırık|Hep yek\n\
Okeyde kaç renk taş vardır?|4|3|5|6\n\
Jokersiz bir iskambil destesinde kaç kâğıt vardır?|52|48|54|40\n\
İskambilde kırmızı olan işaretler hangileridir?|Kupa ve karo|Maça ve sinek|Kupa ve maça|Karo ve sinek\n\
Bir zarın karşılıklı yüzlerinin toplamı kaçtır?|7|6|8|9\n\
Domino takımında en yüksek taş hangisidir?|6-6|7-7|5-5|9-9\n\
Bir deste kaç tanedir?|10|12|20|6\n\
Bir günde kaç dakika vardır?|1440|3600|1240|2400\n\
Artık yıl kaç yılda bir gelir?|4|2|5|10\n\
Hangi ay 30 gün çeker?|Eylül|Ağustos|Temmuz|Ocak\n\
Arka arkaya gelen hangi iki ay 31 gün çeker?|Temmuz ve ağustos|Mart ve nisan|Mayıs ve haziran|Eylül ve ekim\n\
Trafikte üçgen levhalar genelde ne bildirir?|Tehlike uyarısı|Park yeri|Yasak|Bilgi\n\
'Dur' levhasının biçimi nasıldır?|Sekizgen|Üçgen|Daire|Kare\n\
Türkiye'nin internet ülke uzantısı hangisidir?|.tr|.tk|.tu|.tc\n\
İnternette 'www' açılımındaki 'web' ne demektir?|Ağ|Dünya|Sayfa|Yol\n\
Klavyede kopyalama kısayolu hangisidir?|Ctrl + C|Ctrl + V|Ctrl + X|Ctrl + Z\n\
Klavyede son işlemi geri alan kısayol hangisidir?|Ctrl + Z|Ctrl + A|Ctrl + P|Ctrl + S\n\
Türkçe bilgisayarlarda en yaygın iki klavye düzeni hangileridir?|Q ve F|Q ve A|F ve Z|E ve R\n\
1 kilobayt ikili sistemde kaç bayttır?|1024|1000|512|2048\n\
Mors alfabesinde üç nokta hangi harftir?|S|O|E|T\n\
'SOS' çağrısı ne için kullanılır?|Tehlikede yardım istemek|Selam vermek|Hava bildirmek|Rota sormak\n\
Görme engellilerin kullandığı kabartma yazıyı kim geliştirdi?|Louis Braille|Samuel Morse|Helen Keller|Alexander Graham Bell\n\
Kızılay'ın simgesi hangisidir?|Kırmızı hilal|Kırmızı haç|Yeşil hilal|Beyaz güvercin\n\
Barışın simgesi sayılan kuş hangisidir?|Güvercin|Kartal|Leylek|Karga\n\
Kırmızı ile mavi karışınca hangi renk olur?|Mor|Yeşil|Turuncu|Sarı\n\
Gökkuşağının en dışındaki renk hangisidir?|Kırmızı|Mor|Mavi|Sarı\n\
Menemenin olmazsa olmazı hangisidir?|Yumurta|Pirinç|Kıyma|Patates\n\
Humusun ana malzemesi hangisidir?|Nohut|Mercimek|Fasulye|Bakla\n\
Tarhana çorbasının temelinde un ve ne vardır?|Yoğurt|Süt kaymağı|Bal|Pekmez\n\
Cacık neyle yapılır?|Yoğurt ve salatalık|Süt ve havuç|Peynir ve domates|Ayran ve patates\n\
Lokum yapımında kıvam veren malzeme hangisidir?|Nişasta|Jelatin|Yumurta|Maya\n\
Kadayıf dolması hangi ilimizle özdeşleşmiştir?|Erzurum|Hatay|Gaziantep|İzmir\n\
İskender kebap hangi ilimizle özdeşleşmiştir?|Bursa|Adana|Erzurum|Konya\n\
Etli ekmek hangi ilimizle özdeşleşmiştir?|Konya|Kayseri|Samsun|Sivas\n\
Çiğ börek hangi ilimizle özdeşleşmiştir?|Eskişehir|Edirne|Trabzon|Antalya\n\
Paella hangi ülkenin yemeğidir?|İspanya|Portekiz|İtalya|Meksika\n\
Taco hangi ülkenin yemeğidir?|Meksika|İspanya|Brezilya|Küba\n\
Kruvasan en çok hangi ülkeyle anılır?|Fransa|İtalya|Hollanda|Yunanistan\n\
Fondü hangi ülkenin yemeğidir?|İsviçre|İsveç|Fransa|Belçika\n\
Borş çorbası hangi sebzeyle kırmızılaşır?|Pancar|Domates|Havuç|Kırmızıbiber\n\
Guacamole neyle yapılır?|Avokado|Patlıcan|Bezelye|Ispanak\n\
Kimçi hangi ülkenin yemeğidir?|Kore|Japonya|Vietnam|Hindistan\n\
Espresso hangi ülkeden çıkmıştır?|İtalya|Brezilya|Fransa|Türkiye\n\
Çay yapraklarının siyah çaya dönüşmesini sağlayan işlem hangisidir?|Oksitlenme|Dondurma|Mayalama|Tuzlama\n\
Kimono nedir?|Geleneksel giysi|Bir yemek|Bir dans|Savaş sanatı\n\
Kilt hangi ülkenin geleneksel giysisidir?|İskoçya|İrlanda|İngiltere|Norveç\n\
Sari hangi ülkenin geleneksel giysisidir?|Hindistan|Japonya|Tayland|İran\n\
Origami sanatında ne yapılır?|Kâğıt katlanır|Çiçek dizilir|Cam üflenir|Kil yoğrulur\n\
İkebana neyin sanatıdır?|Çiçek düzenleme|Kâğıt katlama|Çay demleme|Güzel yazı\n\
Ebru sanatı nerede yapılır?|Kitreli su üstünde|Cam üstünde|Ahşap üstünde|Taş üstünde\n\
Hat sanatı nedir?|Güzel yazı sanatı|Cam boyama|Halı dokuma|Seramik\n\
Minyatür nedir?|Küçük boyutlu resim sanatı|Taş oymacılığı|Çini fırını|Müzik aleti\n\
Bir mil yaklaşık kaç kilometredir?|1,6|1,2|2,5|0,9\n\
Altının saflığı hangi birimle söylenir?|Ayar|Desibel|Knot|Derece\n\
En saf altın kaç ayardır?|24|22|18|14\n\
Gemilerin hızı hangi birimle ölçülür?|Knot|Desibel|Ayar|Amper\n\
Ses şiddeti hangi birimle ölçülür?|Desibel|Hertz|Watt|Lümen\n\
George Washington'ın resmi kaç dolarlık banknottadır?|1|5|20|100\n\
Ekranlarda 'HD' neyin kısaltmasıdır?|Yüksek çözünürlük|Hızlı disk|Hareketli görüntü|Hafif donanım\n\
'GPS' ne işe yarar?|Konum bulur|Ses kaydeder|Ateş ölçer|Şifre çözer\n\
'Wi-Fi' neyi sağlar?|Kablosuz ağ bağlantısı|Güneş enerjisi|Ses kaydı|Pil şarjı\n\
Uçakların uçuş kaydını tutan kutuya ne denir?|Kara kutu|Sigorta kutusu|Kırmızı kutu|Pandora'nın kutusu\n\
Kara kutunun gerçek rengi genelde nedir?|Turuncu|Siyah|Mavi|Beyaz\n\
Pusulanın ibresi hangi yönü gösterir?|Kuzey|Doğu|Batı|Güneybatı\n\
Haritada üst taraf genelde hangi yöndür?|Kuzey|Güney|Doğu|Batı\n\
Araçlarda gidilen yolu gösteren sayaç hangisidir?|Kilometre sayacı|Takometre|Altimetre|Barometre\n\
Denizaltından su üstünü görmeyi sağlayan aygıt hangisidir?|Periskop|Teleskop|Mikroskop|Stetoskop\n\
Kum saati neyi ölçer?|Zamanı|Ağırlığı|Sıcaklığı|Uzaklığı\n\
Sihirli Lamba masalının kahramanı kimdir?|Alaaddin|Ali Baba|Sinbad|Keloğlan\n\
'Açıl susam açıl' sözü hangi masaldandır?|Ali Baba ve Kırk Haramiler|Alaaddin'in Sihirli Lambası|Denizci Sinbad|Keloğlan\n\
Külkedisi'nin arabası neyden yapılmıştır?|Balkabağı|Karpuz|Ceviz|Elma\n\
Yalan söyleyince burnu uzayan kukla kimdir?|Pinokyo|Keloğlan|Parmak Çocuk|Peter Pan\n\
Kırmızı Başlıklı Kız kimi ziyarete gider?|Büyükannesini|Halasını|Kardeşini|Öğretmenini\n\
Uzun saçlarını kuleden sarkıtan masal kahramanı kimdir?|Rapunzel|Külkedisi|Uyuyan Güzel|Pamuk Prenses\n\
Nasreddin Hoca'nın göle çaldığı şey nedir?|Maya|Tuz|Un|Şeker\n\
Nasreddin Hoca'nın fıkrasında doğuran eşya hangisidir?|Kazan|Testi|Semaver|Tava\n\
Nasreddin Hoca eşeğine nasıl binmesiyle ünlüdür?|Ters|Ayakta|Yan yatarak|Çıplak ayakla\n\
Karagöz'ün en yakın arkadaşı kimdir?|Hacivat|Keloğlan|Kavuklu|Pişekâr\n\
Ortaoyununun iki baş kişisi kimlerdir?|Kavuklu ile Pişekâr|Karagöz ile Hacivat|Ferhat ile Şirin|Kerem ile Aslı\n\
Şirin için dağları delen âşık kimdir?|Ferhat|Kerem|Mecnun|Tahir\n\
Leyla'ya âşık olup çöllere düşen kimdir?|Mecnun|Ferhat|Kerem|Garip\n\
Zühre'nin sevdalısı kimdir?|Tahir|Kerem|Ferhat|Mecnun\n\
25. evlilik yıldönümüne ne ad verilir?|Gümüş|Altın|Elmas|Bronz\n\
50. evlilik yıldönümüne ne ad verilir?|Altın|Gümüş|Elmas|Yakut\n\
Roma rakamlarında L hangi sayıdır?|50|100|500|10\n\
Roma rakamlarında D hangi sayıdır?|500|50|100|1000\n\
Roma rakamlarında M hangi sayıdır?|1000|500|100|5000\n\
Roma rakamlarında XL kaçtır?|40|60|90|45\n\
Roma rakamlarında IX kaçtır?|9|11|4|6\n\
Türk alfabesinde kaç ünsüz harf vardır?|21|19|23|26\n\
Türk alfabesinin son harfi hangisidir?|Z|Y|V|Ü\n\
Türk alfabesinde hangi harf yoktur?|W|J|V|Ğ\n\
Türkçede hiçbir kelimenin başında bulunmayan harf hangisidir?|Ğ|J|Ö|Z\n\
'Kara' sözcüğünün eş anlamlısı hangisidir?|Siyah|Beyaz|Kır|Boz\n\
'Cömert' sözcüğünün zıt anlamlısı hangisidir?|Cimri|Bonkör|Zengin|Nazik\n\
'Hemşehri' ne demektir?|Aynı memleketten olan|Aynı yaşta olan|Aynı işi yapan|Aynı evde yaşayan\n\
'Bacanak' ne demektir?|Eşleri kardeş olan erkekler|Kardeş çocukları|Eşin erkek kardeşi|Kız kardeşin eşi\n\
Eşin kız kardeşine ne denir?|Baldız|Görümce|Elti|Yenge\n\
Kocanın kız kardeşine ne denir?|Görümce|Baldız|Elti|Hala\n\
Erkek kardeşlerin eşleri birbirinin nesi olur?|Elti|Görümce|Baldız|Yenge\n\
Kocanın ya da karının erkek kardeşine ne denir?|Kayınbirader|Bacanak|Enişte|Dayı\n\
Annenin erkek kardeşine ne denir?|Dayı|Amca|Enişte|Bacanak\n\
Babanın kız kardeşine ne denir?|Hala|Teyze|Yenge|Görümce\n\
Kız kardeşin çocuğuna ne denir?|Yeğen|Torun|Kuzen|Baldız\n\
'Etekleri zil çalmak' ne demektir?|Çok sevinmek|Çok korkmak|Acele etmek|Kızmak\n\
'Kulak misafiri olmak' ne demektir?|Konuşmayı istemeden dinlemek|Davetsiz gitmek|Yatıya kalmak|Sağır olmak\n\
'Pabucu dama atılmak' ne demektir?|Gözden düşmek|Zengin olmak|Yola çıkmak|Yaramazlık yapmak\n\
'Dut yemiş bülbüle dönmek' ne demektir?|Susup kalmak|Çok konuşmak|Şarkı söylemek|Hastalanmak\n\
'Ağzı kulaklarına varmak' ne demektir?|Çok sevinmek|Çok yemek|Bağırmak|Dedikodu yapmak\n\
'İpe un sermek' ne demektir?|Bahane uydurmak|Yemek yapmak|Çok çalışmak|Borç vermek\n\
'Küplere binmek' ne demektir?|Çok öfkelenmek|Yolculuğa çıkmak|Çok sevinmek|Övünmek\n\
'Burnundan kıl aldırmamak' ne demektir?|Eleştiriye hiç gelememek|Temiz olmak|Hasta olmak|Cimri olmak\n\
'Saman altından su yürütmek' ne demektir?|Gizlice iş çevirmek|Tarla sulamak|Çok çalışmak|Yardım etmek\n\
'Ateş pahası' ne demektir?|Çok pahalı|Çok sıcak|Çok ucuz|Tehlikeli\n\
'Çantada keklik' ne demektir?|Elde edilmesi kesin|Av eti|Ağır yük|Kaçan fırsat\n\
'Devede kulak' ne demektir?|Çok küçük bir bölüm|Çok büyük|İyi işiten|Çirkin\n\
'Göz boyamak' ne demektir?|Aldatmaya çalışmak|Makyaj yapmak|Resim yapmak|Ağlamak\n\
'Kılı kırk yarmak' ne demektir?|Çok titiz incelemek|Saç kesmek|Bölüşmek|Acele etmek\n\
'Yelkenleri suya indirmek' ne demektir?|İnadından vazgeçmek|Denize açılmak|Yarışmak|Uyumak\n\
'Tereciye tere satmak' ne demektir?|Birine uzman olduğu işi öğretmeye kalkmak|Sebze satmak|Ucuza vermek|Pazarlık yapmak\n\
'Çam devirmek' ne demektir?|Pot kırmak|Ağaç kesmek|Güçlü olmak|Çok çalışmak\n\
'Foyası meydana çıkmak' ne demektir?|Gizli kusuru ortaya çıkmak|Ünlü olmak|Zengin olmak|Yarışı kazanmak\n\
'Abayı yakmak' ne demektir?|Âşık olmak|Yangın çıkarmak|Üşümek|Fakirleşmek\n\
'Eli açık' kime denir?|Cömert kişiye|Hırsıza|Ustaya|Tembele\n\
'Kulağı delik' kime denir?|Olan biteni çabuk öğrenene|Küpe takana|İşitmeyene|Yaşlıya\n\
'Burnu havada' kime denir?|Kibirli kişiye|Uzun boyluya|Dalgın kişiye|Hasta olana\n\
Tanrıların habercisi, kanatlı ayakkabılı Yunan tanrısı kimdir?|Hermes|Ares|Apollon|Dionysos\n\
Bakışıyla insanı taşa çeviren yılan saçlı kimdir?|Medusa|Kirke|Medea|Pandora\n\
Açınca kötülüklerin dünyaya saçıldığı kutu kimindir?|Pandora|Medusa|Helen|Ariadne\n\
Tanrılardan ateşi çalıp insanlara veren kimdir?|Prometheus|Atlas|Sisifos|İkaros\n\
Balmumu kanatlarıyla Güneş'e fazla yaklaşan kimdir?|İkaros|Daidalos|Perseus|Prometheus\n\
Sudaki yansımasına âşık olan kimdir?|Narkissos|Adonis|Orpheus|Hyakinthos\n\
Mitolojideki kanatlı at hangisidir?|Pegasus|Kentaur|Kerberos|Bukefalos\n\
Küllerinden yeniden doğan efsanevi kuş hangisidir?|Anka (Simurg)|Kartal|Turna|Hüma\n\
İslamiyet'te günde kaç vakit farz namaz vardır?|5|3|4|7\n\
Ramazan'da oruç hangi öğünle açılır?|İftar|Sahur|Öğle|Kahvaltı\n\
Ramazan Bayramı kaç gün sürer?|3|4|2|7\n\
Kurban Bayramı kaç gün sürer?|4|3|2|7\n\
Kâbe hangi şehirdedir?|Mekke|Medine|Kudüs|Cidde\n\
Mescid-i Nebevi hangi şehirdedir?|Medine|Mekke|Kudüs|Şam\n\
Mescid-i Aksa hangi şehirdedir?|Kudüs|Mekke|Medine|Bağdat\n\
Kur'an-ı Kerim kaç suredir?|114|99|120|30\n\
Kur'an-ı Kerim kaç cüzdür?|30|40|20|114\n\
İslam tarihinde ilk halife kimdir?|Hz. Ebubekir|Hz. Ömer|Hz. Osman|Hz. Ali\n\
İlk müezzin olarak bilinen sahabe kimdir?|Bilal-i Habeşi|Selman-ı Farisi|Ebu Hüreyre|Zeyd bin Sabit\n\
Hicret hangi şehirden hangi şehre yapıldı?|Mekke'den Medine'ye|Medine'den Mekke'ye|Taif'ten Şam'a|Mekke'den Kudüs'e\n\
Ramazan'dan önceki ay hangisidir?|Şaban|Recep|Şevval|Muharrem\n\
Ramazan'dan sonraki ay hangisidir?|Şevval|Şaban|Zilhicce|Safer",
  'Bilim': "Güneş'e en uzak gezegen hangisidir?|Neptün|Uranüs|Satürn|Jüpiter\n\
Güneş sisteminin en küçük gezegeni hangisidir?|Merkür|Mars|Venüs|Dünya\n\
Çoban Yıldızı aslında hangi gezegendir?|Venüs|Mars|Merkür|Jüpiter\n\
Güneş sisteminin en yüksek dağı Olympus hangi gezegendedir?|Mars|Venüs|Dünya|Merkür\n\
Büyük Kırmızı Leke hangi gezegendedir?|Jüpiter|Mars|Satürn|Neptün\n\
2006'da gezegen sayılmaktan çıkan gök cismi hangisidir?|Plüton|Ceres|Eris|Titan\n\
Güneş bir nedir?|Yıldız|Gezegen|Uydu|Galaksi\n\
Dünya kendi çevresindeki dönüşünü yaklaşık ne kadar sürede tamamlar?|24 saat|12 saat|30 gün|365 gün\n\
Ay, Dünya çevresinde yaklaşık kaç günde döner?|27|7|14|365\n\
Mevsimlerin oluşma nedeni nedir?|Dünya'nın eksen eğikliği|Dünya'nın Güneş'e uzaklığı|Ay'ın çekimi|Bulutlar\n\
Gelgitin başlıca nedeni nedir?|Ay'ın çekimi|Rüzgâr|Deprem|Balina göçü\n\
Ay tutulmasında arada kalan gök cismi hangisidir?|Dünya|Ay|Güneş|Venüs\n\
Güneş tutulmasında arada kalan gök cismi hangisidir?|Ay|Dünya|Venüs|Mars\n\
Dünya yörüngesine çıkan ilk köpek hangisidir?|Layka|Belka|Hachiko|Lassie\n\
İnsanlar Ay'a ilk kez hangi yıl ayak bastı?|1969|1961|1972|1957\n\
Bizi Güneş'in zararlı ışınlarından koruyan tabaka hangisidir?|Ozon|Troposfer|Magma|Manto\n\
Hava olaylarının gerçekleştiği atmosfer katmanı hangisidir?|Troposfer|Stratosfer|Mezosfer|Termosfer\n\
Dünya'nın en iç katmanı hangisidir?|Çekirdek|Manto|Yer kabuğu|Litosfer\n\
Su kaç derecede donar?|0|4|-10|10\n\
Su hangi sıcaklıkta en yoğundur?|4 derece|0 derece|20 derece|100 derece\n\
Katıdan doğrudan gaza geçmeye ne denir?|Süblimleşme|Erime|Yoğuşma|Buharlaşma\n\
Gazın sıvıya dönüşmesine ne denir?|Yoğuşma|Buharlaşma|Erime|Donma\n\
Oda sıcaklığında sıvı olan metal hangisidir?|Cıva|Kurşun|Kalay|Alüminyum\n\
En hafif element hangisidir?|Hidrojen|Helyum|Oksijen|Lityum\n\
Kurşun kalemin ucunda hangi madde vardır?|Grafit|Kurşun|Kömür tozu|Mürekkep\n\
Paslanma demirin hangi gazla tepkimesidir?|Oksijen|Azot|Helyum|Hidrojen\n\
pH değeri 7 olan madde nasıldır?|Nötr|Asit|Baz|Tuzlu\n\
Mavi turnusol kâğıdını kırmızıya çeviren madde hangisidir?|Asit|Baz|Saf su|Şeker\n\
Marie Curie'nin ülkesinin adını verdiği element hangisidir?|Polonyum|Radyum|Fransiyum|Germanyum\n\
'Bana bir dayanak noktası verin, Dünya'yı yerinden oynatayım' sözü kimindir?|Arşimet|Newton|Galileo|Aristoteles\n\
'Algoritma' sözcüğü hangi bilginin adından gelir?|Harezmi|İbni Sina|Ömer Hayyam|Uluğ Bey\n\
İnsanın en büyük iç organı hangisidir?|Karaciğer|Mide|Kalp|Dalak\n\
İnsan kalbi kaç odacıklıdır?|4|2|3|6\n\
Süt dişleri kaç tanedir?|20|24|28|16\n\
İnsan hücresinde kaç kromozom vardır?|46|23|48|44\n\
Kana kırmızı rengini veren madde hangisidir?|Hemoglobin|Klorofil|Melanin|Keratin\n\
Cilde rengini veren madde hangisidir?|Melanin|Hemoglobin|Keratin|Kolajen\n\
Saç ve tırnağın ana maddesi hangisidir?|Keratin|Melanin|Kalsiyum|Nişasta\n\
Oksijeni taşıyan kan hücreleri hangileridir?|Alyuvarlar|Akyuvarlar|Trombositler|Plazma\n\
Mikroplarla savaşan kan hücreleri hangileridir?|Akyuvarlar|Alyuvarlar|Trombositler|Sinir hücreleri\n\
Kanın pıhtılaşmasını sağlayan kan pulcuklarının adı nedir?|Trombosit|Alyuvar|Akyuvar|Nöron\n\
Her gruba kan verebilen kan grubu hangisidir?|0 Rh negatif|AB Rh pozitif|A Rh pozitif|B Rh negatif\n\
Her gruptan kan alabilen kan grubu hangisidir?|AB Rh pozitif|0 Rh negatif|A Rh negatif|B Rh pozitif\n\
Turunçgillerde bol bulunan vitamin hangisidir?|C vitamini|D vitamini|K vitamini|B12 vitamini\n\
Eksikliği iskorbüt yapan vitamin hangisidir?|C vitamini|A vitamini|D vitamini|B1 vitamini\n\
Gece körlüğü hangi vitaminin eksikliğinde görülür?|A vitamini|C vitamini|K vitamini|E vitamini\n\
Safrayı üreten organ hangisidir?|Karaciğer|Pankreas|Mide|Böbrek\n\
Denge organımız nerededir?|İç kulakta|Gözde|Burunda|Omurgada\n\
Gözün rengini veren bölüm hangisidir?|İris|Retina|Kornea|Mercek\n\
Yakını görüp uzağı net göremeyen kişide ne vardır?|Miyop|Hipermetrop|Astigmat|Katarakt\n\
Diyabet halk arasında nasıl bilinir?|Şeker hastalığı|Kansızlık|Tansiyon|Guatr\n\
Anemi halk arasında nasıl bilinir?|Kansızlık|Şeker hastalığı|Verem|Sarılık\n\
Bitkilerin ışıkla besin üretmesine ne denir?|Fotosentez|Solunum|Terleme|Mayalanma\n\
Bitkilere yeşil rengini veren madde hangisidir?|Klorofil|Hemoglobin|Karoten|Melanin\n\
Hücrenin yönetim merkezi hangisidir?|Çekirdek|Zar|Koful|Ribozom\n\
Kalıtım bilgisini taşıyan molekül hangisidir?|DNA|ATP|Glikoz|Yağ asidi\n\
Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?|300.000|30.000|3.000.000|150.000\n\
Beyaz ışığı renklerine ayıran cisim hangisidir?|Prizma|Ayna|Düz cam|Mıknatıs\n\
Mıknatıs hangisini çeker?|Demir|Altın|Bakır|Alüminyum\n\
Dörtgenin iç açıları toplamı kaç derecedir?|360|180|540|270\n\
Dairenin çevresinin çapına oranına ne denir?|Pi sayısı|Altın oran|Logaritma|Karekök\n\
144'ün karekökü kaçtır?|12|14|11|16\n\
2 üzeri 10 kaçtır?|1024|512|2048|1000\n\
Altı kenarlı çokgene ne denir?|Altıgen|Beşgen|Sekizgen|Yedigen\n\
Bütün kenarları eşit üçgene ne denir?|Eşkenar|İkizkenar|Çeşitkenar|Dik\n\
Dik üçgende en uzun kenara ne denir?|Hipotenüs|Kiriş|Çap|Köşegen\n\
Bir küpün kaç yüzü vardır?|6|8|12|4\n\
Bir küpün kaç ayrıtı vardır?|12|6|8|10\n\
Bir küpün kaç köşesi vardır?|8|6|12|4\n\
Fizikte 'kara delik'ten ne kaçamaz?|Işık bile|Yalnız toz|Yalnız gaz|Yalnız gezegenler\n\
Kuyruklu yıldızlardan hangisi yaklaşık 76 yılda bir görülür?|Halley|Hale-Bopp|Neowise|Encke\n\
Dünyanın en sert doğal maddesi olarak bilinen hangisidir?|Elmas|Granit|Demir|Kuvars\n\
Hangisi soy gazdır?|Neon|Azot|Klor|Oksijen\n\
Kemik ve dişlerde en çok bulunan mineral hangisidir?|Kalsiyum|Demir|İyot|Çinko\n\
Guatr hangi elementin eksikliğiyle ilişkilidir?|İyot|Kalsiyum|Demir|Magnezyum\n\
Kansızlıkta en sık eksikliği görülen element hangisidir?|Demir|İyot|Sodyum|Flor",
  'Doğa': "Dünyanın en büyük kuşu hangisidir?|Devekuşu|Kartal|Albatros|Penguen\n\
Pike yaparken en hızlı kuş hangisidir?|Gökdoğan|Kartal|Kırlangıç|Atmaca\n\
Geri geri uçabilen kuş hangisidir?|Sinekkuşu|Serçe|Leylek|Baykuş\n\
Yavrusunu kesesinde taşıyan hayvan hangisidir?|Kanguru|Zürafa|Zebra|Tavşan\n\
Yunus hangi canlı grubundandır?|Memeli|Balık|Sürüngen|Kurbağagil\n\
Balina neyle soluk alır?|Akciğerle|Solungaçla|Deriyle|Yüzgeçle\n\
Bal yapan arı türünde yumurtayı kim bırakır?|Kraliçe arı|İşçi arı|Erkek arı|Bekçi arı\n\
Arıların yönü bildirmek için yaptığı hareket nedir?|Dans|Vızıltı yarışı|Uyku|Kanat temizliği\n\
Kelebek olmadan önceki evre hangisidir?|Koza (pupa)|Yumurta|Yavru kuş|Kurbağa\n\
Mandanın yavrusuna ne denir?|Malak|Buzağı|Sıpa|Oğlak\n\
Devenin yavrusuna ne denir?|Köşek|Malak|Tay|Enik\n\
Köpeğin yavrusuna ne denir?|Enik|Sıpa|Oğlak|Palaz\n\
At ile eşeğin çiftleşmesinden doğan hayvan hangisidir?|Katır|Tay|Zebra|Midilli\n\
Yapağı hangi hayvandan elde edilir?|Koyun|İnek|At|Tavuk\n\
Renk değiştirmesiyle ünlü hayvan hangisidir?|Bukalemun|Kaplumbağa|Timsah|Fare\n\
Tek hörgüçlü devenin adı nedir?|Hecin|Lama|Alpaka|Çift kamburlu\n\
Develer hörgücünde ne depolar?|Yağ|Su|Kum|Süt\n\
Penguenler hangi yarım kürede doğal olarak yaşar?|Güney|Kuzey|Yalnız Kuzey Kutbu|Yalnız Asya\n\
Kutup ayıları nerede yaşar?|Kuzey Kutbu çevresi|Antarktika|Patagonya|Himalaya\n\
Panda en çok neyle beslenir?|Bambu|Et|Balık|Muz\n\
Koala en çok neyle beslenir?|Okaliptüs yaprağı|Bambu|Çim|Böcek\n\
Kanguru hangi ülkenin simgesidir?|Avustralya|Yeni Zelanda|Güney Afrika|Hindistan\n\
Kivi kuşu hangi ülkenin simgesidir?|Yeni Zelanda|Avustralya|Şili|Japonya\n\
Caretta caretta nedir?|Deniz kaplumbağası|Fok|Yunus|Pelikan\n\
İztuzu Plajı hangi hayvanın üreme alanıdır?|Caretta caretta|Akdeniz foku|Flamingo|Kelaynak\n\
Bir gözü mavi bir gözü kehribar olabilen kedi hangisidir?|Van kedisi|Siyam kedisi|İran kedisi|Tekir\n\
Çoban köpeği olarak ünlü Sivas ırkı hangisidir?|Kangal|Akbaş|Tazı|Pointer\n\
Flamingoların pembe rengi neden gelir?|Yedikleri besinden|Güneş yanığından|Tuzdan|Yaşlılıktan\n\
Kedigillerin en büyüğü hangisidir?|Kaplan|Aslan|Jaguar|Leopar\n\
Aslan sürüsünde avı en çok kim yapar?|Dişi aslanlar|Erkek aslan|Yavrular|En yaşlı aslan\n\
Zebranın çizgileri için hangisi doğrudur?|Her zebranınki farklıdır|Hepsinde aynıdır|Her yıl silinir|Yalnız erkekte vardır\n\
En zehirli yılanlardan, başlığını açan yılan hangisidir?|Kobra|Anakonda|Piton|Boa\n\
Avını sararak öldüren yılan hangisidir?|Piton|Kobra|Engerek|Mamba\n\
Somon yumurtlamak için nereye gider?|Doğduğu nehre|Okyanus dibine|Kutuplara|Mağaralara\n\
İnci hangi canlının içinde oluşur?|İstiridye|Yengeç|Ahtapot|Deniz yıldızı\n\
Dünyanın en uzun ömürlü kara hayvanlarından biri hangisidir?|Dev kaplumbağa|Fil|At|Papağan\n\
Termitler en çok neyle beslenir?|Odun|Et|Bal|Taş\n\
Karınca kendi ağırlığına göre nasıl bir hayvandır?|Ağırlığının çok katını taşır|Hiç yük taşıyamaz|Yalnız uçar|Su altında yaşar\n\
Meşe ağacının meyvesine ne denir?|Palamut|Kozalak|Fındık|Kestane\n\
Çam ağacının tohumlarını taşıyan yapı hangisidir?|Kozalak|Palamut|Başak|Kapsül\n\
Zeytin hangi iklimin bitkisidir?|Akdeniz|Kutup|Karasal|Çöl\n\
Kaktüsler suyu nerede depolar?|Gövdesinde|Dikeninde|Çiçeğinde|Toprakta\n\
Böcek yiyen bitki hangisidir?|Sinekkapan|Papatya|Lale|Sarmaşık\n\
Güneşe doğru dönmesiyle bilinen çiçek hangisidir?|Ayçiçeği|Menekşe|Nergis|Zambak\n\
Dünyanın en pahalı baharatı olarak bilinen hangisidir?|Safran|Karabiber|Kimyon|Tarçın\n\
Çikolatanın ana maddesi hangi bitkiden gelir?|Kakao|Kahve|Keçiboynuzu|Vanilya\n\
Yer fıstığı nerede olgunlaşır?|Toprak altında|Dalın ucunda|Gövdede|Su içinde\n\
Karnabaharın yenen kısmı hangisidir?|Çiçek|Kök|Tohum|Gövde altı\n\
Domates bitki bilimine göre nedir?|Meyve|Kök|Yaprak|Yumru\n\
Ağacın yaşı neye bakılarak bulunur?|Gövde halkalarına|Yaprak sayısına|Rengine|Kabuk kalınlığına\n\
Yağmur, kar ve doluya ortak olarak ne denir?|Yağış|Rüzgâr|Basınç|Nem\n\
Gök gürültüsünden önce ne görülür?|Şimşek|Gökkuşağı|Sis|Kırağı\n\
Yanardağdan püsküren erimiş kayaya ne denir?|Lav|Kum|Tüf|Mercan\n\
Tsunaminin en sık nedeni nedir?|Deniz altı depremi|Şiddetli yağmur|Gelgit|Erozyon\n\
Mağara tavanından sarkan oluşum hangisidir?|Sarkıt|Dikit|Lav|Travertin\n\
Mağara tabanından yükselen oluşum hangisidir?|Dikit|Sarkıt|Obruk|Peri bacası\n\
Toprağın su ve rüzgârla taşınmasına ne denir?|Erozyon|Heyelan|Deprem|Gelgit\n\
Yavaş hareketiyle ünlü, ağaçta yaşayan hayvan hangisidir?|Tembel hayvan|Maymun|Sincap|Koala\n\
Kirpi tehlike anında ne yapar?|Top gibi yuvarlanır|Zehir püskürtür|Uçar|Renk değiştirir\n\
Kendini savunmak için kötü koku salan hayvan hangisidir?|Kokarca|Rakun|Porsuk|Sansar\n\
Baraj yapan hayvan hangisidir?|Kunduz|Su samuru|Porsuk|Köstebek\n\
Toprağın altında yaşayıp tünel kazan hayvan hangisidir?|Köstebek|Gelincik|Sincap|Tavşan\n\
Cırcır böceğinin sesi nasıl çıkar?|Kanatlarını sürterek|Ağzıyla|Ayağını vurarak|Karnını şişirerek\n\
Yalnız dişileri kan emen böcek hangisidir?|Sivrisinek|Arı|Karınca|Kelebek\n\
En çok bacağı olan hayvan grubu hangisidir?|Kırkayaklar|Örümcekler|Böcekler|Yengeçler\n\
Bal peteği gözleri hangi biçimdedir?|Altıgen|Kare|Üçgen|Daire\n\
Kedinin bıyıkları en çok ne işe yarar?|Yakınındakileri algılamaya|Tat almaya|Ses çıkarmaya|Su içmeye\n\
Köpeğin en güçlü duyusu hangisidir?|Koku alma|Görme|Tat alma|Dokunma\n\
Yarasa karanlıkta yönünü nasıl bulur?|Ses yankısıyla|Kokuyla|Yıldızlarla|Isıyla",
  'Dünya': "Dünyanın en küçük ülkesi hangisidir?|Vatikan|Monako|San Marino|Malta\n\
Dünyanın en küçük kıtası hangisidir?|Okyanusya|Avrupa|Antarktika|Güney Amerika\n\
Afrika'nın en yüksek dağı hangisidir?|Kilimanjaro|Kenya Dağı|Atlas|Everest\n\
Güney Amerika'nın en yüksek dağı hangisidir?|Aconcagua|Denali|Cotopaxi|Kilimanjaro\n\
Kuzey Amerika'nın en yüksek dağı hangisidir?|Denali|Aconcagua|Rainier|Whitney\n\
Dünyanın en büyük gölü sayılan su kütlesi hangisidir?|Hazar|Baykal|Superior|Victoria\n\
Afrika'nın en büyük gölü hangisidir?|Victoria|Tanganika|Çad|Malavi\n\
Debisi en yüksek akarsu hangisidir?|Amazon|Nil|Tuna|Mississippi\n\
Tuna Nehri hangi denize dökülür?|Karadeniz|Akdeniz|Adriyatik|Baltık\n\
Volga Nehri nereye dökülür?|Hazar Denizi|Karadeniz|Baltık Denizi|Aral Gölü\n\
İngiltere ile Fransa arasındaki su geçidi hangisidir?|Manş Denizi|Kuzey Denizi|Baltık Denizi|Adriyatik\n\
Mısır piramitleri hangi şehrin yakınındadır?|Kahire|İskenderiye|Luksor|Asvan\n\
Eğik kule hangi İtalyan şehrindedir?|Pisa|Roma|Venedik|Floransa\n\
Özgürlük Heykeli'ni ABD'ye hangi ülke hediye etti?|Fransa|İngiltere|İtalya|İspanya\n\
Golden Gate Köprüsü hangi şehirdedir?|San Francisco|New York|Chicago|Miami\n\
Kızıl Meydan hangi şehirdedir?|Moskova|Pekin|Kiev|Varşova\n\
Burj Halife hangi şehirdedir?|Dubai|Abu Dabi|Doha|Riyad\n\
Brandenburg Kapısı hangi şehirdedir?|Berlin|Viyana|Münih|Prag\n\
Louvre Müzesi hangi şehirdedir?|Paris|Londra|Roma|Madrid\n\
Hollywood hangi şehirdedir?|Los Angeles|New York|Las Vegas|San Diego\n\
İşeyen Çocuk heykeli hangi şehirdedir?|Brüksel|Amsterdam|Paris|Viyana\n\
Victoria Şelalesi hangi kıtadadır?|Afrika|Güney Amerika|Asya|Avustralya\n\
'Bin göller ülkesi' diye anılan hangisidir?|Finlandiya|İsveç|Norveç|Danimarka\n\
Bayrağında sedir ağacı olan ülke hangisidir?|Lübnan|Suriye|Ürdün|İsrail\n\
Bayrağı beyaz üstüne kırmızı daire olan ülke hangisidir?|Japonya|Bangladeş|Güney Kore|İsviçre\n\
Bayrağı kare olan ülke hangisidir?|İsviçre|Avusturya|Belçika|Danimarka\n\
Bayrağı dikdörtgen olmayan, iki üçgenden oluşan ülke hangisidir?|Nepal|Butan|Hindistan|Sri Lanka\n\
Bayrağında çift başlı kartal olan ülke hangisidir?|Arnavutluk|Almanya|Polonya|Mısır\n\
Bayrağında kartal ve yılan olan ülke hangisidir?|Meksika|Arnavutluk|Peru|Kolombiya\n\
Arjantin'de hangi dil konuşulur?|İspanyolca|Portekizce|İtalyanca|Arjantince\n\
Avusturya'da hangi dil konuşulur?|Almanca|Macarca|Fransızca|Avusturyaca\n\
Meksika'da hangi dil konuşulur?|İspanyolca|Portekizce|İngilizce|Meksikaca\n\
Mısır'ın resmî dili hangisidir?|Arapça|Mısırca|Farsça|İbranice\n\
İran'ın resmî dili hangisidir?|Farsça|Arapça|Urduca|Kürtçe\n\
İsrail'in resmî dili hangisidir?|İbranice|Arapça|Farsça|Aramice\n\
Pakistan'ın millî dili hangisidir?|Urduca|Farsça|Arapça|Bengalce\n\
Alaska'yı ABD hangi ülkeden satın aldı?|Rusya|Kanada|İngiltere|Fransa\n\
Adını ekvator çizgisinden alan ülke hangisidir?|Ekvador|Brezilya|Kenya|Peru\n\
Başlangıç meridyeni hangi İngiliz yerleşiminden geçer?|Greenwich|Oxford|Cambridge|Bristol\n\
Hem Asya'da hem Avrupa'da toprağı olan en geniş ülke hangisidir?|Rusya|Türkiye|Kazakistan|Azerbaycan\n\
Denize kıyısı olmayan ülke hangisidir?|Macaristan|Hırvatistan|Bulgaristan|Arnavutluk\n\
Ada ülkesi olan hangisidir?|İzlanda|Norveç|Danimarka|Finlandiya\n\
Benelüks ülkelerinden olmayan hangisidir?|Almanya|Belçika|Hollanda|Lüksemburg\n\
İskandinav ülkelerinden olmayan hangisidir?|Hollanda|İsveç|Norveç|Danimarka\n\
Baltık ülkelerinden olmayan hangisidir?|Polonya|Estonya|Letonya|Litvanya\n\
Büyük Britanya Adası'nda yer almayan hangisidir?|Kuzey İrlanda|İskoçya|Galler|İngiltere\n\
Maldivler hangi okyanustadır?|Hint Okyanusu|Atlas Okyanusu|Büyük Okyanus|Arktik Okyanusu\n\
Hawaii hangi okyanustadır?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu\n\
Panama şapkası aslında hangi ülkenindir?|Ekvador|Panama|Küba|Meksika\n\
Tango dansı en çok hangi ülkeyle anılır?|Arjantin|İspanya|Brezilya|Meksika\n\
Flamenko hangi ülkenin dansıdır?|İspanya|Arjantin|Portekiz|Meksika\n\
Samba hangi ülkeyle özdeşleşmiştir?|Brezilya|Küba|Arjantin|Peru\n\
Vals denince ilk akla gelen şehir hangisidir?|Viyana|Madrid|Londra|Lizbon\n\
Sirtaki hangi ülkenin dansıdır?|Yunanistan|Bulgaristan|Sırbistan|İtalya\n\
Oktoberfest hangi şehirde yapılır?|Münih|Berlin|Viyana|Hamburg\n\
Boğa koşusuyla ünlü İspanyol şehri hangisidir?|Pamplona|Madrid|Barselona|Bilbao\n\
Paskalya Adası'ndaki dev heykellere ne ad verilir?|Moai|Totem|Sfenks|Stupa\n\
Orta Asya göçebelerinin keçe çadırına ne denir?|Yurt|İglo|Tipi|Bungalov",
  'Türkiye': "Türkiye'nin en büyük tatlı su gölü hangisidir?|Beyşehir Gölü|Van Gölü|Tuz Gölü|İznik Gölü\n\
Türkiye'nin en batı noktası hangi ada üzerindedir?|Gökçeada|Bozcaada|Cunda|Büyükada\n\
Türkiye'nin en kuzey ucu İnceburun hangi ilimizdedir?|Sinop|Kastamonu|Samsun|Artvin\n\
Türkiye'nin yüzölçümü en büyük coğrafi bölgesi hangisidir?|Doğu Anadolu|İç Anadolu|Akdeniz|Karadeniz\n\
Türkiye'nin yüzölçümü en küçük coğrafi bölgesi hangisidir?|Güneydoğu Anadolu|Marmara|Ege|Akdeniz\n\
Türkiye'nin en az nüfuslu ili hangisidir?|Bayburt|Kilis|Tunceli|Ardahan\n\
Sarıkamış kayak merkezi hangi ilimizdedir?|Kars|Erzurum|Ardahan|Ağrı\n\
Kartalkaya kayak merkezi hangi ilimizdedir?|Bolu|Bursa|Kayseri|Isparta\n\
Peribacalarıyla ünlü Göreme hangi ilimizdedir?|Nevşehir|Kayseri|Niğde|Aksaray\n\
Derinkuyu Yeraltı Şehri hangi ilimizdedir?|Nevşehir|Konya|Kırşehir|Yozgat\n\
Yedigöller hangi ilimizdedir?|Bolu|Kastamonu|Zonguldak|Karabük\n\
Gordion hangi ilimizdedir?|Ankara|Eskişehir|Konya|Afyonkarahisar\n\
Didim Apollon Tapınağı hangi ilimizdedir?|Aydın|Muğla|İzmir|Antalya\n\
Cennet ve Cehennem obrukları hangi ilimizdedir?|Mersin|Antalya|Konya|Adana\n\
Ölüdeniz hangi ilimizdedir?|Muğla|Antalya|Aydın|Mersin\n\
Bursa Ulu Camii'ni yaptıran padişah kimdir?|Yıldırım Bayezid|Orhan Gazi|I. Murad|Çelebi Mehmed\n\
Mevlana Türbesi hangi ilimizdedir?|Konya|Karaman|Kayseri|Nevşehir\n\
Hacı Bektaş Veli Türbesi hangi ilimizdedir?|Nevşehir|Kırşehir|Yozgat|Ankara\n\
Ahi Evran'ın türbesi hangi ilimizdedir?|Kırşehir|Nevşehir|Ankara|Kayseri\n\
Oltu taşı hangi ilimizle anılır?|Erzurum|Kars|Artvin|Erzincan\n\
Çinileriyle ünlü ilimiz hangisidir?|Kütahya|Uşak|Manisa|Denizli\n\
Kayısısıyla ünlü ilimiz hangisidir?|Malatya|Elazığ|Iğdır|Adıyaman\n\
İnciriyle ünlü ilimiz hangisidir?|Aydın|Manisa|Muğla|Denizli\n\
Fındığıyla ünlü ilimiz hangisidir?|Giresun|Rize|Artvin|Sinop\n\
Çayıyla ünlü ilimiz hangisidir?|Rize|Ordu|Samsun|Sinop\n\
Muzuyla ünlü ilçemiz hangisidir?|Anamur|Ayvalık|Finike|Söke\n\
Portakalıyla ünlü ilçemiz hangisidir?|Finike|Ayvalık|Amasya|Akhisar\n\
Elmasıyla ünlü, 'şehzadeler şehri' diye anılan ilimiz hangisidir?|Amasya|Manisa|Tokat|Niğde\n\
Kaşarı ve balıyla ünlü ilimiz hangisidir?|Kars|Muş|Tokat|Sivas\n\
Tiftik keçisi ve kedisiyle anılan ilimiz hangisidir?|Ankara|Van|Konya|Kayseri\n\
Türkiye'nin tahıl ambarı diye anılan ova ve il hangisidir?|Konya|Erzurum|Hatay|Muş\n\
Pamuk üretimiyle ünlü ova hangisidir?|Çukurova|Erzurum Ovası|Muş Ovası|Pasinler\n\
Çukurova hangi bölgededir?|Akdeniz|Ege|Karadeniz|Marmara\n\
Türkiye'nin ilk petrol rafinerisi hangi ilimizdedir?|Batman|Zonguldak|Rize|Edirne\n\
Taş kömürüyle ünlü ilimiz hangisidir?|Zonguldak|Batman|Manisa|Muğla\n\
Manavgat Şelalesi hangi ilimizdedir?|Antalya|Mersin|Muğla|Isparta\n\
Rafting yapılan Köprülü Kanyon hangi ilimizdedir?|Antalya|Artvin|Rize|Erzincan\n\
Kelebekler Vadisi hangi ilimizdedir?|Muğla|Antalya|Aydın|İzmir\n\
Erzurum'un plaka kodu kaçtır?|25|24|36|61\n\
İstanbul'un plaka kodu kaçtır?|34|35|06|16\n\
Alfabetik sırada ilk ilimiz hangisidir?|Adana|Adıyaman|Afyonkarahisar|Ağrı\n\
Plaka kodu 81 olan ilimiz hangisidir?|Düzce|Osmaniye|Kilis|Yalova\n\
'Kahraman' unvanı verilen ilimiz hangisidir?|Maraş|Antep|Urfa|Erzurum\n\
'Gazi' unvanı verilen ilimiz hangisidir?|Antep|Maraş|Urfa|Adana\n\
'Şanlı' unvanı verilen ilimiz hangisidir?|Urfa|Antep|Maraş|Mardin\n\
Aşağıdakilerden hangisinin denize kıyısı vardır?|Kırklareli|Bilecik|Karabük|Gümüşhane\n\
Hangi ilimizin denize kıyısı yoktur?|Denizli|Aydın|Kocaeli|Bartın\n\
Hem Karadeniz'e hem Marmara'ya kıyısı olan ilimiz hangisidir?|Kocaeli|Bursa|Sinop|Yalova\n\
Porsuk Çayı hangi şehrimizin içinden geçer?|Eskişehir|Ankara|Afyonkarahisar|Bursa\n\
Ovit Tüneli Rize'yi hangi ile bağlar?|Erzurum|Trabzon|Bayburt|Artvin",
  'Sanat ve edebiyat': "İstiklal Marşı kaç kıtadır?|10|12|8|4\n\
'Araba Sevdası'nın züppe kahramanı kimdir?|Bihruz Bey|Felatun Bey|Efruz Bey|Behlül\n\
'Kaşağı' kimin hikâyesidir?|Ömer Seyfettin|Sait Faik Abasıyanık|Refik Halit Karay|Memduh Şevket Esendal\n\
'Semaver' ve 'Alemdağ'da Var Bir Yılan' kimin eserleridir?|Sait Faik Abasıyanık|Ömer Seyfettin|Memduh Şevket Esendal|Haldun Taner\n\
Garip akımının öncüsü kimdir?|Orhan Veli Kanık|Cemal Süreya|Attilâ İlhan|İlhan Berk\n\
Lale Devri'nin ünlü şairi kimdir?|Nedim|Baki|Fuzuli|Nef'i\n\
'Şairler sultanı' diye anılan, Kanuni'ye mersiye yazan şair kimdir?|Baki|Nedim|Nabi|Fuzuli\n\
'Bozkırın tezenesi' diye anılan halk ozanı kimdir?|Neşet Ertaş|Âşık Veysel|Muharrem Ertaş|Arif Sağ\n\
Dede Korkut Hikâyeleri'nde Tepegöz'ü kim öldürür?|Basat|Deli Dumrul|Boğaç Han|Bamsı Beyrek\n\
Azrail'le savaşmaya kalkan Dede Korkut kahramanı kimdir?|Deli Dumrul|Basat|Bamsı Beyrek|Kanturalı\n\
Manas Destanı hangi Türk halkına aittir?|Kırgızlar|Kazaklar|Uygurlar|Azerbaycanlılar\n\
Ergenekon Destanı'nda Türklere yol gösteren hayvan hangisidir?|Kurt|Geyik|Kartal|At\n\
'Olmak ya da olmamak' sözü hangi oyundandır?|Hamlet|Macbeth|Othello|Kral Lear\n\
Shakespeare'in kıskançlıkla ilgili ünlü trajedisi hangisidir?|Othello|Hamlet|Macbeth|Fırtına\n\
'Sefiller'in baş kahramanı kimdir?|Jean Valjean|Quasimodo|Raskolnikov|D'Artagnan\n\
'Notre Dame'ın Kamburu'ndaki kambur kimdir?|Quasimodo|Jean Valjean|Cyrano|Cosette\n\
'Suç ve Ceza'nın baş kahramanı kimdir?|Raskolnikov|Oblomov|Karenin|Mışkin\n\
Don Kişot'un yardımcısı kimdir?|Sancho Panza|Passepartout|Watson|Cuma\n\
Don Kişot'un devler sanıp saldırdığı şeyler nelerdir?|Yel değirmenleri|Kuleler|Ağaçlar|Kayalar\n\
'Dönüşüm'de Gregor Samsa neye dönüşür?|Dev bir böceğe|Kuşa|Kurda|Taşa\n\
Küçük Prens'in gezegeninde özenle baktığı çiçek hangisidir?|Gül|Lale|Papatya|Menekşe\n\
'Seksen Günde Devriâlem'in kahramanı kimdir?|Phileas Fogg|Kaptan Nemo|Robinson Crusoe|Gulliver\n\
Nautilus denizaltısının kaptanı kimdir?|Kaptan Nemo|Kaptan Ahab|Kaptan Kanca|Phileas Fogg\n\
Robinson Crusoe'nun adadaki arkadaşı kimdir?|Cuma|Pazar|Salı|Sancho\n\
Moby Dick nasıl bir hayvandır?|Beyaz balina|Köpekbalığı|Dev ahtapot|Siyah at\n\
Dedektif Hercule Poirot'nun yaratıcısı kimdir?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Maurice Leblanc\n\
Harry Potter serisinin yazarı kimdir?|J. K. Rowling|J. R. R. Tolkien|C. S. Lewis|Suzanne Collins\n\
'Beyaz Diş' ve 'Martin Eden' kimin eserleridir?|Jack London|Mark Twain|Ernest Hemingway|John Steinbeck\n\
Rubaileriyle ünlü bilgin şair kimdir?|Ömer Hayyam|Firdevsi|Sadi|Attar\n\
'Gülistan' ve 'Bostan' kimin eserleridir?|Sadi|Hafız|Firdevsi|Mevlana\n\
'Mona Lisa' hangi müzededir?|Louvre|Prado|Uffizi|British Museum\n\
Bir kulağını kestiğiyle bilinen ressam kimdir?|Vincent van Gogh|Pablo Picasso|Salvador Dalí|Claude Monet\n\
Kübizmin öncülerinden İspanyol ressam kimdir?|Pablo Picasso|Salvador Dalí|Diego Velázquez|Francisco Goya\n\
Nilüferleriyle ünlü izlenimci ressam kimdir?|Claude Monet|Édouard Manet|Edgar Degas|Paul Cézanne\n\
Anıtkabir'in mimarları kimlerdir?|Emin Onat ve Orhan Arda|Sedad Hakkı Eldem ve Paul Bonatz|Vedat Tek ve Kemaleddin Bey|Clemens Holzmeister ve Bruno Taut\n\
Piyanoda kaç tuş vardır?|88|66|76|100\n\
Ney hangi bitkiden yapılır?|Kamış|Bambu|Gül ağacı|Ceviz\n\
Hangisi vurmalı çalgıdır?|Davul|Keman|Ney|Ud\n\
Hangisi üflemeli çalgıdır?|Zurna|Bağlama|Kanun|Darbuka\n\
Horonun vazgeçilmez çalgısı hangisidir?|Kemençe|Ud|Kanun|Tambur\n\
Müzikte temel nota sayısı kaçtır?|7|5|8|12\n\
Altın Portakal Film Festivali hangi ilimizde yapılır?|Antalya|Adana|İzmir|İstanbul\n\
Altın Koza Film Festivali hangi ilimizde yapılır?|Adana|Antalya|Bursa|Ankara\n\
Altın Palmiye kazanan 'Yol' filminin senaristi kimdir?|Yılmaz Güney|Ömer Lütfi Akad|Metin Erksan|Atıf Yılmaz\n\
Hababam Sınıfı'nda İnek Şaban'ı kim oynadı?|Kemal Sunal|Tarık Akan|Halit Akçatepe|İlyas Salman\n\
Hababam Sınıfı'nda Mahmut Hoca'yı kim oynadı?|Münir Özkul|Adile Naşit|Şener Şen|Hulusi Kentmen\n\
Hababam Sınıfı'nda Hafize Ana'yı kim oynadı?|Adile Naşit|Ayşen Gruda|Türkan Şoray|Fatma Girik\n\
Şarlo karakterini yaratan sinemacı kimdir?|Charlie Chaplin|Buster Keaton|Stan Laurel|Oliver Hardy\n\
'Yıldız Savaşları'nın yaratıcısı kimdir?|George Lucas|Steven Spielberg|James Cameron|Ridley Scott\n\
Mickey Mouse'un yaratıcısı kimdir?|Walt Disney|Stan Lee|Hanna ve Barbera|Charles Schulz\n\
Red Kit'in atının adı nedir?|Düldül|Rintintin|Küheylan|Karayel\n\
Red Kit'in kovaladığı haydut kardeşler kimlerdir?|Daltonlar|Marx Kardeşler|Grimmler|Mario Kardeşler\n\
Asteriks'in iri yarı arkadaşı kimdir?|Oburiks|İdefiks|Toptoriks|Kakofoniks",
  'Spor': "Hentbolda sahada kaleciyle birlikte kaç oyuncu bulunur?|7|6|5|11\n\
Futbolda sahada her takımdan kaç oyuncu bulunur?|11|10|12|9\n\
Basketbolda serbest atış kaç sayıdır?|1|2|3|4\n\
Voleybolda ilk dört set kaç sayıda biter?|25|21|15|30\n\
Voleybolda beşinci set kaç sayıda biter?|15|25|20|11\n\
Masa tenisinde bir set kaç sayıda biter?|11|15|21|25\n\
Teniste sıfır puana ne denir?|Love|Zero|Deuce|Ace\n\
Teniste rakibin dokunamadığı servise ne denir?|As (ace)|Düs|Lob|Smaç\n\
Wimbledon hangi zeminde oynanır?|Çim|Toprak|Sert|Halı\n\
Fransa Açık hangi zeminde oynanır?|Toprak|Çim|Sert|Buz\n\
Wimbledon hangi şehirde oynanır?|Londra|Paris|New York|Melbourne\n\
Avustralya Açık hangi şehirde oynanır?|Melbourne|Sidney|Brisbane|Perth\n\
Topa havada geri dönerek vurmaya ne denir?|Röveşata|Vole|Çalım|Şandel\n\
Futbolda ikinci sarı kart gören oyuncu ne görür?|Kırmızı kart|Mavi kart|Uyarı|Hiçbir şey\n\
Futbol maçlarında kullanılan 'VAR' neyin kısaltmasıdır?|Video yardımcı hakem|Vücut açı ölçer|Vuruş arası|Verilen avantaj\n\
2002 Dünya Kupası hangi iki ülkede yapıldı?|Güney Kore ve Japonya|Çin ve Japonya|ABD ve Meksika|Hollanda ve Belçika\n\
2018 Dünya Kupası'nı hangi ülke kazandı?|Fransa|Hırvatistan|Belçika|Brezilya\n\
2022 Dünya Kupası'nı hangi ülke kazandı?|Arjantin|Fransa|Hırvatistan|Fas\n\
2022 Dünya Kupası hangi ülkede yapıldı?|Katar|Rusya|Birleşik Arap Emirlikleri|Suudi Arabistan\n\
Türkiye'nin en eski spor kulüplerinden, 1903'te kurulan hangisidir?|Beşiktaş|Galatasaray|Fenerbahçe|Trabzonspor\n\
'Kara Kartallar' hangi takımın lakabıdır?|Beşiktaş|Altay|Eskişehirspor|Gençlerbirliği\n\
'Sarı Kanaryalar' hangi takımın lakabıdır?|Fenerbahçe|Ankaragücü|Göztepe|Galatasaray\n\
'Timsahlar' hangi takımın lakabıdır?|Bursaspor|Sakaryaspor|Kocaelispor|Samsunspor\n\
'Dadaşlar' hangi takımın lakabıdır?|Erzurumspor|Sivasspor|Elazığspor|Malatyaspor\n\
'Yiğidolar' hangi takımın lakabıdır?|Sivasspor|Kayserispor|Erzurumspor|Konyaspor\n\
Bursaspor Süper Lig'de hangi sezon şampiyon oldu?|2009-2010|2005-2006|2012-2013|2000-2001\n\
Dünya Kupası tarihinin en hızlı golünü 2002'de 11. saniyede atan kimdir?|Hakan Şükür|İlhan Mansız|Ümit Davala|Hasan Şaş\n\
'Tanrı'nın Eli' golüyle bilinen futbolcu kimdir?|Diego Maradona|Pele|Lionel Messi|Zinedine Zidane\n\
Üç Dünya Kupası kazanan tek futbolcu kimdir?|Pele|Maradona|Ronaldo|Beckenbauer\n\
Brezilyalı ünlü futbolcu Pele hangi kulüple özdeşleşti?|Santos|Flamengo|Boca Juniors|Palmeiras\n\
Real Madrid hangi ülkenin takımıdır?|İspanya|Portekiz|İtalya|Arjantin\n\
2008 Yaz Olimpiyatları hangi şehirde yapıldı?|Pekin|Atina|Londra|Sidney\n\
2012 Yaz Olimpiyatları hangi şehirde yapıldı?|Londra|Pekin|Rio de Janeiro|Atina\n\
2016 Yaz Olimpiyatları hangi şehirde yapıldı?|Rio de Janeiro|Londra|Tokyo|Pekin\n\
2024 Yaz Olimpiyatları hangi şehirde yapıldı?|Paris|Tokyo|Los Angeles|Londra\n\
Naim Süleymanoğlu kaç olimpiyat altını kazandı?|3|2|4|1\n\
Üç olimpiyat altını olan, Naim Süleymanoğlu'ndan sonraki ünlü halterci kimdir?|Halil Mutlu|Taner Sağır|Sedat Artuç|Nurcan Taylan\n\
Güreşte 'Yüzyılın Güreşçisi' seçilen Türk kimdir?|Hamza Yerlikaya|Taha Akgül|Rıza Kayaalp|Yaşar Doğu\n\
Tokyo 2020'de boksta altın kazanan Türk kadın sporcu kimdir?|Busenaz Sürmeneli|Buse Naz Çakıroğlu|Nurcan Taylan|Nur Tatar\n\
Tokyo 2020'de okçulukta altın kazanan Türk kimdir?|Mete Gazoz|Yusuf Dikeç|Ulaş Berkim Tümer|Abdullah Yıldırmış\n\
Paris 2024'te eli cebinde atışıyla dünyaca ünlenen Türk kimdir?|Yusuf Dikeç|Mete Gazoz|İsmail Keleş|Ömer Akgün\n\
Paris 2024'te Yusuf Dikeç ile gümüş madalya kazanan atıcı kimdir?|Şevval İlayda Tarhan|Busenaz Sürmeneli|Hatice Akbaş|Buse Tosun Çavuşoğlu\n\
'12 Dev Adam' hangi sporun millî takımıdır?|Basketbol|Voleybol|Futbol|Hentbol\n\
'Filenin Sultanları' hangi takımdır?|Kadın voleybol millî takımı|Kadın basketbol millî takımı|Kadın hentbol millî takımı|Kadın futbol millî takımı\n\
NBA'de altı şampiyonluk yaşayan Chicago Bulls efsanesi kimdir?|Michael Jordan|Kobe Bryant|LeBron James|Magic Johnson\n\
100 metre dünya rekorunun sahibi Jamaikalı kimdir?|Usain Bolt|Yohan Blake|Asafa Powell|Carl Lewis\n\
En çok olimpiyat altını kazanan yüzücü kimdir?|Michael Phelps|Mark Spitz|Ian Thorpe|Ryan Lochte\n\
'Kelebek gibi uçar, arı gibi sokarım' sözüyle bilinen boksör kimdir?|Muhammed Ali|Mike Tyson|George Foreman|Joe Frazier\n\
Formula 1'de yedişer şampiyonluğu olan iki pilot kimlerdir?|Schumacher ve Hamilton|Senna ve Prost|Vettel ve Alonso|Lauda ve Hunt\n\
Yarı maraton yaklaşık kaç kilometredir?|21|10|30|15\n\
Triatlonda hangi spor yoktur?|Kürek|Yüzme|Bisiklet|Koşu\n\
Olimpik yüzme havuzu kaç metredir?|50|25|100|75\n\
Atletizm pistinde bir tur en iç kulvarda kaç metredir?|400|200|500|800\n\
Muay Thai hangi ülkenin dövüş sanatıdır?|Tayland|Vietnam|Kore|Japonya\n\
Capoeira dansı ve dövüşü hangi ülkeden çıkmıştır?|Brezilya|Küba|Portekiz|İspanya\n\
Sumo güreşi hangi ülkenin sporudur?|Japonya|Moğolistan|Çin|Kore\n\
Judoda en yüksek kuşak rengi olarak bilinen usta kuşağı hangisidir?|Siyah|Kahverengi|Mavi|Yeşil\n\
Beyzbolda topu atan oyuncuya ne denir?|Atıcı|Kaleci|Pivot|Libero\n\
Golfte deliğe tek vuruşta girmeye ne denir?|Hole in one|Birdie|Eagle|Par\n\
Bovlingde tek atışta bütün lobutları devirmeye ne denir?|Strike|Spare|Split|Par\n\
Bovlingde kaç lobut vardır?|10|9|12|8\n\
Amerikan futbolunda sayı kazandıran çizgi geçişine ne denir?|Touchdown|Try|Goal|Strike\n\
Ragbide topu çizgi gerisine koyarak kazanılan sayıya ne denir?|Try|Touchdown|Smaç|Strike\n\
Eskrimde kullanılan silahlardan hangisi yoktur?|Mızrak|Flöre|Epe|Kılıç\n\
Cirit sporu hangi hayvanla yapılır?|At|Deve|Eşek|Boğa\n\
Kırkpınar'da birinciye ne unvanı verilir?|Başpehlivan|Ağa|Cazgır|Başaltı\n\
Kırkpınar'da pehlivanları seyirciye tanıtan kişiye ne denir?|Cazgır|Ağa|Hakem|Davulcu\n\
Kenan Sofuoğlu hangi sporda dünya şampiyonu oldu?|Motosiklet|Otomobil yarışı|Bisiklet|Kayak"
}), EK3ZOR = ac({
  'Tarih': "Anadolu Selçuklu Devleti'nin kurucusu kimdir?|Kutalmışoğlu Süleyman Şah|Alparslan|Tuğrul Bey|Alaeddin Keykubad\n\
Büyük Selçuklu Devleti'nin kurucusu sayılan hükümdar kimdir?|Tuğrul Bey|Melikşah|Sencer|Osman Gazi\n\
Siyasetname adlı eserin yazarı, ünlü Selçuklu veziri kimdir?|Nizamülmülk|Sokollu Mehmed Paşa|Köprülü Mehmed Paşa|Çandarlı Halil Paşa\n\
Orhun Yazıtları'nı hangi bilgin çözdü?|Vilhelm Thomsen|Jean-François Champollion|Heinrich Schliemann|Howard Carter\n\
Mısır hiyerogliflerini çözen bilgin kimdir?|Jean-François Champollion|Vilhelm Thomsen|Howard Carter|Arthur Evans\n\
Büyük Hun Devleti'nin en ünlü hükümdarı kimdir?|Mete Han|Attila|Bilge Kağan|Bumin Kağan\n\
I. Göktürk Devleti'nin kurucusu kimdir?|Bumin Kağan|Bilge Kağan|Mete Han|Kutluk Kağan\n\
Avrupa Hun Devleti'nin en ünlü hükümdarı kimdir?|Attila|Mete Han|Cengiz Han|Kül Tigin\n\
Hindistan'a on yedi sefer düzenlediği anlatılan Gazneli hükümdar kimdir?|Gazneli Mahmud|Tuğrul Bey|Babür Şah|Sultan Sencer\n\
Ayn Calut Savaşı'nda Moğolları durduran devlet hangisidir?|Memlükler|Osmanlılar|Eyyubiler|Abbasiler\n\
Kudüs'ü 1187'de Haçlılardan alan komutan kimdir?|Selahaddin Eyyubi|Nureddin Zengi|Kılıç Arslan|Baybars\n\
Talas Savaşı'nda Abbasiler hangi devletle savaştı?|Çin|Bizans|Moğollar|Sasaniler\n\
Bağdat'ta Abbasi halifeliğine 1258'de son veren komutan kimdir?|Hülagü|Timur|Cengiz Han|Batu Han\n\
Endülüs'ü İslam dünyasına katan komutan, adı bir boğaza verilen kişi kimdir?|Tarık bin Ziyad|Halid bin Velid|Amr bin As|Ukbe bin Nafi\n\
Gırnata hangi yıl düştü?|1492|1453|1517|1389\n\
Kosova Meydan Savaşı'nda şehit düşen padişah kimdir?|I. Murad|Yıldırım Bayezid|Orhan Gazi|II. Murad\n\
Niğbolu Savaşı'nı kazanan Osmanlı padişahı kimdir?|Yıldırım Bayezid|I. Murad|Fatih Sultan Mehmed|II. Murad\n\
Varna Savaşı'nı kazanan padişah kimdir?|II. Murad|Fatih Sultan Mehmed|I. Murad|Çelebi Mehmed\n\
Otlukbeli Savaşı'nda Fatih kimi yendi?|Uzun Hasan|Şah İsmail|Timur|Karamanoğlu İbrahim\n\
Otlukbeli Savaşı hangi yıl yapıldı?|1473|1453|1514|1402\n\
Çaldıran Savaşı'nda Yavuz Sultan Selim kimi yendi?|Şah İsmail|Uzun Hasan|Tomanbay|Kansu Gavri\n\
Çaldıran Savaşı hangi yıl yapıldı?|1514|1473|1526|1538\n\
Preveze Deniz Zaferi'nin komutanı kimdir?|Barbaros Hayreddin Paşa|Turgut Reis|Piri Reis|Kılıç Ali Paşa\n\
Preveze Deniz Zaferi hangi yıl kazanıldı?|1538|1571|1453|1517\n\
İkinci Viyana Kuşatması'nda ordunun başındaki sadrazam kimdi?|Merzifonlu Kara Mustafa Paşa|Sokollu Mehmed Paşa|Köprülü Mehmed Paşa|Pargalı İbrahim Paşa\n\
Lale Devri'ni sona erdiren ayaklanma hangisidir?|Patrona Halil|Kabakçı Mustafa|Celali|Şeyh Bedreddin\n\
Kırım'ın Osmanlı'dan ayrılmasının yolunu açan 1774 antlaşması hangisidir?|Küçük Kaynarca|Karlofça|Yaş|Bükreş\n\
Yeniçeri Ocağı hangi yıl kaldırıldı?|1826|1808|1839|1876\n\
Tanzimat Fermanı'nı Gülhane Parkı'nda kim okudu?|Mustafa Reşid Paşa|Midhat Paşa|Âli Paşa|Fuad Paşa\n\
Islahat Fermanı hangi yıl ilan edildi?|1856|1839|1876|1908\n\
Birinci Meşrutiyet hangi yıl ilan edildi?|1876|1856|1908|1839\n\
İkinci Meşrutiyet hangi yıl ilan edildi?|1908|1876|1913|1920\n\
Kırım Savaşı'nda Osmanlı'nın yanında yer alan devletler hangileridir?|İngiltere ve Fransa|Almanya ve Avusturya|Rusya ve Sırbistan|İspanya ve Portekiz\n\
Kırım Savaşı'nda hemşireliğiyle ünlenen kişi kimdir?|Florence Nightingale|Marie Curie|Clara Barton|Safiye Hüseyin\n\
Medine'yi Birinci Dünya Savaşı'nda savunan komutan kimdir?|Fahreddin Paşa|Enver Paşa|Cemal Paşa|Nuri Paşa\n\
Uşi Antlaşması hangi savaşı bitirdi?|Trablusgarp Savaşı|Birinci Balkan Savaşı|Kırım Savaşı|93 Harbi\n\
Birinci Dünya Savaşı'nın başlamasına yol açan suikast nerede oldu?|Saraybosna|Viyana|Berlin|Belgrad\n\
Osmanlı'nın Birinci Dünya Savaşı'ndan çekildiği ateşkes hangisidir?|Mondros|Mudanya|Brest-Litovsk|Sevr\n\
Amasya Genelgesi hangi yıl yayımlandı?|1919|1920|1921|1918\n\
Gümrü Antlaşması hangi ülkeyle imzalandı?|Ermenistan|Gürcistan|Fransa|Rusya\n\
Kurtuluş Savaşı'nda Doğu Cephesi komutanı kimdi?|Kâzım Karabekir|İsmet Paşa|Refet Bele|Fevzi Çakmak\n\
İnönü Savaşları'nın komutanı kimdir?|İsmet Paşa|Kâzım Karabekir|Fevzi Paşa|Ali Fuat Paşa\n\
Kurtuluş Savaşı'nı bitiren ateşkes hangisidir?|Mudanya|Mondros|Lozan|Gümrü\n\
Saltanat hangi yıl kaldırıldı?|1922|1923|1924|1920\n\
Halifelik hangi yıl kaldırıldı?|1924|1922|1923|1928\n\
Şapka Kanunu hangi yıl çıktı?|1925|1923|1928|1934\n\
Türk Medeni Kanunu hangi yıl kabul edildi?|1926|1923|1934|1921\n\
Türk Tarih Kurumu hangi yıl kuruldu?|1931|1923|1938|1945\n\
Türkiye hangi yıl NATO'ya katıldı?|1952|1945|1949|1960\n\
Kıbrıs Barış Harekâtı hangi yıl yapıldı?|1974|1964|1983|1960\n\
Kuzey Kıbrıs Türk Cumhuriyeti hangi yıl ilan edildi?|1983|1974|1960|1990\n\
Alpleri fillerle aşan Kartacalı komutan kimdir?|Hannibal|Spartaküs|Leonidas|Pirus\n\
Roma'ya karşı köle ayaklanmasını yöneten gladyatör kimdir?|Spartaküs|Hannibal|Maximus|Brutus\n\
Termopil Savaşı'nda 300 askeriyle direnen Sparta kralı kimdir?|Leonidas|Perikles|Agamemnon|Menelaos\n\
Urartuların başkenti Tuşpa bugün hangi ilimizdedir?|Van|Kars|Muş|Ağrı\n\
Friglerin başkenti hangisidir?|Gordion|Sardes|Hattuşaş|Tuşpa\n\
Osmanlı'da ilk Türk matbaasını kuran kimdir?|İbrahim Müteferrika|Kâtip Çelebi|Evliya Çelebi|Yirmisekiz Mehmed Çelebi\n\
Aztek İmparatorluğu'nu yıkan İspanyol komutan kimdir?|Hernan Cortes|Francisco Pizarro|Kristof Kolomb|Ponce de Leon\n\
İnka İmparatorluğu'nu yıkan İspanyol komutan kimdir?|Francisco Pizarro|Hernan Cortes|Vasco da Gama|Amerigo Vespucci\n\
ABD Bağımsızlık Bildirgesi hangi yıl ilan edildi?|1776|1789|1812|1865\n\
Trafalgar Deniz Savaşı'nın İngiliz amirali kimdir?|Horatio Nelson|Francis Drake|James Cook|Wellington\n\
Rusya'da 1917 devriminin önderi kimdir?|Lenin|Stalin|Troçki|Gorbaçov\n\
Tarihte 'Deli Petro' diye bilinen hükümdar hangi ülkeyi yönetti?|Rusya|Prusya|Lehistan|Avusturya\n\
İtalya'nın birliği için savaşan 'kızıl gömlekliler'in önderi kimdir?|Giuseppe Garibaldi|Mazzini|Cavour|Machiavelli\n\
Hindistan'ın bağımsızlığında pasif direnişin önderi kimdir?|Mahatma Gandhi|Nehru|Muhammed Ali Cinnah|Tagore\n\
Pakistan'ın kurucusu kimdir?|Muhammed Ali Cinnah|Muhammed İkbal|Mahatma Gandhi|Nehru\n\
Güney Afrika'da ırk ayrımına karşı 27 yıl hapis yatan önder kimdir?|Nelson Mandela|Desmond Tutu|Kofi Annan|Martin Luther King\n\
Normandiya Çıkarması hangi yıl yapıldı?|1944|1942|1945|1940\n\
İkinci Dünya Savaşı'nda İngiltere başbakanı kimdi?|Winston Churchill|Margaret Thatcher|Neville Chamberlain|Tony Blair\n\
Birleşmiş Milletler hangi yıl kuruldu?|1945|1919|1949|1955\n\
Küba Devrimi'nin önderi kimdir?|Fidel Castro|Simon Bolivar|Augusto Pinochet|Salvador Allende\n\
Çernobil nükleer kazası hangi yıl oldu?|1986|1979|1991|1976\n\
Sovyetler Birliği hangi yıl dağıldı?|1991|1989|1985|1995\n\
Çin Halk Cumhuriyeti'nin kurucusu kimdir?|Mao Zedong|Çan Kay Şek|Sun Yat-sen|Deng Xiaoping\n\
İran'da 1979'da devrilen hükümdara ne ad verilirdi?|Şah|Çar|Emir|Hidiv\n\
Osmanlı'da devlet işlerinin görüşüldüğü kurula ne denirdi?|Divan-ı Hümayun|Enderun|Babıâli|Harem\n\
Osmanlı'da padişahın imzası sayılan işaret hangisidir?|Tuğra|Mühür|Ferman|Berat\n\
Osmanlı'da resmî belgelere tuğra çeken görevli kimdir?|Nişancı|Defterdar|Kazasker|Kaptanıderya\n\
Osmanlı'da maliye işlerinden sorumlu görevli kimdir?|Defterdar|Nişancı|Kazasker|Şeyhülislam\n\
Osmanlı'da donanmanın başındaki kişiye ne denirdi?|Kaptanıderya|Serdar|Beylerbeyi|Subaşı\n\
Osmanlı'da fetva veren en yüksek din görevlisi kimdir?|Şeyhülislam|Kazasker|Kadı|Müderris\n\
Osmanlı'da mahkemelerde hüküm veren görevliye ne denirdi?|Kadı|Subaşı|Muhtesip|Nişancı\n\
'Coğrafya' adlı eseriyle bilinen Amasyalı bilgin kimdir?|Strabon|Herodot|Ptolemaios|Anaksimandros\n\
Marco Polo'nun sarayında kaldığını anlattığı Moğol hükümdarı kimdir?|Kubilay Han|Cengiz Han|Timur|Hülagü\n\
Kitab-ı Bahriye kimin eseridir?|Piri Reis|Seydi Ali Reis|Kâtip Çelebi|Evliya Çelebi\n\
Cihannüma adlı coğrafya eserinin yazarı kimdir?|Kâtip Çelebi|Piri Reis|Evliya Çelebi|Matrakçı Nasuh",
  'Genel': "Tavlada 'dü şeş' hangi zardır?|6-6|5-5|4-4|3-3\n\
Tavlada 'şeş beş' hangi zardır?|6-5|5-4|6-4|3-5\n\
Tavlada 'dü beş' hangi zardır?|5-5|2-5|6-5|4-4\n\
Tavlada 'yek' hangi sayıdır?|1|2|3|6\n\
Tavlada 'dü' hangi sayıdır?|2|1|3|5\n\
Tavlada 'cihar' hangi sayıdır?|4|3|5|2\n\
Bir grosa kaç tanedir?|144|100|120|12\n\
Nobel ödülleri hangi ülkenin başkentinde verilir, Barış ödülü dışında?|İsveç|Norveç|Danimarka|İsviçre\n\
Nobel Barış Ödülü hangi şehirde verilir?|Oslo|Stockholm|Cenevre|Kopenhag\n\
Alfred Nobel neyin mucididir?|Dinamit|Telefon|Ampul|Buhar makinesi\n\
Bir inç yaklaşık kaç santimetredir?|2,54|3,14|1,61|5,08\n\
Bir hektar kaç dönümdür?|10|100|5|1000\n\
Deprem büyüklüğünü ölçen aygıt hangisidir?|Sismograf|Barometre|Termometre|Higrometre\n\
Yüksekliği ölçen aygıt hangisidir?|Altimetre|Barometre|Takometre|Anemometre\n\
Çin'in para birimi hangisidir?|Yuan|Yen|Won|Baht\n\
Güney Kore'nin para birimi hangisidir?|Won|Yen|Yuan|Dong\n\
Rusya'nın para birimi hangisidir?|Ruble|Zloti|Forint|Leva\n\
İsviçre'nin para birimi hangisidir?|Frank|Avro|Kron|Mark\n\
Polonya'nın para birimi hangisidir?|Zloti|Forint|Kron|Ley\n\
Macaristan'ın para birimi hangisidir?|Forint|Zloti|Dinar|Ley\n\
İsveç'in para birimi hangisidir?|Kron|Avro|Frank|Mark\n\
Azerbaycan'ın para birimi hangisidir?|Manat|Tenge|Som|Lari\n\
Kazakistan'ın para birimi hangisidir?|Tenge|Manat|Som|Ruble\n\
Gürcistan'ın para birimi hangisidir?|Lari|Dram|Manat|Leva\n\
Ermenistan'ın para birimi hangisidir?|Dram|Lari|Manat|Drahmi\n\
Suudi Arabistan'ın para birimi hangisidir?|Riyal|Dinar|Dirhem|Lira\n\
Birleşik Arap Emirlikleri'nin para birimi hangisidir?|Dirhem|Riyal|Dinar|Rupi\n\
Brezilya'nın para birimi hangisidir?|Real|Peso|Sol|Bolivar\n\
Meksika'nın para birimi hangisidir?|Peso|Real|Dolar|Sol\n\
Tayland'ın para birimi hangisidir?|Baht|Dong|Ringgit|Yen\n\
İsrail'in para birimi hangisidir?|Şekel|Dinar|Lira|Riyal\n\
Yunanistan avrodan önce hangi parayı kullanırdı?|Drahmi|Liret|Peseta|Mark\n\
İtalya avrodan önce hangi parayı kullanırdı?|Liret|Drahmi|Peseta|Frank\n\
İspanya avrodan önce hangi parayı kullanırdı?|Peseta|Escudo|Liret|Drahmi\n\
Almanya avrodan önce hangi parayı kullanırdı?|Mark|Frank|Kron|Florin\n\
Yunan mitolojisinde baş tanrı kimdir?|Zeus|Poseidon|Apollon|Ares\n\
Yunan mitolojisinde denizlerin tanrısı kimdir?|Poseidon|Zeus|Hades|Hermes\n\
Yunan mitolojisinde yer altı dünyasının tanrısı kimdir?|Hades|Poseidon|Ares|Dionysos\n\
Yunan mitolojisinde güzellik tanrıçası kimdir?|Afrodit|Athena|Hera|Artemis\n\
Yunan mitolojisinde bilgelik tanrıçası kimdir?|Athena|Afrodit|Hera|Demeter\n\
Yunan mitolojisinde savaş tanrısı kimdir?|Ares|Apollon|Hermes|Hephaistos\n\
Yunan mitolojisinde av tanrıçası kimdir?|Artemis|Athena|Hera|Hestia\n\
Roma mitolojisinde Zeus'un karşılığı kimdir?|Jüpiter|Mars|Neptün|Merkür\n\
Roma mitolojisinde savaş tanrısı kimdir?|Mars|Jüpiter|Vulcan|Satürn\n\
Roma mitolojisinde denizlerin tanrısı kimdir?|Neptün|Jüpiter|Mars|Plüton\n\
Roma mitolojisinde aşk tanrıçası kimdir?|Venüs|Juno|Diana|Minerva\n\
Yalnız topuğundan yaralanabilen kahraman kimdir?|Akhilleus|Hektor|Odysseus|Herakles\n\
On iki zorlu görevi yapan kahraman kimdir?|Herakles|Theseus|Perseus|Akhilleus\n\
Kayayı durmadan tepeye yuvarlamaya mahkûm olan kimdir?|Sisifos|Atlas|Tantalos|Prometheus\n\
Labirentteki boğa başlı yaratık hangisidir?|Minotauros|Kentaur|Kerberos|Kiklop\n\
Yarı insan yarı at yaratık hangisidir?|Kentaur|Minotauros|Satir|Pegasus\n\
İskandinav mitolojisinde çekiçli gök gürültüsü tanrısı kimdir?|Thor|Odin|Loki|Balder\n\
İskandinav mitolojisinde baş tanrı kimdir?|Odin|Thor|Loki|Freyr\n\
Mısır mitolojisinde güneş tanrısı kimdir?|Ra|Anubis|Osiris|Set\n\
Mısır mitolojisinde çakal başlı tanrı kimdir?|Anubis|Horus|Ra|Thot\n\
Yunan mitolojisinde üç başlı köpek hangisidir?|Kerberos|Hidra|Kimera|Argos\n\
Anadolu'da Yanartaş'ta yaşadığı anlatılan ateş soluyan yaratık hangisidir?|Kimera|Hidra|Medusa|Sfenks\n\
Kur'an-ı Kerim'in ilk suresi hangisidir?|Fatiha|Bakara|İhlas|Yasin\n\
Kur'an-ı Kerim'in en uzun suresi hangisidir?|Bakara|Yasin|Fatiha|Nisa\n\
Hicri takvim neye göre düzenlenmiştir?|Ay'ın hareketine|Güneş'in hareketine|Mevsimlere|Yıldızlara\n\
Hicri takvimin ilk ayı hangisidir?|Muharrem|Ramazan|Recep|Şaban",
  'Bilim': "Titan hangi gezegenin uydusudur?|Satürn|Jüpiter|Mars|Neptün\n\
Europa ve Ganymede hangi gezegenin uydularıdır?|Jüpiter|Satürn|Uranüs|Mars\n\
Mars'ın uyduları hangileridir?|Phobos ve Deimos|Io ve Europa|Titan ve Rhea|Ariel ve Miranda\n\
İçinde bulunduğumuz galaksinin adı nedir?|Samanyolu|Andromeda|Üçgen|Sombrero\n\
Işık yılı neyin birimidir?|Uzaklık|Zaman|Hız|Parlaklık\n\
Uzaya çıkan ilk kadın kimdir?|Valentina Tereşkova|Sally Ride|Svetlana Savitskaya|Christa McAuliffe\n\
Uzaya gönderilen ilk yapay uydu hangisidir?|Sputnik 1|Apollo 11|Voyager 1|Hubble\n\
Uzaya giden ilk Türk astronot kimdir?|Alper Gezeravcı|Tuva Cihangir Atasever|Umut Yıldız|Feryal Özel\n\
Karbondioksitin formülü nedir?|CO₂|CO|O₃|CH₄\n\
Ozonun formülü nedir?|O₃|O₂|CO₂|NO₂\n\
Metan gazının formülü nedir?|CH₄|CO₂|NH₃|H₂S\n\
Çelik, demir ile hangi elementin alaşımıdır?|Karbon|Bakır|Altın|Çinko\n\
Tunç hangi iki metalin alaşımıdır?|Bakır ve kalay|Bakır ve çinko|Demir ve karbon|Kurşun ve gümüş\n\
Pirinç alaşımı hangi iki metalden oluşur?|Bakır ve çinko|Bakır ve kalay|Demir ve nikel|Altın ve gümüş\n\
Limonda bulunan asit hangisidir?|Sitrik asit|Asetik asit|Laktik asit|Sülfürik asit\n\
Sirkede bulunan asit hangisidir?|Asetik asit|Sitrik asit|Laktik asit|Karbonik asit\n\
Mide özsuyunda bulunan asit hangisidir?|Hidroklorik asit|Sülfürik asit|Sitrik asit|Asetik asit\n\
Periyodik tabloyu düzenleyen Rus kimyager kimdir?|Dmitri Mendeleyev|Antoine Lavoisier|John Dalton|Niels Bohr\n\
Radyoaktivite çalışmalarıyla iki Nobel alan kadın bilim insanı kimdir?|Marie Curie|Ada Lovelace|Rosalind Franklin|Lise Meitner\n\
Gezegenlerin elips yörüngede döndüğünü bulan kimdir?|Johannes Kepler|Kopernik|Galileo Galilei|Ptolemaios\n\
Güneş merkezli evren modelini savunan Polonyalı gökbilimci kimdir?|Kopernik|Kepler|Galileo|Tycho Brahe\n\
Jüpiter'in dört büyük uydusunu teleskopla keşfeden kimdir?|Galileo Galilei|Isaac Newton|Edwin Hubble|Kopernik\n\
Bezelyelerle kalıtımı inceleyen bilim insanı kimdir?|Gregor Mendel|Charles Darwin|Louis Pasteur|Robert Hooke\n\
Çiçek aşısını geliştiren kimdir?|Edward Jenner|Louis Pasteur|Jonas Salk|Robert Koch\n\
Verem mikrobunu bulan Alman hekim kimdir?|Robert Koch|Louis Pasteur|Edward Jenner|Paul Ehrlich\n\
X ışınlarını keşfeden kimdir?|Wilhelm Röntgen|Marie Curie|Ernest Rutherford|Nikola Tesla\n\
Telefonun patentini 1876'da alan kimdir?|Alexander Graham Bell|Thomas Edison|Guglielmo Marconi|Samuel Morse\n\
İlk motorlu uçağı uçuran kardeşler kimlerdir?|Wright Kardeşler|Montgolfier Kardeşler|Lumière Kardeşler|Grimm Kardeşler\n\
Sıcak hava balonunu uçuran Fransız kardeşler kimlerdir?|Montgolfier Kardeşler|Lumière Kardeşler|Wright Kardeşler|Michelin Kardeşler\n\
Dünyanın ilk bilgisayar programcısı sayılan kadın kimdir?|Ada Lovelace|Marie Curie|Grace Hopper|Hedy Lamarr\n\
'World Wide Web'i geliştiren kimdir?|Tim Berners-Lee|Bill Gates|Steve Jobs|Alan Turing\n\
Alternatif akım çalışmalarıyla ünlü Sırp asıllı mucit kimdir?|Nikola Tesla|Thomas Edison|Michael Faraday|Alessandro Volta\n\
İlk pili yapan bilim insanı kimdir?|Alessandro Volta|Michael Faraday|Luigi Galvani|Nikola Tesla\n\
Barutla çalışan roketle uçtuğu anlatılan Osmanlı kimdir?|Lagari Hasan Çelebi|Hezarfen Ahmed Çelebi|Takiyüddin|Ali Kuşçu\n\
Otomatik makineleriyle tanınan Cizreli mucit kimdir?|El-Cezeri|Takiyüddin|Ali Kuşçu|Biruni\n\
Semerkant'ta gözlemevi kuran hükümdar bilgin kimdir?|Uluğ Bey|Timur|Babür|Melikşah\n\
İlk buharlı lokomotifi 1804'te yapan İngiliz kimdir?|Richard Trevithick|James Watt|George Stephenson|Thomas Newcomen\n\
Mikrocerrahinin öncülerinden ünlü Türk beyin cerrahı kimdir?|Gazi Yaşargil|Aziz Sancar|Cemil Topuzlu|Hulusi Behçet\n\
Adı bir hastalığa verilen Türk hekim kimdir?|Hulusi Behçet|Gazi Yaşargil|Mazhar Osman|Aziz Sancar\n\
Şeker hastalığında eksikliği görülen hormon hangisidir?|İnsülin|Adrenalin|Tiroksin|Melatonin\n\
Korku anında salgılanan hormon hangisidir?|Adrenalin|İnsülin|Melatonin|Tiroksin\n\
Uykuyu düzenleyen hormon hangisidir?|Melatonin|İnsülin|Adrenalin|Tiroksin\n\
Görüntünün oluştuğu göz tabakası hangisidir?|Retina|Kornea|İris|Göz kapağı\n\
Hücrenin enerji üreten bölümü hangisidir?|Mitokondri|Ribozom|Koful|Golgi\n\
DNA'nın sarmal yapısını 1953'te açıklayan ikili kimdir?|Watson ve Crick|Curie ve Becquerel|Wright Kardeşler|Koch ve Pasteur\n\
Güç birimi hangisidir?|Watt|Joule|Newton|Pascal\n\
Frekans birimi hangisidir?|Hertz|Desibel|Pascal|Lümen\n\
Hangisi asal sayıdır?|17|21|27|15\n\
Hangisi asal sayı değildir?|51|53|47|59\n\
Fosilleri inceleyen bilim dalı hangisidir?|Paleontoloji|Arkeoloji|Jeoloji|Antropoloji\n\
Böcekleri inceleyen bilim dalı hangisidir?|Entomoloji|Ornitoloji|Botanik|Mikoloji\n\
Kuşları inceleyen bilim dalı hangisidir?|Ornitoloji|Entomoloji|Herpetoloji|Botanik\n\
Depremleri inceleyen bilim dalı hangisidir?|Sismoloji|Meteoroloji|Hidroloji|Jeodezi\n\
Hava olaylarını inceleyen bilim dalı hangisidir?|Meteoroloji|Astronomi|Sismoloji|Jeoloji\n\
Bitkileri inceleyen bilim dalı hangisidir?|Botanik|Zooloji|Ekoloji|Genetik\n\
Kalp hastalıklarıyla ilgilenen tıp dalı hangisidir?|Kardiyoloji|Nöroloji|Dermatoloji|Ortopedi\n\
Deri hastalıklarıyla ilgilenen tıp dalı hangisidir?|Dermatoloji|Kardiyoloji|Üroloji|Nöroloji\n\
Çocuk hastalıklarıyla ilgilenen tıp dalı hangisidir?|Pediatri|Geriatri|Ortopedi|Psikiyatri\n\
Göz hastalıklarıyla ilgilenen tıp dalı hangisidir?|Oftalmoloji|Onkoloji|Nöroloji|Kardiyoloji\n\
Bakırın kimyasal simgesi hangisidir?|Cu|Ca|Co|Cr\n\
Cıvanın kimyasal simgesi hangisidir?|Hg|Ag|Mg|Mn\n\
Kalayın kimyasal simgesi hangisidir?|Sn|K|Ca|Ti\n\
Çinkonun kimyasal simgesi hangisidir?|Zn|Sn|Zr|Cn\n\
Karbonun kimyasal simgesi hangisidir?|C|K|Ca|Cr\n\
Azotun kimyasal simgesi hangisidir?|N|Az|A|Na\n\
Klorun kimyasal simgesi hangisidir?|Cl|K|C|Co\n\
Kalsiyumun kimyasal simgesi hangisidir?|Ca|K|C|Cl\n\
Helyumun kimyasal simgesi hangisidir?|He|H|Hg|Hf",
  'Doğa': "Böceklerin kaç bacağı vardır?|6|8|4|10\n\
Örümcek hangi gruptandır?|Eklembacaklı, böcek değil|Böcek|Sürüngen|Yumuşakça\n\
Tiftik hangi hayvandan elde edilir?|Ankara keçisi|Merinos koyunu|Lama|Ankara tavşanı\n\
Kuyruğunu bırakıp kaçan hayvan hangisidir?|Kertenkele|Yılan|Kaplumbağa|Semender\n\
Çift hörgüçlü deve nerede yaşar?|Orta Asya|Avustralya|Güney Amerika|Batı Afrika\n\
Türk tazısı en çok hangi işte kullanılmıştır?|Av|Çobanlık|Kızak çekme|Koku arama\n\
Baykuş başını yaklaşık kaç derece çevirebilir?|270|90|180|360\n\
Köpekbalığının iskeleti neden oluşur?|Kıkırdaktan|Kemikten|Kabuktan|Kaslardan\n\
Dünyanın en uzun ağaçları hangi türdendir?|Sekoya|Çınar|Meşe|Ladin\n\
Kahve çekirdeği aslında nedir?|Meyvenin tohumu|Kök|Yaprak|Kabuk\n\
Kauçuk neyden elde edilir?|Ağacın öz suyundan|Petrol kuyusundan|Kömürden|Balmumundan\n\
Patates bitkinin hangi bölümüdür?|Yumru gövde|Kök|Meyve|Yaprak\n\
Havuç bitkinin hangi bölümüdür?|Kök|Gövde|Meyve|Çiçek\n\
Muz bitkisi aslında nedir?|Dev bir ot|Ağaç|Çalı|Sarmaşık\n\
Mantar hangi gruptandır?|Mantarlar âlemi|Bitki|Hayvan|Bakteri\n\
Kar tanelerinin temel biçimi kaç köşelidir?|6|5|8|4\n\
Yengecin kıskaçlarıyla birlikte kaç bacağı vardır?|10|8|6|12",
  'Dünya': "Everest Dağı hangi iki ülkenin sınırındadır?|Nepal ve Çin|Hindistan ve Pakistan|Butan ve Nepal|Moğolistan ve Çin\n\
Dünyanın en derin çukuru hangisidir?|Mariana|Tonga|Porto Riko|Java\n\
Grönland hangi ülkeye bağlıdır?|Danimarka|Norveç|Kanada|İzlanda\n\
Dünyanın en kurak çöllerinden Atacama hangi ülkededir?|Şili|Mısır|Çin|Avustralya\n\
Gobi Çölü hangi iki ülkededir?|Moğolistan ve Çin|İran ve Irak|Mısır ve Libya|Hindistan ve Pakistan\n\
Amazon Ormanları'nın en büyük bölümü hangi ülkededir?|Brezilya|Peru|Kolombiya|Arjantin\n\
Avrupa'da birçok başkentten geçen nehir hangisidir?|Tuna|Ren|Volga|Elbe\n\
Londra'dan geçen nehir hangisidir?|Thames|Sen|Ren|Tuna\n\
Paris'ten geçen nehir hangisidir?|Sen|Thames|Loire|Ren\n\
Roma'dan geçen nehir hangisidir?|Tiber|Po|Arno|Sen\n\
Kahire'den geçen nehir hangisidir?|Nil|Fırat|Ürdün|Nijer\n\
Bağdat'tan geçen nehir hangisidir?|Dicle|Fırat|Nil|Ürdün\n\
Hinduların kutsal saydığı nehir hangisidir?|Ganj|İndus|Mekong|Brahmaputra\n\
Prag'dan geçen nehir hangisidir?|Vltava|Tuna|Elbe|Oder\n\
Avrupa ile Asya'yı ayıran dağlar hangileridir?|Ural|Alp|And|Himalaya\n\
Güney Amerika boyunca uzanan dağlar hangileridir?|And|Alp|Kayalık|Atlas\n\
İspanya ile Fransa arasındaki dağlar hangileridir?|Pireneler|Alpler|Karpatlar|Apeninler\n\
İtalya boyunca uzanan dağlar hangileridir?|Apeninler|Pireneler|Karpatlar|Balkanlar\n\
Akdeniz'i Atlas Okyanusu'na bağlayan boğaz hangisidir?|Cebelitarık|Süveyş|Hürmüz|Bering\n\
Asya ile Amerika'yı ayıran boğaz hangisidir?|Bering|Macellan|Cebelitarık|Malakka\n\
Akdeniz ile Kızıldeniz'i bağlayan kanal hangisidir?|Süveyş|Panama|Korint|Kiel\n\
Atlas Okyanusu ile Büyük Okyanus'u bağlayan kanal hangisidir?|Panama|Süveyş|Korint|Kiel\n\
Basra Körfezi'nin çıkışındaki stratejik boğaz hangisidir?|Hürmüz|Bering|Babülmendep|Malakka\n\
Gondollarıyla ünlü kanallar şehri hangisidir?|Venedik|Milano|Napoli|Torino\n\
Sidney Opera Evi hangi ülkededir?|Avustralya|Yeni Zelanda|İngiltere|Kanada\n\
El Hamra Sarayı hangi ülkededir?|İspanya|Fas|Portekiz|Cezayir\n\
Niagara Şelalesi hangi iki ülkenin sınırındadır?|ABD ve Kanada|Brezilya ve Arjantin|Zambiya ve Zimbabve|ABD ve Meksika\n\
Iguazu Şelalesi hangi iki ülkenin sınırındadır?|Brezilya ve Arjantin|Şili ve Peru|ABD ve Kanada|Kolombiya ve Venezuela\n\
Fuji Dağı hangi ülkededir?|Japonya|Çin|Endonezya|Filipinler\n\
Vezüv Yanardağı hangi ülkededir?|İtalya|İspanya|Yunanistan|İzlanda\n\
Etna Yanardağı hangi adadadır?|Sicilya|Sardinya|Korsika|Girit\n\
Birleşmiş Milletler'in merkezi hangi şehirdedir?|New York|Cenevre|Brüksel|Paris\n\
NATO'nun merkezi hangi şehirdedir?|Brüksel|Paris|Cenevre|Londra\n\
UNESCO'nun merkezi hangi şehirdedir?|Paris|New York|Roma|Viyana\n\
Dünya Sağlık Örgütü'nün merkezi hangi şehirdedir?|Cenevre|New York|Paris|Londra\n\
ABD'nin kaç eyaleti vardır?|50|48|52|51\n\
ABD'nin yüzölçümü en büyük eyaleti hangisidir?|Alaska|Teksas|Kaliforniya|Montana\n\
Kanarya Adaları hangi ülkeye bağlıdır?|İspanya|Portekiz|Fas|Fransa\n\
Girit Adası hangi ülkeye bağlıdır?|Yunanistan|Türkiye|İtalya|Kıbrıs\n\
Sicilya hangi ülkeye bağlıdır?|İtalya|Yunanistan|Fransa|Malta\n\
Paskalya Adası hangi ülkeye bağlıdır?|Şili|Peru|Ekvador|Yeni Zelanda\n\
Galapagos Adaları hangi ülkeye bağlıdır?|Ekvador|Şili|Peru|Kolombiya",
  'Türkiye': "Türkiye'nin en büyük adası hangisidir?|Gökçeada|Bozcaada|Marmara Adası|Büyükada\n\
Palandöken Dağı hangi ilimizdedir?|Erzurum|Erzincan|Kars|Ağrı\n\
Kaçkar Dağları hangi bölgededir?|Karadeniz|Akdeniz|Ege|İç Anadolu\n\
Ilgaz Dağları hangi iki ilimiz arasındadır?|Kastamonu ve Çankırı|Bolu ve Düzce|Tokat ve Amasya|Rize ve Artvin\n\
Hasan Dağı hangi iki ilimizin sınırındadır?|Aksaray ve Niğde|Kayseri ve Sivas|Konya ve Karaman|Bitlis ve Van\n\
Hasankeyf hangi ilimizin ilçesidir?|Batman|Siirt|Mardin|Diyarbakır\n\
Harran hangi ilimizin ilçesidir?|Şanlıurfa|Mardin|Gaziantep|Adıyaman\n\
Akdamar Adası hangi göldedir?|Van Gölü|Eğirdir Gölü|Beyşehir Gölü|Hazar Gölü\n\
Bergama Antik Kenti hangi ilimizdedir?|İzmir|Balıkesir|Manisa|Çanakkale\n\
Sardes Antik Kenti hangi ilimizdedir?|Manisa|İzmir|Uşak|Aydın\n\
Perge Antik Kenti hangi ilimizdedir?|Antalya|Isparta|Mersin|Aydın\n\
Sagalassos Antik Kenti hangi ilimizdedir?|Burdur|Isparta|Antalya|Denizli\n\
Knidos Antik Kenti hangi ilçededir?|Datça|Bodrum|Marmaris|Fethiye\n\
Anamur hangi ilimizin ilçesidir?|Mersin|Antalya|Adana|Karaman\n\
Kaş hangi ilimizin ilçesidir?|Antalya|Muğla|Mersin|Aydın\n\
Ayvalık hangi ilimizin ilçesidir?|Balıkesir|İzmir|Çanakkale|Bursa\n\
İznik hangi ilimizin ilçesidir?|Bursa|Bilecik|Yalova|Kocaeli\n\
Söğüt hangi ilimizin ilçesidir?|Bilecik|Bursa|Eskişehir|Kütahya\n\
Domaniç hangi ilimizin ilçesidir?|Kütahya|Bursa|Bilecik|Uşak\n\
Keban Barajı hangi ilimizdedir?|Elazığ|Malatya|Diyarbakır|Tunceli\n\
Ilısu Barajı hangi nehir üzerindedir?|Dicle|Fırat|Aras|Çoruh\n\
Deriner Barajı hangi nehir üzerindedir?|Çoruh|Aras|Fırat|Kelkit\n\
Kaz Dağları hangi iki ilimizdedir?|Balıkesir ve Çanakkale|Bursa ve Yalova|İzmir ve Manisa|Edirne ve Tekirdağ\n\
Meriç Nehri hangi iki ülke arasında sınır çizer?|Türkiye ve Yunanistan|Türkiye ve Bulgaristan|Türkiye ve Gürcistan|Türkiye ve İran\n\
Sakarya Nehri hangi denize dökülür?|Karadeniz|Marmara|Ege|Akdeniz\n\
Seyhan Nehri hangi denize dökülür?|Akdeniz|Ege|Karadeniz|Marmara\n\
Gediz Nehri hangi denize dökülür?|Ege|Akdeniz|Marmara|Karadeniz\n\
Büyük Menderes Nehri hangi denize dökülür?|Ege|Akdeniz|Marmara|Karadeniz\n\
Asi Nehri hangi ilimizde denize dökülür?|Hatay|Adana|Mersin|Antalya\n\
Kapıkule Sınır Kapısı hangi ülkeye açılır?|Bulgaristan|Yunanistan|Gürcistan|İran\n\
Sarp Sınır Kapısı hangi ülkeye açılır?|Gürcistan|Ermenistan|İran|Rusya\n\
Habur Sınır Kapısı hangi ülkeye açılır?|Irak|Suriye|İran|Gürcistan\n\
Gürbulak Sınır Kapısı hangi ülkeye açılır?|İran|Irak|Gürcistan|Ermenistan\n\
İpsala Sınır Kapısı hangi ülkeye açılır?|Yunanistan|Bulgaristan|Gürcistan|Suriye\n\
Türkiye'nin en uzun kara sınırı hangi ülkeyledir?|Suriye|İran|Irak|Bulgaristan\n\
Türkiye'nin en kısa kara sınırı hangi ülkeyledir?|Azerbaycan (Nahçıvan)|Ermenistan|Yunanistan|Gürcistan\n\
Azerbaycan'a (Nahçıvan) sınırı olan ilimiz hangisidir?|Iğdır|Kars|Ağrı|Ardahan\n\
1915 Çanakkale Köprüsü hangi iki ilçeyi bağlar?|Lapseki ve Gelibolu|Eceabat ve Çanakkale|Biga ve Şarköy|Ezine ve Enez",
  'Sanat ve edebiyat': "'Safahat' kimin eseridir?|Mehmet Akif Ersoy|Necip Fazıl Kısakürek|Ziya Gökalp|Cahit Sıtkı Tarancı\n\
'Çalıkuşu' romanının kahramanı kimdir?|Feride|Rabia|Bihter|Maria\n\
'Yaprak Dökümü' kimin romanıdır?|Reşat Nuri Güntekin|Orhan Kemal|Halit Ziya Uşaklıgil|Refik Halit Karay\n\
'Sinekli Bakkal' kimin romanıdır?|Halide Edip Adıvar|Reşat Nuri Güntekin|Samiha Ayverdi|Peyami Safa\n\
'Ateşten Gömlek' kimin romanıdır?|Halide Edip Adıvar|Tarık Buğra|Kemal Tahir|Falih Rıfkı Atay\n\
'Yaban' kimin romanıdır?|Yakup Kadri Karaosmanoğlu|Yaşar Kemal|Kemal Tahir|Orhan Kemal\n\
'Kiralık Konak' kimin romanıdır?|Yakup Kadri Karaosmanoğlu|Halit Ziya Uşaklıgil|Hüseyin Rahmi Gürpınar|Reşat Nuri Güntekin\n\
'Yer Demir Gök Bakır' kimin romanıdır?|Yaşar Kemal|Fakir Baykurt|Kemal Tahir|Sabahattin Ali\n\
'Devlet Ana' kimin romanıdır?|Kemal Tahir|Tarık Buğra|Orhan Kemal|Halide Edip Adıvar\n\
'İçimizdeki Şeytan' kimin romanıdır?|Sabahattin Ali|Peyami Safa|Yusuf Atılgan|Oğuz Atay\n\
'Huzur' kimin romanıdır?|Ahmet Hamdi Tanpınar|Peyami Safa|Yakup Kadri Karaosmanoğlu|Abdülhak Şinasi Hisar\n\
'Tutunamayanlar' kimin romanıdır?|Oğuz Atay|Yusuf Atılgan|Orhan Pamuk|Adalet Ağaoğlu\n\
'Anayurt Oteli' kimin romanıdır?|Yusuf Atılgan|Oğuz Atay|Sait Faik Abasıyanık|Bilge Karasu\n\
'Fatih-Harbiye' kimin romanıdır?|Peyami Safa|Ahmet Hamdi Tanpınar|Halide Edip Adıvar|Orhan Pamuk\n\
'Küçük Ağa' kimin romanıdır?|Tarık Buğra|Kemal Tahir|Peyami Safa|Orhan Kemal\n\
'Kara Kitap' kimin romanıdır?|Orhan Pamuk|Oğuz Atay|Elif Şafak|İhsan Oktay Anar\n\
'Masumiyet Müzesi' kimin romanıdır?|Orhan Pamuk|Ahmet Ümit|Zülfü Livaneli|İhsan Oktay Anar\n\
'Benim Adım Kırmızı' kimin romanıdır?|Orhan Pamuk|Elif Şafak|Ahmet Ümit|İskender Pala\n\
'Puslu Kıtalar Atlası' kimin romanıdır?|İhsan Oktay Anar|Orhan Pamuk|Ahmet Ümit|Hasan Ali Toptaş\n\
'Zübük' kimin eseridir?|Aziz Nesin|Rıfat Ilgaz|Muzaffer İzgü|Haldun Taner\n\
'Memleket Hikâyeleri' kimin eseridir?|Refik Halit Karay|Ömer Seyfettin|Sabahattin Ali|Sait Faik Abasıyanık\n\
'Şair Evlenmesi' kimin oyunudur?|Şinasi|Namık Kemal|Ahmet Vefik Paşa|Ziya Paşa\n\
'Çile' adlı şiir kitabı kimindir?|Necip Fazıl Kısakürek|Yahya Kemal Beyatlı|Cahit Zarifoğlu|Sezai Karakoç\n\
'Sessiz Gemi' şiirinin şairi kimdir?|Yahya Kemal Beyatlı|Ahmet Haşim|Cahit Sıtkı Tarancı|Ahmet Hamdi Tanpınar\n\
'Merdiven' şiirinin şairi kimdir?|Ahmet Haşim|Yahya Kemal Beyatlı|Cenap Şahabettin|Tevfik Fikret\n\
'Ben Sana Mecburum' şiirinin şairi kimdir?|Attilâ İlhan|Cemal Süreya|Turgut Uyar|Ümit Yaşar Oğuzcan\n\
'Hasretinden Prangalar Eskittim' kimin eseridir?|Ahmed Arif|Nâzım Hikmet|Enver Gökçe|Can Yücel\n\
'Mona Roza' şiirinin şairi kimdir?|Sezai Karakoç|Cemal Süreya|İsmet Özel|Cahit Zarifoğlu\n\
'Bayrak' şiiriyle tanınan, 'Bayrak şairi' kimdir?|Arif Nihat Asya|Orhan Şaik Gökyay|Mehmet Emin Yurdakul|Ziya Gökalp\n\
'Bu Vatan Kimin' şiirinin şairi kimdir?|Orhan Şaik Gökyay|Arif Nihat Asya|Behçet Kemal Çağlar|Faruk Nafiz Çamlıbel\n\
'Han-ı Yağma' şiirinin şairi kimdir?|Tevfik Fikret|Namık Kemal|Ziya Paşa|Mehmet Akif Ersoy\n\
'Türkçülüğün Esasları' kimin eseridir?|Ziya Gökalp|Yusuf Akçura|Ömer Seyfettin|Mehmet Emin Yurdakul\n\
'Mesnevi' kimin eseridir?|Mevlana|Yunus Emre|Hacı Bektaş Veli|Ahmed Yesevi\n\
'Divan-ı Hikmet' kimin eseridir?|Ahmed Yesevi|Yunus Emre|Mevlana|Kaşgarlı Mahmud\n\
'Divanü Lügati't-Türk' kimin eseridir?|Kaşgarlı Mahmud|Yusuf Has Hacib|Ali Şir Nevai|Edip Ahmed Yükneki\n\
'Seyahatname' kimin eseridir?|Evliya Çelebi|Kâtip Çelebi|Piri Reis|İbni Battuta\n\
'Su Kasidesi' kimin eseridir?|Fuzuli|Baki|Şeyh Galib|Nabi\n\
'Hüsn ü Aşk' kimin eseridir?|Şeyh Galib|Fuzuli|Nedim|Baki\n\
Hicivleriyle ünlü divan şairi kimdir?|Nef'i|Fuzuli|Nedim|Şeyh Galib\n\
'Benim sadık yârim kara topraktır' dizesi kimindir?|Âşık Veysel|Yunus Emre|Pir Sultan Abdal|Dadaloğlu\n\
'Ferman padişahın, dağlar bizimdir' dizesi kimindir?|Dadaloğlu|Köroğlu|Karacaoğlan|Pir Sultan Abdal\n\
'Benden selam olsun Bolu Beyi'ne' dizesi kimindir?|Köroğlu|Dadaloğlu|Karacaoğlan|Erzurumlu Emrah\n\
'Harname' kimin eseridir?|Şeyhi|Fuzuli|Baki|Ahmedi\n\
Batılı anlamda ilk Türk romanı sayılan 'Taaşşuk-ı Talat ve Fitnat' kimindir?|Şemsettin Sami|Namık Kemal|Ahmet Mithat Efendi|Şinasi\n\
'Romeo ve Juliet' kimin eseridir?|William Shakespeare|Molière|Charles Dickens|Goethe\n\
'Cimri' oyununun yazarı kimdir?|Molière|Shakespeare|Racine|Goldoni\n\
'Sefiller' kimin romanıdır?|Victor Hugo|Émile Zola|Honoré de Balzac|Alexandre Dumas\n\
'Ölü Canlar' kimin romanıdır?|Gogol|Tolstoy|Gorki|Puşkin\n\
'Babalar ve Oğullar' kimin romanıdır?|Turgenyev|Dostoyevski|Tolstoy|Gogol\n\
'Vişne Bahçesi' kimin oyunudur?|Çehov|Gorki|Gogol|İbsen\n\
'Ana' romanının Rus yazarı kimdir?|Maksim Gorki|Tolstoy|Turgenyev|Şolohov\n\
'Prens' adlı siyaset kitabı kimindir?|Machiavelli|Dante|Rousseau|Montesquieu\n\
'Faust' kimin eseridir?|Goethe|Schiller|Kafka|Thomas Mann\n\
'Dönüşüm' kimin eseridir?|Franz Kafka|Albert Camus|Stefan Zweig|Hermann Hesse\n\
'Satranç' adlı uzun öykü kimindir?|Stefan Zweig|Franz Kafka|Hermann Hesse|Thomas Mann\n\
'Küçük Prens' kimin eseridir?|Antoine de Saint-Exupéry|Jules Verne|Albert Camus|Victor Hugo\n\
'Robinson Crusoe' kimin romanıdır?|Daniel Defoe|Jonathan Swift|Jules Verne|Jack London\n\
'Gulliver'in Gezileri' kimin eseridir?|Jonathan Swift|Daniel Defoe|Charles Dickens|Lewis Carroll\n\
'Alice Harikalar Diyarında' kimin eseridir?|Lewis Carroll|Jonathan Swift|Andersen|J. M. Barrie\n\
'Oliver Twist' kimin romanıdır?|Charles Dickens|Mark Twain|Victor Hugo|Thomas Hardy\n\
'Tom Sawyer'ın Maceraları' kimin eseridir?|Mark Twain|Charles Dickens|Jack London|Ernest Hemingway\n\
'Yaşlı Adam ve Deniz' kimin eseridir?|Ernest Hemingway|John Steinbeck|Herman Melville|Jack London\n\
'Moby Dick' kimin romanıdır?|Herman Melville|Ernest Hemingway|Jack London|Mark Twain\n\
'Fareler ve İnsanlar' kimin romanıdır?|John Steinbeck|George Orwell|William Faulkner|Ernest Hemingway\n\
'Gazap Üzümleri' kimin romanıdır?|John Steinbeck|Ernest Hemingway|Jack London|Mark Twain\n\
'Hayvan Çiftliği' kimin romanıdır?|George Orwell|Aldous Huxley|H. G. Wells|Ray Bradbury\n\
'Cesur Yeni Dünya' kimin romanıdır?|Aldous Huxley|George Orwell|Ray Bradbury|H. G. Wells\n\
'Simyacı' kimin romanıdır?|Paulo Coelho|Gabriel García Márquez|Jose Saramago|Umberto Eco\n\
'Körlük' romanının yazarı kimdir?|Jose Saramago|Gabriel García Márquez|Umberto Eco|Paulo Coelho\n\
'Gülün Adı' kimin romanıdır?|Umberto Eco|Dante|Italo Calvino|Jose Saramago\n\
'Gurur ve Önyargı' kimin romanıdır?|Jane Austen|Emily Brontë|Virginia Woolf|Charlotte Brontë\n\
'Uğultulu Tepeler' kimin romanıdır?|Emily Brontë|Jane Austen|Charlotte Brontë|Mary Shelley\n\
'Frankenstein' kimin romanıdır?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Emily Brontë\n\
'Drakula' kimin romanıdır?|Bram Stoker|Mary Shelley|Edgar Allan Poe|H. G. Wells\n\
Agatha Christie'nin İstanbul'dan kalkan trende geçen romanı hangisidir?|Doğu Ekspresinde Cinayet|Nil'de Ölüm|On Küçük Zenci|Mavi Trenin Esrarı\n\
'Yüzüklerin Efendisi' kimin eseridir?|J. R. R. Tolkien|C. S. Lewis|J. K. Rowling|George R. R. Martin\n\
'Gün Olur Asra Bedel' kimin romanıdır?|Cengiz Aytmatov|Cengiz Dağcı|Muhtar Avezov|Bahtiyar Vahapzade\n\
'Selvi Boylum Al Yazmalım' kimin eseridir?|Cengiz Aytmatov|Yaşar Kemal|Necati Cumalı|Orhan Kemal\n\
İlyada ve Odysseia destanlarının yazarı sayılan kimdir?|Homeros|Hesiodos|Herodot|Sofokles\n\
'Şehname' kimin eseridir?|Firdevsi|Ömer Hayyam|Sadi|Hafız\n\
'Son Akşam Yemeği' duvar resmi kimindir?|Leonardo da Vinci|Michelangelo|Raffaello|Caravaggio\n\
'Davut' heykeliyle ünlü sanatçı kimdir?|Michelangelo|Rodin|Leonardo da Vinci|Bernini\n\
'Düşünen Adam' heykeli kimindir?|Auguste Rodin|Michelangelo|Bernini|Brancusi\n\
'Yıldızlı Gece' kimin tablosudur?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin\n\
'Öpücük' adlı altın yaldızlı tablo kimindir?|Gustav Klimt|Edvard Munch|Henri Matisse|Edgar Degas\n\
'Gece Devriyesi' kimin tablosudur?|Rembrandt|Vermeer|Rubens|Frans Hals\n\
'Kaplumbağa Terbiyecisi' kimin tablosudur?|Osman Hamdi Bey|Şeker Ahmed Paşa|İbrahim Çallı|Hoca Ali Rıza\n\
Balerin tablolarıyla ünlü Fransız ressam kimdir?|Edgar Degas|Claude Monet|Paul Gauguin|Henri Matisse\n\
Mimar Sinan'ın 'ustalık eserim' dediği cami hangisidir?|Selimiye|Süleymaniye|Şehzade|Mihrimah Sultan\n\
Mimar Sinan'ın 'kalfalık eserim' dediği cami hangisidir?|Süleymaniye|Selimiye|Şehzade|Rüstem Paşa\n\
Mimar Sinan'ın 'çıraklık eserim' dediği cami hangisidir?|Şehzade|Süleymaniye|Selimiye|Sultanahmet\n\
'Dokuzuncu Senfoni'nin bestecisi, ileri yaşta işitmesini kaybeden kimdir?|Beethoven|Mozart|Bach|Chopin\n\
'Türk Marşı' kimin bestesidir?|Mozart|Schubert|Haydn|Vivaldi\n\
'Dört Mevsim' kimin bestesidir?|Vivaldi|Bach|Mozart|Verdi\n\
'Mavi Tuna' valsinin bestecisi kimdir?|Johann Strauss|Franz Liszt|Franz Schubert|Johannes Brahms\n\
'Aida' ve 'La Traviata' operalarının bestecisi kimdir?|Giuseppe Verdi|Giacomo Puccini|Georges Bizet|Richard Wagner\n\
Polonyalı ünlü piyanist besteci kimdir?|Frédéric Chopin|Franz Liszt|Robert Schumann|Claude Debussy\n\
'Yunus Emre Oratoryosu'nun bestecisi kimdir?|Ahmed Adnan Saygun|Ulvi Cemal Erkin|Cemal Reşit Rey|Fazıl Say\n\
'Köçekçe' adlı orkestra eserinin bestecisi kimdir?|Ulvi Cemal Erkin|Ahmed Adnan Saygun|Necil Kâzım Akses|Hasan Ferit Alnar\n\
'Onuncu Yıl Marşı'nın bestecisi kimdir?|Cemal Reşit Rey|Ulvi Cemal Erkin|Osman Zeki Üngör|Ahmed Adnan Saygun\n\
'Neva Kâr' eseriyle ünlü klasik Türk müziği bestecisi kimdir?|Itri|Dede Efendi|Tanburi Cemil Bey|Hacı Arif Bey\n\
Bar halk oyunu en çok hangi ilimizle anılır?|Erzurum|Trabzon|Aydın|Edirne\n\
Horon hangi bölgemizin halk oyunudur?|Karadeniz|Ege|Akdeniz|İç Anadolu\n\
Sinemada yıllık Altın Palmiye hangi festivalde verilir?|Cannes|Venedik|Berlin|Antalya\n\
Altın Ayı ödülü hangi festivalde verilir?|Berlin|Cannes|Venedik|Toronto\n\
Altın Aslan ödülü hangi festivalde verilir?|Venedik|Berlin|Cannes|Locarno\n\
Altın Palmiye kazanan 'Kış Uykusu' filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Fatih Akın|Yılmaz Güney|Zeki Demirkubuz\n\
'Susuz Yaz' filminin yönetmeni kimdir?|Metin Erksan|Ömer Lütfi Akad|Ertem Eğilmez|Atıf Yılmaz\n\
'Titanik' filminin yönetmeni kimdir?|James Cameron|Steven Spielberg|George Lucas|Ridley Scott\n\
'Baba' filminin yönetmeni kimdir?|Francis Ford Coppola|Martin Scorsese|Sergio Leone|Brian De Palma\n\
'Psycho' ve 'Kuşlar' filmlerinin yönetmeni kimdir?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder",
  'Spor': "Voleybolda savunma uzmanı, farklı renk forma giyen oyuncu kimdir?|Libero|Pasör|Smaçör|Kaptan\n\
İlk futbol Dünya Kupası hangi yıl yapıldı?|1930|1926|1934|1950\n\
2010 Dünya Kupası hangi ülkede yapıldı?|Güney Afrika|Almanya|Brezilya|Mısır\n\
2014 Dünya Kupası'nı hangi ülke kazandı?|Almanya|Arjantin|Brezilya|İspanya\n\
2010 Dünya Kupası'nı hangi ülke kazandı?|İspanya|Hollanda|Almanya|Uruguay\n\
2006 Dünya Kupası'nı hangi ülke kazandı?|İtalya|Fransa|Almanya|Portekiz\n\
Euro 2004'ün sürpriz şampiyonu hangisidir?|Yunanistan|Danimarka|Portekiz|Çekya\n\
Euro 2016'yı hangi ülke kazandı?|Portekiz|Fransa|Almanya|Galler\n\
Euro 2020'yi hangi ülke kazandı?|İtalya|İngiltere|İspanya|Danimarka\n\
Euro 2024'ü hangi ülke kazandı?|İspanya|İngiltere|Almanya|Fransa\n\
UEFA Kupası'nı kazanan ilk Türk takımı hangisidir?|Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor\n\
Galatasaray 2000 UEFA Kupası finalinde kimi yendi?|Arsenal|Real Madrid|Leeds United|Borussia Dortmund\n\
Galatasaray hangi yıl kuruldu?|1905|1903|1907|1923\n\
Fenerbahçe hangi yıl kuruldu?|1907|1905|1903|1910\n\
Trabzonspor hangi yıl kuruldu?|1967|1907|1923|1959\n\
'Taçsız Kral' lakaplı Türk futbolcu kimdir?|Metin Oktay|Lefter Küçükandonyadis|Hakan Şükür|Can Bartu\n\
'Ordinaryüs' lakaplı Türk futbolcu kimdir?|Lefter Küçükandonyadis|Metin Oktay|Turgay Şeren|Baba Hakkı\n\
Juventus hangi şehrin takımıdır?|Torino|Milano|Roma|Napoli\n\
Ajax hangi şehrin takımıdır?|Amsterdam|Rotterdam|Eindhoven|Brüksel\n\
Benfica hangi şehrin takımıdır?|Lizbon|Porto|Madrid|Braga\n\
Celtic ve Rangers hangi şehrin takımlarıdır?|Glasgow|Edinburgh|Dublin|Cardiff\n\
Barcelona'nın stadı hangisidir?|Camp Nou|Santiago Bernabeu|San Siro|Anfield\n\
Liverpool'un stadı hangisidir?|Anfield|Old Trafford|Wembley|Stamford Bridge\n\
Manchester United'ın stadı hangisidir?|Old Trafford|Anfield|Emirates|Wembley\n\
Modern olimpiyatların kurucusu kimdir?|Pierre de Coubertin|Jules Rimet|Juan Antonio Samaranch|Avery Brundage\n\
Olimpiyat altını kazanan ilk Türk sporcu kimdir?|Yaşar Erkan|Yaşar Doğu|Naim Süleymanoğlu|Celal Atik\n\
Filenin Sultanları hangi yıl Avrupa şampiyonu oldu?|2023|2019|2021|2015\n\
Formula 1 İstanbul Park ilk kez hangi yıl yarışa ev sahipliği yaptı?|2005|2001|2010|1999\n\
Bisiklette İtalya Turu liderinin forması hangi renktir?|Pembe|Sarı|Yeşil|Kırmızı\n\
Dekatlonda kaç dal vardır?|10|7|5|12\n\
Heptatlonda kaç dal vardır?|7|10|5|8\n\
NBA şampiyonluğu yaşayan ilk Türk basketbolcu kimdir?|Mehmet Okur|Hidayet Türkoğlu|Mirsad Türkcan|Ersan İlyasova"
});
