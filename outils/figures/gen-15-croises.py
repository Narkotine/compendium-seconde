#!/usr/bin/env python3
"""Génère les figures du chapitre 15 (croisement de deux variables qualitatives)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '15-tableaux-croises', 'figures')
NIV = ['Seconde', 'Première', 'Terminale']; TR = ['bus', 'vélo', 'à pied', 'voiture']
TAB = [[90, 30, 40, 40], [60, 30, 30, 30], [30, 20, 20, 30]]
COL = [(BLUE, F_BL), (GRN, F_VE), ('#b9770e', F_OR), (MUT, F_GR)]

def f_parmi():
    W, H = 620, 230; B = []
    B.append(text(155, 22, '90 parmi 200 secondes', 13, BLUE, 'middle', 'bold')); B.append(text(465, 22, '90 parmi 180 élèves venant en bus', 13, GRN, 'middle', 'bold'))
    B.append(rect(30, 40, 250, 120, BLUE, F_BL, 1.6)); B.append(rect(30, 40, 112.5, 120, RED, '#f5c6c0', 1.6))
    B.append(text(86, 105, '90', 18, RED, 'middle', 'bold')); B.append(text(211, 105, '110', 16, BLUE, 'middle', 'bold'))
    B.append(text(155, 185, 'fréquence de « bus » parmi les secondes', 12, INK)); B.append(text(155, 205, '90 / 200 = 45 %', 14, RED, 'middle', 'bold'))
    B.append(rect(340, 40, 250, 120, GRN, F_VE, 1.6)); B.append(rect(340, 40, 125, 120, RED, '#f5c6c0', 1.6))
    B.append(text(402, 105, '90', 18, RED, 'middle', 'bold')); B.append(text(527, 105, '90', 16, GRN, 'middle', 'bold'))
    B.append(text(465, 185, 'fréquence de « seconde » parmi les bus', 12, INK)); B.append(text(465, 205, '90 / 180 = 50 %', 14, RED, 'middle', 'bold'))
    return svg(W, H, 'Le même effectif 90 (secondes venant en bus) rapporté à deux sous-populations : parmi les 200 secondes, il représente 45 % ; parmi les 180 élèves venant en bus, il représente 50 %', B)

def legend(B, x, y, labels, cols):
    for i, (lab, (c, f)) in enumerate(zip(labels, cols)):
        B.append(rect(x + i * 110, y - 10, 12, 12, c, f, 1.2)); B.append(text(x + i * 110 + 18, y, lab, 12, c, 'start', 'bold'))

def f_groupees():
    W, H = 620, 300; B = []; x0, y0, sy = 60, 250, 2
    for j in range(0, 101, 20): y = y0 - j * sy; B.append(line((x0, y), (590, y), '#dcdcdc', 1)); B.append(text(x0 - 6, y + 4, str(j), 11, MUT, 'end'))
    B.append(line((x0, y0), (590, y0), INK, 1.4)); B.append(line((x0, y0), (x0, 40), INK, 1.4))
    for g, row in enumerate(TAB):
        gx = x0 + 30 + g * 175
        for k, v in enumerate(row):
            c, f = COL[k]; B.append(rect(gx + k * 32, y0 - v * sy, 28, v * sy, c, f, 1.2)); B.append(text(gx + k * 32 + 14, y0 - v * sy - 5, str(v), 11, c, 'middle', 'bold'))
        B.append(text(gx + 62, y0 + 18, NIV[g], 12, INK, 'middle', 'bold'))
    legend(B, 90, 28, TR, COL)
    return svg(W, H, 'Diagramme en barres groupées des effectifs : en seconde 90 bus, 30 vélo, 40 à pied, 40 voiture ; en première 60, 30, 30, 30 ; en terminale 30, 20, 20, 30', B)

def empilees(rows, labels, cats, cols, title, W=620):
    H = 70 + 52 * len(rows); B = []; x0, wbar = 110, 460
    for i, row in enumerate(rows):
        y = 50 + i * 52; tot = sum(row); x = x0
        B.append(text(x0 - 8, y + 22, labels[i], 12, INK, 'end', 'bold'))
        for k, v in enumerate(row):
            w = wbar * v / tot; c, f = cols[k]; B.append(rect(x, y, w, 34, c, f, 1.2))
            p = 100 * v / tot; B.append(text(x + w / 2, y + 22, f'{p:g} %'.replace('.', ','), 12, c, 'middle', 'bold')); x += w
    for j in range(0, 101, 25): X = x0 + wbar * j / 100; B.append(text(X, H - 6, f'{j} %', 11, MUT))
    legend(B, x0, 28, cats, cols)
    return svg(W, H, title, B)

def f_empilees():
    return empilees(TAB, NIV, TR, COL, 'Diagramme en barres empilées à 100 % : répartition des moyens de transport dans chaque niveau ; en seconde 45 % bus, 15 % vélo, 20 % à pied, 20 % voiture ; en première 40 %, 20 %, 20 %, 20 % ; en terminale 30 %, 20 %, 20 %, 30 %')

SAT = [[60, 90, 30, 20], [20, 20, 5, 5]]; SC = ['très satisfait', 'satisfait', 'peu satisfait', 'pas satisfait']
SCOL = [(GRN, F_VE), (BLUE, F_BL), ('#b9770e', F_OR), (RED, '#f5c6c0')]
def f_sat_emp():
    return empilees(SAT, ['magasin X', 'magasin Y'], SC, SCOL, 'Barres empilées à 100 % de la satisfaction des clients : magasin X (200 clients) 30 % très satisfaits, 45 % satisfaits, 15 % peu satisfaits, 10 % pas satisfaits ; magasin Y (50 clients) 40 %, 40 %, 10 %, 10 %')

def f_sat_grp():
    W, H = 620, 280; B = []; x0, y0, sy = 60, 240, 2
    for j in range(0, 101, 20): y = y0 - j * sy; B.append(line((x0, y), (590, y), '#dcdcdc', 1)); B.append(text(x0 - 6, y + 4, str(j), 11, MUT, 'end'))
    B.append(line((x0, y0), (590, y0), INK, 1.4)); B.append(line((x0, y0), (x0, 30), INK, 1.4))
    for k in range(4):
        gx = x0 + 40 + k * 130
        for m, (c, f) in enumerate(((BLUE, F_BL), (GRN, F_VE))):
            v = SAT[m][k]; B.append(rect(gx + m * 40, y0 - v * sy, 36, v * sy, c, f, 1.2)); B.append(text(gx + m * 40 + 18, y0 - v * sy - 5, str(v), 11, c, 'middle', 'bold'))
        B.append(text(gx + 38, y0 + 18, SC[k], 11, INK, 'middle', 'bold'))
    legend(B, 380, 40, ['magasin X', 'magasin Y'], [(BLUE, F_BL), (GRN, F_VE)])
    return svg(W, H, 'Barres groupées des effectifs de satisfaction : magasin X 60 très satisfaits, 90 satisfaits, 30 peu satisfaits, 20 pas satisfaits ; magasin Y 20, 20, 5, 5 ; les barres de X paraissent bien plus hautes car X a quatre fois plus de clients', B)

for name, g in [('parmi-deux-references', f_parmi), ('barres-groupees-transport', f_groupees), ('barres-empilees-transport', f_empilees), ('satisfaction-empilees', f_sat_emp), ('satisfaction-groupees', f_sat_grp)]:
    write(OUT, name + '.svg', g())
