#!/usr/bin/env python3
"""Génère les figures du chapitre 09 (fonctions : généralités) dans 09-fonctions-generalites/figures/."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep, courbe
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '09-fonctions-generalites', 'figures')
f = lambda x: x * x - 2 * x - 3
H = [(-3, 2), (-1, 4), (1, 0), (3, -2), (5, 2)]

def f1():  # machine
    W, Hh = 560, 130; B = []
    B.append(rect(170, 30, 220, 70, BLUE, F_BL, 2, 10)); B.append(text(280, 60, 'f', 22, BLUE, weight='bold', italic=True)); B.append(text(280, 84, '« élever au carré, ôter 2x et 3 »', 11, BLUE))
    B.append(arrow((80, 65), (166, 65), INK, 2)); B.append(arrow((394, 65), (480, 65), INK, 2))
    B.append(text(60, 70, 'x', 20, INK, weight='bold', italic=True)); B.append(text(515, 70, 'f(x)', 20, RED, weight='bold'))
    B.append(text(123, 54, 'antécédent', 12, MUT)); B.append(text(437, 54, 'image', 12, MUT))
    B.append(text(123, 92, '−1', 15, INK, weight='bold')); B.append(text(437, 92, '0', 15, RED, weight='bold'))
    return svg(W, Hh, 'Une fonction f vue comme une machine : un nombre x (antécédent) entre, un unique nombre f(x) (image) sort ; par exemple −1 donne 0', B)

def f2():  # courbe, image, antécédents
    r = Rep(-3, 5, -5, 6); W, Hh = r.size(); B = r.grid()
    B += courbe(r, f, -2, 4)
    B.append(r.seg((3, 0), (3, 0), RED))
    B.append(r.seg((-2, -3), (2, -3), RED, 1.6, '6 4'))
    for a in (0, 2): B.append(r.seg((a, -3), (a, 0), RED, 1.4, '3 3')); B += r.pt((a, -3), '', 0, 0, RED)
    B.append(r.seg((4, 0), (4, 5), GRN, 1.4, '3 3')); B.append(r.seg((0, 5), (4, 5), GRN, 1.4, '3 3')); B += r.pt((4, 5), 'f(4) = 5', -36, -2, GRN)
    B.append(r.lab(4.3, 2.2, 'C', 15, BLUE, 'start', 'bold'))
    B.append(r.lab(-2.8, -4.4, 'antécédents de −3 : 0 et 2', 13, RED, 'start', 'bold'))
    return svg(W, Hh, 'Courbe de f(x) = x² − 2x − 3 sur [−2 ; 4] : l’image de 4 se lit verticalement puis horizontalement (f(4) = 5) ; les antécédents de −3 se lisent en traçant la droite y = −3 : ce sont 0 et 2', B)

def f3():  # résolution f(x) < 0 et f(x) = g(x)
    r = Rep(-3, 5, -5, 6); W, Hh = r.size(); B = r.grid()
    B += courbe(r, f, -2, 4)
    B += courbe(r, lambda x: x + 1, -3, 5, GRN, 2.2)
    p, q = r.P(-1, 0), r.P(3, 0); B.append(line((p[0], p[1]), (q[0], q[1]), RED, 6))
    B.append(r.lab(1, 0.35, 'f(x) < 0', 13, RED, 'middle', 'bold'))
    B += r.pt((-1, 0), '', 0, 0, INK); B += r.pt((4, 5), '(4 ; 5)', 24, 14, INK)
    B.append(r.lab(4.6, 3, 'C', 15, BLUE, 'start', 'bold')); B.append(r.lab(-2.9, -1.4, 'y = x + 1', 13, GRN, 'start', 'bold'))
    return svg(W, Hh, 'Courbe de f(x) = x² − 2x − 3 et droite y = x + 1 : f(x) < 0 pour x entre −1 et 3 (en rouge sur l’axe, la courbe est sous l’axe) ; la courbe et la droite se coupent aux points d’abscisses −1 et 4', B)

def f4():  # courbe de fonction ou non
    W, Hh = 600, 220; B = []
    import math
    def panel(x0, title, ok, draw):
        out = [rect(x0, 10, 180, 180, MUT, 'none', 1)]
        out += draw(x0)
        out.append(text(x0 + 90, 208, title, 13, GRN if ok else RED, weight='bold'))
        return out
    def para(x0): return [polyline([(x0 + 20 + i * 1.4, 170 - ((i - 50) / 50) ** 2 * 140) for i in range(101)], BLUE, 2.4), line((x0 + 125, 15), (x0 + 125, 185), RED, 1.4, '5 4')]
    def cerc(x0): return [circle((x0 + 90, 100), 65, BLUE, 'none', 2.4), line((x0 + 120, 15), (x0 + 120, 185), RED, 1.4, '5 4'), dot((x0 + 120, 100 - math.sqrt(65**2 - 30**2)), 4, RED), dot((x0 + 120, 100 + math.sqrt(65**2 - 30**2)), 4, RED)]
    def demi(x0): return [polyline([(x0 + 90 + 65 * math.cos(math.pi * i / 60), 130 - 65 * math.sin(math.pi * i / 60)) for i in range(61)], BLUE, 2.4), line((x0 + 120, 15), (x0 + 120, 185), RED, 1.4, '5 4')]
    B += panel(10, 'courbe d’une fonction', True, para); B += panel(210, 'pas une courbe de fonction', False, cerc); B += panel(410, 'courbe d’une fonction', True, demi)
    return svg(W, Hh, 'Test des verticales : une parabole et un demi-cercle sont coupés au plus une fois par chaque droite verticale, ce sont des courbes de fonctions ; un cercle est coupé deux fois par certaines verticales, ce n’est pas la courbe d’une fonction', B)

def f5():  # courbe des exercices (affine par morceaux)
    r = Rep(-4, 6, -3, 5); W, Hh = r.size(); B = r.grid()
    B.append(polyline([r.P(*p) for p in H], BLUE, 2.6))
    for p in H: B.append(dot(r.P(*p), 3.6, BLUE))
    B.append(r.lab(3.2, 3.4, 'courbe de h', 14, BLUE, 'start', 'bold'))
    return svg(W, Hh, 'Courbe de la fonction h définie sur [−3 ; 5], formée de segments joignant les points (−3 ; 2), (−1 ; 4), (1 ; 0), (3 ; −2) et (5 ; 2)', B)

def f6():  # aire du rectangle de périmètre 20
    r = Rep(0, 10, 0, 26, 34, 28); r.u = 34
    class R2(Rep):
        pass
    sx, sy = 40, 9
    Wd, Hd = 2 * 34 + 10 * sx, 2 * 30 + 26 * sy
    P = lambda x, y: (34 + x * sx, 30 + (26 - y) * sy)
    B = []
    for i in range(11): B.append(line(P(i, 0), P(i, 26), '#dcdcdc', 1)); B.append(text(P(i, 0)[0], P(i, 0)[1] + 15, str(i), 11, MUT))
    for j in range(0, 27, 5): B.append(line(P(0, j), P(10, j), '#dcdcdc', 1)); B.append(text(P(0, j)[0] - 6, P(0, j)[1] + 4, str(j), 11, MUT, 'end'))
    B.append(arrow(P(0, 0), P(10.5, 0), INK, 1.4, 8)); B.append(arrow(P(0, 0), P(0, 27.5), INK, 1.4, 8))
    B.append(polyline([P(x / 20, (x / 20) * (10 - x / 20)) for x in range(201)], BLUE, 2.6))
    B.append(line(P(5, 0), P(5, 25), RED, 1.4, '5 4')); B.append(dot(P(5, 25), 4, RED)); B.append(text(P(5.3, 22.5)[0], P(5.3, 22.5)[1], 'carré 5 × 5 : aire 25', 13, RED, 'start', 'bold'))
    B.append(dot(P(3, 21), 4, INK)); B.append(text(P(3, 21)[0] - 8, P(3, 21)[1] - 6, '(3 ; 21)', 12, INK, 'end'))
    B.append(text(P(10, 0)[0] - 4, P(10, 0)[1] - 8, 'x', 13, INK, 'end', 'bold')); B.append(text(P(0, 26)[0] + 8, P(0, 26)[1] + 6, 'A(x)', 13, INK, 'start', 'bold'))
    return svg(Wd, Hd, 'Aire A(x) = x(10 − x) d’un rectangle de périmètre 20 et de largeur x, pour x entre 0 et 10 : la courbe monte puis descend ; elle passe par (3 ; 21) et atteint 25 pour x = 5 (carré)', B)

def f7():  # motif en T
    W, Hh = 560, 200; B = []; c = 16
    def T(x0, n):
        out = []
        for i in range(2 * n + 1): out.append(rect(x0 + i * c, 30, c, c, BLUE, F_BL, 1.4))
        for j in range(1, n + 1): out.append(rect(x0 + n * c, 30 + j * c, c, c, BLUE, F_OR, 1.4))
        return out
    xs = [30, 130, 270]
    for k, n in enumerate((1, 2, 3)):
        B += T(xs[k], n); B.append(text(xs[k] + (2 * n + 1) * c / 2, 30 + (n + 1) * c + 22, f'n = {n} : u({n}) = {3 * n + 1}', 13, INK, weight='bold'))
    B.append(text(470, 60, '+ 3 carreaux', 14, RED, weight='bold')); B.append(text(470, 82, 'à chaque étape', 13, RED))
    B.append(text(280, 185, 'u(n) = 3n + 1 : 2n + 1 carreaux en haut, n carreaux dans le pied', 13, MUT))
    return svg(W, Hh, 'Motifs en T : pour n = 1, 2, 3, la barre du haut compte 2n + 1 carreaux et le pied n carreaux ; le nombre total u(n) = 3n + 1 vaut 4, 7, 10 et augmente de 3 à chaque étape', B)

for name, g in [('machine-fonction', f1), ('courbe-image-antecedent', f2), ('resolution-graphique', f3), ('test-verticales', f4), ('courbe-exercices', f5), ('aire-rectangle', f6), ('motif-en-T', f7)]:
    write(OUT, name + '.svg', g())
