"""Renderiza el estante de acrilico (trazado de rayos, refraccion real) en public/img/estante.webp y estante-luz.webp.
La pared se ve a traves: lo que el rayo transmite hacia atras sale como transparencia. Uso: python -I tools/acrilico.py [brazo]"""
import pathlib, sys, time
from concurrent.futures import ProcessPoolExecutor
import numpy as np
np.seterr(all='ignore')
from PIL import Image
PED = 'brazo' in sys.argv                                            # brazo curvo del riel de gorras
W, H = (640, 170) if PED else (1400, 150); CY = 70 if PED else 92
B = np.array([5, .27, 1.35], np.float32); R = .075; IOR = 1.49      # medio ancho, medio alto, media profundidad
OJO = np.array([0, 2.9, 17], np.float32); ESC = 170. if PED else 136.                # px por unidad en el canto de adelante
ZF = OJO[2] - B[2]
def sdf(p):
    if PED:
        r = 2.9; x = np.abs(p[:, 0]); a = np.abs(np.hypot(p[:, 0], p[:, 1]+r)-r)-.085; b = x-1.62; c = np.abs(p[:, 2])-1.05
        q = np.stack([a, b, c], 1); return np.sqrt((np.maximum(q, 0)**2).sum(1))+np.minimum(q.max(1), 0)-.045
    q = np.abs(p) - (B - R); m = np.maximum(q, 0)
    return np.sqrt((m*m).sum(1)) + np.minimum(q.max(1), 0) - R
def normal(p):
    if PED:
        e = 2e-3; n = np.stack([sdf(p+np.eye(3, dtype=np.float32)[i]*e)-sdf(p-np.eye(3, dtype=np.float32)[i]*e) for i in range(3)], 1)
        return n/np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    q = np.abs(p) - (B - R); m = np.maximum(q, 0); l = np.sqrt((m*m).sum(1, keepdims=True))
    k = (q == q.max(1, keepdims=True)).astype(np.float32)
    n = np.where(l > 1e-5, m/np.maximum(l, 1e-5), k); return n*np.sign(p)
s = lambda a, b, x: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1))
def ambiente(d):
    """luz del local: devuelve color y cuanto del rayo termina en la pared (transparente)"""
    x, y, z = d.T; pared = s(.05, -.05, z)*s(.93, .8, y)
    cenital = s(.62, .8, y)*2.3; tira = s(.5, .56, np.abs(x))*s(.78, .7, np.abs(x))*s(-.25, .1, y)*1.15
    frente = np.exp(-((x-.12)**2/.05+(y-.42)**2/.02))*1.0
    l = (cenital + (tira+frente)*s(-.1, .2, z) + .035)*(1-pared)
    return l[:, None]*np.array([.93, .93, 1.], np.float32), pared
def fresnel(c, n1, n2):
    s2 = (n1/n2)**2*(1-c*c); tir = s2 >= 1; ct = np.sqrt(np.maximum(1-s2, 0))
    a = ((n1*c-n2*ct)/(n1*c+n2*ct))**2; b = ((n1*ct-n2*c)/(n1*ct+n2*c))**2
    return np.where(tir, 1, (a+b)/2), ct
def marcar(p, d, signo, n, tope):
    t = np.zeros(len(p), np.float32); vivo = np.arange(len(p))
    for _ in range(n):
        h = signo*sdf(p[vivo]+d[vivo]*t[vivo, None]); t[vivo] += np.maximum(h, 4e-4)
        vivo = vivo[(h > 8e-4) & (t[vivo] < tope)]
        if not len(vivo): break
    return t
