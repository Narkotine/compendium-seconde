#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 08 (droites du plan). Usage : python3 outils/relecture/check-08.py"""
import sympy as sp
from sympy import Rational as R
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, y, m, k = sp.symbols('x y m k', real=True)
det = lambda u, v: u[0]*v[1] - u[1]*v[0]
def cart(A, u): return sp.expand((x - A[0])*u[1] - u[0]*(y - A[1]))
def same(e1, e2):  # même droite : équations proportionnelles
    a1, b1, c1 = [sp.expand(e1).coeff(x), sp.expand(e1).coeff(y), sp.expand(e1).subs({x: 0, y: 0})]
    a2, b2, c2 = [sp.expand(e2).coeff(x), sp.expand(e2).coeff(y), sp.expand(e2).subs({x: 0, y: 0})]
    return sp.Matrix([[a1, b1, c1], [a2, b2, c2]]).rank() == 1
on = lambda e, P: sp.expand(e).subs({x: P[0], y: P[1]}) == 0
slope = lambda A, B: R(B[1]-A[1], B[0]-A[0])
def red(A, B): mm = slope(A, B); return (mm, A[1] - mm*A[0])
sol = lambda e1, e2: sp.solve([e1, e2], [x, y], dict=True)
# Cours
chk('EG1', det((6,2), (3,1)) == 0 and det((3,2), (3,1)) == -3)
chk('EG2', same(cart((1,2), (3,1)), x - 3*y + 5) and on(x - 3*y + 5, (7,4)))
chk('EG3', on(2*x - 5*y + 4, (-2,0)) and on(2*x - 5*y + 4, (3,2)))
chk('EG4', red((-1,3), (3,-5)) == (-2, 1) and same(cart((-1,3), (4,-8)), 2*x + y - 1))
chk('EG5', R(2,3)*(-3) + 1 == -1 and R(2,3)*3 + 1 == 3)
chk('EG6', same(4*x - 2*y + 3, 2*x - y + R(3,2)) and 2*(-2) - 4*(-1) == 0)
chk('EG7', sol(2*x + 3*y - 12, x - y - 1) == [{x: 3, y: 2}])
chk('EG8', sol(x + 2*y - 3, 2*x + 4*y - 1) == [])
chk('EG9', slope((-1,-1), (1,3)) == slope((-1,-1), (3,7)) == 2 and on(y - 2*x - 1, (3,7)))
chk('fig4', sol(y - 2*x + 1, y + x - 5) == [{x: 2, y: 3}])
chk('+loin', sp.expand(x**2 + (y-1)**2 - y**2 - (x**2 - 2*y + 1)) == 0)
# Types
chk('A1', (5-2, 3+1) == (3, 4))
chk('A2', det((4,-2), (2,-1)) == 0 and det((-4,2), (2,-1)) == 0 and det((1,0), (2,-1)) == -1)
e = 3*x - 2*y + 6
chk('A3', on(e, (0,3)) and on(e, (2,6)) and not on(e, (1,1)) and on(e, (-2,0)))
chk('A4', on(2*x + 3*y - 1 - (2*(x-3) + 3*(y+2) - 1), (0,0)))
chk('A5', sp.solve(m + 2*m - 1 - 5, m) == [2])
chk('B1', same(cart((0,1), (2,3)), 3*x - 2*y + 2) and same(cart((-1,4), (1,-2)), 2*x + y - 2) and same(cart((3,-2), (0,1)), x - 3))
chk('B2', same(cart((1,1), (2,4)), 2*x - y - 1) and same(cart((-2,3), (6,-3)), x + 2*y - 4) and same(cart((2,-1), (0,6)), x - 2))
chk('B3', same(cart((2,3), (4,-1)), x + 4*y - 14))
chk('B4', same(2*x - 3*y + 1, -4*x + 6*y - 2) and not same(2*x - 3*y + 1, 4*x - 6*y + 1) and 2*(-6) - 4*(-3) == 0)
e = 3*x + y - 7
chk('B5', on(e, (2,1)) and on(e, (3,-2)) and on(e, (0,7)) and on(e, (R(7,3),0)))
chk('C1', sp.solve(3*x - 4*y + 8, y) == [R(3,4)*x + 2] and sp.solve(-x + 2*y, y) == [x/2])
chk('C2', slope((1,2), (4,8)) == 2 and slope((-2,5), (2,-3)) == -2 and slope((0,1), (3,1)) == 0)
chk('C3', red((2,1), (6,3)) == (R(1,2), 0) and red((-1,4), (2,-2)) == (-2, 2))
chk('C4', -1 - 3*2 == -7 and 0 + R(1,2)*4 == 2)
chk('C5', red((0,32), (100,212)) == (R(9,5), 32) and sp.solve(k - (R(9,5)*k + 32), k) == [-40])
chk('D1', red((0,-3), (2,1)) == (2, -3) and red((0,2), (4,0)) == (R(-1,2), 2))
chk('D2', -3*1 + 4 == 1 and R(2,5)*5 - 1 == 1)
chk('D3', sol(y - 2*x + 3, y - 3) == [{x: 3, y: 3}] and sol(y + x/2 - 2, y - 3) == [{x: -2, y: 3}] and sol(y - 2*x + 3, y + x/2 - 2) == [{x: 2, y: 1}])
chk('E1', 2*3 - (-6)*(-1) == 0 and sp.solve(-6*x + 3*y + 2, y) == [2*x - R(2,3)])
chk('E2', sol(x + y - 7, x - y - 1) == [{x: 4, y: 3}] and sol(3*x + 2*y - 7, x - 2*y + 3) == [{x: 1, y: 2}] and sol(2*x - 3*y - 5, 4*x + y - 3) == [{x: 1, y: -1}])
chk('E3', sol(y - 2*x + 1, x + 2*y - 8) == [{x: 2, y: 3}])
chk('E4', same(x + 2*y - 3, 2*x + 4*y - 6) and sol(3*x - y - 2, -6*x + 2*y - 1) == [])
chk('E5', sol(2*x + 3*y - 39, x + 2*y - 22) == [{x: 12, y: 5}])
chk('F1', slope((1,-1), (3,3)) == slope((1,-1), (-2,-7)) == 2 and slope((1,-1), (4,6)) == R(7,3))
chk('F2', 3 + 3*2 == 9 and on(2*x - 5*y + 2, (-1,0)))
chk('F3', sol(y - x/2, y + R(2,5)*x - R(12,5)) == [{x: R(8,3), y: R(4,3)}] and red((6,0), (1,2)) == (R(-2,5), R(12,5)))
chk('F4', sp.solve(2*k + 5 - (R(3,2)*k + 8), k) == [6] and 2*6 + 5 == 17 and (2*10 + 5, R(3,2)*10 + 8) == (25, 23))
# Atypiques
chk('H1', slope((1,2), (3,8)) == 3)
chk('H2', sp.solve(2*x + 3*y - 6, y) == [-R(2,3)*x + 2])
chk('H3', on(3*x - y + 2, (1,5)) and not on(3*x - y + 2, (3,1)))
chk('I4', sp.solve(m + 1 - (3 - m), m) == [1])
chk('I5', sp.simplify((m*x - y + 2 - m).subs({x: 1, y: 2})) == 0)
D = (-1 + 5 - 3, 1 - 1 - 3)
chk('J1', D == (1, -3) and red((-1,1), (3,3)) == (R(1,2), R(3,2)) and R(1,2)*5 - R(7,2) == -1 and R(1,2)*1 - R(7,2) == -3)
chk('J2', sp.solve(-2*k + 100 - (3*k - 20), k) == [24] and -2*24 + 100 == 52)
chk('J3', sp.solve(x**2 + (y-1)**2 - y**2, y) == [(x**2 + 1)/2] and slope((0,R(1,2)), (1,1)) != slope((1,1), (3,5)))
inR = lambda P: P[1] >= 2*P[0] - 3 and P[1] <= -R(1,2)*P[0] + 2
chk('J4', inR((-1,0)) and not inR((1,2)) and not inR((3,1)) and inR((2,1)))
chk('K1', red((2,1), (6,3)) == (R(1,2), 0))
chk('K2', [(i, (3*i + 6)//2) for i in range(7) if (3*i + 6) % 2 == 0] == [(0,3), (2,6), (4,9), (6,12)])
chk('K3', len({frozenset(p) for p in __import__('itertools').combinations([(0,0),(2,0),(0,2),(2,2)], 2)}) == 6)
chk('K4', on(x + y - 3, (1,2)) and on(y - x - 1, (1,2)))
print(f'check-08 : {ok} justes, {len(bad)} faux', bad if bad else '')
