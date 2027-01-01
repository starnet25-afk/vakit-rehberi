// Satranç ekranı: telefonda tahta ortada, oyuncular üstte ve altta; geniş ekranda yanda. WebGL yoksa düz tahta.
import { e, $, ben, yaz, yuz, cal, lafSoyle, bildir, pencere, kapat, unvan, soyle } from './ortak.js';
import { SONUC } from './satranc.js'; import { SatTahta } from './sat3d.js'; import { tasUrl } from './satas.js'; import { LAF } from './sozler.js'; import { amca, olur, mesgul } from './konus.js';
const ADI = ['', 'Piyon', 'At', 'Fil', 'Kale', 'Vezir', 'Şah'], PUAN = [0, 1, 3, 3, 5, 9, 0], sa = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, resim = (p, a = '') => e('img', { src: tasUrl(p), alt: a, draggable: 'false' });
class Duz { // WebGL olmayan cihaz için
  constructor(d, { bas }) { this.d = d; this.h = Array.from({ length: 64 }, (_, i) => e('button' + (((i >> 3) + i) % 2 ? '.koyu' : ''), { onclick: () => bas(i, i), 'aria-label': 'abcdefgh'[i & 7] + (8 - (i >> 3)) })); d.append(...this.h); }
  kapat() { } boy() { } kamera() { this.d.classList.toggle('ters', this.ters); } esitle(b) { b.forEach((p, i) => { if (this.h[i].dataset.p === String(p)) return; this.h[i].dataset.p = p; this.h[i].replaceChildren(...(p ? [resim(p, ADI[Math.abs(p)])] : [])); }); } async git() { } al() { }
  isaret({ son = [], sec = -1, git = [], sah = -1 }) { this.h.forEach((x, i) => { x.classList.toggle('son', !!son?.includes(i)); x.classList.toggle('sec', i === sec); x.classList.toggle('git', git.includes(i)); x.classList.toggle('sah', i === sah); }); }
}
export class SatMasa {
  constructor(kok, { hamle, soz, cik, kod, duz }) {
    this.g = { hamle, soz, cik }; this.kuyruk = []; this.sec = -1; const kisi = () => e('div.skisi');
    kok.replaceChildren(this.d = e('div.sat', this.rak = kisi(), this.yer = e('div.stahta' + (duz ? '.duzT' : '')), this.sen = kisi(), e('div.spanel', this.bil = e('p.sbil', { role: 'status' }), this.yaziD = e('p.syazi'), this.izD = e('p.sizle'), this.dug = e('div.sdug'), kod ? e('p.skod', 'Oda ' + kod) : null), this.amD = e('div.amca', yuz(0, 40), e('p'))));
    const o = { bas: (t, y) => this.dokun(t, y), birak: (a, b) => this.dene(a, b) }; if (duz) this.t = new Duz(this.yer, o); else { this.yer.append(this.cv = e('canvas')); this.t = new SatTahta(this.cv, o); this.t.ustten = !!ben.satU; this.cv.masa = this; this.boyO = new ResizeObserver(() => this.t.boy()); this.boyO.observe(this.yer); } this.saat = setInterval(() => this.sayac(), 200);
  }
  kapat() { this.bitti = true; clearInterval(this.saat); clearTimeout(this.az); this.boyO?.disconnect(); this.t.kapat(); }
  uyar(n) { bildir(n); this.terKapat(); this.isaretle(); this.t.esitle(this.v.b); }
  goster(v) { this.kuyruk.push(v); if (!this.cal) this.isle(); }
  async isle() {
    this.cal = true; while (this.kuyruk.length && !this.bitti) {
      const v = this.kuyruk.shift(), e0 = this.v, ters = v.renk === -1; this.v = v; this.al = Date.now(); if (!e0 || e0.el !== v.el) { kapat(); $('.ssonuc', this.d)?.remove(); } if (this.t.ters !== ters) { this.t.ters = ters; this.t.kamera(); }
      const o = v.olay, yeni = !e0 || e0.sayac !== v.sayac; this.sec = yeni ? -1 : this.sec; this.terKapat();
      if (e0 && yeni && e0.el === v.el && v.sayac === e0.sayac + 1 && o.t === 'oyna') { this.t.isaret({ son: [o.a, o.b] }); if (o.h === 1) this.t.al((o.a & 56) | (o.b & 7)); if (o.h === 2) this.t.git(o.b > o.a ? o.b + 1 : o.b - 2, o.b > o.a ? o.b - 1 : o.b + 1); await this.t.git(o.a, o.b); cal(o.y ? 'at' : 'koy'); if (o.y) navigator.vibrate?.(25); }
      if (this.bitti) return; this.t.esitle(v.b); this.isaretle(); this.ciz(); if (yeni) this.soz(v, e0);
    } this.cal = false;
  }
  isaretle() { const v = this.v, g = this.sec >= 0 ? [...new Set(v.gidilir.filter(h => h[0] === this.sec).map(h => h[1]))] : []; this.t.isaret({ son: v.son, sec: this.sec, git: g, sah: v.sahta ? v.b.indexOf(6 * v.s) : -1 }); }
  /** Dönen değer: sürüklenebilecek taşın karesi */
  dokun(t, y) {
    const v = this.v; if (!v || v.faz !== 'oyun' || !v.renk || this.ter) return -1; const bnm = i => i >= 0 && v.b[i] * v.renk > 0, gid = i => i >= 0 && v.gidilir.some(h => h[0] === this.sec && h[1] === i); if (this.sec >= 0) { const i = gid(y) ? y : gid(t) ? t : -1; if (i >= 0 && !bnm(t)) { this.dene(this.sec, i); return -1; } if (gid(y) && !bnm(y)) { this.dene(this.sec, y); return -1; } }
    const oy = i => bnm(i) && v.gidilir.some(h => h[0] === i), i = oy(t) ? t : oy(y) ? y : bnm(t) ? t : bnm(y) ? y : -1; if (i < 0) { this.sec = -1; this.isaretle(); return -1; } if (!v.gidilir.length) { bildir('Sıra rakibinde'); return -1; } this.sec = i; cal('koy'); this.isaretle(); this.bil.textContent = v.gidilir.some(h => h[0] === i) ? (v.sahta ? 'Şah! Kurtulman gerek' : 'Sıra sende') : `${ADI[Math.abs(v.b[i])]} şu an oynayamaz`; return v.gidilir.some(h => h[0] === i) ? i : -1;
  }
  dene(a, b) { const l = this.v.gidilir.filter(h => h[0] === a && h[1] === b); if (!l.length) { if (a === b) { this.sec = a; this.isaretle(); } return false; } this.sec = -1; if (l.length > 1) { this.terfi(a, b); return true; } this.g.hamle({ t: 'oyna', a, b, p: 0 }); return true; }
  /** Piyon son sıraya vardı: taş seçilene kadar orada bekler. Ekranı açan dokunuş kapatmasın diye arka plana dokunmak hiçbir şey yapmaz. */
  async terfi(a, b) {
    const r = this.v.renk, v = this.v, sec = p => () => { this.terKapat(); this.g.hamle({ t: 'oyna', a, b, p }); }; this.ter = e('div.sterfiP', { role: 'dialog', 'aria-label': 'Piyon ne olsun?' }, e('b', 'Piyon ne olsun?'), e('div.sterfi', [5, 4, 3, 2].map(p => e('button', { onclick: sec(p) }, resim(p * r), e('span', ADI[p])))), e('button.link', { onclick: () => { this.terKapat(); this.t.esitle(this.v.b); this.isaretle(); } }, 'Vazgeç')); const d = this.ter;
    this.t.isaret({ son: [a, b] }); await this.t.git(a, b); cal('koy'); if (this.ter === d && !this.bitti && this.v === v) this.yer.append(d);
  }
  terKapat() { this.ter?.remove(); this.ter = null; }
  ciz() {
    const v = this.v, r = v.renk || 1, biz = r > 0 ? v.ak : v.ka, on = r > 0 ? v.ka : v.ak, sk = v.s > 0 ? v.ak : v.ka, fark = v.b.reduce((a, p) => a + PUAN[Math.abs(p)] * Math.sign(p), 0) * r;
    for (const [d, k, rn, f] of [[this.sen, biz, r, fark], [this.rak, on, -r, -fark]]) { const o = v.o[k]; d.className = 'skisi' + (v.faz === 'oyun' && sk === k ? ' sirada' : ''); d.dataset.k = k; d.replaceChildren(...[yuz(o.av, 42), e('span.sad', e('b', o.ad + (o.g ? ` (${o.g})` : '')), e('small', { 'data-r': v.yenen.some(p => p * rn < 0) ? -rn : 0 }, v.yenen.filter(p => p * rn < 0).sort((a, b) => PUAN[Math.abs(a)] - PUAN[Math.abs(b)]).map(p => resim(p)).concat(v.yenen.some(p => p * rn < 0) ? [] : [rn > 0 ? 'Beyaz' : 'Siyah']), f > 0 ? e('em', '+' + f) : null)), v.saat ? e('span.ssaat', sa(v.saat[rn > 0 ? 0 : 1])) : null].filter(Boolean)); }
    const sen = v.ben === sk; this.bil.textContent = v.faz === 'bitti' ? v.sonuc.n === 'pes' ? `${v.o[v.sonuc.k === v.ak ? v.ka : v.ak].ad} pes etti` : SONUC[v.sonuc.n] : !v.renk ? `İzliyorsun. Sıra ${v.o[sk].ad} oyuncusunda` : v.teklif >= 0 && v.teklif !== v.ben ? `${v.o[v.teklif].ad} beraberlik istiyor` : sen ? (v.sahta ? 'Şah! Kurtulman gerek' : 'Sıra sende') : `${v.o[sk].ad} düşünüyor`; this.bil.classList.toggle('sahB', !!(sen && v.sahta && v.faz === 'oyun'));
    const ilk = v.hn - v.yazi.length, l = []; v.yazi.forEach((y, j) => { const n = ilk + j; l.push(n % 2 ? y : `${n / 2 + 1}. ${y}`); }); this.yaziD.textContent = l.join('  '); const bek = v.o.filter((_, i) => i !== v.ak && i !== v.ka); this.izD.textContent = bek.length ? 'Bekleyen: ' + bek.map(o => o.ad).join(', ') : ''; this.izD.hidden = !bek.length;
    const B = (t, f, s = '') => e('button' + s, { onclick: f }, t), h = t => () => this.g.hamle({ t }); this.dug.replaceChildren(...[v.faz === 'oyun' && v.renk && v.teklif >= 0 && v.teklif !== v.ben ? [B('Kabul et', h('berabere'), '.ana'), B('Olmaz', h('olmaz'))] : null, v.geri && v.faz === 'oyun' ? B('Geri al', h('geri')) : null, this.cv ? B(this.t.ustten ? '3B görünüm' : 'Düz görünüm', () => { this.t.ustten = !this.t.ustten; ben.satU = +this.t.ustten; yaz(); this.t.kamera(); this.ciz(); }) : null, B('Laf at', () => this.lafAc()), v.faz === 'oyun' && v.renk ? B('Berabere', h('berabere')) : null, v.faz === 'oyun' && v.renk ? B('Pes et', () => pencere('Pes ediyor musun?', e('p', 'Bu eli rakibin kazanır.'), e('div.ikili', B('Devam et', () => kapat()), B('Pes et', () => { kapat(); this.g.hamle({ t: 'pes' }); }, '.ana')))) : null, B('Kalk', () => this.g.cik())].flat().filter(Boolean));
    if (v.faz === 'bitti') this.sonuc(v);
  }
  sayac() { const v = this.v; if (!v?.saat || v.faz !== 'oyun') return; const k = v.s > 0 ? 0 : 1, m = Math.max(0, v.saat[k] - (Date.now() - this.al)), d = (v.renk || 1) === (v.s > 0 ? 1 : -1) ? this.sen : this.rak, x = $('.ssaat', d); if (x) { x.textContent = sa(m); x.classList.toggle('az', m < 20000); } }
  soz(v, e0) {
    const o = v.olay, c = (a, n) => { if (olur(n) && (n === 1 || !mesgul())) this.konus(amca(a)); }; if (!e0 || o.t === 'bas') { cal('dagit'); return this.konus(amca('s_bas')); } if (v.faz === 'bitti') return this.konus(amca(v.sonuc.n === 'mat' ? 's_mat' : v.sonuc.n === 'pes' ? 's_pes' : v.sonuc.k < 0 ? 's_pat' : 'kaybet'));
    if (o.t === 'geri') return c('s_geri', .7); if (o.t === 'olmaz') { bildir(`${v.o[o.k].ad} beraberliği kabul etmedi`); return; } if (o.t === 'teklif') return cal('cay'); if (o.t !== 'oyna') return; if (o.sh) { cal('az'); return c('s_sah', .8); } if (o.p) return c('s_terfi', 1); if (o.h === 2) return c('s_rok', .8); if (o.y === 5) return c('s_vezir', 1); if (o.y > 1) return c('s_yedi', .5); if (o.y) return c('s_yedi', .15); c('s_dusun', .05);
  }
  konus(m) { $('p', this.amD).textContent = m; this.amD.classList.add('ac'); clearTimeout(this.az); this.az = setTimeout(() => this.amD.classList.remove('ac'), 3600); soyle(m); }
  sonuc(v) {
    if ($('.ssonuc', this.d)) return; const k = v.sonuc.k, iz = !v.renk, w = k === v.ben, b = k < 0, once = unvan(ben.xp).ad; if (!iz) { ben.satM = (ben.satM || 0) + 1; ben.xp += w ? 40 : b ? 20 : 10; if (w) ben.satG = (ben.satG || 0) + 1; else if (!b) ben.cay++; yaz(); } cal(w ? 'kazan' : iz || b ? 'sira' : 'kayip'); const un = unvan(ben.xp).ad;
    const dg = e('button.ana', { onclick: () => { dg.disabled = true; dg.textContent = 'Diğerleri bekleniyor'; this.g.hamle({ t: 'devam' }); } }, v.o.length > 2 ? 'Sıradaki oyun' : 'Rövanş'); setTimeout(() => { if (this.bitti || this.v !== v) return; this.d.append(e('div.ssonuc', e('img', { src: `img/amca_${w ? 'sevin' : b || iz ? 'sun' : 'utan'}.webp`, alt: '' }), e('div', e('h2', b ? 'Berabere' : w ? 'Kazandın!' : iz ? v.o[k].ad + ' kazandı' : 'Çaylar senden!'), e('p', (v.sonuc.n === 'pes' && !iz ? w ? 'Rakibin pes etti' : 'Pes ettin' : SONUC[v.sonuc.n]) + (iz ? '' : `. +${w ? 40 : b ? 20 : 10} deneyim`) + (un !== once ? `. Yeni unvanın: ${un}` : '')), e('div.ikili', e('button', { onclick: () => this.g.cik() }, 'Kalk'), dg)))); }, v.olay.t === 'oyna' ? 1500 : 300);
  }
  laf(k, i) { const d = [this.sen, this.rak].find(x => +x.dataset.k === k); if (!d) return; $('.balon', d)?.remove(); const b = e('span.balon', LAF[i]); d.append(b); lafSoyle(this.v.o[k].av, i); setTimeout(() => b.remove(), 3000); }
  lafAc() { pencere('Laf at', e('div.laflar', LAF.map((l, i) => e('button', { onclick: () => { kapat(); this.g.soz(i); } }, l)))); }
}
