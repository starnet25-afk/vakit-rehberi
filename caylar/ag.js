// Oda: telefonlar PeerJS ile birbirine bağlanır, kendi sunucumuz yoktur. Oda sahibi hakemdir.
import { Sunucu } from './sunucu.js'; import { Yarisma } from './yarisma.js'; import { ATAR, CEVAP } from './sozler.js';
const ON = 'caylarbenden-v1-', q = new URLSearchParams(location.search), SURUM = 8; const hakem = (a, kayit) => a.oyun === 'yar' ? new Yarisma(a) : new Sunucu(a, kayit);
const ayar = () => q.get('ph') ? { host: q.get('ph'), port: +q.get('pp'), path: '/', secure: false, config: { iceServers: [] } } : {};
const temiz = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const hataYazi = h => ({ 'peer-unavailable': 'Bu kodda oda yok. Kodu kontrol et, oda sahibinin uygulaması açık olmalı.', network: 'İnternet bağlantısı kurulamadı.', 'server-error': 'Bağlantı hizmetine ulaşılamadı, biraz sonra yeniden dene.', 'browser-incompatible': 'Bu tarayıcı arkadaş modunu desteklemiyor.' })[h?.type] || 'Bağlantı kurulamadı.';

const HZ = +q.get('hiz') || 1, biri = a => a[Math.floor(Math.random() * a.length)];
/** Botlar arada kendiliğinden laf atar, insanın lafına karşılık verir. at(k, i): lafı herkese yayar */
class Lafci {
  constructor(s, oyun, at) { this.s = s; this.oyun = oyun; this.at = at; this.kur(9000); }
  kur(ms) { clearTimeout(this.z); this.z = setTimeout(() => this.bak(), ms * HZ); }
  botlar() { return (this.s.m?.o || this.s.o).map((o, k) => o.bot && !o.iflas ? k : -1).filter(k => k >= 0); }
  bak() { const f = this.s.m?.faz || this.s.faz, b = this.botlar(); if (this.oyun === 'yar' ? !['cevap', 'hcevap', 'dcevap', 'patla', 'ozet', 'bcevap'].includes(f) : f === 'bitti') return this.kur(700); if (b.length) this.at(biri(b), biri(ATAR[this.oyun])); this.kur(this.oyun === 'yar' ? 9000 + Math.random() * 9000 : 15000 + Math.random() * 18000); }
  duydu(i) { const b = this.botlar(); if (!b.length || Math.random() > .75) return; clearTimeout(this.c); this.c = setTimeout(() => this.at(biri(b), biri(CEVAP[i])), (1700 + Math.random() * 900) * HZ); }
  kapat() { clearTimeout(this.z); clearTimeout(this.c); }
}

