#!/usr/bin/env python3
"""Génère les figures du chapitre 17 (vocabulaire ensembliste et logique)."""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '17-ensembles-et-logique', 'figures')
RS = '#f5c6c0'

def lens(C1, C2, r, fill, c=RED):
    d = math.dist(C1, C2); a = d / 2; h = math.sqrt(r * r - a * a)
    mx, my = (C1[0] + C2[0]) / 2, (C1[1] + C2[1]) / 2
    p1 = (mx, my - h); p2 = (mx, my + h)
    return (f'<path d="M {n(p1[0])} {n(p1[1])} A {n(r)} {n(r)} 0 0 1 {n(p2[0])} {n(p2[1])} '
            f'A {n(r)} {n(r)} 0 0 1 {n(p1[0])} {n(p1[1])} Z" fill="{fill}" stroke="none"/>')

def panneau(B, x0, kind):
    E = (x0 + 10, 40, 190, 150); r = 48; C1 = (x0 + 80, 115); C2 = (x0 + 130, 115)
    if kind == 'comp':
        B.append(rect(*E, INK, RS, 1.5)); B.append(circle(C1, r, BLUE, 'white', 2))
        B.append(text(C1[0], C1[1] + 5, 'A', 16, BLUE, 'middle', 'bold'))
        B.append(text(x0 + 165, 175, 'Ā', 16, RED, 'middle', 'bold'))
    else:
        B.append(rect(*E, INK, 'none', 1.5))
        if kind == 'union':
            B.append(circle(C1, r, 'none', RS, 0)); B.append(circle(C2, r, 'none', RS, 0))
        else:
            B.append(lens(C1, C2, r, RS))
        B.append(circle(C1, r, BLUE, 'none', 2)); B.append(circle(C2, r, GRN, 'none', 2))
        B.append(text(C1[0] - 22, C1[1] + 5, 'A', 16, BLUE, 'middle', 'bold')); B.append(text(C2[0] + 22, C2[1] + 5, 'B', 16, GRN, 'middle', 'bold'))
    B.append(text(x0 + 20, 58, 'E', 14, INK, 'start', 'bold'))
    lab = {'inter': 'A ∩ B : dans A et dans B', 'union': 'A ∪ B : dans A ou dans B', 'comp': 'Ā : dans E, pas dans A'}[kind]
    B.append(text(x0 + 105, 215, lab, 13, RED, 'middle', 'bold'))

def f_operations():
    W, H = 660, 230; B = []
    for i, k in enumerate(['inter', 'union', 'comp']): panneau(B, 10 + i * 215, k)
    return svg(W, H, 'Trois diagrammes dans un ensemble E : en couleur, l’intersection de A et B (éléments dans A et dans B), la réunion de A et B (éléments dans A ou dans B, éventuellement les deux), le complémentaire de A (éléments de E qui ne sont pas dans A)', B)

def f_nombres():
    W, H = 660, 310; B = []; cy = 170
    noms = [('ℕ', '0 ; 7 ; 2026'), ('ℤ', '−3 ; −12'), ('𝔻', '0,25 ; −1,5'), ('ℚ', '1/3 ; −2/7'), ('ℝ', '√2 ; π')]
    fills = [F_BL, F_VE, F_OR, F_GR, 'white']
    L = [30 + (4 - i) * 12 for i in range(5)]; RX = [60 + 60 * i for i in range(5)]; RY = [30 + 25 * i for i in range(5)]
    R = [L[i] + 2 * RX[i] for i in range(5)]
    for i in range(4, -1, -1):
        B.append(f'<ellipse cx="{n(L[i] + RX[i])}" cy="{cy}" rx="{RX[i]}" ry="{RY[i]}" fill="{fills[i]}" stroke="{BLUE}" stroke-width="1.6"/>')
    for i, (s, ex) in enumerate(noms):
        x = L[0] + RX[0] if i == 0 else (R[i - 1] + R[i]) / 2
        B.append(text(x, cy - 8, s, 20, BLUE, 'middle', 'bold')); B.append(text(x, cy + 16, ex, 12, INK))
    B.append(text(W / 2, 22, 'ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ', 17, RED, 'middle', 'bold'))
    return svg(W, H, 'Ensembles de nombres emboîtés : les entiers naturels sont inclus dans les entiers relatifs, eux-mêmes inclus dans les décimaux, puis dans les rationnels, puis dans les réels ; exemples : 7 entier naturel, −3 relatif, 0,25 décimal, 1/3 rationnel, racine de 2 et pi réels non rationnels', B)

