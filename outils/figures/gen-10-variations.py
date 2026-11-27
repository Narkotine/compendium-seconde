#!/usr/bin/env python3
"""Génère les figures du chapitre 10 (variations, extremums) dans 10-variations-extremums/figures/."""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep, courbe
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '10-variations-extremums', 'figures')
f = lambda x: -x * x + 4 * x + 1
K = [(-4, -1), (-2, 3), (1, -2), (4, 2), (5, 1)]

def f1():
    r = Rep(-2, 9, -5, 6); W, H = r.size(); B = r.grid()
    B += courbe(r, f, -1, 5)
    for a, b, c in [(-0.5, 1, GRN), (3, 4.5, RED)]:
        for v in (a, b): B.append(r.seg((v, 0), (v, f(v)), c, 1.3, '4 3')); B.append(r.seg((0, f(v)), (v, f(v)), c, 1.3, '4 3'))
    B += r.pt((2, 5), '', 0, 0, RED); B.append(r.lab(2.3, 5.4, 'maximum 5 en x = 2', 13, RED, 'start', 'bold'))
    B.append(r.lab(5.4, 2.0, 'croissante sur [−1 ; 2]', 13, GRN, 'start', 'bold')); B.append(r.lab(5.4, 1.3, 'décroissante sur [2 ; 5]', 13, RED, 'start', 'bold'))
    return svg(W, H, 'Courbe de f(x) = −x² + 4x + 1 sur l’intervalle de −1 à 5 : elle monte jusqu’au point (2 ; 5) puis descend ; à gauche, deux abscisses a < b donnent f(a) < f(b) ; à droite, f(a) > f(b)', B)

def tableau(xs, ys, dirs, title, lab='f(x)', w=520):
    """Tableau de variations : xs (textes), ys (textes), dirs liste de 'up'/'down'."""
    n = len(xs); H = 130; x0 = 90; dx = (w - x0 - 30) / (n - 1)
    B = [rect(10, 10, w - 20, H - 20, INK, 'none', 1.4), line((10, 44), (w - 10, 44), INK, 1.2), line((x0 - 20, 10), (x0 - 20, H - 10), INK, 1.2)]
    B.append(text(40, 33, 'x', 15, INK, weight='bold', italic=True)); B.append(text(40, 86, lab, 14, INK, weight='bold'))
    pos = []
    for i, (xv, yv) in enumerate(zip(xs, ys)):
        X = x0 + i * dx; B.append(text(X, 33, xv, 14, INK))
        up = (i < n - 1 and dirs[i] == 'down') or (i > 0 and dirs[i - 1] == 'up')
        Y = 62 if up else 108; B.append(text(X, Y, yv, 14, BLUE, weight='bold')); pos.append((X, Y))
    for i, d in enumerate(dirs):
        (X1, Y1), (X2, Y2) = pos[i], pos[i + 1]
        if d == 'up': B.append(arrow((X1 + 14, Y1 - 6), (X2 - 14, Y2 + 8), INK, 1.6, 8))
        else: B.append(arrow((X1 + 14, Y1 + 4), (X2 - 14, Y2 - 14), INK, 1.6, 8))
    return svg(w, H, title, B)

def f2(): return tableau(['−1', '2', '5'], ['−4', '5', '−4'], ['up', 'down'], 'Tableau de variations de f(x) = −x² + 4x + 1 sur l’intervalle de −1 à 5 : f croît de −4 à 5 entre −1 et 2, puis décroît de 5 à −4 entre 2 et 5')

def f3():
    r = Rep(-5, 6, -3, 4); W, H = r.size(); B = r.grid()
    B.append(polyline([r.P(*p) for p in K], BLUE, 2.6))
    for p in K: B.append(dot(r.P(*p), 3.6, BLUE))
    B.append(r.lab(-4.8, 3.4, 'courbe de k', 13, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction k définie sur l’intervalle de −4 à 5, formée de segments joignant (−4 ; −1), (−2 ; 3), (1 ; −2), (4 ; 2) et (5 ; 1)', B)

def f4(): return tableau(['−5', '0', '5'], ['2', '−3', '4'], ['down', 'up'], 'Tableau de variations d’une fonction f sur l’intervalle de −5 à 5 : f décroît de 2 à −3 entre −5 et 0, puis croît de −3 à 4 entre 0 et 5')

def f5():
    V = lambda x: x * (20 - 2 * x) ** 2
    sx, sy = 42, 0.42; Wd, Hd = 70 + 10 * sx, 50 + 650 * sy
    P = lambda x, y: (50 + x * sx, 20 + (650 - y) * sy)
    B = []
    for i in range(11): B.append(line(P(i, 0), P(i, 650), '#dcdcdc', 1)); B.append(text(P(i, 0)[0], P(i, 0)[1] + 15, str(i), 11, MUT))
    for j in range(0, 651, 100): B.append(line(P(0, j), P(10, j), '#dcdcdc', 1)); B.append(text(P(0, j)[0] - 6, P(0, j)[1] + 4, str(j), 11, MUT, 'end'))
    B.append(polyline([P(x / 20, V(x / 20)) for x in range(201)], BLUE, 2.6))
    for x in (2.5, 3, 3.5, 4): B.append(dot(P(x, V(x)), 3.6, RED))
    m = 10 / 3; B.append(line(P(m, 0), P(m, V(m)), RED, 1.2, '4 3')); B.append(text(P(m, V(m))[0] + 10, P(m, V(m))[1] - 8, 'maximum ≈ 592,6 vers x ≈ 3,33', 13, RED, 'start', 'bold'))
    B.append(text(P(10, 0)[0], P(10, 0)[1] - 8, 'x (cm)', 12, INK, 'end', 'bold')); B.append(text(P(0, 650)[0] + 8, P(0, 650)[1] + 12, 'V(x) (cm³)', 12, INK, 'start', 'bold'))
    return svg(Wd, Hd, 'Volume V(x) = x(20 − 2x)² de la boîte pour x entre 0 et 10 : les points rouges du balayage de pas 0,5 (x = 2,5 ; 3 ; 3,5 ; 4) encadrent le maximum, environ 592,6, atteint vers x ≈ 3,33', B)

def f6():
    r = Rep(0, 2, 0, 4, 110, 30); W, H = r.size(); B = r.grid(labels=False)
    for i in (1, 2): p = r.P(i, 0); B.append(text(p[0], p[1] + 16, str(i), 12, MUT))
    for j in range(1, 5): p = r.P(0, j); B.append(text(p[0] - 8, p[1] + 4, str(j), 12, MUT, 'end'))
    B += courbe(r, lambda x: x * x, 0, 2, BLUE, 2.6)
    pts_ = [(i / 2, (i / 2) ** 2) for i in range(5)]
    B.append(polyline([r.P(*p) for p in pts_], RED, 2, 'none'))
    for p in pts_: B.append(dot(r.P(*p), 3.6, RED))
    B.append(r.lab(1.05, 0.6, 'y = x² (bleu)', 13, BLUE, 'start', 'bold')); B.append(r.lab(1.05, 0.25, 'ligne brisée (rouge)', 13, RED, 'start', 'bold'))
    return svg(W, H, 'Longueur approchée d’une portion de courbe : l’arc de y = x² entre x = 0 et x = 2 est remplacé par une ligne brisée de 4 segments dont on additionne les longueurs', B)

for name, g in [('croissance-decroissance', f1), ('tableau-variations', f2), ('courbe-k', f3), ('tableau-exercices', f4), ('boite-balayage', f5), ('longueur-courbe', f6)]:
    write(OUT, name + '.svg', g())
