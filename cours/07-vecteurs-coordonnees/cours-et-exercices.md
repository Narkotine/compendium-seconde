# Vecteurs et coordonnées

> Compendium seconde — chapitre 7, partie « Géométrie » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** dans un repère orthonormé, chaque point et chaque vecteur est décrit par deux nombres ; les constructions du chapitre 6 deviennent des **calculs** : coordonnées de $\overrightarrow{AB}$, distance, milieu, et un nombre, le **déterminant**, qui dit si deux vecteurs sont colinéaires.

À la fin de ce chapitre, je sais :

1. Lire et utiliser les coordonnées d’un point et d’un vecteur dans un repère orthonormé.
2. Calculer les coordonnées de $\overrightarrow{AB}$, d’une somme $\vec{u} + \vec{v}$ et d’un produit $k\vec{u}$.
3. Calculer la norme d’un vecteur et la distance entre deux points.
4. Calculer les coordonnées du milieu d’un segment.
5. Calculer un déterminant et l’utiliser pour tester la colinéarité, l’alignement, le parallélisme.
6. Résoudre un problème de configuration (nature d’un quadrilatère, d’un triangle) par le calcul.

> **Prérequis.** Chapitre 6 : vecteurs, Chasles, colinéarité, décomposition $x\vec{\imath} + y\vec{\jmath}$. Collège : repérage, théorème de Pythagore et sa réciproque. Chapitre 3 : simplifier une racine carrée.

---

## 1. Repère, coordonnées d’un point et d’un vecteur

> **Définitions.**
> - Un **repère** du plan est la donnée d’un point $O$ (l’origine) et de deux vecteurs non colinéaires $\vec{\imath}$, $\vec{\jmath}$ ; on le note $(O\,;\vec{\imath},\vec{\jmath})$.
> - Le repère est **orthonormé** si $\vec{\imath}$ et $\vec{\jmath}$ ont des directions perpendiculaires et sont de norme $1$. Dans tout ce chapitre, les repères sont orthonormés.
> - Les **coordonnées d’un vecteur** $\vec{u}$ sont les réels $x$ et $y$ tels que $\vec{u} = x\vec{\imath} + y\vec{\jmath}$ ; on note $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ ou $\vec{u}\,(x\,;y)$.
> - Les **coordonnées d’un point** $M$ sont celles du vecteur $\overrightarrow{OM}$ : $M(x\,;y)$ signifie $\overrightarrow{OM} = x\vec{\imath} + y\vec{\jmath}$. Le nombre $x$ est l’**abscisse**, $y$ l’**ordonnée**.

D’après l’unicité de la décomposition (chapitre 6, § 4), ces coordonnées existent et sont uniques. Conséquence immédiate : **deux vecteurs sont égaux si et seulement si ils ont les mêmes coordonnées**.

![Repère orthonormé avec les vecteurs i et j issus de O ; le point M(4 ; 3) avec ses projections en pointillés sur les axes ; un vecteur u rouge de coordonnées (5 ; 2), tracé à partir du point (1 ; −1)](figures/repere-point-vecteur.svg)

Un point a **une** position ; un vecteur n’en a pas : $\vec{u}\begin{pmatrix} 5 \\ 2 \end{pmatrix}$ peut être tracé à partir de n’importe quel point, ses coordonnées décrivent le déplacement « $5$ vers la droite, $2$ vers le haut ».

---

## 2. Calculer des coordonnées de vecteurs

### 2.1 Coordonnées de $\overrightarrow{AB}$

> **Propriété.** Si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$, alors
> $$\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}.$$
>
> *Démonstration.* Par Chasles, $\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = \overrightarrow{OB} - \overrightarrow{OA} = (x_B\vec{\imath} + y_B\vec{\jmath}) - (x_A\vec{\imath} + y_A\vec{\jmath}) = (x_B - x_A)\vec{\imath} + (y_B - y_A)\vec{\jmath}$. Par unicité de la décomposition, ce sont les coordonnées de $\overrightarrow{AB}$.

![Le vecteur AB de A(1 ; 1) à B(6 ; 4) ; en bleu le déplacement horizontal 6 − 1 = 5, en vert le déplacement vertical 4 − 1 = 3](figures/coordonnees-AB.svg)

> **Erreur fréquente.** Calculer « origine moins extrémité » : $x_A - x_B$. On retient « **extrémité moins origine** » : pour aller de $A$ à $B$, on part de $A$, on arrive en $B$. Le contrôle sur une figure est immédiat : si $B$ est à droite de $A$, l’abscisse de $\overrightarrow{AB}$ doit être positive.

### 2.2 Somme et produit par un réel

> **Propriété.** Si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ et $k$ est un réel, alors $\vec{u} + \vec{v}\begin{pmatrix} x + x' \\ y + y' \end{pmatrix}$ et $k\vec{u}\begin{pmatrix} kx \\ ky \end{pmatrix}$.
>
> *Démonstration.* $\vec{u} + \vec{v} = x\vec{\imath} + y\vec{\jmath} + x'\vec{\imath} + y'\vec{\jmath} = (x + x')\vec{\imath} + (y + y')\vec{\jmath}$ et $k\vec{u} = kx\,\vec{\imath} + ky\,\vec{\jmath}$, d’après les règles de calcul du chapitre 6.

**Exemple guidé 1.** On donne $A(1\,;1)$, $B(6\,;4)$ et $C(-2\,;3)$. a) Calculer les coordonnées de $\overrightarrow{AB}$. b) Déterminer le point $D$ tel que $\overrightarrow{CD} = \overrightarrow{AB}$.

**Réflexion.** Une égalité de vecteurs se traduit par **deux** égalités de nombres, une par coordonnée.

> a) $\overrightarrow{AB}\begin{pmatrix} 6 - 1 \\ 4 - 1 \end{pmatrix}$, soit $\overrightarrow{AB}\begin{pmatrix} 5 \\ 3 \end{pmatrix}$.  
> b) On note $D(x\,;y)$. $\overrightarrow{CD}\begin{pmatrix} x + 2 \\ y - 3 \end{pmatrix}$. $\overrightarrow{CD} = \overrightarrow{AB} \iff x + 2 = 5$ et $y - 3 = 3 \iff x = 3$ et $y = 6$. Donc $D(3\,;6)$.

**Contrôle.** On recalcule $\overrightarrow{CD}\begin{pmatrix} 3 - (-2) \\ 6 - 3 \end{pmatrix} = \begin{pmatrix} 5 \\ 3 \end{pmatrix}$ ✓. Par ailleurs $ABDC$ est un parallélogramme (chapitre 6).

**Exemple guidé 2.** $A(-1\,;0)$, $B(3\,;1)$, $C(4\,;4)$. Déterminer le point $D$ tel que $ABCD$ soit un parallélogramme.

> $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$. On a $\overrightarrow{AB}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$ et, avec $D(x\,;y)$, $\overrightarrow{DC}\begin{pmatrix} 4 - x \\ 4 - y \end{pmatrix}$. D’où $4 - x = 4$ et $4 - y = 1$ : $x = 0$, $y = 3$. Donc $D(0\,;3)$.

**Contrôle.** Les diagonales $[AC]$ et $[BD]$ doivent avoir le même milieu (§ 4) : $\left(\dfrac{-1 + 4}{2}\,;\dfrac{0 + 4}{2}\right) = \left(\dfrac{3}{2}\,;2\right)$ et $\left(\dfrac{3 + 0}{2}\,;\dfrac{1 + 3}{2}\right) = \left(\dfrac{3}{2}\,;2\right)$ ✓. C’est le quadrilatère de la figure des exercices.

