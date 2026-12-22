// Saca la foto de frente y las texturas de cada gorra 3D con Chrome sin ventana.
// Uso: node tools/fotos-gorras.mjs [id ...]   (sin ids: todas)
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public'), ids = process.argv.slice(2), T0 = Date.now();
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(f => fs.existsSync(f));
const PAG = `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=swap" rel="stylesheet"><script src="/gorras.js"></script><script type=module>
import { crearEstudio, crearGorra, FOTO } from '/gorra3d.js';
const sube = (f, b) => fetch('/subir/' + f, { method: 'POST', body: b }), blob = (c, q) => new Promise(r => c.toBlob(r, 'image/webp', q)), ids = ${JSON.stringify(ids)};
try {
  await document.fonts.load('800 100px Archivo');
  const c = document.createElement('canvas'), e = crearEstudio(c), L = 1600; e.medir(L, L, FOTO.escala);
  for (const g of GORRAS) { if (ids.length && !ids.includes(g.id)) continue;
    const m = crearGorra(g.d, e.max); e.poner(m); const p = e.piso(); e.dibujar();
    const f = Object.assign(document.createElement('canvas'), { width: FOTO.w, height: FOTO.h }); f.getContext('2d').drawImage(c, (FOTO.w - L) / 2, FOTO.base - p * FOTO.escala - L / 2);
    await sube('img/' + g.id + '.webp', await blob(f, .9));
    const h = Object.assign(document.createElement('canvas'), { width: 420, height: 345 }), hx = h.getContext('2d'); hx.drawImage(await createImageBitmap(f, { resizeWidth: 420, resizeHeight: 345, resizeQuality: 'high' }), 0, 0); await sube('img/' + g.id + '-s.webp', await blob(h, .88));
    for (const [k, t] of Object.entries(m.userData.tex)) await sube('img/3d/' + g.id + '-' + k + '.webp', await blob(t.image, k.endsWith('r') ? .3 : .72));
  }
  await sube('fin', '');
} catch (x) { await sube('error', String(x.stack || x)); }
</script>`;
const TIPO = { '.js': 'text/javascript', '.css': 'text/css' }; let ch; const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'gorras-'));
const cerrar = n => { ch.kill(); srv.close(); srv.closeAllConnections(); setTimeout(() => { try { fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} process.exit(n); }, 600); };
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  if (q.method === 'POST') { const b = []; q.on('data', x => b.push(x)).on('end', () => { r.end('ok'); const f = u.slice(7), d = Buffer.concat(b);
    if (f === 'fin') { console.log('listo', ((Date.now() - T0) / 1e3).toFixed(0) + 's'); return cerrar(0); } if (f === 'error') { console.error(d.toString()); return cerrar(1); }
    if (/^img\/(3d\/)?g-[\w-]+\.webp$/.test(f)) { fs.writeFileSync(path.join(PUB, f), d); console.log(f, (d.length / 1024 | 0) + ' KB'); } }); return; }
  if (u === '/') { r.setHeader('Content-Type', 'text/html'); return r.end(PAG); }
  const f = path.join(PUB, u); if (!f.startsWith(PUB)) { r.statusCode = 403; return r.end(); }
  fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end(); } r.setHeader('Content-Type', TIPO[path.extname(f)] || 'application/octet-stream'); r.end(d); });
}).listen(0, '127.0.0.1', () => { ch = spawn(CHROME, ['--headless=new', '--no-first-run', '--user-data-dir=' + perfil, '--ignore-gpu-blocklist', `http://127.0.0.1:${srv.address().port}/`], { stdio: 'ignore' }); });
setTimeout(() => { console.error('tardó demasiado'); cerrar(1); }, 110e3);
