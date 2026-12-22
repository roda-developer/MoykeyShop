// Gorras Nike: modelos de la línea oficial (nike.com, dic 2026) recreados en 3D. Precios de prueba.
// "d" describe el modelo. Si cambiás algo de "d", corré: node tools/fotos-gorras.mjs [id]
{
const futura = (color, k = 1.12) => ({ nike: 'futura', k, color }), swoosh = (color, k = 1) => ({ nike: 'swoosh', k, color }), metal = c => ({ nike: 'swoosh', k: .5, color: c, metal: 1 });
const g = (id, nombre, color, precio, d, calce) => ({ id: 'g-' + id, nombre, marca: 'Nike', color, precio, d, calce });
const lavado = 'rgba(255,255,255,.2)';
window.GORRAS = [
  g('club-oliva', 'Club Futura', 'Verde oliva', 52000, { tipo: 'curva', color: '#565a41', hilo: lavado, logo: futura('#f7f7f4') }),
  g('swoosh-violeta', 'Club Swoosh', 'Blanca y violeta', 56000, { tipo: 'curva', alto: 1.14, color: '#e9e8e8', visera: '#7a4fc4', boton: '#7a4fc4', hilo: 'rgba(120,115,130,.4)', logo: swoosh('#5b32a8') }),
  g('pro-negra', 'Pro Futura', 'Negra', 64000, { color: '#18181a', logo: futura('#f7f7f7', 1.25) }),
  g('rise-roja', 'Rise Futura', 'Roja y antracita', 68000, { cerrada: 1, tipo: 'curva', alto: 1.22, curva: .3, color: '#b3121d', visera: '#26272b', boton: '#26272b', logo: futura('#ffffff', 1.22), atras: futura('#ffffff', .5) }, 'M/L, elastizada'),
  g('fly-celeste', 'Fly ADV', 'Celeste', 66000, { tipo: 'fly', color: '#2f8f98', frente: '#6d9bb0', visera: '#6d9bb0', logo: swoosh('#dfe6ea', .92), logoY: .36 }),
  g('club-negra', 'Club Futura', 'Negra', 52000, { tipo: 'curva', color: '#1a1a1c', logo: futura('#f7f7f7') }),
  g('club-khaki', 'Club Futura', 'Khaki', 52000, { tipo: 'curva', color: '#b39a72', hilo: 'rgba(80,60,30,.35)', logo: futura('#ffffff') }),
  g('metal-verde', 'Club Metal', 'Verde bosque', 58000, { tipo: 'curva', alto: 1.14, color: '#2c4638', logo: metal('#d9dcdb') }),
  g('club-marino', 'Club Futura', 'Azul marino', 52000, { tipo: 'curva', color: '#1c2745', hilo: lavado, logo: futura('#f7f7f7') }),
  g('club-blanca', 'Club Futura', 'Blanca', 52000, { tipo: 'curva', color: '#ecebea', hilo: 'rgba(110,105,110,.4)', logo: futura('#161616') }),
  g('metal-bordo', 'Club Metal', 'Bordó', 58000, { tipo: 'curva', alto: 1.14, color: '#6e2a38', logo: metal('#e0c58a') }),
  g('tenis-violeta', 'ADV Club Tenis', 'Violeta', 62000, { tipo: 'curva', color: '#5a3aa0', logo: swoosh('#ffffff', .85) }),
  g('fly-negra', 'Fly ADV', 'Negra', 66000, { tipo: 'fly', color: '#141416', frente: '#1d1d20', visera: '#1d1d20', logo: swoosh('#e8eaeb', .92), logoY: .36 }),
  g('club-roja', 'Club Futura', 'Roja', 52000, { tipo: 'curva', color: '#b5161f', logo: futura('#ffffff') }),
  g('tenis-blanca', 'ADV Club Tenis', 'Blanca', 62000, { tipo: 'curva', color: '#ecebea', hilo: 'rgba(110,105,110,.35)', logo: swoosh('#1a1a1c', .85) }),
  g('pro-royal', 'Pro Futura', 'Azul royal', 64000, { color: '#1c46b0', logo: futura('#ffffff', 1.25) }),
  g('club-gris', 'Club Futura', 'Gris', 52000, { tipo: 'curva', color: '#8d8f94', logo: futura('#ffffff') }),
  g('rise-negra', 'Rise Futura', 'Negra', 68000, { cerrada: 1, tipo: 'curva', alto: 1.22, curva: .3, color: '#19191b', logo: futura('#ffffff', 1.22), atras: futura('#ffffff', .5) }, 'M/L, elastizada'),
  g('fly-roja', 'Fly ADV', 'Coral', 66000, { tipo: 'fly', color: '#9c2f2c', frente: '#d9544a', visera: '#d9544a', logo: swoosh('#ffffff', .92), logoY: .36 }),
  g('metal-arena', 'Club Metal', 'Arena', 58000, { tipo: 'curva', alto: 1.14, color: '#c4b295', hilo: 'rgba(90,70,40,.35)', logo: metal('#6f6f70') }),
  g('swoosh-gris', 'Club Swoosh', 'Gris y negra', 56000, { tipo: 'curva', alto: 1.14, color: '#a9abae', visera: '#202124', boton: '#202124', logo: swoosh('#17181a') }),
];
}
