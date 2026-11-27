#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 15 (tableaux croisés). Usage : python3 outils/relecture/check-15.py"""
from fractions import Fraction as F
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
T = {'2de': [90, 30, 40, 40], '1re': [60, 30, 30, 30], 'Tle': [30, 20, 20, 30]}
col = [sum(T[k][j] for k in T) for j in range(4)]; N = sum(col)
chk('tableau', col == [180, 80, 90, 100] and N == 450 and [sum(v) for v in T.values()] == [200, 150, 100])
chk('EG2', T['Tle'][2] == 20 and N - col[0] == 270 and 200 + col[1] - T['2de'][1] == 250)
chk('EG3', (190 - 110, 240 - 110, 130 + 80, 80 + 80) == (80, 130, 210, 160) and 210 + 190 == 400 and 240 + 160 == 400)
chk('EG4', F(col[0], N) == F(2, 5) and F(90, 200) == F(9, 20) and F(90, 180) == F(1, 2))
c = F(35, 100) * 800; fc = F(40, 100) * c; fn = F(55, 100) * (800 - c)
chk('EG5', (c, fc, fn, fc + fn) == (280, 112, 286, 398) and round(float(fc / (fc + fn)) * 100, 1) == 28.1 and round(168 / 402 * 100, 1) == 41.8)
chk('EG6', F(30, 200) == F(15, 100) and F(20, 100) == F(20, 100))
rep = {k: [F(100 * x, sum(v)) for x in v] for k, v in T.items()}
chk('EG7', rep == {'2de': [45, 15, 20, 20], '1re': [40, 20, 20, 20], 'Tle': [30, 20, 20, 30]})
niveau = ["2de", "1re", "2de", "Tle", "2de", "1re", "Tle", "2de"]
transport = ["bus", "velo", "velo", "bus", "pied", "bus", "voiture", "bus"]
R = range(len(niveau))
chk('py1', (sum(1 for i in R if niveau[i] == "2de" and transport[i] == "bus"), sum(1 for i in R if niveau[i] == "2de" or transport[i] == "velo"), sum(1 for i in R if not transport[i] == "bus")) == (2, 5, 4))
eff = lambda a, b: sum(1 for i in R if niveau[i] == a and transport[i] == b)
chk('py2', [[eff(n, t) for t in ["bus", "velo", "pied", "voiture"]] for n in ["2de", "1re", "Tle"]] == [[2, 1, 1, 0], [1, 1, 0, 0], [1, 0, 0, 1]] and eff("2de", "bus") / 4 == 0.5)
# Exercices
chk('A3', (T['Tle'][2], col[1], N - 200, 150 - T['1re'][3]) == (20, 80, 250, 120))
chk('A4', (200 + 180 - 90, 200 - 90, 80 - 30) == (290, 110, 50))
chk('B1', (160 - 96 - 12, 300 - 160, 180 - 96, 12 + 18, 140 - 84 - 18, 52 + 38) == (52, 140, 84, 30, 38, 90) and 180 + 90 + 30 == 300)
chk('B2', (45 - 20 - 10, 200 - 20 - 150, 90 - 30 - 30, 150 - 15 - 30, 100 - 10 - 30) == (15, 30, 30, 105, 60) and 150 + 105 + 60 == 315 and 45 + 90 + 315 == 450)
chk('B3', (250 - 140, 110 - 60, 175 - 60, 140 - 115, 250 - 175) == (110, 50, 115, 25, 75))
y = F(45, 100) * 1200
chk('B4', (y, F(3, 10) * y, y - F(3, 10) * y, F(1, 2) * (1200 - y)) == (540, 162, 378, 330) and 162 + 330 == 492)
chk('B5', (F(25, 100) * 480, F(35, 100) * 520, F(302, 1000)) == (120, 182, F(302, 1000)))
chk('C1', sum(F(x, N) for x in col) == 1 and F(80, 450) == F(8, 45) and F(100, 450) == F(2, 9))
chk('C2', [round(x / 450 * 100, 1) for x in (200, 150, 100)] == [44.4, 33.3, 22.2])
chk('C3', [F(x, 200) for x in (36, 64, 44, 56, 80, 120)] == [F(18, 100), F(32, 100), F(22, 100), F(28, 100), F(4, 10), F(6, 10)])
chk('C4', (1 - F('0.12') - F('0.18') - F('0.34'), F('0.12') + F('0.18'), F('0.12') + F('0.34')) == (F('0.36'), F('0.3'), F('0.46')))
chk('D1', F(30, 100) == F(3, 10))
chk('D2', F(30, 80) == F(375, 1000))
chk('D3', F(40, 200) == F(30, 150) == F(20, 100) == F(90, 450))
chk('D4', (F(36, 100), F(36, 80)) == (F(36, 100), F(45, 100)))
chk('D5', [F(100 * T[k][3], 100) for k in T] == [40, 30, 30])
chk('E2', F(30, 80) == F(375, 1000))
chk('E4', (F(30, 120), F(16, 40)) == (F(1, 4), F(2, 5)))
chk('E5', (F(60, 150), F(60, 180)) == (F(2, 5), F(1, 3)))
SX, SY = [60, 90, 30, 20], [20, 20, 5, 5]
chk('F1', F(60 + 90, 200) == F(3, 4) and F(40, 50) == F(4, 5))
chk('F4', [F(100 * x, 200) for x in SX] == [30, 45, 15, 10] and [F(100 * x, 50) for x in SY] == [40, 40, 10, 10] and F(80, 250) == F(32, 100))
chk('H2', F(150, 350) == F(3, 7) and round(3 / 7 * 100, 1) == 42.9)
chk('H4', F(30, 200) < F(20, 100))
chk('I2', F(200, 450) * F(90, 200) == F(90, 450) == F(1, 5))
chk('I3', F('0.48') * F('0.25') + F('0.52') * F('0.35') == F('0.302'))
chk('I4', (F(82, 500), F(37, 500)) == (F(164, 1000), F(74, 1000)) and F(2, 100) < F(12, 400) and F(80, 400) < F(25, 100))
chk('I5', 60 < 100 and 60 + 90 >= 101)
v = F(6, 10) * 2000; mv = F(2, 100) * v; mn = F(1, 10) * (2000 - v)
chk('J1', (v, mv, mn, mv + mn) == (1200, 24, 80, 104) and round(float(mv / (mv + mn)) * 100, 1) == 23.1)
chk('J2', (F(9, 10) * 100, F(5, 100) * 9900, 90 + 495) == (90, 495, 585) and round(90 / 585 * 100, 1) == 15.4)
chk('J3', (20 + 15 + 45, F(20, 200), F(15, 300), F(45, 1500)) == (80, F(1, 10), F(1, 20), F(3, 100)) and 2000 - 80 == 1920)
chk('J4', (F(75, 200), F(75, 300)) == (F(375, 1000), F(1, 4)))
sexe = ["F", "G", "F", "F", "G", "G", "F", "G", "F", "G"]
sport = ["oui", "non", "oui", "non", "oui", "oui", "non", "non", "oui", "oui"]
Q = range(10)
chk('K1', (sum(1 for i in Q if sexe[i] == "F" and sport[i] == "oui"), sum(1 for i in Q if sexe[i] == "G" or sport[i] == "non"), sum(1 for i in Q if not sport[i] == "oui")) == (3, 7, 4))
e2 = lambda s, sp: sum(1 for i in Q if sexe[i] == s and sport[i] == sp)
chk('K2', [(e2(s, "oui"), e2(s, "non")) for s in "FG"] == [(3, 2), (3, 2)] and e2("F", "oui") / 5 == 0.6)
chk('K3', (F(10, 20), F(10, 40)) == (F(1, 2), F(1, 4)) and 10 + 10 + 30 + 50 == 100)
print(f'check-15 : {ok} justes, {len(bad)} faux', bad if bad else '')