export class OdaSahibi {
  constructor(ben, c) { this.ben = ben; this.c = c; this.ayar = { oyun: ben.oyun, puan: ben.puan, tur: ben.tur, mod: ben.mod, sev: ben.sev, sehir: ben.sehir || 'ist', dk: ben.dk || 0, bmod: ben.bmod || 'a', bhed: ben.bhed || 10, yel: ben.yel || 3, sure: 30 }; this.k = [{ ad: ben.ad, av: ben.av, id: ben.id }]; this.ac(0); this.nabiz = setInterval(() => this.yokla(), 4000); }
  ac(n) {
    this.kod = String(10000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000); const p = this.p = new Peer(ON + this.kod, ayar());
    p.on('open', () => { this.acik = true; this.c.lobi(this.durum()); });
    p.on('error', h => { if (h.type === 'unavailable-id' && n < 5) { p.destroy(); this.ac(n + 1); } else if (!this.acik) this.c.hata(hataYazi(h)); });
    p.on('disconnected', () => { if (!this.kapali) setTimeout(() => { if (!this.kapali && !p.destroyed && p.disconnected) p.reconnect(); }, 2000); });
    p.on('connection', b => this.gelen(b));
  }
  gelen(b) {
    let o = null; b.on('data', d => {
      if (!d || typeof d !== 'object') return;
      if (!o) {
        if (d.t !== 'merhaba') return; const id = temiz(d.id, 40), red = n => { b.send({ t: 'red', n }); setTimeout(() => b.close(), 800); };
        if (d.s !== SURUM) return red('Uygulama sürümleriniz farklı. İkiniz de güncelleyin.');
        o = this.k.find(x => x.id === id && x !== this.k[0]);
        if (o) { const eski = o.b; o.b = b; if (eski && eski !== b) eski.close(); }
        else { if (this.s) { o = null; return red('Oyun başlamış. Bitmesini bekle ya da yeni oda kurun.'); } if (!id || this.k.length > 3) { o = null; return red('Masa dolu.'); } o = { id, ad: temiz(d.ad, 14) || 'Misafir', av: Math.min(8, Math.max(0, d.av | 0)), b }; this.k.push(o); }
        o.gor = Date.now(); if (this.s) { const k = this.k.indexOf(o); b.send({ t: 'basla', k, o: this.ayar.oyun, sehir: this.ayar.sehir }); this.s.dondu(k); } this.lobiYay(); return;
      }
      if (o.b !== b) return; o.gor = Date.now(); const k = this.k.indexOf(o); if (k < 0) return;
      if (d.t === 'h' && this.s) { const n = this.s.al(k, d.h); if (n) b.send({ t: 'hata', n }); }
      else if (d.t === 'laf') this.laf(k, d.i); else if (d.t === 'cik') this.ayril(o, true);
    });
    b.on('close', () => { if (o && o.b === b) this.ayril(o); });
  }
  yokla() { for (const o of this.k.slice(1)) { if (o.b?.open) o.b.send({ t: 'p' }); if (o.b && Date.now() - o.gor > 14000) { const b = o.b; this.ayril(o); b.close(); } } }
  ayril(o) { o.b = null; if (this.s) { const k = this.k.indexOf(o); if (k > 0) this.s.koptu(k); } else { this.k = this.k.filter(x => x !== o); this.lobiYay(); } }
  durum() { return { kod: this.kod, sahip: true, k: this.k.map(({ ad, av }) => ({ ad, av })), ...this.ayar }; }
  lobiYay() { const d = this.durum(); this.c.lobi(d); for (const o of this.k.slice(1)) if (o.b?.open) o.b.send({ t: 'lobi', d: { ...d, sahip: false } }); }
  laf(k, i) { i |= 0; const o = this.k[k]; if (i < 0 || i > 11 || Date.now() - (o.laf || 0) < 1500) return; o.laf = Date.now(); this.lafYay(k, i); this.lafci?.duydu(i); }
  lafYay(k, i) { this.c.laf(k, i); for (const x of this.k.slice(1)) if (x.b?.open) x.b.send({ t: 'laf', k, i }); }
  basla(botlar) {
    const koltuk = this.k.map(({ ad, av, id }) => ({ ad, av, id, bot: 0 })); while (koltuk.length < 4) koltuk.push({ ...botlar.shift(), bot: this.ayar.sev });
    this.k.slice(1).forEach((o, i) => { if (o.b?.open) o.b.send({ t: 'basla', k: i + 1, o: this.ayar.oyun, sehir: this.ayar.sehir }); }); this.sehir = this.ayar.sehir; this.c.basla(0, this.ayar.oyun);
    this.s = hakem({ koltuk, oyun: this.ayar.oyun, ayar: this.ayar, sure: this.ayar.sure, hiz: +q.get('hiz') || 1, yay: (k, m) => k ? this.k[k]?.b?.open && this.k[k].b.send(m) : this.c.masa(m.v) }); this.s.basla(); this.lafci = new Lafci(this.s, this.ayar.oyun, (k, i) => this.lafYay(k, i));
  }
  /** Masa kapanmadan lobiye: aynı oda, başka oyun */
  odayaDon() { this.lafci?.kapat(); this.lafci = null; this.s?.kapat(); this.s = null; this.k = this.k.filter((o, i) => !i || o.b?.open); for (const o of this.k.slice(1)) o.b.send({ t: 'don' }); this.c.don(); this.lobiYay(); }
  hamle(h) { const n = this.s?.al(0, h); if (n) this.c.uyar(n); }
  soz(i) { this.laf(0, i); }
  kapat() { this.kapali = true; clearInterval(this.nabiz); this.lafci?.kapat(); this.s?.kapat(); for (const o of this.k.slice(1)) if (o.b?.open) o.b.send({ t: 'son' }); const p = this.p; setTimeout(() => p.destroy(), 500); }
}

