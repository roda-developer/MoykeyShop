// Botón "Volver": lleva a la página anterior y la deja en el mismo lugar donde estabas
const pagina = u => new URL(u, location.href).pathname.split('/').pop() || 'index.html', guarda = sessionStorage;
const clave = () => 'lugar:' + pagina(location.href) + location.search, leer = k => { try { return guarda.getItem(k); } catch { return null; } }, anotar = (k, v) => { try { guarda.setItem(k, v); } catch {} };
const vitrinas = ['index.html', 'catalogo.html'], quieta = y => scrollTo({ top: y, behavior: 'instant' });

addEventListener('pagehide', () => { anotar(clave(), Math.round(scrollY)); if (vitrinas.includes(pagina(location.href))) anotar('ultima', pagina(location.href) + location.search); });

// se vuelve con el botón de la página o con el del navegador. Hay que llamarla cuando el contenido ya está puesto
export function dondeEstaba() {
  const vuelve = leer('vuelve') || performance.getEntriesByType('navigation')[0]?.type === 'back_forward', y = +leer(clave()); try { guarda.removeItem('vuelve'); } catch {}
  if (!vuelve || !y) return; quieta(y);
  // al terminar de cargar las letras la página puede cambiar de alto: se corrige una vez, salvo que ya la estén moviendo
  let mueve = false; const si = () => { mueve = true; }; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, si, { once: true, passive: true });
  addEventListener('load', () => { if (!mueve && Math.abs(scrollY - y) > 2) quieta(y); }, { once: true });
}

// destinos: a qué páginas puede volver este botón; si no hay ninguna antes, usa el link
export function botonVolver(a, destinos = vitrinas) {
  const u = leer('ultima'); if (u && destinos.includes(pagina(u))) a.href = u;
  a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; const n = window.navigation, antes = n?.entries?.().slice(0, n.currentEntry.index).findLast(x => x.url && destinos.includes(pagina(x.url)));
    if (antes) { e.preventDefault(); n.traverseTo(antes.key).finished?.catch(() => {}); } else if (leer('ultima')) anotar('vuelve', 1);
  });
}