**Exemple guidé 3.** $\vec{u}\begin{pmatrix} 2 \\ -1 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -3 \\ 4 \end{pmatrix}$. Calculer les coordonnées de $\vec{u} + \vec{v}$ et de $3\vec{u} - 2\vec{v}$.

> $\vec{u} + \vec{v}\begin{pmatrix} 2 - 3 \\ -1 + 4 \end{pmatrix} = \begin{pmatrix} -1 \\ 3 \end{pmatrix}$.  
> $3\vec{u}\begin{pmatrix} 6 \\ -3 \end{pmatrix}$ et $-2\vec{v}\begin{pmatrix} 6 \\ -8 \end{pmatrix}$, donc $3\vec{u} - 2\vec{v}\begin{pmatrix} 12 \\ -11 \end{pmatrix}$.

**Contrôle.** On calcule chaque coordonnée séparément, sans mélanger les abscisses et les ordonnées : $3 \times 2 - 2 \times (-3) = 12$ et $3 \times (-1) - 2 \times 4 = -11$ ✓.

---

## 3. Norme d’un vecteur, distance entre deux points

> **Propriété.** Dans un repère **orthonormé** :
> - si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, alors $\lVert \vec{u} \rVert = \sqrt{x^2 + y^2}$ ;
> - si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$, alors $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
>
> *Démonstration.* On représente $\vec{u}$ par $\overrightarrow{OM}$ avec $M(x\,;y)$, et on note $H(x\,;0)$. Le triangle $OHM$ est rectangle en $H$ (le repère est orthonormé : les axes sont perpendiculaires), avec $OH = \lvert x \rvert$ et $HM = \lvert y \rvert$ (les vecteurs $\vec{\imath}$ et $\vec{\jmath}$ ont pour norme $1$). Pythagore donne $OM^2 = x^2 + y^2$. La distance $AB$ est la norme de $\overrightarrow{AB}$, dont on connaît les coordonnées.

![Points A(1 ; 1) et B(5 ; 4) ; le triangle rectangle de côtés 4 et 3 construit sur le segment AB ; AB = racine de 16 + 9 = 5](figures/distance-pythagore.svg)

> **Erreur fréquente.** Écrire $\sqrt{x^2 + y^2} = x + y$, ou oublier que $(-3)^2 = 9$. Une racine carrée de somme ne se « coupe » pas : $\sqrt{4^2 + 3^2} = \sqrt{25} = 5$, alors que $4 + 3 = 7$.

**Exemple guidé 4.** $A(1\,;2)$, $B(5\,;4)$ et $C(3\,;8)$. Quelle est la nature du triangle $ABC$ ?

**Réflexion.** On calcule les **carrés** des trois longueurs (pas de racine inutile), puis on compare : égalités pour « isocèle », réciproque de Pythagore pour « rectangle ».

> $AB^2 = (5 - 1)^2 + (4 - 2)^2 = 16 + 4 = 20$ ; $BC^2 = (3 - 5)^2 + (8 - 4)^2 = 4 + 16 = 20$ ; $AC^2 = (3 - 1)^2 + (8 - 2)^2 = 4 + 36 = 40$.  
> $AB = BC$ : le triangle est isocèle en $B$. De plus $AB^2 + BC^2 = 40 = AC^2$ : d’après la réciproque du théorème de Pythagore, il est rectangle en $B$.  
> $ABC$ est un triangle **rectangle isocèle en $B$**.

**Contrôle.** Le plus grand côté est $[AC]$, et c’est bien en face de $B$ qu’est l’angle droit. Dans un triangle rectangle isocèle, l’hypoténuse vaut $\sqrt{2}$ fois un côté : $\sqrt{40} = \sqrt{2} \times \sqrt{20}$ ✓.

> **Méthode — Nature d’un triangle.**
> 1. Calculer $AB^2$, $AC^2$, $BC^2$.
> 2. Deux carrés égaux : isocèle ; trois : équilatéral.
> 3. Le plus grand carré égal à la somme des deux autres : rectangle (réciproque de Pythagore) ; sinon, non rectangle (contraposée).

---

## 4. Milieu d’un segment

> **Propriété.** Le milieu $I$ de $[AB]$ a pour coordonnées
> $$I\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right).$$
>
> *Démonstration.* $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$ (chapitre 6). En coordonnées : $x_I - x_A = \dfrac{1}{2}(x_B - x_A)$, donc $x_I = x_A + \dfrac{x_B - x_A}{2} = \dfrac{x_A + x_B}{2}$ ; de même pour $y_I$.

![Segment d’extrémités A(−2 ; 1) et B(4 ; 3) ; son milieu I(1 ; 2), dont les coordonnées sont les moyennes de celles de A et B](figures/milieu-coordonnees.svg)

**Exemple guidé 5.** $A(-2\,;1)$ et $B(4\,;3)$. a) Coordonnées du milieu $I$ de $[AB]$. b) Coordonnées du symétrique $A'$ de $A$ par rapport à $B$.

> a) $I\left(\dfrac{-2 + 4}{2}\,;\dfrac{1 + 3}{2}\right)$, soit $I(1\,;2)$.  
> b) $B$ est le milieu de $[AA']$ : $\dfrac{-2 + x}{2} = 4$ et $\dfrac{1 + y}{2} = 3$, d’où $x = 10$ et $y = 5$. Donc $A'(10\,;5)$.

**Contrôle.** b) $\overrightarrow{AB}\begin{pmatrix} 6 \\ 2 \end{pmatrix}$ et $\overrightarrow{BA'}\begin{pmatrix} 6 \\ 2 \end{pmatrix}$ : $\overrightarrow{AB} = \overrightarrow{BA'}$, $B$ est bien le milieu.

> **Erreur fréquente.** Calculer $\dfrac{x_B - x_A}{2}$ : c’est la moitié de l’abscisse de $\overrightarrow{AB}$, pas l’abscisse du milieu. Le milieu est une **moyenne** : on additionne.

---

## 5. Déterminant ; critère de colinéarité

> **Définition.** Le **déterminant** des vecteurs $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ est le nombre
> $$\det(\vec{u}, \vec{v}) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - x'y.$$

On retient le calcul « en croix » : produit de la diagonale descendante moins produit de la diagonale montante, les coordonnées de chaque vecteur étant écrites en colonne.

> **Propriété (critère de colinéarité).** $\vec{u}$ et $\vec{v}$ sont colinéaires si et seulement si $\det(\vec{u}, \vec{v}) = 0$, c’est-à-dire si et seulement si leurs coordonnées sont proportionnelles.
>
> *Démonstration.* Supposons $\vec{u}$ et $\vec{v}$ colinéaires. Si $\vec{u} = \vec{0}$, alors $x = y = 0$ et le déterminant est nul. Sinon il existe $k$ tel que $\vec{v} = k\vec{u}$, soit $x' = kx$ et $y' = ky$ ; alors $xy' - x'y = x \times ky - kx \times y = 0$.  
> Réciproquement, supposons $xy' - x'y = 0$. Si $\vec{u} = \vec{0}$, il est colinéaire à $\vec{v}$. Sinon, $x \neq 0$ ou $y \neq 0$.
> - Si $x \neq 0$, on pose $k = \dfrac{x'}{x}$ : alors $x' = kx$, et $xy' = x'y$ donne $y' = \dfrac{x'y}{x} = ky$. Donc $\vec{v} = k\vec{u}$.
> - Si $x = 0$, alors $y \neq 0$ et l’égalité devient $-x'y = 0$, donc $x' = 0$ ; avec $k = \dfrac{y'}{y}$, on a $\vec{v} = k\vec{u}$.
>
> Dans tous les cas, $\vec{u}$ et $\vec{v}$ sont colinéaires.

Le déterminant mesure aussi l’« écart à la colinéarité » : sa valeur absolue est l’**aire du parallélogramme** construit sur $\vec{u}$ et $\vec{v}$, qui s’aplatit (aire nulle) quand les vecteurs deviennent colinéaires (exercice J4).

![Vecteurs u (4 ; 1) et v (1 ; 3) issus de O et le parallélogramme bleu qu’ils engendrent ; son aire, 11, est égale au déterminant 4 × 3 − 1 × 1](figures/determinant-aire.svg)

**Exemple guidé 6.** Les vecteurs suivants sont-ils colinéaires ? a) $\vec{u}\begin{pmatrix} 2 \\ -3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -6 \\ 9 \end{pmatrix}$ ; b) $\vec{u}\begin{pmatrix} 2 \\ -3 \end{pmatrix}$ et $\vec{w}\begin{pmatrix} 4 \\ 6 \end{pmatrix}$.

