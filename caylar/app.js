import { e, $, A, ben, yaz, yuz, unvan, bildir, pencere, kapat, cal, soyle } from './ortak.js'; import { amca } from './konus.js';
import { Masa } from './masa.js'; import { IstMasa } from './istmasa.js'; import { IstMasa3, ucVar } from './istmasa3.js'; import { YarMasa } from './yarmasa.js'; import { MODAD } from './yarisma.js'; import { GRUPLAR } from './bitki.js'; import { kartAc } from './kart.js'; import { BOLUM, SEMT } from './kariyer.js'; import { OdaSahibi, Misafir, Tek } from './ag.js'; import { BOT } from './sozler.js';
const SITE = 'https://starnet25-afk.github.io/vakit-rehberi/caylar/', kok = $('#ekran');
let uc3, ag = null, masa = null, yer = 'menu', bekGun = null;
const botlar = () => { const b = BOT.filter(x => x[1] !== ben.av).sort(() => Math.random() - .5); return b.map(([ad, av]) => ({ ad, av })); };
const yon = y => { A?.yon?.(y); document.body.classList.toggle('yatay', y === 'yatay'); };
const SEV = ['', 'Acemi', 'Normal', 'Usta'];

const var_ = k => localStorage.getItem(k);
function menu() {
  ag?.kapat(); ag = null; masa?.kapat(); masa = null; yer = 'menu'; yon('dikey'); const u = unvan(ben.xp), g = ben.gun?.g === bugun(), yl = (ben.kar || []).reduce((a, b) => a + (b || 0), 0), balon = e('p.mbalon', { role: 'status' }), laf = ses => { const m = amca('hos'); balon.textContent = m; balon.classList.remove('gel'); void balon.offsetWidth; balon.classList.add('gel'); if (ses) soyle(m); };
  const kart = (c, ad, alt, f, yeni) => e('button.mk' + c, { onclick: f }, e('span.mkr'), yeni ? e('em', yeni) : null, e('span.mky', e('b', ad), e('small', alt)));
  kok.replaceChildren(e('div.menu', e('div.mtoz', Array.from({ length: 16 }, (_, i) => e('i', { stil: `left:${(i * 61) % 100}%;animation-delay:${-i * 1.7}s;animation-duration:${14 + i % 5 * 3}s;--b:${2 + i % 3}px` }))),
    e('header.must', e('button.profil', { onclick: profil }, yuz(ben.av, 48), e('span', e('b', ben.ad || 'Adını yaz'), e('small', u.ad + (u.sonraki ? ' · ' + u.sonraki + ' için ' + u.kalan + ' puan' : ''))), e('i', e('u', { stil: `width:${u.yuzde}%` }))), e('div.msag', e('button', { onclick: () => koda() }, 'Koda gir'), e('button.ayar', { onclick: ayarlar }, 'Ayarlar'))),
    e('button.mamca', { 'aria-label': 'Kahveci amca: dokun, laf atsın', onclick: () => laf(true) }), balon,
    e('div.mlogo', e('h1', e('span', 'Çaylar'), ' ', e('span', 'Benden')), e('p', 'Bil, diz, kur, kazan. Kaybeden ısmarlar.')),
    e('nav.mkart', kart('.yarK', 'Bilgi yarışması', 'Dört yarışmacı, beş tur, bir final', yaris),
      kart('.masaK.okK', 'Okey', var_('cb_masa') ? 'Yarım kalan masan duruyor' : 'Taşını diz, çayını iç', okey, var_('cb_masa') && 'Devam'), kart('.masaK.istK', 'İstanbul', var_('cb_masa_ist') ? 'Yarım kalan oyunun duruyor' : 'Semt al, yalı dik', istanbul, var_('cb_masa_ist') && 'Devam'),
      kart('.bitK', 'Bitki düellosu', Object.keys(ben.bit || {}).length ? `Albümün: ${Object.keys(ben.bit).length}/72` : 'Resme bak, hızlı bil', bitki),
      ...[['.satK', 'Satranç'], ['.bilK', 'Bilardo'], ['.yuzK', '101']].map(([c, a]) => kart('.yakinda' + c, a, 'Hazırlanıyor', () => bildir(a + ' hazırlanıyor, yakında burada'), 'Yakında'))),
    e('footer.malt', e('button', { onclick: () => { if (!ben.ad) return profil(menu); g ? gunSonuc() : yarTek({ mod: 'gun', gun: bugun() }); } }, e('b', 'Günün yarışması'), e('small', g ? `Bugün ${ben.gun.p} puan` : 'Herkese aynı 10 soru')), e('button', { onclick: () => ben.ad ? kariyer() : profil(kariyer) }, e('b', 'Kariyer'), e('small', yl ? yl + ' yıldız' : BOLUM.length + ' bölüm')), e('p.imza', 'Designed ByNoKTa', e('small', A ? 'Sürüm ' + A.appVersion() : 'Web sürümü')))));
  laf(false); if (bekGun) bekGun();
}
const secim = (ad, l, d, f) => { const k = e('div.secim', e('span', ad), e('div', l.map(([v, y]) => e('button' + (v === d ? '.sec' : ''), { onclick: x => { for (const b of k.querySelectorAll('button')) b.classList.remove('sec'); x.currentTarget.classList.add('sec'); f(v); } }, y)))); return k; };
function okey() {
  if (!ben.ad) return profil(okey); let kayit = null; try { kayit = JSON.parse(localStorage.getItem('cb_masa')); } catch { }
  pencere('Okey', kayit ? e('button.ana', { onclick: () => tek(kayit, 'okey') }, 'Yarım kalan masaya dön') : null, secim('Botlar', [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], ben.sev, v => { ben.sev = v; yaz(); }), secim('Başlangıç puanı', [[10, '10 (kısa)'], [20, '20 (uzun)']], ben.puan, v => { ben.puan = v; yaz(); }),
    e('button.ana', { onclick: () => tek() }, kayit ? 'Yeni masa: bota karşı' : 'Bota karşı oyna'), e('div.ikili', e('button', { onclick: () => odaKur('okey') }, 'Oda kur'), e('button', { onclick: () => koda() }, 'Koda gir')), e('button.link', { onclick: kurallar }, 'Okey nasıl oynanır?'));
}
const TUR = [[15, 'Kısa'], [30, 'Uzun'], [0, 'Sonuna kadar']];
function istanbul() {
  if (!ben.ad) return profil(istanbul); let kayit = null; try { kayit = JSON.parse(localStorage.getItem('cb_masa_ist')); } catch { }
  pencere('İstanbul', kayit ? e('button.ana', { onclick: () => tek(kayit, 'ist') }, 'Yarım kalan oyuna dön') : null, secim('Botlar', [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], ben.sev, v => { ben.sev = v; yaz(); }), secim('Oyun uzunluğu', TUR, ben.tur, v => { ben.tur = v; yaz(); }),
    e('button.ana', { onclick: () => tek(null, 'ist') }, kayit ? 'Yeni oyun: bota karşı' : 'Bota karşı oyna'), e('div.ikili', e('button', { onclick: () => odaKur('ist') }, 'Oda kur'), e('button', { onclick: () => koda() }, 'Koda gir')), e('button.link', { onclick: istKural }, 'İstanbul nasıl oynanır?'));
}
function istKural() { pencere('İstanbul nasıl oynanır?', e('div.metin', ['Zar at, İstanbul\'u dolaş. Boş bir semte ya da iskeleye gelince satın alabilirsin. Başkasının semtine gelirsen kira ödersin.', 'Aynı renkteki bütün semtler sende olunca kira iki katına çıkar ve gecekondu, apartman, rezidans ya da yalı dikebilirsin. Dikmek için tahtadaki semtine dokun.', 'Eksik semtini takasla tamamla: sıran gelince Takas düğmesinden semt ve para teklif et. Botlar da sana teklif getirir.', 'Köprü trafiğine girersen çift atarak, 50 bin ödeyerek ya da vapur kartıyla çıkarsın.', 'Bilgi sorusunu doğru bilen 100 bin kazanır, bir sonraki kirasını yarım öder.', 'Paran yetmezse bina satar ya da ipotek edersin. Yine yetmezse iflas edersin.', 'Tur sayısı dolunca en zengin olan kazanır. 30. turdan sonra kiralara zam gelir.'].map(x => e('p', x))), e('button.ana', { onclick: istanbul }, 'Anladım')); }
function kurallar() { pencere('Okey nasıl oynanır?', e('div.metin', ['Amaç, elindeki 14 taşı gruplara dizip 15. taşı ortaya bırakarak bitirmek.', 'Grup iki türlüdür: aynı renkten sıralı en az üç taş (4-5-6) ya da aynı sayıdan farklı renkte üç veya dört taş. 12-13-1 olur, 13-1-2 olmaz.', 'Sıran gelince yerden ya da solundakinin son attığı taştan birini al, sonra bir taş at. Atmak için taşı masaya sürükle ya da iki kez dokun.', 'Göstergenin bir fazlası okeydir ve her taşın yerine geçer. Çiçekli taş sahte okeydir, okeyin kendi sayısı sayılır.', 'Göstergenin eşi sendeyse ilk taşını atmadan göster: diğerleri 1 puan kaybeder.', 'Seriden bitince diğerleri 2, yedi çiftle bitince 4 puan kaybeder. Okey atarak bitirirsen iki katı olur.', 'Birinin puanı sıfıra inince maç biter. En az puanı olan çayları ısmarlar.'].map(x => e('p', x))), e('button.ana', { onclick: okey }, 'Anladım')); }

