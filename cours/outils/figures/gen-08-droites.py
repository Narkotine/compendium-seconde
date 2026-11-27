#!/usr/bin/env python3
"""Génère les figures du chapitre 08 (droites du plan) dans 08-droites-du-plan/figures/."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '08-droites-du-plan', 'figures')

def droite(r, f, c, w=2.4, xs=None, dash=None):
    """Trace y = f(x) sur la fenêtre (coupée aux bords)."""
    xa, xb = xs or (r.x0, r.x1)
    pts_ = [(x / 20, f(x / 20)) for x in range(int(xa * 20), int(xb * 20) + 1) if r.y0 <= f(x / 20) <= r.y1]
    return r.seg(pts_[0], pts_[-1], c, w, dash)

def f1():
    r = Rep(-1, 10, -1, 5); W, H = r.size(); B = r.grid()
    B.append(droite(r, lambda x: (x - 1) / 3 + 2, BLUE, 2.2))
    for a in [(1, 2), (4, 3), (-0.5, 1.5)]:
        pass
    B += r.vec((1, 2), (4, 3), RED, 2.8, '~u', (0, 18)); B += r.vec((5.5, 3.5), (8.5, 4.5), RED, 2.2, '~u', (0, 18))
    B += r.vec((2, 0.4), (5, 1.4), RED, 2.2, '~u', (4, 18))
    B += r.pt((1, 2), 'A', -6, -10); B += r.pt((7, 4), 'M', -4, -10)
    B.append(r.lab(9.6, 4.4, 'd', 16, BLUE, 'end', 'bold'))
    return svg(W, H, 'Droite d passant par A et dirigée par le vecteur u de coordonnées (3 ; 1) : plusieurs représentants de u, dont un sur d ; un point M est sur d si et seulement si AM est colinéaire à u', B)

def f2():
    r = Rep(-4, 7, -2, 6); W, H = r.size(); B = r.grid()
    f = lambda x: 2 * x / 3 + 1
    B.append(droite(r, f, BLUE, 2.4))
    B.append(r.seg((0, 1), (3, 1), GRN, 2.2, '6 4')); B.append(r.seg((3, 1), (3, 3), RED, 2.2, '6 4'))
    B.append(r.lab(1.5, 0.45, '+3', 14, GRN, weight='bold')); B.append(r.lab(3.25, 2, '+2', 14, RED, 'start', 'bold'))
    B += r.pt((0, 1), 'p = 1', -8, -8); B[-1] = B[-1].replace('text-anchor="middle"', 'text-anchor="end"')
    B += r.pt((3, 3), '', 0, 0)
    B.append(r.lab(-3.8, 5.3, 'y = (2/3) x + 1 : pente m = 2/3', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Droite d’équation y = 2/3 x + 1 : elle coupe l’axe des ordonnées en 1 (ordonnée à l’origine p) ; quand x augmente de 3, y augmente de 2, la pente vaut 2/3', B)

def f3():
    r = Rep(-4, 6, -3, 5); W, H = r.size(); B = r.grid()
    B.append(droite(r, lambda x: -x / 2 + 1, BLUE, 2.4)); B.append(r.lab(-3.8, 3.4, 'y = −x/2 + 1', 13, BLUE, 'start', 'bold'))
    B.append(r.seg((-4, 3.5) if False else (r.x0, 3), (r.x1, 3), GRN, 2.4)); B.append(r.lab(5.8, 3.3, 'y = 3', 13, GRN, 'end', 'bold'))
    B.append(r.seg((4, r.y0), (4, r.y1), RED, 2.4)); B.append(r.lab(4.2, -2.6, 'x = 4', 13, RED, 'start', 'bold'))
    return svg(W, H, 'Trois types de droites : une droite oblique d’équation y = −x/2 + 1, une droite horizontale y = 3 (pente nulle), une droite verticale x = 4 (pas d’équation réduite de la forme y = mx + p)', B)

def f4():
    r = Rep(-3, 8, -3, 6); W, H = r.size(); B = r.grid()
    B.append(droite(r, lambda x: 2 * x - 1, BLUE, 2.4)); B.append(droite(r, lambda x: 2 * x + 2, BLUE, 2.4, dash='8 5'))
    B.append(droite(r, lambda x: -x + 5, GRN, 2.4))
    B += r.pt((2, 3), 'I(2 ; 3)', 30, 6, RED)
    B.append(r.lab(3.6, 5.6, 'd₁ : y = 2x − 1', 13, BLUE, 'start', 'bold')); B.append(r.lab(-2.8, -2.5, 'd₂ : y = 2x + 2', 13, BLUE, 'start', 'bold'))
    B.append(r.lab(5.0, 0.7, 'd₃ : y = −x + 5', 13, GRN, 'start', 'bold'))
    return svg(W, H, 'Les droites d₁ (y = 2x − 1) et d₂ (y = 2x + 2) ont la même pente : elles sont parallèles ; d₃ (y = −x + 5) a une autre pente : elle coupe d₁ au point I(2 ; 3)', B)

def f5():
    r = Rep(-1, 7, -2, 5); W, H = r.size(); B = r.grid()
    B.append(droite(r, lambda x: (12 - 2 * x) / 3, BLUE, 2.4)); B.append(droite(r, lambda x: x - 1, GRN, 2.4))
    B += r.pt((3, 2), 'I(3 ; 2)', 4, -12, RED)
    B.append(r.lab(-0.6, 4.4, '2x + 3y = 12', 13, BLUE, 'start', 'bold')); B.append(r.lab(6.8, 4.4, 'x − y = 1', 13, GRN, 'end', 'bold'))
    return svg(W, H, 'Résolution graphique d’un système : les droites 2x + 3y = 12 et x − y = 1 se coupent en I(3 ; 2), solution unique du système', B)

def f6():
    r = Rep(-4, 7, -3, 6); W, H = r.size(); B = r.grid()
    f1_, f2_ = (lambda x: 2 * x - 3), (lambda x: -x / 2 + 2)
    B.append(droite(r, f1_, BLUE, 2.4)); B.append(droite(r, f2_, GRN, 2.4))
    B.append(r.seg((r.x0, 3), (r.x1, 3), RED, 2.4)); B.append(r.seg((-2, r.y0), (-2, r.y1), INK, 2.4))
    B.append(r.lab(4.3, 5.4, 'd₁', 15, BLUE, 'start', 'bold')); B.append(r.lab(-3.8, 4.3, 'd₂', 15, GRN, 'start', 'bold'))
    B.append(r.lab(6.7, 3.3, 'd₃', 15, RED, 'end', 'bold')); B.append(r.lab(-1.8, -2.6, 'd₄', 15, INK, 'start', 'bold'))
    return svg(W, H, 'Quatre droites à identifier : d₁ passe par (0 ; −3) et (2 ; 1) ; d₂ passe par (0 ; 2) et (4 ; 0) ; d₃ est horizontale à la hauteur 3 ; d₄ est verticale, d’abscisse −2', B)

def f7():
    r = Rep(-3, 7, -2, 5); W, H = r.size(); B = r.grid(axes=False)
    f = lambda x: -x / 2 + 2
    poly_ = [r.P(r.x0, f(r.x0)), r.P(r.x1, f(r.x1)), r.P(r.x1, r.y1), r.P(r.x0, r.y1)]
    B.insert(0, poly(poly_, 'none', F_OR, 0))
    B += r.grid()[(r.x1 - r.x0 + 1) + (r.y1 - r.y0 + 1):]
    B.append(droite(r, f, RED, 2.4))
    B.append(r.lab(4, 4.2, 'y ⩾ −x/2 + 2', 15, RED, 'middle', 'bold')); B.append(r.lab(-2.6, -1.5, 'y < −x/2 + 2', 13, MUT, 'start'))
    return svg(W, H, 'Demi-plan : la région orangée, au-dessus de la droite y = −x/2 + 2 (droite comprise), est l’ensemble des points dont l’ordonnée vérifie y ⩾ −x/2 + 2', B)

for name, f in [('vecteur-directeur', f1), ('pente-lecture', f2), ('trois-types', f3), ('paralleles-secantes', f4), ('systeme-intersection', f5), ('droites-exercices', f6), ('demi-plan', f7)]:
    write(OUT, name + '.svg', f())