> a) $\det(\vec{u}, \vec{v}) = 2 \times 9 - (-6) \times (-3) = 18 - 18 = 0$ : colinéaires (en effet $\vec{v} = -3\vec{u}$).  
> b) $\det(\vec{u}, \vec{w}) = 2 \times 6 - 4 \times (-3) = 12 + 12 = 24 \neq 0$ : non colinéaires.

**Contrôle.** b) Les abscisses sont multipliées par $2$, les ordonnées par $-2$ : les coordonnées ne sont pas proportionnelles, cohérent avec un déterminant non nul.

> **Erreur fréquente.** Calculer $xx' - yy'$ (produit des abscisses moins produit des ordonnées). Pour $\vec{u}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 4 \\ 6 \end{pmatrix}$, cela donnerait $-10$, alors que $\vec{v} = 2\vec{u}$ : le bon calcul est $2 \times 6 - 4 \times 3 = 0$.

---

## 6. Alignement, parallélisme ; problèmes de configuration

> **Propriété.**
> - $A$, $B$, $C$ sont **alignés** si et seulement si $\det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = 0$.
> - $(AB) \parallel (CD)$ si et seulement si $\det\left(\overrightarrow{AB}, \overrightarrow{CD}\right) = 0$.
>
> *Démonstration.* Au chapitre 6, on a vu : $A$, $B$, $C$ alignés $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires, et $(AB) \parallel (CD)$ $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires. Le critère du § 5 traduit la colinéarité par un déterminant nul.

**Exemple guidé 7.** Les points $A(-1\,;2)$, $B(2\,;3)$ et $C(8\,;5)$ sont-ils alignés ?

> $\overrightarrow{AB}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 9 \\ 3 \end{pmatrix}$. $\det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = 3 \times 3 - 9 \times 1 = 0$. Les points sont alignés.

**Contrôle.** $\overrightarrow{AC} = 3\overrightarrow{AB}$ : $C$ est sur la demi-droite $[AB)$, trois fois plus loin de $A$ que $B$.

**Exemple guidé 8.** $A(1\,;2)$, $B(3\,;5)$ et $C(5\,;y)$. Déterminer $y$ pour que $A$, $B$, $C$ soient alignés.

**Réflexion.** L’inconnue apparaît dans le déterminant : la condition « alignés » devient une **équation du premier degré** (chapitre 5).

> $\overrightarrow{AB}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 4 \\ y - 2 \end{pmatrix}$. $\det = 2(y - 2) - 4 \times 3 = 2y - 16$. Alignés $\iff 2y - 16 = 0 \iff y = 8$.

**Contrôle.** Pour $y = 8$ : $\overrightarrow{AC}\begin{pmatrix} 4 \\ 6 \end{pmatrix} = 2\overrightarrow{AB}$ ✓.

**Exemple guidé 9.** On reprend $A(-1\,;0)$, $B(3\,;1)$, $C(4\,;4)$, $D(0\,;3)$ (figure ci-dessous). Démontrer que $ABCD$ est un parallélogramme. Est-ce un rectangle ? un losange ?

![Quadrilatère ABCD dans un repère, avec A(−1 ; 0), B(3 ; 1), C(4 ; 4), D(0 ; 3) et ses diagonales en pointillés](figures/quadrilatere-exercices.svg)

> $\overrightarrow{AB}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$ et $\overrightarrow{DC}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$ : $\overrightarrow{AB} = \overrightarrow{DC}$, donc $ABCD$ est un parallélogramme ($A$, $B$, $D$ non alignés : $\det\left(\overrightarrow{AB}, \overrightarrow{AD}\right) = 4 \times 3 - 1 \times 1 = 11 \neq 0$).  
> Rectangle ? Un parallélogramme est un rectangle si et seulement si ses diagonales ont la même longueur. $AC^2 = 5^2 + 4^2 = 41$ et $BD^2 = (-3)^2 + 2^2 = 13$ : non.  
> Losange ? Il faudrait deux côtés consécutifs égaux. $AB^2 = 17$ et $AD^2 = 1^2 + 3^2 = 10$ : non.  
> $ABCD$ est un parallélogramme quelconque.

**Contrôle.** L’aire du parallélogramme vaut $\lvert \det\left(\overrightarrow{AB}, \overrightarrow{AD}\right) \rvert = 11$ : un nombre non nul, cohérent avec une figure non aplatie.

> **Méthode — Nature d’un quadrilatère $ABCD$.**
> 1. Parallélogramme : $\overrightarrow{AB} = \overrightarrow{DC}$ (ou diagonales de même milieu).
> 2. Puis rectangle : diagonales de même longueur ; losange : deux côtés consécutifs égaux ; carré : les deux.
> 3. On compare des **carrés** de longueurs.

*Pour aller plus loin (★★★).* **Centre du cercle circonscrit.** Le centre $\Omega(x\,;y)$ du cercle circonscrit au triangle $A(0\,;0)$, $B(4\,;0)$, $C(1\,;3)$ vérifie $\Omega A^2 = \Omega B^2$ et $\Omega A^2 = \Omega C^2$. La première donne $x^2 + y^2 = (x - 4)^2 + y^2$, soit $x = 2$ ; la seconde $x^2 + y^2 = (x - 1)^2 + (y - 3)^2$, soit $2x + 6y = 10$, d’où $y = 1$. On obtient $\Omega(2\,;1)$, à égale distance $\sqrt{5}$ des trois sommets : les trois **médiatrices** sont concourantes en $\Omega$. **Aire d’un triangle :** si $CA = b$, $CB = a$ et l’angle en $C$ vaut $\widehat{C}$, la hauteur issue de $A$ mesure $b\sin\widehat{C}$ (trigonométrie de troisième) et l’aire vaut $\dfrac{1}{2}ab\sin\widehat{C}$ ; par exemple $a = 6$, $b = 4$, $\widehat{C} = 30^\circ$ donnent une aire de $\dfrac{1}{2} \times 6 \times 4 \times \dfrac{1}{2} = 6$.

---

## 7. Mini-synthèse

> **À retenir.** Dans un repère orthonormé :
> - $\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$ ; vecteurs égaux $\iff$ mêmes coordonnées.
> - $\vec{u} + \vec{v}$ et $k\vec{u}$ : on calcule coordonnée par coordonnée.
> - $\lVert \vec{u} \rVert = \sqrt{x^2 + y^2}$ ; $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
> - Milieu : $\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$.
> - $\det(\vec{u}, \vec{v}) = xy' - x'y$ ; colinéaires $\iff \det = 0$ ; alignement et parallélisme en découlent.

---

## 8. Exercices types

