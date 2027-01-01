export const LAF = ['Çay söyle!', 'Hadi abi, gece bitti', 'Taşı düşürdün', 'Elim bomba gibi', 'Bu ne biçim taş ya', 'Helal olsun!', 'Bekle biraz', 'Gözüm üstünde', 'Acemi şansı', 'Hakkını ver taşın', 'Vallahi bilmiyordum', 'Eline sağlık'];
const AMCA = {
  dagit: ['Taşlar dağıldı, hayırlısı.', 'Hadi bakalım, çaylar geliyor.', 'Kimin eli güzelse belli etmesin.', 'Ben bu masada ne ustalar gördüm.'],
  goster: ['Gösterge çıktı, yazın bir puan.', 'Göstergeyi kaptı, uyanık!'],
  sol: ['Yandan aldı, dikkat edin.', 'O taşı vermeyecektin evladım.', 'Ben olsam o taşı atmazdım.'],
  az: ['Taş azaldı, acele edin.', 'Yerde taş kalmadı sayılır.'],
  yavas: ['Çay soğudu, oyna artık.', 'Bizim zamanımızda böyle beklenmezdi.'],
  bitti: ['El bitti! Helal sana.', 'Ben üç tur önce anlamıştım.', 'Gördün mü, ustalık budur.'],
  cift: ['Çiftten bitti! Yürek ister.'], okeyle: ['Okey atarak bitti! Bunu duvara yazarım.'],
  berabere: ['Taş bitti, kimse bitemedi. Olmadı çocuklar.'], ben: ['Seni ben yetiştirdim, belli oluyor.', 'Afiyet olsun, bu çay müesseseden.'], ist: ['İstanbul\'un taşı toprağı altın derler, görelim.', 'Ben zamanında Moda\'dan yer alacaktım, almadım.'], trafik: ['Bu saatte köprüye girilir mi evladım?', 'Köprü kilit, al bir simit ye.'], kira: ['Ev sahibi acımıyor bu devirde.', 'O kiraya ben iki çay ocağı açarım.'], takas: ['Hayırlı olsun, ikiniz de kazıklandınız.', 'Alan razı, satan razı.'], iflas: ['Geçmiş olsun, sana bir çay benden.'],
  mac: ['Maç bitti. Çayları kim ısmarlıyor?'],
};
export const amca = t => { const a = AMCA[t]; return a[Math.floor(Math.random() * a.length)]; };
export const BOT = [['Niyazi', 3], ['Şükran Teyze', 4], ['Kasap Hilmi', 5], ['Efe', 6], ['Nermin Hanım', 7], ['Duman', 8], ['Cemal', 1], ['Aslı', 2]];
