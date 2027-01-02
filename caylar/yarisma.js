// Bilgi yarışması: dört kişi aynı anda oynar, kimse elenmez. Hakem bu sınıftır (tek kişilikte bu cihaz, odada sahibin cihazı).
import { sorular, tohum, karma, HAZIR } from './banka.js'; import { bitkiSor } from './bitki.js'; import { GOR } from './gor.js'; import { IL, BILINEN } from './veri.js'; import { KATEGORI } from './kategori.js';
export const buyut = s => String(s ?? '').replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase().replace(/Â/g, 'A').replace(/Î/g, 'İ').replace(/Û/g, 'U').replace(/[^A-ZÇĞİÖŞÜ ]/g, '').replace(/ +/g, ' ').trim();
export const duz = s => s.replace(/[ÇĞİÖŞÜ ]/g, h => ({ Ç: 'C', Ğ: 'G', İ: 'I', Ö: 'O', Ş: 'S', Ü: 'U', ' ': '' })[h]);
const BUYUK = [{ t: 'soru', n: 5 }, { t: 'duello', n: 1 }, { t: 'harita', n: 3 }, { t: 'bomba', n: 3 }, { t: 'final', n: 1 }];
export const MOD = { buyuk: BUYUK, soru: [{ t: 'soru', n: 10 }], duello: [{ t: 'duello', n: 3 }], harita: [{ t: 'harita', n: 7 }], bomba: [{ t: 'bomba', n: 5 }], hizli: [{ t: 'hizli', n: 1 }], bitki: [{ t: 'bitki', n: 10 }], gun: [{ t: 'soru', n: 10 }] };
export const MODAD = { buyuk: 'Büyük Kapışma', soru: 'Bilgi turu', duello: 'Kelime düellosu', harita: 'Türkiye haritası', bomba: 'Kelime bombası', hizli: '30 saniye', bitki: 'Bitki düellosu', gun: 'Günün yarışması' };
export const SURE = { tanit: 3800, soru: 12000, cevap: 3600, duello: 30000, harita: 14000, hcevap: 4200, patla: 3400, bahis: 10000, final: 16000, hizli: 30000, ozet: 4200, bitki: 15000, bcevap: 7500 };
const KATEGORILER = { ...Object.fromEntries(Object.entries(KATEGORI).map(([k, v]) => [k, v.split(',')])), 'TÜRKİYE\'DEN BİR İL': IL.map(i => buyut(i.ad)) };
const uzak1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, x = a.length - 1, y = b.length - 1; while (i < a.length && a[i] === b[i]) i++; while (x >= i && y >= i && a[x] === b[y]) { x--; y--; } return x - i < 1 && y - i < 1; };
export const mesafe = (a, b) => Math.hypot(IL[a].x - IL[b].x, IL[a].y - IL[b].y);
export const harPuan = (s, h) => s === h ? 100 : Math.max(0, Math.round((85 - mesafe(s, h) * .42) / 5) * 5);
let sozluk; // düz yazım → doğru yazım
export const sozlukKur = y => { sozluk = new Map(); for (const w of y.split('\n')) { const d = duz(w); if (!sozluk.has(d)) sozluk.set(d, w); } };
const ilkHarf = w => { const h = w.at(-1); return h === 'Ğ' ? 'G' : h; }; const KELIME = BILINEN.filter(w => w.length < 8 && !/[ĞJ]$/.test(w)); const sec = a => a[Math.floor(Math.random() * a.length)];
const BILGI = [0, .42, .6, .8], HIZ = [0, 7600, 5600, 3900];

