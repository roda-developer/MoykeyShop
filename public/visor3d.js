// Visor: reemplaza la foto de la gorra por el modelo 3D en el mismo lugar y tamaño, y deja girarlo con el dedo o el mouse.
import { Texture, SRGBColorSpace, RepeatWrapping } from './vendor/three.module.js';
import { crearEstudio, crearGorra, FOTO } from './gorra3d.js';
const PI = Math.PI, lienzo = document.getElementById('visor'), CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches;
let E, turno = 0, listo = '', cargando = null, piso = 0, marco = null, vivo = false, saliendo = null, cuadro = 0, antes = 0;
const g = { y: 0, x: 0, s: 0, vy: 0, vx: 0, vs: 0, my: null, mx: null, ms: 0 }; // giro, inclinación, subida; m* = destino del resorte
const chico = innerWidth <= 760;
async function textura(id, k, max) {
  const b = await (await fetch(`img/3d/${id}-${k}.webp`)).blob(), w = k[0] === 'c' ? 4096 : 2048, h = k[0] === 'c' ? 1280 : 1024, f = chico ? 2 : 1.5;
  const t = new Texture(await createImageBitmap(b, { imageOrientation: 'flipY', premultiplyAlpha: 'none', resizeWidth: Math.round(w / f), resizeHeight: Math.round(h / f) }));
  t.flipY = false; t.wrapS = RepeatWrapping; t.anisotropy = max; if (!k.endsWith('r')) t.colorSpace = SRGBColorSpace; t.needsUpdate = true; return t;
}
const respiro = () => new Promise(r => setTimeout(r, 30));
export function calentar() { E ||= crearEstudio(lienzo, 1024); } // se llama con la pared quieta
export function preparar(p) {
  if (listo === p.id) return Promise.resolve(true);
  if (cargando?.id === p.id) return cargando.fin;
  const mio = ++turno;
  const fin = (async () => {
    calentar();
    const ks = ['c', 'cr', 'v', 'vr', ...(p.d.abajo ? ['a'] : [])], ts = await Promise.all(ks.map(k => textura(p.id, k, E.max)));
    if (mio !== turno) { ts.forEach(t => t.dispose()); return false; }
    for (const t of ts) { E.R.initTexture(t); await respiro(); } // de a una, para no trabar la cámara
    if (mio !== turno) { ts.forEach(t => t.dispose()); return false; }
    await new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 400 })); if (mio !== turno) { ts.forEach(t => t.dispose()); return false; }
    listo = ''; E.poner(crearGorra(p.d, E.max, Object.fromEntries(ks.map((k, i) => [k, ts[i]])), .5));
    E.C.clearViewOffset(); E.medir(400, 400, 100); piso = E.piso(); await E.R.compileAsync(E.S, E.C);
    if (mio !== turno) return false;
    listo = p.id; return true;
  })();
  cargando = { id: p.id, fin }; fin.finally(() => { if (cargando?.fin === fin) cargando = null; }); return fin;
}
// r = rectángulo de la foto en pantalla
export function encuadrar(r) {
  const k = r.width / FOTO.w, u = FOTO.escala * k, w = innerWidth, h = innerHeight, px = r.left + r.width / 2, py = r.top + (FOTO.base - piso * FOTO.escala) * k;
  marco = { u, px, py }; E.medir(w, h, u, Math.min(devicePixelRatio, 2) * nitidez);
  // cámara centrada en la gorra: se agranda el cuadro y se recorta la parte que cae en pantalla
  E.C.aspect = w / h; E.C.fov = 2 * Math.atan(h / (u * FOTO.dist)) * 180 / PI; E.C.setViewOffset(w * 2, h * 2, w - px, h - py, w, h); E.C.updateProjectionMatrix();
}
const aplicar = () => { E.giro.rotation.set(g.x, g.y, 0); E.giro.position.y = .3 + g.s; };
export function entrar(r) {
  cancelAnimationFrame(cuadro); Object.assign(g, { y: 0, x: 0, s: 0, vy: 0, vx: 0, vs: 0, my: -.62, mx: .1, ms: .1 }); saliendo = null;
  encuadrar(r); aplicar(); E.dibujar(); lienzo.classList.add('on'); vivo = true; antes = performance.now();
  if (CALMA) Object.assign(g, { y: g.my, x: g.mx, s: g.ms }); cuadro = requestAnimationFrame(paso);
}
export function salir() { // vuelve de frente y recién ahí se cambia por la foto
  if (!vivo) return Promise.resolve();
  if (saliendo) return saliendo.p;
  let ok; const p = new Promise(r => ok = r); saliendo = { p, ok }; dedo = null; g.my = Math.round(g.y / (2 * PI)) * 2 * PI; g.mx = 0; g.ms = 0; return p;
}
export function cortar() { if (!vivo) return; vivo = false; cancelAnimationFrame(cuadro); lienzo.classList.remove('on'); saliendo?.ok(); saliendo = null; dedo = null; }
export const girarA = a => { if (!saliendo) { g.my = a + Math.round((g.y - a) / (2 * PI)) * 2 * PI; g.mx = .08; } };
export const sumar = a => { if (!saliendo) g.my = (g.my ?? g.y) + a; };
export const activo = () => vivo;
function resorte(k, d, w, dt) { const a = -w * w * (g[k] - d) - 2 * w * g['v' + k]; g['v' + k] += a * dt; g[k] += g['v' + k] * dt; }
function paso(t) {
  if (!vivo) return;
  const crudo = t - antes; let dt = Math.min(.05, crudo / 1000); antes = t;
  for (; dt > 0; dt -= .008) { const h = Math.min(dt, .008);
    if (!dedo) {
      if (g.my !== null) resorte('y', g.my, saliendo ? 9 : 6.5, h); else { g.y += g.vy * h; g.vy *= Math.exp(-2.1 * h); }
      if (g.mx !== null) resorte('x', g.mx, saliendo ? 9 : 7, h); else { g.x += g.vx * h; g.vx *= Math.exp(-5 * h); if (g.x > TOPE || g.x < -TOPE) g.mx = Math.sign(g.x) * TOPE; }
    }
    resorte('s', g.ms, 9, h);
  }
  aplicar(); E.dibujar();
  lento = lento * .9 + (crudo > 26 ? .1 : 0); if (lento > .5 && nitidez > .55) { nitidez *= .8; lento = 0; E.R.setPixelRatio(Math.min(devicePixelRatio, 2) * nitidez); }
  if (saliendo && Math.abs(g.y - g.my) + Math.abs(g.x) + Math.abs(g.s) < .008 && Math.abs(g.vy) < .05) return cortar();
  cuadro = requestAnimationFrame(paso);
}
/* arrastre: la superficie sigue al dedo; al soltar conserva la velocidad */
let nitidez = Math.min(1, 1.25 / Math.min(devicePixelRatio, 2)), lento = 0; // si la placa no llega, baja la resolución mientras gira
const TOPE = .75; let dedo = null;
const enGorra = e => marco && Math.hypot((e.clientX - marco.px) / 1.5, e.clientY - marco.py) < marco.u * 1.15;
lienzo.addEventListener('pointerdown', e => {
  if (dedo || saliendo || e.button) return; lienzo.setPointerCapture(e.pointerId);
  dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp, en: enGorra(e), movio: false }; g.vy = g.vx = 0;
});
lienzo.addEventListener('pointermove', e => {
  if (e.pointerId !== dedo?.id) return;
  if (!dedo.movio && Math.hypot(e.clientX - dedo.x0, e.clientY - dedo.y0) < 5) return;
  if (!dedo.movio) { dedo.movio = true; g.my = g.mx = null; lienzo.classList.add('agarrada'); }
  const dx = (e.clientX - dedo.x) / marco.u, dy = (e.clientY - dedo.y) / marco.u, dt = Math.max(1, e.timeStamp - dedo.t) / 1000;
  const f = Math.abs(g.x) > TOPE && Math.sign(dy) === Math.sign(g.x) ? .25 : 1;
  g.y += dx; g.x += dy * f; g.vy = .6 * dx / dt + .4 * g.vy; g.vx = .6 * dy * f / dt + .4 * g.vx; Object.assign(dedo, { x: e.clientX, y: e.clientY, t: e.timeStamp });
});
const suelta = e => {
  if (e.pointerId !== dedo?.id) return; const d = dedo; dedo = null; lienzo.classList.remove('agarrada');
  if (d.movio) { if (e.timeStamp - d.t > 90) g.vy = g.vx = 0; g.vy = Math.max(-14, Math.min(14, g.vy)); if (CALMA) g.vy = g.vx = 0; }
  else if (e.type === 'pointerup') lienzo.dispatchEvent(new CustomEvent('toque', { detail: { en: d.en } }));
};
lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
export const media = () => { if (!saliendo) { const b = g.my ?? g.y; g.my = Math.round(b / PI) * PI + PI; g.mx = .08; } };
export const estado = () => ({ ...g, vivo, listo });
// si el equipo se queda sin memoria de video, se vuelve a la foto
lienzo.addEventListener('webglcontextlost', () => { listo = ''; lienzo.dispatchEvent(new CustomEvent('perdido')); });
