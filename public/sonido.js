// Los sonidos de la tienda, hechos por código: no hay archivos que bajar.
// El navegador recién deja sonar después del primer toque; antes de eso no se escucha nada.
const HZ = 32000, listos = {}; let ctx = null, sale = null, mudo = false, gas = null;
try { mudo = localStorage.getItem('mudo') === '1'; } catch {}
const azar = (a, b) => a + Math.random() * (b - a);
function pista(seg, f) { const b = new AudioBuffer({ length: Math.ceil(seg * HZ), sampleRate: HZ, numberOfChannels: 1 }), d = b.getChannelData(0); f(d); let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < d.length; i++) d[i] /= m; return b; }
// un golpe seco: ruido que se apaga rápido y se oscurece
function ruido(d, t0, dura, brillo, vol) { let y = 0; for (let i = Math.floor(t0 * HZ), k = 0; i < d.length && k < dura * 6 * HZ; i++, k++) { y += (Math.random() * 2 - 1 - y) * brillo; d[i] += y * vol * Math.exp(-k / HZ / dura); } }
// la chapa que queda vibrando: frecuencias sueltas, sin nota
function timbre(d, t0, modos) { for (const [f, vol, dura] of modos) { const w = 2 * Math.PI * f / HZ, fase = azar(0, 6.28), ini = Math.floor(t0 * HZ), fin = Math.min(d.length, ini + Math.floor(dura * 6 * HZ)), cae = Math.exp(-1 / (dura * HZ)); let e = vol; for (let i = ini; i < fin; i++) { d[i] += Math.sin(w * (i - ini) + fase) * e; e *= cae; } } }
const RECETAS = {
  // la reja: el golpe grave del paño y las tablas que se chocan entre sí hasta quedarse quietas
  reja: () => pista(1.25, d => {
    ruido(d, 0, .016, .75, 1.1); ruido(d, 0, .07, .12, 2.2);
    timbre(d, 0, [[74, .75, .13], [118, .6, .15], [187, .42, .17], [263, .34, .2], [411, .26, .2], [587, .22, .18], [842, .17, .16], [1231, .13, .13], [1789, .1, .1], [2630, .07, .07]].map(([f, v, t]) => [f * azar(.95, 1.05), v, t]));
    let t = azar(.035, .05), v = .62; while (t < .8 && v > .03) { ruido(d, t, azar(.006, .014), azar(.4, .8), v); timbre(d, t, [[azar(500, 800), v * .16, .04], [azar(1200, 1900), v * .13, .03], [azar(2300, 3400), v * .08, .02]]); t += azar(.028, .062); v *= azar(.74, .88); }
    let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] / m * 3); // satura un poco, como un golpe de verdad
  }),
  // una sola tabla que pasa
  tabla: () => pista(.12, d => { ruido(d, 0, .005, .6, 1); timbre(d, 0, [[azar(620, 780), .3, .016], [azar(1500, 1900), .22, .012], [azar(2700, 3300), .12, .008]]); }),
  clic: () => pista(.09, d => { ruido(d, 0, .0025, .5, .8); timbre(d, 0, [[azar(300, 330), .8, .011], [azar(890, 940), .3, .006]]); }),
  // algo que cae adentro de la caja de cartón
  suma: () => pista(.34, d => { ruido(d, 0, .02, .1, 2.4); timbre(d, 0, [[132, .9, .045], [205, .45, .035]]); ruido(d, .085, .012, .14, 1.1); timbre(d, .085, [[168, .4, .03]]); }),
  // la bolita adentro de la lata cuando la agitás
  bolita: () => pista(.46, d => { for (let i = 0, t = 0; i < 6; i++, t += azar(.055, .08)) { ruido(d, t, .003, .7, .7); timbre(d, t, [[azar(1900, 2300), .5, .014], [azar(3400, 3900), .35, .01], [azar(880, 960), .3, .02]]); } }),
  saca: () => pista(.2, d => { ruido(d, 0, .035, .22, 1); timbre(d, 0, [[190, .3, .03]]); }),
};
const VARIAS = { reja: 3, tabla: 4, clic: 2, suma: 1, saca: 1, bolita: 2 };
const una = n => { const l = listos[n] ||= []; if (l.length < VARIAS[n]) l.push(RECETAS[n]()); return l[Math.floor(Math.random() * l.length)]; };
// se preparan de a uno cuando la página está quieta, así el primer golpe no la traba
const cola = Object.entries(VARIAS).flatMap(([n, c]) => Array(c).fill(n)), rato = window.requestIdleCallback || (f => setTimeout(f, 120));
const preparar = () => { const n = cola.shift(); if (!n) return; if ((listos[n] ||= []).length < VARIAS[n]) listos[n].push(RECETAS[n]()); rato(preparar); }; rato(preparar);
function despertar() {
  if (mudo) return;
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A({ latencyHint: 'interactive' }); const c = ctx.createDynamicsCompressor(); sale = ctx.createGain(); sale.gain.value = .8; sale.connect(c).connect(ctx.destination); }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
for (const t of ['pointerdown', 'pointerup', 'keydown', 'click']) addEventListener(t, despertar, { capture: true, passive: true });
const ultimo = {};
export function sonar(n, vol = 1, tono = 1, cada = 0) {
  if (mudo || !ctx || document.hidden) return; const t = performance.now(); if (t - (ultimo[n] ?? -1e9) < cada) return; ultimo[n] = t;
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = una(n); s.playbackRate.value = tono * azar(.96, 1.04); g.gain.value = vol; s.connect(g).connect(sale); s.start();
}
/* f: a qué altura de la persiana (0 arriba, 1 abajo). Abajo suena más grave porque está más suelta */
export const reja = (f = .5, vol = .9) => sonar('reja', vol, 1.16 - .3 * f, 90);
export const roce = (vol = .12) => sonar('tabla', vol, azar(.9, 1.12), 42);
export function aerosol(si) {
  if (!si) { if (gas) { const { s, g } = gas; gas = null; g.gain.setTargetAtTime(0, ctx.currentTime, .025); s.stop(ctx.currentTime + .2); } return; }
  if (mudo || !ctx || gas) return; listos.gas ||= pista(1, d => { let y = 0; for (let i = 0; i < d.length; i++) { const r = Math.random() * 2 - 1; d[i] = r - y; y = r; } });
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = listos.gas; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(.07, ctx.currentTime, .02); s.connect(g).connect(sale); s.start(); gas = { s, g };
}
export const enSilencio = () => mudo;
export function silenciar(si) { mudo = si; try { localStorage.setItem('mudo', si ? '1' : '0'); } catch {} if (si) { aerosol(false); ctx?.suspend(); } else { despertar(); sonar('clic', .5); } }
// clic en botones y enlaces. Con mouse suena al apretar, así se alcanza a oír antes de cambiar de página; con el dedo, al soltar
const TOCABLE = 'button,a[href],summary,.talles label,.op', suena = e => { const b = e.target.closest?.(TOCABLE); if (b && !b.disabled && !b.closest('[data-sin-clic]')) sonar('clic', .5, 1, 60); }; let conMouse = false;
document.addEventListener('pointerdown', e => { conMouse = e.pointerType === 'mouse'; if (conMouse && !e.button) suena(e); });
document.addEventListener('click', e => { if (!conMouse || !e.detail) suena(e); });
