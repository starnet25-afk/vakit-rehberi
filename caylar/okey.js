// Düz okey: kurallar, el çözücü, bot. Ekran ve ağ bilmez; durum düz JSON'dur.
// Taş no: renk*13 + (sayı-1) + 52*kopya; 104 ve 105 sahte okey. Renk: 0 kırmızı, 1 sarı, 2 mavi, 3 siyah.
export const SURE = 30;
const rast = Math.random;
export const ham = t => t > 103 ? null : { c: Math.floor((t % 52) / 13), n: t % 13 + 1 };
export const okeyi = g => { const h = ham(g); return { c: h.c, n: h.n % 13 + 1 }; };
/** Taşın eldeki değeri: gerçek okey null (her taşın yerine geçer), sahte okey okeyin sayısı */
export const deger = (t, ok) => { if (t > 103) return ok; const h = ham(t); return h.c === ok.c && h.n === ok.n ? null : h; };
export const karistir = (a, r = rast) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- hedef gruplar: seri (3-5 taş, 12-13-1 olur, 13-1-2 olmaz) ve aynı sayı (3-4 renk)
const HEDEF = [];
for (let c = 0; c < 4; c++) for (let u = 3; u <= 5; u++) for (let a = 1; a + u - 1 <= 14; a++) HEDEF.push(Array.from({ length: u }, (_, i) => c * 13 + (a + i - 1) % 13));
for (let n = 0; n < 13; n++) { HEDEF.push([0, 1, 2, 3].map(c => c * 13 + n)); for (let x = 0; x < 4; x++) HEDEF.push([0, 1, 2, 3].filter(c => c !== x).map(c => c * 13 + n)); }

function say(el, ok) { const s = new Int8Array(52); let j = 0; for (const t of el) { const d = deger(t, ok); if (d) s[d.c * 13 + d.n - 1]++; else j++; } return { s, j }; }

/** 14 taşlık bitişe en yakın bölünme. uzak: değişmesi gereken taş sayısı (0 = el bitti). grup: [hedefler] */
export function coz(el, ok, sinir = 99) {
  const { s, j } = say(el, ok), ad = [];
  for (const h of HEDEF) { let m = 0; for (const k of h) if (s[k]) m++; if (m >= 2) ad.push({ h, m, e: h.length - m }); }
  ad.sort((a, b) => a.e - b.e || b.m - a.m);
  let en = { v: -1, g: [] }; const yol = [];
  // d: kalan grup hakkı, l: kalan taş yeri (toplam 14)
  const ara = (i, d, l, v) => {
    // kalan yere en az kaç grup sığar: boş gruplara tek taş koyulabilir sayılır
    const bos = l === 0 ? 0 : d > 0 && l >= 3 ? 1 : -1;
    if (bos >= 0) { let tek = 0; if (l) { const g = Math.min(d, Math.floor(l / 3)); let kal = 0; for (let k = 0; k < 52; k++) kal += s[k]; tek = Math.min(g, kal); if (l > g * 5) tek = -99; } if (v + tek > en.v) en = { v: v + tek, g: yol.slice() }; }
    if (!d || l < 3) return;
    for (; i < ad.length; i++) {
      const a = ad[i], u = a.h.length; if (u > l || (l - u > 0 && l - u < 3) || l - u > (d - 1) * 5) continue;
      if (v + Math.min(l - a.e, l) <= en.v) break; // kalanların hepsi tam gelse bile yetmez
      let m = 0; for (const k of a.h) if (s[k]) m++; if (m < a.m) continue; // taşı başka grup kullanmış
      const al = a.h.filter(k => s[k]); al.forEach(k => s[k]--); yol.push(a.h);
      ara(i, d - 1, l - u, v + m);
      yol.pop(); al.forEach(k => s[k]++);
    }
  };
  ara(0, 4, 14, 0);
  return { uzak: Math.max(0, 14 - en.v - j), g: en.g };
}
/** Yedi çifte kaç taş uzak */
export function cift(el, ok) { const { s, j } = say(el, ok); let c = 0; for (const x of s) c += x >> 1; return Math.max(0, 7 - Math.min(7, c) - j); }

/** Kesin denetim: 14 taşın tamamı geçerli gruplara bölünüyor mu? 'seri' | 'cift' | null */
export function bittiMi(el, ok) {
  if (el.length !== 14) return null;
  const { s, j } = say(el, ok);
  const goz = new Set();
  const ara = (j) => {
    let k = 0; while (k < 52 && !s[k]) k++;
    if (k === 52) return j === 0;
    const an = s.join('') + j; if (goz.has(an)) return false; goz.add(an);
    for (const h of HEDEF) {
      if (!h.includes(k)) continue; const yok = h.filter(x => !s[x]).length; if (yok > j) continue;
      const al = h.filter(x => s[x]); al.forEach(x => s[x]--); const t = ara(j - yok); al.forEach(x => s[x]++); if (t) return true;
    }
    return false;
  };
  if (ara(j)) return 'seri';
  let tek = 0; for (const x of s) tek += x & 1; if (tek <= j && (j - tek) % 2 === 0) return 'cift';
  return null;
}

