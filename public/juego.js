// Penales contra el mono: cinco tiros. El arco está pintado en la persiana; la pelota golpea la chapa de verdad
import { $, CALMA } from './tienda.js';
import { ponerMono } from './comun/mono.js';
import { ROPA } from './comun/cuerpo.js';
import { CHOFER } from './carro.js';
import { botonVolver } from './volver.js';
import { chapa } from './chapa.js';
import { sonar, reja } from './sonido.js';

const C = $('#cancha'), op = { titulo: C.dataset.titulo || 'h2' };
C.innerHTML = `<div class="pared-j"><svg class="arco" id="arco" aria-hidden="true"></svg><div class="marcas" id="marcas" aria-hidden="true"></div><div class="tablas" id="tablasJ" aria-hidden="true"></div></div><svg class="piso-j" id="piso" aria-hidden="true"></svg><div class="tanteador"><a class="volver-j solo" id="volverJ" href="index.html">Volver</a><${op.titulo} class="graf titulo-j">Pateale al&nbsp;mono</${op.titulo}><ol id="tiros" aria-label="Tus tiros"></ol></div><div class="punto" id="punto" aria-hidden="true"></div><div class="sombra-j" id="sombraM" aria-hidden="true"></div><div class="mono-caja arquero" id="arquero"></div><div class="mira" id="mira" aria-hidden="true"></div><div class="sombra-j" id="sombraP" aria-hidden="true"></div><div class="pelota" id="pelota" aria-hidden="true"></div><button class="patear" id="patear" aria-label="Patear. Con las flechas elegís adónde y con Enter pateás"></button><p class="ayuda" id="ayuda">Deslizá la pelota hacia el arco</p><p class="grito graf" id="grito" role="status"></p><div class="final" id="final" hidden><p class="t cuantos" id="cuantos"></p><p id="frase"></p><div><button class="btn b sola" id="otra">Jugar de nuevo</button><a class="solo" href="catalogo.html">Ver zapatillas</a></div></div>`;
const TIROS = 5, N = '#0b0b0d', PIEL = '#7d6437', SOMBRA = '#4a3112', L = `stroke="${N}" stroke-width="20"`;
const tope = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mez = (a, b, t) => a + (b - a) * t, suave = t => t * t * (3 - 2 * t);

/* el mono de arquero: el cuerpo del carrito, con dos brazos que giran desde el hombro y el codo. Dibujados apuntando para arriba */
const guante = `<path d="M-128 -380H128L140 -270H-140Z" fill="#0b0b0d" ${L}/><path d="M-150 -640Q-176 -500 -132 -372H132Q176 -500 150 -640Z" fill="#fff" ${L}/>${[-152, -76, 0, 76].map((x, i) => `<rect x="${x}" y="${[-800, -850, -846, -790][i]}" width="78" height="${[230, 280, 276, 220][i]}" rx="38" fill="#fff" ${L}/>`).join('')}<path d="M-138 -620H138L128 -520H-128Z" fill="#fff"/><path d="M126 -470Q230 -520 256 -620Q214 -668 172 -606L126 -560Z" fill="#fff" ${L}/><path d="M-84 -590H84V-450H-84Z" fill="#05a4e8"/>`;
const brazo = (lado, x) => `<g transform="translate(${x} 1660) scale(${lado} 1)" stroke-linejoin="round" stroke-linecap="round"><g class="j-brazo"><g transform="translate(0 -500)"><g class="j-codo"><path d="M-96 40L-104 -300H104L96 40Q0 110 -96 40Z" fill="${PIEL}" ${L}/><path d="M30 60L40 -290H98L90 40Z" fill="${SOMBRA}"/>${guante}</g></g><path d="M-150 60Q-170 -260 -134 -520Q0 -580 134 -520Q176 -260 160 60Q0 150 -150 60Z" fill="var(--remera)" ${L}/><path d="M64 90Q100 -200 74 -536L128 -512Q168 -260 152 56Z" fill="var(--remera2)"/></g></g>`;
const cuerpo = CHOFER.cuerpo.replace('<g class="m-cuerpo">', `<g class="m-cuerpo">${ROPA.short}<g class="m-pie">${ROPA.izq}</g><g class="m-pie">${ROPA.der}</g>`);
const A = $('#arquero'), mono = ponerMono(A, { cuerpo, marco: '-450 30 1740 3710', detras: brazo(-1, 250) + brazo(1, 800), titulo: 'El mono de Moykey con guantes de arquero' });
const brazos = [...A.querySelectorAll('.j-brazo')], codos = [...A.querySelectorAll('.j-codo')];

