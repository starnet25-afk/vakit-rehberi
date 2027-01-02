// Türkiye fethi: hangi ilçe hangisine komşu? Ortak sınır yaylarından çıkar; deniz ve köprü yolları elle · Designed ByNoKTa
// Sunucu kuralları da aynı listeyi kullanır: değişirse arac/komsu.mjs çalıştırılıp kurallar yeniden yayınlanmalı.
const P2 = n => String(n).padStart(2, '0');
/** Köprü, tünel, vapur; ve haritadaki ufak boşluk yüzünden kaçan gerçek komşular */
const EK = '3409-3437 3410-3429 3419-3437 3422-3419 3412-3419 3400-3422 3400-3424 3400-3426 4104-7701 1700-1706 1708-1710 1706-1709 1700-1709 1704-1707 1008-1016 2704-2706 3524-4500 0619-1404 1013-1014 3405-3416 5201-5206 6105-6111 4701-5600 3414-3907';
export function komsular(V) {
  const K = new Map(), say = new Map(), ekle = (a, b) => { K.get(a).add(b); K.get(b).add(a); };
  for (const [p, , , L] of V.il) L.forEach((d, i) => { const k = P2(p) + P2(i); K.set(k, new Set()); for (const n of d[3].flat()) { const y = n < 0 ? ~n : n; (say.get(y) || say.set(y, []).get(y)).push(k); } });
  for (const l of say.values()) if (l.length === 2 && l[0] !== l[1]) ekle(...l); for (const c of EK.split(' ')) ekle(...c.split('-')); K.yay = say; return K;
}
/** Bir yerin (köy, ilçe, il) ilçeleri */
export const ilceleri = (K, y) => y[0] === 'v' ? [...K.keys()].filter(k => k.startsWith(y.slice(2))) : [y.slice(2, 6)];
