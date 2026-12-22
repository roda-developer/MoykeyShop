import { ZAPAS, GORRAS, CALMA, $, $$, pesos, foto, agregar, avance, alScroll, celu, nombre } from './tienda.js';
import { ponerMono } from './comun/mono.js';
import { reja, roce, aerosol } from './sonido.js';
// las que se ven en la pared de la portada; el resto está en el catálogo
const FAVORITAS = ['oliva', 'marron', 'airforce', 'naranja', 'jordan4', 'jordan1'];
$('#pared').innerHTML = FAVORITAS.map(id => ZAPAS.find(p => p.id === id)).filter(Boolean).map((p, i) => `<li class="par-li" style="display:contents"><a class="par" href="#${p.id}" data-ver="${p.id}" aria-label="${nombre(p)}, ${p.color}, ${pesos(p.precio)}"><span class="z"><b><img src="${foto(p.id)}" data-id="${p.id}" alt="" ${i < 2 ? 'loading="lazy"' : ''}><img class="so" src="${foto(p.id).replace('/p/', '/s/')}" alt="" ${i < 2 ? 'loading="lazy"' : ''}></b></span><span class="est"></span><span class="i"><span>${p.nombre}</span><b>${pesos(p.precio)}</b></span></a></li>`).join('');
const mural = ponerMono($('#monoMural'), { busto: true, titulo: 'El mono de Moykey pintado en la persiana' });
const cierre = ponerMono($('#monoCierre'), { busto: true });
/* las tablas suenan a chapa: por donde pasás, vibran */
function chapa(caja, zona) {
  const n = celu() ? 34 : 38, t = []; for (let i = 0; i < n; i++) { const e = document.createElement('i'); caja.append(e); t.push({ e, y: 0, v: 0 }); }
  let corre = 0, ult = null; const paso = () => { let q = 0; for (let i = 0; i < n; i++) { const a = t[i], l = t[i - 1]?.y || 0, r = t[i + 1]?.y || 0; a.v = (a.v - a.y * .16 + (l + r - 2 * a.y) * .2) * .86; } for (const a of t) { a.y += a.v; q = Math.max(q, Math.abs(a.y), Math.abs(a.v)); a.e.style.transform = `translateY(${a.y * 5}px) scaleY(${1 + a.y * .22})`; } corre = q > .01 ? requestAnimationFrame(paso) : 0; };
  const golpe = (f, k) => { if (CALMA) return; const i = Math.round(f * (n - 1)); for (let d = -2; d <= 2; d++) if (t[i + d]) t[i + d].v += k * (1 - Math.abs(d) / 3); corre ||= requestAnimationFrame(paso); };
  zona.addEventListener('pointermove', e => { const r = zona.getBoundingClientRect(), f = (e.clientY - r.top) / r.height; if (ult !== null && Math.abs(f - ult) > .008) { golpe(f, Math.max(-.7, Math.min(.7, (f - ult) * 14))); roce(Math.min(.3, .07 + Math.abs(f - ult) * 2)); } ult = f; }, { passive: true });
  return golpe;
}
const P = $('#persiana'), P2 = $('#persiana2'), golpe = chapa($('#tablas'), P), golpe2 = chapa($('#tablas2'), P2);
/* entra cerrada, sube hasta la mitad y frena; el scroll termina de abrirla */
const E = $('#inicio'), Z = $('#cierre'), H = $('#historia'), Q = $('#pantalla'), l1 = $('.l1'), l2 = $('.l2'), cam = $('#camioneta');
let intro = CALMA || scrollY > 40 || sessionStorage.getItem('abierta') ? 1 : 0, antes = 0;
function dibujar() {
  const p = avance(E), a = Math.min(1, p / .72), y = 35 * intro + 67 * a;
  P.style.transform = `translateY(${-y}svh)`; P.style.visibility = y > 101 ? 'hidden' : ''; 
  if (Math.abs(p - antes) > .012) { golpe(.9, .5 * Math.sign(p - antes)); if (a < 1) roce(.24); antes = p; }
  const zr = Z.getBoundingClientRect(), c = Math.max(0, Math.min(1, (innerHeight * .45 - zr.top) / (zr.height - innerHeight * .55))), d = CALMA ? 1 : Math.min(1, c / .7), cae = d < .82 ? d / .82 : 1 - Math.sin((d - .82) / .18 * Math.PI) * .012; P2.style.transform = `translateY(${-(1 - cae) * 102}svh)`; if (c > .6 && !Z.golpeo) { Z.golpeo = 1; golpe2(.97, -1.4); reja(1, 1); } if (c < .4) Z.golpeo = 0;
  if (!CALMA) { const h = avance(H), W = innerWidth; l1.style.transform = `translateX(${W * .5 - h * (l1.offsetWidth + W * .1)}px)`; l2.style.transform = `translateX(${-l2.offsetWidth * .75 + h * (l2.offsetWidth * .75 + W * .12)}px)`; Q.style.transform = `perspective(1400px) rotateY(${(.5 - h) * 34}deg) rotate(${(h - .5) * 7}deg) scale(${.86 + .14 * Math.sin(h * Math.PI)})`; }
}
alScroll(dibujar);
if (!intro) { // única animación que corre sola, una vez por visita
  const t0 = performance.now() + 550, D = 1150; const q = t => { const x = Math.max(0, Math.min(1, (t - t0) / D)); intro = x < .22 ? .05 * Math.sin(x / .22 * Math.PI / 2) : .05 + .95 * (1 - (1 - (x - .22) / .78) ** 4); if (x > .2 && !q.g) { q.g = 1; golpe(.95, 1.5); mural.sorpresa(); } dibujar(); if (x < 1) requestAnimationFrame(q); else { golpe(.9, -.9); try { sessionStorage.setItem('abierta', 1); } catch {} } }; requestAnimationFrame(q);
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
probar(GORRAS[3]);
// la gorra puesta queda siempre a la vista en la percha
const centrar = suave => { const b = $('[aria-pressed=true]', lista)?.parentElement; if (b && ENTERAS.matches) irA(b.offsetLeft - lista.firstChild.offsetLeft - (lista.clientWidth - b.offsetWidth) / 2, suave); else if (b) lista.scrollTo({ left: b.offsetLeft - (lista.clientWidth - b.offsetWidth) / 2, behavior: suave && !CALMA ? 'smooth' : 'instant' }); };
/* en compu entran siempre gorras enteras: la fila avanza de a gorras y nunca frena con una por la mitad */
const ENTERAS = matchMedia('(min-width:761px) and (min-height:501px)'), largo = () => { const [a, b] = lista.children; return b.getBoundingClientRect().left - a.getBoundingClientRect().left; }, tope = () => lista.scrollWidth - lista.clientWidth;
const irA = (x, suave = true) => { const w = largo(), y = Math.max(0, Math.min(tope(), Math.round(x / w) * w)); if (Math.abs(y - lista.scrollLeft) > 1.5) lista.scrollTo({ left: y, behavior: suave && !CALMA ? 'smooth' : 'instant' }); };
const puntas = () => { $('#pa').disabled = lista.scrollLeft < 4; $('#ps').disabled = lista.scrollLeft > tope() - 4; };
const pagina = d => irA(lista.scrollLeft + d * (Math.round(lista.clientWidth / largo()) - 1) * largo()); $('#pa').onclick = () => pagina(-1); $('#ps').onclick = () => pagina(1);
lista.addEventListener('scroll', puntas, { passive: true }); lista.addEventListener('scrollend', () => { if (ENTERAS.matches && !m) irA(lista.scrollLeft); }); addEventListener('resize', () => { if (ENTERAS.matches) irA(lista.scrollLeft, false); puntas(); });
centrar(); puntas(); lista.addEventListener('click', () => { if (!lista.dataset.no) requestAnimationFrame(() => centrar(true)); });
const S = $('#gorras');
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
const calle = cam.parentElement, ruedas = $$('.rueda', cam); let vx = null, vq = 0;
function manejar() {
  const r = calle.getBoundingClientRect(), p = CALMA ? .3 : Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))), w = cam.offsetWidth, meta = -w + p * (innerWidth + w * 1.1);
  vx = vx === null || CALMA ? meta : vx + (meta - vx) * .14; if (Math.abs(meta - vx) < .3) vx = meta;
  cam.style.transform = `translateX(${vx}px)`; const g = vx / (w * 25 / 330); ruedas.forEach(x => x.style.transform = `rotate(${g}rad)`);
  vq = vx !== meta ? requestAnimationFrame(manejar) : 0;
}
alScroll(() => { vq ||= requestAnimationFrame(manejar); });
/* aerosol */
const M = $('#muro'), x = M.getContext('2d'), COL = ['#ffffff', '#35a832', '#e02b34', '#f3b622', '#05a4e8']; let col = COL[0], spray = null, hay = false, dpr = 1;
$('#latas').innerHTML = COL.map((c, i) => `<button class="lata" data-c="${c}" aria-pressed="${!i}" aria-label="Aerosol ${['blanco', 'verde', 'rojo', 'amarillo', 'celeste'][i]}"><svg viewBox="0 0 46 74"><rect x="18" y="2" width="10" height="9" rx="2" fill="#fff"/><path d="M9 22Q10 11 23 11T37 22Z" fill="#b9bcc1"/><rect x="6" y="22" width="34" height="49" rx="4" fill="${c}" stroke="#0b0b0c" stroke-width="2"/><rect x="6" y="38" width="34" height="14" fill="#0b0b0c"/></svg></button>`).join('');
const punta = document.createElement('div'); punta.className = 'punta'; document.body.append(punta); const lata = () => punta.innerHTML = $(`.lata[data-c="${col}"]`).innerHTML; lata();
function medir() { const w = M.clientWidth, h = M.clientHeight, d = Math.min(2, devicePixelRatio); if (M.width === Math.round(w * d) && Math.abs(M.height - h * d) < 200) return; const v = hay ? M.cloneNode() : null; if (v) v.getContext('2d').drawImage(M, 0, 0); dpr = d; M.width = w * d; M.height = h * d; if (v) x.drawImage(v, 0, 0, M.width, M.height); } medir(); addEventListener('resize', medir);
const nube = (px, py, r) => { x.fillStyle = col; for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, d = r * Math.sqrt(Math.random()) * (Math.random() < .12 ? 1.9 : 1); x.globalAlpha = .1 + .5 * (1 - Math.min(1, d / r)); x.beginPath(); x.arc(px + Math.cos(a) * d, py + Math.sin(a) * d, (.8 + Math.random() * 1.7) * dpr, 0, 7); x.fill(); } x.globalAlpha = .5; x.beginPath(); x.arc(px, py, r * .42, 0, 7); x.fill(); x.globalAlpha = 1; };
const chorrea = (px, py) => { const c = col, h = (40 + Math.random() * 110) * dpr, w = (2 + Math.random() * 2.5) * dpr; let k = 0; const q = () => { x.fillStyle = c; x.globalAlpha = .85; x.beginPath(); x.arc(px, py + k, w * (1 - k / h * .35), 0, 7); x.fill(); x.globalAlpha = 1; k += 1.6 * dpr; if (k < h) requestAnimationFrame(q); }; q(); };
const pos = e => { const r = M.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
function agarrar() { P2.classList.add('pintando'); $('#agarrar').hidden = true; $('#borrar').hidden = $('#guardar').hidden = false; } $('#agarrar').onclick = agarrar; if (matchMedia('(pointer:fine)').matches) agarrar();
M.addEventListener('pointerdown', e => { if (!P2.classList.contains('pintando')) return; M.setPointerCapture(e.pointerId); const [a, b] = pos(e); spray = { a, b, q: 0 }; hay = true; aerosol(true); nube(a, b, 15 * dpr); });
M.addEventListener('pointermove', e => { punta.style.opacity = P2.classList.contains('pintando') && e.pointerType === 'mouse' ? 1 : 0; punta.style.transform = `translate(${e.clientX - 25}px,${e.clientY - 4}px) rotate(${spray ? -14 : -6}deg)`; if (!spray) return; for (const c of e.getCoalescedEvents?.() || [e]) { const [a, b] = pos(c), d = Math.hypot(a - spray.a, b - spray.b), n = Math.max(1, Math.ceil(d / (5 * dpr))); for (let i = 1; i <= n; i++) nube(spray.a + (a - spray.a) * i / n, spray.b + (b - spray.b) * i / n, Math.max(9, 17 - d * .03) * dpr); spray.q += d < 7 * dpr ? 1 : 0; if (spray.q > 13) { spray.q = 0; if (!CALMA) chorrea(a, b); } spray.a = a; spray.b = b; } });
M.addEventListener('pointerleave', () => punta.style.opacity = 0); addEventListener('pointerup', () => { aerosol(false); if (spray) { spray = null; cierre.risa(); } }); M.addEventListener('pointercancel', () => { spray = null; aerosol(false); });
$('#latas').onclick = e => { const b = e.target.closest('.lata'); if (!b) return; col = b.dataset.c; $$('.lata').forEach(l => l.setAttribute('aria-pressed', l === b)); lata(); agarrar(); };
$('#borrar').onclick = () => { x.clearRect(0, 0, M.width, M.height); hay = false; golpe2(.4, 1.4); reja(.4, .7); };
$('#guardar').onclick = async () => { const c = document.createElement('canvas'), o = c.getContext('2d'); c.width = M.width; c.height = M.height; o.fillStyle = '#262729'; o.fillRect(0, 0, c.width, c.height);
  const s = new XMLSerializer().serializeToString($('#monoCierre svg')).replace('<svg ', '<svg width="1480" height="2230" ').replace(/var\(--gorra\)/g, '#b51d22').replace(/var\(--visera\)/g, '#7d1216').replace(/var\(--logo\)/g, '#fff').replace(/var\(--remera\)/g, '#2f9e2b').replace(/var\(--remera2\)/g, '#1f6f1f').replace('<defs>', '<style>.l{stroke:#0b0b0d;stroke-width:5}.L{stroke:#0b0b0d;stroke-width:17}.f{fill:none;stroke:#0b0b0d;stroke-width:9.5}</style><defs>');
  const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(s); await i.decode().catch(() => {}); const r = $('#monoCierre svg').getBoundingClientRect(), k = M.getBoundingClientRect(); o.drawImage(i, (r.left - k.left) * dpr, (r.top - k.top) * dpr, r.width * dpr, r.height * dpr);
  const n = 38, h = c.height / n; for (let j = 0; j < n; j++) { const l = o.createLinearGradient(0, j * h, 0, (j + 1) * h); l.addColorStop(0, '#ffffff26'); l.addColorStop(.3, '#ffffff05'); l.addColorStop(.8, '#0005'); l.addColorStop(1, '#000b'); o.fillStyle = l; o.fillRect(0, j * h, c.width, h + 1); } o.drawImage(M, 0, 0);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mi-firma-en-moykey.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); };
