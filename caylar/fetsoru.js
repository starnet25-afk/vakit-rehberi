// Türkiye fethi: bir yerin 10 sorusu. 3'ü o ilden (harita verisinden üretilir), kalanı bankadan; köyden ile zorlaşır · Designed ByNoKTa
import { HAZIR, ZORLAR, karma } from './banka.js'; import { SAYI } from './sayilar.js'; import { GOR } from './gor.js'; import { IL } from './veri.js';
const yap = (k, s, d, y, r) => { const c = karma([d, ...y], r); return { k, s, c, d: c.indexOf(d) }; };
/** Haritadaki ufak boşluk yüzünden kaçan gerçek komşular; sınırı tartışmalı çiftler (Bilecik-Kocaeli) hiç sorulmaz */
const EK = [[34, 39], [47, 56]], ATLA = [11, 41];
export function yerel(T, p, r = Math.random) {
  const H = T.il.filter(i => !(ATLA.includes(p) && ATLA.includes(i[0]) && i[0] !== p)).map(i => { const e = EK.flatMap(c => c.includes(i[0]) ? c.filter(x => x !== i[0]) : []); return [i[0], i[1], [...i[2].filter(k => !(ATLA.includes(i[0]) && ATLA.includes(k))), ...e], i[3]]; }), ben = H.find(i => i[0] === p), ad = ben[1], v = IL.find(i => i.p === p), ilceler = ben[3].map(x => x[0]).filter(x => x !== 'Merkez' && x !== ad), hep = new Set(ben[3].map(x => x[0])), baska = n => { const kom = karma(H.filter(i => ben[2].includes(i[0])), r), uz = karma(H.filter(i => i !== ben && !ben[2].includes(i[0])), r), o = []; for (const i of [...kom, ...uz]) { const a = karma(i[3].map(x => x[0]).filter(x => x !== 'Merkez' && x !== i[1] && !hep.has(x) && !o.includes(x)), r)[0]; if (a) o.push(a); if (o.length === n) break; } return o; };
  const kd = karma(ben[2], r)[0], o = [
    yap(ad, `Hangisi ${ad} ilinin ilçesidir?`, karma(ilceler, r)[0], baska(3), r),
    yap(ad, `Hangisi ${ad} ilinin ilçesi değildir?`, baska(1)[0], karma(ilceler, r).slice(0, 3), r),
    yap(ad, `${ad} ilinin plaka kodu kaçtır?`, String(p).padStart(2, '0'), karma([p - 2, p - 1, p + 1, p + 2, p + 10, p - 10].filter(x => x > 0 && x < 82), r).slice(0, 3).map(x => String(x).padStart(2, '0')), r),
    yap(ad, `${ad} ilinin kaç ilçesi vardır?`, String(ben[3].length), karma([-4, -3, -2, 2, 3, 4, 5].map(x => ben[3].length + x).filter(x => x > 1), r).slice(0, 3).map(String), r),
    ben[2].length && yap(ad, `Hangi il ${ad} iline komşudur?`, H.find(i => i[0] === kd)[1], karma(H.filter(i => i !== ben && !ben[2].includes(i[0])), r).slice(0, 3).map(i => i[1]), r),
    ben[2].length > 2 && yap(ad, `Hangi il ${ad} iline komşu değildir?`, karma(H.filter(i => i !== ben && !ben[2].includes(i[0]) && ben[2].some(k => i[2].includes(k))), r)[0][1], karma(ben[2], r).slice(0, 3).map(k => H.find(i => i[0] === k)[1]), r),
    v && yap(ad, `${ad} hangi coğrafi bölgededir?`, v.b, karma([...new Set(IL.map(i => i.b))].filter(b => b !== v.b), r).slice(0, 3), r)];
  return karma(o.filter(q => q && q.c.length === 4 && q.c.every(Boolean) && new Set(q.c).size === 4), r);
}
export function yerSorulari(T, yer, gor = GOR, r = Math.random, uzak = false) {
  const zor = uzak ? 6 : { k: 2, c: 4, v: 6 }[yer[0]], g = gor, sec = (l, n) => { const t = karma(l.filter(q => !g.has(q[1])), r), o = []; for (const q of t) { if (o.length === n) break; if (o.filter(x => x[0] === q[0]).length < 2) o.push(q); } while (o.length < n) { const q = karma(l, r).find(x => !o.includes(x)); o.push(q); } return o; };
  // en çok iki soru o ilden, yalnız daha önce görülmemişse; ayrıca ülkenin bir ilçesi
  const il = yerel(T, +yer.slice(2, 4), r).filter(q => !g.has(q.s)).slice(0, 2), ic = ilceSor(T, r, g); if (ic && il.length < 2) il.push(ic); const ek = 3 - il.length;
  const b = [...sec(HAZIR.filter(q => !ZORLAR.has(q[1])), 7 - zor + ek), ...sec(HAZIR.filter(q => ZORLAR.has(q[1])), zor)].map(q => yap(q[0], q[1], q[2], q.slice(3), r)); return karma([...b, ...il], r);
}
/** 'Oltu hangi ilimizin ilçesidir?': adı tek olan ilçelerden */
function ilceSor(T, r, g) {
  const say = {}; for (const i of T.il) for (const x of i[3]) say[x[0]] = (say[x[0]] || 0) + 1; const ad = new Set(T.il.map(i => i[1]));
  for (let n = 0; n < 30; n++) { const i = T.il[Math.floor(r() * T.il.length)], x = i[3][Math.floor(r() * i[3].length)][0], s = `${x} hangi ilimizin ilçesidir?`; if (say[x] > 1 || x === 'Merkez' || ad.has(x) || g.has(s)) continue; const kom = karma(T.il.filter(k => i[2].includes(k[0])), r), uz = karma(T.il.filter(k => k !== i && !i[2].includes(k[0])), r); return yap('Türkiye', s, i[1], [...kom, ...uz].slice(0, 3).map(k => k[1]), r); } return null;
}
/** Canlı VS: 3 şıklı + 2 sayı sorusu; sayı soruları 3. ve 5. sırada */
export function vsSorulari(T, yer, r = Math.random) { const b = yerSorulari(T, yer, GOR, r).slice(0, 3), t = SAYI.filter(q => !GOR.has(q[0])), s = karma(t.length > 1 ? t : SAYI, r).slice(0, 2).map(([s, h, b]) => ({ k: 'Sayı sorusu', s, h, b })); return [b[0], b[1], s[0], b[2], s[1]]; }
