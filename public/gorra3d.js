// Gorras en 3D hechas por código. Lo usan el visor (girar) y tools/fotos-gorras.mjs (la foto de frente de la pared),
// así la foto y el modelo coinciden exactamente.
import * as T from './vendor/three.module.js';
const PI = Math.PI, mezcla = (a, b, t) => a + (b - a) * t, suave = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

/* ---------- forma ---------- */
// t = ángulo alrededor de la cabeza (0 es el frente), v = 0 en el borde y 1 en el botón
function copa(d, t, v, fuera = 0) {
  const f = v * PI / 2, fr = suave(-.1, .85, Math.cos(t));
  const e = mezcla(.74, d.tipo === 'curva' ? .71 : .54, fr), r = Math.pow(Math.max(Math.cos(f), 0), e) + fuera;
  let g = 0; for (const s of COST[d.tipo] || COST.seis) { let a = Math.abs(t - s) % (2 * PI); a = Math.min(a, 2 * PI - a) * r; if (a < .05) g += Math.exp(-((a / .017) ** 2)); }
  const k = r - .013 * Math.min(g, 1) * (v < .97 ? 1 : 0);
  return new T.Vector3(.9 * k * Math.sin(t), d.alto * Math.sin(f), 1.04 * k * Math.cos(t));
}
const COST = { fly: [-.95, .95, 2.2, -2.2], trucker: [-.86, .86, 1.95, -1.95, PI], seis: [0, 1, 2, 3, 4, 5].map(i => i * PI / 3) }, costuras = d => COST[d.tipo] || COST.seis;
function malla(nu, nv, f) {
  const p = [], uv = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu, b = j / nv, q = f(a, b); p.push(q.x, q.y, q.z); uv.push(a, b); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, e = c + 1; ix.push(a, b, c, b, e, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const FIN = 1.17; // hasta dónde llega la visera
function visera(d, a, b, dy) {
  const u = a * 2 - 1, i = copa(d, u * FIN, 0), E = copa(d, FIN, 0), al = Math.abs(u) * PI / 2, m = d.tipo === 'curva' ? .95 : .8;
  const ox = Math.sign(u) * E.x * Math.pow(Math.sin(al), m) * (1 + .13 * Math.sin(2 * al)), oz = E.z + (1.04 - E.z + d.largo) * Math.pow(Math.max(Math.cos(al), 0), m);
  const x = mezcla(i.x, ox, b), z = mezcla(i.z, oz, b), c = Math.min(1.15, (x / E.x) ** 2);
  const ext = Math.min(1, Math.hypot(ox - i.x, oz - i.z) / d.largo), k = Math.pow(ext, .8); // en las puntas la visera muere contra la copa
  return new T.Vector3(x, k * (-d.curva * c * Math.pow(b, .75) - d.caida * b) + dy * Math.min(1, ext * 5), z);
}
const ABRE = .5, ALTO = .4; // abertura de atrás
const arco = (d, k) => { const a = (k * 2 - 1) * ABRE; return copa(d, PI + a, ALTO * Math.sqrt(Math.max(0, 1 - (a / ABRE) ** 2)), .004); };

/* ---------- tela: color y relieve dibujados en canvas ---------- */
// logos Nike dibujados como contorno: swoosh y NIKE Futura
const PIPA = 'M24 7.8L6.442 15.276c-1.456.616-2.679.925-3.668.925-1.12 0-1.933-.392-2.437-1.177-.317-.504-.41-1.143-.28-1.918.13-.775.476-1.6 1.036-2.478.467-.71 1.232-1.643 2.297-2.8a6.122 6.122 0 00-.784 1.848c-.28 1.195-.028 2.072.756 2.632.373.261.886.392 1.54.392.522 0 1.11-.084 1.764-.252L24 7.8z';
const LETRAS = [[0, [0,100,0,0,25,0,40,52,40,0,62,0,62,100,38,100,22,46,22,100]], [69, [0,0,23,0,23,100,0,100]], [99, [0,0,24,0,24,38,40,0,65,0,46,48,67,100,41,100,24,58,24,100,0,100]], [171, [0,0,44,0,44,21,23,21,23,39,42,39,42,60,23,60,23,79,45,79,45,100,0,100]]];
function trazoNike(tipo) { // centrado en 0,0
  const P = new Path2D(), pipa = new Path2D(PIPA);
  if (tipo === 'swoosh') { P.addPath(pipa, new DOMMatrix().translate(-150, -151).scale(12.5)); return P; }
  const f = new Path2D(); for (const [ox, L] of LETRAS) { for (let i = 0; i < L.length; i += 2) f[i ? 'lineTo' : 'moveTo'](ox + L[i] + (100 - L[i + 1]) * .21, L[i + 1]); f.closePath(); }
  f.addPath(pipa, new DOMMatrix().translate(288, 97).rotate(9).scale(14.2, 11.5).translate(-24, -7.8));
  P.addPath(f, new DOMMatrix().translate(-120, -88)); return P;
}
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function ruido(ctx, w, h, n, amp) { // trama de sarga
  const id = ctx.getImageData(0, 0, w, h), D = id.data; let s = 7;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { s = (s * 16807) % 2147483647; const r = ((s & 255) / 255 - .5) * n + Math.sin((x + y * 1.0) * 1.05) * amp; D[i] += r; D[i + 1] += r; D[i + 2] += r; }
  ctx.putImageData(id, 0, 0);
}
function textura(c, color, max) { const t = new T.CanvasTexture(c); if (color) t.colorSpace = T.SRGBColorSpace; t.anisotropy = max; t.wrapS = T.RepeatWrapping; return t; }
function telaCopa(d, max) {
  const W = 4096, H = 1280, c = lienzo(W, H), x = c.getContext('2d'), r = lienzo(W, H), z = r.getContext('2d', { willReadFrequently: true });
  const px = t => (t / (2 * PI) + .5) * W, py = v => (1 - v) * H, rad = v => Math.pow(Math.max(Math.cos(v * PI / 2), .02), .62);
  x.fillStyle = d.color; x.fillRect(0, 0, W, H); z.fillStyle = '#808080'; z.fillRect(0, 0, W, H);
  const F = d.tipo === 'fly' ? .95 : .86; if (d.frente) { x.fillStyle = d.frente; x.fillRect(px(-F), 0, px(F) - px(-F), H); }
  if (d.gastado) for (let i = 0; i < 260; i++) { const a = Math.random() * W, b = Math.random() * H, R = 60 + Math.random() * 190, g = x.createRadialGradient(a, b, 0, a, b, R); g.addColorStop(0, Math.random() < .55 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(a - R, b - R, 2 * R, 2 * R); }
  ruido(x, W, H, d.lino ? 46 : 15, 3); ruido(z, W, H, d.lino ? 70 : 34, 26);
  if (d.tipo === 'trucker') { // red de atrás
    for (let j = 0, b = 0; b < H - 40; b += 13, j++) for (let a = (j % 2) * 8; a < W; a += 16) { const t = (a / W - .5) * 2 * PI; if (Math.abs(t) < .9) continue; x.fillStyle = 'rgba(0,0,0,.6)'; z.fillStyle = '#202020'; for (const q of [x, z]) { q.beginPath(); q.ellipse(a, b, 5, 4.2, 0, 0, 7); q.fill(); } }
  }
  const linea = (f, col, an, dash, q) => { q.strokeStyle = col; q.lineWidth = an; q.setLineDash(dash); q.lineCap = 'round'; q.beginPath(); for (let v = 0; v <= .97; v += .01) { const a = f(v); v ? q.lineTo(a, py(v)) : q.moveTo(a, py(v)); } q.stroke(); };
  for (const s of costuras(d)) for (const w of [0, 1, -1]) { // costura y doble pespunte
    linea(() => px(s) + w * W, 'rgba(0,0,0,.42)', 5, [], x); linea(() => px(s) + w * W, '#101010', 6, [], z);
    for (const l of [-1, 1]) { const f = v => px(s) + w * W + l * .034 / rad(v) / (2 * PI) * W; linea(f, d.hilo, 4, [11, 9], x); linea(f, '#f0f0f0', 5, [11, 9], z); }
  }
  const pesp = (y, a0, a1) => { for (const [q, col] of [[x, d.hilo], [z, '#f0f0f0']]) { q.strokeStyle = col; q.lineWidth = 4; q.setLineDash([11, 9]); q.beginPath(); q.moveTo(a0, y); q.lineTo(a1, y); q.stroke(); } };
  pesp(H - 30, 0, W); pesp(H - 62, px(-1.2), px(1.2));
  if (d.tipo === 'fly') for (let b = 330; b < H - 120; b += 22) for (let a = px(-.8) + (b / 22 & 1) * 11; a < px(.8); a += 22) { x.fillStyle = 'rgba(0,0,0,.34)'; z.fillStyle = '#303030'; for (const q of [x, z]) { q.beginPath(); q.arc(a, b, 3.2, 0, 7); q.fill(); } } // microperforado
  if (d.tipo !== 'trucker' && d.tipo !== 'fly') for (let i = 0; i < 6; i++) { // ojales bordados
    const a = px((i + .5) * PI / 3 - PI), b = py(.6), k = 1 / rad(.6);
    for (const [q, h1, h2] of [[x, d.hilo, '#0b0909'], [z, '#ffffff', '#000000']]) { q.setLineDash([3, 1.5]); q.strokeStyle = h1; q.lineWidth = 11; q.beginPath(); q.ellipse(a, b, 17 * k, 17, 0, 0, 7); q.stroke(); q.fillStyle = h2; q.beginPath(); q.ellipse(a, b, 10 * k, 10, 0, 0, 7); q.fill(); }
  }
  if (d.logo) bordado(d, x, z, W / 2, py(d.logoY || .31));
  if (d.atras) for (const cx of [0, W]) bordado({ ...d, logo: d.atras }, x, z, cx, py(.17));
  // abertura trasera: transparente
  if (!d.cerrada) for (const q of [x, z]) if (q === x) { q.globalCompositeOperation = 'destination-out'; q.setLineDash([]); for (const o of [0, W]) { q.beginPath(); q.moveTo(o - ABRE / (2 * PI) * W, H + 2); for (let i = 0; i <= 60; i++) { const a = (i / 30 - 1) * ABRE; q.lineTo(o + a / (2 * PI) * W, py(ALTO * Math.sqrt(Math.max(0, 1 - (a / ABRE) ** 2)))); } q.lineTo(o + ABRE / (2 * PI) * W, H + 2); q.fill(); } q.globalCompositeOperation = 'source-over'; }
  return [textura(c, true, max), textura(r, false, max)];
}
function bordado(d, x, z, cx, cy) {
  const L = d.logo, f = `${L.italica ? 'italic ' : ''}800 ${L.tam}px Archivo, Arial Black, sans-serif`;
  const hilos = (q, a, b, w, h, c1, c2, paso) => { q.save(); q.globalCompositeOperation = 'source-atop'; q.lineWidth = paso * .5; q.setLineDash([]); for (let i = -h; i < w + h; i += paso) { q.strokeStyle = (i / paso) & 1 ? c1 : c2; q.beginPath(); q.moveTo(a + i, b); q.lineTo(a + i - h * .35, b + h); q.stroke(); } q.restore(); };
  const w = 1000, h = 520, t = lienzo(w, h), a = t.getContext('2d'), u = lienzo(w, h), b = u.getContext('2d');
  for (const [q, esRelieve] of [[a, 0], [b, 1]]) {
    q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = f; if ('fontStretch' in q) q.fontStretch = L.ancho || 'expanded'; q.lineJoin = 'round';
    if (L.parche) { q.fillStyle = esRelieve ? '#c8c8c8' : L.parche; q.beginPath(); L.redondo ? q.arc(w / 2, h / 2, 165, 0, 7) : q.roundRect(w / 2 - 250, h / 2 - 105, 500, 210, 26); q.fill(); q.strokeStyle = esRelieve ? '#fff' : L.color; q.lineWidth = 9; q.setLineDash([]); q.stroke(); }
    if (L.sol) { q.fillStyle = q.strokeStyle = esRelieve ? '#fff' : L.color; q.beginPath(); q.arc(w / 2, h / 2, 62, 0, 7); q.fill(); q.lineWidth = 15; q.lineCap = 'round'; for (let i = 0; i < 16; i++) { const k = i * PI / 8, r1 = 84, r2 = i % 2 ? 114 : 138; q.beginPath(); q.moveTo(w / 2 + Math.cos(k) * r1, h / 2 + Math.sin(k) * r1); q.lineTo(w / 2 + Math.cos(k) * r2, h / 2 + Math.sin(k) * r2); q.stroke(); } }
    if (L.nike) { const t = trazoNike(L.nike); q.save(); q.translate(w / 2, h / 2); q.scale(L.k, L.k); q.fillStyle = esRelieve ? '#fff' : L.color; if (L.borde) { q.strokeStyle = esRelieve ? '#b0b0b0' : L.borde; q.lineWidth = 14; q.stroke(t); } q.fill(t); q.restore(); }
    if (L.texto) { if (L.borde && !L.parche) { q.strokeStyle = esRelieve ? '#b0b0b0' : L.borde; q.lineWidth = 24; q.strokeText(L.texto, w / 2, h / 2 + 8); } q.fillStyle = esRelieve ? '#fff' : L.color; q.fillText(L.texto, w / 2, h / 2 + 8); }
  }
  if (!d.logo.metal) hilos(a, 0, 0, w, h, 'rgba(255,255,255,.13)', 'rgba(0,0,0,.15)', 4); if (!d.logo.metal) hilos(b, 0, 0, w, h, 'rgba(0,0,0,.0)', 'rgba(0,0,0,.28)', 4);
  x.save(); x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 9; x.shadowOffsetY = 4; x.drawImage(t, cx - w / 2, cy - h / 2); x.restore(); z.drawImage(u, cx - w / 2, cy - h / 2);
}
function telaVisera(d, max, abajo) {
  const W = 2048, H = 1024, c = lienzo(W, H), x = c.getContext('2d'), r = lienzo(W, H), z = r.getContext('2d', { willReadFrequently: true });
  x.fillStyle = abajo ? d.abajo || d.visera || d.color : d.visera || d.color; x.fillRect(0, 0, W, H); z.fillStyle = '#808080'; z.fillRect(0, 0, W, H);
  ruido(x, W, H, d.lino ? 46 : 15, 3); ruido(z, W, H, d.lino ? 70 : 34, 26);
  for (let i = 0; i < 8; i++) { const y = H * (1 - (.14 + i * .113)); for (const [q, col] of [[x, d.hilo], [z, '#f4f4f4']]) { q.strokeStyle = col; q.lineWidth = 5; q.setLineDash([13, 9]); q.beginPath(); q.moveTo(0, y); q.lineTo(W, y); q.stroke(); } }
  return [textura(c, true, max), textura(r, false, max)];
}

/* ---------- armado ---------- */
const BASE = { tipo: 'plana', alto: 1.2, largo: .74, curva: .1, caida: .17, hilo: 'rgba(255,255,255,.28)' };
// tex: texturas ya hechas (visor); sin tex se dibujan acá, que tarda unos segundos (tools/fotos-gorras.mjs)
export function crearGorra(def, max = 8, tex = null, q = 1) {
  const d = { ...BASE, ...(def.tipo === 'fly' ? { alto: 1.02, curva: .3, caida: .2, largo: .66 } : def.tipo === 'curva' ? { alto: 1.08, curva: .4, caida: .24, largo: .7 } : def.tipo === 'trucker' ? { alto: 1.26, curva: .26, caida: .2 } : {}), ...def };
  const G = new T.Group(), tela = (m, b, ex = {}) => new T.MeshStandardMaterial({ map: m, bumpMap: b, bumpScale: 1.6, roughness: .92, ...ex });
  const liso = (col, ex) => new T.MeshStandardMaterial({ color: col, roughness: .9, ...ex });
  const pon = (g, m, sombra = true) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = sombra; G.add(o); return o; };
  const [cm, cr] = tex ? [tex.c, tex.cr] : telaCopa(d, max), gc = malla(Math.round(560 * q), Math.round(90 * q), (a, b) => copa(d, (a - .5) * 2 * PI, b));
  pon(gc, tela(cm, cr, { alphaTest: .5 }));
  const dentro = malla(160, 40, (a, b) => copa(d, (a - .5) * 2 * PI, b, -.022));
  pon(dentro, new T.MeshStandardMaterial({ map: cm, alphaTest: .5, color: '#8d8784', roughness: 1, side: T.BackSide }));
  const [vm, vr] = tex ? [tex.v, tex.vr] : telaVisera(d, max), am = !d.abajo ? vm : tex ? tex.a : telaVisera(d, max, true)[0], ar = vr;
  G.userData.tex = { c: cm, cr, v: vm, vr, ...(d.abajo ? { a: am } : {}) };
  pon(malla(140, 40, (a, b) => visera(d, a, b, .02)), tela(vm, vr, { side: T.BackSide })).material.side = T.DoubleSide;
  pon(malla(140, 40, (a, b) => visera(d, a, b, -.02)), tela(am, ar, { side: T.DoubleSide }));
  const tubo = (f, n, r, m) => pon(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => f(i / n))), n * 2, r, 10), m);
  const cv = liso(d.visera || d.color), cc = liso(d.color);
  tubo(k => visera(d, k, 1, 0), 90, .019, liso(new T.Color(d.visera || d.color).multiplyScalar(.72)));
  const A = d.cerrada ? 0 : ABRE; tubo(k => copa(d, -PI + A + k * (2 * PI - 2 * A), .004, .002), 160, .013, cc);
  if (!d.cerrada) tubo(k => arco(d, k), 50, .02, cc);
  const boton = pon(new T.SphereGeometry(.082, 32, 20), liso(d.boton || d.visera || d.color)); boton.scale.y = .5; boton.position.y = d.alto + .004;
  // tira de atrás
  const banda = (a0, a1, y0, y1, r, m) => { for (const s of [0, .022]) pon(malla(40, 4, (a, b) => { const t = PI + mezcla(a0, a1, a); return new T.Vector3(.9 * (r + s) * Math.sin(t), mezcla(y0, y1, b), 1.04 * (r + s) * Math.cos(t)); }), m); };
  if (d.cerrada) { /* elastizada: sin tira */ } else if (d.tipo === 'curva' || d.tipo === 'fly') {
    banda(-.6, .6, .03, .15, .985, liso(d.color, { side: T.DoubleSide }));
    const metal = new T.MeshStandardMaterial({ color: '#c9b27a', metalness: 1, roughness: .28 });
    const h = pon(new T.TorusGeometry(.082, .013, 12, 4), metal); h.rotation.set(0, 0, PI / 4); h.position.set(.12, .09, -1.055); h.scale.set(1, 1, 1);
  } else {
    const pl = new T.MeshStandardMaterial({ color: d.broche || '#141314', roughness: .42, side: T.DoubleSide });
    banda(-.6, .2, .035, .135, .985, pl); banda(-.2, .6, .035, .135, 1.012, pl);
    const bola = new T.SphereGeometry(.019, 14, 10); for (let i = 0; i < 7; i++) { const t = PI - .17 + i * .11; const o = pon(bola, pl); o.position.set(.9 * 1.04 * Math.sin(t), .085, 1.04 * 1.04 * Math.cos(t)); }
  }
  return G;
}
export function borrar(g) { g?.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.bumpMap?.dispose(); o.material.dispose(); } }); }

