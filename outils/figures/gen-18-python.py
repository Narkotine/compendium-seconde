#!/usr/bin/env python3
"""Génère les figures du chapitre 18 (algorithmique et programmation en Python)."""
import os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '18-algorithmique-python', 'figures')

def boite(B, x, y, w, h, s, c=BLUE, f=F_BL, size=14, mono=True):
    B.append(rect(x, y, w, h, c, f, 1.6, 6))
    B.append(f'<text x="{n(x + w / 2)}" y="{n(y + h / 2 + 5)}" font-size="{size}" fill="{INK}" text-anchor="middle"' + (' font-family="Courier New, monospace"' if mono else '') + f'>{esc(s)}</text>')

def losange(B, C, w, h, s, size=13):
    x, y = C
    B.append(poly([(x, y - h / 2), (x + w / 2, y), (x, y + h / 2), (x - w / 2, y)], RED, F_OR, 1.6))
    B.append(f'<text x="{n(x)}" y="{n(y + 5)}" font-size="{size}" fill="{INK}" text-anchor="middle" font-family="Courier New, monospace">{esc(s)}</text>')

def f_affectation():
    W, H = 640, 200; B = []
    etapes = [('a = 3', 3, None), ('b = a + 2', 3, 5), ('a = 2 * b', 10, 5), ('a = a + 1', 11, 5)]
    for i, (ins, a, b) in enumerate(etapes):
        x = 20 + i * 155
        B.append(f'<text x="{n(x + 65)}" y="34" font-size="14" fill="{RED}" text-anchor="middle" font-family="Courier New, monospace" font-weight="bold">{esc(ins)}</text>')
        B.append(text(x + 30, 70, 'a', 14, BLUE, 'middle', 'bold')); B.append(text(x + 100, 70, 'b', 14, GRN, 'middle', 'bold'))
        boite(B, x + 5, 80, 50, 46, str(a), BLUE, F_BL, 18)
        boite(B, x + 75, 80, 50, 46, '' if b is None else str(b), GRN, F_VE, 18)
        if i < 3: B.append(arrow((x + 133, 103), (x + 152, 103), MUT, 1.6, 7))
    B.append(text(W / 2, 170, 'chaque affectation remplace le contenu d’une variable ; l’ordre des instructions compte', 13, INK))
    return svg(W, H, 'Évolution du contenu de deux variables a et b au fil de quatre affectations : a = 3 donne a égal à 3 ; b = a + 2 donne b égal à 5 ; a = 2 * b donne a égal à 10 ; a = a + 1 donne a égal à 11, b restant égal à 5', B)

def f_si():
    W, H = 560, 300; B = []
    boite(B, 200, 20, 160, 40, 'x = ...', MUT, F_GR)
    B.append(arrow((280, 60), (280, 92), INK, 1.6, 8))
    losange(B, (280, 130), 200, 76, 'x >= 0 ?')
    B.append(arrow((180, 130), (110, 130), INK, 1.6, 8)); B.append(text(150, 120, 'non', 13, RED, 'middle', 'bold'))
    B.append(arrow((380, 130), (450, 130), INK, 1.6, 8)); B.append(text(410, 120, 'oui', 13, GRN, 'middle', 'bold'))
    boite(B, 20, 110, 90, 40, 'y = -x', BLUE, F_BL)
    boite(B, 450, 110, 90, 40, 'y = x', BLUE, F_BL)
    B.append(polyline([(65, 150), (65, 220), (270, 220)], INK, 1.6)); B.append(polyline([(495, 150), (495, 220), (290, 220)], INK, 1.6))
    B.append(arrow((280, 220), (280, 240), INK, 1.6, 8))
    boite(B, 200, 240, 160, 40, 'return y', MUT, F_GR)
    return svg(W, H, 'Organigramme d’une instruction conditionnelle : on teste si x est positif ou nul ; si oui, y prend la valeur x ; sinon, y prend la valeur −x ; les deux branches se rejoignent et la fonction renvoie y, la distance de x à zéro', B)