/** Istaka dizilişi: [[taş,…],…] gruplar + artanlar. okeyler eksik yerlere konur */
export function diz(el, ok, ciftMi) {
  const kal = el.slice().sort((a, b) => sira(a, ok) - sira(b, ok)), cik = [];
  const al = k => { const i = kal.findIndex(t => { const d = deger(t, ok); return d && d.c * 13 + d.n - 1 === k; }); return i < 0 ? null : kal.splice(i, 1)[0]; };
  if (ciftMi) { for (let k = 0; k < 52; k++) { const n = kal.filter(t => { const d = deger(t, ok); return d && d.c * 13 + d.n - 1 === k; }).length; if (n >= 2) cik.push([al(k), al(k)]); } return { grup: cik, artan: kal }; }
  const g = coz(el, ok).g.slice().sort((a, b) => a.filter(k => !kal.some(t => { const d = deger(t, ok); return d && d.c * 13 + d.n - 1 === k; })).length - b.filter(k => !kal.some(t => { const d = deger(t, ok); return d && d.c * 13 + d.n - 1 === k; })).length);
  for (const h of g) {
    const p = h.map(al), bos = p.filter(x => x === null).length, ok2 = kal.filter(t => !deger(t, ok));
    if (bos && ok2.length >= bos) for (let i = 0; i < p.length; i++) if (p[i] === null) p[i] = kal.splice(kal.indexOf(ok2.shift()), 1)[0];
    const var_ = p.filter(x => x !== null); if (p.length - var_.length > 1 || var_.length < 2) kal.push(...var_); else cik.push(var_);
  }
  return { grup: cik, artan: kal.sort((a, b) => sira(a, ok) - sira(b, ok)) };
}
const sira = (t, ok) => { const d = deger(t, ok); return d ? d.c * 13 + d.n : 99; };

// ---- oyun akışı
/** oyuncular: [{ad, av, bot:0|1|2|3, id}] 4 kişi; bot 0 = insan */
export function masaKur(oyuncular, puan = 20, r = rast) { return elDagit({ o: oyuncular.map(x => ({ ...x, p: puan })), bas: puan, el: 0, ilk: Math.floor(r() * 4), no: 0 }, r); }
export function elDagit(m, r = rast) {
  const d = Array.from({ length: 106 }, (_, i) => i); let i; do { i = Math.floor(r() * 106); } while (i > 103);
  const g = d.splice(i, 1)[0]; karistir(d, r); m.el++; m.no++;
  m.g = g; m.ok = okeyi(g); m.eller = [[], [], [], []]; m.at = [[], [], [], []]; m.sira = m.ilk; m.faz = 'at'; m.son = null; m.gost = null; m.hamle = 0; m.alinan = [[], [], [], []];
  for (let k = 0; k < 4; k++) m.eller[k] = d.splice(0, k === m.ilk ? 15 : 14);
  m.yer = d; m.ilk = (m.ilk + 1) % 4; m.olay = { t: 'dagit' }; return m;
}
const solu = k => (k + 3) % 4;
const esi = (t, g) => t !== g && t < 104 && t % 52 === g % 52;
export const gostergesi = (m, k) => !m.gost && m.faz !== 'bitti' && m.hamle < 8 && m.at[k].length === 0 && m.eller[k].some(t => esi(t, m.g));
/** Hamle uygular; olmazsa neden döner (yazı), olursa null */
export function hamle(m, k, h) {
  if (!h || m.faz === 'bitti') return 'El bitti';
  if (h.t === 'goster') { if (!gostergesi(m, k)) return 'Gösterge sende değil ya da geç kaldın'; m.gost = { k }; m.o.forEach((o, i) => { if (i !== k) o.p -= 1; }); m.no++; m.olay = { t: 'goster', k }; return null; }
  if (k !== m.sira) return 'Sıra sende değil';
  const e = m.eller[k];
  if (h.t === 'cek') {
    if (m.faz !== 'cek') return 'Zaten taş aldın, şimdi bir taş at';
    let t; if (h.sol) { const y = m.at[solu(k)]; if (!y.length) return 'Alınacak taş yok'; t = y.pop(); m.alinan[k].push(t); } else { if (!m.yer.length) return 'Taş kalmadı'; t = m.yer.pop(); }
    e.push(t); m.faz = 'at'; m.no++; m.olay = { t: 'cek', k, sol: !!h.sol, tas: h.sol ? t : undefined }; return null;
  }
  if (m.faz !== 'at') return 'Önce taş çek';
  const i = e.indexOf(h.id); if (i < 0) return 'Bu taş sende yok';
  if (h.t === 'at') {
    e.splice(i, 1); m.at[k].push(h.id); m.hamle++; m.sira = (k + 1) % 4; m.faz = 'cek'; m.no++; m.olay = { t: 'at', k, tas: h.id };
    if (!m.yer.length) bitir(m, null); return null;
  }
  if (h.t === 'bit') {
    const el = e.filter(t => t !== h.id), tur = bittiMi(el, m.ok); if (!tur) return 'Elin henüz bitmiyor';
    m.eller[k] = el; bitir(m, { k, tur, okeyle: deger(h.id, m.ok) === null, tas: h.id }); return null;
  }
  return 'Bilinmeyen hamle';
}
function bitir(m, s) {
  m.faz = 'bitti'; m.no++; m.son = s || { k: -1 }; m.olay = { t: 'bitti', k: m.son.k };
  if (s) { s.dus = 2 * (s.tur === 'cift' ? 2 : 1) * (s.okeyle ? 2 : 1); m.o.forEach((o, i) => { if (i !== s.k) o.p -= s.dus; }); }
  m.macBitti = m.o.some(o => o.p <= 0);
}
/** Oyuncunun görebildiği: başkasının eli ve yerdeki taşlar hiç gönderilmez */
export function gorunum(m, k) {
  const b = m.faz === 'bitti';
  return { no: m.no, el: m.el, g: m.g, ok: m.ok, ben: k, sira: m.sira, faz: m.faz, yer: m.yer.length, elim: m.eller[k], sayi: m.eller.map(e => e.length), at: m.at.map(a => a.slice(-2)), o: m.o.map(({ ad, av, bot, p, kopuk }) => ({ ad, av, bot: bot ? 1 : 0, p, kopuk: kopuk ? 1 : 0 })), bas: m.bas, son: m.son, acik: b && m.son.k >= 0 ? m.eller[m.son.k] : null, gost: m.gost, gosterebilir: gostergesi(m, k), olay: m.olay, macBitti: !!m.macBitti };
}

