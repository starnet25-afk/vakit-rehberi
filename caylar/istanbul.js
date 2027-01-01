// İstanbul al-sat-kira oyunu: kurallar, kartlar, bot. Para birimi "bin lira". Ekran ve ağ bilmez; durum düz JSON'dur.
import { SORU } from './sorular.js'; import { ADLAR, KARTLAR, SORULAR } from './erzurum.js';
const r = Math.random, sec = a => a[Math.floor(r() * a.length)];
export const GRUP = [['#8d5a3b', 50], ['#4fa8d8', 60], ['#d4569b', 90], ['#e8842c', 100], ['#d23b36', 130], ['#e0b91f', 150], ['#2e9b57', 180], ['#2c4fa8', 220]];
const S = (ad, g, f) => ({ t: 'semt', ad, g, f }), K = { t: 'kart', ad: 'Martı kartı' }, B = { t: 'soru', ad: 'Bilgi sorusu' }, V = ad => ({ t: 'iskele', ad, f: 200 });
const IST = [{ t: 'basla', ad: 'Başlangıç' }, S('Esenyurt', 0, 60), K, S('Sultanbeyli', 0, 70), { t: 'vergi', ad: 'Emlak vergisi', f: 120 }, V('Eminönü'), S('Bağcılar', 1, 100), K, S('Esenler', 1, 100), S('Gaziosmanpaşa', 1, 120), B, S('Pendik', 2, 140), S('Kartal', 2, 140),
  { t: 'trafik', ad: 'Köprü trafiği' }, S('Maltepe', 2, 160), V('Karaköy'), S('Eyüpsultan', 3, 180), K, S('Fatih', 3, 180), S('Balat', 3, 200),
  { t: 'mola', ad: 'Çay bahçesi' }, S('Üsküdar', 4, 220), B, S('Kuzguncuk', 4, 220), S('Çengelköy', 4, 240), V('Kadıköy İsk.'), S('Kadıköy', 5, 260), S('Moda', 5, 260), K, S('Caddebostan', 5, 280), { t: 'vergi', ad: 'Otopark cezası', f: 100 }, S('Beyoğlu', 6, 300), S('Şişli', 6, 300),
  { t: 'sapak', ad: 'Köprüye sap' }, S('Nişantaşı', 6, 330), V('Beşiktaş'), K, S('Bebek', 7, 360), B, S('Yeniköy', 7, 420)];
