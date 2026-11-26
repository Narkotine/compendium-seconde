#!/usr/bin/env python3
"""Génère les figures du chapitre 05 (inégalités, équations, inéquations)."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '05-inegalites-equations-inequations', 'figures')

def bracket_at(ax, v, side, yc, c, h=10, w=6, sw=2.6):
    x = ax.X(v)
    P = [(x+w, yc-h), (x, yc-h), (x, yc+h), (x+w, yc+h)] if side == '[' else [(x-w, yc-h), (x, yc-h), (x, yc+h), (x-w, yc+h)]
    return polyline(P, c, sw)

# 1. Multiplier par un négatif renverse l’ordre
def f1():
    W, H = 640, 230
    B = []
    a1 = Axis(-7, 7, 50, 590, 70); a2 = Axis(-7, 7, 50, 590, 170)
    B += a1.draw(1, size=12); B += a2.draw(1, size=12)
    for v, c in [(1, BLUE), (3, RED)]:
        B.append(dot((a1.X(v), a1.y), 6, c)); B.append(dot((a2.X(-2 * v), a2.y), 6, c))
        B.append(arrow((a1.X(v), a1.y + 12), (a2.X(-2 * v), a2.y - 12), c, 1.4, 8))
    B.append(text(a1.X(1), a1.y - 16, 'a = 1', 14, BLUE, weight='bold')); B.append(text(a1.X(3), a1.y - 16, 'b = 3', 14, RED, weight='bold'))
    B.append(text(a2.X(-2), a2.y + 46, '−2a = −2', 14, BLUE, weight='bold')); B.append(text(a2.X(-6), a2.y + 46, '−2b = −6', 14, RED, weight='bold'))
    B.append(text(600, 30, 'a < b', 15, INK, 'end', 'bold')); B.append(text(600, 140, '−2a > −2b', 15, INK, 'end', 'bold'))
    B.append(text(60, 30, '× (−2)', 15, MUT, 'start', 'bold'))
    return svg(W, H, 'Deux droites graduées : en haut a = 1 et b = 3 avec a < b ; en bas, après multiplication par −2, −2a = −2 et −2b = −6, avec −2a > −2b : l’ordre est renversé', B)

# 2. Équation comme balance
def f2():
    W, H = 600, 240
    B = []
    B.append(poly([(300, 200), (280, 228), (320, 228)], INK, F_GR, 1.6))
    B.append(line((60, 200), (540, 200), INK, 3))
    def plateau(xc, items):
        B.append(line((xc - 110, 180), (xc + 110, 180), INK, 2)); B.append(line((xc, 180), (xc, 200), INK, 1.4))
        x = xc - 104
        for kind in items:
            if kind == 'x':
                B.append(rect(x, 130, 34, 46, BLUE, F_BL, 1.6, 4)); B.append(text(x + 17, 160, 'x', 18, BLUE, weight='bold', italic=True)); x += 38
            else:
                B.append(circle((x + 9, 167), 9, RED, F_OR, 1.4)); B.append(text(x + 9, 171, '1', 11, RED, weight='bold')); x += 20
    plateau(170, ['x', 'x', 'x', '1', '1'])
    plateau(430, ['x'] + ['1'] * 9)
    B.append(text(170, 112, '3x + 2', 16, INK, weight='bold')); B.append(text(430, 112, 'x + 9', 16, INK, weight='bold'))
    B.append(text(300, 30, 'On enlève la même chose des deux côtés : l’équilibre est conservé', 14, BLUE, weight='bold'))
    B.append(text(300, 54, '3x + 2 = x + 9  ⟺  2x + 2 = 9  ⟺  2x = 7  ⟺  x = 3,5', 14, INK))
    return svg(W, H, 'Une balance en équilibre : à gauche 3 boîtes x et 2 unités, à droite 1 boîte x et 9 unités ; on retire une boîte et 2 unités de chaque côté, puis on partage en deux : x = 3,5', B)

# 3. Solutions d’une inéquation sur la droite
def f3():
    W, H = 620, 120
    ax = Axis(-6, 4, 50, 570, 70)
    B = ax.draw(1, size=13)
    xa = ax.X(-2)
    B.append(line((ax.x0 - 12, ax.y), (xa, ax.y), RED, 5)); B.append(bracket_at(ax, -2, '[', ax.y, RED))
    B.append(text(ax.X(-4), 30, 'S = ]−∞ ; −2[', 16, RED, weight='bold'))
    B.append(text(ax.X(1.2), 30, '3 − 2x > 7  ⟺  x < −2', 15, INK))
    return svg(W, H, 'Droite numérique : les solutions de 3 − 2x > 7 sont les réels strictement inférieurs à −2, trait rouge de moins l’infini à −2, crochet ouvert en −2', B)

# 4. x² = a : parabole et droite horizontale
def f4():
    W, H = 560, 330
    B = []
    ox, oy, u = 280, 290, 34
    X = lambda v: ox + v * u; Y = lambda v: oy - v * u / 2.2
    B.append(arrow((X(-3.8), oy), (X(3.9), oy), INK, 1.5)); B.append(arrow((ox, oy + 10), (ox, Y(13)), INK, 1.5))
    for k in range(-3, 4):
        if k: B.append(line((X(k), oy - 4), (X(k), oy + 4), INK, 1.2)); B.append(text(X(k), oy + 20, fmt(k), 12, INK))
    P = [(X(t / 20), Y((t / 20) ** 2)) for t in range(-72, 73)]
    B.append(polyline(P, BLUE, 2.4))
    for val, c, lab in [(7, RED, 'y = 7')]:
        B.append(line((X(-3.8), Y(val)), (X(3.8), Y(val)), c, 1.6, '7 4'))
        B.append(text(X(3.8), Y(val) - 6, lab, 13, c, 'end', 'bold'))
    r = math.sqrt(7)
    for s in (-1, 1):
        B.append(dot((X(s * r), Y(7)), 5, RED)); B.append(line((X(s * r), Y(7)), (X(s * r), oy), RED, 1.2, '3 3'))
        B.append(text(X(s * r), oy + 38, ('−' if s < 0 else '') + '√7', 14, RED, weight='bold'))
    B.append(text(X(-3.6), Y(12), 'y = x²', 15, BLUE, 'start', 'bold'))
    return svg(W, H, 'Parabole y = x² ; la droite y = 7 la coupe en deux points d’abscisses −√7 et √7 ; la parabole reste au-dessus de l’axe des abscisses, donc une droite y = a avec a < 0 ne la coupe pas', B)

# 5. Deux tarifs : 30 + 2n et 5n
def f5():
    W, H = 600, 330
    B = []
    x0, y0, w, h = 60, 280, 500, 240
    nmax, pmax = 16, 80
    X = lambda v: x0 + v * w / nmax; Y = lambda p: y0 - p * h / pmax
    B.append(arrow((x0, y0), (x0 + w + 12, y0), INK, 1.5)); B.append(arrow((x0, y0), (x0, y0 - h - 14), INK, 1.5))
    for k in range(0, 17, 2): B.append(line((X(k), y0 - 4), (X(k), y0 + 4), INK, 1)); B.append(text(X(k), y0 + 18, str(k), 12, INK))
    for p in range(0, 81, 20): B.append(line((x0 - 4, Y(p)), (x0 + 4, Y(p)), INK, 1)); B.append(text(x0 - 8, Y(p) + 4, str(p), 12, INK, 'end'))
    for k in range(0, 17):
        B.append(dot((X(k), Y(30 + 2 * k)), 3.5, BLUE)); B.append(dot((X(k), Y(5 * k)), 3.5, RED))
    B.append(line((X(0), Y(30)), (X(16), Y(62)), BLUE, 1.2, '4 4')); B.append(line((X(0), Y(0)), (X(16), Y(80)), RED, 1.2, '4 4'))
    B.append(line((X(10), Y(50)), (X(10), y0), INK, 1.2, '3 3')); B.append(dot((X(10), Y(50)), 6, INK))
    B.append(text(X(10) + 8, Y(50) + 22, '10 séances : 50 € et 50 €', 12, INK, 'start'))
    B.append(text(X(15.8), Y(61) + 24, 'A : 30 + 2n', 14, BLUE, 'end', 'bold')); B.append(text(X(14.5), Y(74) - 6, 'B : 5n', 14, RED, 'end', 'bold'))
    B.append(text(x0 + w, y0 + 36, 'nombre de séances n', 13, MUT, 'end')); B.append(text(x0 + 6, y0 - h - 4, 'prix (€)', 13, MUT, 'start'))
    return svg(W, H, 'Prix de deux tarifs selon le nombre n de séances : A coûte 30 + 2n euros (points bleus), B coûte 5n euros (points rouges) ; les prix sont égaux à 10 séances (50 €), A est moins cher au-delà', B)

# 6. Comparer par différence : a, b et b − a
def f6():
    W, H = 600, 130
    ax = Axis(0, 10, 50, 550, 80)
    B = ax.draw(1, size=13)
    B.append(dot((ax.X(3), ax.y), 6, BLUE)); B.append(dot((ax.X(7.5), ax.y), 6, RED))
    B.append(text(ax.X(3), ax.y - 16, 'a', 15, BLUE, weight='bold', italic=True)); B.append(text(ax.X(7.5), ax.y - 16, 'b', 15, RED, weight='bold', italic=True))
    B.append(f'<path d="M{n(ax.X(3))},{n(ax.y - 26)} Q{n(ax.X(5.25))},{n(ax.y - 58)} {n(ax.X(7.5))},{n(ax.y - 26)}" fill="none" stroke="{INK}" stroke-width="1.4"/>')
    B.append(text(ax.X(5.25), ax.y - 50, 'b − a > 0  ⟺  a < b', 14, INK, weight='bold'))
    return svg(W, H, 'Sur la droite numérique, a = 3 est à gauche de b = 7,5 ; la différence b − a est positive, ce qui équivaut à a < b', B)

for name, f in [('produit-negatif-renverse.svg', f1), ('balance-equation.svg', f2), ('solutions-inequation.svg', f3),
                ('carre-egal-a.svg', f4), ('deux-tarifs.svg', f5), ('comparer-difference.svg', f6)]:
    write(OUT, name, f())
