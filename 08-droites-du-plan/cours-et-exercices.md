# Droites du plan

> Compendium seconde — chapitre 8, partie « Géométrie » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une droite est entièrement décrite par un point et une direction (un **vecteur directeur**) ; en coordonnées, cela donne une **équation** $ax + by + c = 0$, ou $y = mx + p$ si elle n’est pas verticale ; deux droites se coupent en un point qu’on trouve en résolvant un **système**.

À la fin de ce chapitre, je sais :

1. Reconnaître et donner un vecteur directeur d’une droite.
2. Établir une équation cartésienne $ax + by + c = 0$ d’une droite (par un point et un vecteur directeur, ou par deux points).
3. Passer à l’équation réduite $y = mx + p$ (ou $x = k$), calculer et interpréter la pente.
4. Tracer une droite à partir de son équation et lire une équation sur un graphique.
5. Reconnaître deux droites parallèles ou sécantes, et calculer leur point d’intersection en résolvant un système $2 \times 2$.
6. Démontrer que trois points sont alignés.

> **Prérequis.** Chapitre 7 : coordonnées, déterminant, critère de colinéarité. Chapitre 5 : équations du premier degré. Collège : fonctions affines, proportionnalité.

---

## 1. Vecteur directeur d’une droite

> **Définition.** Un **vecteur directeur** d’une droite $d$ est un vecteur non nul $\vec{u}$ dont la direction est celle de $d$ : si $A$ et $B$ sont deux points distincts de $d$, $\overrightarrow{AB}$ est un vecteur directeur de $d$. Tout vecteur non nul colinéaire à un vecteur directeur est encore un vecteur directeur.

> **Propriété.** Soient $A$ un point et $\vec{u}$ un vecteur non nul. La droite $d$ passant par $A$ et dirigée par $\vec{u}$ est l’ensemble des points $M$ tels que $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires.

![Droite d passant par A, dirigée par le vecteur u (3 ; 1) ; plusieurs représentants de u, dont un posé sur d ; le point M est sur d car AM est colinéaire à u](figures/vecteur-directeur.svg)

**Exemple guidé 1.** $d$ passe par $A(1\,;2)$ et a pour vecteur directeur $\vec{u}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$. Les points $B(7\,;4)$ et $C(4\,;4)$ sont-ils sur $d$ ?

> $\overrightarrow{AB}\begin{pmatrix} 6 \\ 2 \end{pmatrix}$ : $\det\left(\overrightarrow{AB}, \vec{u}\right) = 6 \times 1 - 3 \times 2 = 0$, donc $B \in d$ (et même $\overrightarrow{AB} = 2\vec{u}$).  
> $\overrightarrow{AC}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$ : $\det\left(\overrightarrow{AC}, \vec{u}\right) = 3 \times 1 - 3 \times 2 = -3 \neq 0$, donc $C \notin d$.

**Contrôle.** Sur la droite, quand on avance de $3$ en abscisse on monte de $1$ : de $A$ à $C$ on avance de $3$ mais on monte de $2$, $C$ est au-dessus de $d$.

---

## 2. Équation cartésienne

> **Propriété (forme générale d’une équation de droite).**
> 1. Toute droite admet une équation de la forme $ax + by + c = 0$, avec $a$ et $b$ non tous deux nuls ; le vecteur $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$ en est un vecteur directeur.
> 2. Réciproquement, si $(a\,;b) \neq (0\,;0)$, l’ensemble des points $M(x\,;y)$ tels que $ax + by + c = 0$ est une droite, de vecteur directeur $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$.
>
> *Démonstration.*
> 1. Soit $d$ la droite passant par $A(x_A\,;y_A)$ et dirigée par $\vec{u}\begin{pmatrix} \alpha \\ \beta \end{pmatrix}$ non nul. Pour $M(x\,;y)$ : $M \in d \iff \det\left(\overrightarrow{AM}, \vec{u}\right) = 0 \iff (x - x_A)\beta - \alpha(y - y_A) = 0 \iff \beta x - \alpha y + (\alpha y_A - \beta x_A) = 0$. C’est la forme annoncée avec $a = \beta$, $b = -\alpha$, $c = \alpha y_A - \beta x_A$ ; et $\begin{pmatrix} -b \\ a \end{pmatrix} = \begin{pmatrix} \alpha \\ \beta \end{pmatrix} = \vec{u}$.
> 2. Supposons $b \neq 0$. Le point $A\left(0\,;-\dfrac{c}{b}\right)$ vérifie l’équation. Avec $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$ (non nul) : $\det\left(\overrightarrow{AM}, \vec{u}\right) = (x - 0)a - (-b)\left(y + \dfrac{c}{b}\right) = ax + by + c$. Donc $ax + by + c = 0 \iff \det\left(\overrightarrow{AM}, \vec{u}\right) = 0 \iff M$ est sur la droite passant par $A$ dirigée par $\vec{u}$. Si $b = 0$, alors $a \neq 0$ ; on fait le même calcul avec $A\left(-\dfrac{c}{a}\,;0\right)$ : $\left(x + \dfrac{c}{a}\right)a - (-b) \times y = ax + c + by$.

> **Méthode — Équation cartésienne par un point et un vecteur directeur.** On écrit $\det\left(\overrightarrow{AM}, \vec{u}\right) = 0$ avec $M(x\,;y)$, puis on développe. Pour **deux points** $A$ et $B$, on prend $\vec{u} = \overrightarrow{AB}$.

**Exemple guidé 2.** Déterminer une équation cartésienne de la droite $d$ passant par $A(1\,;2)$ et dirigée par $\vec{u}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$.

> Soit $M(x\,;y)$. $\overrightarrow{AM}\begin{pmatrix} x - 1 \\ y - 2 \end{pmatrix}$. $M \in d \iff (x - 1) \times 1 - 3(y - 2) = 0 \iff x - 3y + 5 = 0$.

**Contrôle.** $A$ : $1 - 6 + 5 = 0$ ✓ ; $B(7\,;4)$ de l’exemple 1 : $7 - 12 + 5 = 0$ ✓. Et $\begin{pmatrix} -b \\ a \end{pmatrix} = \begin{pmatrix} 3 \\ 1 \end{pmatrix} = \vec{u}$ ✓.

**Exemple guidé 3.** Donner un vecteur directeur et un point de la droite $d$ d’équation $2x - 5y + 4 = 0$.

> Ici $a = 2$, $b = -5$ : $\vec{u}\begin{pmatrix} 5 \\ 2 \end{pmatrix}$ est un vecteur directeur. Pour un point, on fixe $x = -2$ : $-4 - 5y + 4 = 0$, donc $y = 0$. Le point $(-2\,;0)$ est sur $d$.

