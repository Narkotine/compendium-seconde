#!/usr/bin/env python3
"""Génère les figures du chapitre 07 (vecteurs et coordonnées) dans 07-vecteurs-coordonnees/figures/."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '07-vecteurs-coordonnees', 'figures')

def f1():  # repère, point, vecteur
    r = Rep(-2, 7, -2, 5); W, H = r.size(); B = r.grid()
    B += r.vec((0, 0), (1, 0), BLUE, 2.8, '~i', (0, 20)); B += r.vec((0, 0), (0, 1), GRN, 2.8, '~j', (-16, 4))
    B.append(r.seg((4, 0), (4, 3), MUT, 1.3, '5 4')); B.append(r.seg((0, 3), (4, 3), MUT, 1.3, '5 4'))
    B += r.pt((4, 3), 'M(4 ; 3)', 8, -8); B[-1] = B[-1].replace('text-anchor="middle"', 'text-anchor="start"')
    B += r.vec((1, -1), (6, 1), RED, 2.6, '~u', (8, 18))
    B.append(r.lab(6.3, -1.4, 'u (5 ; 2)', 13, RED, 'end', 'bold'))
    return svg(W, H, 'Repère orthonormé (O ; i, j) : le point M a pour coordonnées (4 ; 3), lues sur les axes ; le vecteur u, 5 unités vers la droite et 2 vers le haut, a pour coordonnées (5 ; 2), quel que soit le représentant', B)

def f2():  # coordonnées de AB
    r = Rep(-1, 11, -1, 5); W, H = r.size(); B = r.grid()
    A, Bp = (1, 1), (6, 4)
    B.append(r.seg(A, (6, 1), BLUE, 2, '6 4')); B.append(r.seg((6, 1), Bp, GRN, 2, '6 4'))
    B += r.vec(A, Bp, RED, 2.6, '~AB', (-14, -8))
    B += r.pt(A, 'A(1 ; 1)', -6, 18); B += r.pt(Bp, 'B(6 ; 4)', 0, -10)
    B.append(r.lab(3.5, 0.45, 'xB − xA = 6 − 1 = 5', 13, BLUE, weight='bold')); B.append(r.lab(6.2, 2.5, 'yB − yA = 4 − 1 = 3', 13, GRN, 'start', 'bold'))
    return svg(W, H, 'Coordonnées du vecteur AB : on lit le déplacement de A(1 ; 1) à B(6 ; 4), soit 5 en abscisse (6 − 1) et 3 en ordonnée (4 − 1) ; AB a pour coordonnées (5 ; 3)', B)

def f3():  # distance
    r = Rep(-1, 7, -1, 6); W, H = r.size(); B = r.grid()
    A, Bp, Cc = (1, 1), (5, 4), (5, 1)
    B.append(poly([r.P(*A), r.P(*Cc), r.P(*Bp)], BLUE, F_BL, 1.4))
    p = r.P(*Cc); B.append(polyline([(p[0] - 10, p[1]), (p[0] - 10, p[1] - 10), (p[0], p[1] - 10)], INK, 1.2))
    B.append(r.seg(A, Bp, RED, 2.8))
    B += r.pt(A, 'A(1 ; 1)', -4, 18); B += r.pt(Bp, 'B(5 ; 4)', 2, -10)
    B.append(r.lab(3, 0.45, '4', 14, BLUE, weight='bold')); B.append(r.lab(5.3, 2.4, '3', 14, BLUE, 'start', 'bold'))
    B.append(r.lab(0.3, 5.3, 'AB = √(4² + 3²) = 5', 14, RED, 'start', 'bold'))
    return svg(W, H, 'Distance AB dans un repère orthonormé : triangle rectangle de côtés 4 (écart des abscisses) et 3 (écart des ordonnées) ; par Pythagore, AB = racine de (16 + 9) = 5', B)

def f4():  # milieu
    r = Rep(-3, 6, -1, 5); W, H = r.size(); B = r.grid()
    A, Bp, I = (-2, 1), (4, 3), (1, 2)
    B.append(r.seg(A, Bp, INK, 2.2))
    for X in (A, Bp, I):
        B.append(r.seg((X[0], 0), X, MUT, 1, '4 4')); B.append(r.seg((0, X[1]), X, MUT, 1, '4 4'))
    B += r.pt(A, 'A(−2 ; 1)', -2, -10); B += r.pt(Bp, 'B(4 ; 3)', 0, -10); B += r.pt(I, 'I(1 ; 2)', 4, -10, RED)
    B.append(r.lab(-2.8, 4.5, 'xI = (−2 + 4) ÷ 2 = 1 ; yI = (1 + 3) ÷ 2 = 2', 13, RED, 'start', 'bold'))
    return svg(W, H, 'Milieu I du segment d’extrémités A(−2 ; 1) et B(4 ; 3) : ses coordonnées sont les moyennes des coordonnées, I(1 ; 2)', B)

def f5():  # déterminant et aire
    r = Rep(-1, 12, -1, 5, 34); W, H = r.size(); B = r.grid()
    u, v = (4, 1), (1, 3)
    B.append(poly([r.P(0, 0), r.P(*u), r.P(5, 4), r.P(*v)], BLUE, F_BL, 1.2))
    B += r.vec((0, 0), u, RED, 2.6, '~u', (8, 16)); B += r.vec((0, 0), v, GRN, 2.6, '~v', (-14, 0))
    B.append(r.lab(5.3, 4.4, 'u (4 ; 1), v (1 ; 3)', 13, INK, 'start', 'bold'))
    B.append(r.lab(5.3, 3.6, 'det = 4 × 3 − 1 × 1 = 11', 13, BLUE, 'start', 'bold'))
    B.append(r.lab(5.3, 2.8, 'aire du parallélogramme : 11', 13, BLUE, 'start'))
    return svg(W, H, 'Vecteurs u (4 ; 1) et v (1 ; 3) issus de O et le parallélogramme qu’ils engendrent ; son aire vaut 11, la valeur du déterminant 4 × 3 − 1 × 1 ; elle serait nulle pour deux vecteurs colinéaires', B)

def f6():  # configuration des exercices
    r = Rep(-2, 6, -1, 5); W, H = r.size(); B = r.grid()
    A, Bp, C, D = (-1, 0), (3, 1), (4, 4), (0, 3)
    B.append(poly([r.P(*A), r.P(*Bp), r.P(*C), r.P(*D)], BLUE, F_BL, 2))
    B.append(r.seg(A, C, MUT, 1.2, '5 4')); B.append(r.seg(Bp, D, MUT, 1.2, '5 4'))
    B += r.pt(A, 'A', -12, 16); B += r.pt(Bp, 'B', 10, 14); B += r.pt(C, 'C', 10, -6); B += r.pt(D, 'D', -12, -6)
    return svg(W, H, 'Quadrilatère ABCD dans un repère orthonormé, avec A(−1 ; 0), B(3 ; 1), C(4 ; 4), D(0 ; 3) et ses diagonales en pointillés', B)

for name, f in [('repere-point-vecteur', f1), ('coordonnees-AB', f2), ('distance-pythagore', f3), ('milieu-coordonnees', f4), ('determinant-aire', f5), ('quadrilatere-exercices', f6)]:
    write(OUT, name + '.svg', f())
