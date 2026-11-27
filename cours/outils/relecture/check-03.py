#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 03 (puissances, racines). Usage : python3 outils/relecture/check-03.py"""
from fractions import Fraction as F
from decimal import Decimal as D
import sympy as sp
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
S = sp.sqrt; R = sp.Rational; simp = sp.nsimplify
def eq(a, b): return sp.simplify(sp.sympify(a) - sp.sympify(b)) == 0
# Cours
chk('def', R(2)**-3 == R(1, 8) and R(10)**-4 == R(1, 10000) and R(2, 3)**-2 == R(9, 4))
chk('-3^2', -3**2 == -9 and (-3)**2 == 9)
chk('EG1', R(5)**3 * R(5)**-7 == R(5)**-4 and R(10)**4 / R(10)**-2 == 10**6 and (R(2)**-3)**4 == R(2)**-12 and R(3**5 * 2**4, 6**3) == 18)
chk('somme', 2**3 + 2**4 == 24 and 2**7 == 128 and 2**3 * 3 == 24)
def premiere_puissance_au_dessus(a, seuil):
    n = 0; p = 1
    while p <= seuil: n = n + 1; p = p * a
    return n
def premiere_puissance_en_dessous(a, seuil):
    n = 0; p = 1
    while p >= seuil: n = n + 1; p = p * a
    return n
