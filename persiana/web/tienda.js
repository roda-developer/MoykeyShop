import { ponerMono } from '/comun/mono.js';
export const ZAPAS = window.PRODUCTOS, GORRAS = window.GORRAS, TODO = [...ZAPAS, ...GORRAS];
export const CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches, celu = () => innerWidth <= 760;
export const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
export const pesos = n => '$ ' + n.toLocaleString('es-AR'), de = id => TODO.find(p => p.id === id), esGorra = p => p.id.startsWith('g-');
export const foto = (id, grande) => `/comun/p/${id}${grande ? '-g' : ''}.webp`;
export const nombre = p => p.nombre.includes(p.marca) ? p.nombre : `${p.marca} ${p.nombre}`;
const FONDO = { naranja: '#ff6f45', jordan4: '#1f8a57', marron: '#3a86c4', jordan1: '#e02b34', lima: '#c4ee2a', puma: '#c9ced3', asfalto: '#f08a24', bordo: '#d49aa6', oliva: '#a9bb80', airforce: '#8fb1d6' };
export function luz(h) { const n = parseInt(h.slice(1), 16), f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); }
export const tinta = h => luz(h) > .179 ? '#000000' : '#ffffff';
export const fondoDe = p => FONDO[p.id] || p.d.visera || p.d.color;
const X = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg>';
const FL = d => `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d < 0 ? 'M12.5 4L6.500 10l6 6' : 'M7.500 4l6 6-6 6'}"/></svg>`;
document.body.insertAdjacentHTML('beforeend', `<dialog class="ficha" id="ficha" aria-labelledby="fn"><div class="muro"><i class="repisa"></i></div><div class="arr"><button type="button" class="mas" id="fx">Volver</button><h2 class="t nom" id="fn"></h2></div><ul class="tira" id="tira"></ul>
<div class="mover"><button type="button" class="redondo" id="fa" aria-label="Producto anterior">${FL(-1)}</button><button type="button" class="redondo" id="fs" aria-label="Producto siguiente">${FL(1)}</button></div>
<form class="compra"><div class="que"><p><b id="fm"></b><span id="fc"></span></p><p class="precio" id="fp"></p></div><fieldset class="talles" id="ft"></fieldset><div class="acc"><button class="btn">Agregar al carrito</button><a class="btn n" id="fd">Ver detalle</a></div><p class="aviso" id="fv" role="status"></p></form></dialog>
<dialog class="carrito" id="carrito" aria-labelledby="ct"><header><h2 class="t" id="ct">Tu carrito</h2><button class="redondo" id="cx" aria-label="Cerrar el carrito">${X}</button></header><ul id="cl"></ul><div class="vacio"><p class="t" style="font-size:1.6rem">Todavía no elegiste nada</p><button class="btn n" id="cv">Seguir mirando</button><div class="mono-caja" id="cm"></div></div><div class="pie"><p class="total"><span>Total</span><span id="cs"></span></p><a class="btn" id="cp" href="pagar.html">Ir a pagar</a></div></dialog>`);
const F = $('#ficha'), C = $('#carrito'), monoCarrito = ponerMono($('#cm'), { busto: true });
// carrito, compartido con la tienda de Facu
export const enCarrito = () => carrito;
let carrito = []; try { carrito = (JSON.parse(localStorage.getItem('carrito')) || []).filter(i => de(i.id)); } catch {}
function pintar() {
  try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch {}
  $$('.cuenta').forEach(c => c.textContent = carrito.reduce((s, i) => s + i.n, 0)); C.classList.toggle('sin', !carrito.length);
  $('#cl').innerHTML = carrito.map((i, k) => { const p = de(i.id); return `<li><img src="${foto(i.id)}" alt=""><div><b>${nombre(p)}</b>${p.color}<br>${i.talle === 'único' ? 'Talle único' : 'Talle ' + i.talle}${i.n > 1 ? `, ${i.n} unidades` : ''}<br>${pesos(p.precio * i.n)}</div><button data-k="${k}" aria-label="Quitar ${nombre(p)}">Quitar</button></li>`; }).join('');
  $('#cs').textContent = pesos(carrito.reduce((s, i) => s + i.n * de(i.id).precio, 0));
}
export function agregar(id, talle, desde) {
  const ya = carrito.find(i => i.id === id && i.talle === talle); ya ? ya.n++ : carrito.push({ id, talle, n: 1 }); pintar();
  const d = $('.barra .cuenta'); if (CALMA || !d) return;
  const r = desde?.getBoundingClientRect(), b = d.getBoundingClientRect(), salto = () => d.animate([{ transform: 'none' }, { transform: 'scale(1.5)', offset: .4 }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
  if (!r) return salto();
  const v = new Image(); v.src = foto(id); v.className = 'volando'; v.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(v);
  const dx = b.left + b.width / 2 - r.left - r.width / 2, dy = b.top + b.height / 2 - r.top - r.height / 2;
  v.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px,${dy * .35 - 90}px) scale(.55) rotate(-14deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.06) rotate(20deg)`, opacity: .6 }], { duration: 560, easing: 'cubic-bezier(.77,0,.175,1)' }).onfinish = () => { v.remove(); salto(); };
}
$('#cl').addEventListener('click', e => { const k = e.target.dataset.k; if (k) { carrito.splice(+k, 1); pintar(); } });
const abrirCarrito = () => { C.showModal(); monoCarrito.risa(); };
$$('[data-carrito]').forEach(b => b.onclick = abrirCarrito); $('#cx').onclick = $('#cv').onclick = () => C.close(); C.onclick = e => { if (e.target === C) C.close(); };
// ficha: la cámara se acerca a la pared. La que tocás queda al centro y las vecinas asoman a los costados
const T = $('#tira'), CURVA = 'cubic-bezier(.77,0,.175,1)'; let act = null, origen = null, talle = '', L = [], its = [], pos = 0, obj = 0, cq = 0, ta = 0, cerrando = false;
const vuelta = (i, n) => ((i % n) + n) % n, activa = () => $('img', its[L.indexOf(act)]);
function llenar(p) {
  const cambia = act && act !== p && F.open; act = p;
  $('#fn').textContent = p.nombre; $('#fm').textContent = p.marca; $('#fc').textContent = p.color; $('#fp').textContent = pesos(p.precio); $('#fv').textContent = ''; $('#fd').href = `producto.html?id=${p.id}`;
  $('#ft').innerHTML = esGorra(p) ? `<legend>Talle</legend><p>${p.calce || 'Único, ajustable atrás'}</p>` : '<legend>Talle</legend>' + window.TALLES.map(t => `<label><input type="radio" name="talle" value="${t}"${t == talle ? ' checked' : ''}>${t}</label>`).join('');
  its.forEach((l, i) => l.classList.toggle('activa', L[i] === p)); medir();
  // la foto grande, recién al acercarse y solo si la pantalla la aprovecha (la común mide 640 px)
  const i = activa(); if (its[0].offsetWidth * Math.min(devicePixelRatio, 2) > 700) { const g = new Image(); g.onload = () => { i.src = g.src; }; g.src = foto(p.id, true); }
  if (cambia && !CALMA) $('.arr', F).animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' });
}
// el nombre ocupa todo el ancho, y el estante y las flechas van justo donde apoya la zapa
function medir() {
  const h = $('#fn'), c = document.createRange(); h.style.fontSize = '100px'; c.selectNodeContents(h);
  h.style.fontSize = Math.min(innerHeight * (innerWidth <= 760 ? .13 : innerHeight <= 500 ? .2 : .235), 100 * h.parentElement.clientWidth / c.getBoundingClientRect().width) + 'px';
  for (const e of [$('.muro', F), $('.mover', F)]) e.style.setProperty('--y', T.offsetTop + T.offsetHeight + 'px');
}
document.fonts?.ready.then(() => { if (F.open) medir(); });
function armar(l) { if (l === L) return; L = l; F.classList.toggle('gorra', l === GORRAS); T.innerHTML = l.map(p => `<li><img data-f="${foto(p.id)}" alt="${nombre(p)}, ${p.color}" draggable="false"><img class="so" alt="" data-f="${foto(p.id).replace('/p/', '/s/')}" draggable="false"><span class="rep"><i class="an"></i><i class="fi"></i></span></li>`).join(''); its = [...T.children]; }
function ubicar() {
  const lejos = innerHeight <= 500 ? 1.4 : 2.4; // con el celu acostado, la segunda vecina quedaría debajo de los talles
  const n = L.length, w = its[0].offsetWidth, sep = w * (L === GORRAS ? 1.34 : celu() ? 1.12 : 1.16);
  its.forEach((l, i) => { let d = vuelta(i - pos, n); if (d > n / 2) d -= n; const a = Math.abs(d); l.style.visibility = a > lejos ? 'hidden' : ''; if (a > lejos) return; const im = l.firstChild; if (!im.src) { im.src = im.dataset.f; im.nextSibling.src = im.nextSibling.dataset.f; l.style.setProperty('--f', `url(${im.dataset.f})`); } l.style.transform = `translateX(${d * sep}px) scale(${1 - .28 * Math.min(1, a)})`; l.style.opacity = 1 - .5 * Math.min(1, a); });
}
function correr(t) { const dt = Math.min(50, t - ta); ta = t; pos += (obj - pos) * (CALMA ? 1 : 1 - Math.exp(-dt / 85)); if (Math.abs(obj - pos) < .002) pos = obj; ubicar(); cq = pos !== obj ? requestAnimationFrame(correr) : 0; }
const llevar = o => { obj = o; if (!cq) { ta = performance.now() - 16; cq = requestAnimationFrame(correr); } };
const paso = d => { if (cerrando) return; llevar(Math.round(obj) + d); llenar(L[vuelta(Math.round(obj), L.length)]); };
// transform que hace coincidir la zapa del centro con la que está en la página
function calce(img) { const r = img.getBoundingClientRect(), q = activa().getBoundingClientRect(), b = T.getBoundingClientRect(), s = r.width / q.width; return `translate(${r.left - b.left - s * (q.left - b.left)}px,${r.top - b.top - s * (q.top - b.top)}px) scale(${s})`; }
const apoyo = () => [$('.muro', F), $('.arr', F), $('.compra', F), $('.mover', F)], EN = $('.entrada'), fondo = v => { EN.inert = v; if (!v) { yAb = null; F.style.cssText = ''; } };
// abierta, la zapa ocupa el lugar de la pared. Queda apoyada en la página, así baja con el scroll del navegador y no a fuerza de JS
let yAb = null; const anclar = () => { if (!F.open || cerrando) return; const alto = F.offsetHeight, y = EN.offsetTop + EN.offsetHeight - innerHeight, lejos = scrollY - y; if (lejos < 0) scrollTo({ top: y, behavior: 'instant' }); yAb = y; F.style.cssText = `position:absolute;inset:${y}px 0 auto;height:${alto}px`; if (lejos > 1) scrollTo({ top: y, behavior: CALMA ? 'instant' : 'smooth' }); };
function seguir() { if (!F.open || yAb === null) return; if (scrollY >= yAb + innerHeight) guardar(); else if (scrollY < yAb - 90) cerrar(); }
function guardar() { if (origen) origen.style.visibility = ''; F.close(); [T, ...its, ...apoyo()].forEach(e => e.getAnimations().forEach(a => a.cancel())); fondo(false); cerrando = false; }
// la pared limpia crece como un círculo desde la zapa que tocás
function circulo(img) { const r = img.getBoundingClientRect(), b = F.getBoundingClientRect(), x = r.left + r.width / 2 - b.left, y = r.top + r.height / 2 - b.top, R = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y)); return [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]; }
export async function abrirFicha(id, img) {
  const p = de(id); if (!p || F.open) return; origen = img; cerrando = false; armar(esGorra(p) ? GORRAS : ZAPAS); F.show(); F.scrollTop = 0; pos = obj = L.indexOf(p); llenar(p); ubicar(); fondo(true); $('#fx').focus({ preventScroll: true });
  if (CALMA || !img) return anclar();
  const [m, ...resto] = apoyo(); const [chico, grande] = circulo(img); m.animate([{ clipPath: chico }, { clipPath: grande }], { duration: 620, easing: CURVA }); its.forEach((l, i) => { if (L[i] !== p) l.animate([{ opacity: 0, offset: 0 }], { duration: 240, delay: 330, easing: 'ease', fill: 'backwards' }); }); resto.forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 420, easing: 'ease', fill: 'backwards' }));
  T.style.opacity = 0; await activa().decode().catch(() => {}); T.style.opacity = ''; if (!F.open || cerrando) return;
  img.style.visibility = 'hidden'; T.animate([{ transform: calce(img) }, { transform: 'none' }], { duration: 520, easing: CURVA }).finished.catch(() => {}).then(() => { img.style.visibility = ''; });
  setTimeout(() => { if (act === p || F.open) anclar(); }, 130 + 520);
}
function destino() {
  const ok = i => { const r = i.getBoundingClientRect(); return r.width > 20 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight && (i.checkVisibility?.({ visibilityProperty: true }) ?? true); };
  if (origen) origen.style.visibility = '';
  const c = $$(`main img[data-id="${act.id}"]`); if (origen?.isConnected && origen.dataset.id === act.id) c.unshift(origen);
  c.forEach(i => { const f = i.closest('.pared'); if (f && f.scrollWidth > f.clientWidth) { const r = i.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) f.scrollLeft += r.left - 24; } });
  return c.find(ok);
}
async function cerrar() {
  if (!F.open || cerrando) return; cerrando = true; pos = obj; ubicar();
  if (!CALMA) {
    const ahora = getComputedStyle(T).transform; T.getAnimations().forEach(a => a.cancel()); const i = destino();
    const [m, ...resto] = apoyo(); resto.forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'ease', fill: 'both' })); its.forEach((l, n) => { if (L[n] !== act) l.animate([{ opacity: 0, offset: 1 }], { duration: 140, fill: 'both' }); });
    if (i) { const [chico, grande] = circulo(i); m.animate([{ clipPath: grande }, { clipPath: chico }], { duration: 460, easing: CURVA, fill: 'both' }); } else m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' });
    const a = i ? T.animate([{ transform: ahora }, { transform: calce(i) }], { duration: 420, easing: CURVA, fill: 'both' }) : T.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' });
    if (i) i.style.visibility = 'hidden'; await a.finished.catch(() => {}); if (i) i.style.visibility = '';
  }
  if (!F.open) return; guardar(); origen?.closest('a,button')?.focus({ preventScroll: true });
}
$('#fd').onclick = () => { activa().style.viewTransitionName = 'prod'; }; addEventListener('pageshow', () => its.forEach(l => { l.firstChild.style.viewTransitionName = ''; }));
$('#fx').onclick = cerrar; $('#fa').onclick = () => paso(-1); $('#fs').onclick = () => paso(1);
document.addEventListener('keydown', e => { if (!F.open || C.open || EN.getBoundingClientRect().bottom < innerHeight * .5) return; if (e.key === 'Escape') cerrar(); if (e.target.name === 'talle') return; if (e.key === 'ArrowRight') paso(1); if (e.key === 'ArrowLeft') paso(-1); });
// se arrastra de costado; tocar una vecina la trae al centro y tocar la pared vuelve
let ag = null; T.onpointerdown = e => { if (e.button || cerrando) return; ag = { x: e.clientX, u: e.clientX, t: e.timeStamp, v: 0, m: 0, o: obj }; T.setPointerCapture(e.pointerId); };
T.onpointermove = e => { if (!ag) return; const dt = e.timeStamp - ag.t || 16; ag.v = .6 * (e.clientX - ag.u) / dt + .4 * ag.v; ag.u = e.clientX; ag.t = e.timeStamp; ag.m = Math.max(ag.m, Math.abs(e.clientX - ag.x)); if (ag.m > 7) llevar(ag.o - (e.clientX - ag.x) / its[0].offsetWidth); };
T.onpointerup = e => { if (!ag) return; const k = ag; ag = null; if (k.m <= 7) { const r = activa().getBoundingClientRect(); if (e.clientX < r.left) paso(-1); else if (e.clientX > r.right) paso(1); else if (e.clientY < r.top) cerrar(); return; } const f = e.clientX - k.x + (e.timeStamp - k.t > 80 ? 0 : k.v * 180); obj = k.o; paso(Math.abs(f) > 60 ? -Math.sign(f) : 0); };
T.onpointercancel = () => { if (ag) { obj = ag.o; ag = null; paso(0); } }; addEventListener('resize', () => { if (!F.open) return; if (yAb !== null && scrollY < yAb + 60) { F.style.cssText = ''; anclar(); } medir(); ubicar(); });
document.addEventListener('click', e => { if (F.open && e.target.closest('.barra a,.tiempo a')) cerrar(); });
$('#ft').onchange = e => { talle = e.target.value; $('#fv').textContent = ''; };
$('.compra', F).onsubmit = e => { e.preventDefault(); const t = esGorra(act) ? 'único' : talle; if (!t) { $('#fv').textContent = 'Elegí un talle primero.'; const f = $('#ft'); f.classList.remove('falta'); void f.offsetWidth; f.classList.add('falta'); return; } agregar(act.id, t, activa()); $('#fv').textContent = 'Listo, ya está en tu carrito.'; };
document.addEventListener('click', e => { const a = e.target.closest('[data-ver]'); if (a) { e.preventDefault(); abrirFicha(a.dataset.ver, $('img', a)); } });
pintar();
// progreso de una sección fija, de 0 a 1
export const avance = s => { const r = s.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))); };
export function alScroll(f) { let q = 0; const c = () => { q = 0; f(); }; const p = () => { q ||= requestAnimationFrame(c); }; addEventListener('scroll', p, { passive: true }); addEventListener('resize', p); f(); }
alScroll(seguir);
