// Textos de prueba: cuentan solo lo que se ve en la foto. Cuando Moykey mande los suyos, se cambian acá.
window.DETALLES = {
  naranja: { texto: 'La Air Max de siempre, en crudo con la franja naranja. Se le ve la cámara de aire en el talón.', puntos: { Caña: 'Baja', Cordones: 'Crudos', Suela: 'Blanca, con cámara de aire a la vista' } },
  jordan4: { texto: 'Cruda con verde y puntera gris. Tiene malla al costado, cámara de aire a la vista y la suela color caramelo en las puntas.', puntos: { Caña: 'Media', Cordones: 'Crudos', Suela: 'Blanca, verde y caramelo, con cámara de aire a la vista' } },
  marron: { texto: 'Mezcla azul, ocre, negro y blanco, con la pipa grande al revés y “AIR” escrito en la suela.', puntos: { Caña: 'Baja', Cordones: 'Blancos', Suela: 'Color crema' } },
  jordan1: { texto: 'Blanca y negra con el talón rojo. Las alas van en el costado, arriba, y el acolchado del tobillo es verde bien clarito.', puntos: { Caña: 'Media', Cordones: 'Negros', Suela: 'Blanca y negra' } },
  lima: { texto: 'Lima de punta a punta, con la pipa negra. La suela tiene un arco abierto en el medio que la hace inconfundible.', puntos: { Caña: 'Baja', Cordones: 'Lima', Suela: 'Blanca y negra, con arco' } },
  puma: { texto: 'Toda blanca y lisa, con el costado perforado y el logo chiquito en negro. Va con todo.', puntos: { Caña: 'Baja', Cordones: 'Blancos', Suela: 'Blanca' } },
  asfalto: { texto: 'Blanca con petróleo y detalles naranjas. Suela ancha y bien marcada, y una tira naranja en la lengüeta para calzarla.', puntos: { Caña: 'Baja', Cordones: 'Blancos', Suela: 'Blanca, ancha' } },
  bordo: { texto: 'Bordó con la raya blanca al costado y las costuras a la vista. La clásica para usar todos los días.', puntos: { Caña: 'Baja', Cordones: 'Claros', Suela: 'Blanca' } },
  oliva: { texto: 'Verde y blanca, con textura peludita en todo el cuerpo y la pipa marcada con dos líneas.', puntos: { Caña: 'Baja', Cordones: 'Verdes', Suela: 'Blanca y verde' } },
  airforce: { texto: 'De un solo color, con capas superpuestas, una tira arriba y “AIR” marcado dos veces en la suela.', puntos: { Caña: 'Baja, con tira', Cordones: 'Blancos', Suela: 'Alta, del mismo color' } },
};
{
  const LINEA = { 'Club Futura': 'La de todos los días, con el logo bordado al frente.', 'Club Swoosh': 'Con la pipa bordada al frente, sin nada más.', 'Pro Futura': 'Copa alta y visera plana, con el logo grande.', 'Rise Futura': 'Copa alta y cerrada atrás: calza sin ajustar nada. Tiene logo adelante y atrás.', 'Fly ADV': 'Liviana, con el frente microperforado para que respire.', 'Club Metal': 'Lisa, con una pipa chiquita metálica al frente.', 'ADV Club Tenis': 'Curva y simple, con la pipa bordada.' };
  const plana = d => !d.tipo || d.tipo === 'plana';
  for (const p of window.GORRAS) DETALLES[p.id] = { texto: p.nombre === 'Rise Futura' && !p.d.atras ? 'Copa alta y cerrada atrás: calza sin ajustar nada.' : LINEA[p.nombre], puntos: { Visera: plana(p.d) ? 'Plana' : 'Curva', Cierre: p.d.cerrada ? 'Elastizada' : plana(p.d) ? 'Broche' : 'Hebilla', Talle: p.calce || 'Único, ajustable atrás' } };
}
