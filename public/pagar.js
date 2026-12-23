import { $, $$, pesos, de, foto, nombre, enCarrito } from './tienda.js';
import './pie.js';
import { botonVolver } from './volver.js';
botonVolver($('#volver'));
const f = $('#pago'), envio = () => f.entrega.value === 'envio';
function resumen() {
  const c = enCarrito(), total = c.reduce((s, i) => s + i.n * de(i.id).precio, 0);
  $('#items').innerHTML = c.map(i => { const p = de(i.id); return `<li><img src="${foto(i.id)}" alt=""><div><b>${nombre(p)}</b>${i.talle === 'único' ? 'Talle único' : 'Talle ' + i.talle}${i.n > 1 ? `, ${i.n} unidades` : ''}</div><strong>${pesos(p.precio * i.n)}</strong></li>`; }).join('') || '<li style="display:block">Tu carrito está vacío.</li>';
  $('#total').textContent = pesos(total); $('#pagarYa').textContent = c.length ? `Pagar ${pesos(total)}` : 'Pagar';
}
resumen(); document.addEventListener('carrito', resumen); $('#cp').addEventListener('click', e => { e.preventDefault(); $('#carrito').close(); });
f.addEventListener('change', e => { if (e.target.name === 'entrega') $$('[data-envio]').forEach(l => { l.hidden = !envio(); }); });
const falta = i => { const v = i.value.trim(); if (i.closest('[hidden]')) return ''; if (!v) return 'Completá este dato.'; if (i.type === 'email' && !i.validity.valid) return 'Revisá el mail, le falta algo.'; if (i.type === 'tel' && v.replace(/\D/g, '').length < 8) return 'Revisá el teléfono, le faltan números.'; return ''; };
const revisar = i => { const m = falta(i); i.setAttribute('aria-invalid', !!m); i.nextElementSibling.textContent = m; return !m; };
f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') revisar(e.target); });
f.onsubmit = e => {
  e.preventDefault(); if (!enCarrito().length) { $('#listo').textContent = 'Primero agregá algo al carrito.'; return; }
  const mal = $$('.campo input', f).filter(i => !revisar(i)); if (mal[0]) { $('#listo').textContent = ''; mal[0].focus(); return; }
  // acá se conecta el medio de pago que elija Moykey
  $('#listo').textContent = 'Es una demo: acá se abre el medio de pago. No se cobró nada.';
};
