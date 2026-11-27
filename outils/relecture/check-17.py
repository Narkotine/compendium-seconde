#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 17 (ensembles et logique). Usage : python3 outils/relecture/check-17.py"""
from fractions import Fraction as F
from itertools import product, combinations
from sympy import isprime, sqrt, Rational, nsimplify
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
X = [k / 100 for k in range(-1000, 1001)]  # grille de contrôle pour les intervalles
def same(p, q): return all(p(x) == q(x) for x in X)
chk('EG1', {d for d in range(1, 13) if 12 % d == 0} == {1, 2, 3, 4, 6, 12} and {1, 2, 3, 4} <= {1, 2, 3, 4, 6, 12})
chk('EG2', 18 + 12 - 5 == 25 and 30 - 25 == 5 and 18 - 5 == 13 and 13 + 5 + 7 + 5 == 30)
chk('EG3', same(lambda x: -1 <= x <= 4 and 2 < x <= 6, lambda x: 2 < x <= 4) and same(lambda x: -1 <= x <= 4 or 2 < x <= 6, lambda x: -1 <= x <= 6))
chk('EG4', same(lambda x: not (x > 3 and x <= 7), lambda x: x <= 3 or x > 7) and same(lambda x: not (-2 <= x <= 5), lambda x: x < -2 or x > 5))
chk('EG6', 0.5 ** 2 < 0.5)
chk('EG7', all(n * (n + 1) % 2 == 0 for n in range(200)))
chk('EG8', all((n * n) % 2 == 1 for n in range(1, 200, 2)))
chk('Python', (lambda x: x >= -1 and x <= 4)(2) and not (lambda x: x >= -1 and x <= 4)(5))
# Exercices
chk('A2-A3', [len(s) for s in ({d for d in range(1, 19) if 18 % d == 0}, set(range(-2, 3)), {2, 4, 6}, {p for p in range(20) if isprime(p)})] == [6, 5, 3, 8])
chk('A4', sqrt(9) == 3 and F(-12, 4) == -3 and F(1, 4) == F(25, 100))
chk('A5', sum(1 for k in range(4) for _ in combinations('abc', k)) == 8)
E = set(range(1, 11)); A = {x for x in E if x % 2 == 0}; B = {x for x in E if x % 3 == 0}
chk('B1', (A & B, A | B, E - A, A - B) == ({6}, {2, 3, 4, 6, 8, 9, 10}, {1, 3, 5, 7, 9}, {2, 4, 8, 10}))
chk('B2', same(lambda x: -2 <= x <= 5 and 1 <= x <= 8, lambda x: 1 <= x <= 5) and same(lambda x: -2 <= x <= 5 or 1 <= x <= 8, lambda x: -2 <= x <= 8) and same(lambda x: x < 3 and x >= 0, lambda x: 0 <= x < 3) and not any(-4 <= x <= -1 and 2 <= x <= 6 for x in X))
chk('B3', 25 + 18 - 8 == 35 and 40 - 35 == 5 and 25 - 8 == 17 and 17 + 8 + 10 + 5 == 40)
chk('B4', len(list(product([1, 2, 3], 'xy'))) == 6 and ('x', 1) not in set(product([1, 2, 3], 'xy')))
chk('B5', 12 + 9 - 17 == 4 and 12 - 4 == 8)
chk('C1', 15 % 4 == 3 and sqrt(16) == 4)
x = 3
chk('C2', ((x > 2 and x < 5), (x < 0 or x % 2 == 0), (x > 2 or x % 2 == 0), (x % 2 == 1 and x * x == 6)) == (True, False, True, False))
chk('C3', same(lambda x: not (x < -1 or x >= 2), lambda x: -1 <= x < 2) and all((not (n % 2 == 0 or n % 3 == 0)) == (n % 2 == 1 and n % 3 != 0) for n in range(100)))
chk('C4', same(lambda x: x >= 1 and x >= 4, lambda x: x >= 4) and same(lambda x: x >= 1 or x >= 4, lambda x: x >= 1))
chk('D1', all(x * x > 4 for x in X if x > 2) and (-3) ** 2 > 4 and all(x <= 2 for x in X if x * x <= 4))
chk('D2', 1 ** 2 + 2 ** 2 == 5 and 1 ** 2 + 1 ** 2 == 2)
chk('D3', (-2) ** 2 == 4 and (-4) ** 2 > 9 and all((2 * x + 1 == 7) == (x == 3) for x in range(-50, 50)))
chk('D5', all((x + 1) ** 2 == x * x + 2 * x + 1 for x in range(-50, 50)) and 1 ** 2 == 1 and all((2 * n + 1) % 2 == 1 for n in range(-100, 100)))
chk('E2', -3 < 1 and 9 > 1 and sqrt(2) != 2 and 9 == 3 * 3)
chk('E3', sqrt(2) + (-sqrt(2)) == 0)
chk('E4', all(isprime(n * n + n + 41) for n in range(6)) and 40 ** 2 + 40 + 41 == 41 * 41 and not isprime(1681))
chk('F1', all((n * n + 3 * n) % 2 == 0 for n in range(-200, 200)))
chk('F3', all((3 * n + 1) % 2 == 1 for n in range(-200, 200, 2)))
chk('F4', all(n * n % 3 in (0, 1) for n in range(-300, 300)) and {q: None for q in range(20) if (3 * q + 2) ** 2 != 3 * (3 * q * q + 4 * q + 1) + 1} == {})
chk('H3', [isprime(2 ** n + 1) for n in (1, 2, 3, 4)] == [True, True, False, True])
S1, S2 = set(range(30)), set(range(20, 45))
chk('I4', len(S1 | S2) == len(S1) + len(S2) - len(S1 & S2) == len(S1 - S2) + len(S1 & S2) + len(S2 - S1))
chk('I5', len(list(product(range(1, 7), repeat=2))) == 36 and 4 * 10 == 40 and 4 * 10 * 10 == 400)
chk('J1', not any(6 * a + 9 * b == 100 for a in range(-60, 60) for b in range(-60, 60)) and 100 % 3 == 1)
# J2 : vrai = chevalier ; l’affirmation d’Arthur doit avoir la valeur de « Arthur chevalier »
sol = [(a, b) for a in (True, False) for b in (True, False) if a == ((not a) and (not b))]
chk('J2', sol == [(False, True)])
chk('J4', all((n ** 3 - n) % 3 == 0 for n in range(-300, 300)) and (2026 ** 3 - 2026) % 3 == 0)
t = lambda x: (x < -2 or x > 3) and not x == 5
chk('K1', (t(0), t(4), t(5)) == (False, True, False) and same(t, lambda x: x < -2 or (3 < x < 5) or x > 5))
chk('K3', 5 + 4 - 7 == 2 and len({1, 2, 3, 4, 5} | {4, 5, 6, 7}) == 7)
print(f"check-17 : {ok} justes, {len(bad)} faux", bad if bad else "")