// ---- bot: yalnız kendi elini, açık atılanları ve göstergeyi kullanır
function ise(t, el, ok) { // taşın eldeki işe yararlığı: yakın komşu ve aynı sayı
  const d = deger(t, ok); if (!d) return 99; let p = 0; const gor = new Set();
  for (const x of el) { if (x === t) continue; const y = deger(x, ok); if (!y) continue; const a = y.c * 13 + y.n; if (gor.has(a)) continue; gor.add(a);
    if (y.c === d.c) { const f = Math.min(Math.abs(y.n - d.n), y.n === 1 ? Math.abs(14 - d.n) : 99, d.n === 1 ? Math.abs(14 - y.n) : 99); if (f === 1) p += 3; else if (f === 2) p += 2; } else if (y.n === d.n) p += 2.5; }
  return p;
}
function atilacak(m, k, el, sev) {
  const ok = m.ok, c0 = cift(el, ok), ciftci = c0 <= 2 && c0 < coz(el, ok).uzak; let en = null; const gor = new Set();
  const sag = m.alinan[(k + 1) % 4].map(t => deger(t, ok)).filter(Boolean);
  for (const t of el) {
    const d = deger(t, ok), an = d ? d.c * 13 + d.n : 0; if (gor.has(an)) continue; gor.add(an); if (!d) continue;
    const kal = el.slice(); kal.splice(kal.indexOf(t), 1);
    let v = ciftci ? cift(kal, ok) * 10 : coz(kal, ok).uzak * 10; v += ise(t, el, ok) * .3;
    if (sev > 2) for (const s of sag) if ((s.c === d.c && Math.abs(s.n - d.n) <= 2) || s.n === d.n) v += .8; // sağdakinin topladığını verme
    if (sev === 1) v += rast() * 9;
    if (!en || v < en.v) en = { v, t };
  }
  return en ? en.t : el[0];
}
export function botHamle(m, k) {
  const sev = m.o[k].bot || 2, el = m.eller[k], ok = m.ok;
  if (gostergesi(m, k) && rast() < (sev === 1 ? .5 : .95)) return { t: 'goster' };
  if (m.faz === 'cek') {
    const y = m.at[solu(k)], t = y[y.length - 1];
    if (t !== undefined) {
      if (deger(t, ok) === null) return { t: 'cek', sol: true };
      const once = Math.min(coz(el, ok).uzak, cift(el, ok)), b = el.concat(t); let sonra = 99; const gor = new Set();
      for (const x of b) { if (gor.has(x % 52)) continue; gor.add(x % 52); const kl = b.slice(); kl.splice(kl.indexOf(x), 1); sonra = Math.min(sonra, coz(kl, ok).uzak, cift(kl, ok)); if (sonra < once) break; }
      if (sonra < once && !(sev === 1 && rast() < .4)) return { t: 'cek', sol: true };
    }
    return { t: 'cek' };
  }
  const aday = el.slice().sort((a, b) => (deger(a, ok) === null ? 0 : 1) - (deger(b, ok) === null ? 0 : 1)), gor = new Set();
  for (const t of aday) { const d = deger(t, ok), an = d ? d.c * 13 + d.n : 0; if (gor.has(an)) continue; gor.add(an); if (bittiMi(el.filter(x => x !== t), ok)) return { t: 'bit', id: t }; }
  return { t: 'at', id: atilacak(m, k, el, sev) };
}
