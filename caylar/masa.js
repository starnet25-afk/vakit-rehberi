// Okey masası ekranı (yatay). Görünümü sunucudan alır, yalnız ıstaka dizilişini kendisi tutar.
import { e, $, ben, yaz, yuz, cal, soyle, lafSoyle, bildir, pencere, kapat, unvan } from './ortak.js';
import { ham, deger, diz, bittiMi, coz, cift } from './okey.js';
import { LAF } from './sozler.js'; import { amca, olur, mesgul } from './konus.js';
const YER = ['alt', 'sag', 'ust', 'sol'];
export function tas(t, ok, kapali) {
  const x = e('div.tas'); if (kapali) { x.classList.add('ters'); return x; }
  const h = ham(t); if (!h) { x.classList.add('sahte'); x.append(e('b', '✿'), e('i')); return x; }
  x.classList.add('r' + h.c); if (ok && !deger(t, ok)) x.classList.add('okey'); x.append(e('b', String(h.n)), e('i')); return x;
}
export class Masa {
  /** Istakanın bir rafına sığan taş */
  get N() { return 15; }
  constructor(kok, { hamle, soz, cik, kod }) {
    this.g = { hamle, soz, cik }; this.y = Array(2 * this.N).fill(null); this.el = new Map(); this.v = null; this.kok = kok;
    kok.replaceChildren(this.d = e('div.masa', e('div.cuha'),
      this.koltuk = [0, 1, 2, 3].map(i => e('div.koltuk.k-' + YER[i])), this.cop = [0, 1, 2, 3].map(i => e('div.cop.c-' + YER[i])),
      e('div.orta', this.yerD = e('div.yer', { role: 'button', 'aria-label': 'Yerden taş çek' }), this.gosD = e('div.gosterge'), this.bitD = e('div.bitir', e('span', 'Bitirmek için'), e('b', 'taşı buraya')) ),
      this.ipucu = e('div.ipucu'), this.amcaD = e('div.amca', yuz(0, 46), e('p')),
      e('button.yuvarlak.cikis', { onclick: () => this.g.cik(), 'aria-label': 'Masadan kalk' }, '✕'), e('button.yuvarlak.laf', { onclick: () => this.lafAc(), 'aria-label': 'Laf at' }, '…'), kod ? e('span.odakod', 'Oda ' + kod) : null,
      this.ist = e('div.istaka', e('div.raf'), e('div.raf')),
      this.gosB = e('button.goster', { onclick: () => this.g.hamle({ t: 'goster' }) }, 'Göstergeyi göster'),
      e('div.duzen', this.otoB = e('button.oto', { onclick: () => this.otoAyar(!ben.oto) }, 'Oto', e('br'), 'diz'), e('button', { onclick: () => this.dizle(false) }, 'Seri', e('br'), 'diz'), e('button', { onclick: () => this.dizle(true) }, 'Çift', e('br'), 'diz')),
      this.katman = e('div.katman')));
    this.surukle(this.yerD, () => this.cekebilir(false) && { ters: 1 }, s => this.cek(false, s)); this.surukle(this.cop[3], () => this.cekebilir(true) && { t: this.solTas() }, s => this.cek(true, s));
    this.cop[0].addEventListener('click', () => { if (this.sec !== null && this.sec !== undefined) this.at(this.sec); });
    this.bitD.addEventListener('click', () => { if (this.sec !== null && this.sec !== undefined) this.bit(this.sec); });
    this.boy = () => this.olc(); addEventListener('resize', this.boy); this.saat = setInterval(() => this.sayac(), 250); this.otoB.setAttribute('aria-pressed', !!ben.oto); this.olc();
  }
  otoAyar(a) { if (!!ben.oto === a) return; ben.oto = a ? 1 : 0; yaz(); this.otoB.setAttribute('aria-pressed', a); bildir(a ? 'Taşların kendiliğinden dizilecek' : 'Otomatik dizme kapandı, taşlarını sen diziyorsun'); if (a) this.otoDiz(); }
  otoDiz() { const v = this.v; if (v && v.faz !== 'bitti') { const c = cift(v.elim, v.ok); this.dizle(c <= 2 && c < coz(v.elim, v.ok).uzak, true); } }
  kapat() { removeEventListener('resize', this.boy); clearInterval(this.saat); clearTimeout(this.az); }
  olc() {
    const W = this.d.clientWidth, H = this.d.clientHeight; if (!W || !H) return; this.tw = Math.floor(Math.min((W - 150) / this.N, H * .43 / 2 / 1.34)); this.th = Math.floor(this.tw * 1.34);
    const ih = this.th * 2 + 18, t2 = Math.floor(Math.min(46, (H - ih) * .19)); this.d.style.cssText = `--tw:${this.tw}px;--th:${this.th}px;--ih:${ih}px;--t2:${t2}px;--t2h:${Math.floor(t2 * 1.34)}px;--iw:${this.tw * this.N + 12}px`; this.yerles();
  }
  bana(k) { return (k - this.v.ben + 4) % 4; }
  sira() { return this.v && this.v.sira === this.v.ben && this.v.faz !== 'bitti'; }
  solTas() { const a = this.v?.at[(this.v.ben + 3) % 4]; return a?.[a.length - 1]; }
  cekebilir(sol) { if (!this.sira() || this.v.faz !== 'cek') { if (this.sira()) bildir('Taşını aldın, şimdi bir taş at'); return false; } return sol ? this.solTas() !== undefined : this.v.yer > 0; }
  cek(sol, s) { if (!this.cekebilir(sol)) return; this.hedef = s; cal('cek'); this.g.hamle({ t: 'cek', sol }); }
  at(t) { if (!this.sira() || this.v.faz !== 'at') { bildir(this.sira() ? 'Önce taş çek' : 'Sıra sende değil'); return; } this.sec = null; this.el.get(t)?.classList.add('gitti'); this.g.hamle({ t: 'at', id: t }); }
  bit(t) {
    if (!this.sira() || this.v.faz !== 'at') { bildir(this.sira() ? 'Önce taş çek' : 'Sıra sende değil'); return; }
    if (!bittiMi(this.v.elim.filter(x => x !== t), this.v.ok)) { bildir('Elin henüz bitmiyor'); return; } this.sec = null; this.g.hamle({ t: 'bit', id: t });
  }
  uyar(n) { bildir(n); for (const x of this.el.values()) x.classList.remove('gitti'); }

