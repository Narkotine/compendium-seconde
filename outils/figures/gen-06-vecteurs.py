#!/usr/bin/env python3
"""Génère les figures du chapitre 06 (vecteurs) dans 06-vecteurs/figures/."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '06-vecteurs', 'figures')

class G:
    """Quadrillage : (i, j) en carreaux → pixels ; j vers le haut."""
    def __init__(s, cols, rows, u=34, x0=20, y0=20): s.c, s.r, s.u, s.x0, s.y0 = cols, rows, u, x0, y0
    def P(s, i, j): return (s.x0 + i * s.u, s.y0 + (s.r - j) * s.u)
    def grid(s):
        out = []
        for i in range(s.c + 1): out.append(line(s.P(i, 0), s.P(i, s.r), '#d5d5d5', 1))
        for j in range(s.r + 1): out.append(line(s.P(0, j), s.P(s.c, j), '#d5d5d5', 1))
        return out
    def size(s): return s.x0 * 2 + s.c * s.u, s.y0 * 2 + s.r * s.u
def vec(g, A, B, c=RED, w=2.4, lab=None, off=(0, -10), size=16):
    out = [arrow(g.P(*A), g.P(*B), c, w, 12)]
    if lab:
        m = ((g.P(*A)[0] + g.P(*B)[0]) / 2 + off[0], (g.P(*A)[1] + g.P(*B)[1]) / 2 + off[1])
        out.append(vtext(m[0], m[1], vparts(lab), size, c))
    return out
def pt(g, A, lab, dx=-10, dy=-8, c=INK):
    p = g.P(*A); return [dot(p, 3.8, c), text(p[0] + dx, p[1] + dy, lab, 15, c, weight='bold')]

# 1. Translation d’un triangle
def f1():
    g = G(16, 8); W, H = g.size(); B = g.grid()
    T1 = [(1, 1), (4, 1), (2, 4)]; t = (8, 3)
    T2 = [(a + t[0], b + t[1]) for a, b in T1]
    B.append(poly([g.P(*p) for p in T1], BLUE, F_BL, 2)); B.append(poly([g.P(*p) for p in T2], BLUE, F_VE, 2))
    for p, q in zip(T1, T2): B.append(line(g.P(*p), g.P(*q), MUT, 1.2, '5 4'))
    B += vec(g, (1, 1), (9, 4), RED, 2.6, '~u', (0, 20))
    B += pt(g, (1, 1), 'A', -14, 16); B += pt(g, (9, 4), 'A′', 6, 18)
    B += pt(g, (4, 1), 'B', 4, 18); B += pt(g, (12, 4), 'B′', 8, 18); B += pt(g, (2, 4), 'C', -12, -6); B += pt(g, (10, 7), 'C′', -8, -8)
    B.append(text(g.P(11.4, 2.2)[0], g.P(11.4, 2.2)[1], 'Chaque point glisse :', 13, RED, 'start')); B.append(text(g.P(11.4, 1.5)[0], g.P(11.4, 1.5)[1], '8 vers la droite, 3 vers le haut', 13, RED, 'start'))
    return svg(W, H, 'Triangle ABC translaté en A′B′C′ par la translation de vecteur u : chaque point glisse de 8 carreaux vers la droite et de 3 vers le haut ; les flèches AA′, BB′, CC′ sont parallèles, de même sens et de même longueur', B)

# 2. Vecteurs égaux et parallélogramme
def f2():
    g = G(12, 6); W, H = g.size(); B = g.grid()
    A, Bp, C, D = (1, 1), (5, 2), (4, 4), (8, 5)
    B.append(poly([g.P(*A), g.P(*Bp), g.P(*D), g.P(*C)], BLUE, F_BL, 1.6))
    B += vec(g, A, Bp, RED, 2.6); B += vec(g, C, D, RED, 2.6)
    B += pt(g, A, 'A', -14, 6); B += pt(g, Bp, 'B', 8, 16); B += pt(g, C, 'C', -14, -4); B += pt(g, D, 'D', 8, -6)
    B.append(vtext(g.P(0.4, 5.4)[0], g.P(0.4, 5.4)[1], vparts('~AB = ~CD'), 15, RED, 'start'))
    B.append(text(g.P(6.3, 1)[0], g.P(6.3, 1)[1], '⟺ ABDC parallélogramme', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Les flèches AB et CD ont même direction, même sens et même longueur : les vecteurs AB et CD sont égaux, et ABDC est un parallélogramme (attention à l’ordre des lettres)', B)

# 3. Relation de Chasles
def f3():
    g = G(12, 7); W, H = g.size(); B = g.grid()
    A, Bp, C = (1, 1), (6, 5), (11, 2)
    B += vec(g, A, Bp, BLUE, 2.4, '~AB', (-16, -4), 14); B += vec(g, Bp, C, BLUE, 2.4, '~BC', (18, -4), 14); B += vec(g, A, C, RED, 2.8, '~AC', (0, 22), 14)
    B += pt(g, A, 'A', -14, 6); B += pt(g, Bp, 'B', 0, -10); B += pt(g, C, 'C', 12, 6)
    B.append(vtext(W / 2, 24, vparts('~AB + ~BC = ~AC'), 15, INK)); B.append(text(W / 2, H - 6, 'On enchaîne les flèches « bout à bout »', 13, MUT))
    return svg(W, H, 'Relation de Chasles : la flèche de A à B suivie de la flèche de B à C donne la flèche de A à C, donc AB + BC = AC', B)

# 4. Somme par la règle du parallélogramme
def f4():
    g = G(12, 7); W, H = g.size(); B = g.grid()
    O = (1, 1); u = (6, 1); v = (2, 4); S = (O[0] + u[0] + v[0], O[1] + u[1] + v[1])
    Pu = (O[0] + u[0], O[1] + u[1]); Pv = (O[0] + v[0], O[1] + v[1])
    B.append(poly([g.P(*O), g.P(*Pu), g.P(*S), g.P(*Pv)], MUT, F_GR, 1, ))
    B += vec(g, O, Pu, BLUE, 2.4, '~u', (0, 22)); B += vec(g, O, Pv, GRN, 2.4, '~v', (-18, 0)); B += vec(g, O, S, RED, 2.8, '~u + ~v', (-34, -6), 15)
    B.append(line(g.P(*Pu), g.P(*S), MUT, 1.2, '5 4')); B.append(line(g.P(*Pv), g.P(*S), MUT, 1.2, '5 4'))
    B += pt(g, O, 'O', -14, 8)
    return svg(W, H, 'Règle du parallélogramme : on trace u et v à partir du même point O ; la diagonale du parallélogramme construit sur u et v représente u + v', B)

# 5. Colinéarité : u, 2u, −1,5u
def f5():
    g = G(14, 6); W, H = g.size(); B = g.grid()
    B += vec(g, (1, 1), (3, 2), BLUE, 2.4, '~u', (-6, -12))
    B += vec(g, (4, 2), (8, 4), RED, 2.4, '2 ~u', (-10, -12))
    B += vec(g, (13, 5), (10, 3.5), GRN, 2.4, '−1,5 ~u', (6, -12))
    B.append(text(W / 2, H - 8, 'Trois vecteurs colinéaires ; le vert est de sens contraire', 13, INK))
    return svg(W, H, 'Le vecteur u (2 carreaux à droite, 1 en haut), le vecteur 2u deux fois plus long et de même sens, et le vecteur −1,5u de sens contraire : tous ont la même direction', B)

# 6. Milieu et MA + MB = 2MI
def f6():
    g = G(12, 7); W, H = g.size(); B = g.grid()
    A, Bp, M = (1, 2), (9, 4), (4, 6.5)
    I = ((A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2)
    B.append(line(g.P(*A), g.P(*Bp), INK, 1.6))
    B += vec(g, M, A, BLUE, 2.2, '~MA', (-18, 0), 14); B += vec(g, M, Bp, BLUE, 2.2, '~MB', (16, -6), 14)
    B += vec(g, M, (2 * I[0] - M[0], 2 * I[1] - M[1]), RED, 2.6)
    B.append(line(g.P(*A), g.P(2 * I[0] - M[0], 2 * I[1] - M[1]), MUT, 1.1, '5 4')); B.append(line(g.P(*Bp), g.P(2 * I[0] - M[0], 2 * I[1] - M[1]), MUT, 1.1, '5 4'))
    B += pt(g, A, 'A', -14, 6); B += pt(g, Bp, 'B', 12, 6); B += pt(g, M, 'M', 0, -10); B += pt(g, I, 'I', 12, -4, RED)
    N = (2 * I[0] - M[0], 2 * I[1] - M[1])
    B += pt(g, N, 'N', 12, 14)
    B.append(vtext(g.P(8.5, 0.5)[0], g.P(8.5, 0.5)[1], vparts('~MA + ~MB = ~MN = 2 ~MI'), 14, RED))
    return svg(W, H, 'I est le milieu de [AB] ; à partir d’un point M, la somme MA + MB est la diagonale MN du parallélogramme MANB, qui passe par I : MA + MB = 2 MI', B)

# 7. Décomposition u = 3i + 2j
def f7():
    g = G(10, 6); W, H = g.size(); B = g.grid()
    O = (1, 1)
    B += vec(g, O, (2, 1), BLUE, 2.4, '~i', (0, 20)); B += vec(g, O, (1, 2), GRN, 2.4, '~j', (-16, 0))
    B += vec(g, (4, 1), (7, 1), BLUE, 2, None); B += vec(g, (7, 1), (7, 3), GRN, 2, None)
    B += vec(g, (4, 1), (7, 3), RED, 2.8, '~w', (-12, -10))
    B.append(vtext(g.P(5.5, 0.4)[0], g.P(5.5, 0.4)[1], vparts('3 ~i'), 14, BLUE)); B.append(vtext(g.P(7.3, 2)[0], g.P(7.3, 2)[1], vparts('2 ~j'), 14, GRN, 'start'))
    B.append(vtext(g.P(5.5, 5)[0], g.P(5.5, 5)[1], vparts('~w = 3 ~i + 2 ~j'), 16, RED))
    return svg(W, H, 'Avec deux vecteurs i (1 carreau vers la droite) et j (1 carreau vers le haut), le vecteur w s’écrit w = 3i + 2j : 3 pas de i, puis 2 pas de j', B)

# 8. Figure des exercices : quadrillage de points
def f8():
    g = G(14, 8); W, H = g.size(); B = g.grid()
    P = {'A': (1, 1), 'B': (4, 2), 'C': (6, 6), 'D': (9, 7), 'E': (11, 3), 'F': (8, 2), 'G': (2, 5), 'H': (12, 7)}
    for k, p in P.items(): B += pt(g, p, k, -12, -8)
    B += vec(g, (1, 7), (3, 6), RED, 2.4, '~u', (-6, -12)); B += vec(g, (12, 1), (12, 4), BLUE, 2.4, '~v', (14, 4))
    return svg(W, H, 'Quadrillage des exercices : A(1 ; 1), B(4 ; 2), C(6 ; 6), D(9 ; 7), E(11 ; 3), F(8 ; 2), G(2 ; 5), H(12 ; 7) en carreaux ; u = 2 carreaux à droite et 1 en bas ; v = 3 carreaux vers le haut', B)

for name, f in [('translation-triangle.svg', f1), ('vecteurs-egaux-parallelogramme.svg', f2), ('chasles.svg', f3), ('somme-parallelogramme.svg', f4),
                ('colinearite.svg', f5), ('milieu-somme.svg', f6), ('decomposition-i-j.svg', f7), ('quadrillage-exercices.svg', f8)]:
    write(OUT, name, f())
