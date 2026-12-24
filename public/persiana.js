import { ZAPAS, GORRAS, CALMA, $, $$, pesos, foto, agregar, avance, alScroll, geo, mueve, liviana, celu, nombre } from './tienda.js';
import { ponerMono, monoSVG } from './comun/mono.js';
import { desarmar } from './desarme.js';
import { chapa } from './chapa.js';
import { dondeEstaba } from './volver.js';
import { CHOFER, CODO } from './carro.js';
import { ROPA } from './comun/cuerpo.js';
import { reja, roce, aerosol, sonar, motor } from './sonido.js';
// las que se ven en la pared de la portada; el resto está en el catálogo
const FAVORITAS = ['oliva', 'marron', 'airforce', 'naranja', 'jordan4', 'jordan1'];
$('#pared').innerHTML = FAVORITAS.map(id => ZAPAS.find(p => p.id === id)).filter(Boolean).map((p, i) => `<li class="par-li" style="display:contents"><a class="par" href="#${p.id}" data-ver="${p.id}" aria-label="${nombre(p)}, ${p.color}, ${pesos(p.precio)}"><span class="z"><b><img src="${foto(p.id)}" data-id="${p.id}" alt="" ${i < 2 ? 'loading="lazy"' : ''}><img class="so" src="${foto(p.id).replace('/p/', '/s/')}" alt="" ${i < 2 ? 'loading="lazy"' : ''}></b></span><span class="est"></span><span class="i"><span>${p.nombre}</span><b>${pesos(p.precio)}</b></span></a></li>`).join('');
const mural = ponerMono($('#monoMural'), { busto: true, titulo: 'El mono de Moykey pintado en la persiana' });
const cierre = ponerMono($('#monoCierre'), { busto: true, lata: dibujoLata('var(--lata)', 9), titulo: 'El mono de Moykey con un aerosol en la mano' });
const P = $('#persiana'), P2 = $('#persiana2'), golpe = chapa($('#tablas'), P), golpe2 = chapa($('#tablas2'), P2);
// el pie es la misma persiana que sigue: también vibra y suena, pero ahí no se pinta
const pie = $('.pintadas'), tabla = innerHeight / (celu() ? 34 : 38), golpe3 = chapa($('#tablas3'), pie, Math.ceil(pie.offsetHeight / tabla) + 4);
pie.addEventListener('click', e => { if (e.target.closest('a')) return; const r = pie.getBoundingClientRect(), f = (e.clientY - r.top) / r.height; golpe3(f, 1.7); reja(f); cierre.risa(); });
/* entra cerrada, sube hasta la mitad y frena; el scroll termina de abrirla */
const E = $('#inicio'), Z = $('#cierre'), H = $('#historia'), Q = $('#pantalla'), l1 = $('.l1'), l2 = $('.l2'), cam = $('#camioneta'), calle = cam.parentElement, viaje = calle.parentElement;
const marca = $('#gorras'), tramo = () => geo(marca).y - geo(marca.parentElement).y; // lo que dura el desarme de la pared, en px
dondeEstaba();
let intro = CALMA || scrollY > 40 ? 1 : 0, antes = 0, bajada = 0;
function dibujar() {
  const p = Math.max(0, Math.min(1, (scrollY - geo(E).y) / (geo(E).h - geo(E.lastElementChild).h - tramo()))), a = Math.min(1, p / .72), y = 35 * intro + 67 * a;
  mueve(P, `translateY(${-y}svh)`); if (mural.oculto !== y > 101) { mural.oculto = y > 101; P.style.visibility = mural.oculto ? 'hidden' : ''; if (!mural.oculto) mural.despertar(); } 
  if (Math.abs(p - antes) > .012) { if (!liviana) golpe(.9, .5 * Math.sign(p - antes)); if (a < 1) roce(.24); antes = p; }
  // la del cierre sale de la calle y sube hasta tapar todo. La calle sigue fija abajo; cuando la calle se suelta ya está cerrada
  const zt = geo(Z).y - scrollY, V0 = geo(viaje), sv = geo(Z.firstChild).h, c = CALMA ? 1 : Math.max(0, Math.min(1, -zt / Math.max(1, (V0.y + V0.h - scrollY - zt - sv) * .94))), cae = c < .86 ? c / .86 : 1 - Math.sin((c - .86) / .14 * Math.PI) * .012;
  mueve(P2, `translateY(${(1 - cae) * 101}svh)`); if (cierre.oculto !== !c) { cierre.oculto = !c; P2.style.visibility = c ? '' : 'hidden'; if (c) cierre.despertar(); } if (c > .84 && !Z.golpeo) { Z.golpeo = 1; golpe2(.06, 1.4); reja(.2, 1); } if (c < .7) Z.golpeo = 0;
  if (Math.abs(c - bajada) > .03) { if (c < .84) roce(.2); bajada = c; }
  if (!CALMA) { const h = avance(H), W = innerWidth, w1 = geo(l1).w, w2 = geo(l2).w * .75; mueve(l1, `translateX(${W * .5 - h * (w1 + W * .1)}px)`); mueve(l2, `translateX(${-w2 + h * (w2 + W * .12)}px)`); mueve(Q, liviana ? '' : `perspective(1400px) rotateY(${(.5 - h) * 34}deg) rotate(${(h - .5) * 7}deg) scale(${.86 + .14 * Math.sin(h * Math.PI)})`); }
}
alScroll(dibujar);
if (!intro) { // cada vez que entrás: está cerrada, dan dos tirones para destrabarla y sube de golpe hasta donde queda siempre
  let t0 = 0; const D = 1750, hecho = new Set(), una = (k, x, f) => { if (x >= k && !hecho.has(k)) { hecho.add(k); f(); } };
  const tiron = (x, a, b, alto) => x > a && x < b ? alto * Math.sin((x - a) / (b - a) * Math.PI) : 0;
  const q = t => {
    t0 ||= t + 480; const x = Math.max(0, Math.min(1, (t - t0) / D)), u = Math.max(0, (x - .4) / .6), v = u - 1; // sube, se pasa apenas y asienta
    intro = tiron(x, .001, .13, .07) + tiron(x, .19, .34, .13) + (u ? 1 + 2.1 * v ** 3 + 1.1 * v ** 2 : 0);
    una(.13, x, () => { golpe(.95, 1.2); reja(.95, .6); }); una(.34, x, () => { golpe(.95, 1.7); reja(.95, .8); }); una(.42, x, () => mural.sorpresa()); una(.8, x, () => golpe(.9, -.9));
    dibujar(); if (x < 1) requestAnimationFrame(q); else { intro = 1; dibujar(); }
  };
  requestAnimationFrame(q);
}
/* un toque en la reja: se hunde donde le pegaste y suena. Con el dedo espera a que sea un toque, así no golpea al deslizar la página */
const pegar = e => { if (e.target.closest('a,button')) return; const r = P.getBoundingClientRect(), f = (e.clientY - r.top) / r.height; golpe(f, 1.7); reja(f); if (e.target.closest('#monoMural')) mural.risa(); else mural.sorpresa(); };
P.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) pegar(e); }); P.addEventListener('click', e => { if (e.pointerType !== 'mouse') pegar(e); });
/* probador */
const caja = $('#monoGorra'), mono = ponerMono(caja, { vuelta: true }), lista = $('#percha'); let g = null;
lista.innerHTML = GORRAS.map(p => `<li><button data-g="${p.id}" aria-pressed="false" aria-label="Probar ${p.nombre}, ${p.color}"><img src="${foto(p.id)}" data-id="${p.id}" alt="" loading="lazy" width="420" height="345" draggable="false"></button></li>`).join('');
function probar(p) {
  if (g === p) return mono.risa(); const primera = !g; g = p;
  $('#modelo').textContent = p.nombre; ajustar(); $('#gColor').textContent = p.color; $('#gPrecio').textContent = pesos(p.precio); $('#gVer').href = `producto.html?id=${p.id}`;
  $$('[data-g]', lista).forEach(b => b.setAttribute('aria-pressed', b.dataset.g === p.id)); mono.vestir(p);
  if (!primera && !CALMA) $('#modelo').animate([{ transform: 'translateY(28px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.23,1,.32,1)' });
}
function ajustar() { const h = $('#modelo'); h.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(h); h.style.fontSize = Math.min(innerHeight * .27, 100 * (innerWidth - (celu() ? 28 : 70)) / r.getBoundingClientRect().width) + 'px'; }
addEventListener('resize', ajustar); document.fonts?.ready.then(ajustar);
let puesta; try { puesta = GORRAS.find(p => p.id === sessionStorage.getItem('gorra')); } catch {} probar(puesta || GORRAS[3]); // al volver, sigue con la que le habías puesto
addEventListener('pagehide', () => { try { sessionStorage.setItem('gorra', g.id); } catch {} });
// la gorra puesta queda siempre a la vista en la percha
const centrar = suave => { const b = $('[aria-pressed=true]', lista)?.parentElement; if (b && ENTERAS.matches) irA(b.offsetLeft - lista.firstChild.offsetLeft - (lista.clientWidth - b.offsetWidth) / 2, suave); else if (b) lista.scrollTo({ left: b.offsetLeft - (lista.clientWidth - b.offsetWidth) / 2, behavior: suave && !CALMA ? 'smooth' : 'instant' }); };
/* en compu entran siempre gorras enteras: la fila avanza de a gorras y nunca frena con una por la mitad */
const ENTERAS = matchMedia('(min-width:761px) and (min-height:501px)'), largo = () => { const [a, b] = lista.children; return b.getBoundingClientRect().left - a.getBoundingClientRect().left; }, tope = () => lista.scrollWidth - lista.clientWidth;
const irA = (x, suave = true) => { const w = largo(), y = Math.max(0, Math.min(tope(), Math.round(x / w) * w)); if (Math.abs(y - lista.scrollLeft) > 1.5) lista.scrollTo({ left: y, behavior: suave && !CALMA ? 'smooth' : 'instant' }); };
const puntas = () => { $('#pa').disabled = lista.scrollLeft < 4; $('#ps').disabled = lista.scrollLeft > tope() - 4; };
const pagina = d => irA(lista.scrollLeft + d * (Math.round(lista.clientWidth / largo()) - 1) * largo()); $('#pa').onclick = () => pagina(-1); $('#ps').onclick = () => pagina(1);
lista.addEventListener('scroll', puntas, { passive: true }); lista.addEventListener('scrollend', () => { if (ENTERAS.matches && !m) irA(lista.scrollLeft); }); addEventListener('resize', () => { if (ENTERAS.matches) irA(lista.scrollLeft, false); puntas(); });
centrar(); puntas(); lista.addEventListener('click', () => { if (!lista.dataset.no) requestAnimationFrame(() => centrar(true)); });
if (!CALMA) desarmar(E, tramo, () => mono.sorpresa());
/* se da vuelta arrastrándolo de costado */
const cara = $('.m-frente', caja), espalda = $('.m-espalda', caja); let ang = 0, rumbo = 0, va = 0, gq = 0, dg = null, movido = false;
function girado() { const c = Math.cos(ang), f = c >= 0; cara.style.display = f ? '' : 'none'; espalda.style.display = f ? 'none' : ''; (f ? cara : espalda).setAttribute('transform', `translate(520 0) scale(${Math.max(.03, Math.abs(c))} 1) translate(-520 0)`); mono.giro = Math.sin(ang) * (f ? 1 : -1); mono.paso(); }
function girar() { if (dg) return gq = 0; va = (va + (rumbo - ang) * .035) * .78; ang += va; if (Math.abs(va) < .001 && Math.abs(rumbo - ang) < .002) { ang = rumbo; va = 0; } girado(); gq = ang !== rumbo ? requestAnimationFrame(girar) : 0; }
const mirarA = a => { rumbo = a; if (CALMA) { ang = a; girado(); } else gq ||= requestAnimationFrame(girar); };
const deFrente = () => { if (Math.cos(rumbo) < 0) mirarA(rumbo + Math.PI); };
caja.onclick = () => { if (!movido) mono.saltar(); movido = false; };
caja.addEventListener('pointerdown', e => { if (e.button) return; movido = false; dg = { x: e.clientX, u: e.clientX, t: e.timeStamp, a: ang, v: 0 }; });
caja.addEventListener('pointermove', e => { if (!dg) return; const d = e.clientX - dg.x; if (!movido && Math.abs(d) < 8) return; if (!movido) { movido = true; caja.setPointerCapture(e.pointerId); } dg.v = .6 * (e.clientX - dg.u) / (e.timeStamp - dg.t || 16) + .4 * dg.v; dg.u = e.clientX; dg.t = e.timeStamp; ang = dg.a + d / Math.min(320, innerWidth * .6) * Math.PI; girado(); });
const suelta = e => { if (!dg) return; const k = dg; dg = null; if (movido) { va = 0; mirarA(Math.round((ang + (e.timeStamp - k.t > 80 ? 0 : k.v * .9)) / Math.PI) * Math.PI); } else mirarA(rumbo); }; addEventListener('pointerup', suelta); caja.addEventListener('pointercancel', suelta);
const visible = s => $$(s, caja).find(x => x.getBoundingClientRect().width) || caja;
$('#gAgregar').onclick = () => { agregar(g.id, 'único', visible('.m-gorra')); mono.risa(); };
/* arrastrar una gorra hasta la cabeza; de costado, corre la percha */
let m = null; const enCabeza = (x, y) => { const r = visible('.m-cabeza').getBoundingClientRect(); return x > r.left - 60 && x < r.right + 60 && y > r.top - 90 && y < r.bottom; };
lista.addEventListener('pointerdown', e => { const b = e.target.closest('[data-g]'); if (e.button) return; m = { b, x: e.clientX, y: e.clientY, s: lista.scrollLeft, modo: '', id: e.pointerId, u: e.clientX, v: 0, giro: 0 }; });
addEventListener('pointermove', e => { if (!m || e.pointerId !== m.id) return; const dx = e.clientX - m.x, dy = e.clientY - m.y;
  if (!m.modo) { if (Math.hypot(dx, dy) < 8) return; m.modo = -dy > Math.abs(dx) && m.b ? 'gorra' : e.pointerType === 'mouse' ? 'corre' : 'nativo'; if (m.modo === 'gorra') { m.img = new Image(); m.img.src = foto(m.b.dataset.g); m.img.className = 'enmano'; document.body.append(m.img); deFrente(); mono.sorpresa(); } }
  if (m.modo === 'corre') { lista.scrollLeft = m.s - dx; m.v = e.clientX - m.u; } if (m.modo === 'gorra') { m.giro += ((e.clientX - m.u) * 1.4 - m.giro) * .25; m.img.style.transform = `translate(${e.clientX}px,${e.clientY}px) rotate(${Math.max(-28, Math.min(28, m.giro))}deg)`; caja.classList.toggle('sobre', enCabeza(e.clientX, e.clientY)); } m.u = e.clientX; });
const fin = e => { if (!m || e.pointerId !== m.id) return; const k = m; m = null; caja.classList.remove('sobre');
  if (k.modo === 'gorra') { const p = GORRAS.find(q => q.id === k.b.dataset.g); if (enCabeza(e.clientX, e.clientY)) { k.img.remove(); probar(p); } else { const r = k.b.getBoundingClientRect(); k.img.animate([{ transform: k.img.style.transform }, { transform: `translate(${r.left + r.width / 2}px,${r.top + r.height / 2}px) scale(.6)`, opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }).onfinish = () => k.img.remove(); } }
  if (k.modo === 'corre' && ENTERAS.matches) irA(lista.scrollLeft - k.v * 18); else if (k.modo === 'corre' && !CALMA) { let v = -k.v * 1.3; const q = () => { lista.scrollLeft += v; v *= .93; if (Math.abs(v) > .4 && !m) requestAnimationFrame(q); }; q(); } if (k.modo) { lista.dataset.no = 1; setTimeout(() => delete lista.dataset.no, 40); } };
addEventListener('pointerup', fin); addEventListener('pointercancel', e => { if (m?.img) m.img.remove(); m = null; });
// en el celu, arrastrar hacia arriba desde la percha levanta la gorra en vez de mover la página
lista.addEventListener('touchmove', e => { if (m?.modo === 'gorra') e.preventDefault(); }, { passive: false });
lista.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b && !lista.dataset.no) probar(GORRAS.find(p => p.id === b.dataset.g)); });
/* video: se pide recién al llegar */
const V = $('#peli'); new IntersectionObserver(([e]) => { if (e.isIntersecting && !CALMA) { if (!V.src) V.src = 'comun/img/moykey.mp4'; V.play().catch(() => {}); } else V.pause(); }, { rootMargin: '30% 0px' }).observe(Q);
/* la camioneta avanza con el scroll, y si volvés para atrás retrocede */
$('#codo').innerHTML = CODO; const pies = ponerMono($('#piernas'), { lata: dibujoLata('var(--lata)', 8), marco: celu() ? '-190 30 1776 3710' : '-190 1360 1480 2380', titulo: '', piernas: ROPA.short + ROPA.izq + ROPA.der });
const VIAJE = .74, humo = $('.humo', cam), ruedas = $$('.rueda', cam), globo = $('#globo'), chasis = $('.caja-auto', cam), frase = $('span', globo), pico = $('i', globo), chofer = ponerMono($('#chofer'), { ...CHOFER, titulo: 'El mono de Moykey manejando' }); let vx = null, vq = 0, dice = -1, ancho = 0, vel = 0, cabeceo = 0, impulso = 0, parada = null;
// recién habla cuando la camioneta se ve completa
const FRASES = ['¡Subite, tenemos dos locales!', 'Uno en Libertador 541', 'Y el otro en Ecuador 6072', '¡Chau, nos vemos!'];
// el globo sigue al mono pero no se sale de la pantalla: lo que se corre es el pico
function hablar(w, u) {
  const boca = vx + w * .6, n = vx < 4 || u < .015 || boca > innerWidth * .97 ? -1 : u < .22 ? 0 : u < .47 ? 1 : u < VIAJE ? 2 : 3;
  if (n !== dice) { const antes = dice; dice = n; const abre = n >= 0 && antes < 0, cierra = n < 0 && antes >= 0, demora = abre && !CALMA ? 430 : 0; globo.classList.toggle('on', n >= 0); cam.classList.toggle('abierta', n >= 0); if (abre || cierra) sonar('vidrio', .3, abre ? 1 : 1.12, 200); // baja el vidrio, saca el brazo y recién ahí habla
    if (n >= 0) { frase.textContent = FRASES[n]; ancho = globo.offsetWidth; if (!CALMA) { frase.animate([{ transform: 'scale(.86) rotate(-3deg)' }, { transform: 'scale(1.03) rotate(.6deg)', offset: .6 }, { transform: 'none' }], { duration: 260, delay: demora, fill: 'backwards', easing: 'cubic-bezier(.23,1,.32,1)' }); setTimeout(() => { if (dice === n) chofer.risa(); }, demora); } } }
  if (n < 0) return; const gx = Math.max(12, Math.min(innerWidth - ancho - 12, boca - ancho * .4)), px = Math.max(26, Math.min(ancho - 26, boca - gx));
  mueve(globo, `translateX(${gx}px)`); mueve(pico, `translateX(${px}px)`);
}
new IntersectionObserver(([e]) => { cam.classList.toggle('anda', e.isIntersecting); if (!e.isIntersecting) motor(null); }).observe(calle);
// si la tocás, bocina y guiño de luces
cam.onclick = () => { sonar('bocina', .45, 1, 500); chofer.risa(); if (!CALMA) $$('.luz,.charco,.foco', cam).forEach(l => l.animate([1, .15, 1, .15, 1].map(o => ({ opacity: o })), { duration: 460 })); };
function manejar() {
  // u: 0 cuando la calle ya se ve entera, 1 cuando se va por arriba. Antes de 0 entra; hasta VIAJE cruza completa, y después sale
  const vr = geo(viaje), top = vr.y - scrollY, h = geo(calle).h, w = geo(cam).w, lejos = top > innerHeight * 1.2 || top + vr.h < -innerHeight * .2, libre = innerHeight - h, u = (libre - top) / Math.max(220, vr.h - h - (CALMA ? 0 : Math.max(0, vr.y + vr.h - geo(Z).y - geo(Z.firstChild).h)));
  const borde = Math.min(40, innerWidth * .04), fin = innerWidth - w - borde, sua = t => t * t * (3 - 2 * t), entra = Math.max(0, Math.min(1, (innerHeight - 40 - top) / Math.max(120, (h - 40) * .92)));
  const meta = CALMA ? borde : u <= 0 ? -w * 1.1 + (borde + w * 1.1) * sua(entra) : u < VIAJE ? borde + (fin - borde) * u / VIAJE : fin + (innerWidth + w * .15 - fin) * Math.min(1, (u - VIAJE) / (1 - VIAJE)) ** 1.6;
  const era = vx; vx = vx === null || CALMA || lejos ? meta : vx + (meta - vx) * .14; if (Math.abs(meta - vx) < .3) vx = meta;
  // frena: se prende la luz roja y se clava la trompa. Arranca: se apaga y la trompa se levanta
  const v = era === null ? 0 : vx - era, fuerza = Math.max(-2.2, Math.min(2.2, (vel - v) * .5)); vel = v; const quieto = Math.abs(v) < .6; if (quieto !== parada) { parada = quieto; cam.classList.toggle('frena', quieto); humo.getAnimations({ subtree: true }).forEach(a => a.updatePlaybackRate(quieto ? 1 : 2.4)); }
  if (!CALMA) { impulso = (impulso + (fuerza - cabeceo) * .16) * .84; cabeceo += impulso; chasis.style.rotate = `${cabeceo.toFixed(3)}deg`; } const quieta = Math.abs(cabeceo) + Math.abs(impulso) < .012;
  mueve(cam, `translateX(${vx}px)`); const g = vx / (w * 27 / 360); ruedas.forEach(x => mueve(x, `rotate(${g}rad)`)); hablar(w, u); motor(vx > -w * .9 && vx < innerWidth && top < innerHeight - 60 ? Math.min(1, Math.abs(v) / (w * .03)) : null);
  vq = vx !== meta || !quieta ? requestAnimationFrame(manejar) : 0;
}
const arrancar = () => { vq ||= requestAnimationFrame(manejar); }; alScroll(arrancar);
// el motor sigue regulando mientras se la ve: se reanuda al activar el sonido o al volver a la pestaña
addEventListener('click', () => setTimeout(arrancar, 80)); document.addEventListener('visibilitychange', () => { if (!document.hidden) arrancar(); });
/* aerosol */
const M = $('#muro'), x = M.getContext('2d'), COL = ['#ffffff', '#35a832', '#e02b34', '#f3b622', '#05a4e8']; let col = COL[0], spray = null, hay = false, dpr = 1;
const OSCURO = ['#c9ccd1', '#1f6f1f', '#8d141b', '#b57f08', '#0478ad'];
function dibujoLata(c, i) { return `<defs><linearGradient id="lm${i}"><stop stop-color="#5d6268"/><stop offset=".28" stop-color="#fff"/><stop offset=".5" stop-color="#aeb4ba"/><stop offset=".8" stop-color="#e3e6e9"/><stop offset="1" stop-color="#565b61"/></linearGradient><linearGradient id="lb${i}"><stop stop-opacity=".5"/><stop offset=".16" stop-opacity=".08"/><stop offset=".25" stop-color="#fff" stop-opacity=".5"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-opacity="0"/><stop offset="1" stop-opacity=".58"/></linearGradient></defs>
<g stroke="#0b0b0c" stroke-width="4" stroke-linejoin="round"><path d="M50 26H70V42H50Z" fill="url(#lm${i})"/><path d="M44 8Q44 3 50 3H70Q76 3 76 8V28H44Z" fill="${c}"/><path d="M17 78Q18 46 46 40H74Q102 46 103 78Z" fill="url(#lm${i})"/><path d="M14 82H106V256H14Z" fill="${c}"/></g><circle cx="60" cy="14" r="4.500" fill="#0b0b0c"/>
<path fill="#0b0b0c" d="M14 104Q36 94 60 103T106 99V224Q99 222 97 236Q92 245 88 233Q84 221 75 225Q69 228 67 243Q62 252 57 240Q54 225 41 227Q33 229 30 237Q24 241 21 229Q19 224 14 225Z"/>
<image href="comun/img/logo.svg" x="0" y="143" width="120" height="39" transform="rotate(-90 60 162.500)"/><path fill="url(#lb${i})" d="M14 82H106V256H14Z"/>
<g stroke="#0b0b0c" stroke-width="4"><rect x="10" y="75" width="100" height="10" rx="5" fill="url(#lm${i})"/><rect x="10" y="252" width="100" height="12" rx="6" fill="url(#lm${i})"/></g>`; }
$('#latas').innerHTML = COL.map((c, i) => `<button class="lata" data-sin-clic data-c="${c}" aria-pressed="${!i}" aria-label="Aerosol ${['blanco', 'verde', 'rojo', 'amarillo', 'celeste'][i]}"><svg viewBox="0 0 120 268">${dibujoLata(c, i)}</svg></button>`).join('');
const punta = document.createElement('div'); punta.className = 'punta'; document.body.append(punta); const lata = () => punta.innerHTML = $(`.lata[data-c="${col}"]`).innerHTML; lata();
function medir() { const w = M.clientWidth, h = M.clientHeight, d = Math.min(2, devicePixelRatio); if (M.width === Math.round(w * d) && Math.abs(M.height - h * d) < 200) return; const v = hay ? M.cloneNode() : null; if (v) v.getContext('2d').drawImage(M, 0, 0); dpr = d; M.width = w * d; M.height = h * d; if (v) x.drawImage(v, 0, 0, M.width, M.height); } medir(); addEventListener('resize', medir);
const nube = (px, py, r) => { x.fillStyle = col; for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, d = r * Math.sqrt(Math.random()) * (Math.random() < .12 ? 1.9 : 1); x.globalAlpha = .1 + .5 * (1 - Math.min(1, d / r)); x.beginPath(); x.arc(px + Math.cos(a) * d, py + Math.sin(a) * d, (.8 + Math.random() * 1.7) * dpr, 0, 7); x.fill(); } x.globalAlpha = .5; x.beginPath(); x.arc(px, py, r * .42, 0, 7); x.fill(); x.globalAlpha = 1; };
const chorrea = (px, py) => { const c = col, h = (40 + Math.random() * 110) * dpr, w = (2 + Math.random() * 2.5) * dpr; let k = 0; const q = () => { x.fillStyle = c; x.globalAlpha = .85; x.beginPath(); x.arc(px, py + k, w * (1 - k / h * .35), 0, 7); x.fill(); x.globalAlpha = 1; k += 1.6 * dpr; if (k < h) requestAnimationFrame(q); }; q(); };
const pos = e => { const r = M.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
// con el dedo, firmar y bajar la página son el mismo gesto: el aerosol se suelta solo al rato, al salir de la persiana o con "Listo"
let ocio = 0; const btnSuelta = $('#suelta'), alRato = () => { clearTimeout(ocio); ocio = setTimeout(soltar, 4000); };
function agarrar() { P2.classList.add('pintando'); $('#agarrar').hidden = true; $('#borrar').hidden = $('#guardar').hidden = btnSuelta.hidden = false; btnSuelta.textContent = 'Listo'; }
function soltar() { clearTimeout(ocio); if (spray || !P2.classList.contains('pintando')) return; P2.classList.remove('pintando'); punta.style.opacity = 0; btnSuelta.textContent = 'Seguir'; }
btnSuelta.onclick = () => P2.classList.contains('pintando') ? soltar() : agarrar();
M.addEventListener('click', () => { if (hay && !P2.classList.contains('pintando')) agarrar(); });
if (!matchMedia('(pointer:fine)').matches) new IntersectionObserver(([e]) => { if (!e.isIntersecting) soltar(); }, { threshold: .35 }).observe(M);
let py = 0; const enDatos = () => py > pie.getBoundingClientRect().top - innerHeight * .03; alScroll(() => { if (+punta.style.opacity && enDatos()) punta.style.opacity = 0; }); // la lata no pasa a la parte de los datos
const mover = (e, si) => { py = e.clientY; punta.style.opacity = si && !enDatos() ? 1 : 0; punta.style.transform = `translate(${e.clientX - 30}px,${e.clientY - 6}px) rotate(${spray ? -14 : -6}deg)`; }; $('#agarrar').onclick = agarrar; if (matchMedia('(pointer:fine)').matches) agarrar();
M.addEventListener('pointerdown', e => { if (!P2.classList.contains('pintando')) return; M.setPointerCapture(e.pointerId); const [a, b] = pos(e); spray = { a, b, q: 0 }; hay = true; P2.classList.add('pintado'); clearTimeout(ocio); mover(e, true); aerosol(true); nube(a, b, 15 * dpr); });
M.addEventListener('pointermove', e => { mover(e, P2.classList.contains('pintando') && (spray || e.pointerType === 'mouse')); if (!spray) return; for (const c of e.getCoalescedEvents?.() || [e]) { const [a, b] = pos(c), d = Math.hypot(a - spray.a, b - spray.b), n = Math.max(1, Math.ceil(d / (5 * dpr))); for (let i = 1; i <= n; i++) nube(spray.a + (a - spray.a) * i / n, spray.b + (b - spray.b) * i / n, Math.max(9, 17 - d * .03) * dpr); spray.q += d < 7 * dpr ? 1 : 0; if (spray.q > 13) { spray.q = 0; if (!CALMA) chorrea(a, b); } spray.a = a; spray.b = b; } });
M.addEventListener('pointerleave', () => punta.style.opacity = 0); addEventListener('pointerup', e => { aerosol(false); if (spray) { spray = null; cierre.risa(); if (e.pointerType !== 'mouse') { punta.style.opacity = 0; alRato(); } } }); M.addEventListener('pointercancel', () => { spray = null; punta.style.opacity = 0; aerosol(false); alRato(); });
$('#latas').onclick = e => { const b = e.target.closest('.lata'); if (!b) return; col = b.dataset.c; $$('.lata').forEach(l => l.setAttribute('aria-pressed', l === b)); lata(); agarrar(); sonar('bolita', .5);
  if (!CALMA) b.firstChild.animate([0, -9, 8, -8, 7, -4, 0].map((g, i) => ({ transform: `translateY(${i % 2 ? -7 : 0}px) rotate(${g}deg)` })), { duration: 420, easing: 'ease-in-out' });
  const i = COL.indexOf(col); $('#monoCierre').style.setProperty('--lata', col); cierre.agitar(); pies.agitar(); $('#piernas').style.setProperty('--lata', col); cierre.vestir({ d: { color: col, visera: OSCURO[i], logo: { color: i ? '#fff' : '#0b0b0d', nike: 'futura' } } }); }; // el mono se pone la gorra del color de la lata
$('#borrar').onclick = () => { x.clearRect(0, 0, M.width, M.height); hay = false; P2.classList.remove('pintado'); golpe2(.4, 1.4); reja(.4, .7); };
const enTexto = async u => { try { return 'data:image/svg+xml;base64,' + btoa(await (await fetch(u)).text()); } catch { return u; } };
$('#guardar').onclick = async () => { const c = document.createElement('canvas'), o = c.getContext('2d'); c.width = M.width; c.height = Math.min(M.height, Math.floor(($('#monoCierre svg').getBoundingClientRect().bottom - M.getBoundingClientRect().top) * dpr) - 2); // hasta donde llega el mono
  o.fillStyle = '#262729'; o.fillRect(0, 0, c.width, c.height);
  const v = getComputedStyle($('#monoCierre')), g = n => v.getPropertyValue(n).trim(), s = new XMLSerializer().serializeToString($('#monoCierre svg')).replace('<svg ', '<svg width="1776" height="2230" ').replace('-190 30 1480 2230', '-190 30 1776 2230').replace(/var\(--gorra\)/g, g('--gorra')).replace(/var\(--visera\)/g, g('--visera')).replace(/var\(--logo\)/g, g('--logo')).replace(/var\(--remera\)/g, '#2f9e2b').replace(/var\(--remera2\)/g, '#1f6f1f').replace(/var\(--lata\)/g, col).replace(/var\(--pipa,#0b0b0d\)/g, '#fff').replace(/comun\/img\/logo\.svg/g, await enTexto('comun/img/logo.svg')).replace('<defs>', '<style>.l{stroke:#0b0b0d;stroke-width:5}.L{stroke:#0b0b0d;stroke-width:17}.f{fill:none;stroke:#0b0b0d;stroke-width:9.5}</style><defs>');
  const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(s); await i.decode().catch(() => {}); const r = $('#monoCierre svg').getBoundingClientRect(), k = M.getBoundingClientRect(); o.drawImage(i, (r.left - k.left) * dpr, (r.top - k.top) * dpr, r.width * 1.2 * dpr, r.height * dpr); // 1.2: el brazo con la lata sale del marco
  const n = Math.round(38 * c.height / M.height), h = c.height / n; for (let j = 0; j < n; j++) { const l = o.createLinearGradient(0, j * h, 0, (j + 1) * h); l.addColorStop(0, '#ffffff26'); l.addColorStop(.3, '#ffffff05'); l.addColorStop(.8, '#0005'); l.addColorStop(1, '#000b'); o.fillStyle = l; o.fillRect(0, j * h, c.width, h + 1); } o.drawImage(M, 0, 0);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mi-firma-en-moykey.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); };
