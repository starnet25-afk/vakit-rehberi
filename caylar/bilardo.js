// Bilardo: fizik, kurallar, bot. Masa 200x100 birim. Fizikte yalnız + - * / ve karekök var: her telefonda aynı vuruş aynı sonucu verir.
export const EN = 200, BOY = 100, DT = 1 / 300, SON = 6600, AD = { a: 'Amerikan', 3: '3 top', 4: '4 top' }, CEPLER = [[0, 0], [100, -2.5], [200, 0], [0, 100], [100, 102.5], [200, 100]];
const KAY = 105, YUV = 9.5, E = .96, BE = .84, AZ = 7, KOSE = [[AZ, 0], [95, 0], [105, 0], [EN - AZ, 0], [AZ, BOY], [95, BOY], [105, BOY], [EN - AZ, BOY], [0, AZ], [0, BOY - AZ], [EN, AZ], [EN, BOY - AZ]], r = Math.random, kok = Math.sqrt;
export const capi = mod => mod === 'a' ? 2.8 : 3.1;
/** top: [{x, y, ic}]; adim() bir zaman dilimi ilerletir, olan biteni listeye yazar: [tür, i, j, şiddet] */
export class Sim {
  constructor(top, mod) { this.R = capi(mod); this.cep = mod === 'a'; this.t = top.map(a => ({ x: a.x, y: a.y, vx: 0, vy: 0, wx: 0, wy: 0, s: 0, ic: !!a.ic, h: false })); this.n = 0; }
  vur(i, { dx, dy, v, ust = 0, yan = 0 }) { const b = this.t[i]; b.vx = dx * v; b.vy = dy * v; b.wx = b.vx * ust * 1.3; b.wy = b.vy * ust * 1.3; b.s = yan * v * .5; b.h = true; }
  sek(b, nx, ny, l, i) { const vn = b.vx * nx + b.vy * ny; if (vn >= 0) return; b.vx -= (1 + BE) * vn * nx; b.vy -= (1 + BE) * vn * ny; const tx = -ny, ty = nx, vt = b.vx * tx + b.vy * ty, ek = -vt * .04 + b.s * -.3; b.vx += tx * ek; b.vy += ty * ek; b.s *= .6; b.wx = b.vx * .8; b.wy = b.vy * .8; l.push(['bant', i, 0, -vn]); }
  adim(l = []) {
    const t = this.t, R = this.R, N = t.length; let hrk = false; this.n++;
    for (let i = 0; i < N; i++) {
      const b = t[i]; if (b.ic || !b.h) continue; const ux = b.vx - b.wx, uy = b.vy - b.wy, U = kok(ux * ux + uy * uy), d = KAY * DT; if (U > 3.5 * d) { const a = d / U; b.vx -= ux * a; b.vy -= uy * a; b.wx += 2.5 * ux * a; b.wy += 2.5 * uy * a; } else { b.vx = b.wx = (5 * b.vx + 2 * b.wx) / 7; b.vy = b.wy = (5 * b.vy + 2 * b.wy) / 7; const V = kok(b.vx * b.vx + b.vy * b.vy), f = (V < 5 ? YUV * 1.7 : YUV) * DT; if (V <= f) { b.vx = b.vy = b.wx = b.wy = b.s = 0; b.h = false; continue; } const k = 1 - f / V; b.vx *= k; b.vy *= k; b.wx = b.vx; b.wy = b.vy; }
      b.s *= .9988; b.x += b.vx * DT; b.y += b.vy * DT; hrk = true;
    }
    for (let i = 0; i < N; i++) { const a = t[i]; if (a.ic) continue; for (let j = i + 1; j < N; j++) { const b = t[j]; if (b.ic || !a.h && !b.h) continue; const dx = b.x - a.x, dy = b.y - a.y; if (dx > 2 * R || dx < -2 * R) continue; const q = dx * dx + dy * dy; if (q >= 4 * R * R || q === 0) continue; const D = kok(q), nx = dx / D, ny = dy / D, vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny, p = (2 * R - D) / 2 + 1e-4; a.x -= nx * p; a.y -= ny * p; b.x += nx * p; b.y += ny * p; if (vn > 0) { const J = vn * (1 + E) / 2; a.vx -= J * nx; a.vy -= J * ny; b.vx += J * nx; b.vy += J * ny; a.h = b.h = true; if (vn > .4) l.push(['top', i, j, vn]); } } }
    for (let i = 0; i < N; i++) {
      const b = t[i]; if (b.ic || !b.h) continue; const c = this.cep;
      if (c) { let g = -1; for (let k = 0; k < 6; k++) { const dx = b.x - CEPLER[k][0], dy = b.y - CEPLER[k][1]; if (dx * dx + dy * dy < 25) { g = k; break; } } if (g < 0 && (b.x < -1 || b.x > EN + 1 || b.y < -1.5 || b.y > BOY + 1.5)) g = (b.x < 66 ? 0 : b.x > 134 ? 2 : 1) + (b.y > 50 ? 3 : 0); if (g >= 0) { l.push(['cep', i, g, kok(b.vx * b.vx + b.vy * b.vy)]); b.ic = true; b.h = false; b.vx = b.vy = 0; continue; } }
      const yy = !c || b.y > AZ && b.y < BOY - AZ, xx = !c || b.x > AZ && b.x < 95 || b.x > 105 && b.x < EN - AZ;
      if (yy) { if (b.x < R) { b.x = R; this.sek(b, 1, 0, l, i); } else if (b.x > EN - R) { b.x = EN - R; this.sek(b, -1, 0, l, i); } } if (xx) { if (b.y < R) { b.y = R; this.sek(b, 0, 1, l, i); } else if (b.y > BOY - R) { b.y = BOY - R; this.sek(b, 0, -1, l, i); } }
      if (c && (!xx || !yy)) for (const [kx, ky] of KOSE) { const dx = b.x - kx, dy = b.y - ky, q = dx * dx + dy * dy; if (q < R * R && q > 0) { const D = kok(q); b.x = kx + dx / D * R; b.y = ky + dy / D * R; this.sek(b, dx / D, dy / D, l, i); } }
    }
    return hrk;
  }
  sonuna(sin = SON) { const l = []; while (this.n < sin && this.adim(l)); return l; }
}
/** Nişan çizgisi: ilk değilecek top ya da bant */
export function nisan(top, i, dx, dy, mod) {
  const R = capi(mod), b = top[i]; let u = 1e9, k = -1; top.forEach((a, j) => { if (j === i || a.ic) return; const x = a.x - b.x, y = a.y - b.y, p = x * dx + y * dy, d = x * x + y * y - p * p; if (p <= 0 || d >= 4 * R * R) return; const q = p - kok(4 * R * R - d); if (q < u) { u = Math.max(0, q); k = j; } });
  const bx = dx > 0 ? (EN - R - b.x) / dx : dx < 0 ? (R - b.x) / dx : 1e9, by = dy > 0 ? (BOY - R - b.y) / dy : dy < 0 ? (R - b.y) / dy : 1e9, c = Math.min(bx, by); if (c < u) return { x: b.x + dx * c, y: b.y + dy * c, k: -1 };
  const x = b.x + dx * u, y = b.y + dy * u, nx = (top[k].x - x) / (2 * R), ny = (top[k].y - y) / (2 * R), p = dx * nx + dy * ny; return { x, y, k, nx, ny, tx: dx - p * nx, ty: dy - p * ny };
}
// ---- kurallar
const diz = mod => {
  if (mod === '3') return [{ x: 50, y: 66 }, { x: 50, y: 50 }, { x: 150, y: 50 }]; if (mod === '4') return [{ x: 25, y: 62 }, { x: 175, y: 38 }, { x: 50, y: 50 }, { x: 150, y: 50 }];
  const t = [{ x: 50, y: 50 }], yer = [], d = 2.8 * 2 + .06; for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) yer.push([146 + i * d * .8661, 50 + (j - i / 2) * d]); const kar = a => a.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), du = kar([1, 2, 3, 4, 5, 6, 7]), ci = kar([9, 10, 11, 12, 13, 14, 15]), n = Array(15).fill(0); n[4] = 8; const ters = r() < .5; n[10] = ters ? du.pop() : ci.pop(); n[14] = ters ? ci.pop() : du.pop(); const kal = kar([...du, ...ci]); for (let i = 0; i < 15; i++) if (!n[i]) n[i] = kal.pop(); for (let k = 1; k < 16; k++) { const y = yer[n.indexOf(k)]; t.push({ x: y[0] + (r() - .5) * .03, y: y[1] + (r() - .5) * .03 }); } return t;
};
export function masaKur(koltuk, { bmod = 'a', bhed = 10 } = {}) { let o = koltuk.filter(x => !x.bot); if (o.length < 2) o = koltuk.slice(0, 2); const m = { o: o.map(x => ({ ...x })), mod: AD[bmod] ? bmod : 'a', hedef: bhed, el: 0, sayac: 0, dizi: o.map((_, k) => k) }; return elKur(m, [0, 1], r() < .5 ? 0 : 1); }
function elKur(m, p, bas) { Object.assign(m, { p, bas, s: bas, top: diz(m.mod).map(a => ({ ...a, ic: 0 })), el: m.el + 1, faz: 'oyun', puan: [0, 0], seri: 0, enSeri: [0, 0], grup: [0, 0], acilis: true, serbest: m.mod === 'a' ? 2 : 0, sonuc: null, vurus: 0, olay: { t: 'bas' } }); m.sayac++; return m; }
export const sirada = m => m.faz === 'bitti' ? -1 : m.p[m.s];
/** Sırası gelenin vuracağı top */
export const isteka = m => m.mod === 'a' ? 0 : m.s;
const turu = i => i === 8 ? 3 : i > 8 ? 2 : 1;
/** Bu oyuncunun şu an değmesi gereken toplar */
export const hedefler = (m, s = m.s) => { const l = m.top.map((t, i) => i && !t.ic ? i : 0).filter(Boolean); if (m.mod !== 'a') return m.top.map((_, i) => i).filter(i => i !== s && (m.mod === '3' || i > 1)); if (!m.grup[s]) return l.filter(i => i !== 8); const b = l.filter(i => turu(i) === m.grup[s]); return b.length ? b : [8]; };
export const koyulur = (m, x, y) => { const R = capi(m.mod); return x >= R && x <= (m.serbest === 2 ? 50 : EN - R) && y >= R && y <= BOY - R && m.top.every((t, i) => !i || t.ic || (t.x - x) ** 2 + (t.y - y) ** 2 > 4 * R * R + .01); };
const bitir = (m, s, n) => { m.faz = 'bitti'; m.sonuc = { k: m.p[s], n }; const o = m.o[m.p[s]]; o.g = (o.g || 0) + 1; };
/** Vuruşun sayı, faul ve girenlerini çıkarır */
function incele(m, l, c) { const g = [], de = new Set(); let ilk = -1, bant = 0, say = 0, uc = -1; for (const [t, i, j] of l) { if (t === 'cep') g.push(i); else if (t === 'bant' && i === c) bant++; else if (t === 'top' && (i === c || j === c)) { const d = i === c ? j : i; if (ilk < 0) ilk = d; if (!de.has(d)) { de.add(d); if (m.mod === '3' && de.size === 2) uc = bant; } } } if (m.mod === '3' && de.size > 1) say = 1; if (m.mod === '4' && de.has(2) && de.has(3)) say = de.size > 2 ? 2 : 1; return { g, ilk, say, bant: uc }; }
export function hamle(m, k, h) {
  if (m.faz !== 'oyun') return 'Oyun bitti'; const s = m.p.indexOf(k); if (s < 0) return 'Bu oyunu izliyorsun, sıradaki oyunda oynarsın';
  if (h.t === 'pes') { m.olay = { t: 'pes', k }; m.sayac++; bitir(m, 1 - s, 'pes'); return null; } if (m.s !== s) return 'Sıra rakibinde';
  if (h.t === 'gec') { m.olay = { t: 'sure', k }; m.sayac++; m.seri = 0; m.s = 1 - s; if (m.mod === 'a' && !m.acilis) m.serbest = 1; return null; }
  if (h.t !== 'vur') return null; let { dx, dy, v, ust, yan } = h; if (![dx, dy, v].every(Number.isFinite)) return 'Vuruş anlaşılmadı'; const D = kok(dx * dx + dy * dy); if (D < .001) return 'Önce nişan al'; dx /= D; dy /= D; v = Math.min(440, Math.max(12, v)); ust = Math.max(-1, Math.min(1, +ust || 0)); yan = Math.max(-1, Math.min(1, +yan || 0));
  const c = isteka(m); if (m.serbest && Number.isFinite(h.x)) { if (!koyulur(m, h.x, h.y)) return 'Beyaz buraya konmaz'; m.top[0].x = h.x; m.top[0].y = h.y; m.top[0].ic = 0; }
  const bas = m.top.map(t => ({ ...t })), sm = new Sim(m.top, m.mod); sm.vur(c, { dx, dy, v, ust, yan }); const l = sm.sonuna(), x = incele(m, l, c), he = m.mod === 'a' ? hedefler(m) : null, o = m.olay = { t: 'vur', k, c, bas, dx, dy, v, ust, yan, g: x.g, say: 0, faul: '', ms: Math.round(sm.n * DT * 1000), giris: m.acilis }; m.top = sm.t.map(t => ({ x: t.x, y: t.y, ic: +t.ic })); m.sayac++; m.vurus++; m.serbest = 0; const acilis = m.acilis; m.acilis = false;
  if (m.mod !== 'a') { o.say = x.say; o.bant = x.bant; if (x.say) { m.puan[s] += x.say; m.seri++; m.enSeri[s] = Math.max(m.enSeri[s], m.seri); if (m.puan[s] >= m.hedef) bitir(m, s, 'sayi'); } else { m.seri = 0; m.s = 1 - s; } return null; }
  if (x.g.includes(0)) o.faul = 'beyaz'; else if (x.ilk < 0) o.faul = 'bos'; else if (!he.includes(x.ilk) && !(acilis)) o.faul = 'yanlis'; const ren = x.g.filter(i => i && i !== 8);
  if (x.g.includes(8)) { if (acilis) { const t = m.top[8]; t.ic = 0; t.x = 150; t.y = 50; const R = capi('a'); while (m.top.some((a, i) => i !== 8 && !a.ic && (a.x - t.x) ** 2 + (a.y - t.y) ** 2 < 4 * R * R + .01)) { t.x += 1.3; if (t.x > EN - R) { t.x = 60; t.y += 6; } } o.sekiz = 1; } else { const iyi = !o.faul && he[0] === 8; m.seri = 0; bitir(m, iyi ? s : 1 - s, iyi ? 'sekiz' : 'erken'); return null; } }
  if (!m.grup[s] && !acilis && !o.faul && ren.length) { m.grup[s] = turu(ren[0]); m.grup[1 - s] = 3 - m.grup[s]; o.grup = m.grup[s]; }
  const devam = !o.faul && ren.some(i => !m.grup[s] || turu(i) === m.grup[s]); m.puan = [0, 1].map(j => m.grup[j] ? m.top.filter((t, i) => i && i !== 8 && t.ic && turu(i) === m.grup[j]).length : 0);
  if (o.faul) { m.serbest = 1; if (m.top[0].ic) { m.top[0].ic = 0; m.top[0].x = 50; m.top[0].y = 50; for (let i = 0; i < 90 && !koyulur(m, m.top[0].x, m.top[0].y); i++) { m.top[0].x = 8 + r() * 80; m.top[0].y = 8 + r() * 84; } } } if (devam) { m.seri++; m.enSeri[s] = Math.max(m.enSeri[s], m.seri); } else { m.seri = 0; m.s = 1 - s; } return null;
}
// ---- bot: olası vuruşları aynı fizikle dener, en iyisini seçer, seviyesine göre eli titrer
export function botHamle(m, k) {
  const sev = m.o[k].bot || 2, son = Date.now() + [0, 70, 130, 220][sev], c = isteka(m), R = capi(m.mod), titre = [0, .03, .009, .002][sev] * (m.mod === 'a' ? 1 : 2.4), ver = h => { const a = (r() + r() + r() - 1.5) * titre * 1.4, x = h.dx - h.dy * a, y = h.dy + h.dx * a; return { ...h, t: 'vur', dx: x, dy: y, v: h.v * (1 + (r() - .5) * titre * 4) }; }, dene = h => { const top = h.x !== undefined ? m.top.map((t, i) => i ? t : { x: h.x, y: h.y, ic: 0 }) : m.top, s = new Sim(top, m.mod); s.vur(c, h); const l = s.sonuna(); return [incele(m, l, c), s]; };
  if (m.mod !== 'a') { let iyi = null, p = -1; const b = m.top[c]; for (let i = 0; i < 260 && Date.now() < son; i++) { let dx, dy; if (i % 3) { const a = m.top[hedefler(m)[i % hedefler(m).length]], q = (r() * 2 - 1) * 2 * R * .97, X = a.x - b.x, Y = a.y - b.y, D = kok(X * X + Y * Y); dx = X / D - Y / D * q / D; dy = Y / D + X / D * q / D; const e = kok(dx * dx + dy * dy); dx /= e; dy /= e; } else { const a = r() * 6.2832; dx = Math.cos(a); dy = Math.sin(a); } const h = { dx, dy, v: 75 + r() * 200, ust: sev > 1 ? r() * 2 - 1 : 0, yan: sev > 1 ? r() * 1.4 - .7 : 0 }, [x] = dene(h); if (!x.say && !(p < 0 && x.ilk >= 0)) continue; let n = x.say; if (n && sev > 1) for (const e of [-.006, .006]) n += dene({ ...h, dx: dx - dy * e, dy: dy + dx * e })[0].say * .8; if (n > p) { p = n; iyi = h; } if (p >= [0, 1, 2.4, 2.6][sev]) break; } return ver(iyi || { dx: 1, dy: .1, v: 150, ust: 0, yan: 0 }); }
  if (m.acilis) return ver(kirIs(r() < .5 ? 53 : 47)); const he = hedefler(m), yer = m.serbest ? Array.from({ length: 14 }, () => [R + 2 + r() * (EN - 2 * R - 4), R + 2 + r() * (BOY - 2 * R - 4)]).filter(([x, y]) => koyulur(m, x, y)) : [[m.top[0].x, m.top[0].y]]; const ad = [];
  for (const [bx, by] of yer) for (const i of he) for (const [cx, cy] of CEPLER) { const a = m.top[i], X = cx - a.x, Y = (cy < 0 ? 1 : cy > 100 ? 99 : cy) - a.y, D = kok(X * X + Y * Y), gx = a.x - X / D * 2 * R, gy = a.y - Y / D * 2 * R, dx = gx - bx, dy = gy - by, L = kok(dx * dx + dy * dy), kes = (dx * X + dy * Y) / L / D; if (L < .1 || kes < .18 || gx < R * .7 || gx > EN - R * .7 || gy < R * .7 || gy > BOY - R * .7) continue; const bos = (x0, y0, ux, uy, u, h) => m.top.every((t, j) => { if (!j || j === i || t.ic) return true; const p = (t.x - x0) * ux + (t.y - y0) * uy; if (p < 0 || p > u + R) return true; return (t.x - x0) ** 2 + (t.y - y0) ** 2 - p * p > 4 * R * R * h; }); if (!bos(bx, by, dx / L, dy / L, L, 1) || !bos(a.x, a.y, X / D, Y / D, D, .9)) continue; ad.push({ p: kes * 2 - (L + D) / 160, h: { dx: dx / L, dy: dy / L, v: Math.min(300, 48 + (L + D / Math.max(.3, kes)) * .72), ust: 0, yan: 0, ...(m.serbest ? { x: bx, y: by } : {}) } }); }
  ad.sort((a, b) => b.p - a.p); let iyi = null, p = -99; for (const { h, p: z } of ad.slice(0, 30)) { for (const u of sev === 1 ? [0] : [0, -.7, .6]) { const d = { ...h, ust: u }, [x, s] = dene(d); let n = z * .3; if (x.g.includes(0) || !he.includes(x.ilk)) n -= 6; else if (x.g.includes(8)) n += he[0] === 8 ? 20 : -20; else if (x.g.some(i => he.includes(i))) { n += 4; if (sev > 1) { const b = s.t[0]; let en = 999; for (const i of he) if (!s.t[i].ic) en = Math.min(en, Math.hypot(s.t[i].x - b.x, s.t[i].y - b.y)); n -= en / 120; } } if (n > p) { p = n; iyi = d; } } if (Date.now() > son) break; }
  if (p > 0) return ver(iyi); // sokacak top yok: kurallı değen en zararsız vuruş
  const [bx, by] = yer[0] || [m.top[0].x, m.top[0].y]; for (let i = 0; i < 60 && Date.now() < son + 80; i++) { const a = r() * 6.2832, h = { dx: Math.cos(a), dy: Math.sin(a), v: 55 + r() * 120, ust: 0, yan: 0, ...(m.serbest ? { x: bx, y: by } : {}) }, [x] = dene(h); const n = (he.includes(x.ilk) ? 1 : 0) - (x.g.includes(0) ? 3 : 0) - (x.g.includes(8) && he[0] !== 8 ? 9 : 0) + x.g.filter(i => he.includes(i)).length * 3; if (n > p) { p = n; iyi = h; } if (p > 2) break; } return ver(iyi || { dx: 1, dy: 0, v: 90, ust: 0, yan: 0 });
}
const kirIs = y => { const dx = 146 - 48, dy = 50 - y, D = kok(dx * dx + dy * dy); return { dx: dx / D, dy: dy / D, v: 415, ust: .15, yan: 0, x: 48, y }; };
/** Süresi dolan: sıra karşıya geçer */
export const gecistir = () => ({ t: 'gec' });
export const canli = m => { if (m.beklendi === m.sayac) return 0; m.beklendi = m.sayac; return m.olay.t === 'vur' ? m.olay.ms + 1100 : m.olay.t === 'bas' ? 1500 : 500; };
export const SONUC = { sayi: 'Sayıyı ilk o doldurdu', sekiz: 'Siyah top temiz girdi', erken: 'Siyah top vaktinden önce ya da faulle girdi', pes: 'Rakip pes etti' };
export function yeniEl(m) { const k = m.p.indexOf(m.sonuc.k), kalan = m.p[k], giden = m.p[1 - k]; if (m.o.length < 3) return elKur(m, m.p, 1 - m.bas); m.dizi = [...m.dizi.filter(x => x !== giden), giden]; const y = m.dizi.find(x => x !== kalan && !m.o[x].kopuk) ?? giden; return elKur(m, [kalan, y], 1); }
export function gorunum(m, k) { const { o, dizi, beklendi, ...v } = m; return { ...v, oyun: 'bil', ben: k, yer: m.p.indexOf(k), o: o.map(({ ad, av, bot, kopuk, g }) => ({ ad, av, bot: !!bot, kopuk: !!kopuk, g: g || 0 })) }; }