> **Erreur fréquente.** Prendre $\begin{pmatrix} a \\ b \end{pmatrix}$ comme vecteur directeur. Pour $2x - 5y + 4 = 0$, le vecteur $\begin{pmatrix} 2 \\ -5 \end{pmatrix}$ n’est **pas** directeur ; on retient $\begin{pmatrix} -b \\ a \end{pmatrix}$, et on contrôle : en partant de $(-2\,;0)$ et en ajoutant $\begin{pmatrix} 5 \\ 2 \end{pmatrix}$, on arrive en $(3\,;2)$, et $6 - 10 + 4 = 0$ ✓.

Une droite a **une infinité** d’équations cartésiennes : on peut multiplier les deux membres par un même nombre non nul ($x - 3y + 5 = 0$ et $-2x + 6y - 10 = 0$ décrivent la même droite).

---

## 3. Équation réduite ; pente

> **Propriété.**
> - Si $d$ n’est pas parallèle à l’axe des ordonnées, elle a une unique équation de la forme $y = mx + p$, son **équation réduite**. Le nombre $m$ est la **pente** (ou coefficient directeur), $p$ l’**ordonnée à l’origine** ; $\vec{u}\begin{pmatrix} 1 \\ m \end{pmatrix}$ est un vecteur directeur.
> - Si $d$ est parallèle à l’axe des ordonnées, elle a une équation de la forme $x = k$.
> - Si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ sont sur $d$ avec $x_A \neq x_B$, alors $m = \dfrac{y_B - y_A}{x_B - x_A}$.
>
> *Démonstration.* Partons de $ax + by + c = 0$. Si $b \neq 0$, on isole $y$ : $y = -\dfrac{a}{b}x - \dfrac{c}{b}$, de la forme $y = mx + p$ ; le vecteur $\begin{pmatrix} -b \\ a \end{pmatrix}$, multiplié par $-\dfrac{1}{b}$, donne $\begin{pmatrix} 1 \\ m \end{pmatrix}$. Si $b = 0$, alors $a \neq 0$ et $x = -\dfrac{c}{a}$. Enfin, si $A$ et $B$ sont sur la droite $y = mx + p$, alors $y_B - y_A = (mx_B + p) - (mx_A + p) = m(x_B - x_A)$, d’où la formule de la pente.

![Droite d’équation y = 2/3 x + 1 : ordonnée à l’origine 1 ; en avançant de 3 en abscisse, on monte de 2 : la pente vaut 2/3](figures/pente-lecture.svg)

La pente se lit comme un « taux » : quand $x$ augmente de $1$, $y$ augmente de $m$ ; quand $x$ augmente de $3$, $y$ augmente de $3m$. Une pente positive fait monter la droite (de gauche à droite), une pente négative la fait descendre, une pente nulle donne une droite horizontale $y = p$.

![Trois types de droites : oblique y = −x/2 + 1, horizontale y = 3, verticale x = 4](figures/trois-types.svg)

**Exemple guidé 4.** Déterminer l’équation réduite de la droite $(AB)$ pour $A(-1\,;3)$ et $B(3\,;-5)$.

**Réflexion.** Les abscisses sont différentes, donc la droite n’est pas verticale : on calcule la pente, puis $p$ avec un point.

> $m = \dfrac{-5 - 3}{3 - (-1)} = \dfrac{-8}{4} = -2$. Donc $y = -2x + p$. Comme $A$ est sur la droite : $3 = -2 \times (-1) + p$, d’où $p = 1$. Équation réduite : $y = -2x + 1$.

**Contrôle.** Avec $B$ : $-2 \times 3 + 1 = -5$ ✓. Par la méthode du § 2 : $\overrightarrow{AB}\begin{pmatrix} 4 \\ -8 \end{pmatrix}$ et $(x + 1)(-8) - 4(y - 3) = 0 \iff -8x - 4y + 4 = 0 \iff y = -2x + 1$, même droite.

> **Erreur fréquente.** Lire la pente sur une équation cartésienne : dans $2x + 3y - 6 = 0$, la pente n’est **pas** $2$. On isole $y$ : $3y = -2x + 6$, $y = -\dfrac{2}{3}x + 2$, la pente est $-\dfrac{2}{3}$.

---

## 4. Tracer une droite ; lire une équation

> **Méthode — Tracer la droite $y = mx + p$.**
> 1. Placer le point $(0\,;p)$ sur l’axe des ordonnées.
> 2. À partir de ce point, avancer de $1$ (ou du dénominateur de $m$) et monter de $m$ (ou du numérateur) : on obtient un second point.
> 3. Tracer la droite passant par ces deux points ; contrôler avec un troisième point.

> **Méthode — Lire l’équation d’une droite tracée.**
> 1. Verticale : $x = k$, où $k$ est l’abscisse commune des points.
> 2. Sinon, lire $p$ à l’intersection avec l’axe des ordonnées.
> 3. Choisir deux points à coordonnées entières, compter le déplacement horizontal $\Delta x$ et vertical $\Delta y$ : $m = \dfrac{\Delta y}{\Delta x}$.

**Exemple guidé 5.** Lire l’équation de la droite de la figure du § 3 (pente).

> Elle coupe l’axe des ordonnées en $1$ : $p = 1$. Du point $(0\,;1)$ au point $(3\,;3)$, on avance de $3$ et on monte de $2$ : $m = \dfrac{2}{3}$. Équation : $y = \dfrac{2}{3}x + 1$.

**Contrôle.** Le point $(-3\,;-1)$ semble sur la droite : $\dfrac{2}{3} \times (-3) + 1 = -1$ ✓.

---

## 5. Droites parallèles, droites sécantes ; systèmes

> **Propriété.** Deux droites sont **parallèles** si et seulement si leurs vecteurs directeurs sont colinéaires. En particulier :
> - $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$ ;
> - $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si $m = m'$ (et confondues si de plus $p = p'$).
>
> Deux droites non parallèles sont **sécantes** : elles ont exactement un point commun.

![d₁ : y = 2x − 1 et d₂ : y = 2x + 2, de même pente, sont parallèles ; d₃ : y = −x + 5 coupe d₁ en I(2 ; 3)](figures/paralleles-secantes.svg)

**Exemple guidé 6.** Les droites $d : y = 2x - 1$ et $d' : 4x - 2y + 3 = 0$ sont-elles parallèles ?

> On isole $y$ dans $d'$ : $2y = 4x + 3$, $y = 2x + \dfrac{3}{2}$. Même pente $2$ que $d$, ordonnées à l’origine différentes : $d$ et $d'$ sont **parallèles et distinctes**.

