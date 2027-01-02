// Telefondan ya da bilgisayardan resim seçme ve kırpma: profil resmi ve bayrak · Designed ByNoKTa
// Resim cihazda küçültülüp yeniden çizilir; asıl dosya ve içindeki konum bilgisi hiçbir yere gitmez.
import { e, A, pencere, kapat, bildir } from './ortak.js';
/** en x boy: çıkacak resmin ölçüsü, sinir: en çok harf (base64), tamam(yazı), vazgec() */
export function resimSec({ baslik, en, boy, sinir, tamam, vazgec = kapat }) {
  if (A && !(A.yapi() >= 2)) return pencere('Uygulamayı yenile', e('p', 'Resim seçebilmek için uygulamanın yeni kurulumu gerekiyor. Üstüne kurulur, yerlerin ve puanların kalır.'), e('button.ana', { onclick: () => A.apkIndir() }, 'Yeni kurulumu indir'), e('button.link', { onclick: vazgec }, 'Vazgeç'));
  const d = e('input', { type: 'file', accept: 'image/*', hidden: '' }); document.body.append(d); d.addEventListener('cancel', () => d.remove());
  d.onchange = () => { const f = d.files[0]; d.remove(); if (!f) return; const u = URL.createObjectURL(f), r = new Image(); r.onerror = () => { URL.revokeObjectURL(u); bildir('Bu dosya açılamadı. Başka bir resim seç.'); }; r.onload = () => { URL.revokeObjectURL(u); r.naturalWidth ? kirp(r, { baslik, en, boy, sinir, tamam, vazgec }) : bildir('Bu dosya açılamadı. Başka bir resim seç.'); }; r.src = u; }; d.click();
}
function kirp(r, { baslik, en, boy, sinir, tamam, vazgec }) {
  const W = 600, H = Math.round(W * boy / en), tv = e('canvas.fkirp' + (en === boy ? '.yuvar' : ''), { width: W, height: H, stil: `aspect-ratio:${en}/${boy}`, 'aria-label': 'Resmi parmağınla kaydır' }), c = tv.getContext('2d'), nw = r.naturalWidth, nh = r.naturalHeight, az = Math.max(W / nw, H / nh); let k = 1, x = W / 2, y = H / 2; const P = new Map();
  const ciz = () => { const w = nw * az * k, h = nh * az * k; x = Math.min(w / 2, Math.max(W - w / 2, x)); y = Math.min(h / 2, Math.max(H - h / 2, y)); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = 'high'; c.drawImage(r, x - w / 2, y - h / 2, w, h); };
  const buyut = (n, X = W / 2, Y = H / 2) => { n = Math.min(5, Math.max(1, n)); x = X - (X - x) * n / k; y = Y - (Y - y) * n / k; k = n; sur.value = k; ciz(); }, sur = e('input.fsur', { type: 'range', min: 1, max: 5, step: .02, value: 1, 'aria-label': 'Yakınlaştır', oninput: () => buyut(+sur.value) });
  const yer = z => { const q = tv.getBoundingClientRect(); return [(z.clientX - q.left) / q.width * W, (z.clientY - q.top) / q.height * H]; };
  tv.onpointerdown = z => { z.preventDefault(); tv.setPointerCapture(z.pointerId); P.set(z.pointerId, yer(z)); }; tv.onpointerup = tv.onpointercancel = z => P.delete(z.pointerId); tv.onwheel = z => { z.preventDefault(); buyut(k * (z.deltaY < 0 ? 1.1 : 1 / 1.1), ...yer(z)); };
  tv.onpointermove = z => { const o = P.get(z.pointerId); if (!o) return; const n = yer(z); if (P.size === 1) { x += n[0] - o[0]; y += n[1] - o[1]; P.set(z.pointerId, n); ciz(); } else { const t = [...P].find(p => p[0] !== z.pointerId)[1], a = Math.hypot(o[0] - t[0], o[1] - t[1]), b = Math.hypot(n[0] - t[0], n[1] - t[1]); P.set(z.pointerId, n); if (a > 5) buyut(k * b / a, (n[0] + t[0]) / 2, (n[1] + t[1]) / 2); } };
  const bitir = () => { const s = document.createElement('canvas'); s.width = en; s.height = boy; const q = s.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(tv, 0, 0, en, boy); for (let n = .85; n > .1; n -= .1) { const m = s.toDataURL('image/jpeg', n).split(',')[1]; if (m.length <= sinir) return tamam(m); } bildir('Bu resim küçültülemedi. Başka bir resim seç.'); };
  const w = pencere(baslik, e('p', 'Parmağınla kaydır, çubukla yakınlaştır.'), tv, sur, e('button.ana', { onclick: bitir }, 'Bunu kullan'), e('p.not', 'Bu resmi haritadaki herkes görür.'), e('button.link', { onclick: vazgec }, 'Vazgeç')); w.dataset.kal = 1; ciz();
}