const PELOTA = `<svg viewBox="-52 -52 104 104"><circle r="48" fill="#fff" stroke="${N}" stroke-width="5"/><g fill="${N}"><path d="M0 -17L16 -5L10 14H-10L-16 -5Z"/>${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M-13 -46Q0 -49 13 -46L9 -34L0 -29L-9 -34Z"/>`).join('')}</g><g stroke="${N}" stroke-width="4">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 -17V-30M9 -34L22 -25"/>`).join('')}</g></svg>`;
const B = $('#pelota'), SP = $('#sombraP'), SM = $('#sombraM'), boton = $('#patear'), mira = $('#mira'), grito = $('#grito'), marcas = $('#marcas'), final = $('#final');
B.innerHTML = PELOTA; const giro = B.firstChild;
const golpe = chapa($('#tablasJ'), document.createElement('div'), 26);

/* medidas: todo sale del tamaño de la pantalla */
let g = null; const k = { x: 0, s: 0, a: 0, j: 0, e: 0 }, p = { x: 0, y: 0, h: 0, z: 0, r: 0 }; // k: el arquero. p: la pelota; z va de 0, en el punto, a 1, en la pared
function medir() {
  const W = C.clientWidth, H = C.clientHeight, ancho = W >= 900 || W > H && W >= 640, base = Math.round(H * (ancho ? .75 : H < 680 ? .68 : .64)), alto = ancho ? Math.min(base * .6, W * .24) : Math.min(base * .5, W * .6), largo = ancho ? Math.min(alto * 2.4, W * .56) : W - 44, cx = ancho ? W * .56 : W / 2, r = Math.max(24, Math.min(W * .085, H * .055));
  g = { W, H, base, alto, largo, cx, r, iz: cx - largo / 2, de: cx + largo / 2, pie: base + H * .012, punto: H * (ancho ? .885 : .845), mono: alto * .92 };
  C.style.setProperty('--base', base + 'px');
  const w = g.mono * 1740 / 3710; A.style.width = w + 'px'; A.style.height = g.mono + 'px'; B.style.width = B.style.height = r * 2 + 'px';
  for (const [e, a] of [[SP, r * 2], [SM, w * .95]]) { e.style.width = a + 'px'; e.style.height = a * .22 + 'px'; }
  const q = $('#punto'); q.style.cssText = `width:${r * 2.6}px;height:${r * .7}px;transform:translate(${cx - r * 1.3}px,${g.punto + r * .62}px)`;
  const z = r * 3.6; boton.style.cssText = `width:${z}px;height:${z}px;transform:translate(${cx - z / 2}px,${g.punto - z / 2}px)`;
  // el arco, a mano alzada y con chorreaduras
  const { iz, de } = g, t = base - alto, d = Math.max(6, alto * .034), tr = (c, a) => `<path d="${c}" stroke-width="${a}"/>`;
  const F = H - base, ar = (u, z) => [cx + (u * (largo * .5 + W * .02)) * mez(1.36, 1, z), mez(F * .9, F * .1, z)].map(Math.round), [a1, a2, a3, a4] = [ar(-1, 1), ar(-1, .42), ar(1, .42), ar(1, 1)]; // el área, con tiza
  $('#piso').setAttribute('viewBox', `0 0 ${W} ${F}`); $('#piso').innerHTML = `<path d="M0 6H${W}" stroke="#0b0b0c" stroke-width="22" opacity=".35"/><g stroke="#0b0b0c" stroke-width="2" opacity=".28">${[-3, -2, -1, 0, 1, 2, 3].map(i => `<path d="M${cx + i * W * .2} 0L${cx + i * W * .36} ${F}"/>`).join('')}${[.2, .48].map(q => `<path d="M0 ${F * q}H${W}"/>`).join('')}</g><path d="M${a1}L${a2}Q${cx} ${a2[1] + 4} ${a3}L${a4}" stroke="#e9ebed" stroke-width="${d * .8}" opacity=".5"/>`;
  $('#arco').setAttribute('viewBox', `0 0 ${W} ${base}`);
  $('#arco').innerHTML = `<g opacity=".22">${tr(`M${iz} ${base}L${iz + 3} ${t}L${de - 2} ${t + 3}L${de} ${base}`, d * 2.3)}</g>${tr(`M${iz} ${base}Q${iz - 3} ${base - alto * .5} ${iz + 3} ${t - 4}`, d)}${tr(`M${iz - 6} ${t + 2}Q${cx} ${t - 7} ${de + 7} ${t + 3}`, d)}${tr(`M${de - 2} ${t - 5}Q${de + 4} ${base - alto * .5} ${de} ${base}`, d)}${[[.08, .2], [.31, .12], [.64, .24], [.93, .15]].map(([a, b]) => tr(`M${iz + largo * a} ${t}v${alto * b}`, d * .38)).join('')}`;
}
/* pintar: solo transformaciones */
const cerca = z => mez(1, .56, z), suelo = z => mez(g.punto + g.r * .8, g.pie, z);
function pintar() {
  const s = cerca(p.z), y = suelo(p.z) - g.r * .8 * s - p.h; p.y = y;
  B.style.transform = `translate(${p.x - g.r}px,${y - g.r}px) scale(${s})`; giro.style.transform = `rotate(${p.r}deg)`;
  SP.style.transform = `translate(${p.x - g.r}px,${suelo(p.z) - g.r * .1}px) scale(${s * (1 - tope(p.h / g.H) * .6)})`;
  const w = A.offsetWidth || g.mono * .47; A.style.transform = `translate(${k.x + k.s - w / 2}px,${g.pie - g.mono - k.j}px) rotate(${k.a}rad)`; SM.style.transform = `translate(${k.x + k.s + Math.sin(k.a) * g.mono * .35 - w * .475}px,${g.pie - w * .1}px) scaleX(${1 + Math.abs(k.a) * .7})`;
  if (k.pe !== k.e) { k.pe = k.e; const l = Math.sign(k.a) || 1; brazos.forEach((b, i) => { b.style.transform = `rotate(${mez(108, (i ? 1 : -1) === l ? 30 : -4, k.e)}deg) scale(${1 + .22 * k.e})`; }); codos.forEach(c => { c.style.transform = `rotate(${mez(-92, 0, k.e)}deg)`; }); }
}
mono.fijo = () => { const r = C.getBoundingClientRect(); return [r.left + p.x, r.top + p.y]; }; // mira la pelota