def f_produit():
    W, H = 560, 230; B = []; x0, y0, cw, ch = 110, 60, 70, 55
    B.append(text(W / 2, 22, 'D × S : 6 × 2 = 12 couples', 15, RED, 'middle', 'bold'))
    B.append(text(x0 - 55, y0 + ch, 'S', 16, GRN, 'middle', 'bold'))
    B.append(text(x0 + 3 * cw, y0 - 14, 'D (résultat du dé)', 13, BLUE, 'middle', 'bold'))
    for j in range(6):
        B.append(text(x0 + j * cw + cw / 2, y0 + 8 - 2, '', 1))
    for i, s in enumerate(['P', 'F']):
        B.append(text(x0 - 18, y0 + 18 + i * ch + ch / 2, s, 15, GRN, 'middle', 'bold'))
        for j in range(6):
            x = x0 + j * cw; y = y0 + 18 + i * ch
            fill = RS if (j + 1) % 2 == 0 and s == 'P' else 'white'
            B.append(rect(x, y, cw, ch, MUT, fill, 1.2))
            B.append(text(x + cw / 2, y + ch / 2 + 5, f'({j + 1} ; {s})', 13, INK))
    for j in range(6): B.append(text(x0 + j * cw + cw / 2, y0 + 12, str(j + 1), 14, BLUE, 'middle', 'bold'))
    B.append(text(W / 2, 215, 'en couleur : les couples (pair ; P)', 12, RED, 'middle', 'bold'))
    return svg(W, H, 'Produit cartésien de D = {1, 2, 3, 4, 5, 6} (résultat d’un dé) et S = {P, F} (pile ou face) : un tableau de 6 colonnes et 2 lignes contient les 12 couples, de (1 ; P) à (6 ; F) ; les trois couples formés d’un résultat pair et de pile sont colorés', B)

def f_implication():
    W, H = 600, 260; B = []
    B.append(rect(20, 30, 560, 190, INK, 'none', 1.4)); B.append(text(35, 50, 'quadrilatères', 13, MUT, 'start', 'bold'))
    B.append(f'<ellipse cx="300" cy="130" rx="210" ry="80" fill="{F_VE}" stroke="{GRN}" stroke-width="2"/>')
    B.append(f'<ellipse cx="240" cy="130" rx="95" ry="48" fill="{F_BL}" stroke="{BLUE}" stroke-width="2"/>')
    B.append(text(240, 135, 'carrés', 16, BLUE, 'middle', 'bold'))
    B.append(text(420, 125, 'rectangles', 16, GRN, 'middle', 'bold')); B.append(text(420, 145, '(non carrés ici)', 11, GRN))
    B.append(text(300, 245, '« si c’est un carré, alors c’est un rectangle » : vraie ; la réciproque est fausse', 13, RED, 'middle', 'bold'))
    return svg(W, H, 'L’ensemble des carrés est inclus dans l’ensemble des rectangles, lui-même inclus dans l’ensemble des quadrilatères : l’implication « si c’est un carré, alors c’est un rectangle » est vraie, sa réciproque est fausse, car il existe des rectangles hors de l’ensemble des carrés', B)

def f_effectifs():
    W, H = 520, 280; B = []; r = 75; C1 = (200, 150); C2 = (310, 150)
    B.append(rect(30, 25, 460, 230, INK, 'none', 1.4)); B.append(text(45, 45, 'E : 30 élèves', 13, INK, 'start', 'bold'))
    B.append(lens(C1, C2, r, RS))
    B.append(circle(C1, r, BLUE, 'none', 2)); B.append(circle(C2, r, GRN, 'none', 2))
    B.append(text(170, 64, 'A (anglais)', 13, BLUE, 'middle', 'bold')); B.append(text(345, 64, 'B (espagnol)', 13, GRN, 'middle', 'bold'))
    B.append(text(165, 157, '13', 20, BLUE, 'middle', 'bold')); B.append(text(255, 157, '5', 20, RED, 'middle', 'bold')); B.append(text(345, 157, '7', 20, GRN, 'middle', 'bold'))
    B.append(text(450, 235, '5', 20, MUT, 'middle', 'bold'))
    B.append(text(255, 273, 'Card(A) = 18 ; Card(B) = 12 ; Card(A ∩ B) = 5 ; Card(A ∪ B) = 25', 12, RED, 'middle', 'bold'))
    return svg(W, H, 'Diagramme de deux ensembles dans une classe de 30 élèves : 13 élèves font seulement anglais, 5 font anglais et espagnol, 7 seulement espagnol, et 5 ne font ni l’un ni l’autre ; donc 18 font anglais, 12 espagnol et 25 au moins l’une des deux langues', B)

write(OUT, 'operations-ensembles.svg', f_operations())
write(OUT, 'ensembles-nombres.svg', f_nombres())
write(OUT, 'produit-cartesien.svg', f_produit())
write(OUT, 'implication-inclusion.svg', f_implication())
write(OUT, 'diagramme-effectifs.svg', f_effectifs())
