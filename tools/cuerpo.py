"""Pasa a vector la ropa del mono del logo (fotos-origen/moykey-mono-celeste.jpg) para el carro del carrito.
Deja public/comun/cuerpo.js. Los brazos se sacan: los dibuja carro.js, agarrados de la manija."""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from skimage.measure import find_contours, approximate_polygon
from skimage.draw import polygon
Z, X0, Y0 = 4, 350, 690
im = Image.open('fotos-origen/moykey-mono-celeste.jpg').convert('RGB').crop((X0, Y0, 750, 1215))
a = np.asarray(im.resize((im.width * Z, im.height * Z), Image.BICUBIC)).astype(float); H, W = a.shape[:2]
PAL = {'negro': (0, 0, 0), 'jean': (51, 51, 51), 'jean2': (36, 36, 36), 'blanco': (255, 255, 255), 'gris': (200, 200, 200), 'gris2': (176, 176, 176), 'azul': (49, 48, 118), 'rojo': (254, 0, 0), 'rem': (0, 174, 240), 'rem2': (8, 148, 204), 'piel': (139, 111, 62), 'piel2': (92, 60, 8)}
N = list(PAL); L = np.argmin(np.stack([((a - np.array(PAL[n])) ** 2).sum(2) for n in N]), 0)
# los bordes suavizados dan colores falsos: solo valen las manchas con cuerpo, y el resto toma el color de al lado
S = nd.generate_binary_structure(2, 1); firme = np.full(L.shape, -1)
for i in range(len(N)): firme[nd.binary_opening(L == i, S, iterations=5 if N[i] in ('jean2', 'gris', 'gris2', 'azul', 'piel', 'piel2', 'jean') else 3)] = i
d, (iy, ix) = nd.distance_transform_edt(firme < 0, return_indices=True); F = firme[iy, ix]; lum = a.max(2); F[lum < 22] = 0
F[(L == 0)] = 0
def pto(x, y): return ((x / 2 + 350 - X0) * Z, (y / 2 + 600 - Y0) * Z)  # del recorte de referencia (x2) a esta grilla
def zona(ps): m = np.zeros((H, W), bool); q = [pto(*p) for p in ps]; r, c = polygon([p[1] for p in q], [p[0] for p in q], (H, W)); m[r, c] = 1; return m
manga = zona([(100, 180), (300, 180), (318, 260), (345, 330), (338, 572), (300, 640), (100, 700)]) | zona([(611, 225), (900, 200), (900, 720), (664, 720), (664, 640), (640, 440)])
grupos = {k: [] for k in ('short', 'izq', 'der')}
def camino(m, tol=.9):
    m = nd.gaussian_filter(np.pad(m, 4).astype(float), 1.6); o = ''
    for c in find_contours(m, .5):
        p = approximate_polygon(c - 4, tol)[:-1]
        if len(p) < 4: continue
        q = [((x / Z + X0) * 4.444 - 2117, (y / Z + Y0) * 4.444 - 1646) for y, x in p]; n = len(q); f = lambda t: f'{t[0]:.0f} {t[1]:.0f}'; mid = lambda i: ((q[i][0] + q[(i + 1) % n][0]) / 2, (q[i][1] + q[(i + 1) % n][1]) / 2)
        o += 'M' + f(mid(n - 1)) + ''.join(('Q' + f(q[i]) + ' ' + f(mid(i))) for i in range(n)) + 'Z'
    return o
for i, n in enumerate(N):
    if n in ('negro', 'piel', 'piel2'): continue
    m = F == i
    if n in ('rem', 'rem2'): m &= ~manga
    lab, k = nd.label(m)
    for j, sl in enumerate(nd.find_objects(lab), 1):
        c = lab[sl] == j
        if c.sum() < 160: continue
        y0, x0, y1, x1 = sl[0].start, sl[1].start, sl[0].stop, sl[1].stop
        if y0 == 0 or x0 == 0 or x1 == W: continue  # las letras del logo se salen del recorte
        r = lab == j; cy, cx = nd.center_of_mass(r); lx, ly = (cx / Z + X0 - 350) * 2, (cy / Z + Y0 - 600) * 2
        if n in ('rem', 'rem2'): g = 'remera'
        elif n in ('jean', 'jean2') or ly < 905: g = 'short'
        else: g = 'izq' if lx < 417 else 'der'
        if g == 'remera' or ly < 560 or lx > 775 or (g == 'short' and lx > 630 and ly > 890) or (n != 'azul' and 365 < lx < 470 and ly > 1130 and c.sum() < 2500): continue  # la remera y las mangas las dibuja carro.js
        grupos[g].append((n, r))
VAR = {'jean': 'var(--jean,#333)', 'jean2': 'var(--jean2,#242424)', 'rem': 'var(--remera)', 'rem2': 'var(--remera2)', 'blanco': '#fff', 'gris': '#c8c8c8', 'gris2': '#b0b0b0', 'azul': '#313076', 'rojo': '#fe0000'}
out = {}
for g, l in grupos.items():
    u = np.any([r for _, r in l], 0); s = nd.distance_transform_edt(~u) < 20; s = nd.distance_transform_edt(s) > 20; s = nd.binary_fill_holes(s | u); s = nd.distance_transform_edt(~s) < 9
    t = f'<path fill="#0b0b0d" d="{camino(s, 1.2)}"/>'
    for n in VAR:
        m = [r for q, r in l if q == n]
        if m: t += f'<path fill="{VAR[n]}" fill-rule="evenodd" d="{camino(np.any(m, 0))}"/>'
    out[g] = t; print(g, len(l), len(t))
open('public/comun/cuerpo.js', 'w', encoding='utf8', newline='\n').write('// La ropa del mono del logo, pasada a vector con tools/cuerpo.py. No editar a mano\nexport const ROPA = {\n' + ''.join(f"  {k}: '{v}',\n" for k, v in out.items()) + '};\n')
