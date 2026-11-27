#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 14 (statistiques à une variable). Usage : python3 outils/relecture/check-14.py"""
import math
from fractions import Fraction as F
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
def dev(tab): return [v for v, n in tab for _ in range(n)]
def moy(L): return F(sum(F(x) for x in L), len(L))
def var(L): m = moy(L); return sum((F(x) - m)**2 for x in L) / len(L)
def med(L):
    L = sorted(L); n = len(L)
    return F(L[n // 2]) if n % 2 else (F(L[n // 2 - 1]) + F(L[n // 2])) / 2
def quart(L, k):  # plus petite valeur atteignant k/4 des effectifs (rang ceil)
    L = sorted(L); return L[math.ceil(F(k * len(L), 4)) - 1]
def classes(eff, a0, h, centres=True):
    N = sum(eff); return F(sum(n * (a0 + h * i + F(h, 2)) for i, n in enumerate(eff)), N)
def estim(eff, a0, h, p):  # interpolation linéaire sur le polygone des fréquences cumulées
    N = sum(eff); c = 0
    for i, n in enumerate(eff):
        if F(c + n, N) >= p: return a0 + h * i + h * (p - F(c, N)) / F(n, N)
        c += n
chk('EG1', F(2*12 + 3*15 + 9, 6) == 13)
chk('EG2', F(18, 10) * 15 + 32 == 59)
S3 = [3, 5, 6, 7, 8, 8, 9, 10, 11, 12, 14, 15, 20]
chk('EG3', (med(S3), quart(S3, 1), quart(S3, 3)) == (9, 7, 12))
S4 = [2, 4, 4, 4, 5, 5, 7, 9]
chk('EG4', moy(S4) == 5 and var(S4) == 4 and sum(F(x) - 5 for x in S4) == 0)
S5 = [1500, 1600, 1700, 1800, 1900]
chk('EG5', moy(S5) == 1700 and med(S5) == 1700 and round(float(moy(S5 + [9700]))) == 3033 and med(S5 + [9700]) == 1750)
T = [8, 12, 15, 10, 5]
chk('EG6', classes(T, 0, 10) == F(234, 10) and [sum(T[:i + 1]) * 2 for i in range(5)] == [16, 40, 70, 90, 100] and estim(T, 0, 10, F(1, 2)) == 20 + F(10, 3))
chk('EG7', (12 - 8, 15 - 6, 16 - 4, 19 - 2) == (4, 9, 12, 17))
def mo_et(L):
    m = sum(L) / len(L); return m, math.sqrt(sum((x - m)**2 for x in L) / len(L))
chk('python', mo_et(S4) == (5.0, 2.0))
chk('pass', moy([1, 2, 3, 4, 5]) == 3 and moy([8, 9, 11, 12, 15]) == 11 and F(17, 10) * 3 + F(59, 10) == 11 and F(17, 10) * F(5, 2) + F(59, 10) == F(1015, 100) and F(17, 10) * 10 + F(59, 10) == F(229, 10))
# Exercices
chk('A1', moy([7, 12, 9, 15, 11, 6]) == 10)
A2 = dev([(8, 3), (10, 5), (12, 8), (15, 4)])
chk('A2', moy(A2) == F(23, 2))
chk('A3', F(4*14 + 2*9 + 3*11 + 16, 10) == F(123, 10))
chk('A4', 3 * 12 - 4 == 32 and 40 * F(105, 100) == 42)
chk('A5', 44 - 31 == 13 and 60 - 44 == 16)
chk('B1', med([3, 8, 5, 12, 9, 7, 10]) == 8)
chk('B2', med([14, 9, 11, 16, 12, 10]) == F(23, 2))
B3 = [2, 3, 5, 6, 6, 7, 8, 9, 10, 12, 13, 15]
chk('B3', (med(B3), quart(B3, 1), quart(B3, 3)) == (F(15, 2), 5, 10))
chk('B4', (med(A2), quart(A2, 1), quart(A2, 3)) == (12, 10, 12))
chk('B5', (max(B3) - min(B3), quart(B3, 3) - quart(B3, 1)) == (13, 5))
chk('C1', moy([3, 5, 7]) == 5 and var([3, 5, 7]) == F(8, 3) and round(math.sqrt(8 / 3), 2) == 1.63)
chk('C2', var([10] * 4) == 0)
C3 = dev([(1, 2), (3, 4), (5, 2)])
chk('C3', moy(C3) == 3 and var(C3) == 2 and round(math.sqrt(2), 2) == 1.41)
L = [5, 6.5, 8, 9.5, 11]  # série témoin de moyenne 8 pour vérifier les transformations
chk('C4', moy([x + 3 for x in L]) == 11 and var([x + 3 for x in L]) == var(L) and var([2 * x for x in L]) == 4 * var(L) and moy([2 * x + 3 for x in L]) == 19)
C5 = [4, 5, 5, 6, 6, 7, 30]
chk('C5', (max(C5) - min(C5), quart(C5, 1), quart(C5, 3)) == (26, 5, 7))
chk('D1', F(60 + 18, 6) == 13)
chk('D2', F(140 - 23, 9) == 13)
chk('D3', (moy([8, 9, 11, 12, 15]), med([8, 9, 11, 12, 15]), moy([8, 9, 11, 12, 50]), med([8, 9, 11, 12, 50])) == (11, 11, 18, 11))
chk('D4', 99 - 80 == 19)
E = [6, 12, 18, 4]
chk('E1', classes(E, 150, 10) == 170)
chk('E2', [F(sum(E[:i + 1]) * 100, 40) for i in range(4)] == [15, 45, 90, 100])
chk('E3', estim(E, 150, 10, F(1, 2)) == 170 + F(10, 9) and round(float(170 + F(10, 9)), 1) == 171.1)
chk('E4', F(15*14 + 20*24 + 5*37, 40) == F(875, 40) and F(15*15 + 20*25 + 5*35, 40) == F(45, 2))
chk('E5', estim(E, 150, 10, F(1, 4)) == 160 + F(10, 3))
chk('F4', F(5, 10) / F(2, 10) == F(5, 2) and F(5, 10) / F(6, 10) < 1)
chk('H1', F(20*12 + 30*9, 50) == F(102, 10))
chk('H2', med([1, 3, 8, 2, 7]) == 3)
H4 = dev([(5, 10), (15, 4), (25, 4), (35, 4), (45, 8)])
chk('H4', 20 <= med(H4) < 30)
chk('I1', moy([1, 2, 9]) == 4 and med([1, 2, 9]) == 2)
chk('I4', 2 * 3 + 5 == 11)
chk('I5', F(17, 10) * F(7, 2) + F(59, 10) == F(1185, 100) and F(17, 10) * 12 + F(59, 10) == F(263, 10))
J1 = [6, 8, 9, 10, 12, 12, 13, 15, 17]
chk('J1', sum(J1) == 102 and round(float(moy(J1)), 2) == 11.33 and med(J1) == 12 and moy(J1 + [4]) == F(106, 10) and med(J1 + [4]) == 11)
J2 = dev([(0, 5), (1, 8), (2, 5), (3, 2)])
chk('J2', moy(J2) == F(6, 5) and var(J2) == F(86, 100) and round(math.sqrt(0.86), 2) == 0.93)
chk('J3', F(40*2000 - 10*3500, 30) == 1500)
chk('J4', F(3, 4) * 9 + 5 == F(1175, 100) and F(3, 4) * 4 == 3 and F(3, 4) * 20 + 5 == 20)
chk('K1', mo_et([3, 5, 7]) == (5.0, 1.632993161855452))
def mediane(L):
    L = sorted(L); n = len(L)
    return L[n // 2] if n % 2 == 1 else (L[n // 2 - 1] + L[n // 2]) / 2
chk('K2', mediane([14, 9, 11, 16, 12, 10]) == 11.5 and repr(mediane([3, 8, 5, 12, 9, 7, 10])) == '8')
K3 = [5, 8, 8, 12, 17]
chk('K3', moy(K3) == 10 and med(K3) == 8 and max(K3) - min(K3) == 12)
K4 = [1, 1, 1, 1, 1, 100]
chk('K4', quart(K4, 3) == 1 and moy(K4) == F(35, 2))
print(f'check-14 : {ok} justes, {len(bad)} faux', bad if bad else '')
