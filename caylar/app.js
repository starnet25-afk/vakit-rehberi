import { e, $, A, ben, yaz, yuz, unvan, bildir, pencere, kapat, cal, soyle } from './ortak.js';
import { Masa } from './masa.js'; import { OdaSahibi, Misafir, Tek } from './ag.js'; import { BOT } from './sozler.js';
const SITE = 'https://starnet25-afk.github.io/vakit-rehberi/caylar/', kok = $('#ekran');
let ag = null, masa = null, yer = 'menu', bekGun = null;
const botlar = () => { const b = BOT.filter(x => x[1] !== ben.av).sort(() => Math.random() - .5); return b.map(([ad, av]) => ({ ad, av })); };
const yon = y => { A?.yon?.(y); document.body.classList.toggle('yatay', y === 'yatay'); };
const SEV = ['', 'Acemi', 'Normal', 'Usta'];

function menu() {
  ag?.kapat(); ag = null; masa?.kapat(); masa = null; yer = 'menu'; yon('dikey'); const u = unvan(ben.xp);
  kok.replaceChildren(e('div.menu', e('button.profil', { onclick: profil }, yuz(ben.av, 48), e('span', e('b', ben.ad || 'Adını yaz'), e('small', u.ad + (u.sonraki ? ' · ' + u.sonraki + ' için ' + u.kalan + ' puan' : ''))), e('i', e('u', { stil: `width:${u.yuzde}%` }))), e('button.ayar', { onclick: ayarlar }, 'Ayarlar'),
    e('div.masalar', e('h1', 'Çaylar Benden'), e('button.masaK', { onclick: okey }, e('span.minitas', ['r0', 'r2', 'r3'].map((r, i) => e('div.tas.' + r, e('b', String(7 + i)), e('i')))), e('span', e('b', 'Okey'), e('small', localStorage.getItem('cb_masa') ? 'Yarım kalan masan duruyor' : 'Bota karşı ya da arkadaşlarla'))),
      e('div.yakin', e('h3', 'Sıradaki masalar'), e('div', ['İstanbul oyunu', 'Bilgi yarışması', 'Satranç', '101'].map(x => e('span', x)))), e('p.imza', 'Designed ByNoKTa', e('small', A ? 'Sürüm ' + A.appVersion() : 'Web sürümü')))));
  if (bekGun) bekGun();
}
const secim = (ad, l, d, f) => { const k = e('div.secim', e('span', ad), e('div', l.map(([v, y]) => e('button' + (v === d ? '.sec' : ''), { onclick: x => { for (const b of k.querySelectorAll('button')) b.classList.remove('sec'); x.currentTarget.classList.add('sec'); f(v); } }, y)))); return k; };
function okey() {
  if (!ben.ad) return profil(okey); let kayit = null; try { kayit = JSON.parse(localStorage.getItem('cb_masa')); } catch { }
  pencere('Okey', kayit ? e('button.ana', { onclick: () => tek(kayit) }, 'Yarım kalan masaya dön') : null, secim('Botlar', [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], ben.sev, v => { ben.sev = v; yaz(); }), secim('Başlangıç puanı', [[10, '10 (kısa)'], [20, '20 (uzun)']], ben.puan, v => { ben.puan = v; yaz(); }),
    e('button.ana', { onclick: () => tek() }, kayit ? 'Yeni masa: bota karşı' : 'Bota karşı oyna'), e('div.ikili', e('button', { onclick: odaKur }, 'Oda kur'), e('button', { onclick: () => koda() }, 'Koda gir')), e('button.link', { onclick: kurallar }, 'Okey nasıl oynanır?'));
}
function kurallar() { pencere('Okey nasıl oynanır?', e('div.metin', ['Amaç, elindeki 14 taşı gruplara dizip 15. taşı ortaya bırakarak bitirmek.', 'Grup iki türlüdür: aynı renkten sıralı en az üç taş (4-5-6) ya da aynı sayıdan farklı renkte üç veya dört taş. 12-13-1 olur, 13-1-2 olmaz.', 'Sıran gelince yerden ya da solundakinin son attığı taştan birini al, sonra bir taş at.', 'Göstergenin bir fazlası okeydir ve her taşın yerine geçer. Çiçekli taş sahte okeydir, okeyin kendi sayısı sayılır.', 'Göstergenin eşi sendeyse ilk taşını atmadan göster: diğerleri 1 puan kaybeder.', 'Seriden bitince diğerleri 2, yedi çiftle bitince 4 puan kaybeder. Okey atarak bitirirsen iki katı olur.', 'Birinin puanı sıfıra inince maç biter. En az puanı olan çayları ısmarlar.'].map(x => e('p', x))), e('button.ana', { onclick: okey }, 'Anladım')); }

