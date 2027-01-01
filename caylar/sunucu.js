// Masayı yöneten taraf: tek kişilikte bu telefon, arkadaş modunda oda sahibinin telefonu.
import * as O from './okey.js';
export class Sunucu {
  /** koltuk: 4 × {ad, av, id, bot}; yay(k, mesaj) yalnız insan koltuklarına gider */
  constructor({ koltuk, puan, sure = 0, yay, sakla, hiz = 1 }, kayit) { this.yay = yay; this.sakla = sakla; this.sure = sure; this.hiz = hiz; this.hazir = new Set(); this.gec = [0, 0, 0, 0]; this.m = kayit || O.masaKur(koltuk, puan); }
  basla() { this.ilerle(); }
  kapat() { clearTimeout(this.z); this.bitti = true; }
  insan(k) { const o = this.m.o[k]; return !o.bot && !o.kopuk && !o.dalgin; }
  gonder(k) { const o = this.m.o[k]; if (!o.bot && !o.kopuk) this.yay(k, { t: 'm', v: { ...O.gorunum(this.m, k), kalan: this.son ? Math.max(0, Math.round((this.son - Date.now()) / 1000)) : 0, dalgin: !!o.dalgin, sure: this.sure } }); }
  ilerle() {
    if (this.bitti) return; clearTimeout(this.z); const m = this.m; this.son = 0;
    if (m.faz === 'bitti') { this.z = setTimeout(() => this.yeni(), (this.sure ? 25000 : 9e5) * this.hiz); this.son = this.sure ? Date.now() + 25000 * this.hiz : 0; }
    else if (!this.insan(m.sira)) { const no = m.no; this.z = setTimeout(() => { if (m.no !== no) return this.ilerle(); const h = O.botHamle(m, m.sira); this.uygula(m.sira, O.hamle(m, m.sira, h) ? { t: 'cek' } : null); }, ((m.olay?.t === 'dagit' ? 1800 : m.faz === 'cek' ? 700 : 900) + Math.random() * 900) * this.hiz); }
    else if (this.sure) {
      if (this.sureNo !== m.sira + '/' + m.hamle + '/' + m.el) { this.sureNo = m.sira + '/' + m.hamle + '/' + m.el; this.sureSon = Date.now() + this.sure * 1000 * this.hiz; }
      this.son = this.sureSon; this.z = setTimeout(() => this.sureDoldu(), Math.max(0, this.son - Date.now()));
    }
    for (let k = 0; k < 4; k++) this.gonder(k);
    this.sakla?.(m);
  }
  uygula(k, h) { if (h) O.hamle(this.m, k, h); this.ilerle(); }
  sureDoldu() { // süresi dolan için yerden çekip çekilen taş atılır; ikinci kez olursa dönene kadar bot oynar
    const m = this.m, k = m.sira; if (++this.gec[k] >= 2) m.o[k].dalgin = 1;
    if (m.faz === 'cek') O.hamle(m, k, { t: 'cek' }); const el = m.eller[k]; O.hamle(m, k, { t: 'at', id: el.slice().reverse().find(t => O.deger(t, m.ok)) }); this.ilerle();
  }
  /** Oyuncudan gelen hamle; hata yazısı döner */
  al(k, h) {
    const o = this.m.o[k]; if (!h || o.bot) return null; this.gec[k] = 0;
    if (o.dalgin) { o.dalgin = 0; if (h.t === 'dondum') { this.ilerle(); return null; } }
    if (h.t === 'dondum') return null;
    if (h.t === 'devam') { if (this.m.faz !== 'bitti') return null; this.hazir.add(k); if (this.m.o.every((_, i) => !this.insan(i) || this.hazir.has(i))) this.yeni(); return null; }
    const n = O.hamle(this.m, k, { t: h.t, id: h.id, sol: !!h.sol }); if (!n) this.ilerle(); return n;
  }
  yeni() { this.hazir.clear(); const m = this.m; if (m.macBitti) { m.macBitti = false; m.o.forEach(o => { o.p = m.bas; }); m.el = 0; } O.elDagit(m); this.ilerle(); }
  koptu(k) { const o = this.m.o[k]; if (o.bot) return; o.kopuk = 1; if (this.m.faz === 'bitti' && this.hazir.size && this.m.o.every((_, i) => !this.insan(i) || this.hazir.has(i))) this.yeni(); else this.ilerle(); }
  dondu(k) { const o = this.m.o[k]; o.kopuk = 0; o.dalgin = 0; this.gec[k] = 0; this.ilerle(); }
}
