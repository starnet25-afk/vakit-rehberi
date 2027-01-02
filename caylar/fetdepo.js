// Türkiye fethi kayıtları: Bulut (Firebase, REST ile) ve Yerel (deneme modu) · Designed ByNoKTa
// Yer anahtarı: k_<ilçe>_<köy sırası>, c_<ilçe>, v_<plaka>. İlçe = plaka (2 hane) + ilçe sırası (2 hane).
import AYAR from './fbayar.js'; import { tohum } from './banka.js';
export const GUN = 864e5, ESIK = { k: 6, c: 7, v: 8 }, ilOf = y => y.slice(2, 4), yen = (p, s, dp, ds) => p > dp || p === dp && s < ds;
export const HATA = { EMAIL_EXISTS: 'Bu e-postayla zaten üye olunmuş. Giriş yap.', INVALID_LOGIN_CREDENTIALS: 'E-posta ya da şifre yanlış.', EMAIL_NOT_FOUND: 'Bu e-postayla üye bulunamadı.', INVALID_PASSWORD: 'E-posta ya da şifre yanlış.', INVALID_EMAIL: 'E-posta adresi hatalı görünüyor.', MISSING_PASSWORD: 'Şifreni yaz.', WEAK_PASSWORD: 'Şifre en az 6 karakter olmalı.', USER_DISABLED: 'Bu üyelik kapatılmış.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Çok fazla deneme oldu. Biraz sonra tekrar dene.', CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Güvenlik için çıkış yapıp yeniden giriş yap, sonra tekrar dene.', ad: 'Bu takma ad alınmış. Başka bir ad seç.', uzak: 'Bugünkü uzak sefer hakkını kullandın. Yarın yenilenir.', ilk: 'Bugünkü 10 ilk bayrak denemen bitti. Yarın yeniden gel.', bugun: 'Burayı bugün denedin. Yarın yine gelebilirsin.', izin: 'Olmadı: burası az önce değişti ya da koruma altında. Haritayı yeniledim.', ag: 'İnternete ulaşılamadı. Bağlantını kontrol et.' };
const hata = k => Object.assign(new Error(HATA[k] || 'Beklenmeyen bir sorun oldu (' + k + ').'), { kod: k });
const SAKLA = 'cb_fetih', oku = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }, koy = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
export const adK = s => s.replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, h => 'cgiosuaiu'['çğıöşüâîû'.indexOf(h)]).replace(/[^a-z0-9]/g, '');
// ---- Firestore değerleri
const ver = v => v === null ? { nullValue: null } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v } : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(ver) } } : v instanceof Date ? { timestampValue: v.toISOString() } : { mapValue: { fields: alan(v) } };
const alan = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, ver(v)]));
const al = v => 'stringValue' in v ? v.stringValue : 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'booleanValue' in v ? v.booleanValue : 'timestampValue' in v ? Date.parse(v.timestampValue) : 'mapValue' in v ? ac(v.mapValue.fields) : 'arrayValue' in v ? (v.arrayValue.values || []).map(al) : null;
const ac = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, al(v)]));