Dans tous les exercices, le plan est muni d’un repère orthonormé $(O\,;\vec{\imath},\vec{\jmath})$. Les exercices A1 et A3 utilisent la figure de l’exemple guidé 9.

### A. Coordonnées de points et de vecteurs (★)

**A1.** Lire les coordonnées des points $A$, $B$, $C$, $D$ de la figure de l’exemple guidé 9. Lequel est sur l’axe des ordonnées ? Lequel sur l’axe des abscisses ?

**A2.** Donner les coordonnées de : a) $\vec{u} = 3\vec{\imath} - 2\vec{\jmath}$ ; b) $\vec{v} = -\vec{\jmath}$ ; c) $\vec{w} = 2(\vec{\imath} + \vec{\jmath})$ ; d) $\overrightarrow{OM}$ pour $M(-4\,;5)$.

**A3.** Sur la même figure, lire puis calculer les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{DC}$, $\overrightarrow{AD}$ et $\overrightarrow{BC}$. Que constate-t-on ?

**A4.** Parmi $\vec{u}\begin{pmatrix} 3 \\ -2 \end{pmatrix}$, $\vec{v}\begin{pmatrix} -3 \\ 2 \end{pmatrix}$, $\vec{w}\begin{pmatrix} \frac{6}{2} \\ -\frac{4}{2} \end{pmatrix}$ et $\vec{t}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, lesquels sont égaux ? opposés ?

**A5.** (★★) Déterminer $x$ et $y$ pour que $\vec{u}\begin{pmatrix} 2x - 1 \\ 3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 5 \\ y + 1 \end{pmatrix}$ soient égaux.

### B. Calculs de coordonnées (★ → ★★)

**B1.** Calculer les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{CD}$ et $\overrightarrow{EF}$ pour $A(2\,;5)$, $B(-1\,;3)$, $C(-4\,;0)$, $D(1\,;-6)$, $E\left(\dfrac{1}{2}\,;\dfrac{3}{4}\right)$, $F\left(2\,;-\dfrac{1}{4}\right)$.

**B2.** $\vec{u}\begin{pmatrix} 3 \\ -1 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -2 \\ 4 \end{pmatrix}$. Calculer les coordonnées de $\vec{u} + \vec{v}$, $\vec{u} - \vec{v}$, $2\vec{u}$, $-3\vec{v}$ et $2\vec{u} - 3\vec{v}$.

**B3.** $A(1\,;-2)$ et $\vec{u}\begin{pmatrix} 4 \\ 3 \end{pmatrix}$. Déterminer le point $B$ tel que $\overrightarrow{AB} = \vec{u}$, puis le point $C$ tel que $\overrightarrow{CA} = \vec{u}$.

**B4.** $A(-2\,;1)$, $B(3\,;2)$, $C(5\,;-1)$. Déterminer le point $D$ tel que $ABCD$ soit un parallélogramme, puis les coordonnées de son centre.

**B5.** (★★) $A(1\,;2)$ et $B(4\,;-1)$. Déterminer le point $M$ tel que $\overrightarrow{AM} = 3\overrightarrow{AB}$ et le point $N$ tel que $\overrightarrow{NA} + \overrightarrow{NB} = \vec{0}$.

### C. Normes et distances (★ → ★★)

**C1.** Calculer la norme de $\vec{u}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$, $\vec{v}\begin{pmatrix} -5 \\ 12 \end{pmatrix}$, $\vec{w}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$, $\vec{t}\begin{pmatrix} 2 \\ 6 \end{pmatrix}$ (valeurs exactes simplifiées).

**C2.** Calculer les distances $AB$, $CD$, $EF$ pour $A(-1\,;2)$, $B(3\,;-1)$, $C(2\,;2)$, $D(-4\,;-6)$, $E(1\,;1)$, $F(4\,;3)$.

**C3.** $A(1\,;1)$, $B(7\,;1)$, $C(4\,;5)$. Quelle est la nature du triangle $ABC$ ? Est-il rectangle ?

**C4.** Le cercle $\mathscr{C}$ a pour centre $\Omega(2\,;-1)$ et pour rayon $5$. Les points $A(5\,;3)$, $B(-2\,;2)$ et $C(6\,;1)$ sont-ils sur $\mathscr{C}$ ? à l’intérieur ?

**C5.** (★★) $A(1\,;2)$ et $B(x\,;5)$. Déterminer les valeurs de $x$ pour lesquelles $AB = 5$.

### D. Milieux (★ → ★★)

**D1.** Calculer les coordonnées du milieu de $[AB]$, $[CD]$, $[EF]$ pour $A(2\,;6)$, $B(4\,;-2)$, $C(-3\,;1)$, $D(5\,;-4)$, $E\left(\dfrac{1}{2}\,;1\right)$, $F\left(\dfrac{3}{2}\,;-3\right)$.

**D2.** $A(3\,;-1)$ et $I(1\,;2)$. Déterminer le point $B$ tel que $I$ soit le milieu de $[AB]$.

**D3.** $A(-2\,;1)$, $B(1\,;3)$, $C(4\,;2)$, $D(1\,;0)$. Démontrer que $ABCD$ est un parallélogramme en utilisant ses diagonales.

**D4.** (★★) $A(-1\,;3)$, $B(5\,;1)$, $C(3\,;-3)$ ; $I$ et $J$ sont les milieux de $[AB]$ et $[AC]$. Calculer les coordonnées de $\overrightarrow{IJ}$ et de $\overrightarrow{BC}$ ; quel résultat du chapitre 6 retrouve-t-on ?

### E. Déterminant et colinéarité (★ → ★★)

**E1.** Les vecteurs sont-ils colinéaires ? a) $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ et $\begin{pmatrix} 6 \\ 9 \end{pmatrix}$ ; b) $\begin{pmatrix} -1 \\ 4 \end{pmatrix}$ et $\begin{pmatrix} 3 \\ -12 \end{pmatrix}$ ; c) $\begin{pmatrix} 5 \\ 2 \end{pmatrix}$ et $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$ ; d) $\begin{pmatrix} \frac{3}{2} \\ -1 \end{pmatrix}$ et $\begin{pmatrix} -3 \\ 2 \end{pmatrix}$.

**E2.** Calculer $\det(\vec{u}, \vec{v})$ pour : a) $\vec{u}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$, $\vec{v}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ ; b) $\vec{u}\begin{pmatrix} -2 \\ 5 \end{pmatrix}$, $\vec{v}\begin{pmatrix} 3 \\ -1 \end{pmatrix}$ ; c) $\vec{u}\begin{pmatrix} \frac{1}{2} \\ \frac{1}{3} \end{pmatrix}$, $\vec{v}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$.

**E3.** Déterminer le réel $m$ pour que les vecteurs soient colinéaires : a) $\vec{u}\begin{pmatrix} m \\ 2 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 3 \\ 6 \end{pmatrix}$ ; b) $\vec{u}\begin{pmatrix} m \\ 4 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 1 \\ m \end{pmatrix}$.

**E4.** (★★) $A(1\,;1)$, $B(3\,;2)$, $C(-1\,;5)$, $D(7\,;9)$. Les droites $(AB)$ et $(CD)$ sont-elles parallèles ? Les points $A$, $B$, $C$ sont-ils alignés ?

**E5.** (★★) $A(-2\,;-1)$, $B(1\,;1)$, $C(7\,;5)$, $D(4\,;4)$. Les points $A$, $B$, $C$ sont-ils alignés ? Et $A$, $B$, $D$ ?

### F. Problèmes de configuration (★★)

**F1.** $A(1\,;-1)$, $B(4\,;0)$, $C(3\,;3)$, $D(0\,;2)$. Démontrer que $ABCD$ est un carré.

