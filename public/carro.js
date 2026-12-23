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
const BRAZO = `<g class="c-brazo" stroke-linecap="round" stroke-linejoin="round">
<path d="M430 2060Q900 2010 1296 1650L1430 1800Q1290 1960 1130 2064L1132 2100L1076 2098Q960 2170 850 2210L842 2246L786 2232Q640 2290 480 2300Q330 2300 300 2180Z" fill="${PIEL}" ${L}/>
<path d="M330 2240Q400 2290 480 2289Q640 2280 786 2222L836 2234L844 2202Q960 2160 1074 2088L1122 2090L1122 2058Q1290 1950 1416 1800L1380 1762Q1300 1860 1180 1936L1176 1976L1120 1974Q980 2066 830 2110L820 2150L766 2130Q600 2180 440 2180Z" fill="${SOMBRA}"/>
<path d="M900 2040l44 -14l-20 34M1120 1900l40 -22l-14 38" fill="none" stroke="${NEGRO}" stroke-width="10"/>${mano(1440, 1690)}
<path d="M210 1496Q90 1520 44 1620Q-30 1790 -20 1960Q0 2120 96 2262Q240 2376 420 2392Q520 2250 576 2070Q590 2020 540 1960Q440 1880 420 1740Q400 1560 330 1516Q270 1490 210 1496Z" fill="var(--remera)" ${L}/>
<path d="M-8 1980Q10 2120 104 2254Q240 2364 414 2380L462 2300Q420 2310 396 2290L380 2310Q250 2280 170 2196L150 2204Q40 2100 -8 1980ZM560 2050Q440 1980 408 1850Q420 2010 500 2110L470 2116L528 2170Q552 2110 562 2060Z" fill="var(--remera2)"/>
<path d="M130 2196Q260 2310 440 2320" fill="none" stroke="${NEGRO}" stroke-width="13"/>
<path d="M412 1700Q396 1880 548 1972Q450 1950 404 1860Q390 1790 412 1700ZM420 1900Q440 2010 512 2084Q400 2020 392 1910Z" fill="${NEGRO}"/><path d="M70 1850Q110 1960 200 2010M150 1800Q170 1850 214 1880" fill="none" stroke="${NEGRO}" stroke-width="13"/></g>`;
// el que maneja la camioneta de la portada: el mismo cuerpo, con las manos en el volante
export const CHOFER = { marco: '-190 30 2000 2230', cuerpo: `<g class="m-cuerpo">${REMERA}</g>`, detras: `${DETRAS}<path d="M1610 1720L2000 1900" stroke="${NEGRO}" stroke-width="110"/><g transform="translate(1590 1700) rotate(24)" fill="none"><ellipse rx="150" ry="390" stroke="${NEGRO}" stroke-width="104"/><ellipse rx="150" ry="390" stroke="#4a4e53" stroke-width="58"/><path d="M-130 0H130" stroke="${NEGRO}" stroke-width="70"/></g>` };
// su otro brazo va afuera de la ventana, apoyado en la puerta: mismo dibujo y misma escala, pero sin recortar
export const CODO = `<svg viewBox="-190 30 2000 2230" stroke-linecap="round" stroke-linejoin="round"><path d="M40 1990Q200 2230 520 2230Q860 2200 1120 2090L1290 2180L1310 1900L1000 1880L300 1860Z" fill="#000" opacity=".16"/>
<path d="M300 1880Q240 2060 330 2130Q480 2190 700 2130L716 2160L770 2112Q930 2060 1080 1990L1060 1780Q900 1850 700 1880Q560 1890 440 1840Z" fill="${PIEL}" ${L}/><path d="M330 2090Q480 2170 700 2110L722 2134L764 2094Q930 2040 1070 1976L1066 1900Q880 2000 660 2030Q480 2050 340 1990Z" fill="${SOMBRA}"/><path d="M800 1940l44 -16l-22 34M930 1890l42 -22l-16 38" fill="none" stroke="${NEGRO}" stroke-width="10"/>
<g class="dedos">${[1062, 1126, 1190, 1250].map((x, i) => `<rect x="${x}" y="${[1900, 1912, 1908, 1890][i]}" width="70" height="${[190, 214, 204, 170][i]}" rx="34" fill="${PIEL}" ${L}/><path d="M${x + 20} ${[2010, 2030, 2022, 1990][i]}q15 12 30 0" fill="none" stroke="${NEGRO}" stroke-width="10"/>`).join('')}</g>
<path d="M1030 1800Q1120 1740 1230 1776Q1330 1820 1322 1950Q1310 1990 1262 1980Q1160 2010 1070 1990Q1040 1980 1040 1950Z" fill="${PIEL}" ${L}/><path d="M1110 1990v-34M1180 1996v-36M1248 1984v-30" stroke="${NEGRO}" stroke-width="11"/>
<path d="M214 1490Q90 1510 40 1630Q-24 1800 0 1960Q20 2070 110 2130Q300 2210 480 2130Q540 2000 520 1880Q450 1770 410 1640Q340 1486 214 1490Z" fill="var(--remera)" ${L}/><path d="M10 1950Q30 2060 116 2118Q300 2196 472 2118Q500 2060 510 1990Q470 2060 380 2064Q160 2080 10 1950Z" fill="var(--remera2)"/><path d="M60 2020Q240 2150 486 2060M90 1790Q120 1880 200 1920M180 1720Q200 1780 250 1810" fill="none" stroke="${NEGRO}" stroke-width="13"/></svg>`;
const DELANTE = `<g class="c-carro" stroke-linecap="round" stroke-linejoin="round">
<path d="M1700 1840L1930 2930L3930 2880L4200 1960Z" fill="#0b0b0d" opacity=".16"/>${rejilla(.45, 7, 3)}${tubo('M1700 1840L4200 1960', 34)}
<g class="c-pila"></g>
${rejilla(.9, 7, 3)}${tubo('M1700 1880L1930 2930L3930 2880L4200 1990')}${tubo('M1930 2930L1800 3400H3900', 44)}${tubo('M3560 2890L3760 3400', 44)}${rueda(1900)}${rueda(3780)}
${tubo('M1690 1880L4200 1996', 52)}<path d="M2230 2965L3330 2945L3310 3310L2210 3310Z" fill="#c3202a" stroke="${NEGRO}" stroke-width="22"/><image href="comun/img/logo.svg" x="2300" y="2985" width="940" height="290"/>
${tubo('M1700 1870L1470 1660', 52)}<path d="M1600 1780L1370 1570" stroke="${NEGRO}" stroke-width="124"/><path d="M1600 1780L1370 1570" stroke="#c3202a" stroke-width="84"/></g>
${BRAZO}`;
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