**Contrôle.** Par le déterminant : $d$ s’écrit $2x - y - 1 = 0$, et $2 \times (-2) - 4 \times (-1) = -4 + 4 = 0$ ✓.

Un point commun à deux droites a des coordonnées qui vérifient **les deux équations** : on résout un **système** de deux équations à deux inconnues.

> **Méthode — Résoudre un système $2 \times 2$.**
> - **Substitution :** on isole une inconnue dans une équation, on la remplace dans l’autre.
> - **Combinaison :** on multiplie les équations pour qu’une inconnue ait des coefficients opposés, puis on les additionne.
> - On conclut par un couple $(x\,;y)$, et on vérifie dans les **deux** équations.

**Exemple guidé 7.** Résoudre le système $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$ et interpréter graphiquement.

> La seconde équation donne $x = 1 + y$. Dans la première : $2(1 + y) + 3y = 12 \iff 5y = 10 \iff y = 2$, puis $x = 3$. Le système a une unique solution, le couple $(3\,;2)$.  
> Graphiquement, les deux droites se coupent au point $I(3\,;2)$.

![Les droites 2x + 3y = 12 et x − y = 1 se coupent en I(3 ; 2)](figures/systeme-intersection.svg)

**Contrôle.** $2 \times 3 + 3 \times 2 = 12$ ✓ et $3 - 2 = 1$ ✓. Les pentes $-\dfrac{2}{3}$ et $1$ sont différentes : les droites sont bien sécantes, la solution est unique.

**Exemple guidé 8.** Résoudre $\begin{cases} x + 2y = 3 \\ 2x + 4y = 1 \end{cases}$.

> En multipliant la première équation par $2$ : $2x + 4y = 6$. Le système impose alors $6 = 1$ : impossible. Le système n’a **aucune solution** ; les droites sont parallèles et distinctes ($1 \times 4 - 2 \times 2 = 0$).

**Contrôle.** Si la seconde équation avait été $2x + 4y = 6$, les deux équations auraient décrit la **même** droite : une infinité de solutions (tous les points de la droite).

> **Erreur fréquente.** Trouver $x$ et oublier $y$, ou ne vérifier qu’une équation. La solution d’un système est un **couple**, qui doit vérifier les deux équations.

---

## 6. Trois points alignés

> **Propriété.** $A$, $B$, $C$ (avec $x_A \neq x_B$ et $x_A \neq x_C$) sont alignés si et seulement si les droites $(AB)$ et $(AC)$ ont la même pente. De façon générale, ils sont alignés si et seulement si $\det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = 0$ (chapitre 7), ou si les coordonnées de $C$ vérifient une équation de $(AB)$.
>
> *Démonstration.* $(AB)$ et $(AC)$ passent toutes deux par $A$. Si elles ont la même pente, elles sont parallèles avec un point commun, donc confondues : $C \in (AB)$. Réciproquement, si $C \in (AB)$, les droites $(AC)$ et $(AB)$ sont la même droite et ont la même pente.

**Exemple guidé 9.** $A(-1\,;-1)$, $B(1\,;3)$, $C(3\,;7)$ sont-ils alignés ? Donner une équation de la droite qui les porte.

> Pente de $(AB)$ : $\dfrac{3 + 1}{1 + 1} = 2$ ; pente de $(AC)$ : $\dfrac{7 + 1}{3 + 1} = 2$. Même pente : les points sont alignés. Équation : $y = 2x + p$ avec $3 = 2 + p$, $p = 1$ : $y = 2x + 1$.

**Contrôle.** $C$ : $2 \times 3 + 1 = 7$ ✓ ; $A$ : $2 \times (-1) + 1 = -1$ ✓.

*Pour aller plus loin (★★★).* **Parties du plan.** Une droite $y = mx + p$ partage le plan en deux **demi-plans** : celui des points tels que $y > mx + p$ (au-dessus) et celui des points tels que $y < mx + p$ (au-dessous). On peut ainsi décrire une région par un système d’inégalités (exercice J4). **Une courbe qui n’est pas une droite :** les points $M(x\,;y)$ à égale distance de $F(0\,;1)$ et de l’axe des abscisses vérifient $x^2 + (y - 1)^2 = y^2$, soit $y = \dfrac{x^2 + 1}{2}$ : c’est une parabole (exercice J3), que l’on retrouvera au chapitre 12.

![Demi-plan : la région orangée au-dessus de la droite y = −x/2 + 2, droite comprise, correspond à y ⩾ −x/2 + 2](figures/demi-plan.svg)

---

## 7. Mini-synthèse

> **À retenir.**
> - Vecteur directeur : $\overrightarrow{AB}$ pour deux points de la droite ; $\begin{pmatrix} -b \\ a \end{pmatrix}$ pour $ax + by + c = 0$ ; $\begin{pmatrix} 1 \\ m \end{pmatrix}$ pour $y = mx + p$.
> - Équation par un point $A$ et $\vec{u}$ : $\det\left(\overrightarrow{AM}, \vec{u}\right) = 0$.
> - Pente : $m = \dfrac{y_B - y_A}{x_B - x_A}$ ; droite verticale : $x = k$.
> - Parallèles $\iff$ vecteurs directeurs colinéaires $\iff$ même pente (si non verticales).
> - Intersection : système $2 \times 2$ ; une solution (sécantes), aucune (parallèles distinctes) ou une infinité (confondues).

---

## 8. Exercices types

Le plan est muni d’un repère orthonormé. Les exercices D1, D3, D4 et J4 utilisent la figure ci-dessous.

![Quatre droites d₁, d₂, d₃, d₄ dans un repère : d₁ passe par (0 ; −3) et (2 ; 1) ; d₂ par (0 ; 2) et (4 ; 0) ; d₃ est horizontale à la hauteur 3 ; d₄ est verticale d’abscisse −2](figures/droites-exercices.svg)

### A. Vecteur directeur, appartenance (★)

**A1.** $d$ passe par $A(2\,;-1)$ et $B(5\,;3)$. Donner trois vecteurs directeurs de $d$.

**A2.** $d$ passe par $A(1\,;2)$ et a pour vecteur directeur $\vec{u}\begin{pmatrix} 2 \\ -1 \end{pmatrix}$. Les points $B(5\,;0)$, $C(-3\,;4)$ et $D(2\,;2)$ sont-ils sur $d$ ?

**A3.** La droite $d$ a pour équation $3x - 2y + 6 = 0$. Les points $(0\,;3)$, $(2\,;6)$, $(1\,;1)$, $(-2\,;0)$ sont-ils sur $d$ ?

