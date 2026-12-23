import { botonVolver } from './volver.js';
import './pie.js';
import { ZAPAS, GORRAS, CALMA, $, $$, pesos, de, esGorra, foto, nombre, agregar } from './tienda.js';
import { tarjeta, viajes } from './vitrina.js';
const p = de(new URLSearchParams(location.search).get('id'));
if (!p) location.replace('catalogo.html'); else {
  const G = esGorra(p), cat = G ? 'catalogo.html?ver=gorras' : 'catalogo.html', D = window.DETALLES[p.id], F = $('#fotos');
  document.title = `${nombre(p)}, ${p.color}. Moykey Shop`; $(`[data-cat=${G ? 'gorras' : 'zapatillas'}]`).setAttribute('aria-current', 'page');
  $('#marca').textContent = p.marca; $('#nombre').textContent = p.nombre; $('#color').textContent = p.color; $('#precio').textContent = pesos(p.precio); $('#texto').textContent = D.texto;
  $('#volver').href = $('#todas').href = cat; botonVolver($('#volver')); $('#todas').textContent = G ? 'Ver todas las gorras' : 'Ver todas las zapatillas';
  $('#puntos').innerHTML = Object.entries({ Marca: p.marca, Color: p.color, ...D.puntos }).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  // zapatillas: la foto entera y tres acercamientos de esa misma foto. Gorras: cuatro vistas del modelo
  const vista = (n, alt) => `<li><img src="img/gorras/${p.id}-${n}.webp" width="900" height="900" loading="lazy" alt="${nombre(p)}, ${alt}"></li>`, cerca = (n, alt) => { const [x, y] = D.fotos[n]; return `<li class="de-cerca ${n}"><img src="${foto(p.id, true)}" style="--x:${x};--y:${y}" loading="lazy" alt="${nombre(p)}, detalle ${alt}"></li>`; };
  F.classList.toggle('g', G); F.innerHTML = `<li class="una"><b><img src="${foto(p.id)}" alt="${nombre(p)}, ${p.color}"><img class="so" src="${foto(p.id).replace('/p/', '/s/')}" alt=""></b></li>` + (G ? vista('tres', 'de tres cuartos') + vista('perfil', 'de perfil') + vista('atras', 'de atrás') : cerca('puntera', 'de la puntera') + cerca('talon', 'del talón') + cerca('costado', 'del costado'));
  const img = $('.una img', F), g = new Image(); g.src = foto(p.id, true); g.decode().then(() => { img.src = g.src; }).catch(() => {});
  // carrusel: se pasa con el dedo, con las flechas o tocando una miniatura
  const L = [...F.children], M = $('#minis'); let en = 0;
  const partes = G ? ['de frente', 'de tres cuartos', 'de perfil', 'de atrás'] : ['entera', 'la puntera', 'el talón', 'el costado'];
  M.innerHTML = L.map((l, n) => `<li><button class="${n ? l.className : ''}" aria-label="Ver foto ${n + 1}: ${partes[n]}">${n ? l.innerHTML.replace('-g.webp', '.webp').replace('loading="lazy"', '') : `<img src="${foto(p.id)}" alt="">`}</button></li>`).join(''); M.querySelectorAll('img').forEach(i => { i.alt = ''; });
  const B = [...M.querySelectorAll('button')], marcar = n => { en = n; B.forEach((b, k) => b.toggleAttribute('aria-current', k === n)); $('#ant').disabled = !n; $('#sig').disabled = n === L.length - 1; };
  const ir = n => { n = Math.max(0, Math.min(L.length - 1, n)); marcar(n); F.scrollTo({ left: n * F.clientWidth, behavior: CALMA ? 'instant' : 'smooth' }); };
  let fin; F.addEventListener('scroll', () => { clearTimeout(fin); fin = setTimeout(() => marcar(Math.round(F.scrollLeft / F.clientWidth)), 70); }, { passive: true });
  addEventListener('resize', () => F.scrollTo({ left: en * F.clientWidth, behavior: 'instant' }));
  $('#ant').onclick = () => ir(en - 1); $('#sig').onclick = () => ir(en + 1); B.forEach((b, n) => { b.onclick = () => ir(n); });
  F.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); ir(en + d); } }; marcar(0);
  $('#talles').innerHTML = G ? `<legend>Talle</legend><p>${p.calce || 'Único, ajustable atrás'}</p>` : '<legend>Talle</legend>' + window.TALLES.map(t => `<label><input type="radio" name="talle" value="${t}">${t}</label>`).join('');
  $('#talles').onchange = () => { $('#aviso').textContent = ''; };
  $('#compra').onsubmit = e => { e.preventDefault(); const t = G ? 'único' : $('#talles :checked')?.value, f = $('#talles'); if (!t) { $('#aviso').textContent = 'Elegí un talle primero.'; f.classList.remove('falta'); void f.offsetWidth; f.classList.add('falta'); return; } agregar(p.id, t, img); $('#aviso').textContent = 'Listo, ya está en tu carrito.'; };
  // primero las de la misma marca o modelo, después el resto
  const igual = q => G ? q.nombre === p.nombre : q.marca === p.marca, resto = (G ? GORRAS : ZAPAS).filter(q => q !== p);
  $('#otrasT').textContent = G ? 'Otras gorras' : 'Otras zapatillas'; $('#otras').classList.toggle('g', G); $('#lista').innerHTML = [...resto.filter(igual), ...resto.filter(q => !igual(q))].slice(0, 4).map(tarjeta).join(''); viajes($('#lista'));
}
