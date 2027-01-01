// 101: kurallar, el çözücü, bot. Taş numaraları okey.js ile aynı; ekran ve ağ bilmez, durum düz JSON'dur.
import { deger, okeyi, karistir } from './okey.js';
const r = Math.random, sol = k => (k + 3) % 4; export const ESIK = 101;
export const sayisi = (t, ok) => { const d = deger(t, ok); return d ? d.n : 0; };
// ---- perler: {tur:'seri', c, a, t} | {tur:'ayni', n, t} | {tur:'cift', t}; okey, serideki yerinin taşı sayılır
/** Verilen taşlar tek başına geçerli bir per mi? Geçerliyse sıraya dizilmiş per döner */
export function perYap(l, ok, cift) {
  const g = l.filter(t => deger(t, ok)), j = l.filter(t => !deger(t, ok)), d = g.map(t => deger(t, ok)); if (!g.length && !(cift && l.length === 2)) return null;
  if (cift) return l.length === 2 && (g.length < 2 || d[0].c === d[1].c && d[0].n === d[1].n) ? { tur: 'cift', t: l.slice() } : null; if (l.length < 3) return null;
  if (d.every(x => x.n === d[0].n)) { if (l.length > 4 || new Set(d.map(x => x.c)).size < d.length) return null; if (g.length > 1 || l.length === 4) return { tur: 'ayni', n: d[0].n, t: [...g.sort((a, b) => deger(a, ok).c - deger(b, ok).c), ...j] }; }
  if (!d.every(x => x.c === d[0].c) || new Set(d.map(x => x.n)).size < d.length) return null; const s = d.map(x => x.n), en = Math.min(...s), cok = Math.max(...s); if (l.length > 13 || cok - en + 1 > l.length) return null;
  const a = Math.min(en, 14 - l.length), q = j.slice(), t = []; for (let n = a; n < a + l.length; n++) { const i = d.findIndex(x => x.n === n); t.push(i >= 0 ? g[i] : q.shift()); } return { tur: 'seri', c: d[0].c, a, t };
}
export const perPuan = (p, ok) => p.tur === 'seri' ? p.t.length * (2 * p.a + p.t.length - 1) / 2 : p.tur === 'ayni' ? p.n * p.t.length : 0;
/** Taş bu pere işler mi: {yer, al} ya da null. al: yerine geçilen okey */
export function isler(p, t, ok) {
  const d = deger(t, ok), u = p.t.length; if (p.tur === 'cift') return null;
  if (p.tur === 'seri') { if (!d) return p.a + u <= 13 ? { yer: u } : p.a > 1 ? { yer: 0 } : null; if (d.c !== p.c) return null; if (d.n === p.a - 1) return { yer: 0 }; if (d.n === p.a + u) return { yer: u }; const i = d.n - p.a; return i >= 0 && i < u && !deger(p.t[i], ok) ? { yer: i, al: p.t[i] } : null; }
  if (!d) return u < 4 ? { yer: u } : null; if (d.n !== p.n || p.t.some(x => deger(x, ok)?.c === d.c)) return null; if (u < 4) return { yer: p.t.filter(x => deger(x, ok)).length }; const i = p.t.findIndex(x => !deger(x, ok)); return i >= 0 ? { yer: i, al: p.t[i] } : null;
}
/** Eldeki en yüksek puanlı per takımı (kesin çözüm): {puan, g:[[taşlar]], kal:[artanlar]} */
export function enIyi(el, ok) {
  const s = new Int8Array(52), id = Array.from({ length: 52 }, () => []), jl = []; for (const t of el) { const d = deger(t, ok); if (d) { const i = (d.n - 1) * 4 + d.c; s[i]++; id[i].push(t); } else jl.push(t); }
  const M = Array.from({ length: 52 }, () => []); const ek = h => { const v = h.filter(i => s[i]); if (v.length && h.length - v.length <= jl.length) M[v[0]].push(h); };
  for (let c = 0; c < 4; c++) for (let u = 3; u <= 5; u++) for (let a = 0; a + u <= 13; a++) ek(Array.from({ length: u }, (_, i) => (a + i) * 4 + c)); for (let n = 0; n < 13; n++) { ek([0, 1, 2, 3].map(c => n * 4 + c)); for (let x = 0; x < 4; x++) ek([0, 1, 2, 3].filter(c => c !== x).map(c => n * 4 + c)); }
  const bel = new Map(); let sayac = 0; const ara = (k, j) => {
    while (k < 52 && !s[k]) k++; if (k === 52) return { p: 0, n: null }; const an = k + ':' + j + ':' + s.slice(k, k + 24).join('') + (k > 27 ? '' : ':' + s.slice(k + 24).join('')), b = bel.get(an); if (b) return b; if (++sayac > 9000) return { p: 0, n: null };
    s[k]--; const z = ara(k, j); s[k]++; let en = { p: z.p, n: z.n };
    for (const h of M[k]) { let eks = 0, pu = 0; for (const i of h) { if (!s[i]) { eks++; if (i < k) eks += 0; } pu += (i >> 2) + 1; } if (eks > j) continue; const al = h.filter(i => s[i]); if (al[0] !== k) continue; for (const i of al) s[i]--; const q = ara(k, j - eks); for (const i of al) s[i]++; const p = pu + h.length * .01 - eks * .5 + q.p; if (p > en.p) en = { p, n: { h: h.map(i => al.includes(i) ? i : -1), s: q.n } }; }
    bel.set(an, en); return en;
  };
  const g = []; for (let n = ara(0, jl.length).n; n; n = n.s) g.push(n.h.map(i => i < 0 ? jl.pop() : id[i].pop())); // uzun seriler parça parça kalabilir, puanı değişmez
  const kul = new Set(g.flat()); return { puan: g.reduce((a, x) => a + perPuan(perYap(x, ok), ok), 0), g, kal: el.filter(t => !kul.has(t)) };
}
export function ciftler(el, ok) { const k = {}, g = [], kul = new Set(), j = el.filter(t => !deger(t, ok)); for (const t of el) { const d = deger(t, ok); if (d) (k[d.c * 13 + d.n] ||= []).push(t); } for (const a of Object.values(k)) if (a.length > 1) g.push(a.slice(0, 2)); const tek = el.filter(t => deger(t, ok) && !g.flat().includes(t)).sort((a, b) => sayisi(b, ok) - sayisi(a, ok)); while (j.length && tek.length) g.push([tek.shift(), j.pop()]); g.flat().forEach(t => kul.add(t)); return { g, kal: el.filter(t => !kul.has(t)) }; }
// ---- akış
export function masaKur(koltuk, { yel = 3 } = {}) { return dagit({ o: koltuk.map(x => ({ ...x, c: 0 })), elSay: yel, el: 0, ilk: Math.floor(r() * 4), no: 0, tablo: [] }); }
export function dagit(m) {
  const d = Array.from({ length: 106 }, (_, i) => i); let i; do { i = Math.floor(r() * 106); } while (i > 103); const g = d.splice(i, 1)[0]; karistir(d); const ilk = m.ilk;
  Object.assign(m, { g, ok: okeyi(g), eller: [0, 1, 2, 3].map(k => d.splice(0, k === ilk ? 22 : 21)), at: [[], [], [], []], sira: ilk, faz: 'at', per: [], ac: [0, 0, 0, 0], ceza: [0, 0, 0, 0], aldi: null, iade: false, actu: false, son: null, hamle: 0, yer: d, olay: { t: 'dagit' }, macBitti: false }); m.ilk = (ilk + 1) % 4; m.el++; m.no++; return m;
}
export const yeniEl = m => { if (m.macBitti) { m.el = 0; m.tablo = []; m.o.forEach(o => { o.c = 0; }); } return dagit(m); };
/** Yerdeki perlerden birine işler mi: per sırası ya da -1 */
export const islek = (m, t) => m.per.findIndex(p => isler(p, t, m.ok));
export function hamle(m, k, h) {
  if (!h || m.faz === 'bitti') return 'El bitti'; if (k !== m.sira) return 'Sıra sende değil'; const e = m.eller[k], ok = m.ok, bitir_ = o => { m.no++; m.olay = o; return null; };
  if (h.t === 'cek') {
    if (m.faz !== 'cek') return 'Taşını aldın, şimdi bir taş at'; if (h.sol) { if (m.iade) return 'Geri bıraktığın taşı yeniden alamazsın'; const y = m.at[sol(k)]; if (!y.length) return 'Alınacak taş yok'; const t = y.pop(); e.push(t); m.aldi = t; m.faz = 'at'; return bitir_({ t: 'cek', k, sol: true, tas: t }); }
    e.push(m.yer.pop()); m.faz = 'at'; return bitir_({ t: 'cek', k });
  }
  if (m.faz !== 'at') return 'Önce taş çek';
  if (h.t === 'iade') { if (m.aldi === null || !e.includes(m.aldi)) return 'Geri bırakılacak taş yok'; if (m.actu) return 'Açtıktan sonra taş geri bırakılmaz'; e.splice(e.indexOf(m.aldi), 1); m.at[sol(k)].push(m.aldi); m.aldi = null; m.iade = true; m.faz = 'cek'; return bitir_({ t: 'iade', k }); }
  if (h.t === 'ac') {
    if (!Array.isArray(h.g) || !h.g.length || h.g.length > 11) return 'Açılacak per yok'; const hep = h.g.flat(); if (new Set(hep).size !== hep.length || !hep.every(t => e.includes(t))) return 'Bu taşlar elinde değil'; if (hep.length >= e.length) return 'Atmak için bir taş ayır'; const cift = m.ac[k] ? m.ac[k] === 'cift' : h.g.every(g => g.length === 2), p = h.g.map(g => perYap(g, ok, cift)); if (p.some(x => !x)) return m.ac[k] === 'cift' ? 'Çiftten açan yalnız çift açar' : 'Perlerden biri tutmuyor'; const pu = p.reduce((a, x) => a + perPuan(x, ok), 0);
    if (!m.ac[k]) { if (cift ? p.length < 5 : pu < ESIK) return cift ? 'Çiftten açmak için en az 5 çift gerek' : `Açmak için 101 gerek, sende ${pu} var`; m.ac[k] = cift ? 'cift' : 'seri'; m.elden = k; h.ilk = 1; } m.eller[k] = e.filter(t => !hep.includes(t)); for (const x of p) m.per.push({ ...x, k }); m.actu = true; return bitir_({ t: 'ac', k, pu, cift: cift ? 1 : 0, n: p.length, ilk: h.ilk || 0 });
  }
  const i = e.indexOf(h.id); if (i < 0) return 'Bu taş sende yok';
  if (h.t === 'isle') { if (!m.ac[k]) return 'Önce elini açman gerek'; const p = m.per[h.p | 0], x = p && isler(p, h.id, ok); if (!x) return 'Bu taş buraya işlemiyor'; if (x.al === undefined && e.length < 2) return 'Son taşını atarak bitir'; e.splice(i, 1); if (x.al !== undefined) { p.t[x.yer] = h.id; e.push(x.al); } else { p.t.splice(x.yer, 0, h.id); if (p.tur === 'seri' && !x.yer) p.a--; } m.actu = true; return bitir_({ t: 'isle', k, tas: h.id, p: h.p | 0, okey: x.al !== undefined ? 1 : 0 }); }
  if (h.t !== 'at') return 'Bilinmeyen hamle'; if (m.aldi !== null && e.includes(m.aldi)) return 'Yandan aldığın taşı bu tur kullanmalısın, ya da geri bırak'; const son = e.length === 1, okey = !deger(h.id, ok); let cz = ''; if (!son) { if (okey) cz = 'okey'; else if (islek(m, h.id) >= 0) cz = 'islek'; if (cz) m.ceza[k] += 101; }
  e.splice(i, 1); m.at[k].push(h.id); m.hamle++; const el = m.elden === k && m.actu; if (!son) m.elden = -1; m.aldi = null; m.iade = false; m.actu = false; m.olay = { t: 'at', k, tas: h.id, cz }; m.no++; if (son) { elBitti(m, k, okey, el); return null; } m.sira = (k + 1) % 4; m.faz = 'cek'; if (!m.yer.length) elBitti(m, -1); return null;
}
export const elPuani = (l, ok) => l.reduce((a, t) => a + (sayisi(t, ok) || 101), 0);
function elBitti(m, k, okey, elden) { const kat = (okey ? 2 : 1) * (elden ? 2 : 1), y = m.o.map((_, i) => (i === k ? -101 * kat : (m.ac[i] ? elPuani(m.eller[i], m.ok) * (m.ac[i] === 'cift' ? 2 : 1) : 202) * kat) + m.ceza[i]); m.faz = 'bitti'; m.son = { k, kat, okey: !!okey, elden: !!elden, y }; m.tablo.push(y); m.o.forEach((o, i) => { o.c += y[i]; }); m.macBitti = m.el >= m.elSay; m.olay = { t: 'bitti', k }; m.no++; }
export function gorunum(m, k) {
  return { oyun: 'yuz', no: m.no, el: m.el, elSay: m.elSay, g: m.g, ok: m.ok, ben: k, sira: m.sira, faz: m.faz, yer: m.yer.length, elim: m.eller[k], sayi: m.eller.map(e => e.length), at: m.at.map(a => a.slice(-2)), per: m.per, ac: m.ac, ceza: m.ceza, aldi: m.sira === k ? m.aldi : null, iade: m.sira === k && m.aldi !== null && !m.actu, o: m.o.map(({ ad, av, bot, c, kopuk }) => ({ ad, av, bot: bot ? 1 : 0, p: c, kopuk: kopuk ? 1 : 0 })), son: m.son, tablo: m.tablo, olay: m.olay, macBitti: m.macBitti, acik: m.faz === 'bitti' ? m.eller : null };
}
// ---- bot
function atilacak(m, k, sev) {
  const e = m.eller[k], ok = m.ok, b = m.ac[k] === 'cift' ? ciftler(e, ok) : enIyi(e, ok), c = ciftler(e, ok), cifte = !m.ac[k] && c.g.length >= 4 && b.puan < 70, tut = new Set((cifte ? c.g : b.g).flat()); let en = null;
  for (const t of e) { const d = deger(t, ok); let v = 0; if (!d) v = 900; else { if (islek(m, t) >= 0) v += sev === 1 && r() < .15 ? 0 : 500; if (tut.has(t)) v += 60 + d.n; if (t === m.aldi) v += 9999; if (m.ac[k]) v -= d.n * 1.5; else for (const x of e) { if (x === t) continue; const y = deger(x, ok); if (!y) continue; if (y.c === d.c && y.n !== d.n) { const f = Math.abs(y.n - d.n); v += f === 1 ? 5 : f === 2 ? 3 : 0; } else if (y.n === d.n) v += y.c === d.c ? (cifte ? 40 : 0) : 4; } if (!m.ac[k]) v += d.n * .25; } v += r() * (sev === 1 ? 22 : sev === 2 ? 3 : .2); if (!en || v < en.v) en = { v, t }; } return en.t;
}
export function botHamle(m, k) {
  const sev = m.o[k].bot || 2, e = m.eller[k], ok = m.ok, acik = m.ac[k];
  if (m.faz === 'cek') { const y = m.at[sol(k)], t = y[y.length - 1]; if (t !== undefined && !m.iade && !(sev === 1 && r() < .5)) { if (acik) { if (islek(m, t) >= 0 && e.length > 1) return { t: 'cek', sol: true }; if (acik === 'seri') { const b = enIyi([...e, t], ok), a = enIyi(e, ok); if (b.g.flat().includes(t) && b.puan > a.puan && b.kal.length) return { t: 'cek', sol: true }; } } else { const b = enIyi([...e, t], ok); if (b.puan >= ESIK && b.g.flat().includes(t) && b.kal.length) return { t: 'cek', sol: true }; } } return { t: 'cek' }; }
  const sigdir = (g, a) => { const l = g.slice(); while (l.flat().length >= e.length) l.pop(); return l.length >= a ? l : null; };
  if (!acik) { const b = enIyi(e, ok); if (sev === 1 && m.aldi === null && r() < .5) return { t: 'at', id: atilacak(m, k, sev) }; if (b.puan >= ESIK && b.kal.length && (m.aldi === null || b.g.flat().includes(m.aldi))) return { t: 'ac', g: b.g }; const c = ciftler(e, ok); if (m.aldi === null && c.g.length >= (sev === 1 ? 6 : 5)) { const g = sigdir(c.g, 5); if (g) return { t: 'ac', g }; } if (m.aldi !== null) return { t: 'iade' }; }
  else { if (acik === 'seri') { const b = enIyi(e, ok), g = b.g.filter(x => !(sev > 1 && b.kal.length > 3 && x.filter(t => !deger(t, ok)).length > 1)), l = sigdir(g, 1); if (l) return { t: 'ac', g: l }; } else { const g = sigdir(ciftler(e, ok).g, 1); if (g) return { t: 'ac', g }; } if (e.length > 1) for (const t of e.slice().sort((a, b) => sayisi(b, ok) - sayisi(a, ok))) { if (!deger(t, ok) && e.length > 2) continue; const p = islek(m, t); if (p >= 0 && !(e.length === 2 && !deger(t, ok))) return { t: 'isle', id: t, p }; } if (m.aldi !== null && e.includes(m.aldi)) { const p = islek(m, m.aldi); if (p >= 0 && e.length > 1) return { t: 'isle', id: m.aldi, p }; if (!m.actu) return { t: 'iade' }; } }
  return { t: 'at', id: atilacak(m, k, sev) };
}
/** Süresi dolan: çeker ve en zararsız taşı atar */
export function gecistir(m, k) { if (m.aldi !== null && m.eller[k].includes(m.aldi) && !m.actu) hamle(m, k, { t: 'iade' }); if (m.faz === 'cek') hamle(m, k, { t: 'cek' }); if (m.aldi !== null && m.eller[k].includes(m.aldi)) m.aldi = null; hamle(m, k, { t: 'at', id: atilacak(m, k, 3) }); }