**A4.** Donner un vecteur directeur de chaque droite : a) $2x + 3y - 1 = 0$ ; b) $x - 4y = 0$ ; c) $y = 5x - 2$ ; d) $x = 3$ ; e) $y = -2$.

**A5.** (★★) Déterminer le réel $m$ pour que le point $A(m\,;2m - 1)$ appartienne à la droite $x + y - 5 = 0$.

### B. Équations cartésiennes (★ → ★★)

**B1.** Déterminer une équation cartésienne de la droite passant par $A$ et dirigée par $\vec{u}$ : a) $A(0\,;1)$, $\vec{u}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ ; b) $A(-1\,;4)$, $\vec{u}\begin{pmatrix} 1 \\ -2 \end{pmatrix}$ ; c) $A(3\,;-2)$, $\vec{u}\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

**B2.** Déterminer une équation cartésienne de la droite passant par : a) $A(1\,;1)$ et $B(3\,;5)$ ; b) $C(-2\,;3)$ et $D(4\,;0)$ ; c) $E(2\,;-1)$ et $F(2\,;5)$.

**B3.** Déterminer une équation de la droite passant par $A(2\,;3)$ et dirigée par $\vec{u}\begin{pmatrix} 4 \\ -1 \end{pmatrix}$, en cherchant directement $c$ dans $ax + by + c = 0$ avec $\begin{pmatrix} -b \\ a \end{pmatrix} = \vec{u}$.

**B4.** a) Les équations $2x - 3y + 1 = 0$ et $-4x + 6y - 2 = 0$ décrivent-elles la même droite ? b) Et $2x - 3y + 1 = 0$ et $4x - 6y + 1 = 0$ ?

**B5.** (★★) $d : 3x + y - 7 = 0$. Déterminer le point de $d$ d’abscisse $2$, le point de $d$ d’ordonnée $-2$, puis les points d’intersection de $d$ avec les axes.

### C. Équation réduite, pente (★ → ★★)

**C1.** Donner l’équation réduite de chaque droite : a) $2x + y - 3 = 0$ ; b) $3x - 4y + 8 = 0$ ; c) $-x + 2y = 0$ ; d) $5x - 10 = 0$.

**C2.** Calculer la pente de la droite $(AB)$ quand elle existe : a) $A(1\,;2)$, $B(4\,;8)$ ; b) $A(-2\,;5)$, $B(2\,;-3)$ ; c) $A(0\,;1)$, $B(3\,;1)$ ; d) $A(1\,;0)$, $B(1\,;4)$.

**C3.** Déterminer l’équation réduite de $(AB)$ : a) $A(2\,;1)$, $B(6\,;3)$ ; b) $A(-1\,;4)$, $B(2\,;-2)$.

**C4.** Déterminer l’équation réduite de la droite : a) de pente $3$ passant par $A(2\,;-1)$ ; b) de pente $-\dfrac{1}{2}$ passant par $B(4\,;0)$.

**C5.** (★★) La température en degrés Fahrenheit $F$ est une fonction affine de la température en degrés Celsius $C$. L’eau gèle à $0\,^\circ\mathrm{C}$, soit $32\,^\circ\mathrm{F}$, et bout à $100\,^\circ\mathrm{C}$, soit $212\,^\circ\mathrm{F}$. a) Déterminer l’équation de la droite donnant $F$ en fonction de $C$. b) Pour quelle température les deux nombres sont-ils égaux ?

### D. Tracer, lire (★ → ★★)

**D1.** Sur la figure des exercices, lire une équation de chacune des droites $d_1$, $d_2$, $d_3$, $d_4$.

**D2.** Pour tracer chaque droite, donner deux points à coordonnées simples : a) $y = -3x + 4$ ; b) $y = \dfrac{2}{5}x - 1$ ; c) $x = \dfrac{1}{2}$.

**D3.** Calculer les coordonnées des points d’intersection de $d_1$ et $d_3$, de $d_2$ et $d_3$, de $d_1$ et $d_2$. Que remarque-t-on pour $d_2$, $d_3$, $d_4$ ?

**D4.** (★★) Pour chacune des droites $d_1$, $d_2$, $d_3$, donner le signe de la pente $m$ et de l’ordonnée à l’origine $p$, d’abord par lecture, puis à l’aide des équations.

### E. Parallèles, sécantes, systèmes (★ → ★★)

**E1.** Les droites sont-elles parallèles ou sécantes ? a) $y = 3x + 1$ et $y = 3x - 4$ ; b) $y = 2x + 1$ et $y = -\dfrac{1}{2}x + 3$ ; c) $2x - y + 1 = 0$ et $-6x + 3y + 2 = 0$.

**E2.** Résoudre les systèmes : a) $\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}$ ; b) $\begin{cases} 3x + 2y = 7 \\ x - 2y = -3 \end{cases}$ ; c) $\begin{cases} 2x - 3y = 5 \\ 4x + y = 3 \end{cases}$.

**E3.** Déterminer le point d’intersection des droites $d : y = 2x - 1$ et $d' : x + 2y - 8 = 0$.

**E4.** Résoudre et interpréter : a) $\begin{cases} x + 2y = 3 \\ 2x + 4y = 6 \end{cases}$ ; b) $\begin{cases} 3x - y = 2 \\ -6x + 2y = 1 \end{cases}$.

**E5.** (★★) Au cinéma, deux adultes et trois enfants paient $39$ € ; un adulte et deux enfants paient $22$ €. Quel est le prix d’une place adulte, d’une place enfant ?

### F. Alignement et problèmes (★★)

**F1.** $A(1\,;-1)$, $B(3\,;3)$, $C(-2\,;-7)$, $D(4\,;6)$. Les points $A$, $B$, $C$ sont-ils alignés ? Et $A$, $B$, $D$ ?

**F2.** a) Déterminer l’équation réduite de la droite passant par $A(2\,;3)$ et parallèle à $y = -3x + 1$. b) Déterminer une équation cartésienne de la droite passant par $B(-1\,;0)$ et parallèle à $2x - 5y + 1 = 0$.

**F3.** $A(0\,;0)$, $B(6\,;0)$, $C(2\,;4)$. Déterminer les équations des médianes issues de $A$ et de $B$, puis leur point d’intersection $G$. Comparer avec $\left(\dfrac{x_A + x_B + x_C}{3}\,;\dfrac{y_A + y_B + y_C}{3}\right)$ (chapitre 7, F4).