**F2.** $A(2\,;3)$, $B(5\,;-1)$, $C(1\,;-4)$. Déterminer le point $D$ tel que $ABCD$ soit un parallélogramme et le centre $K$ de ce parallélogramme.

**F3.** $A(0\,;1)$ et $B(4\,;3)$. Déterminer le point $M$ de l’axe des abscisses tel que $A$, $B$, $M$ soient alignés.

**F4.** $A(-3\,;1)$, $B(1\,;-1)$, $C(2\,;4)$. Le centre de gravité $G$ du triangle vérifie $\overrightarrow{AG} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC}\right)$ (chapitre 6, exercice J4). Calculer ses coordonnées et comparer avec $\left(\dfrac{x_A + x_B + x_C}{3}\,;\dfrac{y_A + y_B + y_C}{3}\right)$.

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Pour $A(1\,;4)$ et $B(3\,;1)$, Noé écrit : « $\overrightarrow{AB}\begin{pmatrix} 1 - 3 \\ 4 - 1 \end{pmatrix} = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$. » Corriger.

**H2.** Pour $\overrightarrow{AB}\begin{pmatrix} 2 \\ -3 \end{pmatrix}$, Sarah écrit : « $AB = \sqrt{2^2 - 3^2} = \sqrt{4 - 9}$, impossible : il y a une erreur dans l’énoncé. » Corriger.

**H3.** Pour $A(2\,;4)$ et $B(6\,;0)$, Hugo trouve le milieu $I\left(\dfrac{6 - 2}{2}\,;\dfrac{0 - 4}{2}\right) = (2\,;-2)$. Corriger, puis dire ce qu’Hugo a réellement calculé.

**H4.** Pour $\vec{u}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 4 \\ 6 \end{pmatrix}$, Yanis écrit : « $\det = 2 \times 4 - 3 \times 6 = -10 \neq 0$, donc non colinéaires. » Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier. a) $\vec{u}\begin{pmatrix} a \\ b \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -a \\ -b \end{pmatrix}$ sont colinéaires. b) Deux vecteurs de même norme ont les mêmes coordonnées. c) Si $\det(\vec{u}, \vec{v}) = 0$, alors $\vec{u} = \vec{v}$. d) Les milieux de $[AB]$ et de $[BA]$ sont les mêmes.

**I2.** (★★) Démontrer à l’aide des coordonnées que, pour tout réel $k$ et tout vecteur $\vec{u}$, $\lVert k\vec{u} \rVert = \lvert k \rvert\,\lVert \vec{u} \rVert$.

**I3.** (★★) Démontrer que, pour tous vecteurs $\vec{u}$, $\vec{v}$ et tout réel $k$ : a) $\det(\vec{v}, \vec{u}) = -\det(\vec{u}, \vec{v})$ ; b) $\det(\vec{u}, \vec{u}) = 0$ ; c) $\det(k\vec{u}, \vec{v}) = k\det(\vec{u}, \vec{v})$.

**I4.** (★★★) $\vec{u}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\vec{v}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$, $\vec{w}\begin{pmatrix} 5 \\ 10 \end{pmatrix}$. a) Vérifier que $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. b) Déterminer les réels $a$ et $b$ tels que $\vec{w} = a\vec{u} + b\vec{v}$.

**I5.** (★★) $A(1\,;0)$ et $B(3\,;4)$. Démontrer qu’un point $M(x\,;y)$ est à égale distance de $A$ et de $B$ si et seulement si $x + 2y = 6$. Vérifier que le milieu de $[AB]$ convient.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★★) $A(0\,;0)$, $B(4\,;0)$, $C(1\,;3)$. Déterminer le centre $\Omega$ et le rayon du cercle circonscrit au triangle $ABC$ (méthode du § 6, à refaire seul), puis vérifier que $\Omega C = \Omega A$.

**J2.** (★★) $A(-2\,;1)$, $B(2\,;3)$, $C(4\,;-1)$. a) Quelle est la nature du triangle $ABC$ ? b) Déterminer $D$ tel que $ABCD$ soit un parallélogramme. c) Démontrer que $ABCD$ est un carré.

**J3.** (★★) Un mobile se déplace en ligne droite à vitesse constante. À $t = 0\,\mathrm{s}$ il est en $M_0(1\,;2)$, à $t = 1\,\mathrm{s}$ en $M_1(4\,;6)$ (unité : le mètre). a) Coordonnées du vecteur déplacement en une seconde. b) Position à $t = 3\,\mathrm{s}$. c) Distance parcourue entre $t = 0$ et $t = 3$.

**J4.** (★★★) $A(1\,;1)$, $B(5\,;2)$, $C(2\,;4)$. a) Calculer l’aire du triangle $ABC$ en le plaçant dans le rectangle $[1\,;5] \times [1\,;4]$ dont on retire trois triangles rectangles. b) Calculer $\dfrac{1}{2}\left\lvert \det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) \right\rvert$. Que constate-t-on ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, que renvoie `milieu(2, 4, 6, 0)` ? Compléter la fonction `distance` (le module `math` fournit `sqrt`).

```python
from math import sqrt

def milieu(xA, yA, xB, yB):
    return ((xA + xB) / 2, (yA + yB) / 2)

def distance(xA, yA, xB, yB):
    return ...
```

**K2.** On donne la fonction suivante.

```python
def alignes(xA, yA, xB, yB, xC, yC):
    d = (xB - xA) * (yC - yA) - (xC - xA) * (yB - yA)
    return d == 0
```

a) Sans l’exécuter, que renvoie `alignes(-2, -1, 1, 1, 7, 5)` ? b) Les points $(0\,;0)$, $(0{,}1\,;0{,}3)$, $(0{,}3\,;0{,}9)$ sont alignés, mais `alignes(0, 0, 0.1, 0.3, 0.3, 0.9)` renvoie `False`. Expliquer, et proposer une correction.

**K3.** $A(0\,;0)$ et $B(3\,;1)$. Trouver tous les points $C$ tels que le triangle $ABC$ soit rectangle isocèle en $A$.

**K4.** Combien y a-t-il de points à coordonnées entières situés à la distance $5$ de l’origine ? Les donner tous.

---

## 10. Corrigés

### Exercices types

**A1.** $A(-1\,;0)$, $B(3\,;1)$, $C(4\,;4)$, $D(0\,;3)$. $D$ a une abscisse nulle : il est sur l’axe des ordonnées. $A$ a une ordonnée nulle : il est sur l’axe des abscisses.

**A2. (modèle)**

> Les coordonnées de $x\vec{\imath} + y\vec{\jmath}$ sont $(x\,;y)$ : on lit les coefficients de $\vec{\imath}$ et de $\vec{\jmath}$, en mettant $0$ s’il en manque un.  
> a) $\vec{u}\begin{pmatrix} 3 \\ -2 \end{pmatrix}$. b) $\vec{v} = 0\vec{\imath} - 1\vec{\jmath}$, donc $\vec{v}\begin{pmatrix} 0 \\ -1 \end{pmatrix}$. c) $\vec{w} = 2\vec{\imath} + 2\vec{\jmath}$, donc $\vec{w}\begin{pmatrix} 2 \\ 2 \end{pmatrix}$. d) Par définition, $\overrightarrow{OM}$ a les coordonnées de $M$ : $\begin{pmatrix} -4 \\ 5 \end{pmatrix}$.

**A3.** $\overrightarrow{AB}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$, $\overrightarrow{DC}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$, $\overrightarrow{AD}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$, $\overrightarrow{BC}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$. On a $\overrightarrow{AB} = \overrightarrow{DC}$ et $\overrightarrow{AD} = \overrightarrow{BC}$ : $ABCD$ est un parallélogramme.

