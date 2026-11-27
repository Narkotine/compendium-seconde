#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 18 (Python) en exécutant les programmes du chapitre.
Usage : python3 outils/relecture/check-18.py"""
import io, contextlib, random
from math import sqrt, pi
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
def sortie(code, env=None):
    buf = io.StringIO(); env = {} if env is None else env
    with contextlib.redirect_stdout(buf): exec(code, env)
    return buf.getvalue().split(), env
# Cours
e = {}; exec("a = 3\nb = a + 2\na = 2 * b\na = a + 1", e); chk('EG1', (e['a'], e['b']) == (11, 5))
chk('EG2', (type(10 / 2), 10 / 2, 7 // 2, 7 % 2, 7 > 2, "7" + "2") == (float, 5.0, 3, 1, True, "72"))
def distance_a_zero(x):
    if x >= 0: y = x
    else: y = -x
    return y
chk('EG3', (distance_a_zero(5), distance_a_zero(-2)) == (5, 2))
def somme(n):
    s = 0
    for i in range(1, n + 1): s = s + i
    return s
chk('EG4', somme(4) == 10 and somme(100) == 5050 and 50 * 101 == 5050)
def seuil():
    n, u = 0, 1
    while u <= 1000: u = 2 * u; n = n + 1
    return n
chk('EG5', seuil() == 10 and 2 ** 9 == 512)
out, _ = sortie("def est_multiple(a, b):\n    return a % b == 0\ncompteur = 0\nfor a in range(1, 101):\n    if est_multiple(a, 7):\n        compteur = compteur + 1\nprint(compteur)")
chk('EG6', out == ['14'] and 21 % 7 == 0 and 22 % 7 != 0)
random.seed(1); r = random.Random(7)
f7 = sum(1 for _ in range(200000) if r.randint(1, 6) + r.randint(1, 6) == 7) / 200000
chk('EG7', abs(f7 - 1 / 6) < 0.01)
def produit(n):
    p = 1
    for i in range(1, n + 1): p = p * i
    return p
chk('EG8', produit(4) == 24)
chk('machine', (0.1 + 0.2 == 0.3) is False and repr(0.1 + 0.2) == '0.30000000000000004')
L = [12, 15, 9, 14]; chk('passerelles', (len(L), L[0], sum(L), sum(L) / len(L)) == (4, 12, 50, 12.5))
u = 1000
for i in range(3): u = u * 1.05
chk('suite', u == 1157.625 and 1000 + 3 * 50 == 1150)
# Exercices
chk('A1', [type(v).__name__ for v in (12, 12.5, "12", 3 < 2, 9 / 3, 9 // 3, "vrai", True)] == ['int', 'float', 'str', 'bool', 'float', 'int', 'str', 'bool'])
e = {}; exec("a = 5\nb = 3\na = a + b\nb = a - b\na = a - b", e); chk('A2', (e['a'], e['b']) == (3, 5))
chk('A3', (17 // 5, 17 % 5, 2 ** 10, 7 / 2, "ab" * 3, (3 + 4) * 2 ** 2) == (3, 2, 1024, 3.5, "ababab", 28))
e = {}; exec("x = 2\nx = x * x\nx = x * x\nx = x + 1", e); chk('A5', e['x'] == 17)
def tarif(age):
    if age < 12: prix = 5
    elif age < 18: prix = 7
    elif age < 65: prix = 10
    else: prix = 6
    return prix
chk('B2', [tarif(a) for a in (8, 12, 17, 25, 70)] == [5, 7, 7, 10, 6])
def solution(a, b):
    if a != 0: return -b / a
    else: return "pas une seule solution"
chk('B4', solution(2, -6) == 3.0 and type(solution(2, -6)) is float)
bis = lambda n: (n % 4 == 0 and n % 100 != 0) or n % 400 == 0
chk('B5', [bis(n) for n in (2024, 1900, 2000, 2026)] == [True, False, True, False])
chk('C1', sum(i ** 2 for i in range(1, 11)) == 385)
s = 0; tr = []
for i in range(1, 5): s = s + 2 * i; tr.append(s)
chk('C2', tr == [2, 6, 12, 20])
def doublement():
    n, c = 0, 1
    while c < 2: c = c * 1.05; n = n + 1
    return n
chk('C3', doublement() == 15 and round(1.05 ** 14, 3) == 1.980 and round(1.05 ** 15, 3) == 2.079)
chk('C4', sum(1 for n in range(1, 101) if n % 3 == 0 or n % 5 == 0) == 47 == 33 + 20 - 6)
def suite():
    u, k = 2, 0
    while u < 100: u = u + 7; k = k + 1
    return u, k
chk('C5', suite() == (100, 14))
f = lambda x: x ** 2 - 3 * x + 1
chk('D1', (f(2), f(-1), f(0.5)) == (-1, 5, -0.25))
chk('D2', sqrt((3 - 0) ** 2 + (4 - 0) ** 2) == 5.0)
out, _ = sortie("def double_a(x):\n    print(2 * x)\ndef double_b(x):\n    return 2 * x\ny = double_b(5) + 1\nprint(y)\nz = double_a(5)\nprint(z)")
chk('D3', out == ['11', '10', 'None'])
chk('D4', ((1 + 5) / 2, (2 + 8) / 2) == (3.0, 5.0))
chk('D5', 7 * (100 // 7) == 98)
r = random.Random(3)
def attente():
    n = 1
    while r.randint(1, 6) != 6: n = n + 1
    return n
moy = sum(attente() for _ in range(100000)) / 100000
chk('E4', abs(moy - 6) < 0.1)
chk('F2', sum(range(1, 10)) == 45 and sum(range(1, 11)) == 55)
chk('F3', (0.1 * 3 == 0.3) is False and repr(0.1 * 3) == '0.30000000000000004' and abs(0.1 * 3 - 0.3) < 1e-9)
k = 10
while (k + 1) ** 2 <= 200: k = k + 1
chk('F4', k == 14 and 1.4 <= sqrt(2) < 1.5)
n = 0
while 3 ** n <= 500: n = n + 1
chk('H2', n == 6)
chk('H3', all((x >= 0 or x <= 10) for x in range(-100, 100)))
def somme_impairs_bug(n):
    for i in range(n): s = 0; s = s + 2 * i + 1
    return s
def somme_impairs(n):
    s = 0
    for i in range(n): s = s + 2 * i + 1
    return s
chk('H4', somme_impairs_bug(3) == 5 and somme_impairs(3) == 9)
chk('I1', list(range(5)) == [0, 1, 2, 3, 4])
s, i = 0, 1
while i <= 10: s = s + i; i = i + 1
chk('I2', s == 55)
chk('I3', (int("12") + 3, str(12) + "3", float(3), len("seconde")) == (15, "123", 3.0, 7))
chk('I4', L[2] == 9)
def etapes(n):
    k = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        k = k + 1
    return k
chk('J1', etapes(6) == 8)
def dichotomie(n):
    a, b = 1, 2
    for i in range(n):
        m = (a + b) / 2
        if m * m < 2: a = m
        else: b = m
    return a, b
chk('J2', dichotomie(3) == (1.375, 1.5) and 1.375 ** 2 == 1.890625)
al = lambda xA, yA, xB, yB, xC, yC: (xB - xA) * (yC - yA) - (yB - yA) * (xC - xA) == 0
chk('J3', al(1, 2, 3, 6, 4, 8) and not al(0, 0, 1, 2, 2, 3))
r = random.Random(5); N = 200000
c = sum(1 for _ in range(N) if r.random() ** 2 + r.random() ** 2 <= 1)
chk('J4', abs(4 * c / N - pi) < 0.02)
pf = lambda p: p * 0.9 if p >= 100 else p + 5
chk('K1', pf(80) == 85 and pf(200) == 180.0)
def mystere(a, n):
    p = 1
    for i in range(n): p = p * a
    return p
chk('K2', mystere(3, 4) == 81)
def est_premier(n):
    for d in range(2, n):
        if n % d == 0: return False
    return True
chk('K3', not est_premier(91) and est_premier(97))
r = random.Random(9)
chk('K4', abs(sum(1 for _ in range(200000) if r.randint(1, 6) == r.randint(1, 6)) / 200000 - 1 / 6) < 0.01)
print(f"check-18 : {ok} justes, {len(bad)} faux", bad if bad else "")
