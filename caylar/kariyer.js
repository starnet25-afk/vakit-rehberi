// Kariyer bölümleri: her mahallede 6 bölüm, sonuncusu büyük kapışma. Birinci 3, ikinci 2, üçüncü 1 yıldız alır.
const S = (n, kat) => ({ t: 'soru', n, ...(kat ? { kat } : {}) }), D = n => ({ t: 'duello', n }), H = n => ({ t: 'harita', n }), B = n => ({ t: 'bomba', n }), F = { t: 'final', n: 1 }, Z = { t: 'hizli', n: 1 };
const M = [
  ['Mahalle kahvesi', 1, [['Isınma turu', S(5)], ['İlk kelimeler', D(1)], ['Memleket nere?', H(4)], ['Fitil yandı', B(2)], ['Çabuk cevap', Z], ['Kahvenin şampiyonu', S(4), D(1), F]]],
  ['Okul bahçesi', 1, [['Tarih dersi', S(6, 'Tarih')], ['Fen dersi', S(6, 'Bilim')], ['Coğrafya sınavı', H(5), S(3, 'Dünya')], ['Türkçe dersi', D(1), B(2)], ['Zil çalmadan', Z], ['Sınıf birincisi', S(4), H(3), F]]],
  ['Çarşı', 2, [['Dededen kalma', S(7, 'Atasözü')], ['Pazar listesi', D(2)], ['Yol tarifi', H(5)], ['Sıcak patates', B(3)], ['Kepenk kapanmadan', Z, S(3)], ['Çarşının bileni', S(5), D(1), B(2), F]]],
  ['İskele', 2, [['İstanbul\'u bilen', S(7, 'İstanbul')], ['Dünya turu', S(6, 'Dünya'), D(1)], ['Otuz il', H(6)], ['Dalga dalga', B(3), D(1)], ['Son vapur', Z], ['İskele kaptanı', S(5), H(3), B(2), F]]],
  ['Stadyum', 3, [['Maç günü', S(7, 'Spor')], ['Memleket derbisi', H(5), S(3, 'Türkiye')], ['Devre arası', D(2)], ['Uzatma dakikaları', B(4)], ['Kontratak', Z, Z], ['Kupa finali', S(5), D(1), H(3), F]]],
  ['Büyük sahne', 3, [['Perde açılıyor', S(8, 'Sanat ve edebiyat')], ['Doğaçlama', D(2), B(2)], ['Turne', H(7)], ['Işıklar', Z, S(4)], ['Prova bitti', S(5), B(4)], ['Çaylar Benden finali', S(6), D(2), H(4), B(3), F]]],
];
export const SEMT = M.map(([ad], i) => ({ ad, ilk: i * 6 }));
export const BOLUM = M.flatMap(([semt, sev, l], i) => l.map(([ad, ...turlar], j) => ({ no: i * 6 + j + 1, semt, sev: i % 2 && j > 3 ? Math.min(3, sev + 1) : sev, ad, turlar })));
