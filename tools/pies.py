"""Las zapatillas para el mono: la foto de cada una, chica y con borde de tinta como el resto del dibujo.
Lee public/comun/p/<id>-g.webp y guarda public/comun/pies/<id>.webp. Uso: python -I tools/pies.py [id ...]"""
import pathlib, sys
from PIL import Image, ImageEnhance, ImageFilter
P = pathlib.Path(__file__).resolve().parent.parent/'public'/'comun'; O = P/'pies'; O.mkdir(exist_ok=True); W, B = 420, 9
for n in sys.argv[1:] or [f.stem[:-2] for f in P.glob('p/*-g.webp') if not f.stem.startswith('g-')]:
    a = Image.open(P/'p'/f'{n}-g.webp').convert('RGBA'); a = a.resize((W, round(a.height*W/a.width)), Image.Resampling.LANCZOS)
    c = Image.new('RGBA', (a.width+2*B, a.height+2*B)); c.paste(a, (B, B)); s = c.getchannel('A').point(lambda v: 255*(v > 90))
    k = Image.new('RGBA', c.size, '#0b0b0d'); k.putalpha(s.filter(ImageFilter.MaxFilter(2*B-1)).filter(ImageFilter.GaussianBlur(1.2)))
    v = ImageEnhance.Color(ImageEnhance.Contrast(c.convert('RGB')).enhance(1.12)).enhance(1.15).convert('RGBA'); v.putalpha(c.getchannel('A')); k.alpha_composite(v); k.save(O/f'{n}.webp', quality=86); print(n, k.size)
