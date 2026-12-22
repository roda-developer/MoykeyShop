const $ = id => document.getElementById(id), B = document.body;
const TODO = [...PRODUCTOS, ...GORRAS], CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SEC = { zapas: { lista: PRODUCTOS, hash: '' }, gorras: { lista: GORRAS, hash: 'gorras' } };
const pesos = n => '$ ' + n.toLocaleString('es-AR');
const img = (c, f) => `<img class="${c}" src="img/${f}.webp" alt="" draggable="false">`;
const soporte = {
  zapas: p => `<span class="estante"><span class="halo"></span>${img('acrilico', 'estante')}${img('acrilico luz', 'estante-luz')}${img('reflejo', p.id)}<span class="apoyo"></span><span class="apoyo fino"></span></span>`,
  gorras: () => `<span class="brazo"><span class="halo"></span>${img('base', 'brazo')}${img('luz', 'brazo-luz')}</span>`,
};
let sec = '', P = [], celdas = [], cara, escena, mundo, actual = -1, reloj;

// las dos paredes quedan armadas desde el principio: cambiar de sección es solo mover la cámara
for (const s in SEC) {
  const c = $('cara-' + s), m = c.querySelector('.mundo');
  m.innerHTML = SEC[s].lista.map(p => `<li class="zapa">${s === 'gorras' ? '<span class="riel"></span>' : ''}<a href="#${p.id}" aria-label="${p.marca} ${p.nombre}, ${p.color}, ${pesos(p.precio)}">${s === 'gorras' ? img('mini', p.id + '-s') : ''}${s === 'gorras' ? `<img class="prod" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" data-src="img/${p.id}.webp" alt="" draggable="false">` : img('prod', p.id)}${soporte[s](p)}</a></li>`).join('');
  Object.assign(SEC[s], { cara: c, mundo: m, escena: c.querySelector('.escena'), celdas: [...m.children] });
}
function elegir(s) {
  sec = s; ({ lista: P, cara, mundo, escena, celdas } = SEC[s]);
  const g = s === 'gorras'; B.classList.toggle('sec-gorras', g); $('volver').href = '#' + SEC[s].hash;
  $('navZapas').toggleAttribute('aria-current', !g); $('navGorras').toggleAttribute('aria-current', g);
  for (const k in SEC) SEC[k].cara.inert = k !== s;
}
const mostrar = () => { for (const k in SEC) SEC[k].cara.classList.toggle('oculta', k !== sec); };
// las luces se prenden en cadena
function luces(espera) {
  if (CALMA) return;
  const cols = getComputedStyle(mundo).gridTemplateColumns.split(' ').length;
  celdas.forEach((c, i) => c.querySelectorAll('.halo,.luz').forEach(x => x.animate([{ opacity: 0 }, { opacity: .9, offset: .3 }, { opacity: 0 }], { duration: 1100, delay: espera + (i % cols) * 60 + Math.floor(i / cols) * 90, easing: 'ease-in-out' })));
}
// darse vuelta: el local es una caja en 3D con la cámara en el medio, y gira 180 grados
const sala = $('sala'); let vuelta = null;
function darseVuelta() {
  if (CALMA) return mostrar();
  if (vuelta) return vuelta.reverse(); // se arrepintió a mitad de camino: vuelve desde donde está
  const W = innerWidth, D = W * (W <= 760 ? .95 : .62), l = document.documentElement.style;
  l.setProperty('--W', W + 'px'); l.setProperty('--D', D + 'px'); B.classList.add('girando');
  const f = a => ({ transform: `translateZ(${D}px) rotateY(${a}deg)` }), k = [f(0), f(180)]; if (sec === 'zapas') k.reverse();
  const a = vuelta = sala.animate(k, { duration: W <= 760 ? 1150 : 1350, easing: 'cubic-bezier(.62,.02,.18,1)', fill: 'both' });
  a.onfinish = () => { mostrar(); B.classList.remove('girando'); a.cancel(); vuelta = null; if (sec === 'gorras') tibio(); };
}
function camara() {
  if (actual < 0) { mundo.style.transform = ''; return; }
  const a = celdas[actual].querySelector('a'), g = sec === 'gorras';
  let x = 0, y = 0; for (let e = a; e && e !== mundo; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
  const w = a.offsetWidth, h = a.offsetHeight;
  const vw = escena.clientWidth, vh = escena.clientHeight, celu = innerWidth <= 760;
  const s = Math.min(vw * (celu ? .92 : g ? .44 : .62) / w, (celu ? Math.max(150, vh - 470) : vh * .66) / h);
  const cx = vw / 2, cy = celu ? (vh - 130) / 2 : vh * .49;
  mundo.style.transform = `translate(${cx - (x + w / 2) * s}px,${escena.scrollTop + cy - (y + h / 2) * s}px) scale(${s})`;
}
function ir() {
  const h = location.hash.slice(1), s = h === 'gorras' || GORRAS.some(p => p.id === h) ? 'gorras' : 'zapas';
  salir3d(true);
  if (s !== sec) { const primera = !sec; if (!primera) cerrarFicha(); elegir(s); if (primera) mostrar(); else darseVuelta(); if (!P.some(p => p.id === h)) luces(primera ? 60 : 620); }
  const n = P.findIndex(p => p.id === location.hash.slice(1)), antes = actual;
  actual = n;
  clearTimeout(reloj); B.classList.remove('lista');
  B.classList.toggle('abierta', n >= 0); $('ficha').inert = n < 0;
  celdas.forEach((c, i) => { c.classList.toggle('activa', i === n); c.querySelector('a').inert = n >= 0; });
  camara();
  const f = celdas[n]?.querySelector('.prod[data-src]'); // la foto grande se pide recién al acercarse
  if (f) { f.src = f.dataset.src; f.removeAttribute('data-src'); f.decode().catch(() => {}).then(() => f.classList.add('nitida')); }
  if (n < 0) { document.title = sec === 'gorras' ? 'Moykey, gorras' : 'Moykey, zapatillas'; if (antes >= 0) celdas[antes]?.querySelector('a').focus({ preventScroll: true }); return; }
  const p = P[n], q = P.length;
  $('anterior').href = '#' + P[(n + q - 1) % q].id; $('siguiente').href = '#' + P[(n + 1) % q].id;
  document.title = p.nombre + ', Moykey';
  reloj = setTimeout(() => {
    $('fNombre').innerHTML = `<small>${p.marca}</small>${p.nombre}`; $('fColor').textContent = p.color; $('fPrecio').textContent = pesos(p.precio);
    $('aviso').textContent = ''; pintarTalles(); B.classList.add('lista');
  }, antes < 0 ? 420 : 240);
  if (sec === 'gorras') setTimeout(() => { if (P[actual] === p) visor().then(v => v?.preparar(p)); }, 1150); // con la cámara ya quieta
}
function cerrarFicha() { clearTimeout(reloj); actual = -1; B.classList.remove('lista', 'abierta'); $('ficha').inert = true; mundo.style.transform = ''; }

// segundo toque en una gorra: pasa a 3D
let V = null, v3 = null, entrando = false;
const visor = () => v3 ||= import('./visor3d.js').then(v => V = v).catch(e => { console.error(e); B.classList.add('sin3d'); return null; });
const tibio = () => setTimeout(() => { if (sec === 'gorras' && actual < 0 && !vuelta) visor().then(v => v?.calentar()); }, 500);
const foto = () => celdas[actual]?.querySelector('.prod');
async function entrar3d() {
  if (sec !== 'gorras' || actual < 0 || entrando || B.classList.contains('en3d')) return;
  const p = P[actual]; entrando = true; B.classList.add('cargando3d');
  try {
    const v = await visor(), ok = v && await v.preparar(p);
    await Promise.all([mundo, foto()].filter(Boolean).flatMap(x => x.getAnimations()).map(a => a.finished.catch(() => {})));
    if (!ok || P[actual] !== p) return;
    v.entrar(foto().getBoundingClientRect()); celdas[actual].classList.add('fuera'); B.classList.add('en3d');
  } catch (e) { console.error(e); B.classList.add('sin3d'); } finally { entrando = false; B.classList.remove('cargando3d'); }
}
async function salir3d(ya) {
  if (!B.classList.contains('en3d')) return;
  const f = document.querySelector('.fuera'); B.classList.remove('en3d');
  if (ya) V.cortar(); else await V.salir();
  f?.classList.remove('fuera');
}
$('visor').addEventListener('perdido', () => salir3d(true));
$('visor').addEventListener('toque', e => e.detail.en ? V.media() : salir3d());
$('girar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'ver3d') entrar3d(); else if (b.id === 'listo3d') salir3d(); else V?.girarA(-b.dataset.a); });

// talles: se conserva el elegido al pasar de una zapa a otra
let talle = '';
function pintarTalles() {
  const t = $('talles');
  if (sec === 'gorras') { t.innerHTML = `<legend>Talle</legend><p class="unico">${P[actual].calce || 'Único, ajustable atrás'}</p>`; return; }
  if (t.querySelector('.grilla')) return;
  t.innerHTML = `<legend>Talle</legend><div class="grilla"><span class="bola"></span>${TALLES.map((n, i) => `<label style="--i:${i}"><input type="radio" name="talle" value="${n}"${n == talle ? ' checked' : ''}>${n}</label>`).join('')}</div>`;
  bola(true);
}
function bola(quieta) {
  const b = document.querySelector('.bola'), l = b?.parentElement.querySelector('label:has(:checked)'); if (!l) return;
  b.classList.toggle('quieta', quieta || !b.classList.contains('on'));
  b.style.transform = `translate(${l.offsetLeft + (l.offsetWidth - b.offsetWidth) / 2}px,${l.offsetTop + (l.offsetHeight - b.offsetHeight) / 2}px)`;
  b.classList.add('on');
}
$('talles').addEventListener('change', e => { talle = e.target.value; $('aviso').textContent = ''; bola(); });
addEventListener('hashchange', ir);
addEventListener('resize', () => { salir3d(true); vuelta?.finish(); camara(); bola(true); });
addEventListener('keydown', e => {
  if (actual < 0 || $('carrito').open || (e.target.name === 'talle' && e.key !== 'Escape')) return;
  if (B.classList.contains('en3d')) {
    if (e.key === 'Escape') salir3d();
    if (e.key === 'ArrowRight') V.sumar(.7);
    if (e.key === 'ArrowLeft') V.sumar(-.7);
    return;
  }
  if (e.key === 'Escape') location.hash = SEC[sec].hash;
  if (e.key === 'ArrowRight') $('siguiente').click();
  if (e.key === 'ArrowLeft') $('anterior').click();
});
sala.addEventListener('click', e => {
  if (actual < 0 || tocando || e.target.closest('a:not([inert])')) return;
  const r = foto().getBoundingClientRect(), en = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
  if (sec === 'gorras' && en && !B.classList.contains('sin3d')) entrar3d(); else location.hash = SEC[sec].hash;
});
// en el celu la zapa sigue al dedo y se decide por posicion + velocidad
let gesto = null, tocando = false;
sala.addEventListener('touchstart', e => {
  if (actual < 0 || e.touches.length > 1) return;
  const m = new DOMMatrix(getComputedStyle(mundo).transform);
  gesto = { x: e.touches[0].clientX, m, t: e.timeStamp, ult: e.touches[0].clientX, v: 0, activo: false };
}, { passive: true });
sala.addEventListener('touchmove', e => {
  if (!gesto) return;
  const x = e.touches[0].clientX, dx = x - gesto.x, dt = e.timeStamp - gesto.t || 16;
  gesto.v = .7 * (x - gesto.ult) / dt + .3 * gesto.v; gesto.ult = x; gesto.t = e.timeStamp;
  if (!gesto.activo && Math.abs(dx) < 10) return;
  gesto.activo = tocando = true;
  mundo.style.transition = 'none';
  mundo.style.transform = `translate(${gesto.m.e + dx}px,${gesto.m.f}px) scale(${gesto.m.a})`;
}, { passive: true });
function soltar() {
  if (!gesto) return;
  const g = gesto, dx = g.ult - g.x, final = dx + g.v * 180; gesto = null;
  if (!g.activo) return;
  void mundo.offsetWidth; mundo.style.transition = '';
  // de una columna a la otra: solo si el gesto acompana
  if (Math.abs(final) > 70 && Math.sign(final) === Math.sign(dx)) $(final < 0 ? 'siguiente' : 'anterior').click(); else camara();
  setTimeout(() => tocando = false, 350);
}
sala.addEventListener('touchend', soltar); sala.addEventListener('touchcancel', soltar);

let carrito = [];
try { carrito = (JSON.parse(localStorage.getItem('carrito')) || []).filter(i => TODO.some(p => p.id === i.id)); } catch {}
function pintar() {
  try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch {}
  $('cuenta').textContent = carrito.reduce((s, i) => s + i.n, 0);
  $('items').innerHTML = carrito.map((i, k) => { const p = TODO.find(p => p.id === i.id); return `<li><img src="img/${p.id}.webp" alt=""><div><strong>${p.marca} ${p.nombre}</strong><br>Talle ${i.talle}, ${i.n} ${i.id.startsWith('g-') ? (i.n > 1 ? 'unidades' : 'unidad') : i.n > 1 ? 'pares' : 'par'}<br><button data-k="${k}" aria-label="Quitar ${p.nombre}">Quitar</button></div><span>${pesos(p.precio * i.n)}</span></li>`; }).join('');
  $('total').textContent = carrito.length ? 'Total ' + pesos(carrito.reduce((s, i) => s + i.n * TODO.find(p => p.id === i.id).precio, 0)) : 'Todavía no agregaste nada.';
}
$('compra').addEventListener('submit', e => {
  e.preventDefault();
  if (actual < 0) return;
  const id = P[actual].id, t = sec === 'gorras' ? 'único' : talle, f = $('talles');
  if (!t) { $('aviso').textContent = 'Elegí un talle primero.'; f.classList.remove('falta'); void f.offsetWidth; f.classList.add('falta'); return; }
  const ya = carrito.find(i => i.id === id && i.talle === t);
  ya ? ya.n++ : carrito.push({ id, talle: t, n: 1 });
  pintar(); $('aviso').textContent = sec === 'gorras' ? 'Listo, ya está en el carrito.' : `Listo, talle ${t} en el carrito.`;
  $('cuenta').classList.remove('salto'); void $('cuenta').offsetWidth; $('cuenta').classList.add('salto');
});
$('items').addEventListener('click', e => { if (e.target.dataset.k) { carrito.splice(+e.target.dataset.k, 1); pintar(); } });
$('abrirCarrito').onclick = () => $('carrito').showModal();
$('cerrarCarrito').onclick = () => $('carrito').close();
$('carrito').addEventListener('click', e => { if (e.target === $('carrito')) $('carrito').close(); });
ir(); pintar();
// la otra pared se deja decodificada para que el primer giro no tironee
addEventListener('load', () => setTimeout(() => document.querySelectorAll('.oculta img').forEach(i => i.decode().catch(() => {})), 400));
// recarga automática mientras desarrollamos (solo con la pestaña visible, para no agotar conexiones)
if (location.hostname === 'localhost') {
  let es;
  const ver = () => { if (document.hidden) { es?.close(); es = null; } else if (!es) { es = new EventSource('/__reload'); es.onmessage = () => location.reload(); } };
  document.addEventListener('visibilitychange', ver); ver();
}
