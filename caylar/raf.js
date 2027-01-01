// Çaylar Benden oyun rafı: tek kişilik oyunlar · Designed ByNoKTa
import { e, $, A, ben, yaz } from './ortak.js';
export const RAF = [['rakam', 'Rakam Avı', 'Sayıları sırayla bul'], ['ikiz', 'İkiz Blok', 'Aynı sayıları birleştir'], ['harf', 'Harf Avcısı', 'Harflerden kelime türet'], ['karo', 'Kelime Karo', 'Karolardan kelime kur'], ['kasif', 'Kelime Kâşifi', 'Kelime avı ve atasözleri'], ['kedi', 'Kedi Kareleri', 'Kedileri mantıkla yerleştir'],
  ['kule', 'Kule Patlat', 'Gülleyi at, kuleyi yık'], ['pati', 'Pati Kavanozları', 'Renkleri kavanozlara ayır'], ['sakli', 'Saklı Kediler', 'Resimde kedileri bul'], ['top', 'Topu Takip Et', 'Altın top hangi bardakta?'], ['siper', 'Son Siper', 'Dron ve zombi savunması', 'https://starnet25-afk.github.io/sonsiper/']];
let ac_ = null;
export const rafKapat = () => { if (!ac_) return false; const k = ac_; ac_ = null; k.querySelector('iframe').src = 'about:blank'; k.remove(); return true; };
export function rafAc(id) {
  const o = RAF.find(x => x[0] === id); if (!o) return; rafKapat(); ben.raf = [id, ...(ben.raf || []).filter(x => x !== id)].slice(0, 12); yaz();
  const f = e('iframe', { title: o[1], allow: 'autoplay; vibrate; fullscreen' }); f.src = `oyun/${id}/index.html`;
  ac_ = e('div.rafO', e('div.rafU', e('button', { onclick: () => history.state?.raf ? history.back() : rafKapat() }, '‹ Kahveye dön'), e('b', o[1]), e('small', 'Designed ByNoKTa')), f); document.body.append(ac_);
  if (!A) history.pushState({ raf: id }, ''); f.onload = () => f.contentWindow?.focus();
}
addEventListener('popstate', () => rafKapat());
export const rafListe = () => { const s = ben.raf || [], g = k => { const i = s.indexOf(k); return i < 0 ? 99 : i; }; return e('div.rafL', RAF.filter(o => !(o[3] && A)).sort((a, b) => g(a[0]) - g(b[0])).map(([id, ad, alt, dis]) => e(dis ? 'a' : 'button', dis ? { href: dis, target: '_blank', rel: 'noopener' } : { onclick: () => rafAc(id) }, e('img', { src: `oyun/k/${id}.webp`, alt: '', width: 800, height: 450, draggable: 'false' }), e('span', e('b', ad), e('small', alt))))); };
