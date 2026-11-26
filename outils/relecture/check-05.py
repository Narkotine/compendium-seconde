#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 05 (inégalités, équations, inéquations). Usage : python3 outils/relecture/check-05.py"""
import sympy as sp
from sympy import sqrt as S, Rational as R, Interval as I, oo, S as SS
from fractions import Fraction as F
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, t, n = sp.symbols('x t n', real=True)
def sol(eq): return sp.solveset(eq, x, domain=SS.Reals)
def ineq(e): return sp.solveset(e, x, domain=SS.Reals)
def enc(expr, lo, hi):  # image d’un intervalle par une fonction affine
    a, b = expr.subs(x, lo), expr.subs(x, hi); return (min(a, b), max(a, b))
chk('EG1', F(3,7) - F(5,12) == F(1,84) and sp.expand(x**2+1-2*x - (x-1)**2) == 0)
chk('EG2', R(15000,12000) == R(5,4) and R(1000,400) == R(5,2))
chk('EG3', enc(2*x+1, -2, 3) == (-3, 7) and enc(4-3*x, -2, 3) == (-5, 10))
chk('soustraction', (1-5, 2-3) == (-4, -1))
chk('balance', sol(sp.Eq(3*x+2, x+9)) == {R(7,2)})
chk('EG4', sol(sp.Eq(5*x-3, 2*x+9)) == {4} and sol(sp.Eq(3*(x-1), 3*x+2)) == SS.EmptySet and sol(sp.Eq(2*(x+1)-x, x+2)) == SS.Reals)
chk('EG5', sol((2*x-1)*(x+3)) == {R(1,2), -3} and sol(x**2-3*x) == {0, 3} and sol((x+2)**2-4*(x+2)) == {-2, 2})
chk('EG6', sol(x**2-7) == {-S(7), S(7)} and sol(x**2+4) == SS.EmptySet and sol((x-1)**2-9) == {-2, 4} and sol(3*x**2-48) == {-4, 4})
chk('passerelle1', sol(2*x**2-6*x) == {0, 3})
def solq(num, den, k): return sp.solveset(sp.Eq(num, k*den), x, SS.Reals) - sp.solveset(den, x, SS.Reals)
chk('EG7', solq(2*x+1, x-3, 5) == {R(16,3)} and solq(x+2, x-1, 0) == {-2} and solq(x**2-1, x-1, 2) == SS.EmptySet)
chk('EG8', ineq(3-2*x > 7) == I.open(-oo, -2) and ineq(5*x-4 <= 2*x+8) == I(-oo, 4) and ineq(x/3+1 >= x/2) == I(-oo, 6))
chk('EG9', min(k for k in range(100) if 30+2*k < 5*k) == 11 and 30+2*10 == 50 and 5*10 == 50)
chk('EG10', ineq(2*x+14 <= 30) == I(-oo, 8))
chk('passerelle2', min(k for k in range(200) if 200+15*k >= 1000) == 54)
chk('+loin', sp.simplify(x+1/x-2 - (x-1)**2/x) == 0)
# Exercices
chk('A1', F(5,8)-F(3,5) == F(1,40) and F(7,9)-F(11,14) == F(-1,126) and F(1,3)+F(1,4)-F(3,5) == F(-1,60))
chk('A2', sp.expand((x+3)**2-(6*x+9)) == x**2 and sp.expand(x**2+9-6*x-(x-3)**2) == 0)
chk('A3', R(50,40) == R(5,4) and R(220,200) == R(11,10))
chk('B2', enc(x+3,1,4) == (4,7) and enc(5*x,1,4) == (5,20) and enc(-x,1,4) == (-4,-1) and enc(2*x-7,1,4) == (-5,1) and enc(10-3*x,1,4) == (-2,7))
chk('B3', (2-1, 3+4) == (1, 7) and (2-4, 3+1) == (-2, 4))
chk('B4', (2*(R(52,10)+R(31,10)), 2*(R(54,10)+R(33,10))) == (R(166,10), R(174,10)))
chk('C1', sol(x+7-3) == {-4} and sol(4*x+10) == {R(-5,2)} and sol(3*x-5-13) == {6} and sol(-2*x+1-9) == {-4} and sol(x/5+2) == {-10})
chk('C2', sol(7*x-4-3*x-8) == {3} and sol(2*(x-3)-5*x-3) == {-3} and sol(4-(x+1)-2*x) == {1} and sol(x/2+x/3-10) == {12})
chk('C3', sol(sp.Eq(2*(3*x-1), 6*x+5)) == SS.EmptySet and sol(sp.Eq(5*(x+2)-3*x, 2*(x+5))) == SS.Reals)
chk('C4', sol(3*x-7-(5-x)) == {3})
chk('C5', sol(x+(x+6)+2*x-84) == {R(39,2)} and R(39,2)+R(51,2)+39 == 84)
chk('D1', sol((x-4)*(x+1)) == {-1,4} and sol((3*x+2)*(5-x)) == {R(-2,3),5} and sol(x*(2*x-7)) == {0,R(7,2)} and sol((x+3)**2) == {-3})
chk('D2', sol(x**2-25) == {-5,5} and sol(x**2+9) == SS.EmptySet and sol(2*x**2-18) == {-3,3} and sol(x**2-12) == {-2*S(3), 2*S(3)})
chk('D3', sol(x**2-5*x) == {0,5} and sol(4*x**2-9) == {R(-3,2),R(3,2)} and sol(x**2+2*x) == {-2,0} and sol((x-1)*(x+4)-3*(x-1)) == {-1,1})
chk('D4', sol((x+2)**2-16) == {-6,2} and sol((2*x-1)**2-3) == {(1-S(3))/2, (1+S(3))/2} and sol((x-5)**2+1) == SS.EmptySet)
chk('D5', R(8)*R(45,10) == 36)
chk('E1', solq(x-4, x+2, 0) == {4} and solq(3, x, 6) == {R(1,2)} and solq(x+1, x-2, 3) == {R(7,2)})
chk('E2', solq(2*x-1, x+3, 2) == SS.EmptySet and (sp.solveset(sp.Eq(5*(x+1), 3*(x-1)), x, SS.Reals) == {-4}))
chk('E3', solq(x**2-9, x+3, 0) == {3})
chk('E4', solq(180+12*x, x, 16) == {45})
chk('F1', ineq(x+4 > 1) == I.open(-3, oo) and ineq(3*x <= -6) == I(-oo, -2) and ineq(-5*x < 15) == I.open(-3, oo) and ineq(2*x-3 >= 7) == I(5, oo))
chk('F2', ineq(4*x+1 < x-8) == I.open(-oo, -3) and ineq(2*(x-1) >= 5*x+4) == I(-oo, -2) and ineq(3-x > 2*x+9) == I.open(-oo, -2) and ineq((x-1)/2 <= (x+1)/3) == I(-oo, 5))
chk('F3', ineq(-3*x+2 <= 8) == I(-2, oo))
chk('F4', ineq(2*x-1 > 3).intersect(ineq(x+4 <= 10)) == I.Lopen(2, 6))
chk('F5', max(k for k in range(200) if 12+R(15,100)*k <= 20) == 53)
chk('H1', ineq(-3*x > 12) == I.open(-oo, -4))
chk('H2', sol(x**2-4*x) == {0,4})
chk('H3', sol((x-2)*(x+1)-10) == {-3,4} and sp.expand((x-4)*(x+3)) == x**2-x-12)
chk('H5', solq(x**2-4, x-2, 4) == SS.EmptySet)
chk('I3', sp.solve(sp.Eq(-3/x, 6), x) == [R(-1,2)])
h = -5*t**2+20*t+1
chk('I4', set(sp.solve(sp.Eq(h, 1), t)) == {0, 4} and h.subs(t, 2) == 21)
a_, b_ = sp.symbols('a b', positive=True)
chk('I5', sp.simplify(a_/b_+b_/a_-2 - (a_-b_)**2/(a_*b_)) == 0)
chk('J1', ineq(8+3*x < 5*x) == I.open(4, oo) and 8+3*4 == 20)
chk('J2', ineq(72*x <= 1080) == I(-oo, 15) and sp.solveset(2*x**2 >= 800, x, I.open(0, oo)) == I(20, oo))
chk('J3', sp.expand((n-11)*(n+12)) == n**2+n-132 and 11*12 == 132 and (-12)*(-11) == 132)
chk('J4', min(k for k in range(100) if 500-12*k < 100) == 34)
def resoudre(a, b):
    if a != 0: return -b / a
    elif b == 0: return "tous les réels"
    else: return "pas de solution"
chk('K1', resoudre(2, -6) == 3 and resoudre(0, 0) == "tous les réels" and resoudre(0, 5) == "pas de solution")
chk('K2', solq(x**2-9, x-3, 6) == SS.EmptySet)
chk('K3', [k for k in range(-10, 10) if 3*k-2 > -11 and 5-k >= 1] == [-2,-1,0,1,2,3,4])
print(f'check-05 : {ok} résultats justes, {len(bad)} faux' + (' : ' + ', '.join(bad) if bad else ''))
