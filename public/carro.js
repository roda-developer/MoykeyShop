// El mono empujando el carro del súper. Lo que hay en el carrito se ve adentro, y lo nuevo cae desde arriba.
// Todo está en las unidades del dibujo del mono (comun/mono.js): el piso queda en y = 3716
import { ponerMono, PIPA } from './comun/mono.js';
import { ROPA } from './comun/cuerpo.js';
const CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches, MARCO = [-520, -120, 4900, 4020];
const NEGRO = '#0b0b0d', tubo = (d, g = 40) => `<path d="${d}" fill="none" stroke="${NEGRO}" stroke-width="${g + 40}"/><path d="${d}" fill="none" stroke="#eef1f3" stroke-width="${g}"/>`;
const alambre = (d, o = 1) => `<path class="c-hilo" d="${d}" fill="none" stroke="#eef1f3" stroke-width="24" opacity="${o}"/>`;
// la canasta: más ancha arriba que abajo
const ARR = [[1700, 1840], [4200, 1960]], ABA = [[1930, 2930], [3930, 2880]], mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map(Math.round);
const rejilla = (o, n, m) => alambre([...Array(n)].map((_, i) => `M${mez(ARR[0], ARR[1], (i + 1) / (n + 1))}L${mez(ABA[0], ABA[1], (i + 1) / (n + 1))}`).join('') + [...Array(m)].map((_, i) => `M${mez(ARR[0], ABA[0], (i + 1) / (m + 1))}L${mez(ARR[1], ABA[1], (i + 1) / (m + 1))}`).join(''), o);
const rueda = x => `<path d="M${x - 70} 3420H${x + 70}L${x + 26} 3600H${x - 26}Z" fill="#c3202a" stroke="${NEGRO}" stroke-width="22"/><g class="c-rueda" style="transform-origin:${x}px 3588px"><circle cx="${x}" cy="3588" r="128" fill="#1b1c1e" stroke="${NEGRO}" stroke-width="20"/><circle cx="${x}" cy="3588" r="62" fill="#eef1f3"/><path d="M${x - 58} 3588H${x + 58}M${x} 3530V3646" stroke="#7d868c" stroke-width="22"/></g>`;
// brazos y manos, con el trazo del logo: pelo en mechones, sombra y manga con dobladillo
const PIEL = '#7d6437', SOMBRA = '#4a3112', L = `stroke="${NEGRO}" stroke-width="20"`;
const mano = (x, y) => `<g transform="translate(${x} ${y}) rotate(42)"><path d="M-128 -10Q-140 96 -96 176L104 170Q138 90 126 -10Z" fill="${PIEL}" ${L}/><path d="M-104 158Q0 120 108 150L104 170L-96 176Z" fill="${SOMBRA}"/>${[-134, -70, -6, 58].map((a, i) => `<rect x="${a}" y="${[-84, -100, -98, -80][i]}" width="72" height="${[130, 152, 150, 126][i]}" rx="34" fill="${PIEL}" ${L}/><path d="M${a + 20} ${[-52, -66, -64, -48][i]}q16 -16 32 0" fill="none" stroke="${NEGRO}" stroke-width="10"/>`).join('')}</g>`;
const REMERA = `<g transform="matrix(3.816 0 0 3.816 -504 -54)" stroke-linejoin="round" stroke-linecap="round"><path class="l" fill="var(--remera)" d="M216 398Q186 400 170 408Q158 440 166 500L187 560Q184 590 190 610Q226 642 266 651Q300 658 322 655Q348 670 364 679Q376 660 372 620Q368 560 356 500Q352 450 340 420Q328 402 302 397Q292 428 256 432Q222 424 216 398Z"/><path fill="var(--remera2)" d="M342 432Q354 480 357 520Q371 590 369 640Q370 664 362 672Q352 664 346 660Q362 630 354 560Q350 490 342 432ZM190 606Q190 580 192 556Q214 600 262 628Q300 640 330 644L322 653Q300 656 266 649Q226 640 190 606Z"/><path fill="none" stroke="#0b0b0d" stroke-width="3.600" d="M213 408Q224 440 258 442Q296 438 308 404M350 560Q340 580 322 590M352 600Q340 612 330 616"/><g transform="translate(7 -9)">${PIPA}</g></g>`;
const CUERPO = `<g class="m-cuerpo">${ROPA.short}<g class="m-pie m-izq">${ROPA.izq}</g><g class="m-pie m-der">${ROPA.der}</g>${REMERA}</g>`;
const DETRAS = `<g class="c-brazo" stroke-linecap="round" stroke-linejoin="round"><path d="M960 1700Q1240 1690 1500 1580L1590 1720Q1420 1800 1300 1822L1290 1850L1240 1838Q1120 1870 960 1880Z" fill="${PIEL}" ${L}/><path d="M970 1868Q1120 1860 1240 1828L1290 1840L1300 1812Q1420 1790 1570 1714L1550 1690Q1300 1790 970 1800Z" fill="${SOMBRA}"/>${mano(1570, 1640)}<path d="M730 1530Q880 1530 980 1600Q1050 1650 1082 1690Q1096 1810 1062 1950Q900 1960 760 1900Z" fill="var(--remera2)" ${L}/><path d="M1030 1668Q1050 1800 1016 1940M860 1700Q900 1760 960 1780" fill="none" stroke="${NEGRO}" stroke-width="13"/></g>`;
const DELANTE = `<g class="c-carro" stroke-linecap="round" stroke-linejoin="round">
<path d="M1700 1840L1930 2930L3930 2880L4200 1960Z" fill="#0b0b0d" opacity=".16"/>${rejilla(.45, 7, 3)}${tubo('M1700 1840L4200 1960', 34)}
<g class="c-pila"></g>
${rejilla(.9, 7, 3)}${tubo('M1700 1880L1930 2930L3930 2880L4200 1990')}${tubo('M1930 2930L1800 3400H3900', 44)}${tubo('M3560 2890L3760 3400', 44)}${rueda(1900)}${rueda(3780)}
${tubo('M1690 1880L4200 1996', 52)}<path d="M2230 2965L3330 2945L3310 3310L2210 3310Z" fill="#c3202a" stroke="${NEGRO}" stroke-width="22"/><image href="comun/img/logo.svg" x="2300" y="2985" width="940" height="290"/>
${tubo('M1700 1870L1470 1660', 52)}<path d="M1600 1780L1370 1570" stroke="${NEGRO}" stroke-width="124"/><path d="M1600 1780L1370 1570" stroke="#c3202a" stroke-width="84"/></g>
<g class="c-brazo" stroke-linecap="round" stroke-linejoin="round">
<path d="M430 2060Q900 2010 1296 1650L1430 1800Q1290 1960 1130 2064L1132 2100L1076 2098Q960 2170 850 2210L842 2246L786 2232Q640 2290 480 2300Q330 2300 300 2180Z" fill="${PIEL}" ${L}/>
<path d="M330 2240Q400 2290 480 2289Q640 2280 786 2222L836 2234L844 2202Q960 2160 1074 2088L1122 2090L1122 2058Q1290 1950 1416 1800L1380 1762Q1300 1860 1180 1936L1176 1976L1120 1974Q980 2066 830 2110L820 2150L766 2130Q600 2180 440 2180Z" fill="${SOMBRA}"/>
<path d="M900 2040l44 -14l-20 34M1120 1900l40 -22l-14 38" fill="none" stroke="${NEGRO}" stroke-width="10"/>${mano(1440, 1690)}
<path d="M210 1496Q90 1520 44 1620Q-30 1790 -20 1960Q0 2120 96 2262Q240 2376 420 2392Q520 2250 576 2070Q590 2020 540 1960Q440 1880 420 1740Q400 1560 330 1516Q270 1490 210 1496Z" fill="var(--remera)" ${L}/>
<path d="M-8 1980Q10 2120 104 2254Q240 2364 414 2380L462 2300Q420 2310 396 2290L380 2310Q250 2280 170 2196L150 2204Q40 2100 -8 1980ZM560 2050Q440 1980 408 1850Q420 2010 500 2110L470 2116L528 2170Q552 2110 562 2060Z" fill="var(--remera2)"/>
<path d="M130 2196Q260 2310 440 2320" fill="none" stroke="${NEGRO}" stroke-width="13"/>
<path d="M412 1700Q396 1880 548 1972Q450 1950 404 1860Q390 1790 412 1700ZM420 1900Q440 2010 512 2084Q400 2020 392 1910Z" fill="${NEGRO}"/><path d="M70 1850Q110 1960 200 2010M150 1800Q170 1850 214 1880" fill="none" stroke="${NEGRO}" stroke-width="13"/></g>`;
const GIROS = [-7, 6, -4, 9, -11, 5, 8, -6, 4, -9];
// acomoda la pila: filas de abajo hacia arriba, lo último siempre arriba de todo
function acomodar(items) {
  const v = items.slice(-12), n = v.length, k = n < 4 ? 1.2 : n < 6 ? 1 : n < 9 ? .86 : .72, filas = []; let f = null;
  for (const p of v) { const w = (p.gorra ? 830 : 1180) * k, h = w * (p.gorra ? 1 : .58), cabe = 2060 + filas.length * 90; if (!f || f.w + w * .9 > cabe) filas.push(f = { w: 0, h: 0, l: [] }); f.l.push({ ...p, w, h }); f.w += w * .9; f.h = Math.max(f.h, h); }
  let y = 2870; const s = []; filas.forEach((r, j) => { let x = 2940 - r.w / 2 + (j % 2 ? 90 : -30); for (const p of r.l) { x += p.w * .45; s.push({ ...p, x, y: y - (x - 2940) * .012, g: GIROS[s.length % GIROS.length] * (j ? 1.4 : .7) }); x += p.w * .45; } y -= r.h * .66; }); return s;
}
export function ponerCarro(caja) {
  caja.innerHTML = '<div class="c-escena"></div>'; const escena = caja.firstChild, mono = ponerMono(escena, { cuerpo: CUERPO, marco: MARCO.join(' '), detras: DETRAS, delante: DELANTE, titulo: 'El mono de Moykey empujando tu carrito' });
  const $ = s => escena.querySelector(s), $$ = s => [...escena.querySelectorAll(s)], pila = $('.c-pila'); let puestos = [];
  const c = { mono,
    pintar(items) { puestos = acomodar(items); pila.innerHTML = puestos.map(p => `<g transform="translate(${p.x.toFixed()} ${p.y.toFixed()})"><g class="c-cosa"><image href="${p.foto}" x="${(-p.w / 2).toFixed()}" y="${(-p.h).toFixed()}" width="${p.w.toFixed()}" height="${p.h.toFixed()}" preserveAspectRatio="xMidYMax" transform="rotate(${p.g.toFixed(1)} 0 ${(-p.h / 2).toFixed()})"/></g></g>`).join(''); },
    // dónde queda en pantalla lo último de la pila, recién llegado a lo alto del carro
    boca() { const p = puestos.at(-1), r = escena.getBoundingClientRect(), k = r.height / MARCO[3], alto = Math.max(MARCO[1] + p.h / 2, p.y - 1700); return { x: r.left + (p.x - MARCO[0]) * k, y: r.top + (alto - p.h / 2 - MARCO[1]) * k, w: p.w * k, giro: p.g, cae: alto - p.y }; },
    esconder() { const u = pila.lastElementChild; if (u) u.style.opacity = 0; },
    // cae, rebota y el carro lo siente
    caer(desde, golpe) {
      const u = pila.lastElementChild; if (!u) return; u.style.opacity = ''; if (CALMA) return golpe?.();
      const T = 460; u.firstChild.animate([{ transform: `translateY(${desde}px)`, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', offset: .55, easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: 'translateY(-120px) rotate(4deg)', offset: .76, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: 'none' }], { duration: T });
      setTimeout(() => { golpe?.(); $('.c-carro').animate([0, 46, -26, 12, 0].map((y, i) => ({ transform: `translateY(${y}px) rotate(${[0, .9, -.6, .3, 0][i]}deg)` })), { duration: 380, easing: 'ease-out' });
        [...pila.children].slice(0, -1).forEach((g, i) => g.firstChild.animate([{ transform: 'none' }, { transform: `translateY(${-70 - i % 3 * 22}px) rotate(${i % 2 ? 3 : -3}deg)`, offset: .4 }, { transform: 'none' }], { duration: 300, delay: 30 + i * 12, easing: 'ease-in-out' })); mono.risa(); }, T * .55);
    },
    // entra empujando: las ruedas giran lo que avanza y los pies pisan
    entrar(ms = 620) {
      if (CALMA) return; const d = escena.offsetWidth * 1.15, k = escena.offsetHeight / MARCO[3], vueltas = d / k / 128, op = { duration: ms, easing: 'cubic-bezier(.2,.75,.3,1)' };
      escena.animate([{ transform: `translateX(${-d}px)` }, { transform: 'none' }], op); $$('.c-rueda').forEach(r => r.animate([{ transform: `rotate(${-vueltas}rad)` }, { transform: 'none' }], op)); c.pasos(ms);
    },
    pasos(ms) { ['.m-izq', '.m-der'].forEach((s, i) => $(s)?.animate([{ transform: 'none' }, { transform: 'translate(16px,-34px) rotate(-7deg)', offset: .5 }, { transform: 'none' }], { duration: 210, delay: i * 105, iterations: Math.max(1, Math.round(ms / 210) - 1), easing: 'ease-in-out' })); },
    // si tocás el carro, lo empuja un poquito
    empujar(px = 26) { if (CALMA) return; escena.animate([{ transform: 'none' }, { transform: `translateX(${px}px)`, offset: .35 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); $$('.c-rueda').forEach(r => r.animate([{ transform: 'none' }, { transform: 'rotate(200deg)', offset: .35 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' })); c.pasos(620); mono.risa(); },
    // sacás algo: salta para afuera
    async sacar(foto) { const i = puestos.findLastIndex(p => p.foto === foto), g = pila.children[i]; if (!g || CALMA) return; await g.firstChild.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(500px,-1500px) rotate(40deg)', opacity: 0 }], { duration: 240, easing: 'cubic-bezier(.3,.6,.5,1)', fill: 'forwards' }).finished.catch(() => {}); },
  };
  return c;
}
