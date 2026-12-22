"""Recorta el fondo de las fotos de fotos-origen/ (usa rembg). Guarda en fotos-origen/recorte/.
Uso: python -I tools/recortar.py [--gorras] [nombre ...]"""
import sys, pathlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from rembg import remove, new_session
D = pathlib.Path(__file__).resolve().parent.parent / ('fotos-gorras' if '--gorras' in sys.argv else 'fotos-origen'); O = D / 'recorte'; O.mkdir(exist_ok=True)
ZONA = {}  # solo esta parte de la foto
nombres = [a for a in sys.argv[1:] if a != '--gorras']
s = new_session('isnet-general-use')
def f(p):
    im = Image.open(p).convert('RGB')
    if p.stem in ZONA: im = im.crop(ZONA[p.stem])
    remove(im, session=s, post_process_mask=False).save(O / (p.stem + '.png')); print('ok', p.stem, im.size, flush=True)
ps = [p for p in sorted(D.glob('*.jpg')) if not nombres or p.stem in nombres]
with ThreadPoolExecutor(1) as ex: list(ex.map(f, ps))
