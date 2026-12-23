import { ZAPAS, GORRAS, CALMA, $, $$ } from './tienda.js';
import './pie.js';
import { tarjeta, viajes } from './vitrina.js';
import { dondeEstaba, botonVolver } from './volver.js';
const lista = $('#lista'), chips = $('#chips'), ORDEN = { '': 'Ordenar por precio', menor: 'De menor a mayor', mayor: 'De mayor a menor' };
const estado = () => { const q = new URLSearchParams(location.search); return { ver: q.get('ver') === 'gorras' ? 'gorras' : 'zapatillas', de: q.get('de') || '', orden: q.get('orden') in ORDEN ? q.get('orden') : '' }; };
const url = e => { const q = new URLSearchParams(); if (e.ver === 'gorras') q.set('ver', 'gorras'); if (e.de) q.set('de', e.de); if (e.orden) q.set('orden', e.orden); return 'catalogo.html' + (q.size ? '?' + q : ''); };
function pintar() {
  const e = estado(), G = e.ver === 'gorras', todo = G ? GORRAS : ZAPAS, clave = p => G ? p.nombre : p.marca; // las gorras son todas de la misma marca: se filtran por modelo
  const ops = [...new Set(todo.map(clave))]; let l = ops.includes(e.de) ? todo.filter(p => clave(p) === e.de) : todo; if (e.orden) l = [...l].sort((a, b) => (a.precio - b.precio) * (e.orden === 'menor' ? 1 : -1));
  document.body.classList.toggle('g', G); document.title = `${G ? 'Gorras' : 'Zapatillas'} de Moykey Shop`; $('#h1').textContent = G ? 'Gorras' : 'Zapatillas';
  $$('[data-cat]').forEach(a => a.dataset.cat === e.ver ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  chips.innerHTML = ['', ...ops].map(o => `<button class="chip" data-de="${o}" aria-pressed="${o === (ops.includes(e.de) ? e.de : '')}">${o || 'Todas'}</button>`).join('');
  $('#orden').textContent = ORDEN[e.orden]; $('#orden').setAttribute('aria-pressed', !!e.orden);
  $('#cuantos').textContent = `${l.length} productos`; lista.innerHTML = l.map(tarjeta).join('');
}
// los productos que siguen se corren a su lugar nuevo; los demás se funden
async function cambiar(e, nueva) {
  const foco = document.activeElement?.dataset?.de, y = chips.scrollLeft, hacer = () => { history[nueva ? 'pushState' : 'replaceState'](null, '', url(e)); pintar(); chips.scrollLeft = nueva ? 0 : y; if (foco !== undefined) $$('.chip', chips).find(c => c.dataset.de === foco)?.focus({ preventScroll: true }); };
  if (CALMA || !document.startViewTransition) return hacer();
  const nombrar = v => $$('li', lista).forEach(li => { li.style.viewTransitionName = v ? 'v-' + li.dataset.id : ''; });
  if (!nueva) nombrar(1); const t = document.startViewTransition(() => { hacer(); if (!nueva) nombrar(1); }); t.ready.catch(() => {}); await t.finished.catch(() => {}); nombrar(0);
}
chips.onclick = e => { const b = e.target.closest('.chip'); if (b) cambiar({ ...estado(), de: b.dataset.de }); };
$('#orden').onclick = () => { const e = estado(); cambiar({ ...e, orden: { '': 'menor', menor: 'mayor', mayor: '' }[e.orden] }); };
$$('[data-cat]').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (estado().ver !== a.dataset.cat) cambiar({ ver: a.dataset.cat, de: '', orden: '' }, true); scrollTo({ top: 0, behavior: CALMA ? 'instant' : 'smooth' }); }));
addEventListener('popstate', pintar);
pintar(); viajes(lista); dondeEstaba(); botonVolver($('#volver'), ['index.html']);
