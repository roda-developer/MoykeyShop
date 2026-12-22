"""Toma fotos-origen/recorte/*.png, apoya la suela horizontal y guarda public/img/<id>.webp (punta a la izquierda).
Uso: python -I tools/enderezar.py"""
import math, pathlib
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = pathlib.Path(__file__).resolve().parent.parent; W, H = 1400, 900
ESPEJAR = {'oliva', 'marron'}; SIN_CORDON = {'negra', 'jordan4'}
BORRAR = {'jordan4': [(1835, 2640, 3000, 5332), (1730, 2760, 3000, 5332)]}  # restos del fondo, en pixeles de la foto
# contorno a mano cuando el recorte automatico falla: (x0, y0, escala, puntos) sobre la foto original
CONTORNO = {'jordan1': (500, 1700, 2, [(556,45),(566,37),(590,37),(615,42),(640,57),(660,78),(672,97),(720,99),(770,95),(800,87),(820,82),(834,88),(858,115),(892,162),(918,196),(930,195),(944,208),(960,248),(982,308),(999,360),(1008,372),(1021,405),(1032,436),(1031,449),(1000,464),(900,503),(800,547),(700,584),(600,617),(500,649),(400,679),(330,692),(250,706),(190,727),(130,735),(108,730),(89,713),(89,707),(120,704),(94,694),(88,680),(92,664),(92,632),(97,612),(108,598),(170,565),(240,529),(312,498),(303,490),(316,466),(335,447),(357,440),(388,402),(432,370),(462,330),(486,296),(500,262),(515,240),(517,195),(525,150),(536,115),(546,70)])}
TEXTO = {'marron': (945, 777, 1202, 883)}  # texto que quedaria al reves al espejar
ANGULO = {}  # para corregir a mano, en grados
IDS = 'asfalto bordo lima naranja puma oliva jordan4 jordan1 marron airforce'.split()
def caja(im): return im.getchannel('A').point(lambda v: 255 * (v > 60)).getbbox()
def casco(p):
    p = sorted(set(map(tuple, p))); out = []
    for q in (p, p[::-1]):
        h = []
        for c in q:
            while len(h) > 1 and (h[-1][0]-h[-2][0])*(c[1]-h[-2][1]) - (h[-1][1]-h[-2][1])*(c[0]-h[-2][0]) <= 0: h.pop()
            h.append(c)
        out += h[:-1]
    return out
def angulo(im):
    a = np.array(im.getchannel('A')) > 128; cs = np.where(a.any(0))[0]
    pts = [(int(x), int(np.where(a[:, x])[0].max())) for x in cs] + [(int(x), int(np.where(a[:, x])[0].min())) for x in cs]
    h = casco(pts); cy = np.mean([q[1] for q in pts]); cx = np.mean([q[0] for q in pts]); best = (0, 0)
    for (x1, y1), (x2, y2) in zip(h, h[1:] + h[:1]):
        if x1 > x2: x1, y1, x2, y2 = x2, y2, x1, y1
        if x2 == x1 or y1 + (y2-y1)*(cx-x1)/(x2-x1) < cy: continue  # solo bordes de abajo
        best = max(best, (math.hypot(x2-x1, y2-y1), math.degrees(math.atan2(y2-y1, x2-x1))))
    return best[1]
def nivelar(im, g):
    """ajusta el giro hasta que taco y puntera toquen el estante a la misma altura"""
    chico = im.copy(); chico.thumbnail((700, 700))
    for _ in range(5):
        k = chico.rotate(g, expand=True, resample=Image.Resampling.BICUBIC); a = np.array(k.crop(caja(k)).getchannel('A')) > 128; w = a.shape[1]
        y = np.array([np.where(c)[0].max() if c.any() else 0 for c in a.T]); f0, f1, t0, t1 = int(w*.14), int(w*.42), int(w*.62), int(w*.95)
        xf, xt = f0+int(y[f0:f1].argmax()), t0+int(y[t0:t1].argmax()); g += math.degrees(math.atan2(int(y[xt])-int(y[xf]), xt-xf))
    return g
def f(n):
    im = Image.open(R/'fotos-origen'/'recorte'/(n+'.png')).convert('RGBA')
    if n in CONTORNO:
        x0, y0, k, pts = CONTORNO[n]; im = Image.open(R/'fotos-origen'/(n+'.jpg')).convert('RGBA'); m = Image.new('L', im.size)
        ImageDraw.Draw(m).polygon([(x0+x*k, y0+y*k) for x, y in pts], fill=255); im.putalpha(m.filter(ImageFilter.GaussianBlur(9)).point(lambda v: max(0, min(255, (v-128)*4))))
    for z in BORRAR.get(n, []): im.paste((0, 0, 0, 0), z)
    im = im.crop(caja(im))
    if n in ESPEJAR: im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    if n in SIN_CORDON:
        a = im.getchannel('A'); k = a.resize((a.width//4, a.height//4)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(11)).resize(a.size)
        im.putalpha(Image.fromarray(np.minimum(np.array(a), np.array(k)))); im = im.crop(caja(im))
    g = ANGULO.get(n) or nivelar(im, angulo(im)); im = im.rotate(g, expand=True, resample=Image.Resampling.BICUBIC); im = im.crop(caja(im))
    e = min(1330/im.width, 890/im.height); im = im.resize((round(im.width*e), round(im.height*e)), Image.Resampling.LANCZOS)
    c = Image.new('RGBA', (W, H)); c.alpha_composite(im, ((W-im.width)//2, H-im.height))
    if n in TEXTO: t = c.crop(TEXTO[n]).transpose(Image.Transpose.FLIP_LEFT_RIGHT); m = Image.new('L', t.size); ImageDraw.Draw(m).rectangle((16, 8, t.width-16, t.height-8), fill=255); c.paste(t, TEXTO[n][:2], m.filter(ImageFilter.GaussianBlur(6)))
    c.save(R/'public'/'img'/(n+'.webp'), quality=88)
    print(n, 'giro', round(g, 1), 'escala', round(e, 2))
with ThreadPoolExecutor(4) as ex: list(ex.map(f, IDS))