export class Yarisma {
  constructor({ koltuk, ayar = {}, sure = 0, yay, hiz = 1 }) {
    this.yay = yay; this.hiz = hiz; this.sure = sure; this.ayar = ayar; this.z = []; this.hazir = new Set(); this.o = koltuk.map(x => ({ ...x }));
    if (!sozluk && typeof fetch === 'function' && typeof document !== 'undefined') fetch('sozluk.txt').then(r => r.ok ? r.text() : Promise.reject()).then(sozlukKur).catch(() => { });
    this.kur();
  }
  kur() { this.hazir.clear(); this.turlar = this.ayar.turlar || MOD[this.ayar.mod] || BUYUK; this.o.forEach(x => { x.p = 0; x.bilen = 0; x.kelime = 0; x.yari = 1; x.cift = 1; }); this.ti = -1; this.sayac = (this.sayac || 0) + 1; this.r = this.ayar.mod === 'gun' ? tohum(this.ayar.gun | 0) : Math.random; }
  basla() { this.sonrakiTur(); }
  kapat() { this.bitti = true; this.sil(); }
  sil() { this.z.forEach(clearTimeout); this.z = []; }
  sonra(ms, f) { this.z.push(setTimeout(() => { if (!this.bitti) f(); }, ms * this.hiz)); }
  faza(f, ek = {}, ms = SURE[f] || 0) { this.sil(); this.faz = f; this.d = ek; this.no = (this.no || 0) + 1; this.son = ms ? Date.now() + ms * this.hiz : 0; this.top = ms; }
  botMu(k) { const o = this.o[k]; return o.bot || (o.kopuk ? 2 : 0); }
  botlar(f) { this.o.forEach((_, k) => { const b = this.botMu(k); if (b) f(k, b); }); }
  ver(k, p) { const o = this.o[k], y = Math.max(0, o.p + p); const f = y - o.p; o.p = y; return f; }
  hep() { this.o.forEach((o, k) => this.gonder(k)); }
  gonder(k) { const o = this.o[k]; if (!o.bot && !o.kopuk) this.yay(k, { t: 'm', v: this.gorunum(k) }); }
  get tur() { return this.turlar[this.ti]; }
  sonrakiTur() { if (++this.ti >= this.turlar.length) return this.bitir(); this.i = 0; const t = this.tur; if (t.t === 'soru' || t.t === 'final') { this.sl = (t.kat ? (l => { const t = l.filter(q => !GOR.has(q[1])); return [...karma(t, this.r), ...karma(l.filter(q => !t.includes(q)), this.r)]; })(HAZIR.filter(q => q[0] === t.kat)).slice(0, t.n).map(q => { const c = karma(q.slice(2), this.r); return { k: q[0], s: q[1], c, d: c.indexOf(q[2]) }; }) : sorular(t.n, this.r, this.ayar.mod === 'gun' ? [] : GOR)); GOR.ekle(this.sl.map(q => q.s)); }
    if (t.t === 'bitki') { this.sl = bitkiSor(t.n, this.r, this.gorB ||= []); this.gorB = [...this.gorB, ...this.sl.map(q => q.b)].slice(-40); }
    if (t.t === 'duello') this.kl = karma(Object.keys(KATEGORILER)).slice(0, t.n); if (t.t === 'harita') this.il = karma(IL.map((_, i) => i)).slice(0, t.n); this.faza('tanit'); this.hep(); this.sonra(SURE.tanit, () => this.oyna()); }
  sonraki() { if (++this.i >= this.tur.n) { if (this.turlar.length > 1 && this.ti < this.turlar.length - 1) { this.faza('ozet'); this.hep(); this.sonra(SURE.ozet, () => this.sonrakiTur()); } else this.sonrakiTur(); } else this.oyna(); }
  oyna() {
    const t = this.tur.t;
    if (t === 'soru') this.soruAc('soru'); else if (t === 'duello') this.duello(); else if (t === 'harita') this.harita(); else if (t === 'bomba') this.bomba(); else if (t === 'hizli') this.hizli(); else if (t === 'bitki') this.bitki();
    else { this.faza('bahis', { b: {} }); this.botlar((k, b) => this.sonra(1500 + Math.random() * 5000, () => this.bahis(k, sec([[0, 25, 25], [0, 25, 50, 50], [25, 50, 50, 100]][b - 1])))); this.sonra(SURE.bahis, () => this.soruAc('final')); this.hep(); }
  }
  // ---- soru ve final
  soruAc(f) {
    const q = this.sl[this.i], b = this.d.b || {}; this.faza(f, { q, c: {}, kapali: {}, ikiz: {}, b });
    this.botlar((k, s) => this.sonra(2200 + Math.random() * (11000 - s * 2000), () => this.cevapla(k, Math.random() < BILGI[s] ? q.d : sec([0, 1, 2, 3].filter(i => i !== q.d))))); this.sonra(SURE[f] + 250, () => this.soruBitti()); this.hep();
  }
  cevapla(k, i) { const d = this.d; if (d.c[k] || i !== (i | 0) || i < 0 || i > 3 || d.kapali[k]?.includes(i)) return null; d.c[k] = { i, ms: Math.max(0, (this.son - Date.now()) / this.hiz) }; if (Object.keys(d.c).length === 4) { this.sil(); this.sonra(500, () => this.soruBitti()); } this.hep(); return null; }
  soruBitti() {
    const d = this.d, son = this.faz === 'final', k0 = {}; this.o.forEach((o, k) => { const c = d.c[k], dogru = c?.i === d.q.d; if (dogru) o.bilen++; k0[k] = son ? this.ver(k, dogru ? Math.max(Math.round(o.p * (d.b[k] ?? 0) / 100), 50) : -Math.round(o.p * (d.b[k] ?? 0) / 100)) : dogru ? this.ver(k, (50 + Math.round(50 * Math.min(1, c.ms / SURE.soru))) * (d.ikiz[k] ? 2 : 1)) : 0; });
    this.faza('cevap', { ...d, son, kz: k0 }, son ? 5000 : SURE.cevap); this.hep(); this.sonra(this.top, () => this.sonraki());
  }
  bahis(k, y) { if (![0, 25, 50, 100].includes(y)) return null; this.d.b[k] = y; if (Object.keys(this.d.b).length === 4) { this.sil(); this.sonra(700, () => this.soruAc('final')); } this.hep(); return null; }
  // ---- bitki düellosu: doğru 500, kalan süreye göre 500 daha
  bitki() {
    this.faza('bitki', { q: this.sl[this.i], c: {} }); const q = this.d.q, zor = { resim: .08, ad: .05, yakin: -.08, latin: -.16, aile: -.14, bilgi: 0 }[q.tip];
    this.botlar((k, s) => this.sonra(2600 + Math.random() * (12500 - s * 2600), () => this.bitkiCevap(k, Math.random() < BILGI[s] + zor ? q.d : (q.d + 1 + Math.floor(Math.random() * 3)) % 4))); this.sonra(SURE.bitki + 250, () => this.bitkiBitti()); this.hep();
  }
  bitkiCevap(k, i) { const d = this.d; if (d.c[k] || i !== (i | 0) || i < 0 || i > 3) return null; d.c[k] = { i, ms: Math.max(0, (this.son - Date.now()) / this.hiz) }; if (Object.keys(d.c).length === 4) { this.sil(); this.sonra(600, () => this.bitkiBitti()); } this.hep(); return null; }
  bitkiBitti() {
    const d = this.d, kz = {}; let hizli = null; this.o.forEach((o, k) => { const c = d.c[k], dogru = c?.i === d.q.d; if (dogru) { o.bilen++; if (!hizli || c.ms > hizli.ms) hizli = { k, ms: c.ms }; } kz[k] = dogru ? this.ver(k, 500 + Math.round(500 * Math.min(1, c.ms / SURE.bitki))) : 0; });
    this.gecti = new Set(); this.faza('bcevap', { ...d, kz, hizli: hizli && { k: hizli.k, sn: Math.round((SURE.bitki - hizli.ms) / 100) / 10 } }); this.hep(); this.sonra(this.top, () => this.sonraki());
  }
  // ---- kelime düellosu
  duello() {
    const kat = this.kl[this.i]; this.faza('duello', { kat, l: [], w: new Map(KATEGORILER[kat].map(w => [duz(w), w])), kz: [0, 0, 0, 0] });
    const at = (k, b) => this.sonra(HIZ[b] * (.55 + Math.random() * .9), () => { const a = [...this.d.w.values()].filter(w => !this.d.l.some(x => x.w === w)).slice(0, 45); if (a.length) this.soz(k, sec(a)); at(k, b); }); this.botlar(at); this.sonra(SURE.duello + 300, () => { const d = this.d; this.faza('dcevap', { kat, l: d.l, kz: d.kz, kacan: karma([...d.w.values()].filter(w => !d.l.some(x => x.w === w))).slice(0, 6) }, 5000); this.hep(); this.sonra(5000, () => this.sonraki()); }); this.hep();
  }
  soz(k, m) {
    const d = this.d, a = duz(buyut(m)); if (a.length < 2) return 'Bir kelime yaz'; let w = d.w.get(a); if (!w && a.length > 4) { const y = [...d.w].filter(([b]) => b.length > 4 && uzak1(a, b)); w = (y.find(([, z]) => !d.l.some(x => x.w === z)) || y[0])?.[1]; }
    if (!w) return buyut(m) + ' listemde yok'; const v = d.l.find(x => x.w === w); if (v) return v.k === k ? 'Bunu zaten söyledin' : w + ' söylendi, ' + this.o[v.k].ad + ' kaptı'; d.l.push({ k, w }); this.o[k].kelime++; d.kz[k] += this.ver(k, 20); this.hep(); return null;
  }
  // ---- harita
  harita() {
    const h = this.il[this.i]; this.faza('harita', { h, c: {} });
    this.botlar((k, b) => this.sonra(2500 + Math.random() * 8500, () => { const y = IL.map((_, i) => i).sort((p, q) => mesafe(p, h) - mesafe(q, h)); this.isaret(k, y[Math.floor(Math.random() ** 2 * [0, 26, 14, 6][b])]); })); this.sonra(SURE.harita + 250, () => this.haritaBitti()); this.hep();
  }
  isaret(k, i) { const d = this.d; if (d.c[k] !== undefined || i !== (i | 0) || !IL[i]) return null; d.c[k] = i; if (Object.keys(d.c).length === 4) { this.sil(); this.sonra(500, () => this.haritaBitti()); } this.hep(); return null; }
  haritaBitti() { const d = this.d, kz = {}; this.o.forEach((o, k) => { const c = d.c[k]; if (c === d.h) o.bilen++; kz[k] = c === undefined ? 0 : this.ver(k, harPuan(c, d.h)); }); this.faza('hcevap', { ...d, kz }); this.hep(); this.sonra(SURE.hcevap, () => this.sonraki()); }
  // ---- kelime bombası: fitilin boyunu kimse bilmez
  bomba() {
    let ilk = 0; this.o.forEach((o, k) => { if (o.p < this.o[ilk].p) ilk = k; }); if (this.i) ilk = (this.d.k + 1) % 4; const w = sec(KELIME); this.faza('bomba', { k: ilk, w, h: ilkHarf(w), l: [{ k: -1, w }], el: 0 }); const f = 17000 + Math.random() * 15000; this.sonra(f, () => this.patla()); this.botDusun(); this.hep();
  }
  botDusun() {
    const d = this.d, b = this.botMu(d.k), el = d.el, k = d.k; if (!b) return; const takil = Math.random() < [0, .3, .16, .06][b] ? 5000 : 0;
    this.sonra(1500 + Math.random() * (5200 - b * 1100) + takil, () => { if (this.d !== d || d.el !== el || d.k !== k) return; const a = BILINEN.filter(w => duz(w)[0] === duz(d.h) && !d.l.some(x => x.w === w) && !/[ĞJ]$/.test(w)); if (a.length) this.zincir(k, sec(a)); });
  }
  zincir(k, m) {
    const d = this.d; if (k !== d.k) return 'Bomba sende değil'; const y = buyut(m).replace(/ /g, ''), a = duz(y); if (a.length < 2) return 'Bir kelime yaz'; if (a[0] !== duz(d.h)) return d.h + ' ile başlamalı';
    const w = this.o[k].bot ? y : sozluk ? sozluk.get(a) : a.length > 2 ? y : null; if (!w) return y + ' sözlükte yok'; if (d.l.some(x => x.w === w)) return w + ' söylendi'; d.l.push({ k, w }); this.o[k].kelime++; this.ver(k, 10); d.w = w; d.h = ilkHarf(w); d.el++; d.k = (k + 1) % 4; this.botDusun(); this.hep(); return null;
  }
  patla() { const d = this.d, kz = {}; this.o.forEach((_, k) => { kz[k] = this.ver(k, k === d.k ? -40 : 30); }); const a = BILINEN.filter(w => duz(w)[0] === duz(d.h) && !d.l.some(x => x.w === w)); this.faza('patla', { ...d, kz, oneri: a.length ? sec(a) : '' }); this.hep(); this.sonra(SURE.patla, () => this.sonraki()); }
  // ---- 30 saniye: herkes kendi sorularını çözer, dördü de aynı sırayla aynı soruları görür
  hizli() {
    this.sl = sorular(50, this.r, GOR); GOR.ekle(this.sl.slice(0, 20).map(q => q.s)); this.faza('hizli', { n: [0, 0, 0, 0], s: [0, 0, 0, 0], kz: [0, 0, 0, 0], g: [null, null, null, null] });
    const at = (k, b) => this.sonra(1700 + Math.random() * (5400 - b * 1100), () => { const q = this.sl[this.d.n[k]]; if (q) this.hizCevap(k, Math.random() < BILGI[b] ? q.d : (q.d + 1) % 4); at(k, b); }); this.botlar(at); this.sonra(SURE.hizli + 250, () => this.sonraki()); this.hep();
  }
  hizCevap(k, i) { const d = this.d, q = this.sl[d.n[k]]; if (!q || i !== (i | 0) || i < 0 || i > 3) return null; const dogru = i === q.d; d.n[k]++; d.g[k] = { dogru, c: q.c[q.d], n: d.n[k] }; if (dogru) { d.s[k]++; this.o[k].bilen++; d.kz[k] += this.ver(k, 40 + Math.min(5, d.s[k] - 1) * 10); } else { d.s[k] = 0; d.kz[k] += this.ver(k, -10); } this.hep(); return null; }
  bitir() { const s = this.o.map((o, k) => k).sort((a, b) => this.o[b].p - this.o[a].p || this.o[b].bilen + this.o[b].kelime - this.o[a].bilen - this.o[a].kelime || a - b); this.faza('bitti', { s }, this.sure ? 30000 : 0); if (this.sure) this.sonra(30000, () => this.yeni()); this.hep(); }
  yeni() { this.kur(); this.sonrakiTur(); }
  /** Oyuncudan gelen hamle; hata yazısı döner */
  al(k, h) {
    if (!h || this.o[k].bot || this.bitti) return null; const f = this.faz;
    if (h.t === 'devam') { if (f !== 'bitti') return null; this.hazir.add(k); if (this.o.every((_, i) => this.botMu(i) || this.hazir.has(i))) this.yeni(); return null; }
    if (h.n !== this.no) return null; // geç kalan dokunuş önceki sorunundu
    if (f === 'soru' || f === 'final') { const o = this.o[k], d = this.d; if (h.t === 'c') return this.cevapla(k, h.i); if (f === 'final' || d.c[k]) return null; if (h.t === 'yari' && o.yari) { o.yari = 0; d.kapali[k] = karma([0, 1, 2, 3].filter(i => i !== d.q.d)).slice(0, 2); this.gonder(k); } else if (h.t === 'cift' && o.cift) { o.cift = 0; d.ikiz[k] = 1; this.hep(); } return null; }
    if (f === 'bitki' && h.t === 'c') return this.bitkiCevap(k, h.i); if (f === 'bcevap' && h.t === 'gec') { this.gecti.add(k); if (this.o.every((_, i) => this.botMu(i) || this.gecti.has(i))) { this.sil(); this.sonraki(); } return null; }
    if (f === 'bahis' && h.t === 'b') return this.bahis(k, h.y); if (f === 'duello' && h.t === 'w') return this.soz(k, h.w); if (f === 'bomba' && h.t === 'w') return this.zincir(k, h.w); if (f === 'harita' && h.t === 'i') return this.isaret(k, h.i); if (f === 'hizli' && h.t === 'c' && h.q === this.d.n[k]) return this.hizCevap(k, h.i); return null;
  }
  gorunum(k) {
    const d = this.d, f = this.faz, ben = this.o[k], v = { oyun: 'yar', mod: this.ayar.mod, bolum: this.ayar.bolum || 0, mac: this.sayac, no: this.no, faz: f, kalan: this.son ? Math.max(0, this.son - Date.now()) : 0, top: this.top * this.hiz, ben: k, tur: this.tur ? { t: this.tur.t, no: this.ti + 1, say: this.turlar.length, i: this.i + 1, n: this.tur.n, kat: this.tur.kat || '' } : null, o: this.o.map(({ ad, av, p, bot, kopuk, bilen, kelime }) => ({ ad, av, p, bot: !!bot, kopuk: !!kopuk, bilen, kelime })), yari: ben.yari, cift: ben.cift };
    if (f === 'soru' || f === 'final') Object.assign(v, { q: { k: d.q.k, s: d.q.s, c: d.q.c }, verdi: Object.keys(d.c).map(Number), sec: d.c[k]?.i ?? -1, kapali: d.kapali[k] || [], ikiz: d.ikiz[k] || 0, b: f === 'final' ? d.b : undefined });
    if (f === 'bitki') { const { tip, b, k: gr, s, c } = d.q; Object.assign(v, { q: { tip, b: tip === 'resim' ? -1 : b, k: gr, s, c }, verdi: Object.keys(d.c).map(Number), sec: d.c[k]?.i ?? -1 }); }
    if (f === 'bcevap') Object.assign(v, { q: d.q, c: Object.fromEntries(Object.entries(d.c).map(([a, b]) => [a, b.i])), kz: d.kz, hizli: d.hizli });
    if (f === 'cevap') Object.assign(v, { q: d.q, c: Object.fromEntries(Object.entries(d.c).map(([a, b]) => [a, b.i])), kz: d.kz, son: d.son }); if (f === 'bahis') Object.assign(v, { verdi: Object.keys(d.b).map(Number), y: d.b[k] ?? -1 });
    if (f === 'duello') Object.assign(v, { kat: d.kat, l: d.l, kz: d.kz }); if (f === 'dcevap') Object.assign(v, d); if (f === 'harita') Object.assign(v, { h: d.h, verdi: Object.keys(d.c).map(Number), sec: d.c[k] ?? -1 }); if (f === 'hcevap') Object.assign(v, { h: d.h, c: d.c, kz: d.kz });
    if (f === 'bomba' || f === 'patla') Object.assign(v, { k: d.k, w: d.w, h: d.h, l: d.l.slice(-7), el: d.el, kz: d.kz, oneri: d.oneri, kalan: 0, top: 0 }); if (f === 'hizli') { const q = this.sl[d.n[k]]; Object.assign(v, { q: q && { k: q.k, s: q.s, c: q.c }, n: d.n[k], seri: d.s[k], g: d.g[k] }); } if (f === 'bitti') Object.assign(v, { s: d.s }); return v;
  }
  koptu(k) { const o = this.o[k]; if (o.bot) return; o.kopuk = 1; if (this.faz === 'bomba' && this.d.k === k) this.botDusun(); if (this.faz === 'bitti' && this.hazir.size && this.o.every((_, i) => this.botMu(i) || this.hazir.has(i))) this.yeni(); else this.hep(); }
  dondu(k) { this.o[k].kopuk = 0; this.hep(); }
}
