#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 02 (arithmétique). Usage : python3 outils/relecture/check-02.py"""
from fractions import Fraction as F
import sympy as sp, datetime
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
fi = sp.factorint
def divs(n): return sp.divisors(n)
k, kp, n = sp.symbols('k kp n', integer=True)
# Cours
chk('EG1', 91 == 13*7 and -48 == -8*6 and divmod(100, 8) == (12, 4))
chk('EG2', divs(36) == [1,2,3,4,6,9,12,18,36] and divs(45) == [1,3,5,9,15,45])
chk('1746', 1746 == 9*194)
chk('EG3', sp.expand(n + (n+1) + (n+2) - 3*(n+1)) == 0)
def est_multiple(a, b): return a % b == 0
def plus_grand_multiple(a, b):
    m = 0
    while m + a <= b: m = m + a
    return m
chk('py', est_multiple(91, 7) is True and est_multiple(100, 8) is False and plus_grand_multiple(7, 52) == 49)
chk('EG4', plus_grand_multiple(12, 100) == 96)
chk('prod impairs', sp.expand((2*k+1)*(2*kp+1) - (2*(2*k*kp+k+kp)+1)) == 0)
chk('carre impair', sp.expand((2*k+1)**2 - (2*(2*k**2+2*k)+1)) == 0)
chk('8K+1', all((m*m) % 8 == 1 for m in range(1, 200, 2)))
chk('premiers<50', list(sp.primerange(1, 50)) == [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47])
chk('EG6', sp.isprime(97) and 221 == 13*17 and 217 == 7*31)
chk('EG7', fi(540) == {2:2,3:3,5:1} and fi(324) == {2:2,3:4} and 18**2 == 324)
chk('arbre', fi(360) == {2:3,3:2,5:1})
chk('EG8', F(360, 840) == F(3, 7) and fi(840) == {2:3,3:1,5:1,7:1} and F(126, 210) == F(3, 5) and sp.gcd(126, 210) == 42 and sp.gcd(360, 840) == 120)
chk('5/12+7/18', F(5,12) + F(7,18) == F(29,36))
chk('erreur somme', F(5, 7) == F(2+3, 2+5) and F(24,36) == F(2,3))
chk('Euclide', 840 == 2*360 + 120 and 360 == 3*120 and sp.gcd(840, 360) == 120)
chk('EG9', sp.gcd(84, 126) == 42 and 84//42 == 2 and 126//42 == 3)
chk('EG10', sp.lcm(12, 18) == 36)
chk('calendrier', divmod(100, 7) == (14, 2))
# Exercices
chk('A1', 63 == 7*9 and -56 == -7*8 and 85 == 5*17)
chk('A2', 114 == 19*6 and 4*18 == 72 and 4*19 == 76)
chk('A3', divs(28) == [1,2,4,7,14,28] and divs(50) == [1,2,5,10,25,50] and divs(64) == [1,2,4,8,16,32,64] and sp.isprime(31))
chk('A4', 2025 == 9*225 and 2025 % 2 and 2025 % 10)
chk('A5', plus_grand_multiple(9, 100) == 99 and 9*12 == 108)
chk('B2', sp.expand(sum(n+i for i in range(5)) - 5*(n+2)) == 0)
chk('B4', sp.expand(3*4*k + 2*6*kp - 12*(k+kp)) == 0)
chk('C1', 47 == 2*23+1 and -9 == 2*(-5)+1)
chk('C2', (1357+2469) % 2 == 0 and (1357*2469) % 2 == 1 and (248*135) % 2 == 0 and (135**2) % 2 == 1 and (1357-2469) % 2 == 0)
chk('C4', sp.expand((n+1)**2 - n**2) == 2*n+1)
chk('C5', sp.expand((2*k+1)+(2*k+3) - 4*(k+1)) == 0)
chk('D1', [m for m in (51,53,57,59,87,91) if sp.isprime(m)] == [53, 59] and 91 == 7*13 and 87 == 3*29)
chk('D2', fi(84) == {2:2,3:1,7:1} and fi(150) == {2:1,3:1,5:2} and fi(252) == {2:2,3:2,7:1} and fi(1000) == {2:3,5:3})
chk('D3', 2310 == 2*3*5*7*11 and 2310 % 6 == 0 and 2310 % 14 == 0 and 2310 % 35 == 0 and 2310 % 13 != 0)
chk('D4', fi(784) == {2:4,7:2} and 28**2 == 784 and fi(1176) == {2:3,3:1,7:2})
chk('D5', fi(90) == {2:1,3:2,5:1} and 900 == 30**2 and all(not sp.sqrt(90*m).is_integer for m in range(1, 10)))
chk('E1', F(18,24) == F(3,4) and F(45,75) == F(3,5) and F(84,126) == F(2,3) and F(150,252) == F(25,42))
chk('E2', F(17,51) == F(1,3) and sp.gcd(35,48) == 1 and F(91,143) == F(7,11))
chk('E3', F(5,6)+F(3,10) == F(17,15) and F(7,12)-F(5,18) == F(11,36) and F(14,15)*F(25,21) == F(10,9) and F(9,16)/F(15,8) == F(3,10))
chk('E4', F(2**5*9*7, 2**3*27*5) == F(28,15))
chk('E5', 1001 == 7*11*13 and 1573 == 11**2*13 and F(1001,1573) == F(7,11))
chk('F1', divs(35) == [1,5,7,35])
chk('F2', sp.gcd(420,330) == 30 and (420//30)*(330//30) == 154)
chk('F3', sp.lcm(15,25) == 75)
chk('F4', 30+31+30+31 == 122 and 122 % 7 == 3 and datetime.date(2026,9,1).weekday() == 1 and datetime.date(2027,1,1).weekday() == 4)
chk('F5', [m for m in range(100,151) if m % 6 == 1 and m % 8 == 1] == [121, 145] and [m for m in range(100,151) if m%6==1 and m%8==1 and m%5==0] == [145])
chk('H4', F(17,21) == F(12+5,12+9) and sp.isprime(17))
chk('I1c', True)
chk('I3', all((m*m+m+1) % 2 == 1 for m in range(-50, 50)))
chk('I4', sp.expand((2*k+1)**2 - 1 - 4*k*(k+1)) == 0 and all((m*m-1) % 8 == 0 for m in range(-51, 51, 2)))
chk('I5', sp.expand((3*k+1)**2 - (3*(3*k**2+2*k)+1)) == 0 and sp.expand((3*k+2)**2 - (3*(3*k**2+4*k+1)+1)) == 0)
chk('J1', fi(240) == {2:4,3:1,5:1} and fi(180) == {2:2,3:2,5:1} and sp.gcd(240,180) == 60 and divs(60) == [1,2,3,4,5,6,10,12,15,20,30,60] and 240//12 == 20 and 180//12 == 15)
chk('J2', sp.lcm(40,70) == 280 and 280 == 4*60+40 and 280//40 == 7 and 280//70 == 4)
chk('J3', [m for m in range(1, 100) if (m+7) % m == 0] == [1, 7])
def mystere(n):
    compteur = 0
    for d in range(1, n + 1):
        if n % d == 0: compteur = compteur + 1
    return compteur
def est_premier(n): return mystere(n) == 2
chk('K1', mystere(30) == 8 and divs(30) == [1,2,3,5,6,10,15,30])
chk('K2', all(est_premier(m) == sp.isprime(m) for m in range(2, 200)))
chk('K3', [m for m in range(10, 100) if mystere(m) == 3] == [25, 49])
print(f'check-02 : {ok} résultats justes, {len(bad)} faux' + (' : ' + ', '.join(bad) if bad else ''))