def f_tantque():
    W, H = 600, 330; B = []
    boite(B, 170, 15, 220, 40, 'n = 0 ; u = 1', MUT, F_GR)
    B.append(arrow((280, 55), (280, 85), INK, 1.6, 8))
    losange(B, (280, 125), 220, 80, 'u <= 1000 ?')
    B.append(arrow((280, 165), (280, 200), INK, 1.6, 8)); B.append(text(295, 188, 'oui', 13, GRN, 'start', 'bold'))
    boite(B, 170, 200, 220, 40, 'u = 2 * u ; n = n + 1', BLUE, F_BL, 13)
    B.append(polyline([(170, 220), (80, 220), (80, 125), (170, 125)], INK, 1.6)); B.append(arrow((150, 125), (170, 125), INK, 1.6, 8))
    B.append(text(80, 250, 'on recommence', 12, MUT))
    B.append(arrow((390, 125), (465, 125), INK, 1.6, 8)); B.append(text(425, 115, 'non', 13, RED, 'middle', 'bold'))
    boite(B, 465, 105, 110, 40, 'return n', MUT, F_GR)
    B.append(text(280, 300, 'u vaut 1, 2, 4, …, 1024 : la boucle s’arrête quand n = 10', 13, RED, 'middle', 'bold'))
    return svg(W, H, 'Organigramme d’une boucle non bornée tant que : partant de n = 0 et u = 1, tant que u est inférieur ou égal à 1000, on double u et on ajoute 1 à n ; quand u dépasse 1000, la boucle s’arrête et l’on renvoie n, qui vaut 10 car 2 puissance 10 vaut 1024', B)

def f_simulation():
    random.seed(2026); N = 1000
    cnt = {s: 0 for s in range(2, 13)}
    for _ in range(N): cnt[random.randint(1, 6) + random.randint(1, 6)] += 1
    W, H = 620, 300; B = []; x0, y0, bw, sy = 70, 250, 44, 1.2
    for v in range(0, 201, 50):
        y = y0 - v * sy; B.append(line((x0, y), (x0 + 11 * bw + 20, y), '#dcdcdc', 1)); B.append(text(x0 - 8, y + 4, str(v), 11, MUT, 'end'))
    for i, s in enumerate(range(2, 13)):
        x = x0 + 10 + i * bw; h = cnt[s] * sy
        B.append(rect(x, y0 - h, bw - 10, h, BLUE, F_BL, 1.3))
        th = N * (6 - abs(s - 7)) / 36 * sy
        B.append(line((x - 3, y0 - th), (x + bw - 7, y0 - th), RED, 2, '5,3'))
        B.append(text(x + (bw - 10) / 2, y0 + 16, str(s), 12, INK))
    B.append(line((x0, y0), (x0 + 11 * bw + 20, y0), INK, 1.4)); B.append(line((x0, y0), (x0, 25), INK, 1.4))
    B.append(text(x0 + 4, 22, 'effectif', 12, BLUE, 'start', 'bold')); B.append(text(x0 + 11 * bw + 20, y0 + 36, 'somme des deux dés', 12, INK, 'end', 'bold'))
    B.append(text(W - 20, 40, '— — effectif attendu par le modèle', 12, RED, 'end', 'bold'))
    return svg(W, H, 'Diagramme en bâtons de la série statistique obtenue en appelant 1 000 fois une fonction qui renvoie la somme de deux dés simulés : les effectifs observés des sommes 2 à 12 sont proches des effectifs attendus par le modèle, en pointillés, maximaux pour la somme 7', B), cnt

write(OUT, 'affectations.svg', f_affectation())
write(OUT, 'organigramme-si.svg', f_si())
write(OUT, 'organigramme-tant-que.svg', f_tantque())
s, cnt = f_simulation(); write(OUT, 'simulation-sommes.svg', s); print(cnt)
