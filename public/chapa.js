import { CALMA, celu } from './tienda.js';
import { roce } from './sonido.js';
/* las tablas suenan a chapa: por donde pasás, vibran */
export function chapa(caja, zona, n = celu() ? 34 : 38) {
  const t = []; for (let i = 0; i < n; i++) { const e = document.createElement('i'); caja.append(e); t.push({ e, y: 0, v: 0 }); }
  let corre = 0, ult = null; const paso = () => { let q = 0; for (let i = 0; i < n; i++) { const a = t[i], l = t[i - 1]?.y || 0, r = t[i + 1]?.y || 0; a.v = (a.v - a.y * .16 + (l + r - 2 * a.y) * .2) * .86; } for (const a of t) { if (Math.abs(a.y) + Math.abs(a.v) < .002) { if (a.y) { a.y = a.v = 0; a.e.style.transform = ''; } continue; } a.y += a.v; q = Math.max(q, Math.abs(a.y), Math.abs(a.v)); a.e.style.transform = `translateY(${a.y * 5}px) scaleY(${1 + a.y * .22})`; } corre = q > .01 ? requestAnimationFrame(paso) : 0; };
  const golpe = (f, k) => { if (CALMA) return; const i = Math.round(f * (n - 1)); for (let d = -2; d <= 2; d++) if (t[i + d]) t[i + d].v += k * (1 - Math.abs(d) / 3); corre ||= requestAnimationFrame(paso); };
  zona.addEventListener('pointermove', e => { const r = zona.getBoundingClientRect(), f = (e.clientY - r.top) / r.height; if (ult !== null && Math.abs(f - ult) > .008) { golpe(f, Math.max(-.7, Math.min(.7, (f - ult) * 14))); roce(Math.min(.3, .07 + Math.abs(f - ult) * 2)); } ult = f; }, { passive: true });
  return golpe;
}