  goster(v) {
    const ilk = !this.v || this.v.el !== v.el || (v.olay?.t === 'dagit' && this.v.no !== v.no), eski = this.v; this.v = v; this.aldi = Date.now(); this.sonSn = null; this.uyardi = 0;
    if (ilk) { this.y = Array(2 * this.N).fill(null); this.sec = null; for (const x of this.el.values()) x.remove(); this.el.clear(); $('.sonuc', this.katman)?.remove(); }
    if (v.faz !== 'bitti') $('.sonuc', this.katman)?.remove();
    const el = new Set(v.elim); this.y = this.y.map(t => el.has(t) ? t : null); for (const [t, x] of this.el) if (!el.has(t)) { x.remove(); this.el.delete(t); } else x.classList.remove('gitti');
    if (ilk) { const s = v.elim.slice().sort((a, b) => a % 52 - b % 52); s.forEach((t, i) => { const u = Math.ceil(s.length / 2); this.y[i < u ? i : this.N + i - u] = t; }); }
    else for (const t of v.elim) if (!this.y.includes(t)) { this.koy(t, this.hedef ?? this.bosYer()); this.yeni = t; } this.hedef = undefined; if (v.faz !== 'at') this.yeni = null;
    for (const t of v.elim) if (!this.el.has(t)) { const x = tas(t, v.ok); this.el.set(t, x); this.ist.append(x); this.tasTut(x, t); }
    if (ben.oto && (ilk || eski.no !== v.no) && (ilk || v.olay?.k === v.ben) && !this.ist.querySelector('.tutulan')) this.otoDiz();
    this.yerles(); this.ciz(); if (!eski || eski.no !== v.no) this.olay(v, ilk);
  }
  bosYer() { const N = this.N; for (let i = 2 * N - 1; i >= 0; i--) if (this.y[i] === null && (i % N === 0 || this.y[i - 1] !== null || i % N === N - 1)) { let j = i; while (j % N < N - 1 && this.y[j + 1] === null && j - i < 1) j++; return j; } return this.y.indexOf(null); }
  koy(t, s) { // araya sokar: aynı rafta en yakın boşluğa doğru kaydırır
    const y = this.y, o = y.indexOf(t); if (o === s) return; if (o >= 0) y[o] = null; if (y[s] === null) { y[s] = t; return; }
    const N = this.N, b = Math.floor(s / N) * N; let sag = s, sol = s; while (sag < b + N && y[sag] !== null) sag++; while (sol >= b && y[sol] !== null) sol--;
    if (sag < b + N && (sol < b || sag - s <= s - sol)) { for (let i = sag; i > s; i--) y[i] = y[i - 1]; y[s] = t; } else if (sol >= b) { for (let i = sol; i < s; i++) y[i] = y[i + 1]; y[s] = t; } else { y[y.indexOf(null)] = y[s]; y[s] = t; }
  }
  konum(s) { return [6 + (s % this.N) * this.tw, s < this.N ? 5 : this.th + 12]; }
  yerles() { this.y.forEach((t, s) => { const x = this.el.get(t); if (!x || x.classList.contains('tutulan')) return; const [a, b] = this.konum(s); x.style.transform = `translate(${a}px,${b - (this.sec === t ? 10 : 0)}px)`; x.classList.toggle('secili', this.sec === t); x.classList.toggle('yeni', this.yeni === t); }); }
  dizle(c, sessiz) {
    if (!this.v) return; const { grup, artan } = diz(this.v.elim, this.v.ok, c), y = Array(2 * this.N).fill(null); let p = 0; const sig = [];
    for (const g of grup) { if (p % 15 + g.length > 15) p = (Math.floor(p / 15) + 1) * 15; if (p + g.length > 30) { sig.push(...g); continue; } g.forEach(t => { y[p++] = t; }); if (p % 15) p++; }
    const kal = sig.concat(artan); let s = p <= 15 && kal.length <= 15 ? 15 : p; for (const t of kal) { while (s < 30 && y[s] !== null) s++; if (s < 30) y[s++] = t; else y[y.indexOf(null)] = t; }
    this.y = y; this.sec = null; if (!sessiz) cal('koy'); this.yerles();
  }
  // ---- parmak
  ic(x, y, el, pay = 10) { const r = el.getBoundingClientRect(); return x > r.left - pay && x < r.right + pay && y > r.top - pay && y < r.bottom + pay; }
  yuva(x, y) { const r = this.ist.getBoundingClientRect(); if (y < r.top - 14) return null; const s = Math.max(0, Math.min(this.N - 1, Math.floor((x - r.left - 6) / this.tw))); return s + (y > r.top + this.th + 8 ? this.N : 0); }
  isaret(x, y, t) { this.cop[0].classList.toggle('hedef', t !== undefined && this.yuva(x, y) === null && !this.ic(x, y, this.bitD)); this.bitD.classList.toggle('hedef', t !== undefined && this.ic(x, y, this.bitD)); }
  tasTut(x, t) {
    let bas = null; x.addEventListener('pointerdown', p => { if (bas) return; p.preventDefault(); x.setPointerCapture(p.pointerId); const [a, b] = this.konum(this.y.indexOf(t)); bas = { x: p.clientX, y: p.clientY, a, b, k: false, id: p.pointerId }; });
    x.addEventListener('pointermove', p => { if (!bas || p.pointerId !== bas.id) return; const dx = p.clientX - bas.x, dy = p.clientY - bas.y; if (!bas.k && Math.hypot(dx, dy) < 7) return; if (!bas.k) { bas.k = true; x.classList.add('tutulan'); } x.style.transform = `translate(${bas.a + dx}px,${bas.b + dy}px) scale(1.12)`; this.isaret(p.clientX, p.clientY, t); });
    const son = p => {
      if (!bas || p.pointerId !== bas.id) return; const k = bas.k; bas = null; x.classList.remove('tutulan'); this.isaret(0, 0); if (!this.el.has(t)) return;
      if (!k) { if (p.type === 'pointerup') { const s = Date.now(), cift = this.dok?.t === t && s - this.dok.s < 380; this.dok = { t, s }; if (cift) { this.dok = null; this.sec = null; this.at(t); } else this.sec = this.sec === t ? null : t; } } else if (p.type === 'pointerup') {
        if (this.ic(p.clientX, p.clientY, this.bitD)) this.bit(t); else { const s = this.yuva(p.clientX, p.clientY); if (s === null) { this.birak = [p.clientX, p.clientY, 1]; this.at(t); } else { this.koy(t, s); cal('koy'); this.otoAyar(false); } } this.sec = null; }
      this.yerles();
    }; x.addEventListener('pointerup', son); x.addEventListener('pointercancel', son);
  }
  surukle(d, ne, birak) {
    let b = null; d.addEventListener('pointerdown', p => { if (b) return; const n = ne(); if (!n) return; p.preventDefault(); d.setPointerCapture(p.pointerId); b = { x: p.clientX, y: p.clientY, n, id: p.pointerId }; });
    d.addEventListener('pointermove', p => { if (!b || p.pointerId !== b.id) return; if (!b.h) { if (Math.hypot(p.clientX - b.x, p.clientY - b.y) < 8) return; b.h = tas(b.n.t, this.v.ok, b.n.ters); b.h.classList.add('hayalet'); this.katman.append(b.h); } const r = this.d.getBoundingClientRect(); b.h.style.transform = `translate(${p.clientX - r.left - this.tw / 2}px,${p.clientY - r.top - this.th / 2}px)`; });
    const son = p => { if (!b || p.pointerId !== b.id) return; const h = b.h; b = null; h?.remove(); if (p.type !== 'pointerup') return; if (!h) birak(undefined); else { const s = this.yuva(p.clientX, p.clientY); if (s !== null) birak(s); } }; d.addEventListener('pointerup', son); d.addEventListener('pointercancel', son);
  }
  // ---- çizim
  ciz() {
    const v = this.v, s = this.sira();
    v.o.forEach((o, k) => { const i = this.bana(k), d = this.koltuk[i]; d.classList.toggle('sirada', v.sira === k && v.faz !== 'bitti'); const y = e('div.halka', yuz(o.av, 42)); d.replaceChildren(y, e('div.kim', e('b', o.ad), e('span', o.p + ' puan' + (o.kopuk ? ' · bot oynuyor' : o.bot ? ' · bot' : '')))); });
    v.at.forEach((a, k) => { const d = this.cop[this.bana(k)], an = v.el + ':' + a; if (d.an === an) return; d.an = an; d.replaceChildren(...a.map(t => tas(t, v.ok))); if (!a.length && this.bana(k) === 0) d.append(e('span', 'Taşı', e('br'), 'masaya at')); });
    this.cop[3].classList.toggle('acik', s && v.faz === 'cek' && v.at[(v.ben + 3) % 4].length > 0); this.cop[0].classList.toggle('acik', s && v.faz === 'at'); this.bitD.classList.toggle('acik', s && v.faz === 'at');
    this.yerD.replaceChildren(tas(0, null, true), e('em', String(v.yer))); this.yerD.classList.toggle('acik', s && v.faz === 'cek'); this.gosD.replaceChildren(tas(v.g), e('small', 'Gösterge')); this.gosB.hidden = !v.gosterebilir;
    const bot = v.o[v.sira]; this.ipucu.textContent = v.faz === 'bitti' ? '' : v.dalgin ? 'Senin yerine bot oynuyor. Dönmek için ekrana dokun.' : s ? (v.faz === 'cek' ? 'Sıra sende: taş çek' : 'Bir taş at: masaya sürükle ya da çift dokun') : bot.ad + ' düşünüyor'; this.ipucu.classList.toggle('ben', s);
    this.d.onpointerdown = v.dalgin ? () => this.g.hamle({ t: 'dondum' }) : null;
  }
  sayac() { const v = this.v; if (v && v.faz !== 'bitti' && !this.uyardi && Date.now() - this.aldi > 16000) { this.uyardi = 1; this.konus(amca('yavas'), 1); } if (!v || !v.kalan || v.faz === 'bitti') { this.d.style.setProperty('--sure', 1); return; } const k = Math.max(0, v.kalan - (Date.now() - this.aldi) / 1000); this.d.style.setProperty('--sure', k / (v.sure || 30)); const n = Math.ceil(k); if (this.sira() && n <= 5 && n > 0 && n !== this.sonSn) { this.sonSn = n; cal('az'); } }
  konus(m, hafif, oku = m) { if (hafif && mesgul()) return; $('p', this.amcaD).textContent = m; this.amcaD.classList.add('ac'); clearTimeout(this.az); this.az = setTimeout(() => this.amcaD.classList.remove('ac'), 4200); soyle(oku); }
  olay(v, ilk) {
    const o = v.olay || {}; if (ilk) { cal('dagit'); this.konus(amca('dagit')); } else if (o.t === 'at') { cal('at'); if (v.yer === 8 || v.yer === 3) this.konus(amca('az')); } else if (o.t === 'cek' && o.k !== v.ben) { cal('cek'); if (o.sol && olur(.5)) this.konus(amca('sol'), 1); } else if (o.t === 'goster') { cal('cay'); const m = amca('goster'); this.konus(v.o[o.k].ad + ' göstergeyi gösterdi. ' + m, 0, m); }
    if (v.faz === 'bitti') { this.sayimYap(v); this.sonuc(v); } else if (this.sira() && v.faz === 'cek') cal('sira');
  }
  sayimYap(v) {
    const k = v.son.k === v.ben, once = unvan(ben.xp).ad; ben.el++; ben.xp += k ? 12 : 2; if (k) ben.galip++;
    if (v.macBitti) { ben.mac++; const p = v.o.map(o => o.p); if (p[v.ben] === Math.max(...p)) { ben.macGalip++; ben.xp += 30; } if (p[v.ben] === Math.min(...p)) ben.cay++; } yaz(); const s = unvan(ben.xp).ad; if (s !== once) setTimeout(() => bildir('Yeni unvanın: ' + s), 1500);
  }
  sonuc(v) {
    const s = v.son, kim = s.k >= 0 ? v.o[s.k] : null, ben_ = s.k === v.ben; cal(ben_ ? 'kazan' : kim ? 'kayip' : 'cay');
    this.konus(amca(v.macBitti ? 'mac' : !kim ? 'berabere' : s.okeyle ? 'okeyle' : s.tur === 'cift' ? 'cift' : ben_ ? 'ben' : 'bitti'));
    let el = null; if (v.acik) { const { grup, artan } = diz(v.acik, v.ok, s.tur === 'cift'); if (s.tur === 'cift') { const a = artan.slice(); while (a.length) grup.push(a.splice(0, 2)); } else if (artan.length) grup.push(artan); el = e('div.acilan', grup.map(g => e('div', g.map(t => tas(t, v.ok))))); }
    const enAz = Math.min(...v.o.map(o => o.p)), sir = v.o.map((o, k) => ({ ...o, k })).sort((a, b) => b.p - a.p);
    $('.sonuc', this.katman)?.remove();
    const dg = e('button.ana', { onclick: () => { dg.disabled = true; dg.textContent = 'Diğerleri bekleniyor'; this.g.hamle({ t: 'devam' }); } }, v.macBitti ? 'Yeni maç' : 'Sonraki el');
    this.katman.append(e('div.sonuc', e('div.sonucic', e('h2', v.macBitti ? sir[0].ad + ' maçı kazandı' : kim ? (ben_ ? 'Eli sen bitirdin' : kim.ad + ' bitirdi') : 'Taş bitti, el berabere'),
      kim ? e('p', (s.tur === 'cift' ? 'Çiftten' : 'Seriden') + (s.okeyle ? ', okey atarak' : '') + ' bitti. Diğerleri ' + s.dus + ' puan kaybetti.') : e('p', 'Kimsenin puanı değişmedi.'), el,
      e('ol', sir.map(o => e('li' + (o.k === v.ben ? '.ben' : ''), yuz(o.av, 30), e('b', o.ad), v.macBitti && o.p === enAz ? e('em', 'Çaylar ondan') : null, e('span', String(o.p))))),
      e('div.dugmeler', e('button', { onclick: () => this.g.cik() }, 'Masadan kalk'), dg))));
  }
  laf(k, i) { if (!this.v) return; const d = this.koltuk[this.bana(k)]; $('.balon', d)?.remove(); const b = e('div.balon', LAF[i] || ''); d.append(b); cal('koy'); lafSoyle(this.v.o[k].av, i); setTimeout(() => b.remove(), 3200); }
  lafAc() { const p = pencere('Laf at', e('div.laflar', LAF.map((l, i) => e('button', { onclick: () => { kapat(); this.g.soz(i); } }, l)))); p.classList.add('yatayP'); }
}
