#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 12 (fonctions de référence). Usage : python3 outils/relecture/check-12.py"""
import sympy as sp
from sympy import Rational as R, Interval as I, oo, Union as U, sqrt, pi, Abs, FiniteSet as FS
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, a, b = sp.symbols('x a b', real=True)
Rr = sp.S.Reals
def sol(e, dom=Rr): return sp.solveset(e, x, dom)
def rng(f, lo, hi):
    """minimum et maximum de f sur [lo ; hi] (fonctions continues sur l'intervalle)."""
    return sp.minimum(f, x, I(lo, hi)), sp.maximum(f, x, I(lo, hi))
chk('demo-carre', sp.expand((b - a)*(b + a) - (b**2 - a**2)) == 0)
chk('demo-inv', sp.simplify(1/b - 1/a - (a - b)/(a*b)) == 0)
chk('EG1', sol(sp.Eq(x**2, 7)) == FS(-sqrt(7), sqrt(7)) and sol(sp.Eq(x**2, -3)) == sp.S.EmptySet and sol(x**2 <= 5) == I(-sqrt(5), sqrt(5)) and sol(x**2 > 9) == U(I.open(-oo, -3), I.open(3, oo)))
chk('EG2', sol(sp.Eq(1/x, -4)) == FS(R(-1, 4)) and sol(1/x >= 2, Rr - FS(0)) == I.Lopen(0, R(1, 2)))
chk('EG3', sol(Abs(x - 3) <= 2) == I(1, 5) and sol(sp.Eq(Abs(x + 1), 4)) == FS(-5, 3))
chk('EG4', sol(sp.Eq(sqrt(x), 3)) == FS(9) and sol(sqrt(x) <= 2, I(0, oo)) == I(0, 4) and sol(sp.Eq(x**3, -8)) == FS(-2) and sol(x**3 > 27) == I.open(3, oo))
chk('demo-pos', sol(x**2 - x <= 0, I(0, oo)) == I(0, 1))
chk('EG5', R(9, 100) < R(3, 10) and R(1, 4) < R(3, 10))
chk('EG6', R(625, 100) > R(289, 100) and 1/pi < R(1, 3))
chk('EG7', rng(x**2, 2, 3) == (4, 9) and rng(x**2, -3, 1) == (0, 9) and rng(1/x, 2, 5) == (R(1, 5), R(1, 2)))
f = x**2 - 4*x + 3
chk('pass', sol(sp.Eq(f, 3)) == FS(0, 4) and f.subs(x, 2) == -1 and sol(sp.Eq(-x**2/2 + 2, 0)) == FS(-2, 2))
# Exercices
chk('A1', [sol(sp.Eq(e, 0)) for e in (x**2 - 16, x**2, x**2 + 4, x**2 - 3, (x - 1)**2 - 9)] == [FS(-4, 4), FS(0), sp.S.EmptySet, FS(-sqrt(3), sqrt(3)), FS(-2, 4)])
chk('A2', sol(x**2 < 9) == I.open(-3, 3) and sol(x**2 >= 2) == U(I(-oo, -sqrt(2)), I(sqrt(2), oo)) and sol(x**2 <= -1) == sp.S.EmptySet and sol(x**2 > 0) == U(I.open(-oo, 0), I.open(0, oo)))
chk('A3', R(-32, 10)**2 > R(-31, 10)**2 and R(1, 3)**2 > R(1, 4)**2 and 25 > 16)
chk('A4', rng(x**2, 1, 4) == (1, 16) and rng(x**2, -2, R(-1, 2)) == (R(1, 4), 4) and rng(x**2, -1, 3) == (0, 9))
chk('A5', sol(x**2 >= 4) == U(I(-oo, -2), I(2, oo)))
chk('B1', [sol(sp.Eq(1/x, k)) for k in (5, R(-2, 3), 0)] == [FS(R(1, 5)), FS(R(-3, 2)), sp.S.EmptySet])
chk('B2', 1/R(7, 10) > 1/R(8, 10) and R(-1, 3) > R(-1, 2))
chk('B3', rng(1/x, 1, 4) == (R(1, 4), 1) and rng(1/x, -5, -2) == (R(-1, 2), R(-1, 5)))
chk('B4', sol(1/x < 3, I.open(0, oo)) == I.open(R(1, 3), oo) and sol(1/x > -1, I.open(-oo, 0)) == I.open(-oo, -1))
chk('B5', sol(1/x <= 4, Rr - FS(0)) == U(I.open(-oo, 0), I(R(1, 4), oo)))
chk('C1', Abs(3 - pi) == pi - 3 and Abs(sqrt(2) - 2) == 2 - sqrt(2))
chk('C2', sol(sp.Eq(Abs(x), 5)) == FS(-5, 5) and sol(sp.Eq(Abs(x - 2), 3)) == FS(-1, 5) and sol(sp.Eq(Abs(x + 4), 0)) == FS(-4) and sol(sp.Eq(Abs(x), -1)) == sp.S.EmptySet)
chk('C3', sol(Abs(x - 1) <= 3) == I(-2, 4) and sol(Abs(x + 2) < 1) == I.open(-3, -1) and sol(Abs(x) >= 2) == U(I(-oo, -2), I(2, oo)))
chk('C4', sp.minimum(Abs(x - 2), x, Rr) == 0)
chk('D1', sol(sp.Eq(sqrt(x), 5)) == FS(25) and sol(sp.Eq(sqrt(x), -2)) == sp.S.EmptySet and sol(sp.Eq(sqrt(x), R(3, 10))) == FS(R(9, 100)))
chk('D2', sqrt(17) > 4)
chk('D3', sol(sp.Eq(x**3, 27)) == FS(3) and sol(sp.Eq(x**3, -1)) == FS(-1) and sol(sp.Eq(x**3, R(1, 8))) == FS(R(1, 2)))
chk('D4', (-2)**3 < R(-3, 2)**3 and rng(x**3, -1, 2) == (-1, 8))
chk('D5', sol(sqrt(x) <= 3, I(0, oo)) == I(0, 9) and sol(sqrt(x) > 2, I(0, oo)) == I.open(4, oo))
chk('E1', R(49, 100) < R(7, 10) and R(169, 100) > R(13, 10))
chk('E2', R(16, 100) < R(4, 10) < sqrt(R(4, 10)) and sqrt(5) < 5 < 25)
chk('E3', sol(x**2 <= x) == I(0, 1))
chk('E4', sp.expand((x + 1)*(x - 3)) == x**2 - 2*x - 3 and sol(x**2 < 2*x + 3) == I.open(-1, 3))
chk('F1', rng(x**2, 3, R(7, 2)) == (9, R(49, 4)))
chk('F2', rng(120/x, 80, 100) == (R(6, 5), R(3, 2)) and R(6, 5)*60 == 72)
chk('F3', sol(sp.Eq(x**3, 64), I.open(0, oo)) == FS(4) and sol(x**3 <= 1000, I.open(0, oo)) == I.Lopen(0, 10))
chk('F4', sol(pi*x**2 <= 100*pi, I.open(0, oo)) == I.Lopen(0, 10) and sol(pi*x**2 >= 25*pi, I.open(0, oo)) == I(5, oo))
chk('F5', sol(sp.Eq(5*x**2, 45), I(0, oo)) == FS(3) and sol(5*x**2 >= 20, I(0, oo)) == I(2, oo))
chk('H4', sqrt((-3)**2) == 3 and sp.simplify(sqrt(x**2) - Abs(x)) == 0)
chk('I1', (-3)**2 > 1 and Abs(1 + (-1)) != Abs(1) + Abs(-1))
chk('I2', sp.expand((a + b/2)**2 + R(3, 4)*b**2 - (a**2 + a*b + b**2)) == 0 and sp.expand((b - a)*(a**2 + a*b + b**2) - (b**3 - a**3)) == 0)
chk('I4', sol(sp.Eq(-2*x**2 + 8, 0)) == FS(-2, 2) and sol(-2*x**2 + 8 > 0) == I.open(-2, 2))
g = 2*x**2 - 12*x + 7
chk('I5', sol(sp.Eq(g, 7)) == FS(0, 6) and g.subs(x, 3) == -11)
chk('J1', sol(sp.Eq(1/x, x), Rr - FS(0)) == FS(-1, 1) and sol(1/x > x, I.open(0, oo)) == I.open(0, 1))
chk('J2', rng(36/x, 3, 6) == (6, 12))
chk('J3', rng(x**2, R(5, 2), R(7, 2)) == (R(25, 4), R(49, 4)) and rng(1/x, R(5, 2), R(7, 2)) == (R(2, 7), R(2, 5)))
chk('J4', sp.factor(x**3 - x**2) == x**2*(x - 1))
chk('K1', [(v, v**2 < v, v**2 == v) for v in (0.5, 1, 2)] == [(0.5, True, False), (1, False, True), (2, False, False)])
n = 0
while (n + 1)**2 <= 50: n += 1
chk('K2', n == 7 and 7 <= sqrt(50) < 8)
chk('K3', R(1, -1) < 1)
chk('K4', rng(x**2, 1, 2) == (1, 4) and rng(x**2, -2, -1) == (1, 4))
print(f'check-12 : {ok} justes, {len(bad)} faux', bad if bad else '')
