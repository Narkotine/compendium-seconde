#!/usr/bin/env python3
"""Génère les figures du chapitre 14 (statistiques à une variable)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '14-statistiques-descriptives', 'figures')

def axis_h(x0, x1, y, lo, hi, step, sx, B, fmtf=str):
    B.append(line((x0, y), (x1, y), INK, 1.4))
    v = lo
    while v <= hi + 1e-9:
        X = x0 + (v - lo) * sx; B.append(line((X, y - 4), (X, y + 4), INK, 1.2)); B.append(text(X, y + 18, fmtf(v), 11, MUT)); v += step

def boite(B, x0, sx, lo, y, vals, c=BLUE, fill=F_BL, h=34, labels=True):
    mn, q1, me, q3, mx = vals; X = lambda v: x0 + (v - lo) * sx
    B.append(line((X(mn), y), (X(q1), y), c, 2)); B.append(line((X(q3), y), (X(mx), y), c, 2))
    for v in (mn, mx): B.append(line((X(v), y - h / 3), (X(v), y + h / 3), c, 2))
    B.append(rect(X(q1), y - h / 2, X(q3) - X(q1), h, c, fill, 2)); B.append(line((X(me), y - h / 2), (X(me), y + h / 2), RED, 3))
    if labels:
        for v, t in zip(vals, ('min', 'Q₁', 'Me', 'Q₃', 'max')): B.append(text(X(v), y - h / 2 - 8, f'{t} = {v}', 11, INK if t != 'Me' else RED, 'middle', 'bold'))

def f_boite():
    W, H = 600, 150; B = []; x0, sx = 40, 26
    boite(B, x0, sx, 0, 70, (3, 7, 9, 12, 20)); axis_h(x0, x0 + 20 * sx, 115, 0, 20, 2, sx, B)
    return svg(W, H, 'Boîte à moustaches de la série de l’exemple guidé 3 : minimum 3, premier quartile 7, médiane 9, troisième quartile 12, maximum 20 ; la boîte va de 7 à 12, les moustaches de 3 à 7 et de 12 à 20', B)

def f_ecarts():
    W, H = 600, 170; B = []; x0, sx, y = 50, 56, 110
    axis_h(x0, x0 + 9 * sx, y, 1, 10, 1, sx, B)
    data = [2, 4, 4, 4, 5, 5, 7, 9]; cnt = {}
    for v in data:
        k = cnt.get(v, 0); cnt[v] = k + 1; B.append(dot((x0 + (v - 1) * sx, y - 12 - 14 * k), 6, BLUE))
    X5 = x0 + 4 * sx; B.append(line((X5, 30), (X5, y), RED, 2, '6 4')); B.append(text(X5, 24, 'moyenne 5', 12, RED, 'middle', 'bold'))
    B.append(arrow((X5, 60), (x0 + 1 * sx, 60), GRN, 1.6, 8)); B.append(text((X5 + x0 + sx) / 2, 54, 'écart −3', 11, GRN, 'middle', 'bold'))
    B.append(arrow((X5, 60), (x0 + 8 * sx, 60), GRN, 1.6, 8)); B.append(text((X5 + x0 + 8 * sx) / 2, 54, 'écart +4', 11, GRN, 'middle', 'bold'))
    B.append(text(300, 160, 'écart type = racine de la moyenne des carrés des écarts = √4 = 2', 12, INK))
    return svg(W, H, 'Série 2, 4, 4, 4, 5, 5, 7, 9 représentée par des points sur un axe : la moyenne vaut 5 ; les écarts à la moyenne vont de −3 à +4 ; la moyenne des carrés des écarts vaut 4, l’écart type vaut 2', B)

CL = [(0, 10, 8), (10, 20, 12), (20, 30, 15), (30, 40, 10), (40, 50, 5)]
def f_histo():
    W, H = 560, 280; B = []; x0, y0, sx, sy = 60, 240, 9, 12
    for j in range(0, 17, 4): y = y0 - j * sy; B.append(line((x0, y), (x0 + 50 * sx + 10, y), '#dcdcdc', 1)); B.append(text(x0 - 6, y + 4, str(j), 11, MUT, 'end'))
    for a, b, n_ in CL:
        B.append(rect(x0 + a * sx, y0 - n_ * sy, (b - a) * sx, n_ * sy, BLUE, F_BL, 1.5)); B.append(text(x0 + (a + b) / 2 * sx, y0 - n_ * sy - 6, str(n_), 12, BLUE, 'middle', 'bold'))
    axis_h(x0, x0 + 50 * sx, y0, 0, 50, 10, sx, B); B.append(line((x0, y0), (x0, 30), INK, 1.4))
    B.append(text(x0 + 50 * sx + 10, y0 + 34, 'durée du trajet (min)', 12, INK, 'end', 'bold')); B.append(text(x0 - 40, 22, 'effectif', 12, INK, 'start', 'bold'))
    return svg(W, H, 'Histogramme des durées de trajet de 50 élèves, classes de même amplitude 10 minutes : 8 élèves de 0 à 10 min, 12 de 10 à 20, 15 de 20 à 30, 10 de 30 à 40, 5 de 40 à 50', B)

def f_polygone():
    W, H = 560, 300; B = []; x0, y0, sx, sy = 60, 260, 9, 2.2
    for j in range(0, 101, 10): y = y0 - j * sy; B.append(line((x0, y), (x0 + 50 * sx, y), '#dcdcdc', 1)); B.append(text(x0 - 6, y + 4, f'{j} %', 11, MUT, 'end'))
    for v in range(0, 51, 10): B.append(line((x0 + v * sx, y0), (x0 + v * sx, y0 - 100 * sy), '#dcdcdc', 1))
    axis_h(x0, x0 + 50 * sx, y0, 0, 50, 10, sx, B); B.append(line((x0, y0), (x0, y0 - 104 * sy), INK, 1.4))
    P = [(0, 0), (10, 16), (20, 40), (30, 70), (40, 90), (50, 100)]
    B.append(polyline([(x0 + a * sx, y0 - b * sy) for a, b in P], BLUE, 2.6))
    for a, b in P: B.append(dot((x0 + a * sx, y0 - b * sy), 4, BLUE)); B.append(text(x0 + a * sx + 8, y0 - b * sy + 14, f'{b} %', 11, BLUE, 'start', 'bold'))
    me = 20 + 10 / 3; B.append(line((x0, y0 - 50 * sy), (x0 + me * sx, y0 - 50 * sy), RED, 1.8, '6 4')); B.append(line((x0 + me * sx, y0 - 50 * sy), (x0 + me * sx, y0), RED, 1.8, '6 4'))
    B.append(text(x0 + me * sx + 6, y0 - 8, 'Me ≈ 23,3', 12, RED, 'start', 'bold'))
    B.append(text(x0 + 50 * sx, y0 + 34, 'durée du trajet (min)', 12, INK, 'end', 'bold'))
    return svg(W, H, 'Polygone des fréquences cumulées croissantes des durées de trajet : il relie les points (0 ; 0 %), (10 ; 16 %), (20 ; 40 %), (30 ; 70 %), (40 ; 90 %), (50 ; 100 %) ; la fréquence 50 % est atteinte vers 23,3 minutes, estimation de la médiane', B)

def f_deux():
    W, H = 600, 200; B = []; x0, sx = 70, 26
    boite(B, x0, sx, 0, 55, (4, 8, 10, 12, 16)); boite(B, x0, sx, 0, 130, (2, 6, 11, 15, 19), GRN, F_VE)
    B.append(text(30, 60, 'A', 15, BLUE, 'middle', 'bold')); B.append(text(30, 135, 'B', 15, GRN, 'middle', 'bold'))
    axis_h(x0, x0 + 20 * sx, 175, 0, 20, 2, sx, B)
    return svg(W, H, 'Deux boîtes à moustaches sur le même axe : série A de minimum 4, quartiles 8 et 12, médiane 10, maximum 16 ; série B de minimum 2, quartiles 6 et 15, médiane 11, maximum 19 ; la boîte de B est bien plus large', B)

def f_nuage():
    W, H = 460, 330; B = []; x0, y0, sx, sy = 50, 290, 60, 14
    for j in range(0, 21, 2): y = y0 - j * sy; B.append(line((x0, y), (x0 + 6 * sx, y), '#dcdcdc', 1)); B.append(text(x0 - 6, y + 4, str(j), 11, MUT, 'end'))
    for i in range(0, 7): B.append(line((x0 + i * sx, y0), (x0 + i * sx, y0 - 20 * sy), '#dcdcdc', 1)); B.append(text(x0 + i * sx, y0 + 16, str(i), 11, MUT))
    B.append(line((x0, y0), (x0 + 6 * sx, y0), INK, 1.4)); B.append(line((x0, y0), (x0, y0 - 20 * sy), INK, 1.4))
    B.append(line((x0, y0 - 5.9 * sy), (x0 + 6 * sx, y0 - (1.7 * 6 + 5.9) * sy), RED, 2))
    for a, b in [(1, 8), (2, 9), (3, 11), (4, 12), (5, 15)]: B.append(dot((x0 + a * sx, y0 - b * sy), 5, BLUE))
    B.append(poly([(x0 + 3 * sx - 7, y0 - 11 * sy - 7), (x0 + 3 * sx + 7, y0 - 11 * sy - 7), (x0 + 3 * sx + 7, y0 - 11 * sy + 7), (x0 + 3 * sx - 7, y0 - 11 * sy + 7)], GRN, 'none', 2.4))
    B.append(text(x0 + 3 * sx - 12, y0 - 11 * sy - 12, 'G(3 ; 11)', 13, GRN, 'end', 'bold')); B.append(text(x0 + 4.2 * sx, y0 - 16.5 * sy, 'y = 1,7x + 5,9', 13, RED, 'end', 'bold'))
    B.append(text(x0 + 6 * sx, y0 + 34, 'heures de révision x', 12, INK, 'end', 'bold')); B.append(text(x0 - 30, 16, 'note y', 12, INK, 'start', 'bold'))
    return svg(W, H, 'Nuage de cinq points (heures de révision, note) : (1 ; 8), (2 ; 9), (3 ; 11), (4 ; 12), (5 ; 15) ; le point moyen G(3 ; 11) est marqué d’un carré ; la droite y = 1,7x + 5,9 passe par G et suit le nuage', B)

for name, g in [('boite-moustaches', f_boite), ('ecarts-moyenne', f_ecarts), ('histogramme-trajets', f_histo), ('polygone-cumule', f_polygone), ('deux-boites', f_deux), ('nuage-point-moyen', f_nuage)]:
    write(OUT, name + '.svg', g())