**F4.** Taxi A : $5$ € de prise en charge et $2$ € par kilomètre. Taxi B : $8$ € et $1{,}50$ € par kilomètre. Écrire le prix $y$ en fonction de la distance $x$ pour chacun ; pour quelle distance les prix sont-ils égaux ? Quel taxi choisir pour $10\,\mathrm{km}$ ?

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Pour $A(1\,;2)$ et $B(3\,;8)$, Lina calcule la pente $m = \dfrac{3 - 1}{8 - 2} = \dfrac{1}{3}$. Corriger.

**H2.** Pour la droite $2x + 3y - 6 = 0$, Paul affirme : « la pente est $2$ et l’ordonnée à l’origine $-6$. » Corriger.

**H3.** Pour la droite $3x - y + 2 = 0$, Eva propose le vecteur directeur $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$. Corriger et contrôler.

**H4.** Pour la droite verticale passant par $(4\,;0)$, Adam écrit « $y = 4x$ ». Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier. a) Toute droite a une équation de la forme $y = mx + p$. b) Une droite a une infinité d’équations cartésiennes. c) Deux droites non verticales de même pente sont parallèles. d) Si les vecteurs directeurs de deux droites ont un déterminant non nul, les droites ont exactement un point commun.

**I2.** (★★) La droite $d : y = mx + p$ passe par $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ avec $x_A \neq x_B$. Démontrer que $m = \dfrac{y_B - y_A}{x_B - x_A}$, puis que $p = y_A - mx_A$.

**I3.** (★★) Démontrer que les droites $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$.

**I4.** (★★) Déterminer $m$ pour que les droites $y = (m + 1)x + 2$ et $y = (3 - m)x - 1$ soient parallèles.

**I5.** (★★★) Pour tout réel $m$, on note $d_m$ la droite d’équation $mx - y + 2 - m = 0$. Démontrer que toutes les droites $d_m$ passent par un même point.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) $A(-1\,;1)$, $B(3\,;3)$, $C(5\,;-1)$. a) Déterminer $D$ tel que $ABCD$ soit un parallélogramme. b) Déterminer l’équation réduite de $(AB)$, puis celle de la parallèle à $(AB)$ passant par $C$. c) Vérifier que $D$ est sur cette parallèle.

**J2.** (★★) Sur un marché, la quantité demandée est $q = -2p + 100$ et la quantité offerte $q = 3p - 20$ ($p$ en euros). Déterminer le prix d’équilibre (offre égale à la demande) et la quantité échangée.

**J3.** (★★★) Démontrer que les points $M(x\,;y)$ à égale distance de $F(0\,;1)$ et de l’axe des abscisses sont ceux qui vérifient $y = \dfrac{x^2 + 1}{2}$. Vérifier avec le point $(1\,;1)$. Est-ce une droite ?

**J4.** (★★★) Sur la figure des exercices, on considère la région $\mathscr{R}$ des points tels que $y \geqslant 2x - 3$ et $y \leqslant -\dfrac{1}{2}x + 2$. a) Les points $(-1\,;0)$, $(1\,;2)$ et $(3\,;1)$ sont-ils dans $\mathscr{R}$ ? b) Quel est le « sommet » de cette région ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, que renvoie `droite(2, 1, 6, 3)` ? Que se passe-t-il pour `droite(1, 0, 1, 4)`, et comment corriger ?

```python
def droite(xA, yA, xB, yB):
    m = (yB - yA) / (xB - xA)
    p = yA - m * xA
    return (m, p)
```

**K2.** Sans l’exécuter, que fait ce programme ? Quels couples affiche-t-il ?

```python
for x in range(0, 7):
    if (3 * x + 6) % 2 == 0:
        print(x, (3 * x + 6) // 2)
```

(On rappelle que `a % 2` est le reste de la division de `a` par $2$ et `a // 2` le quotient entier.) Quel lien avec la droite $3x - 2y + 6 = 0$ ?

**K3.** On considère les quatre points $A(0\,;0)$, $B(2\,;0)$, $C(0\,;2)$, $D(2\,;2)$. Combien de droites passent par deux d’entre eux ? Donner une équation de chacune.

**K4.** Trouver une droite passant par $(1\,;2)$ qui coupe les deux axes en des points non nuls à égale distance de l’origine, du même côté (coordonnées positives). Y en a-t-il d’autres si on accepte des points d’intersection de signes contraires ?

---

## 10. Corrigés

### Exercices types

**A1.** $\overrightarrow{AB}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ est un vecteur directeur, ainsi que tout vecteur non nul colinéaire : par exemple $\begin{pmatrix} -3 \\ -4 \end{pmatrix}$ et $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$.

**A2. (modèle)**

> On teste la colinéarité de $\overrightarrow{AM}$ et $\vec{u}$ par le déterminant.  
> $\overrightarrow{AB}\begin{pmatrix} 4 \\ -2 \end{pmatrix}$ : $4 \times (-1) - 2 \times (-2) = 0$, donc $B \in d$.  
> $\overrightarrow{AC}\begin{pmatrix} -4 \\ 2 \end{pmatrix}$ : $(-4) \times (-1) - 2 \times 2 = 0$, donc $C \in d$.  
> $\overrightarrow{AD}\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ : $1 \times (-1) - 2 \times 0 = -1 \neq 0$, donc $D \notin d$.

**A3.** On remplace : $(0\,;3)$ : $0 - 6 + 6 = 0$, oui. $(2\,;6)$ : $6 - 12 + 6 = 0$, oui. $(1\,;1)$ : $3 - 2 + 6 = 7 \neq 0$, non. $(-2\,;0)$ : $-6 + 6 = 0$, oui.

**A4.** a) $\begin{pmatrix} -3 \\ 2 \end{pmatrix}$ ; b) $\begin{pmatrix} 4 \\ 1 \end{pmatrix}$ ; c) $\begin{pmatrix} 1 \\ 5 \end{pmatrix}$ ; d) $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ (droite verticale) ; e) $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ (droite horizontale).

**A5.** $m + (2m - 1) - 5 = 0 \iff 3m = 6 \iff m = 2$ ; le point est $(2\,;3)$, et $2 + 3 - 5 = 0$ ✓.

**B1. (modèle)**

> On écrit $\det\left(\overrightarrow{AM}, \vec{u}\right) = 0$ avec $M(x\,;y)$.  
> a) $\overrightarrow{AM}\begin{pmatrix} x \\ y - 1 \end{pmatrix}$ : $x \times 3 - 2(y - 1) = 0 \iff 3x - 2y + 2 = 0$.  
> b) $(x + 1)(-2) - 1 \times (y - 4) = 0 \iff -2x - y + 2 = 0 \iff 2x + y - 2 = 0$.  
> c) $(x - 3) \times 1 - 0 \times (y + 2) = 0 \iff x - 3 = 0$ : droite verticale $x = 3$.

