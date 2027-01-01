// Çaylar Benden ek soru bankası · Designed ByNoKTa. Her satır: soru|doğru|yanlış|yanlış|yanlış
const KOLAY = {
  Tarih: `İstanbul'u fetheden padişah kimdir?|Fatih Sultan Mehmet|Yavuz Sultan Selim|II. Murad|I. Ahmed
Cumhuriyetin ilan edildiği tarih hangisidir?|29 Ekim 1923|23 Nisan 1920|30 Ağustos 1922|19 Mayıs 1919
19 Mayıs hangi bayramdır?|Gençlik ve Spor Bayramı|Zafer Bayramı|Çocuk Bayramı|Cumhuriyet Bayramı
Türkiye'nin ilk cumhurbaşkanı kimdir?|Mustafa Kemal Atatürk|İsmet İnönü|Celâl Bayar|Fevzi Çakmak
Ankara hangi yıl başkent oldu?|1923|1920|1930|1938
Truva Savaşı denince akla gelen tahta hayvan hangisidir?|At|Boğa|Kartal|Aslan
Mısır hükümdarlarına ne ad verilirdi?|Firavun|Çar|Kayzer|Şah
Rus hükümdarlarına ne ad verilirdi?|Çar|Firavun|Hakan|Doge
Osmanlı'da mimarbaşı olarak ün salan usta kimdir?|Mimar Sinan|Itri|Kâtip Çelebi|Dede Efendi
Gladyatörler hangi uygarlıkla anılır?|Roma|Sümer|Hitit|Çin
Samuray hangi ülkenin savaşçısıdır?|Japonya|Kore|Moğolistan|Tayland
Osmanlı'da paraya verilen adlardan biri hangisidir?|Akçe|Drahmi|Peso|Ruble`,
  Türkiye: `Türkiye'nin iki kıtaya yayılan en kalabalık şehri hangisidir?|İstanbul|Çanakkale|İzmir|Bursa
Türkiye'nin kuzeyindeki deniz hangisidir?|Karadeniz|Ege|Akdeniz|Kızıldeniz
Türkiye'nin güneyindeki deniz hangisidir?|Akdeniz|Karadeniz|Marmara|Hazar
Tamamı Türkiye sınırları içinde kalan deniz hangisidir?|Marmara|Ege|Karadeniz|Akdeniz
Hangisi Türkiye'nin bir coğrafi bölgesidir?|İç Anadolu|Trakya Adaları|Batı Toros|Orta Ege
Adana'nın ünlü kebabı nasıl bilinir?|Acılı|Tatlı|Ekşi|Soğuk
Kapadokya'yı gökyüzünden gezdiren araç hangisidir?|Sıcak hava balonu|Teleferik|Yelkenli|Zeplin
Kızkalesi hangi ildedir?|Mersin|Antalya|Sinop|Muğla
Anzer balı hangi ilden gelir?|Rize|Aydın|Konya|Kırklareli
Kestane şekeriyle ünlü il hangisidir?|Bursa|Van|Sinop|Kilis
Künefesiyle ünlü il hangisidir?|Hatay|Edirne|Samsun|Kütahya
Pişmaniyesiyle ünlü il hangisidir?|Kocaeli|Mardin|Trabzon|Isparta
Tava ciğeriyle ünlü il hangisidir?|Edirne|Antalya|Rize|Yozgat
Çiğ köftesiyle ünlü il hangisidir?|Şanlıurfa|Çanakkale|Zonguldak|Bolu
Van kahvaltısının ünlü peyniri hangisidir?|Otlu peynir|Dil peyniri|Hellim|Ezine peyniri
Sucuk ve pastırmasıyla ünlü il hangisidir?|Kayseri|Rize|Muğla|Artvin
Kaymağı ve lokumuyla ünlü il hangisidir?|Afyonkarahisar|Hakkâri|Tekirdağ|Giresun
Köftesiyle ünlü İnegöl hangi ilin ilçesidir?|Bursa|Balıkesir|Sakarya|Bilecik
Köftesiyle ünlü Akçaabat hangi ilin ilçesidir?|Trabzon|Ordu|Giresun|Samsun
Peyniriyle ünlü Ezine hangi ilin ilçesidir?|Çanakkale|Edirne|Bursa|Manisa
Kavunuyla ünlü Kırkağaç hangi ilin ilçesidir?|Manisa|Aydın|Uşak|Denizli
Karpuzuyla ünlü il hangisidir?|Diyarbakır|Rize|Kastamonu|Artvin
Bahçesinde çay yetişen iklimiyle ünlü Karadeniz ili hangisidir?|Rize|Sinop|Kastamonu|Bartın
Marmaris hangi ilin ilçesidir?|Muğla|Antalya|Aydın|İzmir
Çeşme hangi ilin ilçesidir?|İzmir|Muğla|Aydın|Balıkesir
Ürgüp hangi ilin ilçesidir?|Nevşehir|Aksaray|Kayseri|Niğde
Amasra hangi ilin ilçesidir?|Bartın|Zonguldak|Kastamonu|Sinop
Assos hangi ildedir?|Çanakkale|Balıkesir|İzmir|Muğla
Tarsus hangi ilin ilçesidir?|Mersin|Adana|Hatay|Osmaniye
Doğubayazıt hangi ilin ilçesidir?|Ağrı|Iğdır|Van|Kars
İskenderun hangi ilin ilçesidir?|Hatay|Mersin|Adana|Osmaniye
Gelibolu hangi ilin ilçesidir?|Çanakkale|Tekirdağ|Edirne|Balıkesir
Abant Gölü hangi ildedir?|Bolu|Düzce|Ankara|Sakarya`,
  Bilim: `Pusulanın iğnesi hangi yönü gösterir?|Kuzeyi|Doğuyu|Batıyı|Yukarıyı
Sıcaklık hangi aletle ölçülür?|Termometre|Barometre|Pusula|Terazi
Dünya kendi çevresinde bir turunu ne kadar sürede tamamlar?|Yaklaşık 24 saat|Yaklaşık 12 saat|Yaklaşık 7 gün|Yaklaşık 30 gün
Geceleri gökyüzünde kayan parlak ize halk arasında ne denir?|Yıldız kayması|Ay tutulması|Kuyruklu ay|Gök kuşağı
Suyun katı hâline ne denir?|Buz|Buhar|Sis|Çiy
Suyun gaz hâline ne denir?|Su buharı|Kırağı|Dolu|Buz
Vücutta soluk alıp vermeyi sağlayan organ hangisidir?|Akciğer|Karaciğer|Mide|Dalak
Görmemizi sağlayan organ hangisidir?|Göz|Kulak|Burun|Deri
Vücudun yönetim merkezi olan organ hangisidir?|Beyin|Mide|Kalp|Böbrek
Kan rengini veren mineral hangisidir?|Demir|Kalsiyum|İyot|Çinko
Kemikler için en önemli mineral hangisidir?|Kalsiyum|Kurşun|Helyum|Cıva
Uçan balonlara genellikle hangi gaz doldurulur?|Helyum|Azot|Oksijen|Klor
Ay'ın Dünya ile Güneş arasına girmesiyle ne olur?|Güneş tutulması|Ay tutulması|Gel git durur|Mevsim değişir
Mikropları görmek için hangi alet kullanılır?|Mikroskop|Teleskop|Periskop|Dürbün
Uzak yıldızları görmek için hangi alet kullanılır?|Teleskop|Mikroskop|Stetoskop|Termometre
Doktorun kalbi dinlediği alet hangisidir?|Stetoskop|Periskop|Barometre|Otoskop`,
  Dünya: `İspanya'nın ünlü domates fırlatma festivali hangisidir?|La Tomatina|Oktoberfest|Karnaval|Holi
Eskimoların kardan yaptığı eve ne denir?|İglo|Çadır|Yurt|Bungalov
Pizzanın anavatanı hangi ülkedir?|İtalya|Fransa|Yunanistan|İspanya
Çin Seddi hangi ülkededir?|Çin|Japonya|Moğolistan|Hindistan
Almanya'nın para birimi nedir?|Avro|Mark|Frank|Sterlin
Amerika Birleşik Devletleri'nin para birimi nedir?|Dolar|Avro|Sterlin|Peso
Lalesi ve yel değirmenleriyle ünlü ülke hangisidir?|Hollanda|Norveç|Portekiz|Macaristan
Boğa güreşiyle anılan ülke hangisidir?|İspanya|İsveç|Polonya|İrlanda
Samba ve karnavalıyla ünlü ülke hangisidir?|Brezilya|Kanada|Fas|Çin
Kutup ayıları doğada hangi bölgede yaşar?|Kuzey Kutbu|Güney Kutbu|Sahra|Amazon
Mısır'daki ünlü heykel hangisidir?|Sfenks|Davut|Özgürlük Heykeli|Kurtarıcı İsa
Kurtarıcı İsa heykeli hangi şehirdedir?|Rio de Janeiro|Lizbon|Madrid|Havana
Kanguru gibi keseli hayvanlarıyla bilinen kıta hangisidir?|Avustralya|Avrupa|Afrika|Antarktika`,
  'Sanat ve edebiyat': `Keloğlan hangi türün kahramanıdır?|Masal|Roman|Opera|Gazete yazısı
"Ferhat ile ..." hikâyesini tamamlayan ad hangisidir?|Şirin|Leyla|Aslı|Züleyha
"Leyla ile ..." hikâyesini tamamlayan ad hangisidir?|Mecnun|Ferhat|Kerem|Tahir
"Kerem ile ..." hikâyesini tamamlayan ad hangisidir?|Aslı|Şirin|Leyla|Zühre
Eşeğe ters binen halk bilgesi kimdir?|Nasreddin Hoca|Evliya Çelebi|Köroğlu|Dede Korkut
"Hababam Sınıfı" kimin eseridir?|Rıfat Ilgaz|Aziz Nesin|Kemal Tahir|Orhan Kemal
Bağlama hangi tür çalgıdır?|Telli|Üflemeli|Vurmalı|Tuşlu
Piyanonun tuşları hangi iki renktir?|Siyah ve beyaz|Mavi ve beyaz|Kırmızı ve siyah|Sarı ve yeşil
Kemençe en çok hangi bölgeyle anılır?|Karadeniz|Ege|Akdeniz|Marmara
Zeybek oyunu en çok hangi bölgeyle anılır?|Ege|Karadeniz|Doğu Anadolu|Marmara
Erzurum yöresinin ünlü halk oyunu hangisidir?|Bar|Zeybek|Hora|Kolbastı
Trakya yöresiyle anılan halk oyunu hangisidir?|Hora|Bar|Zeybek|Horon`,
  Spor: `Futbolda topa eliyle dokunabilen oyuncu kimdir?|Kaleci|Forvet|Stoper|Bek
Aynı oyuncunun bir futbol maçında üç gol atmasına ne denir?|Hat-trick|Ofsayt|Korner|Derbi
Futbolda sarı kartı ikinci kez gören oyuncu ne olur?|Oyundan atılır|Kaptan olur|Penaltı atar|Kaleye geçer
Basketbol potasının çemberi yerden kaç metre yüksektedir?|3,05|2,43|2,75|3,50
Türkiye'nin ata sporu sayılan spor hangisidir?|Güreş|Beyzbol|Kriket|Ragbi
Yağlı güreşçinin giydiği deri giysiye ne denir?|Kispet|Kimono|Forma|Şalvar
Atla oynanan geleneksel Türk sporu hangisidir?|Cirit|Golf|Curling|Ragbi
Judo hangi ülkede doğmuştur?|Japonya|Çin|Brezilya|Fransa
Tekvando hangi ülkede doğmuştur?|Kore|Japonya|Tayland|Çin
Bilardoda topa vurulan sopaya ne denir?|Istaka|Raket|Golf sopası|Cirit
Satrançta oyunu bitiren hamle hangisidir?|Mat|Rok|Terfi|Gambit`,
  Doğa: `Koyunun yavrusuna ne denir?|Kuzu|Oğlak|Buzağı|Sıpa
Tavuğun yavrusuna ne denir?|Civciv|Kuzu|Palaz|Tay
Kazın yavrusuna ne denir?|Palaz|Civciv|Kuzu|Sıpa
Deveye verilen mecazi ad hangisidir?|Çöl gemisi|Orman kralı|Deniz aslanı|Dağ keçisi
Ormanlar kralı diye anılan hayvan hangisidir?|Aslan|Kaplan|Ayı|Kurt
İpek hangi canlıdan elde edilir?|İpek böceği|Arı|Örümcek|Karınca
Balı hangi canlı yapar?|Arı|Kelebek|Karınca|Uğur böceği
Sırtında dikenleri olan hayvan hangisidir?|Kirpi|Tavşan|Sincap|Köstebek
Evini sırtında taşıyan hayvan hangisidir?|Salyangoz|Solucan|Kirpi|Kertenkele
Sonbaharda yaprağını dökmeyen ağaç hangisidir?|Çam|Kavak|Çınar|Kayın
Ayçiçeği hangi yöne dönmesiyle bilinir?|Güneşe|Aya|Rüzgâra|Kuzeye
Patates bitkinin hangi kısmıdır?|Toprak altı gövdesi|Çiçeği|Yaprağı|Tohumu
Hamsi en çok hangi denizle anılır?|Karadeniz|Ege|Akdeniz|Kızıldeniz`,
  Genel: `Bir düzinenin yarısı kaçtır?|6|5|8|10
Bir haftada kaç gün vardır?|7|5|6|8
Bir ton kaç kilogramdır?|1000|100|500|10000
Roma rakamıyla 10 hangisidir?|X|V|I|M
Roma rakamıyla 1000 hangisidir?|M|D|C|L
Karenin kaç kenarı vardır?|4|3|5|6
9 x 8 kaç eder?|72|63|81|64
100'ün dörtte biri kaçtır?|25|20|40|50
Ayrana ne katılır?|Tuz|Şeker|Limon|Sirke
Türk kahvesi hangi kapta pişirilir?|Cezve|Semaver|Güğüm|Tava
İçinde çay demlenen, kömürle de ısınan kap hangisidir?|Semaver|Cezve|Sahan|İbrik
Çayda "tavşan kanı" ne demektir?|İyi demlenmiş|Soğumuş|Şekersiz|Sütlü
Lokumun ana malzemeleri hangileridir?|Şeker ve nişasta|Un ve yağ|Süt ve yumurta|Bal ve ceviz
Trafikte sekizgen kırmızı levha ne anlama gelir?|Dur|Yol ver|Park yeri|Hastane
Mors alfabesinde tehlike çağrısı hangisidir?|SOS|ABC|USA|OK
Mevlana'nın öğretisiyle anılan dönen dervişlerin törenine ne denir?|Sema|Horon|Halay|Bar
Ramazan ayında gün batımında yenen yemeğe ne denir?|İftar|Sahur|Kuşluk|Mevlit
Nazar boncuğunun ana rengi hangisidir?|Mavi|Kırmızı|Yeşil|Sarı`,
  Atasözü: `"Gün doğmadan ... doğar."|neler|güneş|kimse|yıldız
"Bir elin nesi var, iki elin ... var."|sesi|gücü|parmağı|hakkı
"Acele işe ... karışır."|şeytan|komşu|insan|rüzgâr
"Söz gümüşse ... altındır."|sükût|para|dost|iş
"Ak akçe ... gün içindir."|kara|uzun|güzel|sıcak
"Balık ... kokar."|baştan|kuyruktan|denizden|sudan
"Davulun sesi uzaktan ... gelir."|hoş|kötü|geç|ince
"Kaz gelecek yerden ... esirgenmez."|tavuk|ekmek|buğday|para
"Su uyur, ... uyumaz."|düşman|balık|çocuk|dost
"İt ürür, ... yürür."|kervan|at|çoban|sürü
"Bugünün işini yarına ..."|bırakma|taşı|sor|anlat
"Baba oğula bağ bağışlamış, oğul babaya bir ... vermemiş."|salkım üzüm|tas su|dilim ekmek|avuç toprak
"Güneş ... sıvanmaz."|balçıkla|boyayla|kireçle|suyla
"Tencere yuvarlanmış, ... bulmuş."|kapağını|ocağını|kulpunu|aşını
"Keskin sirke ... zarar."|küpüne|salataya|ağzına|komşuya
"Az veren candan, çok veren ..."|maldan|dosttan|yardan|baştan
"Her horoz kendi ... öter."|çöplüğünde|kümesinde|köyünde|damında
"Nerede birlik, orada ..."|dirlik|kalabalık|bolluk|gürültü
"Bin bilsen de bir ... danış."|bilene|dostuna|büyüğe|komşuna
"Besle kargayı, oysun ..."|gözünü|elini|cebini|evini`,
};
const ZOR = {
  Tarih: `Türkiye Selçuklu Devleti'nin başkenti olarak bilinen şehir hangisidir?|Konya|Sivas|Erzurum|Bursa
Miryokefalon Savaşı hangi yıl yapıldı?|1176|1071|1243|1299
Kösedağ Savaşı hangi yıl yapıldı?|1243|1176|1071|1402
Osmanlı Devleti'nin kuruluş yılı olarak kabul edilen tarih hangisidir?|1299|1243|1326|1402
Ankara Savaşı hangi yıl yapıldı?|1402|1389|1453|1444
Çaldıran Savaşı hangi padişah döneminde yapıldı?|Yavuz Sultan Selim|Fatih Sultan Mehmet|II. Bayezid|III. Murad
Mohaç Savaşı hangi yıl yapıldı?|1526|1453|1571|1683
Barbaros Hayreddin Paşa'nın büyük deniz zaferi hangisidir?|Preveze|İnebahtı|Çeşme|Navarin
İkinci Viyana Kuşatması hangi yıl yapıldı?|1683|1529|1571|1718
Karlofça Antlaşması hangi yıl imzalandı?|1699|1606|1718|1774
Tanzimat Fermanı hangi yıl ilan edildi?|1839|1808|1856|1876
İlk Osmanlı anayasası hangisidir?|Kanun-ı Esasi|Sened-i İttifak|Islahat Fermanı|Mecelle
Yeniçeri Ocağı'nı kaldıran padişah kimdir?|II. Mahmud|III. Selim|Abdülmecid|I. Abdülhamid
Lozan Antlaşması hangi yıl imzalandı?|1923|1920|1918|1936
Mondros Mütarekesi hangi yıl imzalandı?|1918|1914|1920|1923
Erzurum Kongresi hangi yıl toplandı?|1919|1920|1921|1923
Sakarya Meydan Muharebesi hangi yıl yapıldı?|1921|1919|1922|1920
Montrö Boğazlar Sözleşmesi hangi yıl imzalandı?|1936|1923|1930|1939
Hatay hangi yıl Türkiye'ye katıldı?|1939|1923|1936|1945
Türkiye'de kadınlara milletvekili seçme ve seçilme hakkı hangi yıl verildi?|1934|1923|1930|1946
Kadeş Antlaşması hangi iki devlet arasında yapıldı?|Hititler ve Mısırlılar|Sümerler ve Lidyalılar|Persler ve Yunanlar|Asurlular ve Urartular
Urartuların başkenti neresiydi?|Tuşpa|Hattuşaş|Sardes|Gordion
Lidya'nın başkenti neresiydi?|Sardes|Gordion|Tuşpa|Ninova
Frigya'nın başkenti neresiydi?|Gordion|Sardes|Hattuşaş|Milet
Her dokunduğunun altına dönüştüğü anlatılan kral kimdir?|Midas|Krezüs|Priamos|Minos
Bağdat'ta Beytülhikme hangi devletin döneminde gelişti?|Abbasiler|Emeviler|Memlükler|Osmanlılar
Magna Carta hangi ülkede ilan edildi?|İngiltere|Fransa|İspanya|Almanya
Fatih Sultan Mehmet'in babası kimdir?|II. Murad|Çelebi Mehmed|II. Bayezid|Orhan Gazi`,
  Türkiye: `Tuz Gölü hangi coğrafi bölgededir?|İç Anadolu|Ege|Akdeniz|Doğu Anadolu
Türkiye'nin en doğusundaki il hangisidir?|Iğdır|Van|Hakkâri|Ağrı
Türkiye'nin en kuzeyindeki il hangisidir?|Sinop|Samsun|Kastamonu|Artvin
Türkiye'nin en güneyindeki il hangisidir?|Hatay|Mersin|Antalya|Kilis
Aspendos Antik Tiyatrosu hangi ildedir?|Antalya|Muğla|Aydın|Burdur
Zeugma Mozaik Müzesi hangi ildedir?|Gaziantep|Hatay|Şanlıurfa|Adıyaman
Çatalhöyük hangi ildedir?|Konya|Aksaray|Karaman|Niğde
Hattuşaş hangi ildedir?|Çorum|Yozgat|Sivas|Amasya
Aizanoi Antik Kenti hangi ildedir?|Kütahya|Uşak|Afyonkarahisar|Denizli
Afrodisias Antik Kenti hangi ildedir?|Aydın|İzmir|Denizli|Muğla
Divriği Ulu Camii ve Darüşşifası hangi ildedir?|Sivas|Tokat|Erzincan|Malatya
Ihlara Vadisi hangi ildedir?|Aksaray|Nevşehir|Niğde|Konya
Kral kaya mezarlarıyla ünlü Yeşilırmak kıyısındaki il hangisidir?|Amasya|Tokat|Ordu|Çorum
Salda Gölü hangi ildedir?|Burdur|Isparta|Denizli|Afyonkarahisar
Çıldır Gölü hangi iki ildedir?|Ardahan ve Kars|Van ve Bitlis|Ağrı ve Iğdır|Artvin ve Rize
Nemrut Krater Gölü hangi ildedir?|Bitlis|Adıyaman|Van|Muş
Tortum Şelalesi hangi ildedir?|Erzurum|Artvin|Erzincan|Kars
Düden Şelalesi hangi ildedir?|Antalya|Mersin|Muğla|Adana
Çoruh Nehri Türkiye'den çıktıktan sonra hangi ülkede denize dökülür?|Gürcistan|Ermenistan|Rusya|Azerbaycan
Aras Nehri hangi denize ulaşır?|Hazar Denizi|Karadeniz|Basra Körfezi|Akdeniz
Kızılırmak hangi denize dökülür?|Karadeniz|Akdeniz|Marmara|Ege
Seyhan Nehri hangi şehrin içinden geçer?|Adana|Antakya|Samsun|Manisa
Erzurum'un oltu taşı hangi işte kullanılır?|Tespih ve takı|Yol yapımı|Bina temeli|Cam üretimi
Çifte Minareli Medrese denince akla gelen doğu ili hangisidir?|Erzurum|Kars|Van|Elazığ
Bor madeni yataklarıyla bilinen Kırka hangi ildedir?|Eskişehir|Kütahya|Balıkesir|Bursa
Batman denince akla gelen yer altı kaynağı hangisidir?|Petrol|Taş kömürü|Bor|Mermer
Zonguldak denince akla gelen yer altı kaynağı hangisidir?|Taş kömürü|Petrol|Altın|Bor
Köyceğiz'deki kral mezarlarıyla ünlü antik kent hangisidir?|Kaunos|Perge|Milet|Sardes`,
  Bilim: `Elektrik geriliminin birimi nedir?|Volt|Amper|Watt|Joule
Enerjinin birimi nedir?|Joule|Newton|Pascal|Volt
Basıncın birimi nedir?|Pascal|Joule|Kelvin|Ohm
Hava basıncını ölçen alet hangisidir?|Barometre|Termometre|Higrometre|Anemometre
Rüzgâr hızını ölçen alet hangisidir?|Anemometre|Barometre|Sismograf|Altimetre
Depremleri kaydeden alet hangisidir?|Sismograf|Anemometre|Barometre|Osiloskop
Atom çekirdeğinde bulunan yüksüz parçacık hangisidir?|Nötron|Elektron|Proton|Foton
Periyodik tablonun ilk elementi hangisidir?|Hidrojen|Helyum|Oksijen|Karbon
Potasyumun kimyasal simgesi nedir?|K|P|Po|Pt
Sodyumun kimyasal simgesi nedir?|Na|S|So|N
Kurşunun kimyasal simgesi nedir?|Pb|Ku|Fe|Pt
Saf suyun pH değeri yaklaşık kaçtır?|7|0|5|14
İnsanda kaç çift kromozom bulunur?|23|21|46|48
İnsülin hangi organda üretilir?|Pankreas|Karaciğer|Böbrek|Dalak
Vücudun en küçük kemiği nerededir?|Kulakta|Burunda|Elde|Ayakta
Işık Güneş'ten Dünya'ya yaklaşık kaç dakikada gelir?|8|1|30|60
Güneş Sistemi'nin en sıcak gezegeni hangisidir?|Venüs|Merkür|Mars|Jüpiter
Mars'ın kaç uydusu vardır?|2|1|4|0
Evrim kuramıyla tanınan, "Türlerin Kökeni"nin yazarı kimdir?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl Linnaeus
Kuduz aşısını geliştiren bilim insanı kimdir?|Louis Pasteur|Alexander Fleming|Robert Koch|Edward Jenner
Kalıtım yasalarını bezelyelerle bulan kimdir?|Gregor Mendel|Charles Darwin|Isaac Newton|Galileo Galilei
"El-Kanun fi't-Tıb" adlı tıp kitabının yazarı kimdir?|İbn-i Sina|Farabi|Harezmi|Biruni
Cebirin kurucusu sayılan bilgin kimdir?|Harezmi|İbn-i Sina|Farabi|Ömer Hayyam
"Evreka!" diye haykırdığı anlatılan bilgin kimdir?|Arşimet|Pisagor|Öklid|Sokrates
Dinamiti bulan kişi kimdir?|Alfred Nobel|Thomas Edison|James Watt|Nikola Tesla`,
  Dünya: `Yeni Zelanda'nın başkenti neresidir?|Wellington|Auckland|Sidney|Christchurch
Afrika'nın yüzölçümü en büyük ülkesi hangisidir?|Cezayir|Mısır|Sudan|Nijerya
Avrupa'nın en uzun nehri hangisidir?|Volga|Tuna|Ren|Sen
Viyana, Budapeşte ve Belgrad'dan geçen nehir hangisidir?|Tuna|Volga|Ren|Elbe
Dünyanın en büyük sıcak çölü hangisidir?|Sahra|Gobi|Atakama|Kalahari
Dünyanın tuzlu en büyük gölü hangisidir?|Hazar Denizi|Van Gölü|Lut Gölü|Aral Gölü
Yeryüzünün en alçak kara noktası hangi gölün kıyısındadır?|Lut Gölü|Baykal Gölü|Viktorya Gölü|Tuz Gölü
Cebelitarık Boğazı hangi iki suyu bağlar?|Akdeniz ve Atlas Okyanusu|Karadeniz ve Ege|Kızıldeniz ve Akdeniz|Baltık ve Kuzey Denizi
Panama Kanalı hangi iki okyanusu bağlar?|Atlas ve Büyük Okyanus|Hint ve Atlas|Arktik ve Atlas|Hint ve Büyük Okyanus
Angkor Vat tapınağı hangi ülkededir?|Kamboçya|Tayland|Vietnam|Endonezya
Stonehenge hangi ülkededir?|İngiltere|İrlanda|Norveç|Fransa
Chichen Itza piramidi hangi ülkededir?|Meksika|Peru|Guatemala|Kolombiya
Elhamra Sarayı hangi şehirdedir?|Granada|Madrid|Lizbon|Sevilla
Küçük Deniz Kızı heykeli hangi şehirdedir?|Kopenhag|Stockholm|Oslo|Helsinki
Fiyortlarıyla ünlü ülke hangisidir?|Norveç|Portekiz|Polonya|Belçika
Gel gitlerle adaya dönüşen Mont Saint-Michel hangi ülkededir?|Fransa|İngiltere|İspanya|Hollanda
Brezilya'da konuşulan resmî dil hangisidir?|Portekizce|İspanyolca|İngilizce|Fransızca
Hindistan'ın para birimi nedir?|Rupi|Yen|Baht|Ringgit
Dünyanın en yüksek şelalesi hangisidir?|Angel|Niagara|Viktorya|Iguazu
Hangi ülke hem Avrupa'da hem Asya'dadır?|Kazakistan|Polonya|Hindistan|İran`,
  'Sanat ve edebiyat': `"Yaban" romanının yazarı kimdir?|Yakup Kadri Karaosmanoğlu|Reşat Nuri Güntekin|Kemal Tahir|Peyami Safa
"Huzur" romanının yazarı kimdir?|Ahmet Hamdi Tanpınar|Oğuz Atay|Orhan Pamuk|Yaşar Kemal
"Araba Sevdası" kimin eseridir?|Recaizade Mahmut Ekrem|Namık Kemal|Ahmet Mithat Efendi|Şinasi
"Vatan yahut Silistre" kimin eseridir?|Namık Kemal|Ziya Gökalp|Şinasi|Tevfik Fikret
"Şair Evlenmesi" kimin eseridir?|Şinasi|Namık Kemal|Ziya Paşa|Ahmet Haşim
"Keşanlı Ali Destanı" kimin eseridir?|Haldun Taner|Aziz Nesin|Turgut Özakman|Orhan Kemal
"Eylül" romanının yazarı kimdir?|Mehmet Rauf|Halit Ziya Uşaklıgil|Halide Edib Adıvar|Refik Halit Karay
"Bereketli Topraklar Üzerinde" kimin eseridir?|Orhan Kemal|Yaşar Kemal|Kemal Tahir|Fakir Baykurt
"Yılanların Öcü" kimin eseridir?|Fakir Baykurt|Yaşar Kemal|Orhan Kemal|Sabahattin Ali
"Memleketimden İnsan Manzaraları" kimin eseridir?|Nâzım Hikmet|Orhan Veli Kanık|Attilâ İlhan|Cemal Süreya
"Divanü Lugati't-Türk" kimin eseridir?|Kaşgarlı Mahmud|Yusuf Has Hacib|Ahmet Yesevi|Ali Şir Nevai
"Kutadgu Bilig" kimin eseridir?|Yusuf Has Hacib|Kaşgarlı Mahmud|Edip Ahmet Yükneki|Yunus Emre
"Mesnevi" kimin eseridir?|Mevlana|Yunus Emre|Hacı Bektaş Veli|Fuzuli
"Leylâ ile Mecnun" mesnevisiyle ünlü divan şairi kimdir?|Fuzuli|Bâkî|Nedim|Nef'î
"İlahi Komedya" kimin eseridir?|Dante|Homeros|Goethe|Petrarca
"Faust" kimin eseridir?|Goethe|Schiller|Kafka|Dante
"İlyada" destanı kime mal edilir?|Homeros|Vergilius|Sofokles|Platon
"Anna Karenina" kimin eseridir?|Tolstoy|Dostoyevski|Çehov|Gogol
"Yabancı" romanının yazarı kimdir?|Albert Camus|Jean-Paul Sartre|Victor Hugo|Émile Zola
"Yüzyıllık Yalnızlık" kimin eseridir?|Gabriel García Márquez|Pablo Neruda|Jorge Luis Borges|Paulo Coelho
"İnci Küpeli Kız" tablosu kimin eseridir?|Johannes Vermeer|Rembrandt|Vincent van Gogh|Claude Monet
"Belleğin Azmi" (eriyen saatler) kimin eseridir?|Salvador Dalí|Pablo Picasso|Joan Miró|René Magritte
Sistine Şapeli'nin tavanını kim boyadı?|Michelangelo|Raffaello|Leonardo da Vinci|Donatello
"Carmen" operasının bestecisi kimdir?|Georges Bizet|Giuseppe Verdi|Mozart|Rossini
"Saraydan Kız Kaçırma" operasının bestecisi kimdir?|Mozart|Beethoven|Verdi|Wagner`,
  Spor: `İlk modern Olimpiyat Oyunları nerede yapıldı?|Atina|Paris|Londra|Roma
İlk modern Olimpiyat Oyunları hangi yıl yapıldı?|1896|1900|1912|1924
İlk FIFA Dünya Kupası hangi ülkede yapıldı?|Uruguay|Brezilya|İtalya|İngiltere
En çok FIFA Dünya Kupası kazanan ülke hangisidir?|Brezilya|Almanya|İtalya|Arjantin
Buz hokeyinde bir takım sahada kaç kişidir?|6|5|7|11
Hentbolda bir takım sahada kaç kişidir?|7|5|6|9
Teniste 40-40 eşitliğine ne denir?|Deuce|Ace|Set|Break
Golfte hedeflenen vuruş sayısına ne denir?|Par|Birdie|Tee|Ace
Fransa Bisiklet Turu'nda genel lider hangi renk mayo giyer?|Sarı|Yeşil|Kırmızı|Beyaz
Amerikan bilardosunda en son sokulan top hangisidir?|8 numara|1 numara|15 numara|9 numara
Roland Garros tenis turnuvası hangi zeminde oynanır?|Toprak|Çim|Buz|Halı
Tavlada 5-5 atılınca ne denir?|Dübeş|Dörtcihar|Düşeş|Dubara
Tavlada 2-2 atılınca ne denir?|Dubara|Hep yek|Dübeş|Düşeş`,
  Doğa: `Dünyanın en küçük kuşu hangisidir?|Arı kuşu|Serçe|Saka|Kanarya
Kaplumbağası Caretta caretta ile ünlü kumsal hangisidir?|İztuzu|Kilyos|Ilıca|Lara
Yumurtlayan memeli hangisidir?|Ornitorenk|Yarasa|Yunus|Kirpi
Deve kuşundan sonra en büyük kuşlardan, Avustralya'da yaşayan hangisidir?|Emu|Kivi|Penguen|Pelikan
Denizatında yavruları kim taşır?|Erkek|Dişi|İkisi de taşımaz|Sürü
Ahtapotun kaç kalbi vardır?|3|1|2|8
Halk arasında "yeşil altın" diye anılan Karadeniz ürünü hangisidir?|Çay|Mısır|Lahana|Kivi
Dünyanın en hızlı dalış yapan kuşu hangisidir?|Gök doğan|Kartal|Şahin|Albatros
Anadolu'da yaşayan, nesli tehlikedeki kel başlı kuş hangisidir?|Kelaynak|Leylek|Turna|Toy
Kelaynaklarıyla ünlü ilçe hangisidir?|Birecik|Midyat|Kâhta|Silvan
Manyas Kuş Cenneti hangi ildedir?|Balıkesir|Bursa|Manisa|Kırklareli
Bir ağacın yaşı neyinden anlaşılır?|Halkalarından|Yaprağından|Kökünden|Çiçeğinden
Safran hangi bitkiden elde edilir?|Çiğdem türünden|Gülden|Papatyadan|Laleden`,
  Genel: `Türk alfabesinde olmayan harf hangisidir?|Q|Ğ|Ö|Ş
Bir dik açı kaç derecedir?|90|45|180|60
2'nin 10. kuvveti kaçtır?|1024|512|1000|2048
En büyük iki basamaklı asal sayı hangisidir?|97|99|91|89
Roma rakamıyla 500 hangisidir?|D|M|C|L
1'den 10'a kadar sayıların toplamı kaçtır?|55|45|50|60
Bir deniz mili yaklaşık kaç metredir?|1852|1609|1000|2000
Bir hektar kaç metrekaredir?|10.000|1.000|100|100.000
Bir dönüm kaç metrekaredir?|1.000|100|10.000|500
Beşgenin iç açıları toplamı kaç derecedir?|540|360|720|450
Sekiz kenarlı şekle ne denir?|Sekizgen|Beşgen|Altıgen|Ongen
Olimpiyat halkalarında bulunmayan renk hangisidir?|Mor|Sarı|Yeşil|Siyah
"Etimoloji" neyi inceler?|Sözcüklerin kökenini|Böcekleri|Yıldızları|Kayaları
Filateli meraklısı ne toplar?|Pul|Para|Kelebek|Kitap
Papirüs ne için kullanılırdı?|Yazı yazmak|Yemek pişirmek|Ev boyamak|Su taşımak`,
};
const ac = o => Object.entries(o).flatMap(([k, m]) => m.split('\n').map(s => [k, ...s.split('|')]));
export const EK = ac(KOLAY), EKZOR = ac(ZOR);
