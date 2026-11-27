#!/usr/bin/env python3
"""Génère les figures du chapitre 11 (fonctions affines, signes) dans 11-fonctions-affines-signes/figures/."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from repere import Rep, courbe
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '11-fonctions-affines-signes', 'figures')

def f1():
    r = Rep(-2, 6, -3, 9); W, H = r.size(); B = r.grid()
    B += courbe(r, lambda x: 2 * x - 1, -1, 5)
    B.append(r.seg((1, 1), (4, 1), GRN, 2.2, '6 4')); B.append(r.seg((4, 1), (4, 7), RED, 2.2, '6 4'))
    B.append(r.lab(2.5, 0.4, 'b − a = 3', 13, GRN, weight='bold')); B.append(r.lab(4.2, 4, 'f(b) − f(a) = 6', 13, RED, 'start', 'bold'))
    B += r.pt((1, 1), 'A(1 ; 1)', -30, -6); B += r.pt((4, 7), 'B(4 ; 7)', -32, -4); B += r.pt((0, -1), 'p = −1', 30, 14, BLUE)
    B.append(r.lab(-1.9, 8.3, 'y = 2x − 1 : taux 6 / 3 = 2 = m', 13, BLUE, 'start', 'bold'))
    return svg(W, H, 'Droite y = 2x − 1 : ordonnée à l’origine −1 ; entre les points A(1 ; 1) et B(4 ; 7), x augmente de 3 et y de 6 : le taux d’accroissement 6 ÷ 3 = 2 est le coefficient directeur m', B)

def f2():
    W, H = 620, 280; B = []
    for k, (m, p, z, title) in enumerate([(2, -4, 2, 'y = 2x − 4 (m > 0)'), (-1, 3, 3, 'y = −x + 3 (m < 0)')]):
        r = Rep(-2, 6, -4, 4, 30, 20); ox = k * 310
        g = [e.replace('<line', '<line transform="translate(%d,0)"' % ox).replace('<text', '<text transform="translate(%d,0)"' % ox).replace('<polyline', '<polyline transform="translate(%d,0)"' % ox).replace('<polygon', '<polygon transform="translate(%d,0)"' % ox).replace('<circle', '<circle transform="translate(%d,0)"' % ox) for e in r.grid(labels=False)]
        B += g
        f = lambda x, m=m, p=p: m * x + p
        def T(e): return e.replace('<polyline', '<polyline transform="translate(%d,0)"' % ox).replace('<line', '<line transform="translate(%d,0)"' % ox).replace('<text', '<text transform="translate(%d,0)"' % ox).replace('<circle', '<circle transform="translate(%d,0)"' % ox)
        neg = (r.x0, z) if m > 0 else (z, r.x1); pos = (z, r.x1) if m > 0 else (r.x0, z)
        for e in courbe(r, f, *pos, GRN, 3): B.append(T(e))
        for e in courbe(r, f, *neg, RED, 3): B.append(T(e))
        B.append(T(dot(r.P(z, 0), 4.5, INK))); B.append(T(r.lab(z, -0.8, str(z), 13, INK, weight='bold')))
        B.append(T(r.lab(2, 3.4, title, 13, INK, weight='bold')))
        B.append(T(r.lab(pos[0] + (pos[1] - pos[0]) / 2, -3.4, '+ (au-dessus)', 12, GRN, weight='bold'))); B.append(T(r.lab(neg[0] + (neg[1] - neg[0]) / 2, -3.4, '− (au-dessous)', 12, RED, weight='bold')))
    return svg(W, H, 'Signe de mx + p : pour y = 2x − 4 (m > 0), négatif avant 2 et positif après ; pour y = −x + 3 (m < 0), positif avant 3 et négatif après ; la partie verte de la droite est au-dessus de l’axe, la rouge au-dessous', B)

def tab_signes(cols, rows, title, w=600):
    """cols : abscisses (textes) ; rows : (libellé, liste de cellules entre/aux colonnes : alternance intervalle, point...)."""
    n = len(cols); rh = 34; H = 20 + rh * (len(rows) + 1); x0 = 150; dx = (w - x0 - 30) / (n - 1)
    B = [rect(10, 10, w - 20, H - 20, INK, 'none', 1.4), line((x0 - 20, 10), (x0 - 20, H - 10), INK, 1.2)]
    B.append(text(80, 10 + rh * 0.65, 'x', 15, INK, weight='bold', italic=True))
    for i, c in enumerate(cols): B.append(text(x0 + i * dx, 10 + rh * 0.65, c, 13, INK))
    for j, (lab, cells) in enumerate(rows):
        y = 10 + rh * (j + 1); B.append(line((10, y), (w - 10, y), INK, 1.2))
        B.append(text(80, y + rh * 0.65, lab, 13, INK if j < len(rows) - 1 else RED, weight='bold'))
        for i, c in enumerate(cells):
            X = x0 + i * dx / 2
            if c == '||': B.append(line((X - 2, y), (X - 2, y + rh), INK, 1.2)); B.append(line((X + 2, y), (X + 2, y + rh), INK, 1.2))
            elif c == '|': B.append(line((X, y), (X, y + rh), MUT, 0.8, '3 3'))
            elif c == '0': B.append(line((X, y), (X, y + rh), MUT, 0.8, '3 3')); B.append(text(X, y + rh * 0.65, '0', 14, INK, weight='bold'))
            elif c: B.append(text(X, y + rh * 0.65, c, 16, GRN if c == '+' else RED, weight='bold'))
    return svg(w, H, title, B)

def f3():
    return tab_signes(['−∞', '2', '3', '+∞'], [('2x − 4', ['', '−', '0', '+', '|', '+', '']), ('−x + 3', ['', '+', '|', '+', '0', '−', '']), ('produit', ['', '−', '0', '+', '0', '−', ''])],
                      'Tableau de signes du produit (2x − 4)(−x + 3) : 2x − 4 s’annule en 2, −x + 3 en 3 ; le produit est négatif avant 2, positif entre 2 et 3, négatif après 3')

def f4():
    return tab_signes(['−∞', '−2', '1', '+∞'], [('x + 2', ['', '−', '0', '+', '|', '+', '']), ('x − 1', ['', '−', '|', '−', '0', '+', '']), ('quotient', ['', '+', '0', '−', '||', '+', ''])],
                      'Tableau de signes du quotient (x + 2)/(x − 1) : zéro en −2, valeur interdite 1 marquée d’une double barre ; positif avant −2, négatif entre −2 et 1, positif après 1')

def f5():
    r = Rep(-3, 5, -9, 4); W, H = r.size(); B = r.grid()
    f = lambda x: 2 * (x + 1) * (x - 3)
    B += courbe(r, f, -2.2, 4.2)
    B.append(r.seg((1, -8), (1, 4), MUT, 1.3, '5 4'))
    B += r.pt((-1, 0), '−1', -12, -8, RED); B += r.pt((3, 0), '3', 10, -8, RED); B += r.pt((1, -8), 'sommet (1 ; −8)', 58, 4, INK)
    B.append(r.lab(1.8, -4.5, 'y = 2(x + 1)(x − 3)', 13, BLUE, 'start', 'bold')); B.append(r.lab(1.1, 3.3, 'x = 1', 12, MUT, 'start'))
    return svg(W, H, 'Parabole y = 2(x + 1)(x − 3) : elle coupe l’axe des abscisses en −1 et 3 ; elle est sous l’axe entre ces racines ; son sommet, d’abscisse 1 (milieu des racines), est le point (1 ; −8)', B)

def f6():
    sx, sy = 13, 0.028; Wd, Hd = 90 + 40 * sx, 60 + 9000 * sy
    P = lambda x, y: (60 + x * sx, 20 + (9000 - y) * sy)
    T = lambda R: 0 if R <= 10 else (0.2 * (R - 10) * 1000 if R <= 30 else (4000 + 0.4 * (R - 30) * 1000))
    B = []
    for i in range(0, 41, 5): B.append(line(P(i, 0), P(i, 9000), '#dcdcdc', 1)); B.append(text(P(i, 0)[0], P(i, 0)[1] + 15, f'{i}', 11, MUT))
    for j in range(0, 9001, 2000): B.append(line(P(0, j), P(40, j), '#dcdcdc', 1)); B.append(text(P(0, j)[0] - 6, P(0, j)[1] + 4, f'{j:,}'.replace(',', ' '), 11, MUT, 'end'))
    B.append(polyline([P(0, 0), P(10, 0), P(30, 4000), P(40, 8000)], BLUE, 2.8))
    for xx in (10, 30): B.append(dot(P(xx, T(xx)), 4, BLUE))
    B.append(text(P(20, 2000)[0] - 10, P(20, 2000)[1] - 12, 'pente 20 %', 13, RED, 'end', 'bold')); B.append(text(P(35, 6000)[0] - 10, P(35, 6000)[1] - 12, 'pente 40 %', 13, RED, 'end', 'bold'))
    B.append(text(P(40, 0)[0], P(40, 0)[1] + 32, 'revenu R (milliers d’euros)', 12, INK, 'end', 'bold')); B.append(text(P(0, 9000)[0] + 8, P(0, 9000)[1] + 12, 'impôt (€)', 12, INK, 'start', 'bold'))
    return svg(Wd, Hd, 'Barème simplifié affine par morceaux : impôt nul jusqu’à 10 000 € de revenu, puis 20 % de la part comprise entre 10 000 € et 30 000 €, puis 40 % au-delà ; la courbe est formée de trois segments de pentes 0, 20 % et 40 %', B)

def f7():
    r = Rep(0, 30, 0, 130, 1, 1)
    sx, sy = 17, 2.2; Wd, Hd = 80 + 30 * sx, 50 + 130 * sy
    P = lambda x, y: (50 + x * sx, 20 + (130 - y) * sy)
    B = []
    for i in range(0, 31, 5): B.append(line(P(i, 0), P(i, 130), '#dcdcdc', 1)); B.append(text(P(i, 0)[0], P(i, 0)[1] + 15, str(i), 11, MUT))
    for j in range(0, 131, 20): B.append(line(P(0, j), P(30, j), '#dcdcdc', 1)); B.append(text(P(0, j)[0] - 6, P(0, j)[1] + 4, str(j), 11, MUT, 'end'))
    B.append(line(P(0, 120), P(30, 0), BLUE, 2.6)); B.append(line(P(3, 0), P(30, 54), GRN, 2.6))
    B.append(dot(P(21, 36), 4.5, RED)); B.append(text(P(22, 22)[0], P(22, 22)[1], 'équilibre (21 ; 36)', 13, RED, 'start', 'bold'))
    B.append(text(P(4, 104)[0], P(4, 104)[1], 'demande d(p) = 120 − 4p', 13, BLUE, 'start', 'bold')); B.append(text(P(14, 50)[0], P(14, 50)[1] - 34, 'offre o(p) = 2p − 6', 13, GRN, 'start', 'bold'))
    B.append(text(P(30, 0)[0], P(30, 0)[1] + 32, 'prix p (€)', 12, INK, 'end', 'bold')); B.append(text(P(0, 130)[0] + 8, P(0, 130)[1] + 12, 'quantité', 12, INK, 'start', 'bold'))
    return svg(Wd, Hd, 'Offre et demande : la demande d(p) = 120 − 4p diminue avec le prix, l’offre o(p) = 2p − 6 augmente ; les deux droites se coupent au point d’équilibre p = 21 €, quantité 36', B)

for name, g in [('taux-accroissement', f1), ('signe-affine', f2), ('tableau-produit', f3), ('tableau-quotient', f4), ('parabole-racines', f5), ('bareme-morceaux', f6), ('offre-demande', f7)]:
    write(OUT, name + '.svg', g())
