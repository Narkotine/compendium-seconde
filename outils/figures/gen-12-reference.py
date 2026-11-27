#!/usr/bin/env python3
"""Génère les figures du chapitre 12 (fonctions de référence)."""
import os, sys, glob, math
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep, courbe
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '12-fonctions-de-reference', 'figures')
os.makedirs(OUT, exist_ok=True)

def f_carre():
    r = Rep(-4, 4, -1, 10, 30); W, H = r.size(); B = r.grid()
    B += courbe(r, lambda x: x * x, -3.2, 3.2)
    B.append(r.seg((-2, 4), (2, 4), MUT, 1.2, '5 4')); B.append(r.seg((-3, 9), (3, 9), MUT, 1.2, '5 4'))
    B += r.pt((-3, 9), '(−3 ; 9)', 36, 4); B += r.pt((3, 9), '(3 ; 9)', -36, 4); B += r.pt((-2, 4), '(−2 ; 4)', 38, 4); B += r.pt((2, 4), '(2 ; 4)', -36, 4)
    B.append(r.lab(1.3, 1.3, 'y = x²', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction carré y = x², parabole symétrique par rapport à l’axe des ordonnées, de sommet O ; les points (−2 ; 4) et (2 ; 4), (−3 ; 9) et (3 ; 9) sont symétriques', B)

def f_ineq():
    r = Rep(-4, 4, -1, 8, 32); W, H = r.size(); B = r.grid()
    B += courbe(r, lambda x: x * x, -2.8, 2.8)
    B.append(r.seg((-4, 4), (4, 4), RED, 2, '6 4'))
    B += courbe(r, lambda x: x * x, -2, 2, GRN, 4)
    B.append(line(r.P(-2, 0), r.P(2, 0), GRN, 5))
    for v in (-2, 2): B.append(r.seg((v, 0), (v, 4), MUT, 1.2, '4 3')); B.append(circle(r.P(v, 0), 5, GRN, 'white', 2))
    B.append(r.lab(3.2, 4.4, 'y = 4', 13, RED, 'middle', 'bold')); B.append(r.lab(0, -0.7, 'x² < 4', 13, GRN, 'middle', 'bold'))
    return svg(W, H, 'Résolution graphique de x² < 4 : la parabole est sous la droite y = 4 pour x strictement compris entre −2 et 2 ; la solution est l’intervalle ouvert de −2 à 2, en vert sur l’axe des abscisses', B)

def f_inverse():
    r = Rep(-5, 5, -5, 5, 30); W, H = r.size(); B = r.grid()
    B += courbe(r, lambda x: 1 / x, -5, -0.2); B += courbe(r, lambda x: 1 / x, 0.2, 5)
    B += r.pt((1, 1), '(1 ; 1)', 30, -12); B += r.pt((-1, -1), '(−1 ; −1)', -70, 18); B += r.pt((2, 0.5), '(2 ; 0,5)', 36, 16)
    B.append(r.lab(2.6, 2.6, 'y = 1/x', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction inverse y = 1/x : une hyperbole en deux branches, l’une pour x > 0, l’autre pour x < 0, symétriques par rapport à l’origine ; elle ne coupe aucun des deux axes', B)

def f_abs():
    r = Rep(-5, 5, -1, 5, 30); W, H = r.size(); B = r.grid()
    B += courbe(r, abs, -4.6, 4.6)
    B += r.pt((-3, 3), '(−3 ; 3)', -36, 4); B += r.pt((3, 3), '(3 ; 3)', 36, 4)
    B.append(r.lab(1.4, 4.3, 'y = |x|', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction valeur absolue y = |x| : deux demi-droites formant un V de sommet O, y = −x pour x négatif et y = x pour x positif ; symétrique par rapport à l’axe des ordonnées', B)

def f_racine():
    r = Rep(-1, 10, -1, 4, 34); W, H = r.size(); B = r.grid()
    B += courbe(r, math.sqrt, 0, 10, BLUE, 2.4, 400)
    for v in (1, 4, 9): B += r.pt((v, math.sqrt(v)), f'({v} ; {int(math.sqrt(v))})', -14, -10)
    B.append(r.lab(6.5, 1.8, 'y = √x', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction racine carrée y = √x, définie pour x positif ou nul : elle part de O et monte de plus en plus lentement, en passant par (1 ; 1), (4 ; 2) et (9 ; 3)', B)

def f_cube():
    r = Rep(-3, 3, -8, 8, 22); W, H = r.size(); B = r.grid(step=2)
    B += courbe(r, lambda x: x ** 3, -2.05, 2.05)
    B += r.pt((2, 8), '(2 ; 8)', -38, 4); B += r.pt((-2, -8), '(−2 ; −8)', 44, 4); B += r.pt((1, 1), '(1 ; 1)', 10, 12)
    B.append(r.lab(-2.9, 6.5, 'y = x³', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Courbe de la fonction cube y = x³ : elle monte sur tout son domaine, passe par (−2 ; −8), O, (1 ; 1) et (2 ; 8), et elle est symétrique par rapport à l’origine', B)

def f_positions():
    r = Rep(0, 2, 0, 2, 150, 30); W, H = r.size(); B = []
    for i in range(0, 5): v = i / 2; B.append(line(r.P(v, 0), r.P(v, 2), '#dcdcdc', 1)); B.append(line(r.P(0, v), r.P(2, v), '#dcdcdc', 1))
    B.append(arrow(r.P(0, 0), r.P(2.1, 0), INK, 1.4, 8)); B.append(arrow(r.P(0, 0), r.P(0, 2.1), INK, 1.4, 8))
    for v, t in ((0.5, '0,5'), (1, '1'), (1.5, '1,5'), (2, '2')):
        p = r.P(v, 0); B.append(text(p[0], p[1] + 15, t, 11, MUT)); p = r.P(0, v); B.append(text(p[0] - 6, p[1] + 4, t, 11, MUT, 'end'))
    B += courbe(r, lambda x: x * x, 0, 1.42, BLUE, 2.6); B += courbe(r, lambda x: x, 0, 2, INK, 2); B += courbe(r, math.sqrt, 0, 2, GRN, 2.6, 400)
    B.append(dot(r.P(1, 1), 4.5, RED)); B.append(r.lab(1.04, 0.9, '(1 ; 1)', 13, RED, 'start', 'bold'))
    B.append(r.lab(1.45, 1.92, 'y = x²', 14, BLUE, 'start', 'bold')); B.append(r.lab(1.62, 1.5, 'y = x', 14, INK, 'start', 'bold')); B.append(r.lab(1.55, 1.13, 'y = √x', 14, GRN, 'start', 'bold'))
    return svg(W, H, 'Positions relatives sur l’intervalle de 0 à 2 : entre 0 et 1, la courbe de x² est sous la droite y = x, elle-même sous la courbe de √x ; les trois se croisent en (1 ; 1) ; après 1, l’ordre s’inverse', B)

def f_paraboles():
    r = Rep(-4, 4, -4, 9, 28); W, H = r.size(); B = r.grid(step=2)
    B += courbe(r, lambda x: x * x, -3, 3, BLUE, 2.4); B += courbe(r, lambda x: 2 * x * x, -2.2, 2.2, GRN, 2.4)
    B += courbe(r, lambda x: -x * x / 2 + 2, -3.8, 3.8, RED, 2.4)
    B.append(r.lab(2.3, 8, 'y = x²', 13, BLUE, 'start', 'bold')); B.append(r.lab(-3.8, 8, 'y = 2x²', 13, GRN, 'start', 'bold')); B.append(r.lab(0, -3.3, 'y = −x²/2 + 2', 13, RED, 'middle', 'bold'))
    B += r.pt((0, 2), '', 0, 0, RED); B += r.pt((-2, 0), '', 0, 0, RED); B += r.pt((2, 0), '', 0, 0, RED)
    return svg(W, H, 'Paraboles y = x² et y = 2x², tournées vers le haut, la seconde plus resserrée ; parabole y = −x²/2 + 2, tournée vers le bas, de sommet (0 ; 2), qui coupe l’axe des abscisses en −2 et 2', B)

def f_axe():
    r = Rep(-1, 5, -2, 5, 34); W, H = r.size(); B = r.grid()
    B += courbe(r, lambda x: x * x - 4 * x + 3, -0.6, 4.6)
    B.append(r.seg((-1, 3), (5, 3), RED, 1.8, '6 4')); B.append(r.seg((2, -2), (2, 5), GRN, 2, '6 4'))
    B += r.pt((0, 3), '(0 ; 3)', 34, -8); B += r.pt((4, 3), '(4 ; 3)', -34, -8); B += r.pt((2, -1), 'sommet (2 ; −1)', 10, 16)
    B.append(r.lab(2.1, 4.5, 'axe x = 2', 13, GRN, 'start', 'bold')); B.append(r.lab(4.9, 3.3, 'y = 3', 12, RED, 'end', 'bold'))
    return svg(W, H, 'Parabole y = x² − 4x + 3 : la droite y = 3 la coupe aux points d’abscisses 0 et 4 ; l’axe de symétrie est la droite x = 2, à mi-chemin ; le sommet est (2 ; −1)', B)

for name, g in [('carre', f_carre), ('carre-inequation', f_ineq), ('inverse', f_inverse), ('valeur-absolue', f_abs), ('racine-carree', f_racine), ('cube', f_cube), ('positions-x-x2', f_positions), ('paraboles-ax2c', f_paraboles), ('axe-symetrie', f_axe)]:
    write(OUT, name + '.svg', g())
