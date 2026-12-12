/**
 * Figures SVG des exercices : repère quadrillé, points, vecteurs, droites, courbes lisses
 * passant exactement par des nœuds entiers (lecture graphique sans ambiguïté), arbres.
 * Couleurs par classes CSS (modes clair et sombre). Aucun identifiant global (pas de marker).
 */
export interface FrameOpts {
  xmin: number; xmax: number; ymin: number; ymax: number;
  unit?: number;
  grid?: boolean;
  /** Graduer les axes (pas des étiquettes). */
  labelStep?: number;
  axes?: boolean;
  /** Repère sans axes ni nombres (vecteurs sur quadrillage). */
  bare?: boolean;
  title: string;
}

const f2 = (v: number) => (Math.round(v * 100) / 100).toString();
const escT = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export class Fig {
  readonly u: number;
  readonly pad = 18;
  readonly w: number;
  readonly h: number;
  private parts: string[] = [];
  constructor(readonly o: FrameOpts) {
    this.u = o.unit ?? 30;
    this.w = (o.xmax - o.xmin) * this.u + 2 * this.pad;
    this.h = (o.ymax - o.ymin) * this.u + 2 * this.pad;
    if (o.grid !== false) this.drawGrid();
    if (!o.bare && o.axes !== false) this.drawAxes();
  }
  X = (x: number) => this.pad + (x - this.o.xmin) * this.u;
  Y = (y: number) => this.pad + (this.o.ymax - y) * this.u;
  add(s: string) { this.parts.push(s); return this; }
  private drawGrid() {
    const { xmin, xmax, ymin, ymax } = this.o;
    const g: string[] = [];
    for (let x = Math.ceil(xmin); x <= xmax; x++) g.push(`M${f2(this.X(x))} ${f2(this.Y(ymin))}V${f2(this.Y(ymax))}`);
    for (let y = Math.ceil(ymin); y <= ymax; y++) g.push(`M${f2(this.X(xmin))} ${f2(this.Y(y))}H${f2(this.X(xmax))}`);
    this.add(`<path class="fg-grid" d="${g.join('')}"/>`);
  }
  private drawAxes() {
    const { xmin, xmax, ymin, ymax } = this.o;
    const step = this.o.labelStep ?? (xmax - xmin > 14 || ymax - ymin > 14 ? 2 : 1);
    const ax: string[] = [];
    if (ymin <= 0 && ymax >= 0) {
      ax.push(`<path class="fg-axis" d="M${f2(this.X(xmin))} ${f2(this.Y(0))}H${f2(this.X(xmax))}"/>`);
      ax.push(this.arrowHead(this.X(xmax) - 6, this.Y(0), this.X(xmax) + 2, this.Y(0), 'fg-axis-h'));
      for (let x = Math.ceil(xmin / step) * step; x < xmax; x += step) {
        if (x === 0) continue;
        ax.push(`<text class="fg-tick" x="${f2(this.X(x))}" y="${f2(this.Y(0) + 13)}" text-anchor="middle">${x < 0 ? '−' + -x : x}</text>`);
      }
    }
    if (xmin <= 0 && xmax >= 0) {
      ax.push(`<path class="fg-axis" d="M${f2(this.X(0))} ${f2(this.Y(ymin))}V${f2(this.Y(ymax))}"/>`);
      ax.push(this.arrowHead(this.X(0), this.Y(ymax) + 6, this.X(0), this.Y(ymax) - 2, 'fg-axis-h'));
      for (let y = Math.ceil(ymin / step) * step; y < ymax; y += step) {
        if (y === 0) continue;
        ax.push(`<text class="fg-tick" x="${f2(this.X(0) - 5)}" y="${f2(this.Y(y) + 4)}" text-anchor="end">${y < 0 ? '−' + -y : y}</text>`);
      }
      if (ymin <= 0 && ymax >= 0) ax.push(`<text class="fg-tick" x="${f2(this.X(0) - 5)}" y="${f2(this.Y(0) + 13)}" text-anchor="end">0</text>`);
    }
    this.add(ax.join(''));
  }
  arrowHead(x1: number, y1: number, x2: number, y2: number, cls: string) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 9, W = 4.5;
    const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    const p1 = [bx + W * Math.sin(a), by - W * Math.cos(a)], p2 = [bx - W * Math.sin(a), by + W * Math.cos(a)];
    return `<path class="${cls}" d="M${f2(x2)} ${f2(y2)}L${f2(p1[0])} ${f2(p1[1])}L${f2(p2[0])} ${f2(p2[1])}Z"/>`;
  }
  point(x: number, y: number, label?: string, pos: 'ne' | 'nw' | 'se' | 'sw' = 'ne', cls = 'fg-pt') {
    const px = this.X(x), py = this.Y(y);
    const dx = pos.includes('e') ? 6 : -6, dy = pos.includes('n') ? -6 : 15;
    return this.add(`<circle class="${cls}" cx="${f2(px)}" cy="${f2(py)}" r="3.2"/>${label ? `<text class="fg-lbl" x="${f2(px + dx)}" y="${f2(py + dy)}" text-anchor="${dx > 0 ? 'start' : 'end'}">${escT(label)}</text>` : ''}`);
  }
  cross(x: number, y: number, label?: string) {
    const px = this.X(x), py = this.Y(y), s = 4;
    return this.add(`<path class="fg-cross" d="M${f2(px - s)} ${f2(py - s)}L${f2(px + s)} ${f2(py + s)}M${f2(px - s)} ${f2(py + s)}L${f2(px + s)} ${f2(py - s)}"/>${label ? `<text class="fg-lbl" x="${f2(px + 6)}" y="${f2(py - 6)}">${escT(label)}</text>` : ''}`);
  }
  segment(x1: number, y1: number, x2: number, y2: number, cls = 'fg-seg') {
    return this.add(`<path class="${cls}" d="M${f2(this.X(x1))} ${f2(this.Y(y1))}L${f2(this.X(x2))} ${f2(this.Y(y2))}"/>`);
  }
  vector(x1: number, y1: number, x2: number, y2: number, label?: string, cls = 'fg-vec') {
    const X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2);
    const a = Math.atan2(Y2 - Y1, X2 - X1);
    const ex = X2 - 7 * Math.cos(a), ey = Y2 - 7 * Math.sin(a);
    let s = `<path class="${cls}" d="M${f2(X1)} ${f2(Y1)}L${f2(ex)} ${f2(ey)}"/>${this.arrowHead(X1, Y1, X2, Y2, cls + '-h')}`;
    if (label) {
      // Nom du vecteur en italique, décalé perpendiculairement, surmonté d’une petite flèche.
      const mx = (X1 + X2) / 2 + 14 * Math.sin(a), my = (Y1 + Y2) / 2 - 14 * Math.cos(a);
      const ty = my + 5;
      s += `<text class="fg-vlbl ${cls}-t" x="${f2(mx)}" y="${f2(ty)}" text-anchor="middle">${escT(label)}</text>`;
      s += `<path class="${cls}" style="stroke-width:1.3" d="M${f2(mx - 4.5)} ${f2(ty - 13)}H${f2(mx + 4.5)}M${f2(mx + 2)} ${f2(ty - 15.5)}L${f2(mx + 4.5)} ${f2(ty - 13)}L${f2(mx + 2)} ${f2(ty - 10.5)}"/>`;
    }
    return this.add(s);
  }
  /** Droite y = m x + p (ou x = k si m === null), coupée au cadre. */
  line(m: number | null, p: number, cls = 'fg-line', label?: string) {
    const { xmin, xmax, ymin, ymax } = this.o;
    if (m === null) return this.segment(p, ymin, p, ymax, cls);
    const pts: [number, number][] = [];
    const tryPt = (x: number, y: number) => { if (x >= xmin - 1e-9 && x <= xmax + 1e-9 && y >= ymin - 1e-9 && y <= ymax + 1e-9) pts.push([x, y]); };
    tryPt(xmin, m * xmin + p); tryPt(xmax, m * xmax + p);
    if (m !== 0) { tryPt((ymin - p) / m, ymin); tryPt((ymax - p) / m, ymax); }
    pts.sort((a, b) => a[0] - b[0]);
    if (pts.length < 2) return this;
    this.segment(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1], cls);
    if (label) {
      const [x, y] = pts[pts.length - 1];
      this.add(`<text class="fg-lbl ${cls}-t" x="${f2(this.X(x) - 4)}" y="${f2(this.Y(y) + (m > 0 ? 14 : -6))}" text-anchor="end">${escT(label)}</text>`);
    }
    return this;
  }
  /** Courbe lisse (Hermite monotone) passant par les nœuds, triés par abscisse. */
  curve(nodes: [number, number][], cls = 'fg-curve', label?: string) {
    this.add(`<path class="${cls}" d="${smoothPath(nodes.map(([x, y]) => [this.X(x), this.Y(y)]))}"/>`);
    if (label) {
      const [x, y] = nodes[nodes.length - 1];
      this.add(`<text class="fg-lbl ${cls}-t" x="${f2(this.X(x) + 4)}" y="${f2(this.Y(y) - 6)}">${escT(label)}</text>`);
    }
    return this;
  }
  polyline(pts: [number, number][], cls = 'fg-curve') {
    return this.add(`<path class="${cls}" d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f2(this.X(x))} ${f2(this.Y(y))}`).join('')}"/>`);
  }
  text(x: number, y: number, s: string, cls = 'fg-lbl', anchor: 'start' | 'middle' | 'end' = 'middle') {
    return this.add(`<text class="${cls}" x="${f2(this.X(x))}" y="${f2(this.Y(y))}" text-anchor="${anchor}">${escT(s)}</text>`);
  }
  render() {
    return `<svg class="ex-svg" viewBox="0 0 ${f2(this.w)} ${f2(this.h)}" width="${f2(this.w)}" height="${f2(this.h)}" role="img" aria-label="${escT(this.o.title)}" xmlns="http://www.w3.org/2000/svg">${this.parts.join('')}</svg>`;
  }
}

