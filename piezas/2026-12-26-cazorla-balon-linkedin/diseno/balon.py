"""Dibuja un balón clásico (32 paneles) con luz de estudio. Uso: python3 balon.py balon.png"""
import sys, itertools
import numpy as np
from PIL import Image
N = 2400
f = (1 + 5 ** .5) / 2
pent = np.array([p for a in (1, -1) for b in (f, -f) for p in ((0, a, b), (a, b, 0), (b, 0, a))], float)
pent /= np.linalg.norm(pent[0])
hexa = []
for t in itertools.combinations(pent, 3):
    if all(np.dot(x, y) > .4 for x, y in itertools.combinations(t, 2)):
        c = sum(t); hexa.append(c / np.linalg.norm(c))
hexa = np.array(hexa)
assert len(hexa) == 20
def rot(ax, g):
    c, s = np.cos(np.radians(g)), np.sin(np.radians(g))
    return np.array({'x': [[1,0,0],[0,c,-s],[0,s,c]], 'y': [[c,0,s],[0,1,0],[-s,0,c]], 'z': [[c,-s,0],[s,c,0],[0,0,1]]}[ax])
R = rot('z', 14) @ rot('y', -24) @ rot('x', 22)
y, x = np.mgrid[1:-1:N*1j, -1:1:N*1j]
r2 = x*x + y*y
z = np.sqrt(np.clip(1 - r2, 0, 1))
P = np.stack([x, y, z], -1).astype(np.float32)
# distancia al plano de cada cara: la mayor manda
hp, hh = .9393, .9150   # apotemas de un icosaedro truncado de radio 1
d = np.concatenate([P @ (pent @ R.T).T / hp, P @ (hexa @ R.T).T / hh], -1).astype(np.float32)
top = np.partition(d, -2, -1)
borde = top[..., -1] - top[..., -2]
negro = d.argmax(-1) < 12
costura = np.clip(borde / .016, 0, 1) ** .6
relieve = np.clip(borde / .12, 0, 1) ** .5
L = np.array([-.5, .65, .58]); L /= np.linalg.norm(L)
dif = np.clip(P @ L, 0, 1)
H = L + [0, 0, 1]; H /= np.linalg.norm(H)
esp = np.clip(P @ H, 0, 1) ** 40
base = np.where(negro[..., None], [26, 26, 28], [236, 234, 230])
luz = (.10 + .95 * dif) * (.80 + .20 * relieve) * (.25 + .75 * costura)
col = base * luz[..., None] + 60 * esp[..., None]
# contraluz naranja de marca, abajo a la derecha
cl = np.clip(P @ np.array([.75, -.55, -.1]), 0, 1) ** 3 * (1 - z) ** 1.2
col += cl[..., None] * np.array([255, 110, 60]) * 1.5
a = np.clip((1 - np.sqrt(r2)) * N / 4, 0, 1) * 255
im = Image.fromarray(np.dstack([np.clip(col, 0, 255), a]).astype('uint8'), 'RGBA').resize((1200, 1200), Image.LANCZOS)
im.save(sys.argv[1])
