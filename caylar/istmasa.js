// İstanbul tahtası ekranı (yatay). Olayları sırayla canlandırır, sonra son durumu çizer.
import { e, $, ben, yaz, yuz, cal, soyle, lafSoyle, bildir, pencere, kapat, unvan } from './ortak.js';
import * as I from './istanbul.js';
import { LAF } from './sozler.js'; import { amca, olur, mesgul } from './konus.js'; import { SOZ } from './soz.js';
import { YER } from './istanbul.js'; const { GRUP, para } = I, bekle = ms => new Promise(r => setTimeout(r, ms)); export const RENK = ['#ffc933', '#ff6b57', '#35c9bb', '#c08bff'];
const hiz = +new URLSearchParams(location.search).get('hiz') || 1;
const KOSE = { basla: '200 bin maaş', trafik: 'ziyaretçi', mola: 'dinlen', sapak: 'mahsur kal' }, erz = () => I.sehir === I.SEHIR.erz, kisalt = a => a.replace('Gaziosmanpaşa', 'Gaziosman\u00adpaşa').replace('Caddebostan', 'Cadde\u00adbostan').replace('Palandöken', 'Palan\u00addöken');
const konum = i => i < 14 ? [8, 14 - i] : i < 20 ? [8 - (i - 13), 1] : i < 34 ? [1, i - 19] : [i - 32, 14]; // [satır, sütun], saat yönünde
export class IstMasa {
  constructor(kok, { hamle, soz, cik, kod, sehir }) {
    I.sehirSec(sehir);
    this.g = { hamle, soz, cik }; this.kuyruk = []; this.gor = null; this.kok = kok;
    this.kod = kod; this.ekran(kok, kod); this.boy = () => this.piyonKoy(); addEventListener('resize', this.boy); this.saat = setInterval(() => this.sayac(), 250);
  }
  ekran(kok, kod) {
    kok.replaceChildren(this.d = e('div.masa.ist', this.tahta = e('div.tahta', this.h = YER.map((y, i) => this.hane(y, i)),
      e('div.bogaz', this.kisi = e('div.kisiler'), this.sahne = e('div.sahne', this.zarD = e('div.zarlar', e('i'), e('i')), this.duy = e('p.duyuru'), this.is = e('div.is')), e('div.altcubuk', this.turD = e('span'), kod ? e('span', 'Oda ' + kod) : null, this.sureD = e('span'), e('button', { onclick: () => this.takasAc() }, 'Takas'), e('button', { onclick: () => this.lafAc() }, 'Laf at'), e('button', { onclick: () => this.g.cik() }, 'Kalk')), this.amcaD = e('div.amca', yuz(0, 40), e('p')))),
      this.piyon = [], this.kat = e('div.katman')));
  }
  kapat() { this.bitti = true; removeEventListener('resize', this.boy); clearInterval(this.saat); clearTimeout(this.az); }
  hane(y, i) {
    const [s, c] = konum(i), k = KOSE[y.t], x = e('button.hane' + (k ? '.kose.' + y.t : '.' + y.t), { stil: `grid-area:${s}/${c}` + (y.g !== undefined ? `;--g:${GRUP[y.g][0]}` : ''), onclick: () => this.kart(i) }, e('b', kisalt(y.ad)), e('small', k || (y.t === 'vergi' ? para(y.f) + ' öde' : y.f ? String(y.f) : y.t === 'soru' ? 'doğruysa 100' : 'çek')), e('span.evler')); return x;
  }
  ad(k) { return k === this.v.ben ? 'Sen' : this.v.o[k].ad; }
  uyar(n) { bildir(n); }
  goster(v) { this.kuyruk.push(v); if (!this.calisiyor) this.isle(); }
  async isle() {
    this.calisiyor = true;
    while (this.kuyruk.length && !this.bitti) {
      const v = this.kuyruk.shift(), ilk = this.gor === null || v.sayac < this.gor; const eski = this.v; this.v = v; this.aldi = Date.now(); this.uyardi = 0;
      if (ilk) { this.gor = v.sayac; this.yer = v.o.map(o => o.y); this.piyonlar(); this.duyur(v.sayac ? '' : `${I.sehir.ad} masası kuruldu. Zarlar atılsın!`); if (!v.sayac) { cal('zar'); if (!erz()) this.konus(amca('ist')); else this.konus(SOZ.erz[Math.floor(Math.random() * 3)]); } $('.sonuc', this.kat)?.remove(); }
      else { const yeni = v.olay.filter(o => o.s > this.gor); this.gor = v.sayac; this.is.replaceChildren(); const cok = this.kuyruk.length > 2 || yeni.length > 12; for (const o of yeni) { if (this.bitti) return; await this.oynat(o, cok ? .12 : 1); } }
      this.yer = v.o.map(o => o.y); if (!this.kuyruk.length) this.ciz(!eski || ilk);
    }
    this.calisiyor = false;
  }
  duyur(m) { this.duy.textContent = m; }
  async oynat(o, h) {
    const w = ms => bekle(ms * h * hiz), A = k => this.ad(k), sen = o.k === this.v.ben, f = (a, b) => sen ? a : b;
    switch (o.t) {
      case 'sira': this.sahne.dataset.k = ''; this.zarD.classList.remove('ac'); break;
      case 'zar': { await this.zarAt(o, w); this.duyur(`${A(o.k)}: ${o.a + o.b}` + (o.a === o.b ? ', çift!' : '')); if (o.a === o.b && olur(sen ? .8 : .4)) this.konus(amca('ciftz'), 1); await w(160); break; }
      case 'git': { await this.yuru(o, w); this.parla((o.a + o.n) % 40); await w(150); break; }
      case 'trafik': this.yer[o.k] = 13; this.piyonKoy(); this.duyur(`${A(o.k)} ${erz() ? 'karda' : 'köprü trafiğine'} ${erz() ? f('mahsur kaldın', 'mahsur kaldı') : f('takıldın', 'takıldı')}`); cal('kayip'); this.konus(erz() ? SOZ.erz[3 + Math.floor(Math.random() * 2)] : amca('trafik')); await w(900); break;
      case 'kaldi': this.duyur(`${A(o.k)} ${erz() ? 'karda' : 'trafikte'} ${f('bekliyorsun', 'bekliyor')}`); await w(700); break; case 'cikti': this.duyur(`${A(o.k)} ${erz() ? 'kardan' : 'trafikten'} ${f('çıktın', 'çıktı')}`); await w(500); break;
      case 'maas': this.duyur(`${A(o.k)} maaşını ${f('aldın', 'aldı')}: ${para(o.n)}`); cal('para'); if (sen && olur(.6)) this.konus(amca('maas'), 1); await w(400); break;
      case 'kart': { cal('koy'); const k = e('div.kartgor', e('b', A(o.k)), e('p', I.KART[o.i][0])); this.kat.append(k); if (sen || olur(.5)) soyle(erz() ? I.KART[o.i][0] : SOZ.k[o.i]); await w(2400); k.remove(); break; }
      case 'ver': this.duyur(`${A(o.k)} ${para(o.n)} ${f('kazandın', 'kazandı')}`); cal('para'); await w(350); break;
      case 'ode': this.duyur(`${A(o.k)} ${para(o.n)} ${f('ödedin', 'ödedi')}`); cal('at'); await w(500); break;
      case 'kira': this.duyur(`${A(o.k)}, ${o.kime === this.v.ben ? 'sana' : this.v.o[o.kime].ad + ' için'} ${para(o.n)} ${f('ödedin', 'ödedi')}`); cal(o.kime === this.v.ben ? 'para' : 'at'); this.paraUcur(o.k, o.kime, o.n); if (o.n >= 300 || olur(o.n >= 60 ? .6 : .2)) this.konus(amca('kira'), o.n < 300); await w(850); break;
      case 'yarim': this.duyur('Bilgi ödülü: kira yarıya indi'); await w(500); break; case 'bedava': this.duyur('Bu sefer kira yok'); await w(400); break;
      case 'al': this.duyur(`${A(o.k)} ${YER[o.y].ad} ${YER[o.y].t === 'iskele' ? (erz() ? 'durağını ' : 'iskelesini ') : erz() ? 'mülkünü ' : 'semtini '}${f('aldın', 'aldı')}`); this.sahipAt(o.y, o.k); cal('koy'); if (olur(sen ? .7 : .35)) this.konus(amca('al'), 1); await w(650); break;
      case 'gec': this.duyur(`${A(o.k)} ${YER[o.y].ad} için almadan ${f('geçtin', 'geçti')}`); await w(400); break;
      case 'dik': this.duyur(`${YER[o.y].ad}${erz() ? ' için' : ' semtine'} bina dikildi`); cal('at'); this.parla(o.y); this.binaDik(o.y); if (olur(.5)) this.konus(amca('dik'), 1); await w(300); break;
      case 'cevap': this.duyur(o.d ? `${A(o.k)} doğru ${f('bildin', 'bildi')}: ${o.c}` : `Bilemedi. Doğrusu: ${o.c}`); cal(o.d ? 'kazan' : 'kayip'); this.konus(amca(o.d ? 'dogru' : 'yanlis')); await w(1400); break;
      case 'borc': this.duyur(`${A(o.k)} ${para(o.n)} bulmak zorunda`); await w(500); break;
      case 'teklif': this.duyur(`${A(o.k)}, ${o.kime === this.v.ben ? 'sana' : this.v.o[o.kime].ad + ' oyuncusuna'} takas teklif ${f('ettin', 'etti')}`); cal('cay'); await w(600); break;
      case 'takas': this.duyur(`${this.v.o[o.k].ad} ile ${this.v.o[o.kime].ad} takas yaptı`); cal('para'); this.konus(amca('takas')); await w(900); break; case 'red': this.duyur(`${A(o.k)} teklifi kabul ${f('etmedin', 'etmedi')}`); await w(700); break;
      case 'iflas': this.duyur(`${A(o.k)} iflas ${f('ettin', 'etti')}`); cal('kayip'); this.konus(amca('iflas')); await w(1200); break;
      case 'zam': this.duyur('Kiralara %25 zam geldi!'); cal('az'); this.konus(amca('zam')); await w(1200); break;
    }
  }
  async zarAt(o, w) { cal('zar'); this.zarD.classList.add('ac', 'don'); const z = [...this.zarD.children]; for (let i = 0; i < 6; i++) { z.forEach(x => { x.dataset.n = 1 + Math.floor(Math.random() * 6); }); await w(80); } z[0].dataset.n = o.a; z[1].dataset.n = o.b; this.zarD.classList.remove('don'); }
  async yuru(o, w) { for (let i = 1; i <= o.n; i++) { this.yer[o.k] = (o.a + i) % 40; this.piyonKoy(); if (i % 2) cal('adim'); await w(100); } }
  sahipAt(y, k) { this.h[y].style.setProperty('--s', RENK[k]); this.h[y].classList.add('sahipli'); }
  paraUcur() { } binaDik() { }
  /** Bir renge tek semt kaldıysa kimde olduğunu söyler */
  eksik() { const v = this.v; for (let g = 7; g >= 0; g--) { const l = I.grupta(g).filter(y => v.sah[y] !== v.ben), y = l[0]; if (l.length === 1 && v.sah[y] >= 0) return e('p.soluk', `Renk takımına tek eksiğin ${YER[y].ad}, sahibi ${v.o[v.sah[y]].ad}. Takas iste!`); } return null; }
  tapular(k) { const v = this.v, m = I.MULK.filter(y => v.sah[y] === k); pencere(k === v.ben ? 'Senin tapuların' : v.o[k].ad + ' tapuları', m.length ? e('div.takasL', m.map(y => e('button', { onclick: () => { kapat(); this.kart(y); } }, this.etiket(y)))) : e('p', 'Henüz bir yer almadı.'), e('button', { onclick: kapat }, 'Kapat')).classList.add('yatayP'); }
  mulkCiz() { const v = this.v; for (const i of I.MULK) { const x = this.h[i], s = v.sah[i]; x.classList.toggle('sahipli', s >= 0); x.classList.toggle('ipotekli', !!v.ipo[i]); x.style.setProperty('--s', s >= 0 ? RENK[s] : 'transparent'); $('small', x).textContent = v.ipo[i] ? 'ipotek' : s >= 0 ? 'kira ' + I.kira(v, i) : YER[i].f; $('.evler', x).replaceChildren(...Array.from({ length: v.kat[i] }, () => e('i'))); } }
  dikGoster(a) { I.MULK.forEach(y => this.h[y].classList.toggle('dikilir', a.includes(y))); }
  parla(i) { const x = this.h[i]; x.classList.remove('parla'); void x.offsetWidth; x.classList.add('parla'); }
  piyonlar() { this.piyon.forEach(p => p.remove()); this.piyon = this.v.o.map((o, k) => { const p = e('div.piyon', { stil: '--s:' + RENK[k] }, yuz(o.av, 24)); this.d.append(p); return p; }); this.piyonKoy(); }
  piyonKoy() {
    if (!this.yer) return; const R = this.d.getBoundingClientRect(); this.piyon.forEach((p, k) => { const r = this.h[this.yer[k]].getBoundingClientRect(), ay = this.yer.map((y, j) => y === this.yer[k] && !this.v.o[j].iflas ? j : -1).filter(j => j >= 0), i = Math.max(0, ay.indexOf(k)), n = ay.length, ad = n > 1 ? Math.min(20, (r.width - 32) / (n - 1)) : 0; p.hidden = !!this.v.o[k].iflas; p.style.transform = `translate(${r.left - R.left + r.width / 2 - 15 + (i - (n - 1) / 2) * ad}px,${r.bottom - R.top - 33}px)`; });
  }
  ciz(ilk) {
    const v = this.v, b = v.ben, ben_ = v.sira === b && !v.teklif; this.turD.textContent = v.turSon ? `Tur ${Math.min(v.tur, v.turSon)}/${v.turSon}` : `Tur ${v.tur} · iflasa kadar`;
    this.kisi.replaceChildren(...v.o.map((o, k) => e('div.kisi' + (v.sira === k && v.faz !== 'bitti' ? '.sirada' : '') + (o.iflas ? '.iflas' : ''), { stil: '--s:' + RENK[k], onclick: () => this.tapular(k) }, yuz(o.av, 34), e('span', e('b', o.ad), e('small', o.iflas ? 'iflas etti' : para(o.para) + (o.kopuk ? ' · koptu' : '')), e('span.tapu', I.MULK.filter(y => v.sah[y] === k).map(y => e('i' + (YER[y].g !== undefined && I.tamGrup(v, k, YER[y].g) ? '.tam' : ''), { stil: '--g:' + (YER[y].g !== undefined ? GRUP[YER[y].g][0] : '#7fa6b3') })))))));
    this.mulkCiz(); this.piyonKoy(); this.zarD.classList.toggle('ac', !!v.zar && v.faz !== 'bitti' && v.faz !== 'soru'); if (v.zar) [...this.zarD.children].forEach((x, i) => { x.dataset.n = v.zar[i]; });
    this.d.onpointerdown = v.dalgin ? () => this.g.hamle({ t: 'dondum' }) : null; if (v.dalgin) this.duyur('Senin yerine bot oynuyor. Dönmek için ekrana dokun.');
    if (!v.teklif) $('#ust .teklifP')?.remove(); const H = (t, m, s = '') => e('button' + s, { onclick: () => this.yap(m) }, t), o = v.o[b]; let ic = [];
    if (v.faz === 'bitti') { this.sonuc(v); this.is.replaceChildren(); return; }
    if (v.teklif?.kime === b) this.teklifGor(v.teklif); else if (v.teklif?.k === b) ic = [e('p', v.o[v.teklif.kime].ad + ' teklifini düşünüyor'), H('Teklifi geri çek', { t: 'red' })];
    else if (!ben_ || v.dalgin) { if (!v.dalgin && !v.teklif && v.sira !== b) { ic = [e('p.soluk', v.faz === 'soru' ? v.o[v.sira].ad + ' soruyu cevaplıyor: ' + v.soru.s : 'Sıra ' + v.o[v.sira].ad + ' oyuncusunda')]; } }
    else if (v.faz === 'zar') { ic = [H(o.kal >= 0 ? 'Çift at, kurtul' : v.cift ? 'Çift! Bir daha at' : 'Zar at', { t: 'zar' }, '.ana')]; if (o.kal >= 0) { ic.push(H('50 bin öde, çık', { t: 'cezaode' })); if (o.cik) ic.push(H(erz() ? 'Kar kürettir, çık' : 'Vapurla çık', { t: 'cikkart' })); } if (!v.cift) cal('sira'); }
    else if (v.faz === 'al') { const y = o.y, s = YER[y]; ic = [e('div.satis', { stil: '--g:' + (s.g !== undefined ? GRUP[s.g][0] : '#5b7f8c') }, e('b', s.ad + (s.t === 'iskele' && !erz() ? ' İskelesi' : '')), e('span', s.t === 'iskele' ? `Bilet 25, dördü de sende olursa 200 bin` : `Kira ${I.kiralar(y)[0]}, en yüksek ${I.kiralar(y)[4]} bin`)), H(`Al: ${para(s.f)}`, { t: 'al' }, '.ana'), H('Geç', { t: 'gec' })]; }
    else if (v.faz === 'soru') { ic = [e('div.soruK', e('p', v.soru.s), e('div', v.soru.c.map((c, i) => H(c, { t: 'cevap', i }))))]; soyle(v.soru.s); }
    else if (v.faz === 'borc') ic = [e('p', `${para(v.borc.n)} borcun var, ${para(o.para)} paran var. Tahtadan bir mülküne dokunup ipotek et ya da bina sat.`), e('button.ana', { onclick: () => this.yap(I.gecistir(v, b)) }, 'Benim yerime seç'), H('İflas et', { t: 'iflas' })];
    else if (v.faz === 'bitir') ic = [H('Turu bitir', { t: 'bitir' }, '.ana'), I.MULK.some(y => I.dikilir(v, b, y) === null) ? e('p.soluk', 'Parlayan semtlerine bina dikebilirsin') : this.eksik()];
    this.is.replaceChildren(...ic.filter(Boolean)); const dik = ben_ && ['zar', 'bitir'].includes(v.faz); this.dikGoster(dik ? I.MULK.filter(y => I.dikilir(v, b, y) === null) : []);
  }
  yap(m) { for (const b of this.is.querySelectorAll('button')) b.disabled = true; this.g.hamle(m); clearTimeout(this.ac); this.ac = setTimeout(() => { for (const b of this.is.querySelectorAll('button')) b.disabled = false; }, 1500); }
  sayac() { const v = this.v; if (v && v.faz !== 'bitti' && !this.calisiyor && !this.uyardi && Date.now() - this.aldi > 20000) { this.uyardi = 1; this.konus(amca('yavas'), 1); } if (!v?.kalan || v.faz === 'bitti') { this.sureD.textContent = ''; return; } const k = Math.max(0, Math.ceil(v.kalan - (Date.now() - this.aldi) / 1000)); this.sureD.textContent = k <= (v.sure || 30) ? k + ' sn' : ''; this.sureD.classList.toggle('az', k <= 7); }
  konus(m, hafif) { if (hafif && mesgul()) return; $('p', this.amcaD).textContent = m; this.amcaD.classList.add('ac'); clearTimeout(this.az); this.az = setTimeout(() => this.amcaD.classList.remove('ac'), 3800); soyle(m); }
  // ---- pencereler
  kart(i) {
    const v = this.v, s = YER[i]; if (!v) return; const P = (...x) => pencere(...x).classList.add('yatayP');
    if (!s.f || s.t === 'vergi') return P(s.ad, e('p', { basla: 'Buradan her geçişinde 200 bin lira maaş alırsın.', trafik: (erz() ? 'Karda kalan' : 'Trafiğe takılan') + ' çift atana ya da 50 bin ödeyene kadar bekler. Üçüncü denemede 50 bin ödenir ve çıkılır. Sadece geçiyorsan bir şey olmaz.', mola: (erz() ? 'Cağ kebabını ye, dinlen.' : 'Çayını iç, dinlen.') + ' Burada bir şey ödenmez.', sapak: erz() ? 'Buraya gelen tipiye tutulur, doğruca karda mahsur kalır.' : 'Buraya gelen doğruca köprü trafiğine girer.', kart: (erz() ? 'Karın' : 'Martının') + ' getirdiği kartta ne yazıyorsa o olur.', soru: 'Doğru bilirsen 100 bin kazanır ve bir sonraki kiranı yarım ödersin.', vergi: para(s.f || 0) + ' lira ödenir.' }[s.t]), e('button', { onclick: kapat }, 'Kapat'));
    const k = v.sah[i], benim = k === v.ben && v.sira === v.ben && !v.teklif, hak = benim && ['zar', 'bitir'].includes(v.faz), yap = h => { kapat(); this.g.hamle(h); }, ic = [];
    ic.push(e('p', k < 0 ? `Sahibi yok. Fiyatı ${para(s.f)}.` : `Sahibi ${v.o[k].ad}.` + (v.ipo[i] ? ' İpotekli, kira alınmaz.' : ` Şu anki kirası ${para(I.kira(v, i))}.`)));
    if (s.t === 'semt') { const z = I.zam(v), b = I.kiralar(i); ic.push(e('table', ['Arsa', 'Bütün renk sende', I.katAdi(i, 1), I.katAdi(i, 2), I.katAdi(i, 3)].map((a, j) => e('tr' + (k >= 0 && !v.ipo[i] && (v.kat[i] ? j === v.kat[i] + 1 : j === (I.tamGrup(v, k, s.g) ? 1 : 0)) ? '.simdi' : ''), e('td', a), e('td', para(Math.round(b[j] * z / 5) * 5)))))); } else ic.push(e('p', `${I.sehir.durak} sayına göre bilet: 25, 50, 100, 200 bin.`));
    if (benim) {
      const d = []; if (hak && s.t === 'semt' && v.kat[i] < 3) { const n = I.dikilir(v, v.ben, i); d.push(e('button' + (n ? '' : '.ana'), n ? { disabled: '' } : { onclick: () => yap({ t: 'dik', y: i }) }, n || `${I.katAdi(i, v.kat[i] + 1)} dik: ${para(GRUP[s.g][1])}`)); }
      if (I.yikilir(v, v.ben, i) && v.faz !== 'al' && v.faz !== 'soru') d.push(e('button', { onclick: () => yap({ t: 'yik', y: i }) }, `Binayı sat: ${para(GRUP[s.g][1] / 2)}`)); if (I.ipotekli(v, v.ben, i)) d.push(e('button', { onclick: () => yap({ t: 'ipotek', y: i }) }, `İpotek et: ${para(s.f / 2)}`)); if (v.ipo[i] && hak) d.push(e('button', { onclick: () => yap({ t: 'coz', y: i }) }, `İpoteği çöz: ${para(I.cozBedeli(i))}`)); ic.push(e('div.ikili', d));
    }
    P(s.ad + (s.t === 'iskele' && !erz() ? ' İskelesi' : ''), ...ic, e('button', { onclick: kapat }, 'Kapat'));
  }
  mulkler(k) { return I.MULK.filter(y => this.v.sah[y] === k && !(YER[y].t === 'semt' && I.grupta(YER[y].g).some(x => this.v.kat[x]))); }
  etiket(y) { return e('span.etiket', { stil: '--g:' + (YER[y].g !== undefined ? GRUP[YER[y].g][0] : '#5b7f8c') }, YER[y].ad + (this.v.ipo[y] ? ' (ipotekli)' : '')); }
  takasAc(kime) {
    const v = this.v; if (!v) return; if (v.sira !== v.ben || !['zar', 'bitir'].includes(v.faz) || v.teklif) return bildir('Takası kendi sıranda teklif edebilirsin'); const rak = v.o.map((o, k) => k).filter(k => k !== v.ben && !v.o[k].iflas); kime ??= rak.find(k => this.mulkler(k).length) ?? rak[0];
    const ver = new Set(), al = new Set(); let p = 0; const pz = e('b'), yazP = () => { pz.textContent = p === 0 ? 'Para yok' : p > 0 ? `Sen ${para(p)} verirsin` : `${v.o[kime].ad} ${para(-p)} verir`; }, ek = n => { p = Math.max(-v.o[kime].para, Math.min(v.o[v.ben].para, p + n)); yazP(); }; yazP();
    const liste = (k, s) => { const m = this.mulkler(k); return e('div.takasL', m.length ? m.map(y => e('button', { 'aria-pressed': 'false', onclick: x => { const t = x.currentTarget; s.has(y) ? s.delete(y) : s.add(y); t.setAttribute('aria-pressed', s.has(y)); } }, this.etiket(y))) : e('p', 'Takas edilecek mülkü yok')); };
    pencere('Takas teklif et', e('div.secim', e('div', rak.map(k => e('button' + (k === kime ? '.sec' : ''), { onclick: () => this.takasAc(k) }, v.o[k].ad)))), e('div.ikili.ust', e('div', e('h3', 'Senden'), liste(v.ben, ver)), e('div', e('h3', v.o[kime].ad + ' verir'), liste(kime, al))), e('div.paraS', [-100, -10].map(n => e('button', { onclick: () => ek(n) }, String(n))), pz, [10, 100].map(n => e('button', { onclick: () => ek(n) }, '+' + n))), e('div.ikili', e('button', { onclick: kapat }, 'Vazgeç'), e('button.ana', { onclick: () => { if (!ver.size && !al.size) return bildir('En az bir mülk seç'); kapat(); this.g.hamle({ t: 'teklif', kime, ver: [...ver], al: [...al], para: p }); } }, 'Teklifi gönder'))).classList.add('yatayP');
  }
  teklifGor(t) {
    if ($('#ust .teklifP')) return; const v = this.v, l = a => a.length ? a.map(y => this.etiket(y)) : [e('p', 'Mülk yok')], yap = h => { kapat(); this.g.hamle(h); }; cal('cay');
    const p = pencere(v.o[t.k].ad + ' takas istiyor', e('div.ikili.ust', e('div', e('h3', 'Sana gelecek'), e('div.takasL', l(t.ver), t.para > 0 ? e('b', '+ ' + para(t.para)) : null)), e('div', e('h3', 'Senden gidecek'), e('div.takasL', l(t.al), t.para < 0 ? e('b', '+ ' + para(-t.para)) : null))), e('div.ikili', e('button', { onclick: () => yap({ t: 'red' }) }, 'Kabul etme'), e('button.ana', { onclick: () => yap({ t: 'kabul' }) }, 'Anlaştık'))); p.classList.add('yatayP', 'teklifP'); p.dataset.kal = 1;
  }
  sonuc(v) {
    if ($('.sonuc', this.kat)) return; const s = v.sirala, k = s.findIndex(x => x.k === v.ben), once = unvan(ben.xp).ad; ben.mac++; ben.xp += [60, 25, 15, 8][k] ?? 8; if (!k) ben.macGalip++; if (k === s.length - 1) ben.cay++; yaz(); cal(k ? 'kayip' : 'kazan'); this.konus(amca('mac')); if (unvan(ben.xp).ad !== once) setTimeout(() => bildir('Yeni unvanın: ' + unvan(ben.xp).ad), 1500);
    const dg = e('button.ana', { onclick: () => { dg.disabled = true; dg.textContent = 'Diğerleri bekleniyor'; this.g.hamle({ t: 'devam' }); } }, 'Yeni oyun');
    this.kat.append(e('div.sonuc', e('div.sonucic', e('h2', k ? v.o[s[0].k].ad + ` ${I.sehir.in} sahibi oldu` : I.sehir.ad + ' senin!'), e('p', v.o.filter(o => !o.iflas).length < 2 ? 'Bütün rakipler iflas etti, ayakta kalan kazandı.' : v.o[v.ben].iflas ? 'İflas ettin. Kalanların sırası toplam servete göre.' : `${v.turSon} tur doldu. Sıralama para, mülk ve binaların toplam değerine göre.`), e('ol', s.map((x, i) => e('li' + (x.k === v.ben ? '.ben' : ''), yuz(v.o[x.k].av, 30), e('b', v.o[x.k].ad), i === s.length - 1 ? e('em', 'Çaylar ondan') : null, e('span', v.o[x.k].iflas ? 'iflas' : para(x.s))))), e('div.dugmeler', e('button', { onclick: () => this.g.cik() }, 'Masadan kalk'), dg))));
  }
  laf(k, i) { const d = this.kisi.children[k]; if (!d) return; const r = d.getBoundingClientRect(), R = this.d.getBoundingClientRect(), b = e('div.balon', { stil: `left:${r.left - R.left}px;top:${r.bottom - R.top + 4}px` }, LAF[i] || ''); this.kat.append(b); cal('koy'); lafSoyle(this.v.o[k].av, i); setTimeout(() => b.remove(), 3200); }
  lafAc() { pencere('Laf at', e('div.laflar', LAF.map((l, i) => e('button', { onclick: () => { kapat(); this.g.soz(i); } }, l)))).classList.add('yatayP'); }
}
