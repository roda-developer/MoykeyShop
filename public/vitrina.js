// Lo que comparten el catálogo y el detalle: cada producto en su estante, y el viaje de la foto entre páginas
import { $, foto, nombre, pesos } from './tienda.js';
export const tarjeta = (p, i = 0) => `<li data-id="${p.id}"><a class="prod" href="producto.html?id=${p.id}"><span class="z"><b><img src="${foto(p.id)}" alt="" ${i > 7 ? 'loading="lazy"' : ''} draggable="false"><img class="so" src="${foto(p.id).replace('/p/', '/s/')}" alt="" ${i > 7 ? 'loading="lazy"' : ''}></b></span><span class="est"></span><span class="i"><b>${nombre(p)}</b><span>${p.color}</span><strong>${pesos(p.precio)}</strong></span></a></li>`;
const idDe = u => u && new URL(u).searchParams.get('id');
export function viajes(lista) {
  const limpiar = () => document.querySelectorAll('[data-viaja]').forEach(e => { e.style.viewTransitionName = ''; delete e.dataset.viaja; });
  const viaja = e => { limpiar(); document.querySelectorAll('.una img').forEach(i => { i.style.viewTransitionName = 'none'; }); e.style.viewTransitionName = 'prod'; e.dataset.viaja = 1; };
  lista.addEventListener('click', e => { const a = e.target.closest('.prod'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) viaja($('img', a)); });
  // al volver, la foto regresa a su estante
  addEventListener('pagereveal', async e => { if (!e.viewTransition) return; e.viewTransition.ready.catch(() => {}); const id = idDe(window.navigation?.activation?.from?.url), img = id && $(`[data-id="${id}"] .z img`, lista); if (!img || $('.una')) return; const r = img.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) viaja(img); await e.viewTransition.finished.catch(() => {}); limpiar(); });
  addEventListener('pageshow', e => { if (e.persisted) { limpiar(); document.querySelectorAll('.una img').forEach(i => { i.style.viewTransitionName = ''; }); } });
}