export class Bulut {
  constructor(a = AYAR) { this.a = a; this.il = new Map(); this.fark = 0; this.deneme = false; const y = a.yerel; this.KIM = (y ? `http://${y}:9099/` : 'https://') + 'identitytoolkit.googleapis.com/v1/accounts:'; this.TAZE = (y ? `http://${y}:9099/` : 'https://') + 'securetoken.googleapis.com/v1/token'; this.YOL = `projects/${a.projectId}/databases/(default)/documents`; this.VT = (y ? `http://${y}:8080/v1/` : 'https://firestore.googleapis.com/v1/') + this.YOL; this.o = oku(SAKLA + '_o', null); this.ben = this.o?.ben || null; const c = this.ben && oku(SAKLA + '_h_' + this.ben.id, null); if (c) { this.il = new Map(c.il); this.son = c.son; } }
  simdi() { return Date.now() + this.fark; }
  async iste(u, g, ek = {}) { let r, c; try { r = await fetch(u, { method: 'POST', ...ek, headers: { 'content-type': 'application/json', ...ek.headers }, body: g && JSON.stringify(g) }); c = await r.json().catch(() => ({})); } catch { throw hata('ag'); } if (!r.ok) { const x = (Array.isArray(c) ? c[0] : c)?.error || {}; throw Object.assign(hata(x.status === 'PERMISSION_DENIED' ? 'izin' : String(x.message || r.status).split(' ')[0]), { durum: x.status, ham: x.message }); } return c; }
  async jeton() { if (!this.o) throw hata('ag'); if (this.o.bit > Date.now() + 6e4) return this.o.j; const r = await this.iste(`${this.TAZE}?key=${this.a.apiKey}`, { grant_type: 'refresh_token', refresh_token: this.o.r }); this.o.j = r.id_token; this.o.r = r.refresh_token; this.o.bit = Date.now() + r.expires_in * 1e3; koy(SAKLA + '_o', this.o); return this.o.j; }
  async vt(yol, g, ek) { return this.iste(this.VT + yol, g, { ...ek, headers: { authorization: 'Bearer ' + await this.jeton() } }); }
  yazma(w) { return this.vt(':commit', { writes: w }).then(r => { this.fark = Date.parse(r.commitTime) - Date.now(); return r; }); }
  yol(...p) { return this.YOL + '/' + p.join('/'); }
  alan(o) { return alan(o); } saat(a) { return { fieldPath: a, setToServerValue: 'REQUEST_TIME' }; }
  /** Tek belge; yoksa null. basHam: sunucunun tam saati, aynen geri yazmak için */
  async belge(...p) { try { const d = await this.vt('/' + p.join('/'), undefined, { method: 'GET' }); return { id: p[1], ...ac(d.fields), basHam: d.fields?.bas }; } catch (h) { if (h.durum === 'NOT_FOUND') return null; throw h; } }
  async sor(k, kos, sira, en) { const r = await this.vt(':runQuery', { structuredQuery: { ...(sira && { orderBy: sira }), ...(en && { limit: en }), from: [{ collectionId: k }], where: kos.length === 1 ? kos[0] : { compositeFilter: { op: 'AND', filters: kos } } } }); if (r[0]?.readTime) this.fark = Date.parse(r[0].readTime) - Date.now(); return r.filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...ac(x.document.fields) })); }
  kos(a, v, op = 'EQUAL') { return { fieldFilter: { field: { fieldPath: a }, op, value: ver(v) } }; }
  // ---- üyelik
  oturum(r, ben) { this.o = { j: r.idToken, r: r.refreshToken, bit: Date.now() + r.expiresIn * 1e3, ben }; this.ben = ben; koy(SAKLA + '_o', this.o); }
  async kaydol(posta, sifre, ad, y) {
    const r = await this.iste(`${this.KIM}signUp?key=${this.a.apiKey}`, { email: posta, password: sifre, returnSecureToken: true }); this.oturum(r, null); return this.adAl(r.localId, ad, y);
  }
  async adAl(id, ad, y) {
    try { await this.yazma([{ update: { name: this.yol('adlar', adK(ad)), fields: alan({ u: id }) }, currentDocument: { exists: false } }, { update: { name: this.yol('oyuncu', id), fields: alan({ ad, k: adK(ad), y }) }, updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }]); } catch (h) { if (['ALREADY_EXISTS', 'PERMISSION_DENIED', 'FAILED_PRECONDITION'].includes(h.durum)) throw Object.assign(hata('ad'), { adsiz: id }); throw h; }
    this.ben = { id, ad, y }; this.o.ben = this.ben; koy(SAKLA + '_o', this.o); return this.ben;
  }
  async gir(posta, sifre) {
    const r = await this.iste(`${this.KIM}signInWithPassword?key=${this.a.apiKey}`, { email: posta, password: sifre, returnSecureToken: true }); this.oturum(r, null);
    let d; try { d = ac((await this.vt('/oyuncu/' + r.localId, undefined, { method: 'GET' })).fields); } catch (h) { if (h.durum === 'NOT_FOUND') throw Object.assign(hata('adsiz'), { adsiz: r.localId }); throw h; }
    this.ben = { id: r.localId, ad: d.ad, y: d.y }; this.o.ben = this.ben; koy(SAKLA + '_o', this.o); return this.ben;
  }
  unuttum(posta) { return this.iste(`${this.KIM}sendOobCode?key=${this.a.apiKey}`, { requestType: 'PASSWORD_RESET', email: posta }, { headers: { 'X-Firebase-Locale': 'tr' } }); }
  cik() { localStorage.removeItem(SAKLA + '_o'); if (this.ben) localStorage.removeItem(SAKLA + '_h_' + this.ben.id); this.o = this.ben = null; this.il = new Map(); this.son = null; }
  async sil() { await this.tazele(); for (const [y] of this.hepsi().filter(([, d]) => d.u === this.ben.id)) await this.birak(y); for (const k of ['cevrim', 'vspuan', 'davet']) await this.yazma([{ delete: this.yol(k, this.ben.id) }]).catch(() => { }); await this.yazma([{ delete: this.yol('adlar', adK(this.ben.ad)) }, { delete: this.yol('oyuncu', this.ben.id) }]); await this.yazma([{ delete: this.yol('uzak', this.ben.id) }]).catch(() => { }); await this.iste(`${this.KIM}delete?key=${this.a.apiKey}`, { idToken: await this.jeton() }); this.cik(); }
  // ---- harita
  hepsi() { const o = []; for (const d of this.il.values()) for (const k in d) if (d[k]?.u) o.push([k, d[k]]); return o; }
  yerOku(y) { return this.il.get(ilOf(y))?.[y] || null; }
  async tazele() { const l = await this.sor('il', [this.kos('g', new Date(this.son || 0), 'GREATER_THAN')]); for (const d of l) { this.il.set(d.id, d); this.son = Math.max(this.son || 0, d.g); } if (l.length) koy(SAKLA + '_h_' + this.ben.id, { il: [...this.il], son: this.son }); return l.length; }
  gun() { return Math.floor((this.simdi() + 108e5) / GUN); }
  sefer(y) { return `${this.ben.id}_${y}_${this.gun()}`; }
  /** Bugünkü uzak sefer ve ilk bayrak sayıları {u, i} */
  get hak() { return this.uz?.g === this.gun() ? this.uz : { g: this.gun(), u: 0, i: 0 }; }
  async hakBak() { try { this.uz = await this.belge('uzak', this.ben.id); this.eskiKural = false; } catch (h) { if (h.durum !== 'PERMISSION_DENIED') throw h; this.eskiKural = true; } }
  async basla(y, on = []) {
    const id = this.sefer(y), w = [{ update: { name: this.yol('sefer', id), fields: alan({ u: this.ben.id, yer: y, on, p: -1, s: 0 }) }, updateTransforms: [{ fieldPath: 'bas', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }], a = { uzak: 'u', ilk: 'i' }[on[0]], red = h => ['ALREADY_EXISTS', 'PERMISSION_DENIED', 'FAILED_PRECONDITION'].includes(h.durum); let uz;
    if (a) { await this.hakBak(); const { g, u, i } = this.hak; uz = { g, u, i, y }; if (++uz[a] > (a === 'u' ? 1 : 10)) throw hata(on[0]); }
    try { await this.yazma(uz ? [...w, { update: { name: this.yol('uzak', this.ben.id), fields: alan(uz) } }] : w); if (uz) this.uz = uz; } catch (h) { if (this.eskiKural && uz) { await this.yazma(w).catch(() => { throw hata('bugun'); }); this.uz = uz; return id; } throw red(h) ? hata('bugun') : h; } return id;
  }
  ilYaz(y, d, ek = []) { return { update: { name: this.yol('il', ilOf(y)), fields: alan(d ? { son: y, [y]: d } : { son: y }) }, updateMask: { fieldPaths: ['son', y] }, updateTransforms: [{ fieldPath: 'g', setToServerValue: 'REQUEST_TIME' }, ...ek.map(a => ({ fieldPath: y + '.' + a, setToServerValue: 'REQUEST_TIME' }))] }; }
  /** Sorular bitti: geçtiyse boş yeri alır, sahipli yere meydan okur */
  async bitir(id, y, p, s, sorular) {
    const sf = { update: { name: this.yol('sefer', id), fields: alan({ p, s }) }, updateMask: { fieldPaths: ['p', 's'] }, currentDocument: { exists: true } }; if (p < ESIK[y[0]]) { await this.yazma([sf]); return 'olmadi'; }
    await this.tazele(); const e = this.yerOku(y), b = this.ben;
    if (!e) { await this.dene([sf, this.ilYaz(y, { u: b.id, a: b.ad, y: b.y, p, s, o: '', d: '' }, ['t'])]); return 'aldin'; }
    await this.dene([sf, { update: { name: this.yol('duello', id), fields: alan({ yer: y, sal: b.id, salA: b.ad, salY: b.y, sav: e.u, savA: e.a, p, s, so: sorular, acik: true, kaz: '', dp: 0, ds: 0, g1: false, g2: false }) }, updateTransforms: [{ fieldPath: 'bas', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }, { update: { name: this.yol('il', ilOf(y)), fields: alan({ son: y, [y]: { d: id } }) }, updateMask: { fieldPaths: ['son', y + '.d'] }, updateTransforms: [{ fieldPath: 'g', setToServerValue: 'REQUEST_TIME' }] }]); return 'saldiri';
  }
  async dene(w) { try { await this.yazma(w); } catch (h) { await this.tazele().catch(() => { }); throw h; } await this.tazele(); }
  async duellolar() { const [a, b] = await Promise.all([this.sor('duello', [this.kos('sal', this.ben.id), this.kos('g1', false)]), this.sor('duello', [this.kos('sav', this.ben.id), this.kos('g2', false)])]); return [...a, ...b].sort((x, y) => x.bas - y.bas); }
  /** Savunma bitti ya da 24 saat doldu (dp, ds verilmezse yeri alırkenki puan savunur) */
  async karar(d, dp, ds) {
    await this.tazele(); const e = this.yerOku(d.yer); if (!e || e.d !== d.id) { await this.goruldu(d).catch(() => { }); return null; } if (dp === undefined) { dp = e.p; ds = e.s; } const kaz = yen(d.p, d.s, dp, ds) ? 'sal' : 'sav';
    await this.dene([{ update: { name: this.yol('duello', d.id), fields: alan({ acik: false, kaz, dp, ds }) }, updateMask: { fieldPaths: ['acik', 'kaz', 'dp', 'ds'] }, currentDocument: { exists: true } }, kaz === 'sal' ? this.ilYaz(d.yer, { u: d.sal, a: d.salA, y: d.salY, p: d.p, s: d.s, o: e.a, d: '' }, ['t']) : this.ilYaz(d.yer, { u: e.u, a: e.a, y: e.y, p: e.p, s: e.s, o: e.o, d: '' }, ['t'])]); return kaz;
  }
  goruldu(d) { const a = d.sal === this.ben.id ? 'g1' : 'g2'; return this.yazma([{ update: { name: this.yol('duello', d.id), fields: alan({ [a]: true }) }, updateMask: { fieldPaths: [a] }, currentDocument: { exists: true } }]); }
  birak(y) { return this.dene([this.ilYaz(y, null)]); }
}

/** Deneme modu: kayıtlar bu cihazda, bazı yerler kahvenin müdavimlerinde */
const MUD = [['Kasap Hilmi', 5], ['Şükran Teyze', 4], ['Niyazi', 3], ['Cemal', 1], ['Nermin Hanım', 7]];
export class Yerel {
  constructor() { this.deneme = true; this.k = oku(SAKLA + '_d', { il: null, sf: {}, du: [] }); if (!this.k.il) { const r = tohum(1453), il = {}; for (let p = 1; p < 82; p++) { const P = String(p).padStart(2, '0'), m = MUD[Math.floor(r() * 5)], d = il[P] = {}, y = (k, z) => { d[k] = { u: 'm' + z[1], a: z[0], y: z[1], p: 6 + Math.floor(r() * 3), s: 60 + Math.floor(r() * 50), t: Date.now() - 2 * GUN - r() * 9 * GUN, o: '', d: '' }; }; if (r() < .55) { y(`c_${P}01`, m); y(`k_${P}01_0`, m); y(`k_${P}01_2`, m); } if (r() < .5) y(`k_${P}00_${Math.floor(r() * 6)}`, MUD[Math.floor(r() * 5)]); if (r() < .08) y('v_' + P, m); } this.k.il = il; } this.il = new Map(Object.entries(this.k.il)); this.ben = this.k.ben || null; }
  simdi() { return Date.now(); } gun() { return Math.floor((Date.now() + 108e5) / GUN); } yaz() { this.k.il = Object.fromEntries(this.il); koy(SAKLA + '_d', this.k); }
  hepsi() { return Bulut.prototype.hepsi.call(this); } yerOku(y) { return Bulut.prototype.yerOku.call(this, y); }
  adla(ad, y) { this.ben = this.k.ben = { id: 'ben', ad, y }; this.yaz(); } async tazele() { return 0; } async duellolar() { return []; } async hakBak() { }
  get hak() { return this.k.uz?.g === this.gun() ? this.k.uz : { g: this.gun(), u: 0, i: 0 }; }
  async basla(y, on = []) { const id = y + '_' + this.gun(); if (this.k.sf[id]) throw hata('bugun'); if (on[0] === 'uzak') { if (this.hak.u) throw hata('uzak'); this.k.uz = { ...this.hak, u: 1 }; } this.k.sf = { ...Object.fromEntries(Object.entries(this.k.sf).filter(([a]) => a.endsWith('_' + this.gun()))), [id]: 1 }; this.yaz(); return id; }
  async bitir(id, y, p, s) { if (p < ESIK[y[0]]) return 'olmadi'; const e = this.yerOku(y), b = this.ben, d = this.il.get(ilOf(y)), al = o => { d[y] = { u: 'ben', a: b.ad, y: b.y, p, s, t: Date.now(), o, d: '' }; this.yaz(); }; if (!e) { al(''); return 'aldin'; } this.rakip = [5 + Math.floor(Math.random() * 5), 50 + Math.floor(Math.random() * 60)]; if (yen(p, s, ...this.rakip)) { al(e.a); return 'aldin'; } e.t = Date.now(); this.yaz(); return 'yenildin'; }
  async birak(y) { delete this.il.get(ilOf(y))[y]; this.yaz(); } cik() { localStorage.removeItem(SAKLA + '_d'); this.ben = null; }
}
export const depo = () => !window.FET_DENEME && (AYAR || window.FB_TEST) ? new Bulut(window.FB_TEST || AYAR) : new Yerel();
