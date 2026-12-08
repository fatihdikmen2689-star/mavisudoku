// Deterministik animasyon yardımcıları: her kare render(t) ile çizilir
const kis = (x) => Math.min(1, Math.max(0, x));
const ilerle = (t, bas, sure) => kis((t - bas) / sure);
const E = {
  cik: (x) => 1 - Math.pow(1 - x, 3),
  geri: (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  yay: (x) => x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
  ortala: (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
};
const $ = (s) => document.querySelector(s);
/** Görünürlük: [bas, bit] aralığında, girişte/çıkışta kısa geçiş; girişte alttan kayma + ölçek */
function goster(el, t, bas, bit, { gir = 0.45, cik = 0.35, dy = 80, olcek = 0.92, ekX = 0, ekY = 0, ekS = 1, don = 0 } = {}) {
  if (!el) return 0;
  const a = E.geri(ilerle(t, bas, gir)), b = 1 - E.cik(ilerle(t, bit - cik, cik));
  const g = Math.min(ilerle(t, bas, gir * 0.7), b);
  const y = (1 - a) * dy + (1 - b) * -40 + ekY;
  const s = (olcek + (1 - olcek) * a) * ekS;
  el.style.opacity = g;
  el.style.transform = `translate(${ekX}px, ${y}px) scale(${s}) rotate(${don}deg)`;
  return g;
}
/** Arka plandaki yüzen renkli noktalar */
function noktalar(n = 16, tohum = 7) {
  const renk = ['#FFC24B', '#F28C28', '#7FB2FF', '#5BC48A', '#FF6B8A'];
  let s = tohum; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const liste = [];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div'); d.className = 'nokta';
    const b = 8 + r() * 14; Object.assign(d.style, { width: b + 'px', height: b + 'px', background: renk[i % renk.length], opacity: .55 });
    document.body.appendChild(d); liste.push({ d, x: r() * 1080, y: r() * 1920, h: 20 + r() * 50, f: r() * 6 });
  }
  return (t) => liste.forEach((n) => { n.d.style.transform = `translate(${n.x + Math.sin(t * .6 + n.f) * 30}px, ${((n.y - t * n.h) % 1920 + 1920) % 1920}px)`; });
}
/** Maskot: hafif zıplama ve sallanma */
function maskotKoy(el, hal, boyut) { el.innerHTML = MASKOT[hal]; const s = el.querySelector('svg'); s.setAttribute('width', boyut); s.setAttribute('height', boyut * 1.1); s.removeAttribute('class'); agizHazirla(s); }
/** Konuşan ağız: kapalıyken maskotun kendi ağzı, sesle açılan oval ağız */
function agizHazirla(svg) {
  const ag = [...svg.querySelectorAll('path')].find((p) => /^M(4[89]|5[0-4]) 7[3-9]/.test(p.getAttribute('d') || ''));
  if (!ag) return;
  ag.classList.add('agiz-k');
  const ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, 'g');
  g.setAttribute('class', 'agiz-a'); g.style.opacity = 0;
  const yap = (o) => { const e = document.createElementNS(ns, 'ellipse'); for (const k in o) e.setAttribute(k, o[k]); g.appendChild(e); return e; };
  yap({ cx: 60, cy: 78, rx: 9, ry: 5, fill: '#0B2545' }); yap({ cx: 60, cy: 81, rx: 5, ry: 2, fill: '#FF8FA8' });
  ag.parentNode.insertBefore(g, ag.nextSibling);
}
function konus(t) {
  const a = (window.AGIZ || [])[Math.round(t * 30)] || 0;
  document.querySelectorAll('svg').forEach((s) => {
    const k = s.querySelector('.agiz-k'), o = s.querySelector('.agiz-a'); if (!k || !o) return;
    const acik = a > 0.08; k.style.opacity = acik ? 0 : 1; o.style.opacity = acik ? 1 : 0;
    const ry = 2.5 + 7.5 * a, [ic, dil] = o.children;
    ic.setAttribute('ry', ry); ic.setAttribute('rx', 8 + 3 * a); ic.setAttribute('cy', 74 + ry * 0.75);
    dil.setAttribute('cy', 74 + ry * 1.25); dil.setAttribute('ry', Math.max(0.5, ry * 0.3)); dil.setAttribute('rx', 4 + 2 * a);
  });
}
function maskotOynat(el, t, faz = 0) { const s = el.querySelector('svg'); if (s) s.style.transform = `translateY(${Math.sin(t * 4 + faz) * 10}px) rotate(${Math.sin(t * 2.2 + faz) * 3}deg)`; }
/** Sudoku tahtası */
function tahtaKur(el, boyut, bulmaca) {
  el.style.width = boyut + 'px'; el.innerHTML = '';
  const fs = boyut / 9 * 0.56;
  for (let i = 0; i < 81; i++) {
    const c = document.createElement('div'); const r = Math.floor(i / 9), k = i % 9;
    if (k === 2 || k === 5) c.classList.add('sb'); if (r === 2 || r === 5) c.classList.add('ab');
    if (k === 8) c.style.borderRight = '0'; if (r === 8) c.style.borderBottom = '0';
    c.style.fontSize = fs + 'px';
    if (bulmaca[i] !== '0') { c.textContent = bulmaca[i]; c.classList.add('ver'); }
    el.appendChild(c);
  }
  return [...el.children];
}
/** Kelime kelime beliren başlık */
function kelimeler(el) {
  const parca = [];
  for (const n of [...el.childNodes]) {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        const sp = document.createElement('span'); sp.style.display = 'inline-block'; sp.textContent = p; frag.appendChild(sp); parca.push(sp);
      });
      n.replaceWith(frag);
    } else if (n.nodeName !== 'BR') { n.style.display = 'inline-block'; parca.push(n); }
  }
  return parca;
}
function kelimeOynat(sp, t, bas, ara = 0.09) { sp.forEach((s, i) => { const a = E.geri(ilerle(t, bas + i * ara, 0.4)); s.style.opacity = kis(ilerle(t, bas + i * ara, 0.2)); s.style.transform = `translateY(${(1 - a) * 60}px) scale(${0.8 + 0.2 * a})`; }); }
window.SAHNE = { konus, kis, ilerle, E, goster, noktalar, maskotKoy, maskotOynat, tahtaKur, kelimeler, kelimeOynat };