const geri = { uyar: n => { masa ? masa.uyar(n) : bildir(n); }, masa: v => masa?.goster(v), laf: (k, i) => masa?.laf(k, i), lobi: d => { if (yer === 'lobi') lobi(d); }, basla: () => masayaOtur(), hata: n => { if (yer === 'menu') return; menu(); pencere('Masa kapandı', e('p', n), e('button.ana', { onclick: kapat }, 'Tamam')); }, baglanti: v => { const b = $('#kopuk'); if (v) b?.remove(); else if (!b) $('#ust').append(e('div#kopuk', 'Bağlantı koptu, yeniden bağlanılıyor')); } };
function masayaOtur() { kapat(); masa?.kapat(); yer = 'masa'; yon('yatay'); masa = new Masa(kok, { kod: ag instanceof Tek ? null : ag.kod, hamle: h => ag?.hamle(h), soz: i => ag?.soz(i), cik: kalk }); }
function tek(kayit) { if (!kayit) localStorage.removeItem('cb_masa'); const b = botlar(); ag = new Tek(geri, [{ ad: ben.ad, av: ben.av, id: 'ben', bot: 0 }, ...b.slice(0, 3).map(x => ({ ...x, bot: ben.sev }))], ben.puan, kayit); ag.basla(); }
function kalk() {
  const t = ag instanceof Tek, s = ag instanceof OdaSahibi; const p = pencere('Masadan kalkıyor musun?', e('p', t ? 'Masan kaydedildi. Dönünce kaldığın yerden sürer.' : s ? 'Odayı sen kurdun. Kalkarsan masa herkes için kapanır.' : 'Yerine bot oturur. Aynı kodla geri dönebilirsin.'), e('div.ikili', e('button', { onclick: kapat }, 'Kal'), e('button.ana', { onclick: () => { kapat(); geri.baglanti(true); menu(); } }, 'Kalk'))); p.classList.add('yatayP');
}

function odaKur() { kapat(); yer = 'lobi'; kok.replaceChildren(e('div.lobi', e('p.bekle', 'Oda açılıyor…'))); ag = new OdaSahibi(ben, geri); }
function koda(k = '') {
  if (!ben.ad) return profil(() => koda(k)); const g = e('input.kod', { inputmode: 'numeric', maxlength: 5, placeholder: '00000', 'aria-label': 'Oda kodu', value: k }), gir = () => { const v = g.value.replace(/\D/g, ''); if (v.length !== 5) return bildir('Kod 5 rakam olmalı'); kapat(); yer = 'lobi'; kok.replaceChildren(e('div.lobi', e('p.bekle', 'Masaya bağlanılıyor…'), e('button', { onclick: menu }, 'Vazgeç'))); ag = new Misafir(ben, v, geri); };
  g.oninput = () => { g.value = g.value.replace(/\D/g, ''); }; g.onkeydown = x => { if (x.key === 'Enter') gir(); }; pencere('Oda kodunu yaz', g, e('button.ana', { onclick: gir }, 'Masaya otur')); if (!k) g.focus();
}
function lobi(d) {
  const ayarla = (k, v) => { ag.ayar[k] = v; if (k !== 'sure') { ben[k] = v; yaz(); } ag.lobiYay(); };
  const davet = () => { const m = `Çaylar Benden'de okey masası kurdum, oda kodu ${d.kod}. Uygulaman yoksa linkten gir: ${SITE}?k=${d.kod}`; if (A) A.paylas(m); else if (navigator.share) navigator.share({ text: m }).catch(() => { }); else navigator.clipboard?.writeText(m).then(() => bildir('Davet kopyalandı')); };
  kok.replaceChildren(e('div.lobi', e('small', 'Oda kodu'), e('div.buyukKod', d.kod), e('button', { onclick: davet }, 'Arkadaşını davet et'),
    e('div.koltuklar', [0, 1, 2, 3].map(i => d.k[i] ? e('div', yuz(d.k[i].av, 64), e('b', d.k[i].ad)) : e('div.bos', e('span', 'Boş'), e('b', 'Bot oturur')))),
    d.sahip ? [secim('Botlar', [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], d.sev, v => ayarla('sev', v)), secim('Puan', [[10, '10'], [20, '20']], d.puan, v => ayarla('puan', v)), secim('Hamle süresi', [[30, '30 sn'], [60, '60 sn']], d.sure, v => ayarla('sure', v)), e('button.ana', { onclick: () => { const b = botlar().filter(x => !ag.k.some(o => o.av === x.av)); while (b.length < 3) b.push({ ad: 'Çaycı ' + (b.length + 1), av: 0 }); ag.basla(b); } }, 'Masayı başlat'), e('p.not', 'Oyun sürerken uygulamadan çıkma: masa senin telefonunda dönüyor.')] : e('p.not', `Botlar ${SEV[d.sev]}, ${d.puan} puan. Oda sahibi başlatınca masa açılacak.`),
    e('button.link', { onclick: menu }, 'Odadan çık')));
}