/* partida */
let modo = 'espera', tiro = 0, goles = 0, corre = 0, ta = 0, reloj = 0, T = null, visible = true;
const lista = $('#tiros'), record = () => { try { return +localStorage.getItem('penales') || 0; } catch { return 0; } };
const CRUZ = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M9 9l10 10M19 9L9 19" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/></svg>';
function empezar() { tiro = goles = 0; lista.innerHTML = Array.from({ length: TIROS }, () => '<li aria-label="Sin patear"></li>').join(''); marcas.innerHTML = ''; final.hidden = true; $('#ayuda').classList.remove('fuera'); listo(); }
function listo() { modo = 'espera'; T = null; B.classList.remove('atras'); Object.assign(p, { x: g.cx, h: 0, z: 0 }); lista.children[tiro]?.classList.add('va'); boton.disabled = false; if (!CALMA) B.animate([{ translate: '0 -26px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' }); andar(); mono.despertar(); }
function andar() { if (!corre && visible) { ta = performance.now(); corre = requestAnimationFrame(paso); } }

// x, h: adónde va, en la pared. fuerza: 0 a 1. comba: cuánto dobla
function patear(x, h, fuerza, comba = 0) {
  if (modo !== 'espera') return; boton.disabled = true; $('#ayuda').classList.add('fuera'); mira.classList.remove('on');
  const dur = mez(720, 430, fuerza), dx = x - k.x, largo = g.mono * 1.16, nivel = tiro / (TIROS - 1), seEquivoca = Math.random() < mez(.3, .12, nivel);
  // el mono llega hasta donde le da el tiempo: a los rincones bien pateados no llega
  const alcance = g.largo * mez(.23, .36, nivel) * mez(.8, 1.25, (dur - 430) / 290), f = seEquivoca ? -.55 : Math.min(1, alcance / Math.max(1, Math.abs(dx))), ir = dx * f;
  // cuanto más abajo va la pelota, más acostado se tira
  const lado = Math.sign(dx) || 1, a0 = Math.min(Math.acos(tope(h / largo, .2, 1)), Math.asin(tope(Math.abs(dx) / largo / .72, 0, .98))), a = lado * a0 * f, s = (dx - lado * Math.sin(a0) * largo * .9) * f, j = tope(h - largo * Math.cos(a), 0, g.mono * .22) * (seEquivoca ? .4 : 1);
  // ¿la tapa? distancia de la pelota al cuerpo estirado, de los pies a los guantes
  const px = k.x + s, ux = Math.sin(a), uy = Math.cos(a), q = tope((x - px) * ux + (h - j) * uy, 0, largo), lejos = Math.hypot(x - px - ux * q, h - j - uy * q), adentro = x > g.iz && x < g.de && h < g.alto;
  T = { t: 0, dur, x0: p.x, x, h, comba, k0: k.x, s, a, j, res: !adentro ? 'afuera' : lejos < g.mono * .16 + g.r * .3 ? 'ataja' : 'gol', gira: (dx < 0 ? -1 : 1) * mez(500, 1000, fuerza) };
  modo = 'vuela'; sonar('suma', mez(.6, 1, fuerza), 1.25); andar();
}
const GRITOS = { gol: ['¡Gol!', '¡Golazo!', '¡Adentro!'], ataja: ['¡La sacó!', '¡Atajó!', '¡Ni ahí!'], afuera: ['¡Afuera!'] };
function llego() {
  const r = T.res, li = lista.children[tiro]; modo = 'cae'; T.t = 0; tiro++;
  li.className = r === 'gol' ? 'gol' : 'no'; li.innerHTML = r === 'gol' ? PELOTA : CRUZ; li.setAttribute('aria-label', r === 'gol' ? 'Gol' : r === 'ataja' ? 'Atajado' : 'Afuera');
  if (r === 'ataja') { sonar('suma', .9, .8); mono.risa(); T.lado = Math.sign(p.x - k.x - k.s) || 1; }
  else { // pega en la chapa, que tiembla y queda marcada
    const f = 1 - T.h / g.base; golpe(tope(f, .02, .98), 2); reja(tope(f), r === 'gol' ? 1 : .7); B.classList.add('atras'); const m = document.createElement('i'), a = g.r * 1.5; m.style.cssText = `width:${a}px;height:${a}px;left:${p.x - a / 2}px;top:${p.y - a / 2}px`; marcas.append(m);
    if (r === 'gol') { goles++; mono.sorpresa(); if (!CALMA) C.animate([0, -7, 5, -3, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 260, easing: 'ease-out' }); } else mono.risa();
  }
  const G = GRITOS[r]; grito.textContent = r === 'gol' && T.h > g.alto * .62 ? '¡Golazo!' : G[Math.floor(Math.random() * G.length)]; grito.style.setProperty('--p', { gol: '#3ddc5b', ataja: '#f3b622', afuera: '#fff' }[r]);
  grito.animate(CALMA ? [{ opacity: 1 }, { opacity: 1 }] : [{ opacity: 0, transform: 'scale(.8) rotate(-8deg)' }, { opacity: 1, transform: 'scale(1.05) rotate(-5deg)', offset: .14 }, { opacity: 1, transform: 'scale(1) rotate(-4deg)', offset: .8 }, { opacity: 0, transform: 'scale(1) rotate(-4deg)' }], { duration: 1150, easing: 'cubic-bezier(.23,1,.32,1)' });
}
const FRASES = ['El mono te sacó todas. ¿Revancha?', 'Entró una. El mono se está riendo.', 'Dos adentro. Buscá los rincones.', 'Bien pateado, el mono sudó.', 'Casi perfecto. Te faltó una.', 'Las cinco adentro. Le abollaste la persiana.'];
function terminar() {
  modo = 'fin'; const antes = record(), mejor = goles > antes; if (mejor) try { localStorage.setItem('penales', goles); } catch {}
  $('#cuantos').textContent = `Metiste ${goles} de ${TIROS}`; $('#frase').textContent = FRASES[goles] + (mejor && antes ? ' Es tu mejor marca.' : antes > goles ? ` Tu mejor marca es ${antes}.` : ''); final.hidden = false; $('#otra').focus({ preventScroll: true }); if (goles >= 4) sonar('bocina', .4);
}
function paso(t) {
  const dt = Math.min(40, t - ta); ta = t; corre = 0;
  if (modo === 'espera') { reloj += dt; k.x = g.cx + Math.sin(reloj / 900) * g.largo * .13; k.j = CALMA ? 0 : Math.abs(Math.sin(reloj / 210)) * g.mono * .018; k.s = k.a = k.e = 0; }
  else if (modo === 'vuela') {
    T.t += dt; const u = tope(T.t / T.dur), z = 1 - (1 - u) ** 1.45, v = suave(tope((u - .2) / .72));
    p.z = z; p.x = mez(T.x0, T.x, z) + T.comba * 4 * u * (1 - u); p.h = T.h * z ** .85 + g.H * .05 * 4 * u * (1 - u); p.r += T.gira * dt / 1000;
    k.x = T.k0; k.s = T.s * v; k.a = T.a * v; k.j = T.j * Math.sin(v * Math.PI / 2); k.e = tope((u - .12) / .4); mono.despertar();
    if (u === 1) { T.h1 = p.h; T.x1 = p.x; llego(); }
  } else if (modo === 'cae') {
    T.t += dt; const u = T.t / 1000, saca = T.res === 'ataja', c = tope(u / .95);
    // cae con dos piques y vuelve rodando
    let h = T.h1, vy = saca ? g.H * .35 : g.H * .1, q = u; const G = g.H * 4.2; for (let i = 0; i < 4; i++) { const dura = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; if (q < dura) { h = h + vy * q - G * q * q / 2; break; } q -= dura; vy = Math.sqrt(vy * vy + 2 * G * h) * .46; h = 0; }
    p.h = Math.max(0, h); p.z = 1 - (saca ? .75 : .34) * suave(c); p.x = T.x1 + (saca ? T.lado * g.largo * .42 : -Math.sign(T.x1 - g.cx) * g.r * 1.5) * suave(c); p.r += T.gira * (saca ? -.6 : -.25) * (1 - c) * dt / 1000;
    if (p.z < .8 && T.res !== 'ataja') B.classList.remove('atras');
    const b = 1 - suave(tope(u / .13)), l = 1 - suave(tope((u - .75) / .42)); k.j = T.j * b; k.a = T.a * l; k.s = T.s * mez(.6, 1, l); k.e = l;
    if (u > 1.25) { k.x = T.k0; const d = tope((T.k0 + T.s * .6 - g.cx) / (g.largo * .13), -1, 1); reloj = Math.asin(d) * 900; if (tiro >= TIROS) terminar(); else listo(); }
  }
  pintar(); if (modo !== 'fin' && visible) andar();
}

/* patear: deslizando la pelota, tocando un lugar del arco o con el teclado. Solo la zona de la pelota frena el deslizado de la página */
let dedo = null;
boton.addEventListener('pointerdown', e => { if (modo !== 'espera') return; boton.setPointerCapture(e.pointerId); dedo = { id: e.pointerId, P: [[e.clientX, e.clientY, e.timeStamp]] }; });
boton.addEventListener('pointermove', e => { if (dedo?.id === e.pointerId) dedo.P.push([e.clientX, e.clientY, e.timeStamp]); });
boton.addEventListener('pointercancel', () => { dedo = null; });
boton.addEventListener('pointerup', e => {
  const d = dedo; dedo = null; if (!d) return; const [x0, y0] = d.P[0], X = e.clientX, Y = e.clientY, sube = y0 - Y; if (sube < 24) return;
  // la velocidad sale de los últimos 120 ms; la dirección, de todo el trazo
  const c = d.P.findLast(q => e.timeStamp - q[2] > 120) || d.P[0], vel = Math.hypot(X - c[0], Y - c[1]) / Math.max(16, e.timeStamp - c[2]) / g.H * 1000, fuerza = tope((vel - .4) / 2.6);
  const r = C.getBoundingClientRect(), enArco = Y - r.top < g.base - 6, h = enArco ? g.base - (Y - r.top) : g.alto * mez(.12, 1.06, fuerza), sy = g.punto - (g.base - h), x = enArco ? X - r.left : g.cx + (X - x0) / sube * sy;
  const m = d.P[d.P.length >> 1], comba = tope(((m[0] - x0) - (X - x0) * tope((y0 - m[1]) / sube)) * 1.6, -g.largo * .22, g.largo * .22);
  patear(tope(x, g.r, g.W - g.r), tope(h, g.r * .5, g.base - g.H * .12), fuerza, comba);
});
C.addEventListener('click', e => { if (modo !== 'espera' || e.target.closest('button,a,.final')) return; const r = C.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < g.base && x > g.iz - g.r * 2 && x < g.de + g.r * 2 && y > g.base - g.alto - g.r * 2) patear(x, Math.max(g.r * .5, g.base - y), .5); });
const M = { x: 0, h: .4 }, apuntar = () => { mira.style.transform = `translate(${g.cx + M.x * g.largo / 2}px,${g.base - M.h * g.alto}px)`; mira.classList.add('on'); };
boton.addEventListener('keydown', e => { const d = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .12], ArrowDown: [0, -.12] }[e.key]; if (d) { e.preventDefault(); M.x = tope(M.x + d[0], -1.05, 1.05); M.h = tope(M.h + d[1], .06, 1.06); apuntar(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) patear(g.cx + M.x * g.largo / 2, M.h * g.alto, .6); } });
$('#otra').onclick = () => { empezar(); };

medir(); k.x = p.x = g.cx; empezar(); pintar();
addEventListener('resize', () => { if (C.clientWidth === g.W && C.clientHeight === g.H) return; if (modo === 'vuela' || modo === 'cae') { modo = 'espera'; } const w = g.W, h = g.H; medir(); if (w !== g.W || h !== g.H) marcas.innerHTML = ''; if (modo === 'espera') { if (tiro >= TIROS) terminar(); else listo(); } else { p.x = g.cx; pintar(); } });
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && modo !== 'fin') andar(); }).observe(C);
if (matchMedia('(pointer:fine)').matches) $('#ayuda').textContent = 'Arrastrá la pelota o hacé clic en el arco';
botonVolver($('#volverJ'));