// ---- bilgi yarışması girişi
const BOT3 = [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], bugun = () => Math.floor((Date.now() + 108e5) / 864e5), yildiz = n => e('div.yildiz', '★'.repeat(n), e('span', '★'.repeat(3 - n)));
const sayfa = (ad, g, ...c) => { ag?.kapat(); ag = null; masa?.kapat(); masa = null; kapat(); yon('dikey'); kok.replaceChildren(e('div.sayfa', e('div', e('div.sbas', e('button', { onclick: g, 'aria-label': 'Geri' }, '‹'), e('h1', ad)), ...c))); };
function yaris() {
  if (!ben.ad) return profil(yaris); yer = 'yar'; const g = ben.gun?.g === bugun() ? ben.gun : null, k = ben.kar || [], yl = k.reduce((a, b) => a + (b || 0), 0);
  sayfa('Bilgi yarışması', menu, e('button.yarK', { onclick: () => yarTek({ mod: 'buyuk' }) }, e('b', 'Büyük Kapışma'), e('small', 'Bilgi, kelime, harita, bomba ve final. Yaklaşık 5 dakika.'), e('img', { src: 'img/amca_sevin.webp', alt: '' })),
    e('div.ikiK', e('button', { onclick: kariyer }, e('b', 'Kariyer'), e('small', yl ? `${Math.min(k.filter(Boolean).length + 1, BOLUM.length)}. bölüm, ${yl} yıldız` : `${BOLUM.length} bölüm`)), e('button', { onclick: g ? () => gunSonuc() : () => yarTek({ mod: 'gun', gun: bugun() }) }, e('b', 'Günün yarışması'), e('small', g ? `Bugün ${g.p} puan aldın` : 'Herkese aynı 10 soru'))),
    e('h3', 'Tek tur oyna'), e('div.dortK', [['hizli', 'Kaç soru yetişir?'], ['soru', '10 soru'], ['duello', '3 konu'], ['harita', '7 il'], ['bomba', '5 bomba']].map(([m, a]) => e('button', { onclick: () => yarTek({ mod: m }) }, e('b', MODAD[m]), e('small', a)))),
    secim('Botlar', BOT3, ben.sev, v => { ben.sev = v; yaz(); }), e('h3', 'Arkadaşlarınla'), e('div.ikiK', e('button', { onclick: () => odaKur('yar') }, e('b', 'Oda kur'), e('small', '4 kişiye kadar')), e('button', { onclick: () => koda() }, e('b', 'Koda gir'), e('small', 'Arkadaşının odasına'))));
}
// ---- bitki düellosu
function bitki() {
  if (!ben.ad) return profil(bitki); yer = 'yar'; const n = Object.keys(ben.bit || {}).length;
  sayfa('Bitki düellosu', menu, e('button.yarK.bitB', { onclick: () => yarTek({ mod: 'bitki' }) }, e('b', 'Düelloya başla'), e('small', '10 resimli soru, hızlı bilen 1000 puana kadar alır')),
    secim('Rakipler', BOT3, ben.sev, v => { ben.sev = v; yaz(); }), e('div.ikiK', e('button', { onclick: () => { ben.mod = 'bitki'; odaKur('yar'); } }, e('b', 'Oda kur'), e('small', 'Arkadaşlarınla, 4 kişiye kadar')), e('button', { onclick: () => koda() }, e('b', 'Koda gir'), e('small', 'Arkadaşının odasına'))),
    e('h3', `Bitki albümün: ${n}/72`), e('p.not', 'Doğru bildiğin her bitkinin kartı açılır.'), ...GRUPLAR.flatMap(g => [e('h3', `${g.ad} (${g.l.filter(b => ben.bit?.[b.i]).length}/${g.l.length})`), e('div.album', g.l.map(b => ben.bit?.[b.i] ? e('button', { onclick: () => bitkiKart(b) }, e('img', { src: `img/b/${b.i}.webp`, alt: '', loading: 'lazy' }), e('span', b.ad)) : e('div.kapaliB', e('b', '?'))))]));
}
const bitkiKart = b => pencere(b.ad, e('img.bbuyuk', { src: `img/b/${b.i}.webp`, alt: b.ad }), e('p', e('i', b.la), ', ' + b.aile), e('p', b.bilgi), e('button.ana', { onclick: kapat }, 'Kapat'));
const gunMetin = g => `Çaylar Benden, günün yarışması: ${g.p} puan\n${(g.iz || []).map(x => x ? '🟩' : '🟥').join('')}\n${SITE}`, paylas = m => { if (A) A.paylas(m); else if (navigator.share) navigator.share({ text: m }).catch(() => { }); else navigator.clipboard?.writeText(m).then(() => bildir('Kopyalandı')); };
function gunSonuc() { const g = ben.gun; pencere('Bugünkü sonucun', e('p', `${g.p} puan, 10 soruda ${(g.iz || []).filter(Boolean).length} doğru. Yarın yeni sorular gelecek.`), e('button.ana', { onclick: () => paylas(gunMetin(g)) }, 'Sonucu paylaş'), e('button.link', { onclick: kapat }, 'Kapat')); }
function kariyer() {
  yer = 'kariyer'; const k = ben.kar || [], ac = BOLUM.findIndex((_, i) => !k[i]);
  sayfa('Kariyer', yaris, e('p', 'İlk üçe gir, sonraki bölüm açılsın. Birinciye üç yıldız.'), ...SEMT.flatMap(s => [e('h3', s.ad), e('div.bolumler', BOLUM.slice(s.ilk, s.ilk + 6).map((b, j) => { const i = s.ilk + j, x = e('button' + (i === ac ? '.siradaki' : ''), { onclick: () => bolumOyna(i) }, e('b', String(b.no)), e('span', b.ad), e('em', k[i] ? '★'.repeat(k[i]) : '')); x.disabled = ac >= 0 && i > ac; return x; }))])); $('.siradaki')?.scrollIntoView({ block: 'center' });
}
const bolumOyna = i => yarTek({ mod: 'kar', bolum: i + 1, turlar: BOLUM[i].turlar }, BOLUM[i].sev);
function yarTek(ayar, sev = ben.sev) { ag?.kapat(); const b = botlar(); ag = new Tek(geri, 'yar', [{ ad: ben.ad, av: ben.av, id: 'ben', bot: 0 }, ...b.slice(0, 3).map(x => ({ ...x, bot: sev }))], ayar); ag.basla(); }
function yarSon(v, s, iz, gor) {
  if (v.mod === 'bitki') { const o = v.o[v.ben], m = `Çaylar Benden, Bitki Düellosu: ${s + 1}. oldum, ${o.p} puan, ${o.bilen}/10 doğru\n${iz.map(x => x ? '🟩' : '🟥').join('')}\nSıra sende: ${SITE}`; return { once: [e('div.ikili', e('button.kartB', { onclick: () => kartAc({ v, s, gor, iz, metin: m, ad: ben.ad }) }, 'Sonuç kartım'), e('button', { onclick: () => paylas(m) }, 'Yazıyla paylaş'))] }; }
  if (v.mod === 'gun') { if (ben.gun?.g !== bugun()) { ben.gun = { g: bugun(), p: v.o[v.ben].p, iz: iz.slice() }; yaz(); } return { dugme: [e('button.ana', { onclick: () => paylas(gunMetin(ben.gun)) }, 'Sonucu paylaş')] }; }
  if (v.mod !== 'kar') return {}; const i = v.bolum - 1, y = 3 - s; ben.kar ||= []; if (y > (ben.kar[i] || 0)) { ben.kar[i] = y; yaz(); } const tekrar = e('button' + (y ? '' : '.ana'), { onclick: () => bolumOyna(i) }, 'Bölümü yeniden oyna'); return { ust: yildiz(y), dugme: y && BOLUM[i + 1] ? [e('button.ana', { onclick: () => bolumOyna(i + 1) }, `Sonraki: ${BOLUM[i + 1].ad}`), tekrar] : [tekrar] };
}

