#!/usr/bin/env python3
"""Génère les figures du chapitre 03 (puissances, racines carrées) dans 03-puissances-racines/figures/."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '03-puissances-racines', 'figures')
M = '−'

# 1. Échelle des puissances de 2 : on divise par 2 en descendant
def f1():
    W, H = 700, 190
    B = []
    vals = [(3, '8'), (2, '4'), (1, '2'), (0, '1'), (-1, '1/2'), (-2, '1/4'), (-3, '1/8')]
    x0, dx, y = 60, 96, 80
    for i, (e, v) in enumerate(vals):
        x = x0 + i * dx
        B.append(rect(x - 36, y - 30, 72, 60, BLUE if e >= 0 else RED, F_BL if e > 0 else (F_GR if e == 0 else F_OR), 1.6, 8))
        B.append(text(x, y - 6, f'2^{e}'.replace('^', '') if False else '', 1))
        B.append(f'<text x="{n(x - 4)}" y="{n(y - 4)}" font-size="18" fill="{INK}" text-anchor="middle" font-weight="bold">2<tspan dy="-8" font-size="12">{str(e).replace("-", M)}</tspan></text>')
        B.append(text(x, y + 20, v, 15, INK))
        if i < len(vals) - 1:
            B.append(arrow((x + 30, y + 44), (x + dx - 30, y + 44), MUT, 1.4, 7))
            B.append(text(x + dx / 2, y + 62, '÷ 2', 13, MUT))
    B.append(text(W / 2, 24, 'Chaque fois que l’exposant baisse de 1, on divise par 2 : 2⁰ = 1 et 2⁻ⁿ = 1/2ⁿ', 15, BLUE, weight='bold'))
    return svg(W, H, 'Puissances de 2 de 2³ = 8 à 2⁻³ = 1/8 ; en baissant l’exposant de 1, on divise par 2 : 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8', B)

# 2. Carré d’aire a, de côté √a
def f2():
    W, H = 560, 250
    B = []
    s = 150; x0, y0 = 60, 50
    B.append(rect(x0, y0, s, s, BLUE, F_BL, 2))
    B.append(text(x0 + s / 2, y0 + s / 2 + 6, 'aire 7', 18, BLUE, weight='bold'))
    B.append(text(x0 + s / 2, y0 + s + 26, 'côté √7 ≈ 2,65', 15, RED, weight='bold'))
    B.append(text(x0 - 10, y0 + s / 2, '√7', 15, RED, 'end', 'bold'))
    tx = 260
    B.append(text(tx, 80, '√a est le nombre positif', 15, INK, 'start'))
    B.append(text(tx, 100, 'dont le carré vaut a (a ⩾ 0).', 15, INK, 'start'))
    B.append(text(tx, 136, '(√7)² = 7', 16, BLUE, 'start', 'bold'))
    B.append(text(tx, 162, '√49 = 7 car 7 ⩾ 0 et 7² = 49', 15, INK, 'start'))
    B.append(text(tx, 188, '√(−4) n’existe pas : un carré', 14, MUT, 'start'))
    B.append(text(tx, 206, 'n’est jamais négatif.', 14, MUT, 'start'))
    return svg(W, H, 'Carré d’aire 7 : son côté mesure √7, environ 2,65 ; √a est le nombre positif dont le carré vaut a', B)

# 3. Contre-exemple √(9 + 16) ≠ √9 + √16 : triangle 3-4-5
def f3():
    W, H = 600, 260
    B = []
    u = 40; A = (70, 220); Bp = (70 + 4 * u, 220); C = (70, 220 - 3 * u)
    B.append(poly([A, Bp, C], INK, F_VE, 2))
    B.append(polyline([(A[0] + 14, A[1]), (A[0] + 14, A[1] - 14), (A[0], A[1] - 14)], INK, 1.4))
    B.append(text(A[0] + 2 * u, A[1] + 22, '√16 = 4', 15, BLUE, weight='bold'))
    B.append(text(A[0] - 10, A[1] - 1.5 * u, '√9 = 3', 15, BLUE, 'end', 'bold'))
    B.append(text(A[0] + 2 * u + 18, A[1] - 1.5 * u - 12, '√(9 + 16) = 5', 15, RED, 'start', 'bold'))
    tx = 300
    B.append(text(tx, 70, 'Pythagore : hypoténuse² = 9 + 16 = 25', 14, INK, 'start'))
    B.append(text(tx, 94, 'donc hypoténuse = √25 = 5,', 14, INK, 'start'))
    B.append(text(tx, 130, 'alors que √9 + √16 = 3 + 4 = 7.', 14, INK, 'start'))
    B.append(text(tx, 170, '√(a + b) ≠ √a + √b', 18, RED, 'start', 'bold'))
    B.append(text(tx, 196, 'Le chemin direct est plus court', 13, MUT, 'start'))
    B.append(text(tx, 214, 'que le détour par l’angle droit.', 13, MUT, 'start'))
    return svg(W, H, 'Triangle rectangle de côtés 3 et 4 : l’hypoténuse vaut √(9 + 16) = 5, alors que √9 + √16 = 7 ; donc √(a + b) n’est pas égal à √a + √b', B)

# 4. Seuil : 1,05ⁿ dépasse 2 à n = 15
def f4():
    W, H = 680, 300
    B = []
    x0, y0, w, h = 60, 250, 580, 200
    vmax = 2.4
    B.append(arrow((x0, y0), (x0 + w + 10, y0), INK, 1.6)); B.append(arrow((x0, y0), (x0, y0 - h - 15), INK, 1.6))
    for v in (1, 2):
        y = y0 - v / vmax * h
        B.append(line((x0 - 5, y), (x0 + w, y), RED if v == 2 else MUT, 1.2, '5 4'))
        B.append(text(x0 - 10, y + 5, str(v), 13, RED if v == 2 else MUT, 'end'))
    bw = w / 18
    for i in range(0, 18):
        v = 1.05 ** i; x = x0 + 6 + i * bw; y = y0 - v / vmax * h
        c = RED if v > 2 else BLUE
        B.append(rect(x, y, bw - 8, y0 - y, c, F_OR if v > 2 else F_BL, 1.2))
        if i % 2 == 1: B.append(text(x + (bw - 8) / 2, y0 + 18, str(i), 12, INK))
    B.append(text(x0 + 6 + 14 * bw + (bw - 8) / 2, y0 - 1.05 ** 14 / vmax * h - 8, '1,98', 11, BLUE))
    B.append(text(x0 + 6 + 15 * bw + (bw - 8) / 2, y0 - 1.05 ** 15 / vmax * h - 8, '2,08', 11, RED, weight='bold'))
    B.append(text(x0 + w, y0 + 36, 'n', 14, INK, 'end', italic=True))
    B.append(text(x0 + 12, 30, 'Valeurs de 1,05ⁿ : la première qui dépasse 2 est obtenue pour n = 15', 14, BLUE, 'start', 'bold'))
    return svg(W, H, 'Diagramme en barres de 1,05 puissance n pour n de 0 à 17 ; les barres grandissent ; 1,05¹⁴ ≈ 1,98 reste sous 2 et 1,05¹⁵ ≈ 2,08 est la première valeur qui dépasse 2', B)

# 5. Échelle des puissances de 10
def f5():
    W, H = 700, 200
    ax = Axis(-10, 8, 40, 660, 110)
    B = [arrow((ax.x0 - 10, ax.y), (ax.x1 + 20, ax.y), INK, 1.8)]
    for e in range(-10, 9, 2):
        x = ax.X(e); B.append(line((x, ax.y - 7), (x, ax.y + 7), INK, 1.6))
        B.append(f'<text x="{n(x)}" y="{n(ax.y + 28)}" font-size="14" fill="{INK}" text-anchor="middle">10<tspan dy="-7" font-size="10">{str(e).replace("-", M)}</tspan></text>')
    items = [(-10, 'atome', '10⁻¹⁰ m'), (-6, 'bactérie', '10⁻⁶ m'), (-3, 'fourmi', '10⁻³ m'), (0, 'enfant', '1 m'), (4, 'ville', '10⁴ m'), (7, 'Terre', '1,3 × 10⁷ m')]
    for i, (e, nom, v) in enumerate(items):
        x = ax.X(e if nom != 'Terre' else 7.1); yy = 50 if i % 2 == 0 else 72
        B.append(line((x, yy + 6), (x, ax.y - 8), BLUE, 1.2, '3 3')); B.append(dot((x, ax.y), 4, RED))
        B.append(text(x, yy - 6, nom, 13, BLUE, weight='bold')); B.append(text(x, yy + 6, v, 11, MUT))
    B.append(text(W / 2, 178, 'Chaque graduation : × 100. Un ordre de grandeur, c’est la puissance de 10 la plus proche.', 13, INK))
    return svg(W, H, 'Échelle des longueurs en puissances de 10, de 10⁻¹⁰ m (un atome) à 10⁷ m (la Terre), en passant par une bactérie, une fourmi, un enfant et une ville', B)

# 6. √(a²) = |a| sur la droite
def f6():
    W, H = 620, 150
    ax = Axis(-4, 4, 60, 560, 85)
    B = ax.draw(1, size=14)
    B.append(dot((ax.X(-3), ax.y), 6, RED)); B.append(dot((ax.X(3), ax.y), 6, BLUE))
    B.append(text(ax.X(-3), ax.y - 18, 'a = −3', 14, RED, weight='bold'))
    B.append(text(ax.X(3), ax.y - 18, '√(a²) = √9 = 3', 14, BLUE, weight='bold'))
    B.append(f'<path d="M{n(ax.X(-3))},{n(ax.y + 34)} Q{n(ax.X(0))},{n(ax.y + 60)} {n(ax.X(3))},{n(ax.y + 34)}" fill="none" stroke="{MUT}" stroke-width="1.4" stroke-dasharray="5 4"/>')
    B.append(text(W / 2, 28, 'Élever au carré efface le signe ; la racine carrée rend le nombre positif : √(a²) = |a|', 14, INK))
    return svg(W, H, 'Sur la droite numérique, a = −3 et √(a²) = √9 = 3 sont symétriques par rapport à 0 : √(a²) est la valeur absolue de a', B)

for name, f in [('puissances-de-2.svg', f1), ('carre-aire-racine.svg', f2), ('racine-somme-contre-exemple.svg', f3),
                ('seuil-puissances.svg', f4), ('echelle-puissances-10.svg', f5), ('racine-carre-valeur-absolue.svg', f6)]:
    write(OUT, name, f())