/* ---------- estudio: luces, cámara y encuadre compartido con las fotos ---------- */
export const FOTO = { w: 1400, h: 1150, escala: 565, dist: 9, alt: .13, base: 1138 }; // px de la foto por unidad 3D
export function crearEstudio(canvas, sombra = 2048) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = .8; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const S = new T.Scene(), C = new T.PerspectiveCamera(20, 1, .1, 40);
  C.position.set(0, .3 + Math.sin(FOTO.alt) * FOTO.dist, Math.cos(FOTO.alt) * FOTO.dist); C.lookAt(0, .3, 0);
  // caja de luz: arriba, izquierda rosada, derecha cálida
  const E = new T.Scene(), pl = (w, h, c, i, p) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); E.add(m); };
  E.background = new T.Color('#2b2629'); pl(7, 5, '#fff6ef', 6, [0, 6, 2]); pl(3, 6, '#f3dcec', 4, [-6, 1.5, 2.5]); pl(2.4, 6, '#ffe3c8', 3.4, [6, 1.5, 1]); pl(6, 3, '#ffffff', 1.3, [0, 1, 8]); pl(5, 3, '#e8e4ff', 2.6, [0, 3, -7]);
  const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(E, .03).texture; S.environmentIntensity = .62;
  const k = new T.DirectionalLight('#fffaf5', 2.1); k.position.set(-2.6, 4.6, 4.2); k.castShadow = true; k.shadow.mapSize.set(sombra, sombra); k.shadow.bias = -.0006; k.shadow.normalBias = .02; k.shadow.radius = 7; Object.assign(k.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 1, far: 14 }); S.add(k);
  const b = new T.DirectionalLight('#ffd9b8', 1.2); b.position.set(3, 2.6, -4); S.add(b);
  const giro = new T.Group(); giro.position.set(0, .3, 0); S.add(giro);
  let G = null;
  return {
    R, S, C, giro, max: Math.min(8, R.capabilities.getMaxAnisotropy()),
    poner(g) { const v = G; if (v) { giro.remove(v); setTimeout(() => borrar(v), 1500); } G = g; // se borra después: así la nueva reusa los shaders ya compilados
      if (g) { g.position.set(0, -.3, -.18); giro.add(g); } },
    // px por unidad en el canvas y tamaño: la perspectiva es la misma que la de la foto
    medir(w, h, escala, dpr = 1) { R.setPixelRatio(dpr); R.setSize(w, h, false); C.aspect = w / h; C.fov = 2 * Math.atan(h / 2 / (escala * FOTO.dist)) * 180 / PI; C.updateProjectionMatrix(); },
    // hasta dónde baja la gorra de frente, en unidades desde el centro: así todas apoyan a la misma altura
    piso() { giro.rotation.set(0, 0, 0); S.updateMatrixWorld(true); C.updateMatrixWorld(); let m = 0; const v = new T.Vector3(), alto = 2 * Math.tan(C.fov * PI / 360) * FOTO.dist; G.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i += 5) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).project(C); m = Math.max(m, -v.y * alto / 2); } }); return m; },
    dibujar() { R.render(S, C); },
    fin() { this.poner(null); pm.dispose(); R.dispose(); },
  };
}
