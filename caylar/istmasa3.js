// İstanbul masasının 3 boyutlu ekranı: yazılar ve düğmeler üstte HTML, tahta ist3d.js. WebGL yoksa app.js düz tahtayı açar.
import { e, $, ben, yuz, cal } from './ortak.js'; import * as I from './istanbul.js'; import { IstMasa, RENK } from './istmasa.js'; import { Tahta3 } from './ist3d.js';
const HIZ = +new URLSearchParams(location.search).get('hiz') || 1;
export class IstMasa3 extends IstMasa {
  ekran(kok, kod) {
    this.cv = e('canvas.uc'); const q = new Image(); q.src = 'img/yuzler.webp'; this.yuzH = q.decode().catch(() => { });
    kok.replaceChildren(this.d = e('div.masa.ist.ist3', this.cv, this.kisi = e('div.kisiler'), this.sahne = e('div.sahne', this.zarD = e('div.zarlar', e('i'), e('i')), this.duy = e('p.duyuru'), this.is = e('div.is')), e('div.altcubuk', this.turD = e('span'), kod ? e('span', 'Oda ' + kod) : null, this.sureD = e('span')), e('div.yanD', e('button', { onclick: () => this.takasAc() }, 'Takas'), e('button', { onclick: () => this.lafAc() }, 'Laf at'), e('button', { onclick: () => this.g.cik() }, 'Kalk')), this.amcaD = e('div.amca', yuz(0, 40), e('p')), this.kat = e('div.katman')));
    this.t = new Tahta3(this.cv, { renk: RENK, yuzler: q, tikla: i => this.kart(i) }); this.t.takip = !!ben.kamera; this.cv.masa = this; this.boyO = new ResizeObserver(() => this.t.boy()); this.boyO.observe(this.cv);
  }
  kapat() { super.kapat(); this.boyO.disconnect(); this.t.kapat(); }
  async isle() { await this.yuzH; return super.isle(); }
  piyonlar() { this.t.piyonKur(this.v.o.map((o, k) => ({ av: o.av, y: this.yer[k] }))); this.ilkCiz = true; }
  piyonKoy() { if (!this.t?.piy || !this.yer) return; this.v.o.forEach((o, k) => { this.t.piy[k].g.visible = !o.iflas; }); this.t.yerles(false, this.yer); }
  async zarAt(o, w) { cal('zar'); await this.t.at(o.a, o.b, 1250 * HIZ, () => cal('zar1')); await w(250); }
  async yuru(o, w) { this.t.izle(o.k); await w(200); const ms = Math.max(95, 190 - o.n * 3); for (let i = 1; i <= o.n && !this.bitti; i++) { const h = (o.a + i) % 40; this.yer[o.k] = h; await this.t.zipla(o.k, h, ms * HIZ); cal('adim'); if (i % 2) this.t.izle(o.k); } this.t.izle(o.k); this.t.yerles(false, this.yer); }
  sahipAt(y, k) { const v = this.v; this.t.kareKur(y, { k, kira: I.kira(v, y), ipo: 0, kat: 0, av: v.o[k].av }, true); }
  binaDik() { this.mulkCiz(true); }
  paraUcur(k, kime, n) { this.t.genel(); this.t.para(k, kime, n); const d = [this.kisi.children[k], this.kisi.children[kime]]; d.forEach((x, i) => { if (!x) return; const b = e('em.parE' + (i ? '.art' : ''), (i ? '+' : '-') + n); x.append(b); setTimeout(() => b.remove(), 1500); }); }
  mulkCiz(canli) { const v = this.v, ilk = this.ilkCiz; this.ilkCiz = false; for (const y of I.MULK) this.t.kareKur(y, { k: v.sah[y], kira: v.sah[y] >= 0 ? I.kira(v, y) : 0, ipo: v.ipo[y], kat: v.kat[y], av: v.sah[y] >= 0 ? v.o[v.sah[y]].av : 0 }, canli ?? !ilk); this.t.saat(v.tur); this.t.lodos = v.lodos >= v.tur; }
  dikGoster(a) { this.t.h.forEach((x, i) => { x.c.visible = a.includes(i); }); }
  parla(i) { const m = this.t.h[i].ust, x = this.t.h[i].m; this.t.an(700, t => { const s = Math.sin(t * Math.PI); m.emissive.set('#ffcf5a'); m.emissiveIntensity = s * .5; x.position.y = .1 - s * .05; }); }
  ciz(ilk) { super.ciz(ilk); this.zarD.classList.remove('ac'); const v = this.v; if (v.faz === 'bitti') return this.t.genel(); const ak = v.sira === v.ben && ['al', 'soru'].includes(v.faz); if (ak) this.t.izle(v.ben, true); else this.t.genel(); }
}
export const ucVar = () => { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); g?.getExtension('WEBGL_lose_context')?.loseContext(); return !!g; } catch { return false; } };
