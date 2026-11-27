#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 09 (fonctions : généralités). Usage : python3 outils/relecture/check-09.py"""
import sympy as sp
from sympy import Rational as R, sqrt, S, Interval as I, Union as U, oo, FiniteSet as FS
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, t, q = sp.symbols('x t q', real=True)
sol = lambda e, dom=S.Reals: sp.solveset(e, x, dom)
f = x**2 - 2*x - 3; g = x + 1
D = I(-2, 4)
chk('EG1', [f.subs(x, v) for v in (-1, 4, R(1,2))] == [0, 5, R(-15,4)] and sol(f + 3) == {0, 2} and sol(f + 5) == S.EmptySet)
chk('EG2', sp.calculus.util.continuous_domain(3/(x+1), x, S.Reals) == U(I.open(-oo, -1), I.open(-1, oo)) and sp.calculus.util.continuous_domain(sp.sqrt(2*x-6), x, S.Reals) == I(3, oo))
chk('EG3', f.subs(x, 2) == -3 and f.subs(x, -2) == 5 and sol(f) == {-1, 3} and sp.expand((x+1)*(x-3) - f) == 0)
chk('EG4', sp.solveset(f < 0, x, D) == I.open(-1, 3) and sp.solveset(f >= -3, x, D) == U(I(-2, 0), I(2, 4)))
chk('EG5', sol(f - g) == {-1, 4} and sp.solveset(f < g, x, D) == I.Lopen(-1, 4) - FS(4))
A = x*(10 - x)
chk('EG6', A.subs(x, 3) == 21 and sp.expand(25 - A - (x - 5)**2) == 0)
h = -5*t**2 + 20*t
chk('EG7', sp.solveset(h, t, S.Reals) == {0, 4} and sp.solveset(h - 15, t, S.Reals) == {1, 3})
chk('passerelle', [3*n + 1 for n in (1, 2, 3)] == [4, 7, 10])
# Types
f1 = 3*x**2 - 5
chk('A1', [f1.subs(x, v) for v in (0, -2, R(1,3), sqrt(2))] == [-5, 7, R(-14,3), 1])
g2 = (2*x - 1)/(x + 3)
chk('A2', [g2.subs(x, v) for v in (0, 1, -1)] == [R(-1,3), R(1,4), R(-3,2)] and sol(g2) == {R(1,2)})
chk('A3', sol(2*x + 7 - 1) == {-3} and sol(2*x + 7) == {R(-7,2)})
chk('A4', [(x**2 - 4*x).subs(x, v) for v in range(-1, 5)] == [5, 0, -3, -4, -3, 0])
chk('A5', sol(x**2 - 9) == {-3, 3} and sol(x**2 + 4) == S.EmptySet and sol(x**2 - 5) == {-sqrt(5), sqrt(5)})
cd = lambda e: sp.calculus.util.continuous_domain(e, x, S.Reals)
chk('B1', cd(1/(x - 4)) == S.Reals - FS(4) and cd(sp.sqrt(x + 3)) == I(-3, oo) and cd(1/x**2) == S.Reals - FS(0))
chk('B3', cd(1/(x**2 - 4)) == S.Reals - FS(-2, 2))
chk('B4', cd(sp.sqrt(6 - 2*x)) == I(-oo, 3))
chk('B5', cd(sp.sqrt(x)/(x - 1)) == U(I.Ropen(0, 1), I.open(1, oo)))
fc = x**2 - 3*x + 1
chk('C1', fc.subs(x, 2) == -1 and fc.subs(x, -1) == 5 and fc.subs(x, 0) == 1)
chk('C2', (1/(x + 1)).subs(x, 3) == R(1,4) and sol(1/(x + 1) - 2) == {R(-1,2)})
chk('C4', sol(x**2 - x - 6) == {-2, 3} and sp.expand((x - 3)*(x + 2) - (x**2 - x - 6)) == 0)
chk('C5', sol(2*x**2 - 4 - 4) == {-2, 2})
Hp = [(-3, 2), (-1, 4), (1, 0), (3, -2), (5, 2)]
hf = sp.Piecewise(*[((R(b2 - b1, a2 - a1))*(x - a1) + b1, x <= a2) for (a1, b1), (a2, b2) in zip(Hp, Hp[1:])])
hv = lambda v: hf.subs(x, v)
chk('D1', [hv(v) for v in (-2, 0, 2, 4)] == [3, 2, -1, 0] and max(hv(R(k, 10)) for k in range(-30, 51)) == 4 and min(hv(R(k, 10)) for k in range(-30, 51)) == -2)
Dh = I(-3, 5)
ant = lambda k: sp.solveset(sp.Eq(hf, k), x, Dh)
chk('D2', ant(0) == {1, 4} and ant(2) == {-3, 0, 5} and ant(4) == {-1} and ant(5) == S.EmptySet and ant(-1) == {2, R(7,2)})
chk('D3', sp.solveset(hf > 0, x, Dh) == U(I.Ropen(-3, 1), I.Lopen(4, 5)) and sp.solveset(hf <= 2, x, Dh) == U(FS(-3), I(0, 5)))
nb = lambda k: len(ant(k))
chk('D4', [nb(k) for k in (-3, -2, -1, 0, 1, 2, 3, 4, 5)] == [0, 1, 2, 2, 2, 3, 2, 1, 0])
chk('E1', sol(f - g) == {-1, 4})
chk('E2', sp.solveset(f >= g, x, D) == U(I(-2, -1), FS(4)))
chk('E3', sp.expand((x + 1)*(x - 4) - (f - g)) == 0)
chk('E4', sp.solveset(f >= 0, x, D) == U(I(-2, -1), I(3, 4)))
chk('E5', sol(f + 4) == {1} and sol(f + 5) == S.EmptySet and sp.expand((x - 1)**2 - 4 - f) == 0)
chk('F1', [A.subs(x, v) for v in (2, 5, 8)] == [16, 25, 16] and sp.expand(A.subs(x, 10 - x) - A) == 0)
chk('F2', h.subs(t, 2) == 20 and h.subs(t, R(1,2)) == R(35,4) and sp.solveset(h - 20, t, S.Reals) == {2})
chk('F3', (200 + R(1,2)*100) == 250 and sp.solve(200 + R(1,2)*q - 450, q) == [500])
V = x*(20 - 2*x)**2
chk('F4', [V.subs(x, v) for v in (2, 3, 4, 5)] == [512, 588, 576, 500] and max(range(1, 10), key=lambda v: V.subs(x, v)) == 3 and 3 < R(10,3) < 4)
# Atypiques
chk('H1', sol(3*x - 1 - 2) == {1})
chk('H4', sp.expand((x + 1)**2) == x**2 + 2*x + 1)
ff = x**2 - 4*x + 1
chk('I2', sp.expand(ff.subs(x, 2 + t) - ff.subs(x, 2 - t)) == 0 and sp.expand(ff.subs(x, 2 + t)) == t**2 - 3)
m, p = sp.symbols('m p'); chk('I3', sp.solve([m + p - 3, 3*m + p - 7], [m, p]) == {m: 2, p: 1})
f4 = x**2 + 2*x - 3
chk('I4', sp.expand((x + 1)**2 - 4 - f4) == 0 and sol(f4 + 5) == S.EmptySet and sol(f4 + 4) == {-1})
chk('I5', cd(sp.sqrt(1 - x**2)) == I(-1, 1))
Aj = x*(40 - 2*x)
chk('J1', Aj.subs(x, 10) == 200 and sol(Aj - 150) == {5, 15})
chk('J2', sp.solveset(10 + R(1,2)*x < 20 + R(1,10)*x, x, I(0, oo)) == I.Ropen(0, 25) and 10 + R(1,2)*25 == R(45,2))
chk('J3', sol(48 - 3*x - 6*x) == {R(16,3)})
chk('J4', 3*10 + 1 == 31 and (100 - 1) % 3 == 0 and (100 - 1)//3 == 33 and (50 - 1) % 3 != 0)
fp = lambda v: v**2 - 2*v - 3
chk('K1', [(v, fp(v)) for v in range(-2, 5)] == [(-2,5),(-1,0),(0,-3),(1,-4),(2,-3),(3,0),(4,5)])
chk('K2', [k/2 for k in range(-4, 9) if fp(k/2) == 0] == [-1.0, 3.0])
fk = 3 - (x - 2)**2/2
chk('K3', [fk.subs(x, v) for v in (0, 2, 4)] == [1, 3, 1] and sol(fk - 2) == {2 - sqrt(2), 2 + sqrt(2)})
u, n = 150, 0
while u < 500: u += 20; n += 1
chk('K4', (n, u) == (18, 510))
print(f'check-09 : {ok} justes, {len(bad)} faux', bad if bad else '')