/** Şehirler: tahta düzeni aynı, adlar değişir. YER ve KART etkin şehre göre değişir; durum (m.sehir) hangisi olduğunu taşır */
export const SEHIR = {
  ist: { ad: 'İstanbul', in: 'İstanbul\'un', durak: 'İskele', durakI: 'iskelesini', yer: IST, soru: SORU },
  erz: { ad: 'Erzurum', in: 'Erzurum\'un', durak: 'Durak', durakI: '', yer: IST.map((y, i) => ({ ...y, ad: ADLAR[i] })), soru: [...SORULAR, ...SORULAR, ...SORU.slice(23)] },
};
export let YER = IST, KART, sehir = SEHIR.ist; export const sehirSec = a => { sehir = SEHIR[a] || SEHIR.ist; YER = sehir.yer; KART = sehir === SEHIR.erz ? KARTE : KARTI; return sehir; };
export const MULK = YER.map((y, i) => y.f && y.t !== 'vergi' ? i : -1).filter(i => i >= 0);
export const grupta = g => YER.map((y, i) => y.g === g ? i : -1).filter(i => i >= 0);
export const katAdi = (y, k) => ['Arsa', 'Gecekondu', 'Apartman', sehir === SEHIR.erz ? y === 37 ? 'Kayak oteli' : YER[y].g === 7 ? 'Konak' : 'Rezidans' : YER[y].g === 7 || ['Çengelköy', 'Kuzguncuk'].includes(YER[y].ad) ? 'Yalı' : 'Rezidans'][k];
const yuv = n => Math.round(n / 5) * 5;
/** Kira basamakları: [arsa, tüm semtler sende, gecekondu, apartman, rezidans/yalı] */
export const kiralar = y => { const f = YER[y].f; return [yuv(f * .1), yuv(f * .2), yuv(f * .55), yuv(f * 1.4), yuv(f * 2.5)]; };
export const para = n => n >= 1000 ? (n / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' milyon' : n + ' bin';
const KARTI = [
  ['Lodos çıktı, vapurlar iptal. İskeleler bir tur kira alamaz.', m => { m.lodos = m.tur + 1; }],
  ['Metrobüste yer buldun! 3 kare ilerle.', (m, k) => git(m, k, 3)],
  ['Arsandan tarihi eser çıktı. Gelecek turuna kadar bina dikemezsin.', (m, k) => { m.o[k].yasak = 1; }],
  ['Kentsel dönüşüm! Bir binan bedava yükselir. Yükselecek binan yoksa 60 bin al.', (m, k) => { const a = MULK.filter(y => dikilir(m, k, y, true) === null).sort((a, b) => YER[b].f - YER[a].f); if (a.length) { m.kat[a[0]]++; ol(m, { t: 'dik', k, y: a[0], n: 0 }); } else ver(m, k, 60); }],
  ['Martı simidini kaptı. 20 bin öde.', (m, k) => ode(m, k, 20)],
  ['Düğünün var! Herkes sana 40 bin takı takar.', (m, k) => topla(m, k, 40)],
  ['Taksici seni uzun yoldan götürdü. 60 bin öde.', (m, k) => ode(m, k, 60)],
  ['Köprüde kaza var. Doğru köprü trafiğine.', (m, k) => trafige(m, k)],
  ['Vapura atladın! Bu kart seni bir kez trafikten çıkarır.', (m, k) => { m.o[k].cik++; }],
  ['Boğaz\'da palamut bereketi. 120 bin kazandın.', (m, k) => ver(m, k, 120)],
  ['Doğalgaz faturası geldi. 80 bin öde.', (m, k) => ode(m, k, 80)],
  ['Maaş günü! Başlangıca git, maaşını al.', (m, k) => git(m, k, 40 - m.o[k].y)],
  ['Binalara bakım zamanı. Her kat için 25 bin öde.', (m, k) => ode(m, k, 25 * MULK.reduce((a, y) => a + (m.sah[y] === k ? m.kat[y] : 0), 0))],
  ['Boğaz\'da kahvaltı hesabı geldi. 100 bin öde.', (m, k) => ode(m, k, 100)],
  ['Vapur kalkıyor! En yakın iskeleye git.', (m, k) => { let a = 1; while (YER[(m.o[k].y + a) % 40].t !== 'iskele') a++; git(m, k, a); }],
  ['Çay ocağı ortağın kârını paylaştı. 90 bin al.', (m, k) => ver(m, k, 90)],
  ['Mahalle maçında kaleci oldun, gol yemedin. Herkesten 25 bin al.', (m, k) => topla(m, k, 25)],
];
const KARTE = KARTI.map(([, f], i) => [KARTLAR[i], f]); KART = KARTI;
const ol = (m, o) => { m.olay.push({ ...o, s: ++m.sayac }); if (m.olay.length > 24) m.olay.shift(); };
const ver = (m, k, n) => { m.o[k].para += n; ol(m, { t: 'ver', k, n }); };
const topla = (m, k, n) => m.o.forEach((o, i) => { if (i === k || o.iflas) return; const a = Math.min(o.para, n); o.para -= a; m.o[k].para += a; ol(m, { t: 'kira', k: i, kime: k, n: a }); });

export function kur(koltuk, ayar = {}) {
  sehirSec(ayar.sehir); return { oyun: 'ist', sehir: ayar.sehir === 'erz' ? 'erz' : 'ist', o: koltuk.map(x => ({ ...x, para: 1500, y: 0, cik: 0, kal: -1, yarim: 0 })), sah: Array(40).fill(-1), kat: Array(40).fill(0), ipo: Array(40).fill(0), ilk: 0, sira: 0, tur: 1, turSon: ayar.tur || 0, faz: 'zar', cift: 0, lodos: 0, olay: [], sayac: 0, no: 1, deste: karis(KART.length), soruD: karis(sehir.soru.length), denedi: {}, ayar };
}
const karis = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** 30. turdan sonra her 15 turda kiralara %25 zam: uzun oyun sonsuza gitmesin */
export const zam = m => 1 + .25 * Math.max(0, Math.floor((m.tur - 15) / 15));
export const tamGrup = (m, k, g) => grupta(g).every(y => m.sah[y] === k);
export function kira(m, y) {
  const k = m.sah[y]; if (k < 0 || m.ipo[y]) return 0;
  if (YER[y].t === 'iskele') return m.lodos >= m.tur ? 0 : [25, 50, 100, 200][MULK.filter(x => YER[x].t === 'iskele' && m.sah[x] === k).length - 1];
  const a = kiralar(y); return yuv((m.kat[y] ? a[1 + m.kat[y]] : tamGrup(m, k, YER[y].g) ? a[1] : a[0]) * zam(m));
}
/** Bina dikilemezse nedeni, dikilirse null */
export function dikilir(m, k, y, bedava) {
  const s = YER[y]; if (s.t !== 'semt' || m.sah[y] !== k) return 'Bu semt senin değil'; const g = grupta(s.g);
  if (!tamGrup(m, k, s.g)) return 'Önce bu renkteki bütün semtleri al'; if (g.some(x => m.ipo[x])) return 'Bu renkte ipotekli semt var'; if (m.kat[y] >= 3) return 'Daha yükseği yok';
  if (g.some(x => m.kat[x] < m.kat[y])) return 'Önce aynı renkteki diğer semtleri yükselt'; if (!bedava && m.o[k].yasak) return 'Tarihi eser kazısı var, bu tur dikemezsin'; if (!bedava && m.o[k].para < GRUP[s.g][1]) return 'Paran yetmiyor'; return null;
}
export const yikilir = (m, k, y) => m.sah[y] === k && m.kat[y] > 0 && grupta(YER[y].g).every(x => m.kat[x] <= m.kat[y]);
export const ipotekli = (m, k, y) => m.sah[y] === k && !m.ipo[y] && !(YER[y].t === 'semt' && grupta(YER[y].g).some(x => m.kat[x]));
const cozBedeli = y => yuv(YER[y].f * .55); export { cozBedeli };
/** Elden çıkarınca eldeki para en çok ne olur */
export const gucu = (m, k) => m.o[k].para + MULK.reduce((a, y) => a + (m.sah[y] !== k ? 0 : (m.ipo[y] ? 0 : YER[y].f / 2) + (m.kat[y] ? m.kat[y] * GRUP[YER[y].g][1] / 2 : 0)), 0);
export const servet = (m, k) => m.o[k].iflas ? 0 : m.o[k].para + MULK.reduce((a, y) => a + (m.sah[y] !== k ? 0 : (m.ipo[y] ? YER[y].f / 2 : YER[y].f) + (m.kat[y] ? m.kat[y] * GRUP[YER[y].g][1] : 0)), 0);

function ode(m, k, n, kime = -1) {
  const o = m.o[k]; if (!n) return;
  if (o.para >= n) { o.para -= n; if (kime >= 0) m.o[kime].para += n; ol(m, { t: kime >= 0 ? 'kira' : 'ode', k, kime, n }); return; }
  if (gucu(m, k) < n) return iflas(m, k, kime); m.borc = { k, n, kime }; m.faz = 'borc'; ol(m, { t: 'borc', k, n, kime });
}
function iflas(m, k, kime) {
  const o = m.o[k]; for (const y of MULK) if (m.sah[y] === k) { if (m.kat[y]) o.para += m.kat[y] * GRUP[YER[y].g][1] / 2; m.kat[y] = 0; m.sah[y] = kime; if (kime < 0) m.ipo[y] = 0; }
  if (kime >= 0) { m.o[kime].para += o.para; m.o[kime].cik += o.cik; } o.para = 0; o.iflas = ++m.iflasSira || (m.iflasSira = 1); m.borc = null; m.cift = 0; ol(m, { t: 'iflas', k, kime });
  const insan = m.o.filter(x => !x.bot); if (m.o.filter(x => !x.iflas).length < 2 || insan.length && insan.every(x => x.iflas)) son(m); // bütün insanlar battıysa botların oyunu izletilmez
  else m.faz = 'bitir';
}
function son(m) { m.faz = 'bitti'; m.teklif = null; m.soru = null; m.sirala = m.o.map((o, k) => ({ k, s: servet(m, k), i: o.iflas || 99 })).sort((a, b) => b.i - a.i || b.s - a.s).map(({ k, s }) => ({ k, s })); ol(m, { t: 'son', k: m.sirala[0].k }); }
function trafige(m, k) { m.o[k].y = 13; m.o[k].kal = 0; m.cift = 0; ol(m, { t: 'trafik', k }); }
function git(m, k, n) { const o = m.o[k], a = o.y; o.y = (a + n) % 40; ol(m, { t: 'git', k, a, n }); if (a + n >= 40) { o.para += 200; ol(m, { t: 'maas', k, n: 200 }); } kon(m, k); }
function kon(m, k) {
  const o = m.o[k], y = o.y, s = YER[y];
  if (s.t === 'vergi') ode(m, k, s.f); else if (s.t === 'sapak') trafige(m, k);
  else if (s.t === 'kart') { if (!m.deste.length) m.deste = karis(KART.length); const i = m.deste.pop(); ol(m, { t: 'kart', k, i }); KART[i][1](m, k); }
  else if (s.t === 'soru') { if (!m.soruD.length) m.soruD = karis(sehir.soru.length); const i = m.soruD.pop(), q = sehir.soru[i], s4 = karis(4); m.soru = { k, s: q[0], c: s4.map(x => q[x + 1]), d: s4.indexOf(0) }; m.faz = 'soru'; }
  else if (s.f) {
    if (m.sah[y] < 0) { if (o.para >= s.f) m.faz = 'al'; }
    else if (m.sah[y] !== k) { let n = kira(m, y); if (n && o.yarim) { o.yarim--; n = Math.ceil(n / 2); ol(m, { t: 'yarim', k }); } if (n) ode(m, k, n, m.sah[y]); else ol(m, { t: 'bedava', k, y }); }
  }
}
/** Zar sonrası: beklenen iş kalmadıysa çift atana yeniden zar, değilse turu bitirme hakkı */
function sonra(m) { if (['al', 'soru', 'borc', 'bitti'].includes(m.faz)) return; const o = m.o[m.sira]; m.faz = m.cift && !o.iflas && o.kal < 0 ? 'zar' : 'bitir'; }
function siradaki(m) {
  m.cift = 0; m.o[m.sira].yasak = m.o[m.sira].yasak ? m.o[m.sira].yasak - 1 : 0; let k = m.sira;
  do { k = (k + 1) % m.o.length; if (k === m.ilk) { m.tur++; if (m.turSon && m.tur > m.turSon) return son(m); if (m.tur >= 30 && m.tur % 15 === 0) ol(m, { t: 'zam' }); } } while (m.o[k].iflas); m.sira = k; m.faz = 'zar'; ol(m, { t: 'sira', k });
}
/** Şu an kimden hamle bekleniyor */
export const sirada = m => m.faz === 'bitti' ? -1 : m.teklif ? m.teklif.kime : m.sira;
export function teklifHata(m, t) {
  const A = m.o[t.k], Z = m.o[t.kime]; if (!Z || t.k === t.kime || Z.iflas) return 'Bu oyuncuyla takas olmaz'; if (!t.ver.length && !t.al.length) return 'En az bir semt ya da iskele seç';
  for (const [l, s] of [[t.ver, t.k], [t.al, t.kime]]) for (const y of l) { if (m.sah[y] !== s) return 'Mülkün sahibi değişmiş'; if (YER[y].t === 'semt' && grupta(YER[y].g).some(x => m.kat[x])) return 'Binalı renkten semt takas edilmez'; }
  if (t.para > 0 ? A.para < t.para : Z.para < -t.para) return 'Para yetmiyor'; return null;
}
export function hamle(m, k, h) {
  if (!h || m.faz === 'bitti') return 'Oyun bitti'; const o = m.o[k], y = h.y | 0; const tamam = () => { m.no++; return null; };
  if (m.teklif) {
    const t = m.teklif; if (h.t === 'red' && (k === t.kime || k === t.k)) { m.teklif = null; ol(m, { t: 'red', k: t.kime, kime: t.k }); return tamam(); }
    if (k !== t.kime || h.t !== 'kabul') return 'Önce teklif cevaplanacak'; const n = teklifHata(m, t); m.teklif = null; if (n) { ol(m, { t: 'red', k: t.kime, kime: t.k }); m.no++; return n; }
    for (const x of t.ver) m.sah[x] = t.kime; for (const x of t.al) m.sah[x] = t.k; m.o[t.k].para -= t.para; m.o[t.kime].para += t.para; ol(m, { t: 'takas', k: t.k, kime: t.kime }); return tamam();
  }
  if (k !== m.sira) return 'Sıra sende değil';
  if (h.t === 'yik') { if (!yikilir(m, k, y)) return 'Önce aynı renkteki daha yüksek binayı sat'; m.kat[y]--; o.para += GRUP[YER[y].g][1] / 2; ol(m, { t: 'yik', k, y }); return borcBak(m), tamam(); }
  if (h.t === 'ipotek') { if (!ipotekli(m, k, y)) return m.ipo[y] ? 'Zaten ipotekli' : 'Önce bu renkteki binaları sat'; m.ipo[y] = 1; o.para += YER[y].f / 2; ol(m, { t: 'ipotek', k, y }); return borcBak(m), tamam(); }
  if (h.t === 'iflas' && m.faz === 'borc') { iflas(m, k, m.borc.kime); return tamam(); }
  if (m.faz === 'zar' || m.faz === 'bitir') {
    if (h.t === 'coz') { if (m.sah[y] !== k || !m.ipo[y]) return 'İpotekli değil'; if (o.para < cozBedeli(y)) return 'Paran yetmiyor'; o.para -= cozBedeli(y); m.ipo[y] = 0; ol(m, { t: 'coz', k, y }); return tamam(); }
    if (h.t === 'dik') { const n = dikilir(m, k, y); if (n) return n; o.para -= GRUP[YER[y].g][1]; m.kat[y]++; ol(m, { t: 'dik', k, y, n: GRUP[YER[y].g][1] }); return tamam(); }
    if (h.t === 'teklif') {
      const l = a => Array.isArray(a) ? [...new Set(a.map(x => x | 0))].slice(0, 12) : [], t = { k, kime: h.kime | 0, ver: l(h.ver), al: l(h.al), para: Math.round(+h.para || 0) }, n = teklifHata(m, t); if (n) return n;
      const an = m.tur + ':' + k; if ((m.denedi[an] || 0) >= 3) return 'Bu tur yeterince teklif yaptın'; m.denedi = { [an]: (m.denedi[an] || 0) + 1, son: m.denedi.son || {} }; m.teklif = t; ol(m, { t: 'teklif', k, kime: t.kime }); return tamam();
    }
  }
  if (m.faz === 'zar') {
    if (o.kal >= 0 && (h.t === 'cezaode' || h.t === 'cikkart')) { if (h.t === 'cikkart') { if (!o.cik) return 'Vapur kartın yok'; o.cik--; } else { if (o.para < 50) return 'Paran yetmiyor'; o.para -= 50; ol(m, { t: 'ode', k, n: 50, kime: -1 }); } o.kal = -1; ol(m, { t: 'cikti', k }); return tamam(); }
    if (h.t !== 'zar') return 'Önce zar at'; const a = 1 + Math.floor(r() * 6), b = 1 + Math.floor(r() * 6), c = a === b; m.zar = [a, b]; ol(m, { t: 'zar', k, a, b });
    if (o.kal >= 0) { if (!c && ++o.kal < 3) { ol(m, { t: 'kaldi', k }); m.faz = 'bitir'; return tamam(); } o.kal = -1; m.cift = 0; ol(m, { t: 'cikti', k }); if (!c) { m.faz = 'bitir'; o.para -= Math.min(50, o.para); } }
    else m.cift = c ? m.cift + 1 : 0;
    if (m.cift === 3) trafige(m, k); else { m.faz = 'gidiyor'; git(m, k, a + b); } sonra(m); return tamam();
  }
  if (m.faz === 'al') { if (h.t === 'al') { const s = YER[o.y]; if (o.para < s.f) return 'Paran yetmiyor'; o.para -= s.f; m.sah[o.y] = k; ol(m, { t: 'al', k, y: o.y, n: s.f }); } else if (h.t === 'gec') ol(m, { t: 'gec', k, y: o.y }); else return 'Al ya da geç'; m.faz = ''; sonra(m); return tamam(); }
  if (m.faz === 'soru') { if (h.t !== 'cevap') return 'Önce soruyu cevapla'; const s = m.soru, d = h.i === s.d; m.soru = null; ol(m, { t: 'cevap', k, d: d ? 1 : 0, c: s.c[s.d] }); if (d) { o.yarim++; ver(m, k, 100); } m.faz = ''; sonra(m); return tamam(); }
  if (m.faz === 'borc') return 'Önce borcunu ödemek için bir şey sat ya da ipotek et';
  if (m.faz === 'bitir') { if (h.t !== 'bitir') return 'Turunu bitir'; siradaki(m); return tamam(); }
  return 'Bilinmeyen hamle';
}
function borcBak(m) { const b = m.borc; if (!b || m.faz !== 'borc' || m.o[b.k].para < b.n) return; m.borc = null; m.faz = ''; ode(m, b.k, b.n, b.kime); sonra(m); }
export function gorunum(m, k) {
  const { o, soru, deste, soruD, denedi, ...v } = m; return { ...v, ben: k, o: o.map(({ id, ...x }) => x), soru: soru ? { k: soru.k, s: soru.s, c: soru.c } : null, servet: o.map((_, i) => servet(m, i)) };
}
// ---- bot
const sahip = (m, k, g) => grupta(g).filter(y => m.sah[y] === k).length;
function degeri(m, k, y) { // mülkün bu oyuncu için değeri
  const s = YER[y]; let d = m.ipo[y] ? s.f * .5 : s.f; if (s.t === 'iskele') return d * (1 + .2 * MULK.filter(x => YER[x].t === 'iskele' && m.sah[x] === k && x !== y).length);
  const g = grupta(s.g), b = g.filter(x => x !== y && m.sah[x] === k).length; return d * (b === g.length - 1 ? 2.4 : b ? 1.3 : 1);
}
const toplam = (m, k, l) => l.reduce((a, y) => a + degeri(m, k, y), 0);
export function teklifDegeri(m, t, k) { // k teklifi alan taraf: kazancı eksi kaybı eksi karşıya verdiği koz
  const ben = k === t.kime, gelen = ben ? t.ver : t.al, giden = ben ? t.al : t.ver, p = ben ? t.para : -t.para, diger = ben ? t.k : t.kime; const koz = toplam(m, diger, giden) - giden.reduce((a, y) => a + YER[y].f, 0);
  const s = m.sah.slice(); for (const y of giden) m.sah[y] = diger; for (const y of gelen) m.sah[y] = k; const kazanc = toplam(m, k, gelen), once = s; m.sah = once; return kazanc + p - toplam(m, k, giden) - Math.max(0, koz) * .35;
}
function botTeklif(m, k, sev) {
  const so = m.denedi.son ||= {}, o = m.o[k]; if (sev === 1 || r() > .5) return null; const ad = [];
  for (let g = 0; g < 8; g++) { const l = grupta(g), e = l.filter(y => m.sah[y] !== k); if (e.length !== 1 || l.some(y => m.kat[y])) continue; const y = e[0], z = m.sah[y]; if (z < 0 || (so[k + ':' + y] || -9) > m.tur - 4) continue; ad.push([y, z]); }
  if (!ad.length) return null; const [y, z] = sec(ad); so[k + ':' + y] = m.tur;
  const uy = MULK.filter(x => m.sah[x] === k && YER[x].g !== YER[y].g && !(YER[x].t === 'semt' && (tamGrup(m, k, YER[x].g) || grupta(YER[x].g).some(q => m.kat[q]))) && (YER[x].t === 'iskele' || sahip(m, z, YER[x].g))).sort((a, b) => degeri(m, z, b) - degeri(m, z, a));
  for (const ver of [[], uy.slice(0, 1)]) for (const c of [1.3, 1.7, 2.2]) { const t = { k, kime: z, ver, al: [y], para: Math.max(0, yuv(YER[y].f * c - toplam(m, z, ver) * .7)) }; if (t.para > o.para - 120) continue; if (!teklifHata(m, t) && teklifDegeri(m, t, z) >= 0 && teklifDegeri(m, t, k) > 0) return { t: 'teklif', ...t }; }
  return null;
}
function paraBul(m, k) { // borç için: önce tek mülkleri ipotek, sonra bina satışı
  const a = MULK.filter(y => ipotekli(m, k, y)).sort((x, y) => (YER[x].t === 'semt' && tamGrup(m, k, YER[x].g) ? 1 : 0) - (YER[y].t === 'semt' && tamGrup(m, k, YER[y].g) ? 1 : 0) || YER[x].f - YER[y].f); if (a.length) return { t: 'ipotek', y: a[0] };
  const b = MULK.filter(y => yikilir(m, k, y)).sort((x, y) => YER[x].f - YER[y].f); return b.length ? { t: 'yik', y: b[0] } : { t: 'iflas' };
}
export function botHamle(m, k) {
  const o = m.o[k], sev = o.bot || 2; if (m.teklif) return { t: teklifDegeri(m, m.teklif, k) >= (sev === 1 ? -40 : 0) ? 'kabul' : 'red' };
  if (m.faz === 'borc') return paraBul(m, k); if (m.faz === 'soru') return { t: 'cevap', i: r() < [0, .35, .6, .85][sev] ? m.soru.d : Math.floor(r() * 4) };
  const risk = Math.max(0, ...MULK.filter(y => m.sah[y] >= 0 && m.sah[y] !== k).map(y => kira(m, y))), pay = Math.min(500, sev === 1 ? 250 : 80 + risk * (sev === 3 ? .45 : .6));
  if (m.faz === 'al') { const s = YER[o.y], g = s.t === 'semt' ? sahip(m, k, s.g) : 1, blok = s.t === 'semt' && m.o.some((_, i) => i !== k && sahip(m, i, s.g) === grupta(s.g).length - 1); return { t: o.para - s.f >= (g || blok ? 20 : sev === 1 ? 300 : Math.min(pay, 200)) ? 'al' : 'gec' }; }
  const d = MULK.filter(y => dikilir(m, k, y) === null && o.para - GRUP[YER[y].g][1] >= pay).sort((a, b) => m.kat[a] - m.kat[b] || YER[b].f - YER[a].f); if (d.length) return { t: 'dik', y: d[0] };
  const c = MULK.filter(y => m.sah[y] === k && m.ipo[y] && o.para - cozBedeli(y) >= pay + 100); if (c.length) return { t: 'coz', y: c[0] };
  if (m.faz === 'bitir') return botTeklif(m, k, sev) || { t: 'bitir' };
  if (o.kal >= 0) { if (o.cik) return { t: 'cikkart' }; if (m.tur < 12 && o.para > 200) return { t: 'cezaode' }; } return { t: 'zar' };
}
/** Süresi dolan oyuncu için en zararsız hamle */
export const gecistir = (m, k) => m.teklif ? { t: 'red' } : m.faz === 'al' ? { t: 'gec' } : m.faz === 'soru' ? { t: 'cevap', i: -1 } : m.faz === 'borc' ? paraBul(m, k) : m.faz === 'bitir' ? { t: 'bitir' } : { t: 'zar' };
const CANLI = { zar: 1260, kart: 2420, cevap: 1420, al: 670, kira: 870, takas: 920, trafik: 920, iflas: 1220, zam: 1220, ode: 520, ver: 370, maas: 420, dik: 320, gec: 420, kaldi: 720, cikti: 520, borc: 520, teklif: 620, red: 720, yarim: 520, bedava: 420 };
/** Son çağrıdan beri eklenen olayların ekranda kaç ms süreceği */
export const canli = m => { let t = 0; for (const o of m.olay) if (o.s > (m.beklendi || 0)) t += o.t === 'git' ? 230 + o.n * Math.max(95, 185 - o.n * 4) : CANLI[o.t] || 0; m.beklendi = m.sayac; return t; };
/** Botun düşünme payı */
export const bekle = m => m.teklif ? 1600 : m.faz === 'soru' ? 2200 : m.faz === 'al' ? 650 : 260;