**A4.** $\vec{w}\begin{pmatrix} 3 \\ -2 \end{pmatrix}$ : mêmes coordonnées que $\vec{u}$, donc $\vec{u} = \vec{w}$. $\vec{v} = -\vec{u}$ (et $-\vec{w}$). $\vec{t}$ n’est ni égal ni opposé à $\vec{u}$ (ordonnées $2$ et $-2$ mais abscisses égales).

**A5.** Égalité des coordonnées : $2x - 1 = 5$ et $3 = y + 1$, donc $x = 3$ et $y = 2$.

**B1. (modèle)**

> On applique « extrémité moins origine » à chaque coordonnée.  
> $\overrightarrow{AB}\begin{pmatrix} -1 - 2 \\ 3 - 5 \end{pmatrix} = \begin{pmatrix} -3 \\ -2 \end{pmatrix}$ ; $\overrightarrow{CD}\begin{pmatrix} 1 - (-4) \\ -6 - 0 \end{pmatrix} = \begin{pmatrix} 5 \\ -6 \end{pmatrix}$ ; $\overrightarrow{EF}\begin{pmatrix} 2 - \frac{1}{2} \\ -\frac{1}{4} - \frac{3}{4} \end{pmatrix} = \begin{pmatrix} \frac{3}{2} \\ -1 \end{pmatrix}$.

**B2.** $\vec{u} + \vec{v}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ ; $\vec{u} - \vec{v}\begin{pmatrix} 5 \\ -5 \end{pmatrix}$ ; $2\vec{u}\begin{pmatrix} 6 \\ -2 \end{pmatrix}$ ; $-3\vec{v}\begin{pmatrix} 6 \\ -12 \end{pmatrix}$ ; $2\vec{u} - 3\vec{v}\begin{pmatrix} 12 \\ -14 \end{pmatrix}$.

**B3.** $B(x\,;y)$ : $x - 1 = 4$ et $y + 2 = 3$, donc $B(5\,;1)$. $C(x\,;y)$ : $\overrightarrow{CA}\begin{pmatrix} 1 - x \\ -2 - y \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \end{pmatrix}$, donc $x = -3$, $y = -5$ : $C(-3\,;-5)$.

**B4.** $\overrightarrow{AB}\begin{pmatrix} 5 \\ 1 \end{pmatrix}$ et $\overrightarrow{DC}\begin{pmatrix} 5 - x \\ -1 - y \end{pmatrix}$ ; $\overrightarrow{AB} = \overrightarrow{DC}$ donne $x = 0$, $y = -2$ : $D(0\,;-2)$. Le centre est le milieu de $[AC]$ : $\left(\dfrac{3}{2}\,;0\right)$ (même résultat avec $[BD]$).

**B5.** $\overrightarrow{AB}\begin{pmatrix} 3 \\ -3 \end{pmatrix}$, donc $\overrightarrow{AM}\begin{pmatrix} 9 \\ -9 \end{pmatrix}$ et $M(10\,;-7)$. $\overrightarrow{NA} + \overrightarrow{NB} = \vec{0}$ signifie que $N$ est le milieu de $[AB]$ : $N\left(\dfrac{5}{2}\,;\dfrac{1}{2}\right)$.

**C1. (modèle)**

> $\lVert \vec{u} \rVert = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$.  
> $\lVert \vec{v} \rVert = \sqrt{(-5)^2 + 12^2} = \sqrt{169} = 13$.  
> $\lVert \vec{w} \rVert = \sqrt{1 + 1} = \sqrt{2}$.  
> $\lVert \vec{t} \rVert = \sqrt{4 + 36} = \sqrt{40} = \sqrt{4 \times 10} = 2\sqrt{10}$.

**C2.** $AB = \sqrt{4^2 + (-3)^2} = 5$ ; $CD = \sqrt{(-6)^2 + (-8)^2} = \sqrt{100} = 10$ ; $EF = \sqrt{3^2 + 2^2} = \sqrt{13}$.

**C3.** $AB^2 = 36$, $AC^2 = 3^2 + 4^2 = 25$, $BC^2 = (-3)^2 + 4^2 = 25$. $AC = BC = 5$ : isocèle en $C$. Le plus grand carré est $36$ et $25 + 25 = 50 \neq 36$ : par la contraposée du théorème de Pythagore, le triangle n’est pas rectangle.

**C4.** $\Omega A^2 = 3^2 + 4^2 = 25$ : $A \in \mathscr{C}$. $\Omega B^2 = (-4)^2 + 3^2 = 25$ : $B \in \mathscr{C}$. $\Omega C^2 = 4^2 + 2^2 = 20 < 25$ : $C$ est à l’intérieur du disque.

**C5.** $AB^2 = (x - 1)^2 + 9 = 25 \iff (x - 1)^2 = 16 \iff x - 1 = 4$ ou $x - 1 = -4$. Donc $x = 5$ ou $x = -3$ (deux points, symétriques par rapport à la droite verticale passant par $A$).

**D1. (modèle)**

> Le milieu a pour coordonnées les moyennes des coordonnées des extrémités.  
> $[AB]$ : $\left(\dfrac{2 + 4}{2}\,;\dfrac{6 - 2}{2}\right) = (3\,;2)$. $[CD]$ : $\left(\dfrac{-3 + 5}{2}\,;\dfrac{1 - 4}{2}\right) = \left(1\,;-\dfrac{3}{2}\right)$. $[EF]$ : $\left(\dfrac{\frac{1}{2} + \frac{3}{2}}{2}\,;\dfrac{1 - 3}{2}\right) = (1\,;-1)$.

**D2.** $\dfrac{3 + x}{2} = 1$ et $\dfrac{-1 + y}{2} = 2$, donc $x = -1$, $y = 5$ : $B(-1\,;5)$.

**D3.** Milieu de $[AC]$ : $\left(1\,;\dfrac{3}{2}\right)$ ; milieu de $[BD]$ : $\left(1\,;\dfrac{3}{2}\right)$. Les diagonales ont le même milieu, et $A$, $B$, $C$ ne sont pas alignés ($\det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = 3 \times 1 - 6 \times 2 = -9 \neq 0$) : $ABCD$ est un parallélogramme.

**D4.** $I(2\,;2)$, $J(1\,;0)$, $\overrightarrow{IJ}\begin{pmatrix} -1 \\ -2 \end{pmatrix}$ et $\overrightarrow{BC}\begin{pmatrix} -2 \\ -4 \end{pmatrix}$. Donc $\overrightarrow{IJ} = \dfrac{1}{2}\overrightarrow{BC}$ : théorème de la droite des milieux, $(IJ) \parallel (BC)$ et $IJ = \dfrac{1}{2}BC$.

**E1. (modèle)**

> On calcule le déterminant $xy' - x'y$ ; il est nul si et seulement si les vecteurs sont colinéaires.  
> a) $2 \times 9 - 6 \times 3 = 0$ : colinéaires. b) $(-1) \times (-12) - 3 \times 4 = 12 - 12 = 0$ : colinéaires. c) $5 \times 1 - 2 \times 2 = 1 \neq 0$ : non colinéaires. d) $\dfrac{3}{2} \times 2 - (-3) \times (-1) = 3 - 3 = 0$ : colinéaires (le second est $-2$ fois le premier).

**E2.** a) $4 \times 3 - 1 \times 1 = 11$. b) $(-2) \times (-1) - 3 \times 5 = 2 - 15 = -13$. c) $\dfrac{1}{2} \times 2 - 3 \times \dfrac{1}{3} = 1 - 1 = 0$.