**B2.** a) $\overrightarrow{AB}\begin{pmatrix} 2 \\ 4 \end{pmatrix}$ : $4(x - 1) - 2(y - 1) = 0 \iff 2x - y - 1 = 0$. b) $\overrightarrow{CD}\begin{pmatrix} 6 \\ -3 \end{pmatrix}$ : $-3(x + 2) - 6(y - 3) = 0 \iff x + 2y - 4 = 0$. c) Mêmes abscisses : $x - 2 = 0$.

**B3.** $\begin{pmatrix} -b \\ a \end{pmatrix} = \begin{pmatrix} 4 \\ -1 \end{pmatrix}$ donne $a = -1$, $b = -4$ : $-x - 4y + c = 0$. $A$ est sur la droite : $-2 - 12 + c = 0$, $c = 14$. Équation : $-x - 4y + 14 = 0$, ou $x + 4y - 14 = 0$.

**B4.** a) La seconde est la première multipliée par $-2$ : même droite. b) $2 \times (-6) - 4 \times (-3) = 0$ : parallèles ; mais en multipliant la première par $2$ on obtient $4x - 6y + 2 = 0$, et $2 \neq 1$ : parallèles **distinctes**.

**B5.** $x = 2$ : $6 + y - 7 = 0$, $y = 1$, point $(2\,;1)$. $y = -2$ : $3x - 9 = 0$, $x = 3$, point $(3\,;-2)$. Axe des ordonnées ($x = 0$) : $(0\,;7)$. Axe des abscisses ($y = 0$) : $x = \dfrac{7}{3}$, point $\left(\dfrac{7}{3}\,;0\right)$.

**C1. (modèle)**

> On isole $y$ quand il apparaît ; sinon la droite est verticale.  
> a) $y = -2x + 3$. b) $4y = 3x + 8$, $y = \dfrac{3}{4}x + 2$. c) $2y = x$, $y = \dfrac{1}{2}x$. d) Pas de $y$ : $5x = 10$, $x = 2$ (droite verticale, pas d’équation de la forme $y = mx + p$).

**C2.** a) $\dfrac{8 - 2}{4 - 1} = 2$ ; b) $\dfrac{-3 - 5}{2 + 2} = -2$ ; c) $\dfrac{0}{3} = 0$ (droite horizontale) ; d) $x_A = x_B$ : droite verticale $x = 1$, pas de pente.

**C3.** a) $m = \dfrac{2}{4} = \dfrac{1}{2}$ ; $1 = \dfrac{1}{2} \times 2 + p$, $p = 0$ : $y = \dfrac{1}{2}x$. b) $m = \dfrac{-6}{3} = -2$ ; $4 = 2 + p$, $p = 2$ : $y = -2x + 2$.

**C4.** a) $-1 = 3 \times 2 + p$, $p = -7$ : $y = 3x - 7$. b) $0 = -2 + p$, $p = 2$ : $y = -\dfrac{1}{2}x + 2$.

**C5.** a) Pente $m = \dfrac{212 - 32}{100 - 0} = 1{,}8$ et $p = 32$ : $F = 1{,}8C + 32$. b) $C = 1{,}8C + 32 \iff -0{,}8C = 32 \iff C = -40$ : $-40\,^\circ\mathrm{C} = -40\,^\circ\mathrm{F}$.

**D1. (modèle)**

> $d_1$ : $p = -3$ ; de $(0\,;-3)$ à $(2\,;1)$, $\Delta x = 2$ et $\Delta y = 4$, $m = 2$ : $y = 2x - 3$.  
> $d_2$ : $p = 2$ ; de $(0\,;2)$ à $(4\,;0)$, $m = \dfrac{-2}{4} = -\dfrac{1}{2}$ : $y = -\dfrac{1}{2}x + 2$.  
> $d_3$ : horizontale, $y = 3$. $d_4$ : verticale, $x = -2$.

**D2.** a) $(0\,;4)$ et $(1\,;1)$. b) $(0\,;-1)$ et $(5\,;1)$ (on avance de $5$, on monte de $2$). c) $\left(\dfrac{1}{2}\,;0\right)$ et $\left(\dfrac{1}{2}\,;1\right)$.

**D3.** $d_1 \cap d_3$ : $2x - 3 = 3$, $x = 3$, point $(3\,;3)$. $d_2 \cap d_3$ : $-\dfrac{1}{2}x + 2 = 3$, $x = -2$, point $(-2\,;3)$. $d_1 \cap d_2$ : $2x - 3 = -\dfrac{1}{2}x + 2 \iff \dfrac{5}{2}x = 5 \iff x = 2$, point $(2\,;1)$. Le point $(-2\,;3)$ est aussi sur $d_4$ ($x = -2$) : les droites $d_2$, $d_3$, $d_4$ sont **concourantes** en $(-2\,;3)$.

**D4.** $d_1$ monte et coupe l’axe des ordonnées sous l’origine : $m = 2 > 0$, $p = -3 < 0$. $d_2$ descend et coupe au-dessus : $m = -\dfrac{1}{2} < 0$, $p = 2 > 0$. $d_3$ horizontale au-dessus de l’axe : $m = 0$, $p = 3 > 0$.

**E1. (modèle)**

> a) Même pente $3$, ordonnées à l’origine différentes : parallèles distinctes.  
> b) Pentes $2$ et $-\dfrac{1}{2}$ différentes : sécantes.  
> c) $ab' - a'b = 2 \times 3 - (-6) \times (-1) = 6 - 6 = 0$ : parallèles. Équations réduites $y = 2x + 1$ et $y = 2x - \dfrac{2}{3}$ : distinctes.

**E2.** a) En additionnant : $2x = 8$, $x = 4$, puis $y = 3$ : $(4\,;3)$. b) En additionnant : $4x = 4$, $x = 1$, puis $2y = 7 - 3 = 4$, $y = 2$ : $(1\,;2)$. c) $y = 3 - 4x$ dans la première : $2x - 9 + 12x = 5$, $x = 1$, $y = -1$ : $(1\,;-1)$. Contrôles : $2 + 3 = 5$ ✓, $4 - 1 = 3$ ✓.

**E3.** On remplace $y$ : $x + 2(2x - 1) - 8 = 0 \iff 5x = 10 \iff x = 2$, puis $y = 3$. Point $(2\,;3)$ ; contrôle dans $d'$ : $2 + 6 - 8 = 0$ ✓.

**E4.** a) La seconde équation est le double de la première : une infinité de solutions, tous les couples $(x\,;y)$ tels que $x + 2y = 3$ (droites confondues). b) En multipliant la première par $-2$ : $-6x + 2y = -4$, incompatible avec $-6x + 2y = 1$ : aucune solution (droites parallèles distinctes).