const geri = { uyar: n => { masa ? masa.uyar(n) : bildir(n); }, masa: v => masa?.goster(v), laf: (k, i) => masa?.laf(k, i), lobi: d => { if (yer === 'lobi') lobi(d); }, basla: (k, o) => masayaOtur(o), don: () => { kapat(); masa?.kapat(); masa = null; yer = 'lobi'; yon('dikey'); }, hata: n => { if (yer === 'menu') return; menu(); pencere('Masa kapandı', e('p', n), e('button.ana', { onclick: kapat }, 'Tamam')); }, baglanti: v => { const b = $('#kopuk'); if (v) b?.remove(); else if (!b) $('#ust').append(e('div#kopuk', 'Bağlantı koptu, yeniden bağlanılıyor')); } };
function masayaOtur(o) { kapat(); masa?.kapat(); yer = 'masa'; yon(o === 'yar' ? 'dikey' : 'yatay'); masa = new (o === "ist" && (uc3 ??= !new URLSearchParams(location.search).has("duz") && ucVar()) ? IstMasa3 : { ist: IstMasa, yar: YarMasa }[o] || Masa)(kok, { son: yarSon, kod: ag instanceof Tek ? null : ag.kod, hamle: h => ag?.hamle(h), soz: i => ag?.soz(i), cik: kalk }); }
function tek(kayit, o = 'okey') { if (!kayit) localStorage.removeItem(o === 'okey' ? 'cb_masa' : 'cb_masa_' + o); const b = botlar(); ag = new Tek(geri, o, [{ ad: ben.ad, av: ben.av, id: 'ben', bot: 0 }, ...b.slice(0, 3).map(x => ({ ...x, bot: ben.sev }))], { puan: ben.puan, tur: ben.tur }, kayit); ag.basla(); }
function kalk(bitti) {
  const t = ag instanceof Tek, s = ag instanceof OdaSahibi, y = masa instanceof YarMasa; if (y && t && bitti === true) return masa.v.mod === 'bitki' ? bitki() : ben.kar && masa.v.mod === 'kar' ? kariyer() : yaris(); const p = pencere('Masadan kalkıyor musun?', e('p', t && y ? 'Bu yarışma yarıda kalır, puanı sayılmaz.' : t ? 'Masan kaydedildi. Dönünce kaldığın yerden sürer.' : s ? 'Odayı sen kurdun. İstersen odayı bozmadan başka oyuna geçebilirsiniz.' : 'Yerine bot oturur. Aynı kodla geri dönebilirsin.'), s ? e('button.ana', { onclick: () => { kapat(); ag.odayaDon(); } }, 'Odaya dön, oyun değiştir') : null, e('div.ikili', e('button', { onclick: kapat }, 'Kal'), e('button.ana', { onclick: () => { kapat(); geri.baglanti(true); t && y ? yaris() : menu(); } }, s ? 'Odayı kapat' : 'Kalk'))); if (!y) p.classList.add('yatayP');
}

