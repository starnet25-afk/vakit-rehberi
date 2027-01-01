// Kahveci amcanın ve oyuncuların sesi. Kayıtlar ses/soz.bin içinde art arda mp3; yerleri soz.js'de (dosyanın başında künye etiketi olabilir, yerler sondaki BOY bayta göredir) (arac/sesler.py üretir). Kaydı olmayan söz telefonun sesiyle okunur.
import { ben, A, sesAc } from './ortak.js'; import { YER, SOZ, BOY } from './soz.js';
const HIZ = +new URLSearchParams(location.search).get('hiz') || 1, METIN = new Map();
for (const k in SOZ) SOZ[k].forEach((m, i) => METIN.set(m, k + '_' + i));
let veri; const al = () => veri ||= fetch('ses/soz.bin').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(() => { veri = null; return null; });
setTimeout(() => { if (ben.amca) al(); }, 1500);
const K = { amca: { no: 0, son: 0 }, oyuncu: { no: 0, son: 0 } }; export const calan = []; // calan: test için son sesler
const sus = k => { const c = k.c; if (!c) return; k.c = null; try { c.g.gain.setTargetAtTime(0, c.g.context.currentTime, .03); c.s.stop(c.g.context.currentTime + .15); } catch { } };
async function kayit(ad, k, v = 1) {
  const no = ++k.no, y = YER[ad], n = Date.now(); sus(k); k.son = n + 400 + y[1] / 6; // 48 kbit/sn: bayt / 6 = ms
  const b = await al(); if (!b || no !== k.no) return; const ac = await sesAc(); if (!ac) return; const bas = b.byteLength - BOY + y[0], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = await ac.decodeAudioData(b.slice(bas, bas + y[1])); if (no !== k.no || Date.now() - n > 2500) return;
  g.gain.value = v; s.connect(g).connect(ac.destination); s.start(); k.c = { s, g }; k.son = Date.now() + s.buffer.duration * 1000; calan.push(ad); if (calan.length > 60) calan.shift();
}
/** Amca o an konuşuyor mu: araya giren önemsiz sözler bunu bekler */
export const mesgul = () => Date.now() < K.amca.son;
export function soyle(m) {
  if (!ben.amca) return; const a = METIN.get(m); if (a && YER[a]) { if (A?.soyle) A.soyle(''); else window.speechSynthesis?.cancel(); return void kayit(a, K.amca).catch(() => { }); }
  sus(K.amca); K.amca.no++; K.amca.son = Date.now() + 400 + m.length * 75;
  if (A?.soyle) A.soyle(m); else if (!A && window.speechSynthesis) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(m); u.lang = 'tr-TR'; u.pitch = .75; speechSynthesis.speak(u); } catch { } }
}
/** Oyuncunun lafı kendi sesiyle; amca konuşuyorsa kısa bir süre bekler, uzunsa yalnız balon kalır */
export function lafSoyle(av, i) { const a = `laf${av}_${i}`, b = K.amca.son - Date.now(); if (!ben.amca || !YER[a] || b > 1800) return; setTimeout(() => kayit(a, K.oyuncu, .9).catch(() => { }), Math.max(0, b + 100)); }
const gecen = {};
/** Olaya uygun bir söz seçer; aynı söz arka arkaya gelmez */
export const amca = t => { const a = SOZ[t]; gecen[t] = (gecen[t]?.length ? gecen[t] : a.map((_, i) => i).sort(() => Math.random() - .5)); return a[gecen[t].pop()]; };
export const olur = p => Math.random() < p; export { HIZ };
