// De zapatillas a gorras: la pared se desarma en paneles, cada uno con su zapa, y se caen. Atrás ya están las gorras
import { $, $$, alScroll } from './tienda.js';
import { sonar } from './sonido.js';
const tope = x => Math.max(0, Math.min(1, x));
export function desarmar(E, tramo, alCaer) {
  const escena = $('.escena', E), local = $('.local', E), titulo = [$('.lema', local), $('.favs', local)], boton = $('.todas', local), franja = document.createElement('i'); franja.className = 'losa'; local.append(franja);
  const pares = $$('.par', local); pares.forEach(p => { const l = document.createElement('i'); l.className = 'losa'; p.prepend(l); });
  let piezas = [], ancho = 0, antes = 0, lista = false;
  function medir() { // cada panel llega hasta la mitad del hueco con el de al lado: juntos arman la pared entera
    const W = local.offsetWidth, H = local.offsetHeight, caja = e => ({ e, x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight }), v = pares.filter(p => p.offsetWidth).map(caja), unicos = k => [...new Set(v.map(b => b[k]))].sort((a, b) => a - b), X = unicos('x'), Y = unicos('y');
    const losa = (l, x, y, w, h, dx, dy) => { l.style.cssText = `left:${x - dx}px;top:${y - dy}px;width:${w}px;height:${h}px;background-size:${W}px ${H}px;background-position:${-x}px ${-y}px`; };
    const col = i => i <= 0 ? 0 : i >= X.length ? W : (X[i - 1] + v[0].w + X[i]) / 2, fil = i => i >= Y.length ? H : Y[i];
    piezas = v.map(b => { const i = X.indexOf(b.x), j = Y.indexOf(b.y), x = col(i), y = fil(j), w = col(i + 1) - x, h = fil(j + 1) - y; losa(b.e.firstChild, x, y, w, h, b.x, b.y); return { x, y, w, h, van: [b.e], j, i }; });
    const arriba = boton.offsetTop < Y[0]; losa(franja, 0, 0, W, Y[0], 0, 0); piezas.push({ x: 0, y: 0, w: W, h: Y[0], van: [franja, ...titulo, ...(arriba ? [boton] : [])], j: -1, i: 0 });
    if (!arriba) piezas.push({ x: boton.offsetLeft, y: boton.offsetTop, w: boton.offsetWidth, h: boton.offsetHeight, van: [boton], j: 9, i: 0 });
    // caen de abajo para arriba, salteadas; cada una se descuelga de una esquina
    piezas.sort((a, b) => b.j - a.j || (a.i * 2 + 1) % 3 - (b.i * 2 + 1) % 3).forEach((p, n, t) => { p.sale = .06 + n / (t.length - 1) * .46; p.lado = n % 2 ? -1 : 1; const ox = p.lado > 0 ? p.x : p.x + p.w; p.van.forEach(e => { e.style.transformOrigin = `${ox - e.offsetLeft}px ${p.y - e.offsetTop}px`; }); });
    ancho = innerWidth;
  }
  function mover() {
    const D = tramo(), crudo = (-E.getBoundingClientRect().top - (E.offsetHeight - escena.offsetHeight - D)) / D, q = tope(crudo), cerca = crudo > -.45 && crudo < 1.3;
    if (cerca !== lista) { lista = cerca; E.classList.toggle('cerca', cerca); if (cerca) medir(); } // los paneles se preparan un rato antes, así el primer movimiento no se traba
    if (!q && !antes || q === 1 && antes === 1) return; if (!piezas.length || ancho !== innerWidth) medir();
    E.classList.toggle('rota', q > 0); escena.style.visibility = q >= 1 ? 'hidden' : '';
    if (q < 1 || antes < 1) { const grieta = 1 - .022 * tope(q / .07), alto = escena.offsetHeight;
    for (const p of piezas) {
      const k = tope((q - p.sale) / .46), a = tope(k / .34), f = tope((k - .24) / .76), t = q ? `translate(${(p.lado * (p.w * (1 - grieta) / 2 - f * 60)).toFixed(1)}px,${(p.h * (1 - grieta) / 2 + f * f * alto * 1.55).toFixed(1)}px) perspective(1500px) rotateX(${(-42 * f).toFixed(2)}deg) rotate(${(p.lado * (a * a * (3 - 2 * a) * 8 + f * 24)).toFixed(2)}deg) scale(${grieta.toFixed(4)})` : '';
      p.van.forEach(e => { e.style.transform = t; }); if (k > .02 && !p.suelta) { p.suelta = 1; if (q > antes) { sonar('tabla', .8, .7, 60); if (p === piezas[0]) alCaer(); } } else if (!k) p.suelta = 0;
    } }
    antes = q;
  }
  alScroll(mover);
}
