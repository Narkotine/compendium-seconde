"""Repère orthonormé sur quadrillage pour les chapitres de géométrie analytique (07, 08…)."""
from kit import *
class Rep:
    """Repère : x dans [x0 ; x1], y dans [y0 ; y1], u pixels par unité, j vers le haut."""
    def __init__(s, x0, x1, y0, y1, u=34, m=24):
        s.x0, s.x1, s.y0, s.y1, s.u, s.m = x0, x1, y0, y1, u, m
    def P(s, x, y): return (s.m + (x - s.x0) * s.u, s.m + (s.y1 - y) * s.u)
    def size(s): return 2 * s.m + (s.x1 - s.x0) * s.u, 2 * s.m + (s.y1 - s.y0) * s.u
    def grid(s, axes=True, labels=True, step=1):
        out = []
        for i in range(s.x0, s.x1 + 1): out.append(line(s.P(i, s.y0), s.P(i, s.y1), '#dcdcdc', 1))
        for j in range(s.y0, s.y1 + 1): out.append(line(s.P(s.x0, j), s.P(s.x1, j), '#dcdcdc', 1))
        if axes:
            out.append(arrow(s.P(s.x0, 0), s.P(s.x1 + 0.4, 0), INK, 1.4, 8)); out.append(arrow(s.P(0, s.y0), s.P(0, s.y1 + 0.4), INK, 1.4, 8))
            if labels:
                for i in range(s.x0, s.x1 + 1, step):
                    if i: p = s.P(i, 0); out.append(text(p[0], p[1] + 15, fmt(i), 11, MUT))
                for j in range(s.y0, s.y1 + 1, step):
                    if j: p = s.P(0, j); out.append(text(p[0] - 8, p[1] + 4, fmt(j), 11, MUT, 'end'))
                p = s.P(0, 0); out.append(text(p[0] - 8, p[1] + 15, 'O', 12, INK, 'end', 'bold'))
        return out
    def vec(s, A, B, c=RED, w=2.4, lab=None, off=(0, -10), size=15):
        out = [arrow(s.P(*A), s.P(*B), c, w, 11)]
        if lab:
            pa, pb = s.P(*A), s.P(*B)
            out.append(vtext((pa[0] + pb[0]) / 2 + off[0], (pa[1] + pb[1]) / 2 + off[1], vparts(lab), size, c))
        return out
    def pt(s, A, lab, dx=-10, dy=-8, c=INK, size=14):
        p = s.P(*A); return [dot(p, 3.6, c), text(p[0] + dx, p[1] + dy, lab, size, c, weight='bold')]
    def seg(s, A, B, c=INK, w=2, dash=None): return line(s.P(*A), s.P(*B), c, w, dash)
    def lab(s, x, y, t, size=13, c=INK, anchor='middle', weight='normal'):
        p = s.P(x, y); return text(p[0], p[1], t, size, c, anchor, weight)

def courbe(r, f, xa, xb, c=BLUE, w=2.4, n=200, dash=None):
    """Courbe de f sur [xa ; xb], coupée hors de la fenêtre verticale."""
    out, cur = [], []
    for i in range(n + 1):
        x = xa + (xb - xa) * i / n
        try: y = f(x)
        except (ZeroDivisionError, ValueError): y = None
        if y is None or not (r.y0 - 0.01 <= y <= r.y1 + 0.01):
            if len(cur) > 1: out.append(polyline(cur, c, w))
            cur = []
        else: cur.append(r.P(x, y))
    if len(cur) > 1: out.append(polyline(cur, c, w) if not dash else polyline(cur, c, w).replace('/>', f' stroke-dasharray="{dash}"/>'))
    return out
