// Masayı yöneten taraf: tek kişilikte bu telefon, arkadaş modunda oda sahibinin telefonu.
import * as O from './okey.js'; import * as I from './istanbul.js'; import * as S from './satranc.js'; import * as L from './bilardo.js'; import * as Y from './yuzbir.js';
const OYUN = {
  yuz: { kur: (k, a) => Y.masaKur(k, a), sirada: m => m.sira, bot: Y.botHamle, hamle: Y.hamle, gorunum: Y.gorunum, anahtar: m => m.sira + '/' + m.hamle + '/' + m.el, bekle: m => (m.olay?.t === 'dagit' ? 1900 : m.olay?.t === 'ac' ? 1300 : m.olay?.t === 'isle' ? 620 : m.faz === 'cek' ? 650 : 850) + Math.random() * 500, pay: () => 20000, gec: Y.gecistir, yeni: Y.yeniEl },
  bil: { kur: (k, a) => L.masaKur(k, a), sirada: L.sirada, bot: L.botHamle, hamle: L.hamle, gorunum: L.gorunum, anahtar: m => m.sayac, canli: L.canli, bekle: () => 500 + Math.random() * 700, pay: () => 15000, gec: (m, k) => L.hamle(m, k, L.gecistir()), yeni: m => m.sonuc ? L.yeniEl(m) : m },
  sat: { suresiz: true, kur: (k, a) => S.masaKur(k, { dk: a.dk }), sirada: S.sirada, bot: S.botHamle, hamle: S.hamle, gorunum: S.gorunum, anahtar: m => m.sayac, bekle: m => m.yazi.length < 2 ? 800 : 480 + Math.random() * 450, pay: () => 0, gec: (m, k) => S.hamle(m, k, S.botHamle(m, k)), yeni: m => S.yeniEl(m) || m },
  okey: { kur: (k, a) => O.masaKur(k, a.puan), sirada: m => m.sira, bot: O.botHamle, hamle: O.hamle, gorunum: O.gorunum, anahtar: m => m.sira + '/' + m.hamle + '/' + m.el, bekle: m => (m.olay?.t === 'dagit' ? 1800 : m.faz === 'cek' ? 700 : 900) + Math.random() * 900, pay: () => 0,
    gec: (m, k) => { if (m.faz === 'cek') O.hamle(m, k, { t: 'cek' }); O.hamle(m, k, { t: 'at', id: m.eller[k].slice().reverse().find(t => O.deger(t, m.ok)) }); },
    yeni: m => { if (m.macBitti) { m.macBitti = false; m.o.forEach(o => { o.p = m.bas; }); m.el = 0; } O.elDagit(m); return m; } },
  ist: { kur: (k, a) => I.kur(k, { tur: a.tur, sehir: a.sehir }), sirada: I.sirada, bot: I.botHamle, hamle: I.hamle, gorunum: I.gorunum, anahtar: m => m.no, bekle: I.bekle, canli: I.canli, pay: () => 0, gec: (m, k) => I.hamle(m, k, I.gecistir(m, k)),
    yeni: m => { const y = I.kur(m.o.map(({ ad, av, id, bot, kopuk, dalgin }) => ({ ad, av, id, bot, kopuk, dalgin })), m.ayar); y.ilk = y.sira = (m.ilk + 1) % y.o.length; y.el = (m.el || 1) + 1; return y; } },
};
export class Sunucu {
  /** koltuk: 4 × {ad, av, id, bot}; yay(k, mesaj) yalnız insan koltuklarına gider */
  constructor({ koltuk, oyun = 'okey', ayar = {}, sure = 0, yay, sakla, hiz = 1 }, kayit) { this.yay = yay; this.sakla = sakla; this.sure = sure; this.hiz = hiz; this.hazir = new Set(); this.gec = [0, 0, 0, 0]; this.g = OYUN[oyun]; this.m = kayit || this.g.kur(koltuk, ayar); if (oyun === 'ist') I.sehirSec(this.m.sehir); if (kayit?.saat) kayit.an = Date.now(); }
  basla() { this.ilerle(); }
  kapat() { clearTimeout(this.z); this.bitti = true; }
  insan(k) { const o = this.m.o[k]; return !o.bot && !o.kopuk && !o.dalgin; }
  gonder(k) { const o = this.m.o[k]; if (!o.bot && !o.kopuk) this.yay(k, { t: 'm', v: { ...this.g.gorunum(this.m, k), kalan: this.son ? Math.max(0, Math.round((this.son - Date.now()) / 1000)) : 0, dalgin: !!o.dalgin, sure: this.sure } }); }
  ilerle() {
    if (this.bitti) return; clearTimeout(this.z); const m = this.m; this.son = 0; // ekranda süren canlandırma ne zaman biter: bot tam o zaman oynar, geçmişte kalanı yeniden beklemez
    const kalan = this.g.canli ? (this.mes = Math.max(Date.now(), this.mes || 0) + this.g.canli(m) * this.hiz) - Date.now() : 0;
    if (m.faz === 'bitti') { this.z = setTimeout(() => this.yeni(), (this.sure ? 25000 : 9e5) * this.hiz); this.son = this.sure ? Date.now() + 25000 * this.hiz : 0; }
    else if (!this.insan(this.g.sirada(m))) this.z = setTimeout(() => { const k = this.g.sirada(m); if (this.g.hamle(m, k, this.g.bot(m, k))) this.g.gec(m, k); this.ilerle(); }, this.g.bekle(m) * this.hiz + kalan);
    else if (this.g.suresiz) { if (m.saat) this.z = setTimeout(() => { S.sureBit(m); this.ilerle(); }, S.kalanMs(m) + 60); }
    else if (this.sure) {
      const a = this.g.anahtar(m); if (this.sureNo !== a) { this.sureNo = a; this.sureSon = Date.now() + (this.sure * 1000 + this.g.pay(m)) * this.hiz + kalan; }
      this.son = this.sureSon; this.z = setTimeout(() => this.sureDoldu(), Math.max(0, this.son - Date.now()));
    }
    for (let k = 0; k < m.o.length; k++) this.gonder(k);
    this.sakla?.(m);
  }
  sureDoldu() { // süresi dolan için zararsız bir hamle yapılır; ikinci kez olursa dönene kadar bot oynar
    const m = this.m, k = this.g.sirada(m); if (++this.gec[k] >= 2) m.o[k].dalgin = 1; this.g.gec(m, k); this.ilerle();
  }
  /** Oyuncudan gelen hamle; hata yazısı döner */
  al(k, h) {
    const o = this.m.o[k]; if (!h || o.bot) return null; this.gec[k] = 0;
    if (o.dalgin) { o.dalgin = 0; if (h.t === 'dondum') { this.ilerle(); return null; } }
    if (h.t === 'dondum') return null;
    if (h.t === 'devam') { if (this.m.faz !== 'bitti') return null; this.hazir.add(k); if (this.m.o.every((_, i) => !this.insan(i) || this.hazir.has(i))) this.yeni(); return null; }
    const n = this.g.hamle(this.m, k, h); if (!n) this.ilerle(); return n;
  }
  yeni() { this.hazir.clear(); this.m = this.g.yeni(this.m); this.ilerle(); }
  koptu(k) { const o = this.m.o[k]; if (o.bot) return; o.kopuk = 1; if (this.m.faz === 'bitti' && this.hazir.size && this.m.o.every((_, i) => !this.insan(i) || this.hazir.has(i))) this.yeni(); else this.ilerle(); }
  dondu(k) { const o = this.m.o[k]; o.kopuk = 0; o.dalgin = 0; this.gec[k] = 0; this.ilerle(); }
}