**E5.** Avec $a$ le prix adulte et $e$ le prix enfant : $2a + 3e = 39$ et $a + 2e = 22$. La seconde donne $a = 22 - 2e$ ; dans la première : $44 - 4e + 3e = 39$, $e = 5$, puis $a = 12$. Place adulte $12$ €, place enfant $5$ € ; contrôle : $24 + 15 = 39$ ✓, $12 + 10 = 22$ ✓.

**F1. (modèle)**

> Pente de $(AB)$ : $\dfrac{3 + 1}{3 - 1} = 2$. Pente de $(AC)$ : $\dfrac{-7 + 1}{-2 - 1} = \dfrac{-6}{-3} = 2$. Même pente et point $A$ commun : $A$, $B$, $C$ sont alignés.  
> Pente de $(AD)$ : $\dfrac{6 + 1}{4 - 1} = \dfrac{7}{3} \neq 2$ : $A$, $B$, $D$ ne sont pas alignés.

**F2.** a) Même pente $-3$ : $3 = -6 + p$, $p = 9$, $y = -3x + 9$. b) Même $a$ et $b$ : $2x - 5y + c = 0$ avec $-2 + c = 0$, $c = 2$ : $2x - 5y + 2 = 0$.

**F3.** Milieu de $[BC]$ : $(4\,;2)$ ; médiane issue de $A$ : $y = \dfrac{1}{2}x$. Milieu de $[AC]$ : $(1\,;2)$ ; médiane issue de $B$ : pente $\dfrac{2 - 0}{1 - 6} = -\dfrac{2}{5}$ et $0 = -\dfrac{2}{5} \times 6 + p$, $p = \dfrac{12}{5}$ : $y = -\dfrac{2}{5}x + \dfrac{12}{5}$. Intersection : $\dfrac{1}{2}x = -\dfrac{2}{5}x + \dfrac{12}{5} \iff \dfrac{9}{10}x = \dfrac{12}{5} \iff x = \dfrac{8}{3}$, $y = \dfrac{4}{3}$. Et $\left(\dfrac{0 + 6 + 2}{3}\,;\dfrac{0 + 0 + 4}{3}\right) = \left(\dfrac{8}{3}\,;\dfrac{4}{3}\right)$ : c’est bien le centre de gravité.

**F4.** A : $y = 2x + 5$ ; B : $y = 1{,}5x + 8$. Égalité : $2x + 5 = 1{,}5x + 8 \iff 0{,}5x = 3 \iff x = 6$ : à $6\,\mathrm{km}$, les deux coûtent $17$ €. Pour $10\,\mathrm{km}$ : A coûte $25$ €, B coûte $23$ € : on choisit B (au-delà de $6\,\mathrm{km}$, la droite de B est en dessous).

### Exercices atypiques

**H1.** Lina a inversé : la pente est « variation des ordonnées sur variation des abscisses ». $m = \dfrac{8 - 2}{3 - 1} = 3$.

**H2. (modèle)**

> Les coefficients d’une équation cartésienne ne sont ni la pente ni l’ordonnée à l’origine. On isole $y$ : $3y = -2x + 6$, donc $y = -\dfrac{2}{3}x + 2$.  
> La pente est $-\dfrac{2}{3}$, l’ordonnée à l’origine $2$. Contrôle : le point $(0\,;2)$ vérifie $0 + 6 - 6 = 0$ ✓.

**H3.** Le vecteur directeur est $\begin{pmatrix} -b \\ a \end{pmatrix} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$. Contrôle : $(0\,;2)$ est sur la droite ($0 - 2 + 2 = 0$) ; en lui ajoutant $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$, on obtient $(1\,;5)$, et $3 - 5 + 2 = 0$ ✓. Avec $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, on arriverait en $(3\,;1)$, et $9 - 1 + 2 = 10 \neq 0$.

**H4.** $y = 4x$ est une droite oblique passant par l’origine. La droite verticale passant par $(4\,;0)$ est l’ensemble des points d’abscisse $4$ : son équation est $x = 4$ ; elle n’a pas d’équation réduite de la forme $y = mx + p$.

**I1. (modèle)**

> a) Faux : une droite verticale a une équation $x = k$, pas de la forme $y = mx + p$.  
> b) Vrai : si $ax + by + c = 0$ en est une, $k(ax + by + c) = 0$ en est une pour tout $k \neq 0$.  
> c) Vrai : même pente, donc vecteurs directeurs $\begin{pmatrix} 1 \\ m \end{pmatrix}$ égaux.  
> d) Vrai : un déterminant non nul signifie des directions non colinéaires, donc des droites non parallèles, qui sont sécantes en un unique point.

**I2.** $y_A = mx_A + p$ et $y_B = mx_B + p$. En soustrayant : $y_B - y_A = m(x_B - x_A)$ ; comme $x_B - x_A \neq 0$, $m = \dfrac{y_B - y_A}{x_B - x_A}$. Puis $p = y_A - mx_A$ d’après la première égalité.

**I3.** Des vecteurs directeurs sont $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$ et $\vec{u'}\begin{pmatrix} -b' \\ a' \end{pmatrix}$. Les droites sont parallèles $\iff \det\left(\vec{u}, \vec{u'}\right) = 0 \iff (-b)a' - (-b')a = 0 \iff ab' - a'b = 0$.

**I4.** Parallèles $\iff$ même pente $\iff m + 1 = 3 - m \iff m = 1$ ; les droites sont alors $y = 2x + 2$ et $y = 2x - 1$, parallèles distinctes.

**I5.** L’équation s’écrit $m(x - 1) - y + 2 = 0$. Le point $(1\,;2)$ la vérifie pour **tout** $m$ : $m \times 0 - 2 + 2 = 0$. Toutes les droites $d_m$ passent par $(1\,;2)$ (pour trouver ce point, on cherche $x$ et $y$ qui annulent séparément le facteur de $m$ et le reste : $x - 1 = 0$ et $-y + 2 = 0$).

**J1. (modèle)**

> a) $\overrightarrow{AB} = \overrightarrow{DC}$ : $\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 - x_D \\ -1 - y_D \end{pmatrix}$, d’où $D(1\,;-3)$.  
> b) Pente de $(AB)$ : $\dfrac{2}{4} = \dfrac{1}{2}$ ; $1 = -\dfrac{1}{2} + p$, $p = \dfrac{3}{2}$ : $y = \dfrac{1}{2}x + \dfrac{3}{2}$. Parallèle par $C$ : $-1 = \dfrac{5}{2} + p'$, $p' = -\dfrac{7}{2}$ : $y = \dfrac{1}{2}x - \dfrac{7}{2}$.  
> c) $\dfrac{1}{2} \times 1 - \dfrac{7}{2} = -3$ ✓ : $D$ est sur la parallèle, ce qui est cohérent avec $(CD) \parallel (AB)$ dans un parallélogramme.

