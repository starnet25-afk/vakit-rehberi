/** Telefonun "yazı boyutu" ayarı WebView'da bütün yazıları büyütüp düzeni taşırıyor. Büyütme oranını kendi yazı tipimizle ölçüp
 *  stil dosyasındaki boyları aynı oranda küçültür; ekran tasarlandığı gibi görünür. */
const ORNEK = 'HHHHHHHHHH', EN = 659; // Baloo 500, 100px: test/tasma.cjs denetler
export const olc = () => { const s = document.createElement('span'); s.textContent = ORNEK; s.className = 'olc'; document.body.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w / EN; };
const gez = (l, z) => { for (const r of l) { if (r.cssRules && !r.style) gez(r.cssRules, z); else if (r.style) { const f = r.style.fontSize; if (f && !/^[\d.]+(em|%)$/.test(f) && f !== 'inherit') r.style.setProperty('font-size', `calc((${f})/${z})`, r.style.getPropertyPriority('font-size')); } if (r.style && r.cssRules?.length) gez(r.cssRules, z); } };
export async function duzelt() {
  try { await document.fonts.load('500 100px Baloo', 'H'); const z = olc(); if (z > 1.02 && z < 4 || z > .4 && z < .98) for (const s of document.styleSheets) gez(s.cssRules, z.toFixed(4)); document.documentElement.dataset.olcek = z.toFixed(3); } catch { }
}
duzelt();
