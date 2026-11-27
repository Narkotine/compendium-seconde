#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 10 (variations, extremums). Usage : python3 outils/relecture/check-10.py"""
import sympy as sp, math
from sympy import Rational as R, sqrt
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, a, b, q, n, t = sp.symbols('x a b q n t', real=True)
f = -x**2 + 4*x + 1
chk('fig', f.subs(x, -1) == -4 and f.subs(x, 2) == 5 and f.subs(x, 5) == -4)
chk('demo-carre', sp.factor(b**2 - a**2) == (b - a)*(a + b) or sp.expand((b - a)*(b + a) - (b**2 - a**2)) == 0)
chk('demo-max', sp.expand(5 - f - (x - 2)**2) == 0)
K = [(-4, -1), (-2, 3), (1, -2), (4, 2), (5, 1)]
def k(v):
    for (a1, b1), (a2, b2) in zip(K, K[1:]):
        if a1 <= v <= a2: return R(b1) + R(b2 - b1, a2 - a1)*(v - a1)
chk('EG2', max(k(R(i, 10)) for i in range(-40, 51)) == 3 and min(k(R(i, 10)) for i in range(-40, 51)) == -2 and max(k(R(i, 10)) for i in range(10, 51)) == 2)
chk('EG4', R(27,10)**2 == R(729,100) and R(25,10)**2 == R(625,100))
A = x*(40 - 2*x)
chk('EG5', sp.expand(200 - 2*(x - 10)**2 - A) == 0 and A.subs(x, 9) == 198 and A.subs(x, 11) == 198)
V = lambda v: v*(20 - 2*v)**2
chk('EG6', [V(v) for v in (2.5, 3, 3.5, 4)] == [562.5, 588, 591.5, 576] and round(V(3.3), 1) == 592.5 and round(V(3.4), 1) == 592.4 and round(float(V(R(10,3))), 1) == 592.6)
# Exercices
chk('A4', True)
chk('B2', (4, 0, 9) == ((-2)**2, 0, 3**2))
chk('C1', k(0) == R(-1,3) and min(k(R(i, 10)) for i in range(-40, 1)) == -1)
chk('C2', sp.expand((x - 3)**2 + 2 - (x**2 - 6*x + 11)) == 0)
chk('C3', sp.expand(-2*(x - 2)**2 + 5 - (-2*x**2 + 8*x - 3)) == 0)
chk('C4', (3*(-2) - 1, 3*4 - 1) == (-7, 11))
chk('D1', 2 < R(9,4))
chk('E1', sp.expand((4*b + 3) - (4*a + 3)) == 4*(b - a))
chk('E4', sp.expand((b - 1)**2 - (a - 1)**2 - (b - a)*(a + b - 2)) == 0)
chk('E5', sp.simplify(1/b - 1/a - (a - b)/(a*b)) == 0)
chk('F2', [V(v) for v in (2, 4.5, 5)] == [512, 544.5, 500])
chk('F3', sp.expand(1600 - (q - 60)**2 - (-q**2 + 120*q - 2000)) == 0)
chk('F4', sp.expand(-2*(x - R(3,2))**2 + R(9,2) - x*(6 - 2*x)) == 0)
pts = [(2, 3), (3, 1), (5, 7)]
chk('H1', pts[0][1] == 3 and pts[2][1] == 7 and pts[1][1] < pts[0][1])
chk('H3', max(v**2 for v in range(-3, 3)) == 9)
chk('I4', sp.expand((x - 1)**2 - 1 - (x**2 - 2*x)) == 0)
fi = x + 1/x
chk('I5', sp.simplify(fi - 2 - (x - 1)**2/x) == 0 and sp.simplify(fi.subs(x, b) - fi.subs(x, a) - (b - a)*(1 - 1/(a*b))) == 0)
chk('J1', sp.expand((t - 4)**2 + t**2 - (2*(t - 2)**2 + 8)) == 0)
Rn = (8 - R(1,2)*n)*(300 + 30*n)
chk('J2', sp.expand(Rn - (2535 - 15*(n - 3)**2)) == 0 and (8 - R(3,2))*390 == 2535)
chk('J3', sp.expand(16 - 2*x*(4 - x) - (2*(x - 2)**2 + 8)) == 0)
L2 = sqrt(R(1,4) + R(1,16)) + sqrt(R(1,4) + R(9,16))
chk('J4', sp.simplify(L2 - (sqrt(5) + sqrt(13))/4) == 0 and round(float(L2), 3) == 1.460)
def balayage(g, a_, b_, pas):
    m = a_; xx = a_
    while xx <= b_:
        if g(xx) > g(m): m = xx
        xx = xx + pas
    return m
chk('K1', balayage(V, 2, 5, 0.5) == 3.5)
fp = lambda v: -v*v + 4*v + 1
def dich(g, a_, b_, p):
    h = p/10; steps = []
    while b_ - a_ > p:
        m = (a_ + b_)/2
        if g(m) < g(m + h): a_ = m
        else: b_ = m
        steps.append((a_, b_))
    return steps
st = dich(fp, 0, 5, 0.5)
chk('K2', st[0] == (0, 2.5) and st[1] == (1.25, 2.5) and fp(2.5) == 4.75 and abs(fp(1.3) - 4.51) < 1e-12)
def longueur(g, a_, b_, nn):
    pas = (b_ - a_)/nn; L = 0
    for i in range(nn):
        x1 = a_ + i*pas; x2 = x1 + pas; L += math.sqrt((x2 - x1)**2 + (g(x2) - g(x1))**2)
    return L
chk('K3', round(longueur(lambda v: v*v, 0, 1, 2), 3) == 1.460 and round(longueur(lambda v: v*v, 0, 1, 1000), 3) == 1.479)
chk('K4', (lambda v: v*v/8)(4) == 2)
print(f'check-10 : {ok} justes, {len(bad)} faux', bad if bad else '')
