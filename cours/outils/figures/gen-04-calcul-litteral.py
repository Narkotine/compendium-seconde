#!/usr/bin/env python3
"""Génère les figures du chapitre 04 (calcul littéral) dans 04-calcul-litteral/figures/."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '04-calcul-litteral', 'figures')

def brace_h(x1, x2, y, lab, c=INK, up=True, size=15):
    d = -1 if up else 1
    out = [line((x1, y), (x1, y + 6 * d * -1), c, 1.2), line((x2, y), (x2, y + 6 * d * -1), c, 1.2), line((x1, y), (x2, y), c, 1.2)]
    out.append(text((x1 + x2) / 2, y + (-8 if up else 20), lab, size, c, weight='bold', italic=True))
    return out
def brace_v(x, y1, y2, lab, c=INK, size=15):
    return [line((x, y1), (x, y2), c, 1.2), line((x, y1), (x + 6, y1), c, 1.2), line((x, y2), (x + 6, y2), c, 1.2),
            text(x - 8, (y1 + y2) / 2 + 5, lab, size, c, 'end', 'bold', True)]

# 1. Double distributivité : rectangle (a + b)(c + d)
def f1():
    W, H = 560, 280
    B = []; x0, y0 = 90, 50; a, b, c, d = 200, 90, 120, 70
    B.append(rect(x0, y0, a, c, BLUE, F_BL, 1.6)); B.append(rect(x0 + a, y0, b, c, BLUE, F_VE, 1.6))
    B.append(rect(x0, y0 + c, a, d, BLUE, F_OR, 1.6)); B.append(rect(x0 + a, y0 + c, b, d, BLUE, F_GR, 1.6))
    for (X, Y, s) in [(x0 + a / 2, y0 + c / 2, 'ac'), (x0 + a + b / 2, y0 + c / 2, 'bc'), (x0 + a / 2, y0 + c + d / 2, 'ad'), (x0 + a + b / 2, y0 + c + d / 2, 'bd')]:
        B.append(text(X, Y + 6, s, 18, INK, weight='bold', italic=True))
    B += brace_h(x0, x0 + a, y0 - 10, 'a'); B += brace_h(x0 + a, x0 + a + b, y0 - 10, 'b')
    B += brace_v(x0 - 10, y0, y0 + c, 'c'); B += brace_v(x0 - 10, y0 + c, y0 + c + d, 'd')
    B.append(text(x0 + (a + b) / 2, y0 + c + d + 34, '(a + b)(c + d) = ac + ad + bc + bd', 17, RED, weight='bold'))
    return svg(W, H, 'Rectangle de côtés a + b et c + d découpé en quatre rectangles d’aires ac, bc, ad et bd : (a + b)(c + d) = ac + ad + bc + bd', B)

# 2. (a + b)² = a² + 2ab + b²
def f2():
    W, H = 600, 300
    B = []; x0, y0 = 70, 40; a, b = 160, 70
    B.append(rect(x0, y0, a, a, BLUE, F_BL, 1.6)); B.append(rect(x0 + a, y0, b, a, '#b9770e', F_OR, 1.6))
    B.append(rect(x0, y0 + a, a, b, '#b9770e', F_OR, 1.6)); B.append(rect(x0 + a, y0 + a, b, b, RED, '#f5b7b1', 1.6))
    B.append(text(x0 + a / 2, y0 + a / 2 + 7, 'a²', 22, BLUE, weight='bold', italic=True))
    B.append(text(x0 + a + b / 2, y0 + a / 2 + 6, 'ab', 18, '#b9770e', weight='bold', italic=True))
    B.append(text(x0 + a / 2, y0 + a + b / 2 + 6, 'ab', 18, '#b9770e', weight='bold', italic=True))
    B.append(text(x0 + a + b / 2, y0 + a + b / 2 + 6, 'b²', 18, RED, weight='bold', italic=True))
    B += brace_h(x0, x0 + a, y0 - 10, 'a'); B += brace_h(x0 + a, x0 + a + b, y0 - 10, 'b')
    B += brace_v(x0 - 10, y0, y0 + a, 'a'); B += brace_v(x0 - 10, y0 + a, y0 + a + b, 'b')
    tx = 340
    B.append(text(tx, 110, '(a + b)² = a² + 2ab + b²', 18, INK, 'start', 'bold'))
    B.append(text(tx, 140, 'Deux rectangles ab,', 14, '#b9770e', 'start'))
    B.append(text(tx, 158, 'pas un seul !', 14, '#b9770e', 'start'))
    B.append(text(tx, 196, '(a + b)² ≠ a² + b²', 16, RED, 'start', 'bold'))
    return svg(W, H, 'Carré de côté a + b découpé en un carré a², un carré b² et deux rectangles ab : (a + b)² = a² + 2ab + b², et non a² + b²', B)

# 3. a² − b² = (a − b)(a + b)
def f3():
    W, H = 660, 260
    B = []; x0, y0 = 50, 40; a, b = 170, 70
    B.append(rect(x0, y0, a, a, BLUE, F_BL, 1.6))
    B.append(rect(x0 + a - b, y0 + a - b, b, b, RED, 'white', 1.6, 0))
    B.append(line((x0 + a - b, y0), (x0 + a - b, y0 + a - b), BLUE, 1.2, '5 4'))
    B.append(text(x0 + a - b / 2, y0 + a - b / 2 + 6, 'b²', 18, RED, weight='bold', italic=True))
    B.append(text(x0 + (a - b) / 2, y0 + a / 2, 'a² − b²', 16, BLUE, weight='bold', italic=True))
    B += brace_h(x0, x0 + a, y0 - 10, 'a')
    # recomposition
    X0 = 380; Y0 = 90
    B.append(arrow((240, 130), (290, 130), MUT, 1.6))
    B.append(rect(X0, Y0, a + b, a - b, BLUE, F_BL, 1.6))
    B.append(line((X0 + a, Y0), (X0 + a, Y0 + a - b), BLUE, 1.2, '5 4'))
    B += brace_h(X0, X0 + a + b, Y0 - 10, 'a + b')
    B += brace_v(X0 - 10, Y0, Y0 + a - b, 'a − b')
    B.append(text(X0 + (a + b) / 2, Y0 + a - b + 40, 'a² − b² = (a − b)(a + b)', 17, RED, weight='bold'))
    return svg(W, H, 'Un carré a² auquel on retire un carré b² ; la bande restante se recompose en un rectangle de côtés a + b et a − b : a² − b² = (a − b)(a + b)', B)

# 4. Cylindre V = πr²h
def f4():
    W, H = 520, 280
    B = []; cx, top, h, rx, ry = 150, 60, 160, 80, 22
    B.append(f'<path d="M{cx - rx},{top} L{cx - rx},{top + h} A{rx},{ry} 0 0 0 {cx + rx},{top + h} L{cx + rx},{top}" fill="{F_BL}" stroke="{BLUE}" stroke-width="2"/>')
    B.append(f'<ellipse cx="{cx}" cy="{top}" rx="{rx}" ry="{ry}" fill="{F_VE}" stroke="{BLUE}" stroke-width="2"/>')
    B.append(f'<path d="M{cx - rx},{top + h} A{rx},{ry} 0 0 1 {cx + rx},{top + h}" fill="none" stroke="{BLUE}" stroke-width="1.4" stroke-dasharray="5 4"/>')
    B.append(line((cx, top), (cx + rx, top), RED, 2)); B.append(text(cx + rx / 2, top - 6, 'r', 17, RED, weight='bold', italic=True))
    B.append(line((cx + rx + 18, top), (cx + rx + 18, top + h), RED, 1.6)); B.append(text(cx + rx + 28, top + h / 2, 'h', 17, RED, 'start', 'bold', True))
    tx = 300
    B.append(text(tx, 90, 'V = πr²h', 20, INK, 'start', 'bold'))
    B.append(text(tx, 130, 'Isoler h :', 15, BLUE, 'start'))
    B.append(text(tx, 154, 'h = V / (πr²)', 16, BLUE, 'start', 'bold'))
    B.append(text(tx, 190, 'Isoler r (r > 0) :', 15, BLUE, 'start'))
    B.append(text(tx, 214, 'r = √(V / (πh))', 16, BLUE, 'start', 'bold'))
    return svg(W, H, 'Cylindre de rayon r et de hauteur h, de volume V = πr²h ; on en déduit h = V / (πr²) et, comme r est positif, r = √(V / (πh))', B)

# 5. Moyennes : demi-cercle de diamètre a + b, hauteur √(ab)
def f5():
    W, H = 600, 270
    B = []; a, b = 90, 250; u = 1; x0, y0 = 60, 230
    R_ = (a + b) / 2; C = (x0 + R_, y0); P = (x0 + a, y0)
    hgt = math.sqrt(a * b)
    B.append(arc(C, R_, 180, 0, BLUE, 2)); B.append(line((x0, y0), (x0 + a + b, y0), INK, 2))
    B.append(line(P, (P[0], y0 - hgt), RED, 2.4)); B.append(line(C, (C[0], y0 - R_), BLUE, 1.6, '6 4'))
    B.append(dot(P, 4, INK)); B.append(dot(C, 4, INK)); B.append(dot((P[0], y0 - hgt), 4, RED))
    B.append(text(x0 + a / 2, y0 + 22, 'a', 16, INK, weight='bold', italic=True))
    B.append(text(x0 + a + b / 2 + 30, y0 + 22, 'b', 16, INK, weight='bold', italic=True))
    B.append(text(P[0] - 8, y0 - hgt / 2, '√(ab)', 15, RED, 'end', 'bold'))
    B.append(text(C[0] + 8, y0 - R_ / 2, '(a + b)/2', 15, BLUE, 'start', 'bold'))
    B.append(text(W / 2, 22, 'La hauteur √(ab) ne dépasse jamais le rayon (a + b)/2', 15, INK, weight='bold'))
    return svg(W, H, 'Demi-cercle de diamètre a + b ; la hauteur élevée au point qui sépare a et b mesure √(ab), le rayon mesure (a + b)/2 : la moyenne géométrique est inférieure à la moyenne arithmétique', B)

# 6. Programme de calcul : (x + 3)² − x² = 6x + 9, découpage
def f6():
    W, H = 600, 290
    B = []; x0, y0 = 60, 30; x, t = 150, 50
    B.append(rect(x0, y0, x + t, x + t, '#b9770e', F_OR, 1.6))
    B.append(rect(x0, y0, x, x, BLUE, 'white', 1.6))
    B.append(text(x0 + x / 2, y0 + x / 2 + 6, 'x² retiré', 15, BLUE, weight='bold'))
    B.append(text(x0 + x + t / 2, y0 + x / 2, '3x', 15, '#b9770e', weight='bold', italic=True))
    B.append(text(x0 + x / 2, y0 + x + t / 2 + 6, '3x', 15, '#b9770e', weight='bold', italic=True))
    B.append(text(x0 + x + t / 2, y0 + x + t / 2 + 6, '9', 15, '#b9770e', weight='bold'))
    B += brace_h(x0, x0 + x, y0 + x + t + 18, 'x', up=False); B += brace_h(x0 + x, x0 + x + t, y0 + x + t + 18, '3', up=False)
    tx = 320
    B.append(text(tx, 80, '(x + 3)² − x²', 18, INK, 'start', 'bold'))
    B.append(text(tx, 110, '= 3x + 3x + 9', 16, '#b9770e', 'start'))
    B.append(text(tx, 136, '= 6x + 9', 16, '#b9770e', 'start', 'bold'))
    B.append(text(tx, 172, '= 3(2x + 3)', 16, RED, 'start', 'bold'))
    return svg(W, H, 'Carré de côté x + 3 dont on retire le carré x² : il reste deux bandes 3x et un carré de 9, soit (x + 3)² − x² = 6x + 9 = 3(2x + 3)', B)

for name, f in [('double-distributivite.svg', f1), ('carre-somme.svg', f2), ('difference-carres.svg', f3),
                ('cylindre-isoler.svg', f4), ('moyennes-demi-cercle.svg', f5), ('programme-calcul-aire.svg', f6)]:
    write(OUT, name, f())