**E3.** a) $6m - 3 \times 2 = 0 \iff m = 1$. b) $m \times m - 1 \times 4 = 0 \iff m^2 = 4 \iff m = 2$ ou $m = -2$.

**E4.** $\overrightarrow{AB}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\overrightarrow{CD}\begin{pmatrix} 8 \\ 4 \end{pmatrix}$ : $\det = 2 \times 4 - 8 \times 1 = 0$, donc $(AB) \parallel (CD)$. $\overrightarrow{AC}\begin{pmatrix} -2 \\ 4 \end{pmatrix}$ : $\det\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = 2 \times 4 - (-2) \times 1 = 10 \neq 0$ : non alignés ; les droites sont parallèles et distinctes.

**E5.** $\overrightarrow{AB}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 9 \\ 6 \end{pmatrix}$ : $\det = 3 \times 6 - 9 \times 2 = 0$, alignés. $\overrightarrow{AD}\begin{pmatrix} 6 \\ 5 \end{pmatrix}$ : $\det = 3 \times 5 - 6 \times 2 = 3 \neq 0$, non alignés.

**F1. (modèle)**

> Parallélogramme : $\overrightarrow{AB}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$ et $\overrightarrow{DC}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$, donc $\overrightarrow{AB} = \overrightarrow{DC}$ ; $\overrightarrow{AD}\begin{pmatrix} -1 \\ 3 \end{pmatrix}$ n’est pas colinéaire à $\overrightarrow{AB}$ ($\det = 3 \times 3 - (-1) \times 1 = 10$) : vrai parallélogramme.  
> Losange : $AB^2 = 9 + 1 = 10$ et $AD^2 = 1 + 9 = 10$ : deux côtés consécutifs égaux.  
> Rectangle : $\overrightarrow{AC}\begin{pmatrix} 2 \\ 4 \end{pmatrix}$, $AC^2 = 20$ ; $\overrightarrow{BD}\begin{pmatrix} -4 \\ 2 \end{pmatrix}$, $BD^2 = 20$ : diagonales de même longueur.  
> Un parallélogramme à la fois losange et rectangle est un **carré**.

**F2.** $\overrightarrow{AB}\begin{pmatrix} 3 \\ -4 \end{pmatrix} = \overrightarrow{DC}\begin{pmatrix} 1 - x \\ -4 - y \end{pmatrix}$ donne $D(-2\,;0)$. $K$ est le milieu de $[AC]$ : $K\left(\dfrac{3}{2}\,;-\dfrac{1}{2}\right)$ ; contrôle avec $[BD]$ : $\left(\dfrac{5 - 2}{2}\,;\dfrac{-1 + 0}{2}\right)$ ✓.

**F3.** $M(x\,;0)$. $\overrightarrow{AB}\begin{pmatrix} 4 \\ 2 \end{pmatrix}$, $\overrightarrow{AM}\begin{pmatrix} x \\ -1 \end{pmatrix}$. Alignés $\iff 4 \times (-1) - x \times 2 = 0 \iff x = -2$. Donc $M(-2\,;0)$.

**F4.** $\overrightarrow{AB}\begin{pmatrix} 4 \\ -2 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 5 \\ 3 \end{pmatrix}$, donc $\overrightarrow{AG}\begin{pmatrix} 3 \\ \frac{1}{3} \end{pmatrix}$ et $G\left(0\,;\dfrac{4}{3}\right)$. La moyenne des coordonnées donne $\left(\dfrac{-3 + 1 + 2}{3}\,;\dfrac{1 - 1 + 4}{3}\right) = \left(0\,;\dfrac{4}{3}\right)$ : c’est le même point. (Ce n’est pas un hasard : $x_G = x_A + \dfrac{(x_B - x_A) + (x_C - x_A)}{3} = \dfrac{x_A + x_B + x_C}{3}$.)

### Exercices atypiques

**H1.** Noé a calculé « origine moins extrémité ». $\overrightarrow{AB}\begin{pmatrix} 3 - 1 \\ 1 - 4 \end{pmatrix} = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$ : $B$ est à droite de $A$ (abscisse positive) et plus bas (ordonnée négative).

**H2. (modèle)**

> Le carré de $-3$ est $(-3)^2 = 9$, pas $-9$ : Sarah a écrit $-3^2$ au lieu de $(-3)^2$.  
> $AB = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$. Une norme est toujours la racine d’une somme de carrés, donc d’un nombre positif : trouver un nombre négatif sous la racine signale une erreur de signe.

**H3.** Le milieu est la moyenne : $I\left(\dfrac{2 + 6}{2}\,;\dfrac{4 + 0}{2}\right) = (4\,;2)$. Hugo a calculé les coordonnées de $\dfrac{1}{2}\overrightarrow{AB}$, c’est-à-dire du déplacement de $A$ vers $I$ ; il fallait ensuite l’ajouter à $A$ : $(2 + 2\,;4 - 2) = (4\,;2)$.

**H4.** Yanis a multiplié abscisse par abscisse. Le déterminant est $xy' - x'y = 2 \times 6 - 4 \times 3 = 0$ : les vecteurs sont colinéaires, et même $\vec{v} = 2\vec{u}$.

**I1. (modèle)**

> a) Vrai : $\vec{v} = -\vec{u}$ ; ou $\det = a(-b) - (-a)b = 0$.  
> b) Faux : $\vec{u}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 5 \\ 0 \end{pmatrix}$ ont la même norme $5$ mais des coordonnées différentes.  
> c) Faux : $\det(\vec{u}, 2\vec{u}) = 0$ mais $2\vec{u} \neq \vec{u}$ si $\vec{u} \neq \vec{0}$. Un déterminant nul signifie « colinéaires », pas « égaux ».  
> d) Vrai : $\dfrac{x_A + x_B}{2} = \dfrac{x_B + x_A}{2}$, et de même pour les ordonnées.

**I2.** Si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, alors $k\vec{u}\begin{pmatrix} kx \\ ky \end{pmatrix}$ et $\lVert k\vec{u} \rVert = \sqrt{k^2x^2 + k^2y^2} = \sqrt{k^2}\sqrt{x^2 + y^2} = \lvert k \rvert\,\lVert \vec{u} \rVert$, car $\sqrt{k^2} = \lvert k \rvert$ (chapitre 3).

**I3.** Avec $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ : a) $\det(\vec{v}, \vec{u}) = x'y - xy' = -(xy' - x'y)$. b) $\det(\vec{u}, \vec{u}) = xy - xy = 0$. c) $\det(k\vec{u}, \vec{v}) = kx\,y' - x'\,ky = k(xy' - x'y)$.

**I4.** a) $\det(\vec{u}, \vec{v}) = 2 \times 3 - 1 \times 1 = 5 \neq 0$. b) $a\vec{u} + b\vec{v}\begin{pmatrix} 2a + b \\ a + 3b \end{pmatrix}$ ; on résout $2a + b = 5$ et $a + 3b = 10$. La première donne $b = 5 - 2a$ ; dans la seconde : $a + 15 - 6a = 10$, soit $a = 1$, puis $b = 3$. Donc $\vec{w} = \vec{u} + 3\vec{v}$.

**I5.** $MA = MB \iff MA^2 = MB^2 \iff (x - 1)^2 + y^2 = (x - 3)^2 + (y - 4)^2$ (les distances sont positives). En développant : $x^2 - 2x + 1 + y^2 = x^2 - 6x + 9 + y^2 - 8y + 16 \iff 4x + 8y = 24 \iff x + 2y = 6$. Le milieu $(2\,;2)$ convient : $2 + 2 \times 2 = 6$. Ces points forment la médiatrice de $[AB]$ ; c’est une droite d’équation $x + 2y = 6$ (chapitre 8).

