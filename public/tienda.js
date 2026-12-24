import { ponerCarro } from './carro.js';
import { sonar, roce, silenciar, enSilencio } from './sonido.js';
export const ZAPAS = window.PRODUCTOS, GORRAS = window.GORRAS, TODO = [...ZAPAS, ...GORRAS];
export const CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches, celu = () => innerWidth <= 560 || innerWidth <= 760 && innerHeight > 500;
export const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
export const pesos = n => '$ ' + n.toLocaleString('es-AR'), de = id => TODO.find(p => p.id === id), esGorra = p => p.id.startsWith('g-');
export const foto = (id, grande) => `comun/p/${id}${grande ? '-g' : ''}.webp`;
export const nombre = p => p.nombre.includes(p.marca) ? p.nombre : `${p.marca} ${p.nombre}`;
const FONDO = { naranja: '#ff6f45', jordan4: '#1f8a57', marron: '#3a86c4', jordan1: '#e02b34', lima: '#c4ee2a', puma: '#c9ced3', asfalto: '#f08a24', bordo: '#d49aa6', oliva: '#a9bb80', airforce: '#8fb1d6' };
export function luz(h) { const n = parseInt(h.slice(1), 16), f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); }
export const tinta = h => luz(h) > .179 ? '#000000' : '#ffffff';
export const fondoDe = p => FONDO[p.id] || p.d.visera || p.d.color;
const X = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg>';
const ic = d => `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, MAS = ic('M10 4v12M4 10h12'), MENOS = ic('M4 10h12'), TACHO = ic('M3.5 5.5h13M8 5V3h4v2M5.2 5.5 6 17h8l.8-11.5');
document.body.insertAdjacentHTML('beforeend', `<dialog class="ficha" id="ficha" aria-labelledby="fn"><div class="muro"><i class="repisa"></i></div><div class="arr"><button type="button" class="mas" id="fx">Volver</button><h2 class="t nom" id="fn"></h2></div><ul class="tira" id="tira"></ul>
<div class="mover"><button type="button" class="flecha" id="fa" aria-label="Producto anterior"><svg viewBox="0 0 24 40" aria-hidden="true"><path d="M20 4 4 20l16 16"/></svg></button><button type="button" class="flecha" id="fs" aria-label="Producto siguiente"><svg viewBox="0 0 24 40" aria-hidden="true"><path d="m4 4 16 16L4 36"/></svg></button></div>
<div class="compra"><div class="que"><p><b id="fm"></b><span id="fc"></span></p></div><div class="dos"><button type="button" class="btn pieza" id="fg"><em id="fp"></em><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8ZM9 8V7a3 3 0 0 1 6 0v1"/></svg><b class="txt">Agregar</b></span></button><a class="solo" id="fd">Ver detalle</a></div><div class="medida" id="fz" role="group" aria-labelledby="fv" inert><p class="t" id="fv">¿Qué talle?</p><div class="talles" id="ft"></div><button type="button" class="redondo" id="fq" aria-label="Cancelar">${X}</button></div><p class="vh" id="fe" role="status"></p></div></dialog>
<dialog class="carrito" id="carrito" aria-labelledby="ct"><header id="cg"><h2 class="vh" id="ct">Tu carrito</h2><img class="pintada" src="comun/img/moykey-shop.webp" alt=""><div class="mono-caja carro" id="cm"></div><button class="redondo" id="cx" aria-label="Cerrar el carrito">${X}</button></header><ul id="cl"></ul><div class="vacio"><p class="t" style="font-size:1.6rem">Todavía no elegiste nada</p><button class="btn n" id="cv">Seguir mirando</button></div><div class="pie"><p class="total"><span>Total<small id="cn"></small></span><span class="t" id="cs" aria-live="polite"></span></p><a class="btn" id="cp" href="pagar.html">Ir a pagar</a></div></dialog>`);
// silenciar, al lado del carrito
$('[data-carrito]')?.insertAdjacentHTML('beforebegin', '<button class="voz" id="voz" data-sin-clic><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5z" fill="currentColor"/><path class="on" d="M16 9.2a4 4 0 0 1 0 5.6M18.7 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="off" d="m16.4 9.4 5.2 5.2m0-5.2-5.2 5.2"/></svg></button>');
const voz = $('#voz'), verVoz = () => { voz.setAttribute('aria-label', enSilencio() ? 'Activar el sonido' : 'Silenciar'); voz.title = voz.getAttribute('aria-label'); voz.classList.toggle('mudo', enSilencio()); };
if (voz) { verVoz(); voz.onclick = () => { silenciar(!enSilencio()); verVoz(); }; }
// en el celu: menú a la izquierda, logo en el medio y carrito a la derecha. El menú baja como la persiana del local
const barra = $('.barra'); if (barra) {
  const casa = $('#donde') ? '' : 'index.html';
  barra.insertAdjacentHTML('afterbegin', '<button type="button" class="abre" id="abre" aria-expanded="false" aria-controls="menu" aria-label="Abrir el menú"><i></i><i></i></button>');
  barra.insertAdjacentHTML('afterend', `<div class="menu" id="menu" inert><div class="velo"></div><nav class="cortina" aria-label="Menú"><a class="t" href="catalogo.html" data-ir="zapatillas">Zapatillas</a><a class="t" href="catalogo.html?ver=gorras" data-ir="gorras">Gorras</a><a class="t" href="${casa}#donde" data-ir="locales">Locales</a><p><a href="https://www.instagram.com/moykey_shop/" target="_blank" rel="noopener">Instagram</a><a href="https://wa.me/c/5491122867880" target="_blank" rel="noopener">WhatsApp</a><button type="button" class="voz" id="mvoz" data-sin-clic>${voz.innerHTML}</button></p></nav></div>`);
  const M = $('#menu'), A = $('#abre'), mv = $('#mvoz'), dice = () => { mv.classList.toggle('mudo', enSilencio()); mv.setAttribute('aria-label', voz.getAttribute('aria-label')); };
  // en qué apartado está: el que marca la barra o, en el inicio, si está parado en los locales
  const donde = () => { const L = $('#donde')?.getBoundingClientRect(), m = innerHeight / 2, n = $('.barra [data-cat][aria-current]')?.dataset.cat || (L && L.top < m && L.bottom > m ? 'locales' : ''); $$('[data-ir]', M).forEach(x => x.dataset.ir === n ? x.setAttribute('aria-current', n === 'locales' ? 'location' : 'page') : x.removeAttribute('aria-current')); };
  const menu = v => { if (v === !M.inert) return; M.inert = !v; M.classList.toggle('si', v); A.classList.toggle('si', v); A.setAttribute('aria-expanded', v); A.setAttribute('aria-label', v ? 'Cerrar el menú' : 'Abrir el menú'); document.documentElement.classList.toggle('con-menu', v); };
  A.onclick = () => { dice(); donde(); menu(M.inert); }; $('.velo', M).onclick = () => menu(false);
  mv.onclick = () => { voz.click(); dice(); };
  // en el catálogo las dos listas se cambian sin recargar: se usa el mismo link de la barra
  M.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; menu(false); const n = a.dataset.ir, igual = n && $(`.cat .barra [data-cat=${n}]`); if (igual) { e.preventDefault(); igual.click(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !M.inert) { e.stopPropagation(); menu(false); A.focus(); } }, true);
  matchMedia('(max-width:760px)').addEventListener('change', () => menu(false)); addEventListener('pagehide', () => menu(false)); barra.addEventListener('click', e => { if (!e.target.closest('#abre,#voz')) menu(false); });
}
const F = $('#ficha'), C = $('#carrito'), carro = ponerCarro($('#cm')), MINI = $('.barra .mini'), mini = MINI && ponerCarro(MINI);
// carrito, compartido con la tienda de Facu
export const enCarrito = () => carrito;
let carrito = []; try { carrito = (JSON.parse(localStorage.getItem('carrito')) || []).filter(i => de(i.id)); } catch {}
const SUAVE = 'cubic-bezier(.23,1,.32,1)', clave = i => i.id + '|' + i.talle;
let puesta = null, zapas = null, ultimo = null, lleva = {}; try { lleva = JSON.parse(localStorage.getItem('lleva')) || {}; } catch {} // lleva: lo que el mono tiene puesto, se acuerda entre páginas
// lo que va adentro del carro, con lo último que tocaste arriba de todo
const enCarro = () => [...carrito].sort((a, b) => (clave(a) === ultimo) - (clave(b) === ultimo)).flatMap(i => Array(Math.min(i.n, 12)).fill({ foto: foto(i.id), gorra: esGorra(de(i.id)) }));
function pintar() {
  try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch {}
  const n = carrito.reduce((s, i) => s + i.n, 0);
  $$('.cuenta').forEach(c => c.textContent = n); $('[data-carrito]')?.setAttribute('aria-label', `Abrir el carrito, ${n === 1 ? '1 producto' : n + ' productos'}`); C.classList.toggle('sin', !carrito.length); carro.pintar(enCarro()); mini?.pintar(enCarro());
  $('#cl').innerHTML = carrito.map((i, k) => { const p = de(i.id), N = nombre(p); return `<li data-c="${clave(i)}" class="${esGorra(p) ? 'g' : ''}"><a class="vidriera" href="producto.html?id=${i.id}" tabindex="-1" aria-hidden="true"><span><img src="${foto(i.id)}" alt=""></span></a>
