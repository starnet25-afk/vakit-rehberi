export const $ = (s, k = document) => k.querySelector(s);
/** e('div.kart#x', {onclick}, çocuk…) — yazılar hep textContent olarak girer */
export function e(t, o, ...c) {
  const [, ad, ek = ''] = t.match(/^(\w+)(.*)$/), x = document.createElement(ad);
  for (const p of ek.match(/[.#][\w-]+/g) || []) p[0] === '.' ? x.classList.add(p.slice(1)) : x.id = p.slice(1);
  if (o && (typeof o !== 'object' || o.nodeType || Array.isArray(o))) { c.unshift(o); o = null; }
  for (const k in o || {}) k.startsWith('on') ? x[k] = o[k] : k === 'stil' ? x.style.cssText = o[k] : x.setAttribute(k, o[k]);
  x.append(...c.flat(3).filter(y => y !== null && y !== undefined && y !== false)); return x;
}
export const A = window.Android;
const oku = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch { return d; } };
export const ben = oku('cb_ben', { id: '', ad: '', av: 1 + Math.floor(Math.random() * 8), xp: 0, el: 0, galip: 0, mac: 0, macGalip: 0, cay: 0, ses: 1, amca: 1, sev: 2, puan: 20, tur: 0, oyun: 'yar', oto: 1, mod: 'buyuk' });
if (!ben.id) ben.id = Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(36)).join('');
if (!ben.klasik) { ben.klasik = 1; ben.tur = 0; try { const m = JSON.parse(localStorage.getItem('cb_masa_ist')); if (m?.turSon) { m.turSon = m.ayar.tur = 0; localStorage.setItem('cb_masa_ist', JSON.stringify(m)); } } catch { } } // 2.0: varsayılan oyun iflasa kadar
export const yaz = () => localStorage.setItem('cb_ben', JSON.stringify(ben)); yaz();
const UNVAN = [[0, 'Çırak'], [60, 'Kalfa'], [180, 'Usta'], [400, 'Masa Kurdu'], [800, 'Istaka Beyi'], [1500, 'Mahallenin Âlimi'], [3000, 'Kahvenin Ağası']];
export function unvan(xp) { let i = 0; while (UNVAN[i + 1] && xp >= UNVAN[i + 1][0]) i++; const s = UNVAN[i + 1]; return { ad: UNVAN[i][1], yuzde: s ? Math.round(100 * (xp - UNVAN[i][0]) / (s[0] - UNVAN[i][0])) : 100, kalan: s ? s[0] - xp : 0, sonraki: s?.[1] }; }
/** Kişinin kendi resmi: yalnız küçük JPEG'in harfleri; başka her şey yok sayılır */
export const resimMi = f => typeof f === 'string' && f.length <= 24000 && /^\/9j\/[A-Za-z0-9+/=]+$/.test(f);
export const yuz = (i, b = 44, f = '') => e('span.yuz', { stil: `width:${b}px;height:${b}px;` + (resimMi(f) ? `background:url(data:image/jpeg;base64,${f}) center/cover` : `background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`) });
let bz; export function bildir(m) { const b = $('#bildir'); b.textContent = m; b.classList.add('ac'); clearTimeout(bz); bz = setTimeout(() => b.classList.remove('ac'), 2600); }
export function pencere(baslik, ...ic) { kapat(); const ac = Date.now(), k = e('div.perde', { onclick: v => { if (v.target === k && !k.dataset.kal && Date.now() - ac > 400) kapat(); } }, e('div.pencere', e('h2', baslik), ...ic)); $('#ust').append(k); return k; }
export const kapat = () => { const a = $('#ust .perde'); a?.remove(); return !!a; };
// ---- ses: dosyasız, WebAudio
let ac; /** Kilidi açılmamışsa (henüz dokunulmadıysa) boş döner */
export const sesAc = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); return ac.state === 'running' ? ac : Promise.race([ac.resume().then(() => ac), new Promise(r => setTimeout(r, 900))]).catch(() => null); };
addEventListener('pointerdown', () => { try { sesAc(); } catch { } }, { passive: true });
const ton = (f, z, s, v = .2, t = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = t; o.frequency.value = f; g.gain.setValueAtTime(0, ac.currentTime + z); g.gain.linearRampToValueAtTime(v, ac.currentTime + z + .006); g.gain.exponentialRampToValueAtTime(.0008, ac.currentTime + z + s); o.connect(g).connect(ac.destination); o.start(ac.currentTime + z); o.stop(ac.currentTime + z + s + .02); };
const tik = (z, f, v) => { const n = ac.sampleRate * .06 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = 1.6; g.gain.value = v; s.connect(q).connect(g).connect(ac.destination); s.start(ac.currentTime + z); };
const SES = { at: () => { tik(0, 1900, 1.1); ton(240, 0, .07, .16, 'triangle'); }, cek: () => tik(0, 3100, .6), koy: () => tik(0, 2500, .5), sira: () => { ton(880, 0, .16, .12); ton(1175, .09, .22, .12); }, az: () => ton(1400, 0, .05, .1, 'square'), dagit: () => { for (let i = 0; i < 9; i++) tik(i * .06, 1700 + Math.random() * 1400, .6); }, kazan: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, i * .12, .5, .16, 'triangle')), kayip: () => [392, 330, 262].forEach((f, i) => ton(f, i * .17, .4, .13, 'triangle')), zar: () => { for (let i = 0; i < 6; i++) tik(i * .07 + Math.random() * .03, 900 + Math.random() * 900, .9); }, zar1: () => { tik(0, 700 + Math.random() * 300, 1.2); tik(.05, 1100, .7); }, adim: () => tik(0, 1300, .35), para: () => { ton(1900, 0, .12, .09); ton(2500, .07, .2, .09); }, dogru: () => { ton(784, 0, .14, .16, 'triangle'); ton(1175, .09, .3, .16, 'triangle'); }, yanlis: () => { ton(196, 0, .2, .16, 'sawtooth'); ton(147, .14, .32, .14, 'sawtooth'); }, fitil: () => { tik(0, 900, .5); tik(.31, 700, .35); }, patla: () => { for (let i = 0; i < 9; i++) tik(i * .035, 260 + Math.random() * 500, 1.6 - i * .14); ton(70, 0, .7, .5, 'sine'); }, cay: () => { ton(2350, 0, .5, .09); ton(3100, .12, .6, .07); } };
export const cal = a => { if (!ben.ses) return; try { sesAc(); SES[a](); } catch { } };
/** Bilardo sesleri: 0 top topa, 1 ıstaka, 2 cep, 3 bant */
export const carp = (g, t) => { if (!ben.ses) return; try { sesAc(); if (t === 2) { tik(0, 420, g); tik(.07, 300, g * .8); } else tik(0, [2900, 1500, 0, 480][t], (t === 3 ? .5 : .9) * g + .08); } catch { } };
export { soyle, lafSoyle } from './konus.js';