def muestra(k):
    rng = np.random.default_rng(k); jx, jy = rng.random(2)
    X, Y = np.meshgrid((np.arange(W)+jx-W/2)/ESC, -(np.arange(H)+jy-CY)/ESC)
    obj = np.stack([X.ravel(), Y.ravel(), np.full(W*H, B[2])], 1).astype(np.float32)
    d = obj-OJO; d /= np.linalg.norm(d, axis=1, keepdims=True); t0 = 13.
    p = OJO + d*t0; t = marcar(p, d, 1, 70, 8); q = p+d*t[:, None]; ok = np.where(sdf(q) < 4e-3)[0]
    C = np.zeros((W*H, 3), np.float32); L = C.copy(); P = np.zeros(W*H, np.float32); A = P.copy(); A[ok] = 1
    p, d = q[ok], d[ok]; n = normal(p); c = np.clip(-(d*n).sum(1), 0, 1); F, ct = fresnel(c, 1., IOR)
    r = d+2*c[:, None]*n; e, pa = ambiente(r); C[ok] += F[:, None]*e; L[ok] += F[:, None]*e; P[ok] += F*pa*.8
    d = d/IOR+(c/IOR-ct)[:, None]*n; w = 1-F; tinte = np.array([.75, .78, .72] if PED else [.035, .022, .006], np.float32); T = np.ones((len(p), 3), np.float32)
    led = np.array([1., .235, .045], np.float32)
    for reb in range(9):
        p = p-n*3e-3 if reb == 0 else p; t = marcar(p, d, -1, 60, 14); q = p+d*t[:, None]
        T *= np.exp(-tinte*t[:, None]); L[ok] += (w*(1-np.exp(-t*.21)))[:, None]*led*.8          # resplandor interno
        n = -normal(q); c = np.clip(-(d*n).sum(1), 0, 1); F, ct = fresnel(c, IOR, 1.)
        sal = d*IOR+(c*IOR-ct)[:, None]*n; e, pa = ambiente(sal); g = (w*(1-F))
        C[ok] += g[:, None]*T*e; L[ok] += g[:, None]*T*e*.5; P[ok] += g*pa*(T.mean(1) if PED else 1)          # brazo: acrilico ahumado, deja pasar menos pared
        if PED: tubo = s(-.92, -1.05, q[:, 2])*.9
        else: tubo = np.exp(-((q[:, 1]+.12)/.10)**2)*s(-B[2]+.12, -B[2], q[:, 2])                      # tira de led en el canto trasero
        L[ok] += (w*tubo)[:, None]*np.array([1.7, .42, .06], np.float32)
        d = d+2*c[:, None]*n; p = q+n*3e-3; w = w*F
        if w.max() < .01: break
    return C, L, P, A
def neon(rgb):
    """rampa de neon: brasa, naranja, nucleo calido"""
    v = rgb.astype(np.float32)@np.array([.3, .5, .2], np.float32)
    return np.stack([np.interp(v, [0, .35, .6, .8, 1], c) for c in ([.3, .8, 1, 1, 1], [.05, .2, .38, .62, .93], [.01, .03, .08, .28, .72])], -1)
def guardar(col, trans, cob, nombre, extra, velo):
    col = col*velo[1] + cob[:, None]*np.array(velo[0], np.float32)                               # cuerpo propio del material
    a = np.clip(cob-trans*extra, 0, 1); m = col.max(1, keepdims=True); col = col/np.maximum(m, 1e-6)*(1-np.exp(-m*1.25)); col += (1-col)*np.clip(m-1.3, 0, 1)*.55                                # tono suave en las altas luces
    lum = col.max(1); a = np.maximum(a, lum*cob.clip(0, 1)); rgb = np.where(a[:, None] > 1e-3, col/np.maximum(a, 1e-3)[:, None], 0).clip(0, 1)**(1/1.9)
    if 'luz' in nombre: rgb = neon(rgb)
    im = np.concatenate([rgb, a[:, None]], 1).reshape(H, W, 4); Image.fromarray((im*255+.5).astype(np.uint8)).save(pathlib.Path(__file__).resolve().parent.parent/'public'/'img'/nombre, quality=94, exact=True)
if __name__ == '__main__':
    t = time.time(); N = 4
    with ProcessPoolExecutor(4) as ex: r = list(ex.map(muestra, range(N)))
    C, L, P, A = (sum(x[i] for x in r)/N for i in range(4))
    nom = 'brazo' if PED else 'estante'; guardar(C, P, A, nom+'.webp', .8 if PED else .88, ([.02, .019, .024], 2.1) if PED else ([.05, .05, .062], 1.5)); guardar(L, P, A, nom+'-luz.webp', .4, ([.42, .05, 0], 1.25))
    f = np.where(A.reshape(H, W)[:, W//2] > .5)[0]; print('alto util', f.min(), f.max(), 'seg', round(time.time()-t, 1))
