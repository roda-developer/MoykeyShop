"""Prepara las gorras: fotos-gorras/recorte/*.png -> public/img/g-<id>.webp (mismo tamano visual, apoyadas abajo).
Las variantes de color salen de las gorras lisas. Uso: python -I tools/gorras.py [id ...]"""
import pathlib, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = pathlib.Path(__file__).resolve().parent.parent; W, H = 1400, 1150
# id: (foto, espejar, giro, color de tenido o None)
G = {'amarilla': ('amarilla', 0, 0, None), 'blanca': ('blanca', 0, 0, None), 'roja': ('blanca', 0, 0, (196, 26, 34)), 'negra': ('blanca', 0, 0, (44, 43, 48)),
     'denim': ('denim', 0, 0, None), 'lavada': ('lavada', 1, 0, None), 'lino': ('lino', 0, 18, None), 'trucker': ('trucker', 0, -10, None), 'ny': ('ny', 0, 0, None),
     'malla': ('malla', 0, 8, None), 'celeste': ('malla', 0, 8, (92, 158, 214)), 'nyverde': ('nyverde', 0, 0, None)}
def caja(im): return im.getchannel('A').point(lambda v: 255 * (v > 60)).getbbox()
def rellenar(m):
    """tapa huecos internos: lo que no se alcanza desde el borde es parte de la gorra"""
    g = Image.new('L', (m.width+2, m.height+2)); g.paste(m.point(lambda v: 255 if v > 110 else 0), (1, 1)); ImageDraw.floodfill(g, (0, 0), 128)
    hueco = g.crop((1, 1, m.width+1, m.height+1)).point(lambda v: 0 if v == 128 else 255)
    return Image.fromarray(np.maximum(np.array(m), np.array(hueco.filter(ImageFilter.MinFilter(3)))))
def f(it):
    n, (foto, esp, giro, tinte) = it; im = Image.open(R/'fotos-gorras'/'recorte'/(foto+'.png')).convert('RGBA')
    if foto in ('malla', 'nyverde'): o = Image.open(R/'fotos-gorras'/(foto+'.jpg')).convert('RGB')
    if foto == 'malla': a = rellenar(im.getchannel('A')); im = o.convert('RGBA'); im.putalpha(a)
    if foto == 'nyverde':                                                       # verde azulado + letras: por color
        x0, y0, x1, _ = caja(im); z = (x0, y0, x1, y0+620); c = o.crop(z); v = np.array(c).astype(int)
        m = Image.fromarray((((v[..., 1]-v[..., 0] > 8) & (v[..., 1] < 150)).astype(np.uint8)*255)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(27)).filter(ImageFilter.MinFilter(27))
        m = np.array(rellenar(m)); k = int(len(m)*.16); m[:k][v[:k].max(-1) > 135] = 0; m = Image.fromarray(m)   # arriba: fuera el fondo claro junto al boton
        im = c.convert('RGBA'); im.putalpha(m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2)))
    im = im.crop(caja(im))
    if esp: im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    if giro: im = im.rotate(giro, expand=True, resample=Image.Resampling.BICUBIC); im = im.crop(caja(im))
    if tinte:
        v = np.array(im).astype(np.float32); l = v[..., :3].mean(-1)/235; t = np.array(tinte, np.float32)
        v[..., :3] = np.clip(t*l[..., None]**1.25 + 255*np.clip(l-.93, 0, 1)[..., None]*.9, 0, 255); im = Image.fromarray(v.astype(np.uint8))
    e = min(1000/(im.width*im.height)**.5, 1330/im.width, 1140/im.height)
    im = im.resize((round(im.width*e), round(im.height*e)), Image.Resampling.LANCZOS)
    c = Image.new('RGBA', (W, H)); c.alpha_composite(im, ((W-im.width)//2, H-im.height)); c.save(R/'public'/'img'/f'g-{n}.webp', quality=88)
if __name__ == '__main__':
    with ThreadPoolExecutor(3) as ex: list(ex.map(f, [g for g in G.items() if len(sys.argv) < 2 or g[0] in sys.argv[1:]]))
