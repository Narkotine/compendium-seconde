#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 04 (calcul littéral). Usage : python3 outils/relecture/check-04.py"""
import sympy as sp
from sympy import sqrt as S, Rational as R, pi
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
x, y, a, b, c, d, n = sp.symbols('x y a b c d n')
E = lambda e: sp.expand(e)
def eq(u, v): return sp.simplify(sp.sympify(u) - sp.sympify(v)) == 0
def sol(e): return set(sp.solve(e, x))
chk('dist', E((a+b)*(c+d)) == E(a*c+a*d+b*c+b*d))
chk('EG1', E(3*(2*x-5) - (x-4)*(2*x+1)) == -2*x**2+13*x-11)
chk('EG2', E((x+3)**2 - x**2) == 6*x+9)
chk('id', E((a+b)**2) == a**2+2*a*b+b**2 and E((a-b)**2) == a**2-2*a*b+b**2 and E((a-b)*(a+b)) == a**2-b**2)
chk('EG3', E((2*x+3)**2) == 4*x**2+12*x+9 and E((x-5)**2) == x**2-10*x+25 and E((3*x-1)*(3*x+1)) == 9*x**2-1 and E((x/2-4)**2) == x**2/4-4*x+16)
chk('EG4', 101**2 == 10201 and 49*51 == 2499 and 99**2 == 9801)
chk('+loin', E((a+b+c)**2) == E(a**2+b**2+c**2+2*a*b+2*a*c+2*b*c) and E((a+b)**3) == a**3+3*a**2*b+3*a*b**2+b**3)
chk('EG5', E(5*x*(x-3)) == 5*x**2-15*x and E((x+2)*(2*x-5)) == E((x+2)*(3*x-1)-(x+2)*(x+4)) and E((3*x-2)**2) == 9*x**2-12*x+4 and E((4-x)*(6+x)) == E(25-(x+1)**2))
f = (x-1)**2 - 4
chk('EG6', E(f) == x**2-2*x-3 and E((x-3)*(x+1)) == E(f) and f.subs(x, 0) == -3 and sol(f) == {3, -1} and sol(f+3) == {0, 2} and sp.minimum(f, x) == -4)
chk('EG7', eq(2/(x-3)+1, (x-1)/(x-3)) and eq(1/x-1/(x+1), 1/(x*(x+1))))
chk('EG8', eq(sp.solve(sp.Eq(3*x+2*y, 12), y)[0], 6-R(3,2)*x))
m, v, Ee = sp.symbols('m v Ee', positive=True)
chk('EG9', sp.solve(sp.Eq(Ee, m*v**2/2), v) == [S(2*Ee/m)] and S(2*25/R(1,2)) == 10)
chk('moy', eq((a+b)/2 - S(a)*S(b), (S(a)-S(b))**2/2))
# Exercices
chk('A1', E(4*(3*x-2)) == 12*x-8 and E(-2*(5-x)) == 2*x-10 and E(-3*x*(2*x-1)) == -6*x**2+3*x)
chk('A2', E((x+2)*(x+5)) == x**2+7*x+10 and E((2*x-1)*(x+3)) == 2*x**2+5*x-3 and E((3-x)*(4*x-2)) == -4*x**2+14*x-6 and E((x-1)*(x**2+x+1)) == x**3-1)
chk('A3', E(5-(2*x-3)) == 8-2*x and E(2*(x+1)-3*(x-4)) == 14-x and E(x**2-(x-2)*(x+3)) == 6-x and E((2*x+1)*(x-1)-(x+1)*(x-2)) == x**2+1)
chk('A4', sp.simplify((4*x+8)/2 - 2*x) == 4)
chk('A5', E((x+1)*(x+2)-x*(x+3)) == 2)
chk('B1', E((x+4)**2) == x**2+8*x+16 and E((5*x+2)**2) == 25*x**2+20*x+4 and E((1-3*x)**2) == 9*x**2-6*x+1 and E((2*x-7)*(2*x+7)) == 4*x**2-49)
chk('B2', E((x+R(1,2))**2) == x**2+x+R(1,4) and E((R(2,3)*x-3)**2) == R(4,9)*x**2-4*x+9 and E((x-S(2))*(x+S(2))) == x**2-2)
chk('B3', 1001**2 == 1002001 and 998*1002 == 999996 and 29**2 == 841 and R(102,10)**2 == R(10404,100))
chk('B4', E((2*x+1)**2-(x-3)**2) == 3*x**2+10*x-8)
chk('B5', E((x+7)**2) == x**2+14*x+49 and E((3*x-5)**2) == 9*x**2-30*x+25 and E((4*x-7)*(4*x+7)) == 16*x**2-49)
chk('C1', E(4*x*(3*x+2)) == 12*x**2+8*x)
chk('C2', E((2*x-3)*(2*x+3)) == 4*x**2-9 and E((4*x+1)**2) == 16*x**2+8*x+1)
chk('C3', E((x+1)*(3*x-2)) == E((x+1)*(2*x+3)+(x+1)*(x-5)) and E(2*(3*x-2)*(x-3)) == E((3*x-2)**2-(3*x-2)*(x+4)) and E(-(2*x-1)*(x+2)) == E((2*x-1)-(2*x-1)*(x+3)))
chk('C4', E((x-1)*(x+5)) == E((x+2)**2-9) and E(3*(x+5)*(x-1)) == E((2*x+1)**2-(x-4)**2) and E((x-S(3))*(x+S(3))) == x**2-3)
chk('C5', E((x-3)*(x-1)) == E((x-3)**2+2*x-6))
fD = (x+2)**2-9
chk('D1', E(fD) == x**2+4*x-5 and E((x-1)*(x+5)) == E(fD) and fD.subs(x,0) == -5 and fD.subs(x,-2) == -9 and sol(fD) == {1,-5} and sol(fD+5) == {0,-4})
chk('D2', E(2*(x-2)*(x+2)) == 2*x**2-8 and sol(2*x**2-8) == {2,-2} and sol(2*x**2) == {0})
chk('D3', E((x+5)*(x+1)-x**2) == 6*x+5 and sol(6*x+5-29) == {4})
hD = (3*x-1)**2-16
chk('D4', E(3*(3*x-5)*(x+1)) == E(hD) and sol(hD) == {R(5,3), -1} and sp.minimum(hD, x) == -16)
chk('E2', eq(1/x+2, (1+2*x)/x) and eq(3-2/(x+1), (3*x+1)/(x+1)) and eq(1/(x-1)+1/(x+1), 2*x/((x-1)*(x+1))))
chk('E3', eq((x**2-4)/(x+2), x-2) and eq((x+3)/x-3/x, 1))
chk('E5', eq(2/x-1/(x-2), (x-4)/(x*(x-2))))
chk('F2', eq(sp.solve(x-4*y-8, y)[0], x/4-2) and eq(sp.solve(5*x+3*y-15, y)[0], 5-R(5,3)*x))
chk('F3', round(float(S(50/pi)), 3) == 3.989)
chk('F4', R(205,10)-R(25,10) == 18 and 18/R(12,10) == 15)
chk('F5', (R(986,10)-32)/R(18,10) == 37)
chk('H1', (1+3)**2 == 16 and E((x+3)**2) == x**2+6*x+9)
chk('H2', E(7-(3*x-2)) == 9-3*x)
chk('H3', E((x+1)*(x-3)) == E((x+1)*(x-2)-(x+1)))
chk('H5', sp.solve(4*x+2*y-10, y)[0] == 5-2*x)
chk('I1', E((x+1)**2-(x-1)**2) == 4*x and 1001**2-999**2 == 4000)
chk('I2', E(n*(n+1)+(n+1)) == E((n+1)**2))
chk('I3', E(a**2+b**2-2*a*b) == E((a-b)**2))
chk('I4', 111**2 == 12321 and 10000+100+1+2000+200+20 == 12321)
chk('I5', R(4+9,2) == R(13,2) and S(36) == 6)
chk('J1', E((x+2)**2-x**2) == 4*x+4 and sol(4*x+4-48) == {11})
A = (2*x-3)**2-(x+1)**2
chk('J2', E(A) == 3*x**2-14*x+8 and E((x-4)*(3*x-2)) == E(A) and sol(A) == {4, R(2,3)} and eq(A.subs(x, S(2)), 14-14*S(2)))
R1, R2, Rr = sp.symbols('R1 R2 Rr', positive=True)
chk('J3', eq(1/(1/R1+1/R2), R1*R2/(R1+R2)) and R(30*60, 90) == 20 and eq(sp.solve(sp.Eq(1/Rr, 1/R1+1/R2), R2)[0], Rr*R1/(R1-Rr)))
def fK(x):
    a = x + 4; b = x - 4
    return a * b + 16
chk('K1', fK(5) == 25 and fK(-2) == 4 and E((x+4)*(x-4)+16) == x**2)
chk('K2', E((x-2)*(x-4)) == x**2-6*x+8 and E((x-3)**2-1) == x**2-6*x+8)
chk('K3', all(sp.isprime(k*k+k+41) for k in range(11)) and 40**2+40+41 == 41**2)
print(f'check-04 : {ok} résultats justes, {len(bad)} faux' + (' : ' + ', '.join(bad) if bad else ''))