chk('py 1.05', premiere_puissance_au_dessus(1.05, 2) == 15 and round(1.05**14, 3) == 1.980 and round(1.05**15, 3) == 2.079)
chk('EG2b', premiere_puissance_en_dessous(0.8, 0.1) == 11 and round(0.8**10, 3) == 0.107 and round(0.8**11, 3) == 0.086)
chk('racines', S(49) == 7 and S(R(9, 100)) == R(3, 10) and S((-5)**2) == 5)
chk('prod', S(2) * S(18) == 6 and S(R(9, 25)) == R(3, 5) and S(75) / S(3) == 5)
chk('3-4-5', S(9 + 16) == 5 and S(9) + S(16) == 7)
chk('EG3', S(72) == 6 * S(2) and S(300) == 10 * S(3) and eq(3 * S(20) - S(45) + 2 * S(5), 5 * S(5)))
chk('dev', eq((2 + S(3))**2, 7 + 4 * S(3)) and eq((S(5) - 1) * (S(5) + 1), 4))
chk('EG4', eq(1 / S(2), S(2) / 2) and eq(6 / S(3), 2 * S(3)) and eq(4 / (S(5) - 1), S(5) + 1) and round(float(S(2) / 2), 3) == 0.707)
chk('EG5', (F(2, 3) - F(1, 4)) / (1 + F(1, 6)) == F(5, 14) and F(5, 2) - F(3, 2) * F(1, 3)**2 == F(7, 3))
chk('EG6', R(2)**-3 * 4**2 / R(8)**-1 == 2**4)
chk('notation', D('345000000') == D('3.45') * 10**8 and D('0.000052') == D('5.2') * D(10)**-5)
chk('EG7', D('1.5e11') / D('3e8') == 500 and 500 == 8 * 60 + 20)
# Exercices
chk('A1', R(3)**-2 == R(1, 9) and (-2)**3 == -8 and -2**4 == -16 and R(1, 2)**-3 == 8)
chk('A2', R(3)**4 * R(3)**-6 == R(3)**-2 and R(5)**2 / R(5)**-3 == 5**5 and (R(7)**-2)**-3 == 7**6 and 2**5 * 5**5 == 10**5 and R(10)**-2 * 10**5 / 10**4 == R(1, 10))
chk('A3', 3**2 + 3**2 == 18 and 4**3 == 2**6)
chk('A4', 12**3 == 2**6 * 3**3 and R(6**4, 2**3) == 2 * 3**4 and R(18**2) / R(4)**-1 == 2**4 * 3**4)
chk('A5', R(1, 2) + R(1, 4) == R(3, 4) and (R(2)**3)**-1 * 4**2 == 2 and R(10)**2 * R(10)**-5 == R(1, 1000))
chk('B1', S(R(16, 100)) == R(2, 5) and S(R(49, 64)) == R(7, 8) and S(3) * S(27) == 9)
chk('B2', S(50) == 5*S(2) and S(48) == 4*S(3) and S(98) == 7*S(2) and S(180) == 6*S(5) and eq(S(R(8, 100)), S(2)/5))
chk('B3', eq(S(12) + S(27), 5*S(3)) and eq(2*S(50) - 3*S(8), 4*S(2)) and eq(S(75) - 2*S(3) + S(12), 5*S(3)))
chk('B4', S(25) == 5 and S(100) == 10 and S(2)*S(8) == 4)
chk('B5', S(50) == 5*S(2) and round(float(5*S(2)), 1) == 7.1)
chk('C1', eq(S(2)*(S(2)+3), 2+3*S(2)) and eq((1+S(5))**2, 6+2*S(5)) and eq((3-S(2))**2, 11-6*S(2)) and eq((2*S(3)-1)*(2*S(3)+1), 11))
chk('C2', eq(3/S(3), S(3)) and eq(5/S(10), S(10)/2) and eq(S(2)/S(6), S(3)/3) and eq(1/(2*S(5)), S(5)/10))
chk('C3', eq(1/(S(2)+1), S(2)-1) and eq(2/(3-S(7)), 3+S(7)))
chk('C4', eq((S(3)+1)**2, 4+2*S(3)))
chk('C5', eq((S(6)-S(2))**2, 8-4*S(3)))
chk('D1', F(3,4)-F(5,6) == F(-1,12) and F(2,5)*F(15,8) == F(3,4) and F(4,9)/F(2,3) == F(2,3) and 1-F(2,3)*F(9,4) == F(-1,2))
chk('D2', (1+F(1,2))/(1-F(1,4)) == 2 and F(5,6)/F(10,9) == F(3,4) and F(2,3)**2-F(1,3) == F(1,9))
chk('D3', R(8**2) * R(2)**-5 / 4 == R(1, 2) and R(16)**-1 * 2**7 / (R(2)**-1)**3 == 2**6)
chk('D4', (F(1,2)+F(1,3))/(F(1,2)-F(1,3)) == 5)
chk('E1', D('72000') == D('7.2e4') and D('0.0045') == D('4.5e-3') and D('-913.2') == D('-9.132e2') and D(54)*D('1e-7') == D('5.4e-6') and D('0.03')*D('1e9') == D('3e7'))
chk('E2', D('3e5')*D('4e-2') == D('1.2e4') and D('6e-3')/D('2e-8') == D('3e5') and D('2e-3')**3 == D('8e-9'))
chk('E3', D('4950')*D('0.0021') == D('10.395') and D('10.395')/D('0.035') == 297 and D(5000)*D('0.002')/D('0.04') == 250)
chk('E4', 1/D('2e-5') == 50000)
chk('E5', sorted([D('3.2e-4'), D('5e-5'), D('0.0012'), D('2.9e-3')]) == [D('5e-5'), D('3.2e-4'), D('0.0012'), D('2.9e-3')])
chk('F1', premiere_puissance_au_dessus(2, 1000) == 10 and premiere_puissance_au_dessus(3, 1000) == 7 and 3**6 == 729 and 3**7 == 2187)
chk('F2', premiere_puissance_au_dessus(1.1, 2) == 8 and round(1.1**7, 2) == 1.95 and round(1.1**8, 2) == 2.14)
chk('F3', min(n for n in range(50) if 2*D('0.8')**n < D('0.2')) == 11)
chk('F4', min(n for n in range(50) if 100*D('0.9')**n < 50) == 7 and round(0.9**6, 3) == 0.531 and round(0.9**7, 3) == 0.478)
chk('H1', 2**3 * 3**2 == 72 and 6**5 == 7776)
chk('H2', S(36 + 64) == 10)
chk('I1', sorted([R(1,8), R(1,4), R(1,32), R(1,5)]) == [R(1,32), R(1,8), R(1,5), R(1,4)])
chk('I2', (3*S(2))**2 == 18 and (2*S(3))**2 == 12 and 3*S(2) > 2*S(3))
chk('I4', eq((S(3)+S(2))*(S(3)-S(2)), 1))
chk('I5', sp.Integer(9)**R(1, 2) == 3)
l = sp.symbols('l', positive=True)
chk('J1', sp.solve(sp.Eq(l**2 + (2*l)**2, 8000), l) == [40] and 40*80 == 3200)
chk('J2', D('2e12')/D('4e6') == 500000 and round(10000/365, 1) == 27.4)
chk('J3', all((S(2)**(k-1))**2 == 2**(k-1) for k in range(1, 15)) and min(k for k in range(1, 30) if 2**(k-1) > 1000) == 11)
chk('K2', premiere_puissance_en_dessous(0.5, 0.01) == 7 and 0.5**6 == 0.015625 and 0.5**7 == 0.0078125)
chk('K3', eq(S(2)+S(8), 3*S(2)) and not any((S(a)+S(b)).is_integer for a in range(2, 40) for b in range(2, 40) if not S(a).is_integer and not S(b).is_integer))
print(f'check-03 : {ok} résultats justes, {len(bad)} faux' + (' : ' + ', '.join(bad) if bad else ''))
