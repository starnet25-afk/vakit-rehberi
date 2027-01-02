// Görülen sorular: bütün modlar aynı hafızayı kullanır, son 1400 soru tekrar gelmez (bu cihazda saklanır) · Designed ByNoKTa
const K = 'cb_gor', EN = 1400, iz = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
let L = null; const ac = () => { if (!L) { try { L = new Set(JSON.parse(globalThis.localStorage?.getItem(K) || '[]')); } catch { L = new Set(); } } return L; };
export const GOR = { has: s => ac().has(iz(s)), ekle(l) { ac(); for (const s of l) { const h = iz(s); L.delete(h); L.add(h); } while (L.size > EN) L.delete(L.values().next().value); try { globalThis.localStorage?.setItem(K, JSON.stringify([...L])); } catch { } } };