function odaKur(o) { ben.oyun = o; yaz(); kapat(); yer = 'lobi'; kok.replaceChildren(e('div.lobi', e('p.bekle', 'Oda açılıyor…'))); ag = new OdaSahibi(ben, geri); }
function koda(k = '') {
  if (!ben.ad) return profil(() => koda(k)); const g = e('input.kod', { inputmode: 'numeric', maxlength: 5, placeholder: '00000', 'aria-label': 'Oda kodu', value: k }), gir = () => { const v = g.value.replace(/\D/g, ''); if (v.length !== 5) return bildir('Kod 5 rakam olmalı'); kapat(); yer = 'lobi'; kok.replaceChildren(e('div.lobi', e('p.bekle', 'Masaya bağlanılıyor…'), e('button', { onclick: menu }, 'Vazgeç'))); ag = new Misafir(ben, v, geri); };
  g.oninput = () => { g.value = g.value.replace(/\D/g, ''); }; g.onkeydown = x => { if (x.key === 'Enter') gir(); }; pencere('Oda kodunu yaz', g, e('button.ana', { onclick: gir }, 'Masaya otur')); if (!k) g.focus();
}
function lobi(d) {
  const ayarla = (k, v) => { ag.ayar[k] = v; if (k !== 'sure') { ben[k] = v; yaz(); } ag.lobiYay(); };
  const davet = () => { const m = `Çaylar Benden'de ${{ ist: 'İstanbul', yar: d.mod === 'bitki' ? 'bitki düellosu' : 'bilgi yarışması' }[d.oyun] || 'okey'} masası kurdum, oda kodu ${d.kod}. Uygulaman yoksa linkten gir: ${SITE}?k=${d.kod}`; if (A) A.paylas(m); else if (navigator.share) navigator.share({ text: m }).catch(() => { }); else navigator.clipboard?.writeText(m).then(() => bildir('Davet kopyalandı')); };
  kok.replaceChildren(e('div.lobi', e('small', 'Oda kodu'), e('div.buyukKod', d.kod), e('button', { onclick: davet }, 'Arkadaşını davet et'),
    e('div.koltuklar', [0, 1, 2, 3].map(i => d.k[i] ? e('div', yuz(d.k[i].av, 64), e('b', d.k[i].ad)) : e('div.bos', e('span', 'Boş'), e('b', 'Bot oturur')))),
    d.sahip ? [secim('Oyun', [['yar', 'Yarışma'], ['okey', 'Okey'], ['ist', 'İstanbul']], d.oyun, v => ayarla('oyun', v)), secim('Botlar', [[1, 'Acemi'], [2, 'Normal'], [3, 'Usta']], d.sev, v => ayarla('sev', v)), d.oyun === 'yar' ? [secim('Tur', [['buyuk', 'Hepsi'], ['hizli', '30 sn'], ['soru', 'Bilgi']], d.mod, v => ayarla('mod', v)), secim('', [['duello', 'Düello'], ['harita', 'Harita'], ['bomba', 'Bomba'], ['bitki', 'Bitki']], d.mod, v => ayarla('mod', v))] : d.oyun === 'ist' ? secim('Oyun uzunluğu', TUR, d.tur, v => ayarla('tur', v)) : secim('Puan', [[10, '10'], [20, '20']], d.puan, v => ayarla('puan', v)), d.oyun === 'yar' ? null : secim('Hamle süresi', [[30, '30 sn'], [60, '60 sn']], d.sure, v => ayarla('sure', v)), e('button.ana', { onclick: () => { const b = botlar().filter(x => !ag.k.some(o => o.av === x.av)); while (b.length < 3) b.push({ ad: 'Çaycı ' + (b.length + 1), av: 0 }); ag.basla(b); } }, 'Masayı başlat'), e('p.not', 'Oyun sürerken uygulamadan çıkma: masa senin telefonunda dönüyor.')] : e('p.not', `${d.oyun === 'yar' ? 'Bilgi yarışması, ' + MODAD[d.mod] : d.oyun === 'ist' ? 'İstanbul' : 'Okey, ' + d.puan + ' puan'}. Botlar ${SEV[d.sev]}. Oda sahibi başlatınca masa açılacak.`),
    e('button.link', { onclick: menu }, 'Odadan çık')));
}