**J1. (modèle)**

> On cherche $\Omega(x\,;y)$ avec $\Omega A^2 = \Omega B^2$ et $\Omega A^2 = \Omega C^2$.  
> $x^2 + y^2 = (x - 4)^2 + y^2 \iff 0 = -8x + 16 \iff x = 2$.  
> $x^2 + y^2 = (x - 1)^2 + (y - 3)^2 \iff 0 = -2x + 1 - 6y + 9 \iff 2x + 6y = 10$ ; avec $x = 2$ : $y = 1$.  
> $\Omega(2\,;1)$, rayon $\Omega A = \sqrt{4 + 1} = \sqrt{5}$. Contrôle : $\Omega C = \sqrt{(1 - 2)^2 + (3 - 1)^2} = \sqrt{5}$ ✓ et $\Omega B = \sqrt{4 + 1} = \sqrt{5}$ ✓.

**J2.** a) $AB^2 = 16 + 4 = 20$, $BC^2 = 4 + 16 = 20$, $AC^2 = 36 + 4 = 40 = AB^2 + BC^2$ : rectangle isocèle en $B$. b) $\overrightarrow{AB}\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \overrightarrow{DC}\begin{pmatrix} 4 - x \\ -1 - y \end{pmatrix}$ donne $D(0\,;-3)$. c) $ABCD$ est un parallélogramme ayant un angle droit en $B$ (rectangle) et deux côtés consécutifs égaux $AB = BC$ (losange) : c’est un carré.

**J3.** a) $\overrightarrow{M_0M_1}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$. b) En trois secondes, le déplacement est $3\overrightarrow{M_0M_1}\begin{pmatrix} 9 \\ 12 \end{pmatrix}$, donc $M_3(10\,;14)$. c) $M_0M_3 = \sqrt{81 + 144} = \sqrt{225} = 15\,\mathrm{m}$ (soit $3 \times 5\,\mathrm{m}$, car $\lVert \overrightarrow{M_0M_1} \rVert = 5$).

**J4.** a) Le rectangle a pour aire $4 \times 3 = 12$. On retire les triangles rectangles bordant $[AB]$ (côtés $4$ et $1$, aire $2$), $[BC]$ (côtés $3$ et $2$, aire $3$) et $[CA]$ (côtés $1$ et $3$, aire $\dfrac{3}{2}$). Aire de $ABC$ : $12 - 2 - 3 - \dfrac{3}{2} = \dfrac{11}{2}$. b) $\overrightarrow{AB}\begin{pmatrix} 4 \\ 1 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$, $\det = 12 - 1 = 11$ et $\dfrac{1}{2} \times 11 = \dfrac{11}{2}$. On retrouve l’aire : le triangle est la moitié du parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$, dont l’aire est $\lvert \det \rvert$ (c’est la figure du § 5, translatée).

**K1. (modèle)**

> `milieu(2, 4, 6, 0)` calcule $\dfrac{2 + 6}{2} = 4$ et $\dfrac{4 + 0}{2} = 2$ ; la division `/` donne des flottants : la fonction renvoie `(4.0, 2.0)`.  
> Fonction complétée : `return sqrt((xB - xA) ** 2 + (yB - yA) ** 2)`. Les parenthèses autour de chaque différence sont indispensables : `xB - xA ** 2` élèverait seulement `xA` au carré.

**K2.** a) $d = (1 + 2)(5 + 1) - (7 + 2)(1 + 1) = 18 - 18 = 0$ : `True` (ce sont les points de E5). b) $d = 0{,}1 \times 0{,}9 - 0{,}3 \times 0{,}3$ vaut exactement $0$, mais la machine stocke $0{,}1$, $0{,}3$, $0{,}9$ en binaire avec une petite erreur d’arrondi : le résultat calculé est un nombre minuscule non nul (de l’ordre de $10^{-17}$), et le test `d == 0` échoue. Correction : tester `abs(d) < 1e-9`, ou travailler avec des entiers (ici, multiplier toutes les coordonnées par $10$).

**K3.** On cherche $C(x\,;y)$ avec $AC = AB$ et un angle droit en $A$, soit $AC^2 = AB^2 = 10$ et $BC^2 = AB^2 + AC^2 = 20$ (réciproque de Pythagore). $x^2 + y^2 = 10$ et $(x - 3)^2 + (y - 1)^2 = 20$ ; en développant la seconde et en utilisant la première : $10 - 6x - 2y + 10 = 20$, soit $y = -3x$. Alors $x^2 + 9x^2 = 10$, $x = 1$ ou $x = -1$. Deux solutions : $C(1\,;-3)$ et $C(-1\,;3)$ (symétriques par rapport à $A$).

**K4.** On cherche les entiers $x$, $y$ avec $x^2 + y^2 = 25$. Les carrés d’entiers inférieurs ou égaux à $25$ sont $0, 1, 4, 9, 16, 25$ ; les seules sommes égales à $25$ sont $0 + 25$ et $9 + 16$. D’où $12$ points : $(\pm 5\,;0)$, $(0\,;\pm 5)$, $(\pm 3\,;\pm 4)$, $(\pm 4\,;\pm 3)$.

---

## 11. Liens avec les autres chapitres

- **Chapitre 6** (vecteurs) : toutes les propriétés géométriques utilisées ici (Chasles, colinéarité, milieu) y sont démontrées sans coordonnées.
- **Chapitre 8** (droites) : vecteur directeur, équation cartésienne $ax + by + c = 0$ obtenue par un déterminant nul ; médiatrice (I5).
- **Chapitre 3** (racines) : simplifier $\sqrt{40} = 2\sqrt{10}$ ; $\sqrt{k^2} = \lvert k \rvert$.
- **Chapitre 5** (équations) : condition d’alignement ou de distance traduite en équation (exemple guidé 8, C5, K3).
- **Chapitre 18** (Python) : fonctions à plusieurs arguments, flottants et test d’égalité (K2).

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Coordonnées de $\overrightarrow{AB}$ | extrémité moins origine | $A(1\,;1)$, $B(6\,;4)$ : $(5\,;3)$ | séries A, B |
| Trouver un point | égalité de vecteurs, coordonnée par coordonnée | $ABCD$ parallélogramme : $\overrightarrow{AB} = \overrightarrow{DC}$ | B4, F2 |
| Distance | $\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, repère orthonormé | $(1\,;1)$, $(5\,;4)$ : $5$ | série C |
| Milieu | moyenne des coordonnées | $(-2\,;1)$, $(4\,;3)$ : $(1\,;2)$ | série D |
| Colinéarité | $xy' - x'y = 0$ | $(2\,;-3)$, $(-6\,;9)$ : $18 - 18 = 0$ | série E |
| Nature d’une figure | vecteurs égaux, puis carrés de longueurs | carré : $AB^2 = AD^2$ et $AC^2 = BD^2$ | série F |

**Pièges à éviter :** « origine moins extrémité » ; $-3^2$ au lieu de $(-3)^2$ ; milieu calculé avec une différence ; déterminant $xx' - yy'$ ; distance dans un repère non orthonormé ; test `== 0` sur des flottants.

---

*Version v0.1 — chapitre 7 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 9 exemples guidés, démonstrations (coordonnées de $\overrightarrow{AB}$, somme, norme, milieu, critère de colinéarité, alignement), 1 complément ★★★ (cercle circonscrit, aire $\dfrac{1}{2}ab\sin\widehat{C}$), 6 figures SVG (générateur `outils/figures/gen-07-vecteurs-coordonnees.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-07.py`.*
