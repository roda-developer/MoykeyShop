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
  bocina: () => pista(.44, d => { for (const [t0, t1] of [[0, .11], [.17, .42]]) for (let i = Math.floor(t0 * HZ); i < t1 * HZ; i++) { const t = i / HZ, e = Math.min(1, (t - t0) / .008, (t1 - t) / .03); let y = 0; for (const f of [415, 523]) for (let k = 1; k < 8; k++) y += Math.sin(6.2832 * f * k * t) / (k * .8 + .6); d[i] += Math.tanh(y * .6) * e; } }),
  // el motorcito de la ventanilla: zumba, patina la goma y hace tope
  vidrio: () => pista(.52, d => { let y = 0; for (let i = 0; i < .43 * HZ; i++) { const t = i / HZ, e = Math.min(1, t / .03, (.43 - t) / .04), f = 6.2832 * (168 + 14 * Math.sin(t * 9)) * t; y += (Math.random() * 2 - 1 - y) * .2; d[i] += (Math.sin(f) * .5 + Math.sin(f * 2) * .3 + Math.sin(f * 5) * .1 + y * .5) * e; } ruido(d, .43, .012, .12, 2.4); timbre(d, .43, [[140, .4, .02]]); }),
  saca: () => pista(.2, d => { ruido(d, 0, .035, .22, 1); timbre(d, 0, [[190, .3, .03]]); }),
};
const VARIAS = { reja: 3, tabla: 4, clic: 2, suma: 1, saca: 1, bolita: 2, bocina: 1, vidrio: 1 };
const una = n => { const l = listos[n] ||= []; if (l.length < VARIAS[n]) l.push(RECETAS[n]()); return l[Math.floor(Math.random() * l.length)]; };
// se preparan de a uno cuando la página está quieta, así el primer golpe no la traba
const cola = Object.entries(VARIAS).flatMap(([n, c]) => Array(c).fill(n)), rato = window.requestIdleCallback || (f => setTimeout(f, 120));
const preparar = () => { const n = cola.shift(); if (!n) return; if ((listos[n] ||= []).length < VARIAS[n]) listos[n].push(RECETAS[n]()); rato(preparar); }; rato(preparar);
// iPhone y iPad callan los sonidos de una página cuando el teléfono está en silencio, salvo que sea audio de reproducción, como un video.
// Los iOS nuevos dejan pedirlo; en los viejos se logra con un audio mudo que queda sonando de fondo
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1; let fondo = null;
function mudoWav() { const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), t = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); t(0, 'RIFF'); b.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); t(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
function aunEnSilencio() {
  try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch {}
  if (!IOS) return; if (!fondo) { fondo = new Audio(mudoWav()); fondo.loop = true; fondo.setAttribute('playsinline', ''); fondo.setAttribute('x-webkit-airplay', 'deny'); } if (fondo.paused) fondo.play().catch(() => {});
}
function despertar() {
  if (mudo) return; aunEnSilencio();
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A({ latencyHint: 'interactive' }); const c = ctx.createDynamicsCompressor(); sale = ctx.createGain(); sale.gain.value = .8; sale.connect(c).connect(ctx.destination); }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
for (const t of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) addEventListener(t, despertar, { capture: true, passive: true });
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
// el motor de la camioneta. v: 0 regulando, 1 a fondo, null apagado. Queda como lo dejaron hasta el próximo aviso
let mot = null;
export function motor(v) {
  if (v === null || mudo || !ctx || ctx.state !== 'running' || document.hidden) { if (mot) { const m = mot; mot = null; m.g.gain.setTargetAtTime(0, ctx.currentTime, .16); m.n.forEach(o => o.stop(ctx.currentTime + 1.2)); } return; }
  const t = ctx.currentTime;
  if (!mot) {
    listos.ripio ||= pista(1.5, d => { let y = 0; for (let i = 0; i < d.length; i++) d[i] = y += (Math.random() * 2 - 1 - y) * .09; });
    const osc = (type, vol, a) => { const o = ctx.createOscillator(), k = ctx.createGain(); o.type = type; k.gain.value = vol; o.connect(k).connect(a); o.start(); return o; };
    const g = ctx.createGain(), f = ctx.createBiquadFilter(), pulso = ctx.createGain(); g.gain.value = 0; f.type = 'lowpass'; f.Q.value = 2.5; f.frequency.value = 260; pulso.gain.value = .7; pulso.connect(f).connect(g).connect(sale);
    const a = osc('sawtooth', .55, pulso), b = osc('square', .3, pulso), c = osc('sine', .3, pulso.gain), r = ctx.createBufferSource(), kr = ctx.createGain(); // c: las explosiones, que hacen temblar el volumen
    r.buffer = listos.ripio; r.loop = true; kr.gain.value = .5; r.connect(kr).connect(pulso); r.start(); mot = { g, f, a, b, c, n: [a, b, c, r] };
  }
  const h = 46 + v * 58, ir = (p, x, s) => p.setTargetAtTime(x, t, s);
  ir(mot.a.frequency, h * 2, .13); ir(mot.b.frequency, h, .13); ir(mot.c.frequency, h / 4, .13); ir(mot.f.frequency, 330 + v * 700, .1); ir(mot.g.gain, .08 + v * .12, .12);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { motor(null); fondo?.pause(); } });
export const enSilencio = () => mudo;
export function silenciar(si) { mudo = si; try { localStorage.setItem('mudo', si ? '1' : '0'); } catch {} if (si) { aerosol(false); motor(null); ctx?.suspend(); fondo?.pause(); try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} } else { despertar(); sonar('clic', .5); } }
// clic en botones y enlaces. Con mouse suena al apretar, así se alcanza a oír antes de cambiar de página; con el dedo, al soltar
const TOCABLE = 'button,a[href],summary,.talles label,.op', suena = e => { const b = e.target.closest?.(TOCABLE); if (b && !b.disabled && !b.closest('[data-sin-clic]')) sonar('clic', .5, 1, 60); }; let conMouse = false;
document.addEventListener('pointerdown', e => { conMouse = e.pointerType === 'mouse'; if (conMouse && !e.button) suena(e); });
document.addEventListener('click', e => { if (!conMouse || !e.detail) suena(e); });
