#!/usr/bin/env python3
"""Génère les figures du chapitre 13 (information chiffrée : proportions, évolutions)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '13-information-chiffree', 'figures')

def f_prop():
    W, H = 600, 230; B = []
    B.append(rect(20, 30, 560, 150, INK, F_GR, 1.6)); B.append(text(30, 22, 'E : tous les élèves (100 %)', 13, INK, 'start', 'bold'))
    B.append(rect(20, 30, 336, 150, BLUE, F_BL, 1.6)); B.append(text(188, 60, 'F : filles = 60 % de E', 13, BLUE, 'middle', 'bold'))
    B.append(rect(20, 120, 336, 60, GRN, F_VE, 1.6)); B.append(text(188, 146, 'A : filles du club = 40 % de F', 12, GRN, 'middle', 'bold'))
    B.append(text(188, 166, 'soit 0,6 × 0,4 = 24 % de E', 12, GRN, 'middle', 'bold'))
    B.append(text(468, 110, 'garçons : 40 % de E', 13, MUT, 'middle', 'bold'))
    B.append(text(300, 210, 'proportion de A dans E = (proportion de A dans F) × (proportion de F dans E)', 12, INK))
    return svg(W, H, 'Pourcentage de pourcentage : les filles F représentent 60 % des élèves E ; les filles du club A représentent 40 % des filles ; donc A représente 0,6 × 0,4 = 24 % des élèves', B)

def chain(vals, cms, labs, title, W=620, H=150, colors=None):
    B = []; k = len(vals); dx = (W - 120) / (k - 1)
    for i, v in enumerate(vals):
        x = 60 + i * dx
        B.append(rect(x - 46, 50, 92, 44, INK, F_BL if i else F_GR, 1.5, 6)); B.append(text(x, 78, v, 16, INK, 'middle', 'bold'))
    for i, (cm, lab) in enumerate(zip(cms, labs)):
        x1 = 60 + i * dx + 48; x2 = 60 + (i + 1) * dx - 48; c = (colors or [RED] * len(cms))[i]
        B.append(arrow((x1, 60), (x2, 60), c, 2, 9)); B.append(text((x1 + x2) / 2, 42, cm, 14, c, 'middle', 'bold')); B.append(text((x1 + x2) / 2, 120, lab, 13, c, 'middle', 'bold'))
    return svg(W, H, title, B)

def f_cm():
    return chain(['80 €', '92 €'], ['× 1,15'], ['+ 15 %'], 'Coefficient multiplicateur : passer de 80 € à 92 €, c’est multiplier par 92 ÷ 80 = 1,15, soit une hausse de 15 %', 420)

def f_succ():
    return chain(['100', '110', '99'], ['× 1,1', '× 0,9'], ['+ 10 %', '− 10 %'], 'Évolutions successives : 100 augmenté de 10 % donne 110, puis diminué de 10 % donne 99 ; le coefficient global est 1,1 × 0,9 = 0,99, soit une baisse de 1 %', 560, 150, [GRN, RED])

def f_rec():
    W, H = 460, 190; B = []
    for x, v in ((90, '80 €'), (370, '100 €')): B.append(rect(x - 46, 70, 92, 44, INK, F_BL, 1.5, 6)); B.append(text(x, 98, v, 16, INK, 'middle', 'bold'))
    B.append(arrow((140, 78), (320, 78), GRN, 2)); B.append(text(230, 64, '× 1,25 (+ 25 %)', 14, GRN, 'middle', 'bold'))
    B.append(arrow((320, 106), (140, 106), RED, 2)); B.append(text(230, 132, '× 1/1,25 = × 0,8 (− 20 %)', 14, RED, 'middle', 'bold'))
    B.append(text(230, 170, 'l’évolution réciproque a pour coefficient l’inverse', 12, MUT))
    return svg(W, H, 'Évolution réciproque : de 80 € à 100 €, coefficient 1,25 (hausse de 25 %) ; pour revenir de 100 € à 80 €, coefficient 1 ÷ 1,25 = 0,8 (baisse de 20 %)', B)

def f_interets():
    W, H = 620, 300; B = []; X0, Y0 = 60, 250; sx = 50; sy = 0.25
    for j in range(1000, 1801, 200): y = Y0 - (j - 900) * sy; B.append(line((X0, y), (X0 + 11 * sx, y), '#dcdcdc', 1)); B.append(text(X0 - 6, y + 4, f'{j:,}'.replace(',', ' '), 11, MUT, 'end'))
    B.append(line((X0, Y0), (X0 + 11 * sx, Y0), INK, 1.4)); B.append(line((X0, Y0), (X0, 20), INK, 1.4))
    for nn in range(0, 11):
        s = 1000 + 50 * nn; c = 1000 * 1.05 ** nn; x = X0 + 25 + nn * sx
        B.append(rect(x - 16, Y0 - (s - 900) * sy, 14, (s - 900) * sy, BLUE, F_BL, 1)); B.append(rect(x, Y0 - (c - 900) * sy, 14, (c - 900) * sy, GRN, F_VE, 1))
        B.append(text(x, Y0 + 15, str(nn), 11, MUT))
    B.append(text(X0 + 25 + 10 * sx, Y0 - (1628.89 - 900) * sy - 6, '1 628,89', 11, GRN, 'middle', 'bold')); B.append(text(X0 + 15 + 10 * sx, Y0 - (1500 - 900) * sy + 14, '1 500', 11, BLUE, 'end', 'bold'))
    B.append(rect(X0 + 20, 26, 12, 12, BLUE, F_BL, 1)); B.append(text(X0 + 38, 37, 'intérêts simples : + 50 € par an', 12, BLUE, 'start', 'bold'))
    B.append(rect(X0 + 20, 46, 12, 12, GRN, F_VE, 1)); B.append(text(X0 + 38, 57, 'intérêts composés : × 1,05 par an', 12, GRN, 'start', 'bold'))
    B.append(text(X0 + 11 * sx, Y0 + 34, 'années', 12, INK, 'end', 'bold')); B.append(text(X0 - 50, 16, 'capital (€, axe commençant à 900)', 11, INK, 'start'))
    return svg(W, H, 'Capital de 1 000 € placé à 5 % pendant 10 ans : en intérêts simples il gagne 50 € par an et atteint 1 500 € ; en intérêts composés il est multiplié par 1,05 chaque année et atteint environ 1 628,89 €', B)

def f_axe():
    W, H = 620, 260; B = []
    def panel(ox, y0, title):
        out = [text(ox + 130, 22, title, 13, INK, 'middle', 'bold')]; X0, Y0, hh = ox + 50, 220, 170
        lo = y0; sc = hh / (105 - lo)
        for j in ([100, 102, 104] if lo == 100 else [0, 25, 50, 75, 100]):
            y = Y0 - (j - lo) * sc; out.append(line((X0, y), (X0 + 190, y), '#dcdcdc', 1)); out.append(text(X0 - 6, y + 4, str(j), 11, MUT, 'end'))
        out.append(line((X0, Y0), (X0 + 190, Y0), INK, 1.4)); out.append(line((X0, Y0), (X0, Y0 - hh - 6), INK, 1.4))
        for i, (v, lab) in enumerate(((102, '2024'), (104, '2025'))):
            x = X0 + 40 + i * 90; h = (v - lo) * sc
            out.append(rect(x, Y0 - h, 50, h, BLUE, F_BL, 1.4)); out.append(text(x + 25, Y0 - h - 6, str(v), 12, BLUE, 'middle', 'bold')); out.append(text(x + 25, Y0 + 16, lab, 11, MUT))
        return out
    B += panel(10, 100, 'axe commençant à 100'); B += panel(320, 0, 'axe commençant à 0')
    return svg(W, H, 'Même donnée, deux graphiques : un indice passe de 102 à 104 ; avec un axe commençant à 100, la seconde barre paraît deux fois plus haute ; avec un axe commençant à 0, on voit une hausse d’environ 2 %', B)

for name, g in [('pourcentage-de-pourcentage', f_prop), ('coefficient-multiplicateur', f_cm), ('evolutions-successives', f_succ), ('evolution-reciproque', f_rec), ('interets-simples-composes', f_interets), ('axe-tronque', f_axe)]:
    write(OUT, name + '.svg', g())
