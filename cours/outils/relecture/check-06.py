#!/usr/bin/env python3
"""Recalcule les résultats du chapitre 06 (vecteurs) : points en coordonnées symboliques ou du quadrillage. Usage : python3 outils/relecture/check-06.py"""
import sympy as sp
from sympy import Matrix as M, Rational as R, sqrt
ok = 0; bad = []
def chk(label, cond):
    global ok
    if cond: ok += 1
    else: bad.append(label)
def P(n): return M(sp.symbols(f'{n}x {n}y'))
A, B, C, D, Mp, O = P('a'), P('b'), P('c'), P('d'), P('m'), P('o')
V = lambda X, Y: Y - X
z = M([0, 0]); eq = lambda u, v: sp.simplify(u - v) == z
def col(u, v): return sp.simplify(u[0]*v[1] - u[1]*v[0]) == 0
mid = lambda X, Y: (X + Y) / 2
# Cours
q = dict(A=M([1,1]), B=M([4,2]), C=M([6,6]), D=M([9,7]), E=M([11,3]), F=M([8,2]), G=M([2,5]), H=M([12,7]))
u, v = M([2,-1]), M([0,3]); Q = lambda a, b: V(q[a], q[b])
chk('EG1', Q('A','B') == Q('C','D') == M([3,1]) and Q('A','C') == Q('B','D') == M([5,5]))
chk('EG2', eq(V(A,B)+V(B,C)+V(C,A), z) and eq(V(Mp,A)-V(Mp,B), V(B,A)) and eq(V(A,B)-V(C,B)+V(C,D), V(A,D)))
Dp = A + V(A,B) + V(A,D) - V(A,A)  # parallélogramme ABCD : C = B + D − A
Cg = B + D - A
chk('EG3', eq(V(A,Cg), V(A,B)+V(A,D)) and eq(V(B,D), V(A,D)-V(A,B)) and eq(V(A,B)-V(A,D), V(D,B)))
uu, vv = P('u'), P('v')
chk('EG4', eq(3*(uu-2*vv)-2*(uu+vv)+5*vv, uu-3*vv))
Dd, Ee = A + 2*V(A,B), A + 2*V(A,C)
chk('EG5', eq(V(Dd,Ee), 2*V(B,C)))
I = mid(B, Cg)
chk('EG6', eq(V(A,I), V(A,B)+V(A,D)/2) and eq(V(D,I), V(A,B)-V(A,D)/2))
I = mid(B, C); G = A + R(2,3)*V(A,I)
chk('EG7', eq(V(A,B)+V(A,C), 2*V(A,I)) and eq(V(G,A)+V(G,B)+V(G,C), z))
chk('EG8', sqrt(3**2+4**2) == 5)
Iab = mid(A, B)
chk('milieu', eq(V(Mp,A)+V(Mp,B), 2*V(Mp,Iab)))
a_, b_ = sp.symbols('a b', nonzero=True)
Gb = A + b_/(a_+b_)*V(A,B)
chk('barycentre', eq(a_*V(Gb,A)+b_*V(Gb,B), z))
# A
chk('A1', Q('A','B') == Q('C','D') == Q('F','E') and Q('E','F') == -Q('A','B') and Q('G','C') == M([4,1]) and not col(Q('G','C'), Q('A','B')))
chk('A2', Q('A','B') == Q('F','E') and Q('A','G') == Q('E','H') == M([1,4]))
chk('A3', q['C'] + Q('A','B') == q['D'] and q['F'] + Q('A','B') == q['E'])
chk('A4', q['A'] + u == q['A'] + M([2,-1]) and q['B'] + v == q['B'] + M([0,3]) and -u == M([-2,1]))
chk('A5', u.norm() == sqrt(5) and v.norm() == 3 and Q('A','B').norm() == sqrt(10) and Q('E','F').norm() == sqrt(10))
# B
chk('B1', eq(V(C,B)+V(A,C), V(A,B)) and eq(V(Mp,P('n'))+V(P('n'),P('p'))+V(P('p'),Mp), z) and eq(V(A,B)-V(A,C), V(C,B)))
chk('B2', eq(V(A,B)+V(C,D)+V(B,C), V(A,D)) and eq(V(Mp,A)-V(Mp,B)+V(A,B), z) and eq(V(D,A)-V(D,B)-V(C,D)+V(C,B), V(D,A)))
chk('B3', Q('A','B')+Q('B','F') == Q('A','F') and u + v == M([2,2]))
Cg = B + D - A; Oc = mid(A, Cg)
chk('B4', eq(V(A,B)+V(A,D), V(A,Cg)) and eq(V(A,B)+V(Cg,D), z) and eq(V(Oc,A)+V(Oc,Cg), z) and eq(V(D,A)+V(D,Cg), V(D,B)))
Dd = A + V(A,B) + V(A,C); Ee = A + V(A,B) - V(A,C)
chk('B5', eq(V(A,B), V(C,Dd)) and eq(V(A,Ee), V(C,B)))
# C
chk('C1', eq(3*(uu+vv)-2*(uu-vv), uu+5*vv) and eq(R(1,2)*(4*uu-6*vv)+3*vv, 2*uu) and eq(-(uu-2*vv)+2*(uu-vv), uu))
chk('C2', Q('E','F') == -Q('A','B') and Q('D','H') == R(3,4)*Q('B','F'))
Mm, Nn = A + 3*V(A,B), A + 3*V(A,C)
chk('C3', eq(V(Mm,Nn), 3*V(B,C)))
chk('C4', 3 + 2*3 == 9)
Ii = mid(A, B); Ee = B + V(D, A)
chk('C5', eq(V(D,Ee), 2*V(D,Ii)))
# D
chk('D1', Q('A','B') == M([3,1]) and Q('G','C') == M([4,1]) and Q('F','D') == M([1,5]))
Ii = mid(Cg, D); i, j = V(A,B), V(A,D)
chk('D2', eq(V(A,Ii), j + i/2) and eq(V(B,Ii), -i/2 + j) and eq(V(B,D), -i + j))
chk('D3', M([-4,6]) == -2*M([2,-3]) and not col(M([3,1]), M([6,3])))
Mm = B + V(B,C)/3
chk('D4', eq(V(A,Mm), R(2,3)*V(A,B) + R(1,3)*V(A,C)))
# E
Ii = mid(A, B)
chk('E1', eq(V(A,Ii), V(Ii,B)) and not eq(V(Ii,A), V(Ii,B)) and eq(V(A,B), 2*V(A,Ii)) and not eq(V(A,Ii), V(B,A)/2))
chk('E2', eq(V(Ii,A)+V(Ii,B)+2*V(Ii,Mp), 2*V(Ii,Mp)))
I, J = mid(B, C), mid(C, A)
chk('E3', eq(V(I,J), V(B,A)/2))
I, J = mid(A, C), mid(B, D)
chk('E4', eq(V(A,B)+V(C,D), 2*V(I,J)))
# F
chk('F1', sqrt(36+64) == 10)
chk('F3', M([5,5]) - M([2,1]) == M([3,4]) and M([3,4]).norm() == 5)
dd = P('e'); M0 = O
chk('F5', eq((M0+5*dd)-(M0+3*dd), 2*dd) and col(3*dd, 5*dd))
# Atypiques
chk('H2', 4 - 3 == 1 and 3 + 4 == 7)
chk('H3', eq(V(A,B)-V(A,C), V(C,B)))
D2 = C + V(A,B)
chk('I1', eq(V(A,C), V(B,D2)))
chk('I2', eq(V(A,B)+V(C,D), V(A,D)+V(C,B)))
Pp = A + R(2,3)*V(A,B)
chk('I4', eq(V(Pp,A)+2*V(Pp,B), z))
Ii = mid(A, B)
chk('I5', eq(V(Ii,Ii)*0 + V(Ii,A)+V(Ii,B), z) and eq(V(A,A)+V(A,B), V(A,B)))
E1, F1 = A + 2*V(A,B), A + 2*V(A,D)
chk('J1', eq(mid(E1, F1), Cg))
Mm, Nn, Pp = mid(A, B), A + V(A,C)/3, 2*B - C
chk('J2', eq(V(Mm,Pp), -3*V(Mm,Nn)))
chk('J3', M([-2,-3]).norm() == sqrt(13) and round(float(sqrt(13)), 1) == 3.6)
G = A + (V(A,B)+V(A,C))/3; I, J, K = mid(B,C), mid(C,A), mid(A,B)
chk('J4', eq(V(A,G), R(2,3)*V(A,I)) and eq(V(G,A)+V(G,B)+V(G,C), z) and eq(V(B,G), R(2,3)*V(B,J)) and eq(V(C,G), R(2,3)*V(C,K)))
aa, bb = sp.symbols('aa bb'); s = sp.solve(list(aa*u + bb*v - Q('A','H')), [aa, bb])
chk('K1', Q('A','H') == M([11,6]) and s == {aa: R(11,2), bb: R(23,6)})
def bilan(L):
    x = y = 0
    for dx, dy in L: x += dx; y += dy
    return (x, y)
chk('K2', bilan([(3,1),(2,-1),(-5,0)]) == (0,0) and bilan([(3,1)]*3) == (9,3))
md = lambda a, b, c, d: a*d - b*c == 0
chk('K3', md(2,-1,-4,2) and not md(3,1,6,3))
Ds = [B + C - A, A + C - B, A + B - C]
chk('K4', eq(V(A,Ds[1]), V(B,C)) and eq(V(B,Ds[0]), V(A,C)) and eq(V(A,Ds[2]), V(C,B)) and len({tuple(sp.simplify(d)) for d in Ds}) == 3)
print(f'check-06 : {ok} justes, {len(bad)} faux', bad if bad else '')