export class Misafir {
  constructor(ben, kod, c) { this.ben = ben; this.kod = kod; this.c = c; this.dene = 0; this.ac(); this.nabiz = setInterval(() => { if (this.b?.open) { this.b.send({ t: 'p' }); if (Date.now() - this.gor > 14000) this.b.close(); } }, 4000); }
  ac() {
    const p = this.p = new Peer(undefined, ayar()); let oldu = false; clearTimeout(this.z);
    const dustu = m => { if (this.kapali || this.p !== p) return; this.p = null; p.destroy(); clearTimeout(this.z); if (this.girdi && this.dene++ < 12) { this.c.baglanti(false); setTimeout(() => { if (!this.kapali) this.ac(); }, 2500); } else { this.kapat(); this.c.hata(m); } };
    this.z = setTimeout(() => { if (!oldu) dustu('Oda sahibine bağlanılamadı. İkinizden biri Wi-Fi ile mobil veri arasında geçiş yapıp yeniden denesin.'); }, 15000);
    p.on('error', h => dustu(hataYazi(h)));
    p.on('open', () => {
      const b = this.b = p.connect(ON + this.kod, { reliable: true }); this.gor = Date.now();
      b.on('open', () => b.send({ t: 'merhaba', s: SURUM, id: this.ben.id, ad: this.ben.ad, av: this.ben.av }));
      b.on('data', d => {
        if (!oldu && d.t !== 'red') { oldu = true; clearTimeout(this.z); this.girdi = true; this.dene = 0; this.c.baglanti(true); } this.gor = Date.now();
        if (d.t === 'lobi') this.c.lobi(d.d); else if (d.t === 'basla') { this.sehir = d.sehir; this.c.basla(d.k, d.o); } else if (d.t === 'don') this.c.don(); else if (d.t === 'm') this.c.masa(d.v); else if (d.t === 'laf') this.c.laf(d.k, d.i); else if (d.t === 'hata') this.c.uyar(d.n);
        else if (d.t === 'red' || d.t === 'son') { this.kapat(); this.c.hata(d.n || 'Oda sahibi masayı kapattı.'); }
      });
      b.on('close', () => dustu('Oda sahibiyle bağlantı koptu.'));
    });
  }
  hamle(h) { if (this.b?.open) this.b.send({ t: 'h', h }); }
  soz(i) { if (this.b?.open) this.b.send({ t: 'laf', i }); }
  kapat() { if (this.kapali) return; this.kapali = true; clearTimeout(this.z); clearInterval(this.nabiz); if (this.b?.open) this.b.send({ t: 'cik' }); const p = this.p; setTimeout(() => p?.destroy(), 400); }
}
/** Tek kişilik: ağ yok, oyun telefona kaydedilir */
export class Tek {
  constructor(c, oyun, koltuk, ayar, kayit) { this.c = c; this.oyun = oyun; this.s = hakem({ koltuk, oyun, ayar, hiz: +q.get('hiz') || 1, yay: (k, m) => c.masa(m.v), sakla: m => localStorage.setItem(oyun === 'okey' ? 'cb_masa' : 'cb_masa_' + oyun, JSON.stringify(m)) }, kayit); }
  basla() { this.c.basla(0, this.oyun); this.s.basla(); this.lafci = new Lafci(this.s, this.oyun, (k, i) => this.c.laf(k, i)); }
  hamle(h) { const n = this.s.al(0, h); if (n) this.c.uyar(n); }
  soz(i) { this.c.laf(0, i); this.lafci?.duydu(i); }
  kapat() { this.lafci?.kapat(); this.s.kapat(); }
}