function profil(sonra) {
  const g = e('input', { maxlength: 14, placeholder: 'Adın', value: ben.ad, 'aria-label': 'Adın' }); let av = ben.av;
  const y = e('div.yuzler', [1, 2, 3, 4, 5, 6, 7, 8].map(i => e('button' + (i === av ? '.sec' : ''), { 'aria-label': 'Yüz ' + i, onclick: x => { av = i; for (const b of y.children) b.classList.remove('sec'); x.currentTarget.classList.add('sec'); } }, yuz(i, 60))));
  const tamam = () => { const a = g.value.trim(); if (!a) { g.focus(); return bildir('Adını yaz'); } ben.ad = a; ben.av = av; yaz(); kapat(); if (typeof sonra === 'function') sonra(); else menu(); };
  pencere('Masada kim oturuyor?', g, y, ben.el ? e('dl', [['Oynadığın el', ben.el], ['Bitirdiğin el', ben.galip], ['Kazandığın maç', ben.macGalip], ['Ismarladığın çay', ben.cay]].map(([a, b]) => e('div', e('dt', a), e('dd', String(b))))) : null, e('button.ana', { onclick: tamam }, 'Kaydet'));
}
function ayarlar() {
  pencere('Ayarlar', secim('Oyun sesleri', [[1, 'Açık'], [0, 'Kapalı']], ben.ses, v => { ben.ses = v; yaz(); cal('at'); }), secim('Kahveci amca konuşsun', [[1, 'Açık'], [0, 'Kapalı']], ben.amca, v => { ben.amca = v; yaz(); if (v) soyle('Hoş geldin evladım, çayını koydum.'); }), A ? e('button', { onclick: () => { elle = true; bildir('Bakılıyor…'); A.checkNow(); } }, 'Güncellemeyi denetle') : null, e('p.imza', 'Designed ByNoKTa', e('small', A ? 'Sürüm ' + A.appVersion() : 'Web sürümü')));
}
// ---- güncelleme (Updater.java çağırır); masadayken bekler, menüye dönünce sorar
let elle = false; const gun = f => { bekGun = f; if (yer === 'menu') f(); };
window.gunHazir = ad => gun(() => { pencere('Yeni sürüm hazır', e('p', `Çaylar Benden ${ad} indirildi.`), e('button.ana', { onclick: () => A.reload() }, 'Şimdi güncelle'), e('button.link', { onclick: () => { bekGun = null; kapat(); } }, 'Sonra')); });
window.gunApk = ad => gun(() => { pencere('Yeni sürüm hazır', e('p', `Çaylar Benden ${ad} için uygulama kendini yeniden kuracak. Puanların kalır.`), e('button.ana', { onclick: () => A.apkKur() }, 'Güncelle'), e('button.link', { onclick: () => { bekGun = null; kapat(); } }, 'Sonra')); });
window.gunYok = () => { if (elle) bildir('En yeni sürümü kullanıyorsun'); elle = false; }; window.gunHata = () => { if (elle) bildir('Güncelleme sayfasına ulaşılamadı'); elle = false; };
window.apkIzin = () => bildir('Açılan ekranda izin ver, sonra geri dön'); window.apkKuruluyor = () => bildir('Kuruluyor…'); window.apkHata = n => { pencere('Kurulamadı', e('p', n === 'izin' ? 'Telefon bu uygulamanın güncelleme kurmasına izin vermedi.' : 'Telefon kurulumu tamamlamadı.'), e('button.ana', { onclick: () => A.apkIndir() }, 'Tarayıcıdan indir')); };
window.geriTus = () => { if (kapat()) return true; if (yer === 'masa') { kalk(); return true; } if (yer === 'lobi') { menu(); return true; } return false; };
menu(); A?.ready(); const gk = new URLSearchParams(location.search).get('k'); if (/^\d{5}$/.test(gk || '')) koda(gk); else if (!ben.ad) profil();