**J2.** Équilibre : $-2p + 100 = 3p - 20 \iff 5p = 120 \iff p = 24$ €. Quantité : $q = -48 + 100 = 52$ (contrôle : $72 - 20 = 52$ ✓). C’est le point d’intersection des deux droites $(p\,;q)$.

**J3.** La distance de $M$ à l’axe des abscisses est $\lvert y \rvert$ et $MF = \sqrt{x^2 + (y - 1)^2}$. Égalité $\iff x^2 + (y - 1)^2 = y^2$ (deux nombres positifs sont égaux si et seulement si leurs carrés le sont) $\iff x^2 - 2y + 1 = 0 \iff y = \dfrac{x^2 + 1}{2}$. Pour $(1\,;1)$ : $MF = \sqrt{1 + 0} = 1$ et distance à l’axe $1$ ✓, et $\dfrac{1 + 1}{2} = 1$ ✓. Ce n’est pas une droite : les points $(0\,;\tfrac{1}{2})$, $(1\,;1)$, $(3\,;5)$ de cet ensemble ne sont pas alignés (pentes $\dfrac{1}{2}$ et $2$).

**J4.** a) $(-1\,;0)$ : $0 \geqslant -5$ et $0 \leqslant \dfrac{5}{2}$, il est dans $\mathscr{R}$. $(1\,;2)$ : $2 \geqslant -1$ mais $2 > \dfrac{3}{2}$, il n’y est pas. $(3\,;1)$ : $1 < 3$, il n’y est pas. b) La région est située au-dessus de $d_1$ et au-dessous de $d_2$ ; ses bords se rencontrent au point d’intersection $(2\,;1)$ calculé en D3.

**K1. (modèle)**

> `droite(2, 1, 6, 3)` : $m = \dfrac{3 - 1}{6 - 2} = 0{,}5$, $p = 1 - 0{,}5 \times 2 = 0$ ; la fonction renvoie `(0.5, 0.0)`, c’est-à-dire $y = 0{,}5x$ (exercice C3).  
> `droite(1, 0, 1, 4)` : $x_B - x_A = 0$, la division par zéro provoque une erreur (`ZeroDivisionError`). La droite est verticale, elle n’a pas d’équation réduite. Correction : au début, `if xA == xB: return None` (ou renvoyer un message « droite verticale x = » suivi de `xA`).

**K2.** Pour chaque entier $x$ de $0$ à $6$, le programme teste si $3x + 6$ est pair ; si oui, il affiche $x$ et $y = \dfrac{3x + 6}{2}$. Il affiche `0 3`, `2 6`, `4 9`, `6 12`. Ce sont les points à coordonnées entières de la droite $3x - 2y + 6 = 0$ (qui équivaut à $y = \dfrac{3x + 6}{2}$) d’abscisse comprise entre $0$ et $6$.

**K3.** Aucun trio n’est aligné (ce sont les sommets d’un carré) : chaque paire donne une droite différente, soit $6$ droites. $(AB)$ : $y = 0$ ; $(CD)$ : $y = 2$ ; $(AC)$ : $x = 0$ ; $(BD)$ : $x = 2$ ; $(AD)$ : $y = x$ ; $(BC)$ : $y = -x + 2$.

**K4.** Une droite coupant les axes en $(k\,;0)$ et $(0\,;k)$ avec $k > 0$ a pour pente $-1$ : $y = -x + k$. Elle passe par $(1\,;2)$ si $k = 3$ : la droite $x + y = 3$, qui coupe les axes en $(3\,;0)$ et $(0\,;3)$. Avec des signes contraires, $(k\,;0)$ et $(0\,;-k)$ : pente $1$, $y = x - k$ ; par $(1\,;2)$, $k = -1$ : la droite $y = x + 1$, qui coupe les axes en $(-1\,;0)$ et $(0\,;1)$. Ce sont les deux seules (la droite $y = 2x$ passe par l’origine : points d’intersection nuls, exclus).

---

## 11. Liens avec les autres chapitres

- **Chapitre 7** (coordonnées) : déterminant, colinéarité, milieu, distance.
- **Chapitre 5** (équations) : résoudre une équation du premier degré pour trouver un point ; systèmes.
- **Chapitre 11** (fonctions affines) : la courbe de $x \mapsto mx + p$ est la droite $y = mx + p$ ; la pente est le taux d’accroissement.
- **Chapitre 14** (statistiques, passerelle) : droite passant par le point moyen d’un nuage.
- **Chapitre 12** (fonctions de référence) : la parabole de J3.

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Vecteur directeur | $\overrightarrow{AB}$ ; $(-b\,;a)$ ; $(1\,;m)$ | $2x - 5y + 4 = 0$ : $(5\,;2)$ | série A |
| Équation cartésienne | $\det\left(\overrightarrow{AM}, \vec{u}\right) = 0$ | $A(1\,;2)$, $\vec{u}(3\,;1)$ : $x - 3y + 5 = 0$ | série B |
| Équation réduite | isoler $y$ ; $m = \dfrac{y_B - y_A}{x_B - x_A}$ | $(-1\,;3)$, $(3\,;-5)$ : $y = -2x + 1$ | série C |
| Lire, tracer | $p$ sur l’axe, $m = \dfrac{\Delta y}{\Delta x}$ | $y = \dfrac{2}{3}x + 1$ | série D |
| Intersection | système : substitution ou combinaison | $2x + 3y = 12$, $x - y = 1$ : $(3\,;2)$ | série E |
| Alignement | même pente, ou déterminant nul | $(-1\,;-1)$, $(1\,;3)$, $(3\,;7)$ | série F |

**Pièges à éviter :** pente $\dfrac{\Delta x}{\Delta y}$ ; lire la pente sur $ax + by + c = 0$ sans isoler $y$ ; vecteur directeur $(a\,;b)$ ; oublier les droites verticales ; ne donner que $x$ pour la solution d’un système.

---

*Version v0.1 — chapitre 8 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 9 exemples guidés, démonstrations (forme générale d’une équation de droite avec le déterminant, équation réduite et pente, alignement), 1 complément ★★★ (demi-plans, parabole comme lieu de points), 7 figures SVG (générateur `outils/figures/gen-08-droites.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-08.py`.*
