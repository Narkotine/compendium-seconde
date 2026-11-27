#!/usr/bin/env python3
"""Génère les figures du chapitre 16 (probabilités, probabilités conditionnelles)."""
import os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '16-probabilites-conditionnelles', 'figures')

import re
def T(x, y, s, size, c, anchor='middle', weight='bold'):
    """Texte où « P_X(…) » s’affiche avec X en indice."""
    if '_' not in s: return text(x, y, s, size, c, anchor, weight)
    parts = re.split(r'_(\S)', s); body = esc(parts[0])
    for k in range(1, len(parts), 2):
        body += f'<tspan baseline-shift="sub" font-size="{size - 3}">{esc(parts[k])}</tspan>' + esc(parts[k + 1])
    return f'<text x="{n(x)}" y="{n(y)}" font-size="{size}" fill="{c}" text-anchor="{anchor}" font-weight="{weight}">{body}</text>'

def arbre(l1, l2, title, W=560, H=330, ends=None):
    """l1 : [(nom, poids)] du premier niveau ; l2 : [[(nom, poids), ...] pour chaque branche]."""
    B = []; R = (40, H / 2); n1 = len(l1)
    ys1 = [H / 2 + (i - (n1 - 1) / 2) * (H - 40) / n1 for i in range(n1)]
    for i, ((nm, w), y1) in enumerate(zip(l1, ys1)):
        P1 = (200, y1); B.append(line((R[0] + 6, R[1]), (P1[0] - 18, P1[1]), INK, 1.6))
        B.append(T((R[0] + P1[0]) / 2 - 4, (R[1] + P1[1]) / 2 + (-10 if y1 < R[1] else 18), w, 13, BLUE))
        B.append(text(P1[0], P1[1] + 5, nm, 15, INK, 'middle', 'bold'))
        sub = l2[i]; m = len(sub); span = (H - 40) / n1 * 0.72
        for j, (nm2, w2) in enumerate(sub):
            y2 = y1 + (j - (m - 1) / 2) * span / max(m - 1, 1) if m > 1 else y1
            P2 = (380, y2); B.append(line((P1[0] + 18, P1[1]), (P2[0] - 18, P2[1]), INK, 1.6))
            B.append(T((P1[0] + P2[0]) / 2 + 4, (P1[1] + P2[1]) / 2 + (-8 if y2 < y1 else 16), w2, 13, GRN))
            B.append(text(P2[0], P2[1] + 5, nm2, 15, INK, 'middle', 'bold'))
            if ends: B.append(T(410, P2[1] + 5, ends[i][j], 13, RED, 'start'))
    B.append(dot(R, 4, INK))
    return svg(W, H, title, B)

def f_general():
    return arbre([('A', 'P(A)'), ('Ā', 'P(Ā)')], [[('B', 'P_A(B)'), ('B̄', 'P_A(B̄)')], [('B', 'P_Ā(B)'), ('B̄', 'P_Ā(B̄)')]],
                 'Arbre pondéré général : au premier niveau les branches A et non A, de probabilités P(A) et P(non A) ; au second niveau, les branches B et non B portent les probabilités conditionnelles sachant A ou sachant non A ; au bout de chaque chemin, la probabilité de l’intersection, produit des poids',
                 650, 330, [['P(A ∩ B) = P(A) × P_A(B)', 'P(A ∩ B̄)'], ['P(Ā ∩ B)', 'P(Ā ∩ B̄)']])

def f_urne():
    return arbre([('R₁', '3/5'), ('B₁', '2/5')], [[('R₂', '2/4'), ('B₂', '2/4')], [('R₂', '3/4'), ('B₂', '1/4')]],
                 'Arbre du tirage sans remise de deux boules dans une urne de 3 rouges et 2 bleues : premier tirage rouge 3/5 ou bleu 2/5 ; après une rouge, rouge 2/4 ou bleue 2/4 ; après une bleue, rouge 3/4 ou bleue 1/4 ; les produits donnent 3/10, 3/10, 3/10 et 1/10',
                 560, 330, [['3/10', '3/10'], ['3/10', '1/10']])

def f_usine():
    return arbre([('M₁', '0,7'), ('M₂', '0,3')], [[('D', '0,02'), ('D̄', '0,98')], [('D', '0,05'), ('D̄', '0,95')]],
                 'Arbre de la production : 70 % des pièces viennent de la machine 1 et 30 % de la machine 2 ; 2 % des pièces de la machine 1 et 5 % de celles de la machine 2 sont défectueuses ; P(M1 et D) = 0,014 et P(M2 et D) = 0,015',
                 560, 330, [['0,014', '0,686'], ['0,015', '0,285']])

def f_simulation():
    random.seed(2026); W, H = 600, 280; B = []; x0, y0, sx, sy = 60, 240, 0.52, 700
    for j in (0, 0.1, 1 / 6, 0.2, 0.3):
        y = y0 - j * sy; B.append(line((x0, y), (x0 + 1000 * sx, y), '#dcdcdc' if j != 1 / 6 else RED, 1 if j != 1 / 6 else 1.6, None if j != 1 / 6 else '6 4'))
        B.append(text(x0 - 6, y + 4, '1/6' if j == 1 / 6 else str(j).replace('.', ','), 11, RED if j == 1 / 6 else MUT, 'end', 'bold' if j == 1 / 6 else 'normal'))
    B.append(line((x0, y0), (x0 + 1000 * sx + 8, y0), INK, 1.4)); B.append(line((x0, y0), (x0, 20), INK, 1.4))
    for v in range(0, 1001, 200): B.append(text(x0 + v * sx, y0 + 16, str(v), 11, MUT))
    c = 0; pts_ = []
    for n in range(1, 1001):
        c += random.randint(1, 6) == 6; f = c / n
        if n >= 5: pts_.append((x0 + n * sx, y0 - min(f, 0.32) * sy))
    B.append(polyline(pts_, BLUE, 1.8))
    B.append(text(x0 + 1000 * sx, y0 + 34, 'nombre n de lancers', 12, INK, 'end', 'bold')); B.append(text(x0 + 8, 30, 'fréquence des 6', 12, BLUE, 'start', 'bold'))
    return svg(W, H, 'Simulation de 1 000 lancers d’un dé équilibré : la fréquence des 6, d’abord très irrégulière, se stabilise autour de la probabilité 1/6, environ 0,167, représentée en pointillés', B)

def f_bernoulli():
    return arbre([('S', 'p'), ('E', '1 − p')], [[('S', 'p'), ('E', '1 − p')], [('S', 'p'), ('E', '1 − p')]],
                 'Arbre de deux épreuves de Bernoulli identiques et indépendantes, de succès S et d’échec E : chaque branche S a pour poids p et chaque branche E a pour poids 1 − p ; les chemins donnent p², p(1 − p), (1 − p)p et (1 − p)²',
                 560, 330, [['p²', 'p(1 − p)'], ['(1 − p)p', '(1 − p)²']])

for name, g in [('arbre-general', f_general), ('arbre-urne', f_urne), ('arbre-usine', f_usine), ('simulation-de', f_simulation), ('arbre-bernoulli', f_bernoulli)]:
    write(OUT, name + '.svg', g())
