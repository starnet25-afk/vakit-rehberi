// Canlı VS'nin sayı soruları: [soru, doğru sayı, birim]. Bilen alır; ikisi de bilemezse en yakın tahmin kazanır · Designed ByNoKTa
// Yalnız sonu eklenir; sayılar kesin ve değişmez olanlardan seçildi.
export const SAYI = `Türkiye'nin kaç ili vardır?|81|il
Erzurum'un kaç ilçesi vardır?|20|ilçe
İstanbul'un kaç ilçesi vardır?|39|ilçe
Ankara'nın kaç ilçesi vardır?|25|ilçe
İzmir'in kaç ilçesi vardır?|30|ilçe
Konya'nın kaç ilçesi vardır?|31|ilçe
Türkiye'de toplam kaç büyükşehir belediyesi vardır?|30|şehir
İstanbul hangi yıl fethedildi?|1453|yılı
Malazgirt Savaşı hangi yıl yapıldı?|1071|yılı
Atatürk hangi yıl doğdu?|1881|yılı
Cumhuriyet hangi yıl ilan edildi?|1923|yılı
Çanakkale Deniz Zaferi hangi yıl kazanıldı?|1915|yılı
Fransız İhtilali hangi yıl başladı?|1789|yılı
Amerika'ya Kolomb hangi yıl ulaştı?|1492|yılı
Titanik hangi yıl battı?|1912|yılı
İnsan hangi yıl Ay'a ilk kez ayak bastı?|1969|yılı
Berlin Duvarı hangi yıl yıkıldı?|1989|yılı
Mohaç Meydan Savaşı hangi yıl yapıldı?|1526|yılı
Kanuni Sultan Süleyman hangi yıl tahta çıktı?|1520|yılı
Yeniçeri Ocağı hangi yıl kaldırıldı?|1826|yılı
Tanzimat Fermanı hangi yıl ilan edildi?|1839|yılı
İkinci Viyana Kuşatması hangi yıl yapıldı?|1683|yılı
Kadınlar Türkiye'de milletvekili seçme hakkını hangi yıl aldı?|1934|yılı
İlk modern olimpiyatlar hangi yıl yapıldı?|1896|yılı
İlk futbol Dünya Kupası hangi yıl yapıldı?|1930|yılı
Çernobil kazası hangi yıl oldu?|1986|yılı
Boğaziçi Köprüsü hangi yıl açıldı?|1973|yılı
ABD Bağımsızlık Bildirgesi hangi yıl ilan edildi?|1776|yılı
Osmanlı Devleti'nin başında kaç padişah bulundu?|36|padişah
Ağrı Dağı kaç metredir?|5137|metre
Everest Dağı kaç metredir?|8849|metre
Maraton koşusu kaç metredir?|42195|metre
Yetişkin bir insanda kaç kemik vardır?|206|kemik
İnsan hücresinde kaç kromozom vardır?|46|kromozom
Satranç tahtasında kaç kare vardır?|64|kare
Satrançta oyun başında tahtada toplam kaç taş vardır?|32|taş
Okey takımında kaç taş vardır?|106|taş
Tavlada toplam kaç pul vardır?|30|pul
Jokersiz bir destede kaç iskambil kâğıdı vardır?|52|kâğıt
Piyanoda kaç tuş vardır?|88|tuş
Türk alfabesinde kaç harf vardır?|29|harf
İngiliz alfabesinde kaç harf vardır?|26|harf
Bir günde kaç dakika vardır?|1440|dakika
Bir saatte kaç saniye vardır?|3600|saniye
Bir haftada kaç saat vardır?|168|saat
Artık yıl kaç gündür?|366|gün
ABD'nin kaç eyaleti vardır?|50|eyalet
ABD bayrağında kaç çizgi vardır?|13|çizgi
Avrupa Birliği bayrağında kaç yıldız vardır?|12|yıldız
Avrupa Birliği'nin kaç üyesi vardır?|27|ülke
Birleşmiş Milletler'in kaç üyesi vardır?|193|ülke
İstiklal Marşı kaç kıtadır?|10|kıta
İstiklal Marşı kaç dizedir?|41|dize
Kur'an-ı Kerim kaç suredir?|114|sure
Bir olimpik havuz kaç metre uzunluğundadır?|50|metre
Basketbol potası yerden kaç santimetre yüksektedir?|305|santimetre
Futbol kalesi kaç santimetre genişliğindedir?|732|santimetre
Bir futbol maçı uzatmasız kaç dakikadır?|90|dakika
17 çarpı 8 kaçtır?|136|
24 çarpı 25 kaçtır?|600|
13'ün karesi kaçtır?|169|
19'un karesi kaçtır?|361|
999 ile 111'in toplamı kaçtır?|1110|
1000'den 387 çıkarsa kaç kalır?|613|
2 üzeri 12 kaçtır?|4096|
Yedi düzine yumurta kaç tane eder?|84|yumurta
Bir dairenin tamamı kaç derecedir?|360|derece
Beşgenin iç açıları toplamı kaç derecedir?|540|derece
Su kaç Fahrenhayt derecede kaynar?|212|derece
Altının atom numarası kaçtır?|79|
Oksijenin atom numarası kaçtır?|8|
Demirin atom numarası kaçtır?|26|
Eyfel Kulesi hangi yıl açıldı?|1889|yılı
Atatürk kaç yaşında vefat etti?|57|yaş
Türkiye Büyük Millet Meclisi'nde kaç milletvekili vardır?|600|milletvekili
Lozan Antlaşması hangi yıl imzalandı?|1923|yılı
Türkiye'nin NATO'ya girdiği yıl kaçtır?|1952|yılı`.split('\n').map(l => { const [s, n, b] = l.split('|'); return [s, +n, b]; });
