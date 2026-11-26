#!/usr/bin/env python3
"""Génère les figures du chapitre 02 (arithmétique) dans 02-arithmetique/figures/."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *

OUT = os.path.join(os.path.dirname(__file__), '..', '..', '02-arithmetique', 'figures')
M = '−'

# 1. Multiples de 3 sur la droite des entiers relatifs
def f1():
    W, H = 680, 160
    ax = Axis(-9, 12, 40, 640, 95)
    B = ax.draw(1, labels=False)
    for v in range(-9, 13):
        x = ax.X(v)
        if v % 3 == 0:
            B.append(dot((x, ax.y), 6, RED))
            B.append(text(x, ax.y + 28, fmt(v), 15, RED, weight='bold'))
        else:
            B.append(text(x, ax.y + 26, fmt(v), 12, MUT))
    for v in range(-9, 12, 3):
        x1, x2 = ax.X(v), ax.X(v + 3)
        B.append(f'<path d="M{n(x1)},{n(ax.y - 10)} Q{n((x1 + x2) / 2)},{n(ax.y - 42)} {n(x2)},{n(ax.y - 10)}" fill="none" stroke="{BLUE}" stroke-width="1.4"/>')
        B.append(text((x1 + x2) / 2, ax.y - 30, '+3', 11, BLUE))
    B.append(text(W / 2, 22, 'Multiples de 3 : 3k avec k entier relatif ; on avance de 3 en 3, dans les deux sens', 14, BLUE))
    return svg(W, H, 'Droite des entiers de −9 à 12 ; les multiples de 3 (−9, −6, −3, 0, 3, 6, 9, 12) sont marqués en rouge, régulièrement espacés de 3', B)

# 2. Pairs et impairs : jetons rangés par deux
def f2():
    W, H = 640, 210
    B = []
    def jetons(x0, y0, nb, lab, sub):
        cols = math.ceil(nb / 2)
        for i in range(nb):
            c, r = i // 2, i % 2
            col = RED if (nb % 2 == 1 and i == nb - 1) else BLUE
            B.append(circle((x0 + 28 * c, y0 + 28 * r), 10, col, F_BL if col == BLUE else F_OR, 1.6))
        B.append(text(x0 + 14 * (cols - 1), y0 + 80, lab, 17, INK, weight='bold'))
        B.append(text(x0 + 14 * (cols - 1), y0 + 102, sub, 13, MUT))
    jetons(130, 50, 8, '8 = 2 × 4', 'pair : rangé par 2, rien ne reste')
    jetons(430, 50, 9, '9 = 2 × 4 + 1', 'impair : il reste 1 jeton')
    B.append(text(W / 2, 26, 'Pair : n = 2k     Impair : n = 2k + 1     (k entier)', 15, BLUE, weight='bold'))
    return svg(W, H, 'Huit jetons rangés en 4 colonnes de 2, rien ne reste : 8 = 2 × 4 est pair. Neuf jetons : 4 colonnes de 2 et un jeton seul : 9 = 2 × 4 + 1 est impair', B)

# 3. Somme de deux multiples de a (a = 3) : deux rectangles à 3 lignes mis bout à bout
def f3():
    W, H = 640, 220
    B = []
    s = 24; x0, y0 = 60, 60
    for c in range(4):
        for r in range(3): B.append(rect(x0 + c * s, y0 + r * s, s - 3, s - 3, BLUE, F_BL, 1.2, 3))
    for c in range(5):
        for r in range(3): B.append(rect(x0 + (4 + c) * s + 14, y0 + r * s, s - 3, s - 3, RED, F_OR, 1.2, 3))
    B.append(text(x0 + 2 * s, y0 - 12, '12 = 3 × 4', 15, BLUE, weight='bold'))
    B.append(text(x0 + 6.5 * s + 14, y0 - 12, '15 = 3 × 5', 15, RED, weight='bold'))
    B.append(text(W / 2, y0 + 3 * s + 40, '12 + 15 = 3 × (4 + 5) = 3 × 9 : encore 3 lignes complètes', 15, INK))
    B.append(text(470, 80, 'm = k × a', 15, BLUE, 'start')); B.append(text(470, 104, 'n = kʹ × a', 15, RED, 'start'))
    B.append(text(470, 128, 'm + n = (k + kʹ) × a', 15, INK, 'start', 'bold'))
    return svg(W, H, 'Douze carreaux rangés en 3 lignes de 4 et quinze carreaux en 3 lignes de 5 ; mis bout à bout, ils forment 3 lignes de 9 : la somme de deux multiples de 3 est un multiple de 3', B)

# 4. Carré d’un impair : (2k + 1)² = 4k² + 4k + 1 (k = 3)
def f4():
    W, H = 600, 300
    B = []; k = 3; s = 30; x0, y0 = 50, 40
    n = 2 * k + 1
    for i in range(n):
        for j in range(n):
            if i < 2 * k and j < 2 * k: f, c = F_BL, BLUE
            elif i == 2 * k and j == 2 * k: f, c = '#f5b7b1', RED
            else: f, c = F_OR, '#b9770e'
            B.append(rect(x0 + j * s, y0 + i * s, s - 3, s - 3, c, f, 1.2, 3))
    B.append(text(x0 + n * s / 2, y0 + n * s + 26, 'côté 2k + 1 = 7 (k = 3)', 14, MUT))
    tx = 300
    B.append(text(tx, 70, '(2k + 1)² = 4k² + 4k + 1', 17, INK, 'start', 'bold'))
    B.append(rect(tx, 92, 16, 16, BLUE, F_BL, 1.2, 3)); B.append(text(tx + 24, 105, 'carré 2k × 2k : 4k² = 36', 14, INK, 'start'))
    B.append(rect(tx, 120, 16, 16, '#b9770e', F_OR, 1.2, 3)); B.append(text(tx + 24, 133, 'deux bandes de 2k : 4k = 12', 14, INK, 'start'))
    B.append(rect(tx, 148, 16, 16, RED, '#f5b7b1', 1.2, 3)); B.append(text(tx + 24, 161, 'le coin : 1', 14, INK, 'start'))
    B.append(text(tx, 200, '4k² + 4k = 2(2k² + 2k) est pair,', 14, BLUE, 'start'))
    B.append(text(tx, 220, 'donc (2k + 1)² = pair + 1 est impair.', 14, BLUE, 'start'))
    B.append(text(tx, 248, 'Ici : 49 = 48 + 1.', 14, INK, 'start'))
    return svg(W, H, 'Carré de 7 sur 7 carreaux découpé en un carré de 6 sur 6 (4k² = 36), deux bandes de 6 (4k = 12) et un carreau de coin : 49 = 2 × 24 + 1 est impair', B)

# 5. Arbre de décomposition de 360
def f5():
    W, H = 600, 330
    B = []
    nodes = [(360, 2), (180, 2), (90, 2), (45, 3), (15, 3), (5, None)]
    x, y = 100, 40
    for i, (v, p) in enumerate(nodes):
        X, Y = x + i * 52, y + i * 48
        B.append(text(X, Y, str(v), 18, INK, weight='bold'))
        if p:
            B.append(line((X + 6, Y + 6), (X + 40, Y + 32), INK, 1.4))
            B.append(line((X - 6, Y + 6), (X - 34, Y + 32), INK, 1.4))
            B.append(circle((X - 40, Y + 42), 13, RED, F_OR, 1.6))
            B.append(text(X - 40, Y + 48, str(p), 16, RED, weight='bold'))
        else:
            B.append(circle((X, Y - 6), 15, RED, F_OR, 1.6)); B.append(text(X, Y, str(v), 18, RED, weight='bold'))
    B.append(text(300, 318, '360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5', 17, BLUE, weight='bold'))
    B.append(text(380, 60, 'On divise par le plus', 14, MUT, 'start'))
    B.append(text(380, 78, 'petit nombre premier', 14, MUT, 'start'))
    B.append(text(380, 96, 'possible, tant qu’on peut.', 14, MUT, 'start'))
    return svg(W, H, 'Arbre de décomposition : 360 = 2 × 180, 180 = 2 × 90, 90 = 2 × 45, 45 = 3 × 15, 15 = 3 × 5 ; donc 360 = 2³ × 3² × 5', B)

# 6. Plus grand multiple de 7 inférieur ou égal à 52
def f6():
    W, H = 680, 150
    ax = Axis(0, 56, 40, 640, 80)
    B = ax.draw(7, size=13, minor=1)
    for v in range(0, 57, 7):
        B.append(dot((ax.X(v), ax.y), 5, BLUE if v != 49 else RED))
    B.append(line((ax.X(52), ax.y - 30), (ax.X(52), ax.y + 8), INK, 2))
    B.append(text(ax.X(52), ax.y - 36, 'b = 52', 15, INK, weight='bold'))
    B.append(text(ax.X(49), ax.y + 48, '7 × 7 = 49', 14, RED, weight='bold'))
    B.append(text(ax.X(56) + 6, ax.y + 48, '56 > 52', 13, MUT))
    B.append(text(W / 2 - 40, 24, 'Multiples de 7 : 0, 7, 14, … ; le dernier avant 52 est 49 ; reste 52 − 49 = 3', 14, BLUE))
    return svg(W, H, 'Droite graduée de 0 à 56 avec les multiples de 7 ; le dernier multiple avant 52 est 49 = 7 × 7, le suivant 56 dépasse 52', B)

# 7. Engrenages : 12 dents et 18 dents
def f7():
    W, H = 600, 270
    B = []
    def gear(C, R, nb, c, fill):
        P = []
        for i in range(nb * 2):
            a0 = 2 * math.pi * i / (nb * 2)
            r = R if i % 2 == 0 else R - 10
            for t in (a0, a0 + 2 * math.pi / (nb * 2)):
                P.append((C[0] + r * math.cos(t), C[1] + r * math.sin(t)))
        B.append(poly(P, c, fill, 1.6)); B.append(circle(C, 6, c, 'white', 1.6))
    gear((170, 135), 66, 12, BLUE, F_BL)
    gear((330, 135), 96, 18, RED, F_OR)
    B.append(dot((170, 69), 5, INK)); B.append(dot((234, 135), 5, INK))
    B.append(text(170, 230, 'A : 12 dents', 15, BLUE, weight='bold'))
    B.append(text(330, 255, 'B : 18 dents', 15, RED, weight='bold'))
    B.append(text(440, 40, '36 dents passent :', 14, INK, 'start'))
    B.append(text(440, 60, 'A fait 3 tours,', 14, BLUE, 'start'))
    B.append(text(440, 80, 'B fait 2 tours.', 14, RED, 'start'))
    B.append(text(440, 104, '36 = 12 × 3 = 18 × 2', 14, INK, 'start', 'bold'))
    return svg(W, H, 'Deux roues dentées qui s’engrènent : A a 12 dents, B en a 18 ; elles retrouvent leur position de départ quand 36 dents sont passées, après 3 tours de A et 2 tours de B', B)

for name, f in [('multiples-de-3.svg', f1), ('pair-impair-jetons.svg', f2), ('somme-multiples.svg', f3),
                ('carre-impair.svg', f4), ('arbre-360.svg', f5), ('plus-grand-multiple.svg', f6), ('engrenages.svg', f7)]:
    write(OUT, name, f())
