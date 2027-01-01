// Satranç kuralları ve bot. Taşlar: 1 piyon, 2 at, 3 fil, 4 kale, 5 vezir, 6 şah; siyah eksi. Kare 0 = a8, 63 = h1. Hamle: a | b<<6 | terfi<<12 | tür<<15 (1 geçerken alma, 2 rok, 3 çift adım)
const YON = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]], ic = (s, c) => s >= 0 && s < 8 && c >= 0 && c < 8;
const ISIN = [], ATK = [], KOM = [];
for (let i = 0; i < 64; i++) { const s = i >> 3, c = i & 7; ISIN.push(YON.map(([a, b]) => { const l = []; for (let x = s + a, y = c + b; ic(x, y); x += a, y += b) l.push(x * 8 + y); return l; })); KOM.push(YON.filter(([a, b]) => ic(s + a, c + b)).map(([a, b]) => (s + a) * 8 + c + b)); ATK.push([[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].filter(([a, b]) => ic(s + a, c + b)).map(([a, b]) => (s + a) * 8 + c + b)); }
export const A = h => h & 63, B = h => h >> 6 & 63, P = h => h >> 12 & 7, T = h => h >> 15;
export const bas = () => ({ b: [-4, -2, -3, -5, -6, -3, -2, -4, -1, -1, -1, -1, -1, -1, -1, -1, ...Array(32).fill(0), 1, 1, 1, 1, 1, 1, 1, 1, 4, 2, 3, 5, 6, 3, 2, 4], s: 1, r: 15, e: -1, y: 0 });
export function fen(f) { const [t, s, r, e, y] = f.split(' '), b = []; for (const h of t.replace(/\//g, '')) { if (h > '0' && h < '9') for (let i = 0; i < +h; i++) b.push(0); else { const n = 'pnbrqk'.indexOf(h.toLowerCase()) + 1; b.push(h < 'a' ? n : -n); } } return { b, s: s === 'w' ? 1 : -1, r: [...r].reduce((a, x) => a | ({ K: 1, Q: 2, k: 4, q: 8 }[x] || 0), 0), e: e === '-' ? -1 : (8 - e[1]) * 8 + e.charCodeAt(0) - 97, y: +y || 0 }; }
/** k karesine s tarafı vuruyor mu */
export function vurur(b, k, s) {
  const c = k & 7, p = k + 8 * s; if (p >= 0 && p < 64) { if (c > 0 && b[p - 1] === s) return true; if (c < 7 && b[p + 1] === s) return true; }
  for (const x of ATK[k]) if (b[x] === 2 * s) return true; for (const x of KOM[k]) if (b[x] === 6 * s) return true;
  for (let d = 0; d < 8; d++) for (const x of ISIN[k][d]) { const t = b[x]; if (!t) continue; if (t === 5 * s || t === (d < 4 ? 4 : 3) * s) return true; break; } return false;
}
export const sahta = m => vurur(m.b, m.b.indexOf(6 * m.s), -m.s);
function uret(m, al) { // al: yalnız taş yiyen ve vezir çıkan hamleler
  const { b, s } = m, l = [];
  for (let i = 0; i < 64; i++) {
    const t = b[i] * s; if (t <= 0) continue;
    if (t === 1) {
      const n = i - 8 * s, c = i & 7, son = s > 0 ? n < 8 : n > 55, ek = (x, f = 0) => { if (son) for (const p of al ? [5] : [5, 4, 3, 2]) l.push(i | x << 6 | p << 12); else l.push(i | x << 6 | f << 15); };
      if (!b[n]) { if (!al || son) ek(n); const n2 = n - 8 * s; if (!al && (i >> 3) === (s > 0 ? 6 : 1) && !b[n2]) ek(n2, 3); }
      if (c > 0) { if (b[n - 1] * s < 0) ek(n - 1); else if (n - 1 === m.e) ek(n - 1, 1); } if (c < 7) { if (b[n + 1] * s < 0) ek(n + 1); else if (n + 1 === m.e) ek(n + 1, 1); }
    } else if (t === 2 || t === 6) {
      for (const x of (t === 2 ? ATK : KOM)[i]) if (al ? b[x] * s < 0 : b[x] * s <= 0) l.push(i | x << 6);
      if (t === 6 && !al) { const r = s > 0 ? m.r : m.r >> 2; if (r && !vurur(b, i, -s)) { if (r & 1 && !b[i + 1] && !b[i + 2] && !vurur(b, i + 1, -s)) l.push(i | i + 2 << 6 | 2 << 15); if (r & 2 && !b[i - 1] && !b[i - 2] && !b[i - 3] && !vurur(b, i - 1, -s)) l.push(i | i - 2 << 6 | 2 << 15); } }
    } else for (let d = t === 3 ? 4 : 0; d < (t === 4 ? 4 : 8); d++) for (const x of ISIN[i][d]) { if (b[x] * s > 0) break; if (!al || b[x]) l.push(i | x << 6); if (b[x]) break; }
  } return l;
}
const HAK = Array(64).fill(15); HAK[0] = 7; HAK[4] = 3; HAK[7] = 11; HAK[56] = 13; HAK[60] = 12; HAK[63] = 14;
/** Hamleyi yapar, geri almak için gerekeni döner */
function yap(m, h) {
  const a = A(h), x = B(h), t = T(h), b = m.b, g = [b[x], m.r, m.e, m.y, b[a]]; m.y = b[x] || b[a] === m.s ? 0 : m.y + 1; b[x] = P(h) ? P(h) * m.s : b[a]; b[a] = 0;
  if (t === 1) b[x + 8 * m.s] = 0; else if (t === 2) { if (x > a) { b[x - 1] = b[x + 1]; b[x + 1] = 0; } else { b[x + 1] = b[x - 2]; b[x - 2] = 0; } } m.e = t === 3 ? (a + x) / 2 : -1; m.r &= HAK[a] & HAK[x]; m.s = -m.s; return g;
}
function al(m, h, g) { const a = A(h), x = B(h), t = T(h), b = m.b; m.s = -m.s; b[a] = g[4]; b[x] = g[0]; m.r = g[1]; m.e = g[2]; m.y = g[3]; if (t === 1) b[x + 8 * m.s] = -m.s; else if (t === 2) { if (x > a) { b[x + 1] = b[x - 1]; b[x - 1] = 0; } else { b[x - 2] = b[x + 1]; b[x + 1] = 0; } } }
const gecerli = (m, h) => { const g = yap(m, h), k = m.b.indexOf(-6 * m.s), i = !vurur(m.b, k, m.s); al(m, h, g); return i; };
export const hamleler = m => uret(m).filter(h => gecerli(m, h));
export const perft = (m, n) => { if (!n) return 1; let c = 0; for (const h of hamleler(m)) { const g = yap(m, h); c += perft(m, n - 1); al(m, h, g); } return c; };
// ---- değerlendirme
const DEG = [0, 100, 320, 330, 500, 900, 0], TAB = [null,
  [0, 0, 0, 0, 0, 0, 0, 0, 60, 60, 60, 60, 60, 60, 60, 60, 20, 22, 28, 34, 34, 28, 22, 20, 8, 10, 14, 28, 28, 14, 10, 8, 2, 4, 8, 24, 24, 6, 4, 2, 4, -2, -4, 4, 4, -6, -2, 4, 4, 8, 8, -20, -20, 10, 8, 4, 0, 0, 0, 0, 0, 0, 0, 0],
  [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 8, 0, 0, 0, 0, 8, -10, -20, -10, -12, -10, -10, -12, -10, -20],
  [0, 0, 0, 0, 0, 0, 0, 0, 10, 14, 14, 14, 14, 14, 14, 10, -4, 0, 0, 0, 0, 0, 0, -4, -4, 0, 0, 0, 0, 0, 0, -4, -4, 0, 0, 0, 0, 0, 0, -4, -4, 0, 0, 0, 0, 0, 0, -4, -4, 0, 0, 0, 0, 0, 0, -4, 0, 0, 2, 8, 8, 4, 0, 0],
  [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20]];
const S1 = [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 15, 15, -5, -10, -10, -5, 15, 15, 20, 34, 12, -5, 0, 8, 36, 20];
const S2 = Array.from({ length: 64 }, (_, i) => 30 - 12 * (Math.abs((i >> 3) - 3.5) + Math.abs((i & 7) - 3.5)));
export function deger(m) { // sıradaki oyuncu açısından
  const b = m.b; let n = 0, g = 0, ks = 0, kb = 0, fb = 0, fs = 0;
  for (let i = 0; i < 64; i++) { const t = b[i]; if (!t) continue; if (t > 0) { if (t === 6) kb = i; else { n += DEG[t] + TAB[t][i]; if (t > 1) g += DEG[t]; if (t === 3) fb++; } } else { const u = -t; if (u === 6) ks = i; else { n -= DEG[u] + TAB[u][i ^ 56]; if (u > 1) g += DEG[u]; if (u === 3) fs++; } } }
  const o = Math.min(1, g / 5200); n += o * (S1[kb] - S1[ks ^ 56]) + (1 - o) * (S2[kb] - S2[ks]); if (fb > 1) n += 28; if (fs > 1) n -= 28;
  if (g < 2400 && Math.abs(n) > 250) { const u = Math.max(Math.abs((kb >> 3) - (ks >> 3)), Math.abs((kb & 7) - (ks & 7))), z = n > 0 ? ks : kb; n += Math.sign(n) * ((7 - u) * 9 + 6 * (Math.abs((z >> 3) - 3.5) + Math.abs((z & 7) - 3.5))); } return n * m.s;
}
// ---- arama
let bitis, dur, say; const KATIL = Array.from({ length: 64 }, () => [0, 0]);
const sirala = (m, l, ilk, kt) => { const p = l.map(h => h === ilk ? 1e6 : (m.b[B(h)] ? 1e4 + DEG[Math.abs(m.b[B(h)])] * 10 - DEG[Math.abs(m.b[A(h)])] : kt && (h === kt[0] || h === kt[1]) ? 5e3 : 0) + (P(h) === 5 ? 9e3 : 0)); return l.map((_, i) => i).sort((a, b) => p[b] - p[a]).map(i => l[i]); };
function sakin(m, a, b, n) { if ((++say & 511) === 0 && Date.now() > bitis) dur = true; const d = deger(m); if (d >= b || n > 7) return d; if (d > a) a = d; for (const h of sirala(m, uret(m, true))) { if (d + DEG[Math.abs(m.b[B(h)])] + 200 < a && !P(h)) continue; const g = yap(m, h); if (vurur(m.b, m.b.indexOf(-6 * m.s), m.s)) { al(m, h, g); continue; } const x = -sakin(m, -b, -a, n + 1); al(m, h, g); if (dur) return a; if (x > a) { a = x; if (a >= b) break; } } return a; }
function ara(m, n, a, b, kat) {
  if (dur) return a; const sh = sahta(m); if (sh && kat < 12) n++; if (n <= 0) return sakin(m, a, b, 0); if ((++say & 511) === 0 && Date.now() > bitis) { dur = true; return a; } if (m.y > 99) return 0;
  let v = 0; for (const h of sirala(m, uret(m), 0, KATIL[kat])) { const g = yap(m, h); if (vurur(m.b, m.b.indexOf(-6 * m.s), m.s)) { al(m, h, g); continue; } v++; const gec = v > 5 && n > 2 && !g[0] && !P(h) && !sh; let x = -ara(m, n - 1 - (gec ? 1 : 0), -b, -a, kat + 1); if (gec && x > a) x = -ara(m, n - 1, -b, -a, kat + 1); al(m, h, g); if (dur) return a; if (x > a) { a = x; if (a >= b) { if (!g[0]) { const k = KATIL[kat]; if (k[0] !== h) { k[1] = k[0]; k[0] = h; } } break; } } }
  return v ? a : sh ? -30000 + kat : 0;
}
/** sev 1-3; gecmis: önceki konum anahtarları (tekrar beraberliğini görmek için) */
export function dusun(m0, sev = 2, gecmis = [], ms = [0, 60, 160, 550][sev]) {
  const m = { ...m0, b: m0.b.slice() }, l = hamleler(m); if (!l.length) return 0; if (sev === 1 && Math.random() < .22) return l[Math.floor(Math.random() * l.length)];
  bitis = Date.now() + ms; dur = false; say = 0; for (const k of KATIL) k[0] = k[1] = 0; let sira = sirala(m, l, 0).map(h => ({ h, p: 0 })), iyi = sira[0].h; const son = [0, 1, 2, 9][sev], pay = [0, 130, 45, 8][sev];
  for (let n = 1; n <= son && !dur; n++) { let a = -1e9; const y = []; for (const { h } of sira) { const g = yap(m, h); let x = gecmis.filter(z => z === anahtar(m)).length ? -15 : -ara(m, n - 1, -1e9, sev === 3 ? -a + pay : 1e9, 1); al(m, h, g); if (dur) break; y.push({ h, p: x }); if (x > a) a = x; } if (!dur || y.length && y[0].h === sira[0].h && y.length > 1) { const v = new Set(y.map(z => z.h)); sira = [...y.sort((p, q) => q.p - p.p), ...sira.filter(z => !v.has(z.h))]; iyi = sira[0].h; if (a > 29000) break; } }
  const e = sira[0].p; if (e < 25000) { const u = sira.filter(x => x.p > e - pay); iyi = u[Math.floor(Math.random() * Math.min(u.length, 4))].h; } return iyi;
}
export const anahtar = m => m.b.join() + m.s + m.r + m.e;
const yetmez = b => { const k = b.filter(t => t && Math.abs(t) !== 6).map(Math.abs); return !k.length || k.length === 1 && (k[0] === 2 || k[0] === 3); };
const HRF = ['', '', 'A', 'F', 'K', 'V', 'Ş'], kare = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
// ---- masa: o[] odadaki herkes; yalnız ak ve ka oynar, ötekiler izler
export function masaKur(koltuk, { dk = 0 } = {}) { let o = koltuk.filter(x => !x.bot); if (o.length < 2) o = koltuk.slice(0, 2); const m = { o: o.map(x => ({ ...x })), ayar: { dk }, el: 0, sayac: 0, dizi: o.map((_, k) => k) }; const z = Math.random() < .5 ? 0 : 1; return elKur(m, z, 1 - z); }
function elKur(m, ak, ka) { Object.assign(m, { ak, ka, t: bas(), el: m.el + 1, faz: 'oyun', yazi: [], gec: [], ger: [], son: null, yenen: [], teklif: -1, sonuc: null, olay: { t: 'bas' }, saat: m.ayar.dk ? [m.ayar.dk * 6e4, m.ayar.dk * 6e4] : null, an: Date.now() }); m.sayac++; return m; }
export const sirada = m => m.t.s > 0 ? m.ak : m.ka;
const bitir = (m, k, n) => { m.faz = 'bitti'; m.sonuc = { k, n }; m.teklif = -1; m.o.forEach((o, i) => { if (i === k) o.g = (o.g || 0) + 1; }); };
export const kalanMs = m => m.saat ? Math.max(0, m.saat[m.t.s > 0 ? 0 : 1] - (Date.now() - m.an)) : 0;
export function sureBit(m) { const k = sirada(m); m.saat[m.t.s > 0 ? 0 : 1] = 0; m.olay = { t: 'sure', k }; m.sayac++; bitir(m, k === m.ak ? m.ka : m.ak, 'sure'); }
export function hamle(m, k, h) {
  if (m.faz !== 'oyun') return 'Oyun bitti'; if (k !== m.ak && k !== m.ka) return 'Bu oyunu izliyorsun, sıradaki oyunda oturursun'; const r = k === m.ak ? m.ka : m.ak;
  if (h.t === 'pes') { m.olay = { t: 'pes', k }; m.sayac++; bitir(m, r, 'pes'); return null; }
  if (h.t === 'berabere') { if (m.teklif === r) { m.olay = { t: 'anlas' }; m.sayac++; bitir(m, -1, 'anlasma'); return null; } if (m.teklif === k) return 'Teklifin duruyor'; m.sayac++; const o = m.o[r]; if (o.bot || o.kopuk) { const d = deger(m.t) * (sirada(m) === k ? 1 : -1); if (d > 60 || m.gec.length < 30 && d > -400) { bitir(m, -1, 'anlasma'); m.olay = { t: 'anlas' }; } else m.olay = { t: 'olmaz', k: r }; return null; } m.teklif = k; m.olay = { t: 'teklif', k }; return null; }
  if (h.t === 'olmaz') { if (m.teklif !== r) return null; m.teklif = -1; m.olay = { t: 'olmaz', k }; m.sayac++; return null; }
  if (h.t === 'geri') { const o = m.o[r]; if (!o.bot) return 'Arkadaşınla oynarken hamle geri alınmaz'; let n = sirada(m) === k ? 2 : 1; if (m.ger.length < n) return 'Geri alacak hamle yok'; while (n--) { const g = m.ger.pop(); m.t = g.t; m.yenen = g.yenen; m.son = g.son; m.yazi.pop(); m.gec.pop(); } m.olay = { t: 'geri', k }; m.sayac++; return null; }
  if (h.t !== 'oyna') return null; if (sirada(m) !== k) return 'Sıra rakibinde'; const hm = hamleler(m.t).find(x => A(x) === h.a && B(x) === h.b && (P(x) === (h.p || 0) || P(x) === 5 && !h.p)); if (!hm) return 'Bu taş oraya gidemez';
  if (m.saat) { const i = m.t.s > 0 ? 0 : 1; m.saat[i] = Math.max(0, m.saat[i] - (Date.now() - m.an)) + 2000; m.an = Date.now(); }
  m.ger.push({ t: { ...m.t, b: m.t.b.slice() }, yenen: m.yenen.slice(), son: m.son }); if (m.ger.length > 60) m.ger.shift(); const a = A(hm), b = B(hm), ts = Math.abs(m.t.b[a]), y = T(hm) === 1 ? -m.t.s : m.t.b[b], digit = T(hm) === 2 ? (b > a ? '0-0' : '0-0-0') : HRF[ts] + (y ? (ts === 1 ? 'abcdefgh'[a & 7] : '') + 'x' : '') + kare(b) + (P(hm) ? HRF[P(hm)] : '');
  yap(m.t, hm); if (y) m.yenen.push(y); m.son = [a, b]; if (m.teklif === r) m.teklif = -1; const an = anahtar(m.t); m.gec.push(an); const sh = sahta(m.t), var_ = hamleler(m.t).length; m.yazi.push(digit + (sh ? var_ ? '+' : '#' : '')); m.olay = { t: 'oyna', k, a, b, h: T(hm), p: P(hm), y: Math.abs(y), sh }; m.sayac++;
  if (!var_) bitir(m, sh ? k : -1, sh ? 'mat' : 'pat'); else if (m.gec.filter(x => x === an).length > 2) bitir(m, -1, 'tekrar'); else if (m.t.y > 99) bitir(m, -1, 'elli'); else if (yetmez(m.t.b)) bitir(m, -1, 'yetmez'); return null;
}
export const botHamle = (m, k) => { const h = dusun(m.t, m.o[k].bot || 2, m.gec); return { t: 'oyna', a: A(h), b: B(h), p: P(h) }; };
export const SONUC = { mat: 'Şah mat', pes: 'Rakip pes etti', sure: 'Süre bitti', pat: 'Pat, berabere', tekrar: 'Aynı konum üç kez oldu, berabere', elli: 'Elli hamledir taş alınmadı, berabere', yetmez: 'Mat edecek taş kalmadı, berabere', anlasma: 'Berabere anlaştınız' };
/** Yeni el: iki kişi varsa renkler değişir, fazlaysa kaybeden kalkar sıradaki oturur */
export function yeniEl(m) {
  const { ak, ka, sonuc: s } = m; if (m.o.length < 3) return elKur(m, ka, ak); const kalkan = s.k < 0 ? ak : s.k === ak ? ka : ak, kalan = kalkan === ak ? ka : ak; m.dizi = [...m.dizi.filter(x => x !== kalkan), kalkan]; const yeni = m.dizi.find(x => x !== kalan && !m.o[x].kopuk) ?? kalkan; return elKur(m, yeni, kalan);
}
export function gorunum(m, k) {
  const r = k === m.ak ? 1 : k === m.ka ? -1 : 0, sira = sirada(m) === k && m.faz === 'oyun'; return { oyun: 'sat', ben: k, renk: r, ak: m.ak, ka: m.ka, el: m.el, sayac: m.sayac, faz: m.faz, o: m.o.map(({ ad, av, bot, kopuk, g }) => ({ ad, av, bot: !!bot, kopuk: !!kopuk, g: g || 0 })), b: m.t.b.slice(), s: m.t.s, son: m.son, olay: m.olay, yenen: m.yenen, teklif: m.teklif, sonuc: m.sonuc, yazi: m.yazi.slice(-8), hn: m.yazi.length, sahta: sahta(m.t), gidilir: sira ? hamleler(m.t).map(h => [A(h), B(h), P(h)]) : [], saat: m.saat && m.saat.map((x, i) => m.faz === 'oyun' && i === (m.t.s > 0 ? 0 : 1) ? kalanMs(m) : x), geri: !!m.o[r > 0 ? m.ka : m.ak]?.bot && r !== 0 && m.ger.length > 1 };
}
