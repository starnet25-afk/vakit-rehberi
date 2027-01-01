// Satranç taşlarının ortak biçimi: 3B taş da, düz simge de aynı çizgiden çıkar, böylece her yerde aynı taş görünür.
export const PRO = { // gövde profili: [yarıçap, yükseklik]
  1: [[.3, 0], [.32, .03], [.32, .1], [.27, .15], [.28, .19], [.17, .26], [.115, .44], [.2, .48], [.2, .52], [.12, .55], [.19, .62], [.215, .71], [.19, .8], [.11, .87], [0, .89]],
  2: [[.35, 0], [.37, .03], [.37, .11], [.31, .17], [.32, .22], [.25, .27], [0, .28]],
  3: [[.34, 0], [.36, .03], [.36, .11], [.3, .17], [.31, .22], [.18, .3], [.12, .55], [.22, .59], [.22, .64], [.13, .67], [.21, .78], [.235, .88], [.19, 1.02], [.09, 1.15], [0, 1.18]],
  4: [[.37, 0], [.39, .03], [.39, .12], [.33, .18], [.34, .23], [.25, .31], [.235, .62], [.32, .68], [.34, .72], [.34, .84], [.24, .84], [.24, .76], [0, .76]],
  5: [[.37, 0], [.39, .03], [.39, .12], [.33, .18], [.34, .23], [.2, .34], [.13, .74], [.25, .79], [.25, .84], [.16, .88], [.19, .98], [.34, 1.24], [.28, 1.25], [.2, 1.2], [.13, 1.27], [0, 1.31]],
  6: [[.37, 0], [.4, .03], [.4, .13], [.34, .19], [.35, .24], [.21, .36], [.145, .8], [.27, .85], [.27, .91], [.17, .95], [.2, 1.05], [.29, 1.3], [.24, 1.36], [.12, 1.42], [0, 1.44]],
};
/** At başı; Three Shape ya da Canvas bağlamı alır, ikisinde de aynı komutlar var */
export const atYol = o => { o.moveTo(-.24, .24); o.bezierCurveTo(-.3, .4, -.37, .5, -.34, .66); o.lineTo(-.37, .74); o.quadraticCurveTo(-.35, .8, -.29, .82); o.lineTo(-.29, .92); o.quadraticCurveTo(-.24, .98, -.17, .98); o.lineTo(-.15, 1.07); o.quadraticCurveTo(-.09, 1.1, -.04, 1.09); o.lineTo(.0, 1.27); o.lineTo(.1, 1.1); o.bezierCurveTo(.22, 1.05, .28, .93, .41, .76); o.quadraticCurveTo(.47, .65, .39, .59); o.quadraticCurveTo(.31, .54, .24, .63); o.quadraticCurveTo(.15, .68, .07, .67); o.bezierCurveTo(.07, .54, .26, .45, .24, .24); o.lineTo(-.24, .24); };
const AL = ['#f2b632', '#8a5a08'], RENK = { 1: ['#fffaf0', '#d9c6a0', '#2a1a10'], [-1]: ['#4a4248', '#17131a', '#0b080b'] };
/** c bağlamına p taşını (x orta, y taban) k ölçeğiyle çizer */
export function tasCiz(c, p, x, y, k) {
  const t = Math.abs(p), [a, b, ci] = RENK[Math.sign(p)], q = 1.16; c.save(); c.translate(x, y); c.scale(k, -k); c.lineJoin = c.lineCap = 'round'; const g = c.createLinearGradient(-.35, 0, .4, 0); g.addColorStop(0, a); g.addColorStop(.45, a); g.addColorStop(1, b); const kal = p > 0 ? .055 : .05;
  const dol = (r, s = ci, w = kal) => { c.lineWidth = w * 2; c.strokeStyle = s; c.stroke(); c.fillStyle = r; c.fill(); }, dis = p < 0 ? '#f6e7c8' : ci, top = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); dol(AL[0], ci, .03); }, sus = [];
  if (t === 2) { c.beginPath(); atYol(c); dol(g, dis); c.fillStyle = g; c.fill(); }
  if (t === 4) { for (const u of [-.34, -.1, .14]) { c.beginPath(); c.rect(u * q, .8, .2 * q, .24); dol(g, dis); } }
  if (t === 6) { c.beginPath(); c.rect(-.065, 1.38, .13, .44); c.rect(-.2, 1.53, .4, .13); dol(AL[0], dis); c.fill(); }
  if (t === 5) { for (const [u, v] of [[-.42, 1.5], [-.22, 1.6], [0, 1.64], [.22, 1.6], [.42, 1.5]]) { c.beginPath(); c.moveTo(u * .62 - .09, 1.2); c.lineTo(u, v); c.lineTo(u * .62 + .09, 1.2); dol(g, dis); sus.push([u, v, .075]); } }
  if (t === 3) sus.push([0, 1.23, .075]);
  c.beginPath(); const l = PRO[t]; l.forEach(([r, h], i) => i ? c.lineTo(r * q, h) : c.moveTo(r * q, h)); [...l].reverse().forEach(([r, h]) => c.lineTo(-r * q, h)); c.closePath(); dol(g, dis); if (t === 4) { c.fillStyle = g; for (const u of [-.34, -.1, .14]) c.fillRect(u * q, .78, .2 * q, .2); }
  if (t === 2) { c.beginPath(); atYol(c); c.fillStyle = g; c.fill(); c.beginPath(); c.arc(.13, .9, .042, 0, 7); c.fillStyle = AL[0]; c.fill(); c.lineWidth = .03; c.strokeStyle = ci; c.stroke(); c.beginPath(); c.arc(.37, .69, .022, 0, 7); c.fillStyle = p > 0 ? ci : dis; c.fill(); }
  const serit = (h, w, r, kl) => { c.beginPath(); c.rect(-w * q, h, 2 * w * q, kl); c.fillStyle = r; c.fill(); }; const iz = p > 0 ? '#2a1a1066' : '#f6e7c866'; serit(.14, l[2][0] * .88, iz, .035); if (t === 5) serit(1.06, .225, AL[0], .07); if (t === 6) serit(1.1, .21, AL[0], .08);
  if (t === 3) { c.beginPath(); c.moveTo(.02, .8); c.lineTo(.16, 1.0); c.lineWidth = .06; c.strokeStyle = p > 0 ? ci : dis; c.stroke(); } for (const s of sus) top(...s); c.restore();
}
/** Kare tuvalde tek taş; boy piksel */
export const tasTuval = (p, boy, pay = .06) => { const c = document.createElement('canvas'); c.width = c.height = boy; tasCiz(c.getContext('2d'), p, boy / 2, boy * (1 - pay - .02), boy * (1 - 2 * pay) / 1.92 * ({ 1: 1.3, 2: 1.2, 3: 1.15, 4: 1.25, 5: 1.06, 6: 1 }[Math.abs(p)])); return c; };
const sak = {};
export const tasUrl = p => sak[p] ||= tasTuval(p, 144).toDataURL();