function profil(sonra) {
  const g = e('input', { maxlength: 14, placeholder: 'Adın', value: ben.ad, 'aria-label': 'Adın' }); let av = ben.av;
  const y = e('div.yuzler', [1, 2, 3, 4, 5, 6, 7, 8].map(i => e('button' + (i === av ? '.sec' : ''), { 'aria-label': 'Yüz ' + i, onclick: x => { av = i; for (const b of y.children) b.classList.remove('sec'); x.currentTarget.classList.add('sec'); } }, yuz(i, 60))));
  const tamam = () => { const a = g.value.trim(); if (!a) { g.focus(); return bildir('Adını yaz'); } ben.ad = a; ben.av = av; yaz(); kapat(); if (typeof sonra === 'function') sonra(); else menu(); };
  pencere('Masada kim oturuyor?', g, y, ben.el || ben.yarMac ? e('dl', [['Yarışma', ben.yarMac || 0], ['Birincilik', ben.yarGalip || 0], ['Oynadığın el', ben.el], ['Bitirdiğin el', ben.galip], ['Kazandığın maç', ben.macGalip], ['Ismarladığın çay', ben.cay]].map(([a, b]) => e('div', e('dt', a), e('dd', String(b))))) : null, e('button.ana', { onclick: tamam }, 'Kaydet'));
}
function ayarlar() {
  pencere('Ayarlar', secim('Oyun sesleri', [[1, 'Açık'], [0, 'Kapalı']], ben.ses, v => { ben.ses = v; yaz(); cal('at'); }), secim('Kahveci amca ve oyuncular konuşsun', [[1, 'Açık'], [0, 'Kapalı']], ben.amca, v => { ben.amca = v; yaz(); if (v) soyle(amca('ac')); }), secim('İstanbul kamerası', [[0, 'Sabit'], [1, 'Piyonu izlesin']], ben.kamera || 0, v => { ben.kamera = v; yaz(); }), A ? e('button', { onclick: () => { elle = true; bildir('Bakılıyor…'); A.checkNow(); } }, 'Güncellemeyi denetle') : null, e('p.imza', 'Designed ByNoKTa', e('small', A ? 'Sürüm ' + A.appVersion() : 'Web sürümü')));
}
// ---- güncelleme (Updater.java çağırır); masadayken bekler, menüye dönünce sorar
let elle = false; const gun = f => { bekGun = f; if (yer === 'menu') f(); };
window.gunHazir = ad => gun(() => { pencere('Yeni sürüm hazır', e('p', `Çaylar Benden ${ad} indirildi.`), e('button.ana', { onclick: () => A.reload() }, 'Şimdi güncelle'), e('button.link', { onclick: () => { bekGun = null; kapat(); } }, 'Sonra')); });
window.gunApk = ad => gun(() => { pencere('Yeni sürüm hazır', e('p', `Çaylar Benden ${ad} için uygulama kendini yeniden kuracak. Puanların kalır.`), e('button.ana', { onclick: () => A.apkKur() }, 'Güncelle'), e('button.link', { onclick: () => { bekGun = null; kapat(); } }, 'Sonra')); });
window.gunYok = () => { if (elle) bildir('En yeni sürümü kullanıyorsun'); elle = false; }; window.gunHata = () => { if (elle) bildir('Güncelleme sayfasına ulaşılamadı'); elle = false; };
window.apkIzin = () => bildir('Açılan ekranda izin ver, sonra geri dön'); window.apkKuruluyor = () => bildir('Kuruluyor…'); window.apkHata = n => { pencere('Kurulamadı', e('p', n === 'izin' ? 'Telefon bu uygulamanın güncelleme kurmasına izin vermedi.' : 'Telefon kurulumu tamamlamadı.'), e('button.ana', { onclick: () => A.apkIndir() }, 'Tarayıcıdan indir')); };
window.geriTus = () => { if (kapat()) return true; if (yer === 'masa') { kalk(); return true; } if (yer === 'lobi' || yer === 'yar') { menu(); return true; } if (yer === 'kariyer') { yaris(); return true; } return false; };
menu(); addEventListener('click', x => { const b = $('.mbalon'); if (yer === 'menu' && b && !x.target.closest?.('.mamca')) soyle(b.textContent); }, { once: true }); A?.ready(); const gk = new URLSearchParams(location.search).get('k'); if (/^\d{5}$/.test(gk || '')) koda(gk); else if (!ben.ad) profil();