<div class="cosa"><a href="producto.html?id=${i.id}"><b>${N}</b></a><span>${p.color}</span><span>${i.talle === 'único' ? 'Talle único' : 'Talle ' + i.talle}</span></div>
<div class="cant" role="group" aria-label="Cantidad de ${N}"><button data-k="${k}" data-d="-1" aria-label="${i.n > 1 ? 'Uno menos' : 'Quitar'}">${i.n > 1 ? MENOS : TACHO}</button><output>${i.n}</output><button data-k="${k}" data-d="1" aria-label="Uno más">${MAS}</button></div><strong>${pesos(p.precio * i.n)}</strong></li>`; }).join('');
  $('#cs').textContent = pesos(carrito.reduce((s, i) => s + i.n * de(i.id).precio, 0)); $('#cn').textContent = n === 1 ? '1 producto' : `${n} productos`;
  document.dispatchEvent(new Event('carrito'));
}
// el mono del carrito se pone la última gorra y las últimas zapas que elegiste
function vestirMono() { const el = (k, f) => (carrito.find(i => clave(i) === ultimo && f(i)) || carrito.find(i => i.id === lleva[k] && f(i)) || carrito.findLast(f))?.id, g = el('g', i => esGorra(de(i.id))), z = el('z', i => !esGorra(de(i.id)));
  lleva = { g, z }; try { localStorage.setItem('lleva', JSON.stringify(lleva)); } catch {}
  if (z && z !== zapas) { zapas = z; carro.calzar(z); mini?.calzar(z); }
  if (g && g !== puesta) { puesta = g; carro.mono.vestir(de(g)); mini?.mono.vestir(de(g)); } }
const cayo = () => { sonar('suma', .8); roce(.5); setTimeout(() => roce(.3), 70); };
/* agregar: lo que elegiste vuela desde la página y cae en el carro chiquito de la barra. El panel se abre solo si lo tocás */
export function agregar(id, talle, desde) {
  const r = desde?.getBoundingClientRect(), ya = carrito.find(i => i.id === id && i.talle === talle), nuevo = ya || { id, talle, n: 0 }; nuevo.n++; if (!ya) carrito.push(nuevo); ultimo = clave(nuevo); pintar();
  const d = $('.barra .cuenta'), llego = () => { cayo(); vestirMono(); if (CALMA) return;
    d?.animate([{ transform: 'none' }, { transform: 'scale(1.45)', offset: .4 }, { transform: 'none' }], { duration: 280, easing: SUAVE }); MINI.animate([{ transform: 'none' }, { transform: 'scale(1.16)', offset: .35 }, { transform: 'none' }], { duration: 340, easing: SUAVE }); };
  if (!mini) return; if (CALMA || !r?.width) return mini.caer(-1700, llego);
  mini.esconder(); const b = mini.boca(), v = new Image(), W = r.width, H = r.height, k = b.w / W, dx = b.x - r.left - W / 2, dy = b.y - r.top - H / 2;
  v.src = foto(id); v.alt = ''; v.className = 'volando'; v.style.cssText = `left:${r.left}px;top:${r.top}px;width:${W}px;height:${H}px`; document.body.append(v);
  const arco = Math.max(dy * .55 - 40, 40 - r.top - H * .2); // sube en arco sin salirse de la pantalla
  v.animate([{ transform: 'none' }, { transform: `translate(${dx * .45}px,${arco}px) scale(${Math.max(k, .5)}) rotate(-14deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(${k}) rotate(${b.giro}deg)` }], { duration: 680, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' }).finished.catch(() => {}).then(() => { v.remove(); mini.caer(b.cae, llego); });
}
$('#cl').addEventListener('click', async e => {
  const b = e.target.closest('[data-d]'); if (!b || C.dataset.saca) return; const i = carrito[+b.dataset.k], d = +b.dataset.d, c = clave(i), li = b.closest('li');
  if (d < 0 && i.n === 1) { // se va para el costado y las de abajo suben a ocupar el lugar
    sonar('saca', .6); carro.sacar(foto(i.id)); const antes = new Map($$('li', $('#cl')).map(l => [l.dataset.c, l.getBoundingClientRect().top]));
    if (!CALMA) { C.dataset.saca = 1; await li.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(60px)', opacity: 0 }], { duration: 170, easing: SUAVE, fill: 'forwards' }).finished.catch(() => {}); delete C.dataset.saca; }
    const k = carrito.indexOf(i); if (k >= 0) carrito.splice(k, 1); pintar();
    if (!CALMA) $$('li', $('#cl')).forEach(l => { const y = antes.get(l.dataset.c) - l.getBoundingClientRect().top; if (y) l.animate([{ transform: `translateY(${y}px)` }, { transform: 'none' }], { duration: 260, easing: SUAVE }); });
    ($(`[data-k="${Math.min(k, carrito.length - 1)}"]`, $('#cl')) || $('#cv')).focus({ preventScroll: true }); return;
  }
  if (d < 0) { sonar('saca', .4); carro.sacar(foto(i.id)); C.dataset.saca = 1; await new Promise(f => setTimeout(f, CALMA ? 0 : 200)); delete C.dataset.saca; }
  else ultimo = c; i.n += d; pintar(); if (d > 0) carro.caer(-1500, cayo); const l = $$('li', $('#cl')).find(x => x.dataset.c === c); $(`[data-d="${d}"]`, l).focus({ preventScroll: true });
  if (!CALMA) $('output', l).animate([{ transform: `translateY(${d * 9}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 170, easing: SUAVE });
});
// el mono chiquito de la barra: saluda al pasar el mouse y acomoda el carro cuando cerrás el panel
if (mini) { vestirMono(); MINI.parentElement.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mini.empujar(9); }); C.addEventListener('close', () => mini.empujar(9)); }
$('#cm').addEventListener('click', () => { carro.empujar(); roce(.3); setTimeout(() => roce(.2), 120); });
const abrirCarrito = () => { C.showModal(); carro.entrar(); if (!CALMA) [120, 230, 330, 420].forEach((t, k) => setTimeout(() => roce(.22 - k * .04), t)); if (!carrito.length) return; vestirMono(); if (!CALMA) $$('li', $('#cl')).slice(0, 6).forEach((l, k) => l.animate([{ transform: 'translateX(46px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: 90 + k * 50, easing: SUAVE, fill: 'backwards' })); };
$$('[data-carrito]').forEach(b => b.onclick = () => abrirCarrito()); $('#cx').onclick = $('#cv').onclick = () => C.close(); C.onclick = e => { if (e.target === C) C.close(); };
// ficha: la cámara se acerca a la pared. La que tocás queda al centro y las vecinas asoman a los costados
const T = $('#tira'), CURVA = 'cubic-bezier(.77,0,.175,1)'; let act = null, origen = null, L = [], its = [], pos = 0, obj = 0, cq = 0, ta = 0, cerrando = false;
// tocás agregar y la franja se da vuelta con los talles; tocás tu número y ya cae en el carro
const Z = $('#fz'), talles = v => { Z.inert = !v; Z.classList.toggle('si', v); $('.dos', F).inert = v; if (document.documentElement.classList.contains('con-tab')) (v ? $('button', $('#ft')) : $('#fg')).focus({ preventScroll: true }); };
let listo = 0; const sumar = t => { agregar(act.id, t, activa()); const b = $('#fg .txt'), m = esGorra(act) ? '¡Al carro!' : `¡Talle ${t}, al carro!`; b.textContent = '¡Listo!'; $('#fe').textContent = m; clearTimeout(listo); listo = setTimeout(() => { b.textContent = 'Agregar'; }, 2200); };
$('#fg').onclick = () => { if (cerrando) return; if (esGorra(act)) sumar('único'); else talles(true); };
$('#ft').onclick = e => { const b = e.target.closest('button'); if (!b || cerrando) return; talles(false); sumar(b.value); }; $('#fq').onclick = () => talles(false);
const vuelta = (i, n) => ((i % n) + n) % n, activa = () => $('img', its[L.indexOf(act)]);
function llenar(p) {
  const cambia = act && act !== p && F.open; act = p;
  $('#fn').textContent = p.nombre; $('#fm').textContent = p.marca; $('#fc').textContent = p.color; $('#fp').textContent = pesos(p.precio); $('#fd').href = `producto.html?id=${p.id}`;
  its.forEach((l, i) => l.classList.toggle('activa', L[i] === p)); medir();
  // la foto grande, recién al acercarse y solo si la pantalla la aprovecha (la común mide 640 px)
  const i = activa(); if (its[0].offsetWidth * Math.min(devicePixelRatio, 2) > 600) { const g = new Image(); g.onload = () => { i.src = g.src; }; g.src = foto(p.id, true); }
  if (cambia && !CALMA) for (const e of [$('.arr', F), $('#fp')]) e.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' });
}
// el nombre ocupa todo el ancho, y el estante y las flechas van justo donde apoya la zapa
function medir() {
  const h = $('#fn'), c = document.createRange(); h.style.fontSize = '100px'; c.selectNodeContents(h);
  const ancho = innerWidth > innerHeight && !celu() ? h.parentElement.clientWidth - 200 : h.parentElement.clientWidth; // acostada, deja lugar a Volver
  h.style.fontSize = Math.min(innerHeight * (celu() ? .13 : .19), 100 * ancho / c.getBoundingClientRect().width) + 'px';
  for (const e of [$('.muro', F), $('.mover', F)]) e.style.setProperty('--y', T.offsetTop + T.offsetHeight + 'px');
}
document.fonts?.ready.then(() => { if (F.open) medir(); });
function armar(l) { talles(false); if (l === L) return; L = l; F.classList.toggle('gorra', l === GORRAS); $('#ft').innerHTML = l === GORRAS ? '' : window.TALLES.map(t => `<button type="button" value="${t}" aria-label="Talle ${t}">${t}</button>`).join(''); T.innerHTML = l.map(p => `<li><img data-f="${foto(p.id)}" alt="${nombre(p)}, ${p.color}" draggable="false"><img class="so" alt="" data-f="${foto(p.id).replace('/p/', '/s/')}" draggable="false"><span class="rep"><i class="an"></i><i class="fi"></i></span></li>`).join(''); its = [...T.children]; }
function ubicar() {
  const lejos = innerHeight <= 500 ? 1.4 : 2.4; // con el celu acostado, la segunda vecina quedaría debajo de los talles
  const n = L.length, w = its[0].offsetWidth, sep = w * (L === GORRAS ? 1.34 : celu() ? 1.02 : 1.16);
  its.forEach((l, i) => { let d = vuelta(i - pos, n); if (d > n / 2) d -= n; const a = Math.abs(d); l.style.visibility = a > lejos ? 'hidden' : ''; if (a > lejos) return; const im = l.firstChild; if (!im.src) { im.src = im.dataset.f; im.nextSibling.src = im.nextSibling.dataset.f; l.style.setProperty('--f', `url(${im.dataset.f})`); } l.style.transform = `translateX(${d * sep}px) scale(${1 - .28 * Math.min(1, a)})`; l.style.opacity = 1 - .5 * Math.min(1, a); });
}
function correr(t) { const dt = Math.min(50, t - ta); ta = t; pos += (obj - pos) * (CALMA ? 1 : 1 - Math.exp(-dt / 85)); if (Math.abs(obj - pos) < .002) pos = obj; ubicar(); cq = pos !== obj ? requestAnimationFrame(correr) : 0; }
const llevar = o => { obj = o; if (!cq) { ta = performance.now() - 16; cq = requestAnimationFrame(correr); } };
const paso = d => { if (cerrando) return; talles(false); llevar(Math.round(obj) + d); llenar(L[vuelta(Math.round(obj), L.length)]); };
// transform que hace coincidir la zapa del centro con la que está en la página
function calce(img) { const r = img.getBoundingClientRect(), q = activa().getBoundingClientRect(), b = T.getBoundingClientRect(), s = r.width / q.width; return `translate(${r.left - b.left - s * (q.left - b.left)}px,${r.top - b.top - s * (q.top - b.top)}px) scale(${s})`; }
const apoyo = () => [$('.muro', F), $('.arr', F), $('.compra', F), $('.mover', F)], EN = $('.entrada'), fondo = v => { EN.inert = v; document.documentElement.classList.toggle('quieta', v); }; // con la zapa abierta la página no se mueve: al volver seguís donde estabas
function guardar() { if (origen) origen.style.visibility = ''; F.close(); [T, ...its, ...apoyo()].forEach(e => e.getAnimations().forEach(a => a.cancel())); fondo(false); cerrando = false; }
// la pared limpia crece como un círculo desde la zapa que tocás
function circulo(img) { const r = img.getBoundingClientRect(), b = F.getBoundingClientRect(), x = r.left + r.width / 2 - b.left, y = r.top + r.height / 2 - b.top, R = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y)); return [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]; }
export async function abrirFicha(id, img) {
  const p = de(id); if (!p || F.open) return; origen = img; cerrando = false; armar(esGorra(p) ? GORRAS : ZAPAS); F.show(); F.scrollTop = 0; pos = obj = L.indexOf(p); llenar(p); ubicar(); fondo(true); $('#fx').focus({ preventScroll: true });
  if (CALMA || !img) return;
  const [m, ...resto] = apoyo(); const [chico, grande] = circulo(img); m.animate([{ clipPath: chico }, { clipPath: grande }], { duration: 620, easing: CURVA }); its.forEach((l, i) => { if (L[i] !== p) l.animate([{ opacity: 0, offset: 0 }], { duration: 240, delay: 330, easing: 'ease', fill: 'backwards' }); }); resto.forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 420, easing: 'ease', fill: 'backwards' }));
  T.style.opacity = 0; await activa().decode().catch(() => {}); T.style.opacity = ''; if (!F.open || cerrando) return;
  img.style.visibility = 'hidden'; T.animate([{ transform: calce(img) }, { transform: 'none' }], { duration: 520, easing: CURVA }).finished.catch(() => {}).then(() => { img.style.visibility = ''; });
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
document.addEventListener('keydown', e => { if (!F.open || C.open) return; if (e.key === 'Escape') Z.inert ? cerrar() : talles(false); if (!Z.inert) return; if (e.key === 'ArrowRight') paso(1); if (e.key === 'ArrowLeft') paso(-1); });
// se arrastra de costado; tocar una vecina la trae al centro y tocar la pared vuelve
let ag = null; T.onpointerdown = e => { if (e.button || cerrando) return; ag = { x: e.clientX, u: e.clientX, t: e.timeStamp, v: 0, m: 0, o: obj }; T.setPointerCapture(e.pointerId); };
T.onpointermove = e => { if (!ag) return; const dt = e.timeStamp - ag.t || 16; ag.v = .6 * (e.clientX - ag.u) / dt + .4 * ag.v; ag.u = e.clientX; ag.t = e.timeStamp; ag.m = Math.max(ag.m, Math.abs(e.clientX - ag.x)); if (ag.m > 7) llevar(ag.o - (e.clientX - ag.x) / its[0].offsetWidth); };
T.onpointerup = e => { if (!ag) return; const k = ag; ag = null; if (k.m <= 7) { const r = activa().getBoundingClientRect(); if (e.clientX < r.left) paso(-1); else if (e.clientX > r.right) paso(1); else if (e.clientY < r.top) cerrar(); return; } const f = e.clientX - k.x + (e.timeStamp - k.t > 80 ? 0 : k.v * 180); obj = k.o; paso(Math.abs(f) > 60 ? -Math.sign(f) : 0); };
T.onpointercancel = () => { if (ag) { obj = ag.o; ag = null; paso(0); } }; addEventListener('resize', () => { if (!F.open) return; medir(); ubicar(); });
document.addEventListener('click', e => { if (F.open && e.target.closest('.barra a,.tiempo a,.menu a')) cerrar(); });
document.addEventListener('click', e => { const a = e.target.closest('[data-ver]'); if (a) { e.preventDefault(); abrirFicha(a.dataset.ver, $('img', a)); } });
pintar();
// el foco se marca recién cuando usás Tab, y se apaga al volver al mouse o al dedo
const conTab = v => document.documentElement.classList.toggle('con-tab', v); addEventListener('keydown', e => { if (e.key === 'Tab') conTab(true); }, true); addEventListener('pointerdown', () => conTab(false), true);
// medidas de las secciones en la página: se toman una vez y se guardan hasta que algo cambie de tamaño, así el scroll no obliga a recalcular nada
let medidas = new Map(); export const geo = e => { let g = medidas.get(e); if (!g) { const r = e.getBoundingClientRect(); medidas.set(e, g = { y: r.top + scrollY, w: e.offsetWidth, h: e.offsetHeight }); } return g; };
// progreso de una sección fija, de 0 a 1
export const avance = s => { const g = geo(s); return Math.max(0, Math.min(1, (scrollY - g.y) / Math.max(1, g.h - innerHeight))); };
// modo liviano: se prende si la compu no tiene placa de video andando o si, al deslizar, viene a menos de 40 cuadros por segundo
const raiz = document.documentElement; export let liviana = false; let tc = 0, lentos = [];
const alivianar = () => { liviana = true; raiz.classList.add('liviana'); };
function ritmo(t) { const d = t - tc; tc = t; if (liviana || d > 120 || d < 2) return; lentos.push(d); if (lentos.length < 50) return; lentos.sort((a, b) => a - b); if (lentos[25] > 25) alivianar(); lentos = []; }
(window.requestIdleCallback || setTimeout)(() => { const gl = document.createElement('canvas').getContext('webgl'), i = gl?.getExtension('WEBGL_debug_renderer_info'); if (!gl || /swiftshader|llvmpipe|basic render|software/i.test(gl.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) alivianar(); gl?.getExtension('WEBGL_lose_context')?.loseContext(); });
// todo lo que depende del scroll va en un solo cuadro
const alMover = new Set(); let cuadroQ = 0; const pedir = () => { cuadroQ ||= requestAnimationFrame(t => { cuadroQ = 0; ritmo(t); alMover.forEach(f => f()); }); }, remedir = () => { medidas.clear(); pedir(); };
addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', remedir); addEventListener('load', remedir); document.fonts?.ready.then(remedir); new ResizeObserver(remedir).observe(document.body);
export function alScroll(f) { alMover.add(f); f(); }
// solo escribe si cambió
export const mueve = (e, t) => { if (e.$t !== t) e.style.transform = e.$t = t; };
// la página que vas a abrir se empieza a traer apenas apoyás el dedo o el mouse
if (HTMLScriptElement.supports?.('speculationrules')) { const r = document.createElement('script'); r.type = 'speculationrules'; r.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { selector_matches: '[data-ver]' } }] }, eagerness: 'moderate' }] }); document.head.append(r); }

