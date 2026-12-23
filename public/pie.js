// Pie de catálogo, producto y pagar: la persiana con las redes en grafiti y el mono que las señala
import { $, $$, CALMA } from './tienda.js';
import { ponerMono } from './comun/mono.js';
import { chapa } from './chapa.js';
import { reja } from './sonido.js';
const PIEL = '#7d6437', SOMBRA = '#4a3112', f = 'fill="none" stroke="#0b0b0d" stroke-width="11"', HX = 945, HY = 1660; // HX, HY: el hombro
const dedo = (x, y, w) => `<rect class="L" x="${x}" y="${y}" width="${w}" height="70" rx="35" fill="${PIEL}"/>`;
// dibujado apuntando a la derecha: se gira desde el hombro hacia la red que toca
const BRAZO = `<g transform="translate(${HX} ${HY})"><g class="m-senal" stroke-linejoin="round" stroke-linecap="round">
<path class="L" fill="${PIEL}" d="M300 -116Q540 -122 800 -88L812 92Q560 134 300 126Z"/><path fill="${SOMBRA}" d="M300 62Q560 84 806 34L810 84Q560 124 300 116Z"/><path ${f} d="M520 -34l44 14l-34 18M660 -26l42 16l-32 14"/>
${dedo(950, -116, 372)}<path ${f} d="M1120 -104q-12 22 0 44M1276 -98q24 16 4 38"/>
<path class="L" fill="${PIEL}" d="M786 -92Q850 -142 950 -122Q1010 -112 1016 -50L1010 110Q960 150 890 142Q820 132 792 92Z"/>
${dedo(916, -42, 158)}${dedo(908, 24, 158)}${dedo(892, 86, 146)}
<path class="L" fill="${PIEL}" d="M828 -76Q880 -96 930 -62L1010 -16Q1040 10 1016 36Q990 54 950 36L860 2"/>
<path class="L" fill="var(--remera)" d="M-120 -140Q40 -196 200 -176Q330 -166 404 -150Q440 0 398 166Q250 206 90 190Q-50 170 -110 70Z"/><path fill="var(--remera2)" d="M-100 74Q120 130 420 60Q418 112 392 156Q250 196 90 180Q-40 162 -100 74Z"/><path ${f} d="M352 -154Q386 0 350 168M60 -60Q120 -30 200 -36M90 40Q150 56 220 40"/></g></g>`;
const pie = $('footer'); pie.className = 'pie-reja';
pie.innerHTML = `<div class="mono-caja senala" id="senala"></div><nav aria-label="Redes de Moykey"><p class="graf seguinos">Seguinos</p>
<a class="graf ig" href="https://www.instagram.com/moykey_shop/" target="_blank" rel="noopener" aria-label="Instagram, @moykey_shop"><svg viewBox="0 0 100 100"><path d="M30 10Q12 10 11 29Q8 50 11 72Q12 90 31 90Q52 93 72 90Q90 88 90 70Q93 50 90 29Q88 11 70 10Q50 7 30 10Z"/><path d="M50 30Q30 31 30 51Q31 70 51 70Q70 69 70 49Q68 30 50 30Z"/><path d="M73 26L74 27"/></svg><span>@moykey_shop</span></a>
<a class="graf wa" href="https://wa.me/c/5491122867880" target="_blank" rel="noopener" aria-label="WhatsApp Moreno Centro"><svg viewBox="0 0 100 100"><path d="M12 90L18 68Q6 44 22 24Q42 4 68 14Q94 28 90 56Q84 84 56 87Q44 88 33 82Z"/><path d="M36 31Q28 40 38 55Q50 71 64 71Q72 69 72 61L61 54L54 60Q46 56 43 47L48 41L43 31Z"/></svg><span>WhatsApp<small>Moreno Centro</small></span></a></nav>
<img class="firmado" src="comun/img/moykey-shop.webp" alt="Moykey Shop" loading="lazy" width="900" height="387"><div class="tablas" aria-hidden="true"></div><p class="aviso">Demo de Roda. Precios y textos de prueba.</p>`;
const caja = $('#senala'), m = ponerMono(caja, { marco: '-190 30 2450 2230', busto: true, brazo: BRAZO, titulo: 'El mono de Moykey señalando las redes' }), brazo = $('.m-senal', caja), redes = $$('a', pie);
const golpe = chapa($('.tablas', pie), pie, Math.ceil(pie.offsetHeight * 1.4 / parseFloat(getComputedStyle(pie).getPropertyValue('--tabla'))));
let cual = 0, encima = false, reloj = 0;
const blanco = () => { const r = redes[cual].firstElementChild.getBoundingClientRect(); return [r.left, r.top + r.height / 2]; };
function apuntar(i = cual) {
  cual = i; const r = caja.getBoundingClientRect(), k = r.width / 2450, [x, y] = blanco();
  const g = Math.atan2(y - r.top - (HY - 100) * k, x - r.left - (HX + 190) * k) * 180 / Math.PI; // el índice va un poco más arriba que el eje del brazo
  brazo.style.transform = `rotate(${Math.max(-70, Math.min(16, g)).toFixed(1)}deg)`; m.despertar();
}
m.fijo = blanco; apuntar(); addEventListener('resize', () => apuntar()); document.fonts?.ready.then(() => apuntar());
redes.forEach((a, i) => { const va = () => { encima = true; apuntar(i); }, deja = () => { encima = false; }; a.addEventListener('pointerenter', va); a.addEventListener('focus', va); a.addEventListener('pointerleave', deja); a.addEventListener('blur', deja); });
// mientras se lo ve, va señalando una y otra
new IntersectionObserver(([e]) => { clearInterval(reloj); if (!e.isIntersecting) return; apuntar(); if (!CALMA) reloj = setInterval(() => { if (!encima && !document.hidden) apuntar((cual + 1) % redes.length); }, 2600); }, { threshold: .3 }).observe(pie);
pie.addEventListener('click', e => { if (e.target.closest('a')) return; const r = pie.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; golpe(y / 1.4, 1.7); reja(y); m.risa(); });