/** Chemin lisse par interpolation d’Hermite monotone (Fritsch-Carlson) : pas de dépassement entre deux nœuds. */
export function smoothPath(pts: number[][]): string {
  const n = pts.length;
  if (n < 2) return '';
  const dx: number[] = [], sl: number[] = [];
  for (let i = 0; i < n - 1; i++) { dx.push(pts[i + 1][0] - pts[i][0]); sl.push((pts[i + 1][1] - pts[i][1]) / dx[i]); }
  const m: number[] = [sl[0]];
  for (let i = 1; i < n - 1; i++) m.push(sl[i - 1] * sl[i] <= 0 ? 0 : (sl[i - 1] + sl[i]) / 2);
  m.push(sl[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (sl[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / sl[i], b = m[i + 1] / sl[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * sl[i]; m[i + 1] = t * b * sl[i]; }
  }
  let d = `M${f2(pts[0][0])} ${f2(pts[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += `C${f2(pts[i][0] + h)} ${f2(pts[i][1] + m[i] * h)} ${f2(pts[i + 1][0] - h)} ${f2(pts[i + 1][1] - m[i + 1] * h)} ${f2(pts[i + 1][0])} ${f2(pts[i + 1][1])}`;
  }
  return d;
}

/** Arbre pondéré à deux niveaux (probabilités). Étiquettes en texte simple. */
export function tree2(o: { a: string; abar: string; b: string; bbar: string; pA: string; pAbar: string; pBA: string; pBbarA: string; pBAbar: string; pBbarAbar: string; title: string }) {
  const W = 340, H = 210;
  const r = (x: number, y: number) => [x, y];
  const root = r(14, 105), A = r(130, 52), Ab = r(130, 158);
  const leaves = [r(290, 22), r(290, 82), r(290, 128), r(290, 188)];
  const edge = (p: number[], q2: number[], lab: string, up: boolean) => {
    const mx = (p[0] + q2[0]) / 2, my = (p[1] + q2[1]) / 2;
    return `<path class="fg-seg" d="M${p[0] + 8} ${p[1]}L${q2[0] - 14} ${q2[1]}"/><text class="fg-tlbl" x="${mx}" y="${my + (up ? -6 : 14)}" text-anchor="middle">${escT(lab)}</text>`;
  };
  const node = (p: number[], s: string) => `<text class="fg-lbl fg-node" x="${p[0]}" y="${p[1] + 5}" text-anchor="middle">${escT(s)}</text>`;
  return `<svg class="ex-svg ex-tree" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escT(o.title)}" xmlns="http://www.w3.org/2000/svg">
${edge(root, A, o.pA, true)}${edge(root, Ab, o.pAbar, false)}
${edge(A, leaves[0], o.pBA, true)}${edge(A, leaves[1], o.pBbarA, false)}${edge(Ab, leaves[2], o.pBAbar, true)}${edge(Ab, leaves[3], o.pBbarAbar, false)}
${node(A, o.a)}${node(Ab, o.abar)}${node(leaves[0], o.b)}${node(leaves[1], o.bbar)}${node(leaves[2], o.b)}${node(leaves[3], o.bbar)}</svg>`;
}

/**
 * Tableau de variations dessiné en SVG (s’adapte à la largeur de l’écran) : ligne des x,
 * puis valeurs hautes / basses reliées par des flèches.
 */
export function varSvg(xs: (number | string)[], ys: number[], name = 'f', title = 'Tableau de variations'): string {
  const n = xs.length, colW = 64, left = 40, W = left + colW * (n - 1) + 36, H = 118, top = 30;
  const X = (i: number) => left + 22 + colW * i;
  const yHi = top + 20, yLo = H - 10;
  const up = (i: number) => ys[i + 1] > ys[i];
  const high = (i: number) => (i === 0 ? !up(0) : i === n - 1 ? up(n - 2) : up(i - 1));
  const num = (v: number | string) => String(v).replace(/^-/, '−');
  const p: string[] = [];
  p.push(`<rect class="fg-tab" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="4"/>`);
  p.push(`<path class="fg-tab" d="M1 ${top}H${W - 1}M${left} 1V${H - 1}"/>`);
  p.push(`<text class="fg-th" x="${left / 2}" y="${top - 10}" text-anchor="middle">x</text>`);
  p.push(`<text class="fg-th" x="${left / 2}" y="${(top + H) / 2 + 5}" text-anchor="middle">${escT(name)}</text>`);
  for (let i = 0; i < n; i++) {
    p.push(`<text class="fg-tv" x="${X(i)}" y="${top - 10}" text-anchor="middle">${escT(num(xs[i]))}</text>`);
    p.push(`<text class="fg-tv" x="${X(i)}" y="${high(i) ? yHi : yLo}" text-anchor="middle">${escT(num(ys[i]))}</text>`);
  }
  const cls = 'fg-tarrow';
  const arrows: string[] = [];
  for (let i = 0; i + 1 < n; i++) {
    const x1 = X(i) + 14, x2 = X(i + 1) - 14;
    const y1 = high(i) ? yHi + 6 : yLo - 16, y2 = high(i + 1) ? yHi + 6 : yLo - 16;
    const a = Math.atan2(y2 - y1, x2 - x1), L = 8, Wd = 4;
    const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    arrows.push(`<path class="${cls}" d="M${f2(x1)} ${f2(y1)}L${f2(bx)} ${f2(by)}"/><path class="${cls}-h" d="M${f2(x2)} ${f2(y2)}L${f2(bx + Wd * Math.sin(a))} ${f2(by - Wd * Math.cos(a))}L${f2(bx - Wd * Math.sin(a))} ${f2(by + Wd * Math.cos(a))}Z"/>`);
  }
  return `<svg class="ex-svg ex-svg--tab" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escT(title)}" xmlns="http://www.w3.org/2000/svg">${p.join('')}${arrows.join('')}</svg>`;
}

/**
 * Boîtes à moustaches horizontales sur un axe gradué (une graduation par unité, nombres
 * tous les `labelStep`). Valeurs entières, lisibles sans ambiguïté.
 */
export function boxSvg(series: { name: string; v: [number, number, number, number, number] }[], lo: number, hi: number, labelStep: number, title: string): string {
  const W = 340, L = 22, R = 18, rowH = 50, top = 8;
  const sx = (v: number) => L + ((v - lo) * (W - L - R)) / (hi - lo);
  const axisY = top + rowH * series.length + 8, H = axisY + 26;
  const p: string[] = [];
  for (let v = lo; v <= hi; v++) p.push(`<path class="fg-grid" d="M${f2(sx(v))} ${top}V${axisY}"/>`);
  p.push(`<path class="fg-axis" d="M${L - 6} ${axisY}H${W - R + 6}"/>`);
  for (let v = lo; v <= hi; v++) {
    const big = (v - lo) % labelStep === 0;
    p.push(`<path class="fg-axis" d="M${f2(sx(v))} ${axisY - (big ? 5 : 3)}V${axisY + (big ? 5 : 3)}"/>`);
    if (big) p.push(`<text class="fg-tick" x="${f2(sx(v))}" y="${axisY + 18}" text-anchor="middle">${String(v).replace(/^-/, '−')}</text>`);
  }
  series.forEach((s, i) => {
    const [mn, q1, me, q3, mx] = s.v.map(sx);
    const cy = top + rowH * i + 30, h = 18;
    p.push(`<text class="fg-lbl" x="${L - 14}" y="${cy - h / 2 - 5}">${escT(s.name)}</text>`);
    p.push(`<path class="fg-seg" d="M${f2(mn)} ${cy}H${f2(q1)}M${f2(q3)} ${cy}H${f2(mx)}M${f2(mn)} ${cy - 6}V${cy + 6}M${f2(mx)} ${cy - 6}V${cy + 6}"/>`);
    p.push(`<rect class="fg-bar" x="${f2(q1)}" y="${cy - h / 2}" width="${f2(q3 - q1)}" height="${h}"/>`);
    p.push(`<path class="fg-line" d="M${f2(me)} ${cy - h / 2}V${cy + h / 2}"/>`);
  });
  return `<svg class="ex-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escT(title)}" xmlns="http://www.w3.org/2000/svg">${p.join('')}</svg>`;
}

/**
 * Diagramme en barres empilées à 100 % : une barre par groupe, une couleur par modalité,
 * quadrillage tous les 10 %. `pct[g][k]` = pourcentage de la modalité k dans le groupe g.
 */
export function stackSvg(groups: string[], cats: string[], pct: number[][], title: string): string {
  const W = 340, L = 44, top = 10, ph = 200, barW = 54;
  const gap = (W - L - 10 - barW * groups.length) / (groups.length + 1);
  const Y = (v: number) => top + ph - (v * ph) / 100;
  const p: string[] = [];
  for (let v = 0; v <= 100; v += 10) {
    p.push(`<path class="fg-grid" d="M${L} ${f2(Y(v))}H${W - 6}"/>`);
    p.push(`<text class="fg-tick" x="${L - 6}" y="${f2(Y(v) + 4)}" text-anchor="end">${v} %</text>`);
  }
  groups.forEach((g, i) => {
    const x = L + gap * (i + 1) + barW * i;
    let acc = 0;
    pct[i].forEach((v, k) => {
      p.push(`<rect class="fg-s${k}" x="${f2(x)}" y="${f2(Y(acc + v))}" width="${barW}" height="${f2((v * ph) / 100)}"/>`);
      acc += v;
    });
    p.push(`<text class="fg-lbl" x="${f2(x + barW / 2)}" y="${top + ph + 18}" text-anchor="middle">${escT(g)}</text>`);
  });
  p.push(`<path class="fg-axis" d="M${L} ${top}V${top + ph}H${W - 6}"/>`);
  const ly = top + ph + 34;
  let lx = L - 30;
  cats.forEach((c, k) => {
    p.push(`<rect class="fg-s${k}" x="${lx}" y="${ly}" width="14" height="14"/><text class="fg-tick fg-leg" x="${lx + 19}" y="${ly + 12}">${escT(c)}</text>`);
    lx += 26 + c.length * 7;
  });
  const H = ly + 22;
  return `<svg class="ex-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escT(title)}" xmlns="http://www.w3.org/2000/svg">${p.join('')}</svg>`;
}
