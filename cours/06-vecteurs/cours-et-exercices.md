# Vecteurs

> Compendium seconde — chapitre 6, partie « Géométrie » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** un vecteur décrit un **déplacement** (une direction, un sens, une longueur) ; on l’additionne en enchaînant les déplacements (relation de Chasles), on le multiplie par un réel en l’allongeant ou en le retournant, et ces deux opérations suffisent à démontrer des parallélismes, des alignements et des milieux sans mesurer.

À la fin de ce chapitre, je sais :

1. Associer un vecteur $\overrightarrow{AB}$ à la translation qui envoie $A$ sur $B$, et reconnaître deux vecteurs égaux, opposés, le vecteur nul.
2. Traduire une égalité de vecteurs par un **parallélogramme**, et réciproquement.
3. Additionner deux vecteurs (relation de Chasles, règle du parallélogramme) et simplifier une somme.
4. Multiplier un vecteur par un réel ; reconnaître deux vecteurs **colinéaires** et en déduire un parallélisme ou un alignement.
5. Écrire un vecteur sous la forme $x\vec{\imath} + y\vec{\jmath}$ à l’aide de deux vecteurs non colinéaires.
6. Caractériser le milieu d’un segment par des vecteurs, et modéliser des forces ou des déplacements en physique.

> **Prérequis.** Collège : translation (quatrième), parallélogramme et ses propriétés (diagonales de même milieu), théorème de Pythagore, théorème de Thalès. Chapitre 5 : calcul sur les égalités. La notion de coordonnées d’un vecteur vient au chapitre 7.

---

## 1. Translation et vecteur

### 1.1 Le vecteur d’une translation

En quatrième, on a vu qu’une **translation** fait glisser toute une figure : chaque point se déplace dans la **même direction**, dans le **même sens** et de la **même longueur**. Sur la figure ci-dessous, chaque sommet du triangle bleu glisse de $8$ carreaux vers la droite et de $3$ carreaux vers le haut.

![Un triangle ABC bleu et son image A’B’C’ verte par une translation ; les flèches rouge, et les pointillés, montrent que chaque point glisse de 8 carreaux vers la droite et de 3 vers le haut](figures/translation-triangle.svg)

> **Définition.** Soient $A$ et $B$ deux points. La translation qui envoie $A$ sur $B$ est appelée **translation de vecteur $\overrightarrow{AB}$**. Le vecteur $\overrightarrow{AB}$ est caractérisé par :
> - sa **direction** : celle de la droite $(AB)$ ;
> - son **sens** : de $A$ vers $B$ ;
> - sa **norme** (sa longueur) : la distance $AB$, notée $\lVert \overrightarrow{AB} \rVert$.
>
> Le point $A$ est l’**origine** du représentant, $B$ son **extrémité**. Un vecteur se note aussi par une seule lettre : $\vec{u}$, $\vec{v}$…

L’image d’un point $M$ par la translation de vecteur $\vec{u}$ est le point $M'$ tel que $\overrightarrow{MM'} = \vec{u}$ : on « applique » le déplacement $\vec{u}$ à partir de $M$.

### 1.2 Égalité de deux vecteurs

> **Définition.** Deux vecteurs sont **égaux** lorsqu’ils définissent la même translation, c’est-à-dire qu’ils ont même direction, même sens et même norme. Chaque flèche qui représente $\vec{u}$ est un **représentant** de $\vec{u}$ ; un vecteur a une infinité de représentants, un à partir de chaque point.

> **Propriété (vecteurs égaux et parallélogramme).** Soient $A$, $B$, $C$, $D$ quatre points. $\overrightarrow{AB} = \overrightarrow{CD}$ si et seulement si $ABDC$ est un parallélogramme (éventuellement aplati, quand les quatre points sont alignés).
>
> *Démonstration.* On admet le lien entre translation et parallélogramme vu au collège : si $D$ est l’image de $C$ par la translation qui envoie $A$ sur $B$, les segments $[AD]$ et $[BC]$ ont le même milieu. Or un quadrilatère dont les diagonales ont le même milieu est un parallélogramme. Les diagonales de $ABDC$ sont $[AD]$ et $[BC]$ : $\overrightarrow{AB} = \overrightarrow{CD}$ équivaut donc à « $[AD]$ et $[BC]$ ont le même milieu », c’est-à-dire à « $ABDC$ est un parallélogramme ».

![Quatre points A, B, C, D sur un quadrillage ; les flèches rouges AB et CD sont égales ; le quadrilatère ABDC, bleu clair, est un parallélogramme](figures/vecteurs-egaux-parallelogramme.svg)

> **Erreur fréquente.** Écrire « $ABCD$ est un parallélogramme » à partir de $\overrightarrow{AB} = \overrightarrow{CD}$. L’ordre des lettres compte : $\overrightarrow{AB} = \overrightarrow{CD}$ donne le parallélogramme $ABDC$ (on « croise » les deux dernières lettres). Pour $ABCD$, il faut $\overrightarrow{AB} = \overrightarrow{DC}$.

### 1.3 Vecteur nul, vecteur opposé

> **Définitions.**
> - Le **vecteur nul**, noté $\vec{0}$, est le vecteur $\overrightarrow{AA}$ (pour n’importe quel point $A$) : la translation de vecteur $\vec{0}$ ne déplace rien. Sa norme vaut $0$.
> - L’**opposé** du vecteur $\overrightarrow{AB}$ est le vecteur $\overrightarrow{BA}$ : même direction, même norme, sens contraire. On note $\overrightarrow{BA} = -\overrightarrow{AB}$.

**Exemple guidé 1.** Sur le quadrillage des exercices (figure de la série A), on a $A$, $B$, $C$, $D$ avec $B$ obtenu à partir de $A$ par « $3$ carreaux à droite, $1$ vers le haut », et de même $D$ à partir de $C$. Que peut-on dire de $\overrightarrow{AB}$ et $\overrightarrow{CD}$, puis du quadrilatère $ABDC$ ?

**Réflexion.** Deux vecteurs qui correspondent au **même déplacement** sur le quadrillage ont même direction, même sens et même longueur.

> Les déplacements de $A$ vers $B$ et de $C$ vers $D$ sont identiques ($3$ à droite, $1$ vers le haut), donc $\overrightarrow{AB} = \overrightarrow{CD}$. D’après la propriété, $ABDC$ est un parallélogramme.

**Contrôle.** Dans un parallélogramme $ABDC$, les côtés opposés sont $[AB]$ et $[CD]$ d’une part, $[AC]$ et $[BD]$ d’autre part : on retrouve bien $\overrightarrow{AC} = \overrightarrow{BD}$ (même déplacement $5$ à droite, $5$ vers le haut).

> **Méthode — Démontrer qu’un quadrilatère est un parallélogramme avec des vecteurs.** Pour $ABCD$, on montre $\overrightarrow{AB} = \overrightarrow{DC}$ (ou $\overrightarrow{AD} = \overrightarrow{BC}$) ; on vérifie ensuite que les quatre points ne sont pas alignés si l’on veut un « vrai » parallélogramme.

---

## 2. Somme de deux vecteurs

### 2.1 Relation de Chasles

Enchaîner la translation de vecteur $\overrightarrow{AB}$ puis celle de vecteur $\overrightarrow{BC}$ revient à faire directement la translation de vecteur $\overrightarrow{AC}$.

> **Définition et propriété (relation de Chasles).** La somme de deux vecteurs $\vec{u}$ et $\vec{v}$ est le vecteur de la translation obtenue en enchaînant celle de vecteur $\vec{u}$ puis celle de vecteur $\vec{v}$. Pour tous points $A$, $B$, $C$ :
> $$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$

![Triangle ABC : les flèches bleues AB puis BC, mises bout à bout, donnent la flèche rouge AC](figures/chasles.svg)

En pratique, on additionne deux vecteurs en plaçant l’origine du second à l’extrémité du premier : les lettres « intérieures » identiques disparaissent.

> **Erreur fréquente.** Confondre somme de vecteurs et somme de longueurs : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, mais en général $AB + BC \neq AC$ (inégalité triangulaire : $AC \leqslant AB + BC$, avec égalité seulement si $B$ est sur le segment $[AC]$). Sur la figure, $AB + BC$ est nettement plus long que $AC$.

**Exemple guidé 2.** Simplifier : a) $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA}$ ; b) $\overrightarrow{MA} - \overrightarrow{MB}$ ; c) $\overrightarrow{AB} - \overrightarrow{CB} + \overrightarrow{CD}$.

**Réflexion.** On transforme chaque soustraction en addition de l’opposé ($-\overrightarrow{MB} = \overrightarrow{BM}$), puis on **réordonne** la somme pour que les lettres s’enchaînent.

> a) $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA} = \overrightarrow{AC} + \overrightarrow{CA} = \overrightarrow{AA} = \vec{0}$.  
> b) $\overrightarrow{MA} - \overrightarrow{MB} = \overrightarrow{MA} + \overrightarrow{BM} = \overrightarrow{BM} + \overrightarrow{MA} = \overrightarrow{BA}$.  
> c) $\overrightarrow{AB} - \overrightarrow{CB} + \overrightarrow{CD} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{AD}$.

**Contrôle.** a) Partir de $A$, aller en $B$, puis en $C$, puis revenir en $A$ : on n’a pas bougé, le résultat nul est cohérent. b) Le point $M$ a disparu : le résultat ne dépend pas de $M$, ce qui est attendu puisque $\overrightarrow{BA}$ n’en dépend pas.

> **Méthode — Simplifier une somme de vecteurs.**
> 1. Remplacer chaque $-\overrightarrow{XY}$ par $\overrightarrow{YX}$.
> 2. Réordonner les termes (l’addition des vecteurs est commutative) pour enchaîner les lettres.
> 3. Appliquer Chasles autant de fois que possible ; $\overrightarrow{XX} = \vec{0}$.

### 2.2 Règle du parallélogramme

> **Propriété (règle du parallélogramme).** Si $\vec{u} = \overrightarrow{OA}$ et $\vec{v} = \overrightarrow{OB}$ ont la même origine $O$, alors $\vec{u} + \vec{v} = \overrightarrow{OC}$, où $C$ est le point tel que $OACB$ est un parallélogramme.
>
> *Démonstration.* Si $OACB$ est un parallélogramme, alors $\overrightarrow{AC} = \overrightarrow{OB} = \vec{v}$ (propriété du § 1.2, appliquée à $OBCA$ : $\overrightarrow{OB} = \overrightarrow{AC}$). Par Chasles, $\vec{u} + \vec{v} = \overrightarrow{OA} + \overrightarrow{AC} = \overrightarrow{OC}$.

![Deux vecteurs u (bleu) et v (vert) de même origine O ; le parallélogramme gris construit sur eux ; sa diagonale rouge issue de O représente u + v](figures/somme-parallelogramme.svg)

**Exemple guidé 3.** $ABCD$ est un parallélogramme. Exprimer $\overrightarrow{AC}$ et $\overrightarrow{BD}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$.

> Dans le parallélogramme $ABCD$, $\overrightarrow{BC} = \overrightarrow{AD}$. Donc $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AB} + \overrightarrow{AD}$ (c’est la règle du parallélogramme).  
> $\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AD} - \overrightarrow{AB}$.

**Contrôle.** On peut repasser par un autre chemin : $\overrightarrow{BD} = \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{AD} + \overrightarrow{BA}$, même résultat. Les deux diagonales d’un parallélogramme sont la somme et la différence des deux côtés issus d’un même sommet.

> **Erreur fréquente.** Écrire $\overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{BD}$. On a $\overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{DA} = \overrightarrow{DA} + \overrightarrow{AB} = \overrightarrow{DB}$ : c’est l’**opposé** de $\overrightarrow{BD}$.

---

## 3. Produit d’un vecteur par un réel ; colinéarité

### 3.1 Définition

> **Définition.** Soient $\vec{u}$ un vecteur non nul et $k$ un réel non nul. Le vecteur $k\vec{u}$ a :
> - la **même direction** que $\vec{u}$ ;
> - le **même sens** que $\vec{u}$ si $k > 0$, le **sens contraire** si $k < 0$ ;
> - pour norme $\lvert k \rvert \times \lVert \vec{u} \rVert$.
>
> Par convention, $0\vec{u} = \vec{0}$ et $k\vec{0} = \vec{0}$.

![Trois vecteurs : u en bleu, 2u en rouge, deux fois plus long et de même sens, et −1,5u en vert, une fois et demie plus long et de sens contraire](figures/colinearite.svg)

> **Propriété (règles de calcul).** Pour tous vecteurs $\vec{u}$, $\vec{v}$ et tous réels $k$, $k'$ :
> $$k(\vec{u} + \vec{v}) = k\vec{u} + k\vec{v}, \qquad (k + k')\vec{u} = k\vec{u} + k'\vec{u}, \qquad k(k'\vec{u}) = (kk')\vec{u}.$$
> On calcule donc avec les vecteurs comme avec les nombres (développer, réduire), **sauf** qu’on ne multiplie jamais deux vecteurs entre eux.

**Exemple guidé 4.** Réduire $\vec{w} = 3(\vec{u} - 2\vec{v}) - 2(\vec{u} + \vec{v}) + 5\vec{v}$.

> $\vec{w} = 3\vec{u} - 6\vec{v} - 2\vec{u} - 2\vec{v} + 5\vec{v} = (3 - 2)\vec{u} + (-6 - 2 + 5)\vec{v} = \vec{u} - 3\vec{v}$.

**Contrôle.** On peut recompter les $\vec{v}$ : $-6$, $-2$ et $+5$ donnent bien $-3$.

### 3.2 Vecteurs colinéaires

> **Définition.** Deux vecteurs $\vec{u}$ et $\vec{v}$ sont **colinéaires** lorsque l’un est le produit de l’autre par un réel : il existe $k$ tel que $\vec{v} = k\vec{u}$ (ou $\vec{u} = k\vec{v}$). Le vecteur nul est colinéaire à tout vecteur.

> **Propriété (parallélisme et alignement).**
> - Les droites $(AB)$ et $(CD)$ sont **parallèles** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.
> - Les points $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
>
> *Démonstration (alignement, à partir de la première).* $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires équivaut à $(AB)$ parallèle à $(AC)$. Deux droites parallèles qui ont le point $A$ en commun sont confondues : $C$ est alors sur $(AB)$. Réciproquement, si $C \in (AB)$, les droites $(AB)$ et $(AC)$ sont confondues, donc parallèles.

**Exemple guidé 5.** $ABC$ est un triangle. On place $D$ et $E$ tels que $\overrightarrow{AD} = 2\overrightarrow{AB}$ et $\overrightarrow{AE} = 2\overrightarrow{AC}$. Montrer que $(DE)$ et $(BC)$ sont parallèles.

**Réflexion.** On exprime $\overrightarrow{DE}$ en passant par $A$ (Chasles), puis on fait apparaître $\overrightarrow{BC}$.

> $\overrightarrow{DE} = \overrightarrow{DA} + \overrightarrow{AE} = -2\overrightarrow{AB} + 2\overrightarrow{AC} = 2\left(\overrightarrow{BA} + \overrightarrow{AC}\right) = 2\overrightarrow{BC}$.  
> Les vecteurs $\overrightarrow{DE}$ et $\overrightarrow{BC}$ sont colinéaires, donc $(DE) \parallel (BC)$. De plus $DE = 2BC$.

**Contrôle.** C’est la configuration de Thalès (ou de la droite des milieux, vue depuis le triangle $ADE$, dont $B$ et $C$ sont les milieux de $[AD]$ et $[AE]$) : le résultat $DE = 2BC$ est cohérent.

> **Méthode — Démontrer un parallélisme ou un alignement.**
> 1. Choisir deux vecteurs « de base » (souvent issus d’un même sommet).
> 2. Exprimer les deux vecteurs étudiés en fonction de ces vecteurs de base, avec Chasles.
> 3. Montrer que l’un est un multiple de l’autre ; conclure par la propriété.

> **Erreur fréquente.** Conclure « $A$, $B$, $C$ alignés » parce que $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires : cela donne seulement $(AB) \parallel (CD)$. Pour un alignement, il faut deux vecteurs qui ont **un point commun**, par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

*Pour aller plus loin (★★★).* Le **barycentre** de deux points pondérés : pour $a + b \neq 0$, il existe un unique point $G$ tel que $a\overrightarrow{GA} + b\overrightarrow{GB} = \vec{0}$ ; en effet, avec Chasles, cette égalité équivaut à $(a + b)\overrightarrow{AG} = b\overrightarrow{AB}$, soit $\overrightarrow{AG} = \dfrac{b}{a + b}\overrightarrow{AB}$. Pour $a = b = 1$, on retrouve le milieu (§ 5).

---

## 4. Décomposer un vecteur selon deux vecteurs non colinéaires

> **Propriété (décomposition).** Soient $\vec{\imath}$ et $\vec{\jmath}$ deux vecteurs **non colinéaires**. Tout vecteur $\vec{w}$ s’écrit d’une seule façon $\vec{w} = x\vec{\imath} + y\vec{\jmath}$, avec $x$ et $y$ réels.
>
> *Démonstration de l’unicité.* Supposons $\vec{w} = x\vec{\imath} + y\vec{\jmath} = x'\vec{\imath} + y'\vec{\jmath}$. Alors $(x - x')\vec{\imath} = (y' - y)\vec{\jmath}$. Si $x \neq x'$, on divise : $\vec{\imath} = \dfrac{y' - y}{x - x'}\vec{\jmath}$, donc $\vec{\imath}$ et $\vec{\jmath}$ seraient colinéaires, ce qui est exclu. Donc $x = x'$, puis $(y' - y)\vec{\jmath} = \vec{0}$ avec $\vec{\jmath} \neq \vec{0}$, d’où $y = y'$. (L’existence se voit sur une figure : on trace par l’extrémité de $\vec{w}$ des parallèles aux directions de $\vec{\imath}$ et $\vec{\jmath}$ ; elle est admise.)

![Deux vecteurs i (bleu, horizontal) et j (vert, vertical) ; un vecteur w rouge égal à 3i + 2j, obtenu en enchaînant 3 fois i puis 2 fois j](figures/decomposition-i-j.svg)

Les nombres $x$ et $y$ seront, au chapitre 7, les **coordonnées** de $\vec{w}$ dans la base $(\vec{\imath}\,;\vec{\jmath})$.

**Exemple guidé 6.** $ABCD$ est un parallélogramme ; on pose $\vec{\imath} = \overrightarrow{AB}$ et $\vec{\jmath} = \overrightarrow{AD}$. $I$ est le milieu de $[BC]$. Décomposer $\overrightarrow{AI}$, puis $\overrightarrow{DI}$.

> $\overrightarrow{AI} = \overrightarrow{AB} + \overrightarrow{BI} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC} = \vec{\imath} + \dfrac{1}{2}\vec{\jmath}$, car $\overrightarrow{BC} = \overrightarrow{AD}$.  
> $\overrightarrow{DI} = \overrightarrow{DA} + \overrightarrow{AI} = -\vec{\jmath} + \vec{\imath} + \dfrac{1}{2}\vec{\jmath} = \vec{\imath} - \dfrac{1}{2}\vec{\jmath}$.

**Contrôle.** Chemin direct : de $D$, aller en $C$ ($+\vec{\imath}$), puis descendre de $C$ à $I$, la moitié de $\overrightarrow{CB} = -\vec{\jmath}$ : $\vec{\imath} - \dfrac{1}{2}\vec{\jmath}$ ✓.

> **Méthode — Montrer que deux vecteurs sont colinéaires grâce à une base.** On décompose les deux vecteurs : $\vec{u} = x\vec{\imath} + y\vec{\jmath}$ et $\vec{v} = x'\vec{\imath} + y'\vec{\jmath}$ ; ils sont colinéaires si les couples $(x\,;y)$ et $(x'\,;y')$ sont proportionnels.

---

## 5. Caractérisation vectorielle du milieu

> **Propriété.** Soient $A$, $B$ deux points et $I$ un point. Les affirmations suivantes sont équivalentes :
> - $I$ est le milieu de $[AB]$ ;
> - $\overrightarrow{AI} = \overrightarrow{IB}$ ;
> - $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ ;
> - $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$.
>
> De plus, si $I$ est le milieu de $[AB]$, alors pour **tout** point $M$ : $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$.
>
> *Démonstration.* $I$ milieu de $[AB]$ signifie que $I$ est sur $[AB]$ à égale distance de $A$ et de $B$ : $\overrightarrow{AI}$ et $\overrightarrow{IB}$ ont même direction, même sens, même norme, donc $\overrightarrow{AI} = \overrightarrow{IB}$, et réciproquement. Ensuite $\overrightarrow{AI} = \overrightarrow{IB} \iff \overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ car $\overrightarrow{IA} = -\overrightarrow{AI}$. Enfin $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$, qui vaut $2\overrightarrow{AI}$ si et seulement si $\overrightarrow{IB} = \overrightarrow{AI}$.  
> Pour la dernière égalité, on insère $I$ par Chasles : $\overrightarrow{MA} + \overrightarrow{MB} = \left(\overrightarrow{MI} + \overrightarrow{IA}\right) + \left(\overrightarrow{MI} + \overrightarrow{IB}\right) = 2\overrightarrow{MI} + \left(\overrightarrow{IA} + \overrightarrow{IB}\right) = 2\overrightarrow{MI}$.

![Segment AB de milieu I et point M ; les flèches bleues MA et MB ; leur somme MN (diagonale du parallélogramme MANB) est en rouge et vaut 2 MI](figures/milieu-somme.svg)

**Exemple guidé 7.** $ABC$ est un triangle, $I$ le milieu de $[BC]$. Simplifier $\overrightarrow{AB} + \overrightarrow{AC}$, puis montrer que le point $G$ défini par $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AI}$ vérifie $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$.

**Réflexion.** La propriété du milieu, appliquée avec $M = A$, donne la première somme ; pour la seconde, on regroupe $\overrightarrow{GB} + \overrightarrow{GC}$, qui est aussi une somme « vers les extrémités de $[BC]$ ».

> $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$ (propriété du milieu avec $M = A$).  
> Avec $M = G$ : $\overrightarrow{GB} + \overrightarrow{GC} = 2\overrightarrow{GI}$. Or $\overrightarrow{GI} = \overrightarrow{GA} + \overrightarrow{AI} = -\dfrac{2}{3}\overrightarrow{AI} + \overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AI}$ et $\overrightarrow{GA} = -\dfrac{2}{3}\overrightarrow{AI}$.  
> Donc $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = -\dfrac{2}{3}\overrightarrow{AI} + \dfrac{2}{3}\overrightarrow{AI} = \vec{0}$.

**Contrôle.** Le point $G$ est aux deux tiers de la médiane issue de $A$ : c’est le **centre de gravité** du triangle, déjà rencontré au collège. Le calcul vectoriel le confirme sans mesurer.

*Pour aller plus loin (★★★).* L’**isobarycentre** de $A$, $B$, $C$ est l’unique point $G$ tel que $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$ ; par Chasles, $\overrightarrow{AG} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC}\right)$. L’exemple guidé 7 montre qu’il est sur la médiane issue de $A$ ; par symétrie des rôles, il est sur les trois médianes : elles sont donc **concourantes** (exercice J4).

> **Erreur fréquente.** Écrire « $\overrightarrow{IA} = \overrightarrow{IB}$ » pour dire que $I$ est le milieu de $[AB]$. Ces deux vecteurs sont de sens **contraires** : $\overrightarrow{IA} = -\overrightarrow{IB}$. L’égalité $\overrightarrow{IA} = \overrightarrow{IB}$ imposerait $A = B$.

---

## 6. Problèmes : vecteurs en physique

En physique, une **force** est modélisée par un vecteur : sa direction et son sens indiquent comment elle agit, sa norme est son intensité (en newtons, N). Quand plusieurs forces s’exercent sur un objet, leur effet global est celui de leur **somme**, la **résultante**.

**Exemple guidé 8.** Deux élèves tirent un traîneau avec des cordes perpendiculaires : l’un exerce une force $\vec{F_1}$ de $3\,\mathrm{N}$ vers l’est, l’autre une force $\vec{F_2}$ de $4\,\mathrm{N}$ vers le nord. Déterminer l’intensité de la résultante $\vec{F} = \vec{F_1} + \vec{F_2}$.

**Réflexion.** On représente $\vec{F_1}$ par $\overrightarrow{OA}$ et $\vec{F_2}$ par $\overrightarrow{AB}$ (bout à bout) : $\vec{F} = \overrightarrow{OB}$, et le triangle $OAB$ est rectangle en $A$.

> Par Chasles, $\vec{F} = \overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$. Le triangle $OAB$ est rectangle en $A$ (est et nord sont perpendiculaires), donc, d’après Pythagore, $OB^2 = OA^2 + AB^2 = 9 + 16 = 25$ et $OB = 5$.  
> La résultante a une intensité de $5\,\mathrm{N}$, et non de $3 + 4 = 7\,\mathrm{N}$.

**Contrôle.** L’intensité de la résultante est comprise entre $4 - 3 = 1\,\mathrm{N}$ (forces opposées) et $4 + 3 = 7\,\mathrm{N}$ (forces de même sens) : $5\,\mathrm{N}$ est bien dans cet encadrement.

Le **vecteur position** d’un mobile $M$ par rapport à une origine $O$ est $\overrightarrow{OM}$. Entre deux instants, le mobile passe de $M_1$ à $M_2$ : son **vecteur déplacement** est $\overrightarrow{M_1M_2} = \overrightarrow{OM_2} - \overrightarrow{OM_1}$ (Chasles : $\overrightarrow{M_1M_2} = \overrightarrow{M_1O} + \overrightarrow{OM_2}$).

**Exemple guidé 9.** Un drone part de $O$, se déplace de $\vec{d_1}$, puis de $\vec{d_2}$, puis de $\vec{d_3} = -\left(\vec{d_1} + \vec{d_2}\right)$. Où arrive-t-il ?

> Son vecteur position final est $\vec{d_1} + \vec{d_2} + \vec{d_3} = \vec{d_1} + \vec{d_2} - \vec{d_1} - \vec{d_2} = \vec{0}$ : il revient en $O$, quel que soit le trajet.

**Contrôle.** Le dernier déplacement est l’opposé de la somme des deux premiers : il « annule » exactement le chemin parcouru, comme $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA} = \vec{0}$ dans l’exemple guidé 2.

> **Erreur fréquente.** Additionner les intensités de deux forces qui ne sont pas de même direction. Les intensités ne s’ajoutent que si les forces ont même direction et même sens ; sinon on construit la résultante (Chasles ou parallélogramme) et on calcule sa norme (Pythagore si l’angle est droit).

---

## 7. Mini-synthèse

> **À retenir.**
> - $\overrightarrow{AB}$ : direction $(AB)$, sens de $A$ vers $B$, norme $AB$. $\overrightarrow{AB} = \overrightarrow{CD} \iff ABDC$ parallélogramme.
> - $\overrightarrow{BA} = -\overrightarrow{AB}$ ; $\overrightarrow{AA} = \vec{0}$.
> - Chasles : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ ; parallélogramme $ABCD$ : $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$.
> - $k\vec{u}$ : même direction, sens selon le signe de $k$, norme $\lvert k \rvert\,\lVert \vec{u} \rVert$.
> - Colinéaires $\iff$ parallèles (ou alignés si un point est commun).
> - Base $(\vec{\imath}\,;\vec{\jmath})$ non colinéaires : $\vec{w} = x\vec{\imath} + y\vec{\jmath}$, de façon unique.
> - $I$ milieu de $[AB]$ $\iff \overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ ; $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$.

---

## 8. Exercices types

Les exercices A1 à A5, B3, C2 et D1 utilisent le quadrillage ci-dessous (un carreau pour unité de longueur ; on se déplace « en carreaux »).

![Quadrillage des exercices : points A, B, C, D, E, F, G, H placés aux nœuds ; une flèche rouge u (2 carreaux vers la droite, 1 vers le bas) et une flèche bleue v (3 carreaux vers le haut)](figures/quadrillage-exercices.svg)

Sur ce quadrillage : $B$ est à $3$ carreaux à droite et $1$ au-dessus de $A$ ; $C$ à $5$ à droite et $5$ au-dessus de $A$ ; $D$ à $3$ à droite et $1$ au-dessus de $C$ ; $E$ à $10$ à droite et $2$ au-dessus de $A$ ; $F$ à $3$ à gauche et $1$ au-dessous de $E$ ; $G$ à $1$ à droite et $4$ au-dessus de $A$ ; $H$ à $1$ à droite et $4$ au-dessus de $E$.

### A. Translation, égalité de vecteurs (★ → ★★)

**A1.** Parmi les vecteurs $\overrightarrow{AB}$, $\overrightarrow{CD}$, $\overrightarrow{EF}$, $\overrightarrow{FE}$, $\overrightarrow{GC}$, lesquels sont égaux à $\overrightarrow{AB}$ ? Lesquels sont opposés à $\overrightarrow{AB}$ ? Justifier par les déplacements.

**A2.** Démontrer que $ABEF$ et $AGHE$ sont des parallélogrammes.

**A3.** On considère la translation de vecteur $\overrightarrow{AB}$. Quelle est l’image de $C$ ? Celle de $F$ ? Quel point a pour image $D$ ?

**A4.** Décrire en carreaux l’extrémité du représentant : a) de $\vec{u}$ d’origine $A$ ; b) de $\vec{v}$ d’origine $B$ ; c) de $-\vec{u}$ d’origine $E$.

**A5.** (★★) Calculer, en carreaux, les normes $\lVert \vec{u} \rVert$, $\lVert \vec{v} \rVert$ et $\lVert \overrightarrow{AB} \rVert$. Deux vecteurs de même norme sont-ils forcément égaux ?

### B. Somme de vecteurs, Chasles (★ → ★★)

**B1.** Simplifier : a) $\overrightarrow{AB} + \overrightarrow{BC}$ ; b) $\overrightarrow{CB} + \overrightarrow{AC}$ ; c) $\overrightarrow{AB} + \overrightarrow{BA}$ ; d) $\overrightarrow{MN} + \overrightarrow{NP} + \overrightarrow{PM}$ ; e) $\overrightarrow{AB} - \overrightarrow{AC}$.

**B2.** Simplifier : a) $\overrightarrow{AB} + \overrightarrow{CD} + \overrightarrow{BC}$ ; b) $\overrightarrow{MA} - \overrightarrow{MB} + \overrightarrow{AB}$ ; c) $\overrightarrow{DA} - \overrightarrow{DB} - \overrightarrow{CD} + \overrightarrow{CB}$.

**B3.** Sur le quadrillage : a) quel vecteur de la figure est égal à $\overrightarrow{AB} + \overrightarrow{BF}$ ? b) à $\overrightarrow{AG} + \overrightarrow{GC}$ ? c) Décrire en carreaux le déplacement $\vec{u} + \vec{v}$.

**B4.** $ABCD$ est un parallélogramme de centre $O$. Simplifier : a) $\overrightarrow{AB} + \overrightarrow{AD}$ ; b) $\overrightarrow{AB} + \overrightarrow{CD}$ ; c) $\overrightarrow{OA} + \overrightarrow{OC}$ ; d) $\overrightarrow{DA} + \overrightarrow{DC}$ ; e) $\overrightarrow{AB} + \overrightarrow{BO} + \overrightarrow{OD}$.

**B5.** (★★) $ABC$ est un triangle. On construit $D$ tel que $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$ et $E$ tel que $\overrightarrow{AE} = \overrightarrow{AB} - \overrightarrow{AC}$. Quelle est la nature de $ABDC$ ? De $AEBC$ ?

### C. Produit par un réel, colinéarité (★ → ★★)

**C1.** Réduire : a) $2\vec{u} + 3\vec{u} - \vec{u}$ ; b) $3(\vec{u} + \vec{v}) - 2(\vec{u} - \vec{v})$ ; c) $\dfrac{1}{2}(4\vec{u} - 6\vec{v}) + 3\vec{v}$ ; d) $-(\vec{u} - 2\vec{v}) + 2(\vec{u} - \vec{v})$.

**C2.** Sur le quadrillage : exprimer $\overrightarrow{EF}$ en fonction de $\overrightarrow{AB}$, puis $\overrightarrow{DH}$ en fonction de $\overrightarrow{BF}$. Que peut-on en déduire pour les droites $(BF)$ et $(DH)$ ?

**C3.** $ABC$ est un triangle ; $M$ et $N$ sont tels que $\overrightarrow{AM} = 3\overrightarrow{AB}$ et $\overrightarrow{AN} = 3\overrightarrow{AC}$. Exprimer $\overrightarrow{MN}$ en fonction de $\overrightarrow{BC}$ et conclure.

**C4.** $A$ et $B$ sont deux points distincts, $C$ est tel que $\overrightarrow{AC} = -2\overrightarrow{AB}$. Les points $A$, $B$, $C$ sont-ils alignés ? Où est $C$ par rapport à $A$ et $B$ ? Que vaut $BC$ si $AB = 3\,\mathrm{cm}$ ?

**C5.** (★★) $ABCD$ est un parallélogramme, $I$ le milieu de $[AB]$, $E$ le point tel que $\overrightarrow{BE} = \overrightarrow{DA}$. Montrer que $D$, $I$, $E$ sont alignés (on pourra exprimer $\overrightarrow{DI}$ et $\overrightarrow{DE}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$).

### D. Décomposer un vecteur (★ → ★★)

**D1.** Sur le quadrillage, $\vec{\imath}$ est le déplacement « $1$ carreau vers la droite » et $\vec{\jmath}$ « $1$ carreau vers le haut ». Écrire sous la forme $x\vec{\imath} + y\vec{\jmath}$ : $\overrightarrow{AB}$, $\overrightarrow{GC}$, $\vec{u}$, $\vec{v}$, $\overrightarrow{FD}$.

**D2.** $ABCD$ est un parallélogramme, $\vec{\imath} = \overrightarrow{AB}$, $\vec{\jmath} = \overrightarrow{AD}$, $I$ le milieu de $[CD]$. Décomposer $\overrightarrow{AC}$, $\overrightarrow{BD}$, $\overrightarrow{CA}$, $\overrightarrow{AI}$ et $\overrightarrow{BI}$.

**D3.** (★★) $\vec{\imath}$ et $\vec{\jmath}$ ne sont pas colinéaires. a) $\vec{u} = 2\vec{\imath} - 3\vec{\jmath}$ et $\vec{v} = -4\vec{\imath} + 6\vec{\jmath}$ sont-ils colinéaires ? b) Et $\vec{w} = 3\vec{\imath} + \vec{\jmath}$ et $\vec{t} = 6\vec{\imath} + 3\vec{\jmath}$ ?

**D4.** (★★) $ABC$ est un triangle ; $M$ est le point de $[BC]$ tel que $\overrightarrow{BM} = \dfrac{1}{3}\overrightarrow{BC}$. Décomposer $\overrightarrow{AM}$ selon $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

### E. Milieu (★ → ★★)

**E1.** $I$ est le milieu de $[AB]$. Vrai ou faux ? a) $\overrightarrow{AI} = \overrightarrow{IB}$ ; b) $\overrightarrow{IA} = \overrightarrow{IB}$ ; c) $\overrightarrow{AB} = 2\overrightarrow{AI}$ ; d) $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ ; e) $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{BA}$.

**E2.** $I$ est le milieu de $[AB]$ et $M$ un point quelconque. Simplifier : a) $\overrightarrow{MA} + \overrightarrow{MB} - 2\overrightarrow{MI}$ ; b) $\overrightarrow{IA} + \overrightarrow{IB} + 2\overrightarrow{IM}$.

**E3.** $ABC$ est un triangle ; $I$, $J$ sont les milieux de $[BC]$ et $[CA]$. Démontrer que $\overrightarrow{IJ} = \dfrac{1}{2}\overrightarrow{BA}$. Quel théorème du collège retrouve-t-on ?

**E4.** (★★) $ABCD$ est un quadrilatère, $I$ le milieu de $[AC]$ et $J$ celui de $[BD]$. a) Démontrer que $\overrightarrow{AB} + \overrightarrow{CD} = 2\overrightarrow{IJ}$. b) En déduire que $ABCD$ est un parallélogramme si et seulement si $I = J$.

### F. Forces et déplacements (★ → ★★)

**F1.** Deux forces perpendiculaires de $6\,\mathrm{N}$ et $8\,\mathrm{N}$ s’exercent sur un même point. Quelle est l’intensité de la résultante ?

**F2.** Deux forces de même direction et de sens contraires, de $5\,\mathrm{N}$ et $3\,\mathrm{N}$, s’exercent sur un objet. Décrire la résultante.

**F3.** Dans un plan muni de deux vecteurs $\vec{\imath}$ et $\vec{\jmath}$ perpendiculaires de norme $1\,\mathrm{m}$, un mobile passe de $M_1$ tel que $\overrightarrow{OM_1} = 2\vec{\imath} + \vec{\jmath}$ à $M_2$ tel que $\overrightarrow{OM_2} = 5\vec{\imath} + 5\vec{\jmath}$. Décomposer le vecteur déplacement $\overrightarrow{M_1M_2}$ et calculer la distance parcourue en ligne droite.

**F4.** Un anneau est immobile sous l’action de trois forces : $\vec{F_1}$ de $3\,\mathrm{N}$ vers l’est, $\vec{F_2}$ de $4\,\mathrm{N}$ vers le nord et une troisième $\vec{F_3}$. Sachant qu’à l’équilibre la somme des forces est nulle, exprimer $\vec{F_3}$ et donner son intensité.

**F5.** (★★) Un palet glisse en ligne droite à vitesse constante : toutes les secondes, il subit le même déplacement $\vec{d}$. On note $M_0$ sa position initiale et $M_n$ sa position au bout de $n$ secondes. Exprimer $\overrightarrow{M_0M_3}$ et $\overrightarrow{M_0M_5}$ en fonction de $\vec{d}$ ; en déduire que $M_0$, $M_3$, $M_5$ sont alignés et que $M_3M_5 = 2\lVert \vec{d} \rVert$.

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Inès écrit : « $\overrightarrow{AB} = \overrightarrow{CD}$, donc $ABCD$ est un parallélogramme. » Corriger.

**H2.** Dans un triangle $ABC$, $AB = 3$ et $BC = 4$. Tom écrit : « $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, donc $AC = 3 + 4 = 7$. » Où est l’erreur ? Que peut-on dire de $AC$ ?

**H3.** Léa écrit : « $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{BC}$. » Corriger.

**H4.** Malik écrit : « $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires, donc $A$, $B$, $C$, $D$ sont alignés. » Corriger et donner un contre-exemple.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier. a) Si $\overrightarrow{AB} = \overrightarrow{CD}$, alors $\overrightarrow{AC} = \overrightarrow{BD}$. b) Si $\lVert \vec{u} \rVert = \lVert \vec{v} \rVert$, alors $\vec{u} = \vec{v}$. c) $\vec{u}$ et $-3\vec{u}$ sont colinéaires. d) $\overrightarrow{AB} + \overrightarrow{BA} = 0$.

**I2.** Démontrer que, pour tous points $A$, $B$, $C$, $D$ : $\overrightarrow{AB} + \overrightarrow{CD} = \overrightarrow{AD} + \overrightarrow{CB}$.

**I3.** (★★) $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. a) Démontrer que si $x\vec{u} + y\vec{v} = \vec{0}$, alors $x = y = 0$. b) Trouver $a$ et $b$ tels que $(a - 2)\vec{u} + (b + 1)\vec{v} = \vec{0}$.

**I4.** (★★★) $A$ et $B$ sont deux points distincts. Démontrer qu’il existe un unique point $P$ tel que $\overrightarrow{PA} + 2\overrightarrow{PB} = \vec{0}$, et exprimer $\overrightarrow{AP}$ en fonction de $\overrightarrow{AB}$.

**I5.** (★★) $A$ et $B$ sont deux points distincts, $I$ le milieu de $[AB]$. Déterminer les points $M$ tels que : a) $\overrightarrow{MA} + \overrightarrow{MB} = \vec{0}$ ; b) $\overrightarrow{MA} + \overrightarrow{MB} = \overrightarrow{AB}$.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** $ABCD$ est un parallélogramme. $E$ est le symétrique de $A$ par rapport à $B$ et $F$ le symétrique de $A$ par rapport à $D$. Démontrer que $C$ est le milieu de $[EF]$.

**J2.** (★★) $ABC$ est un triangle, $M$ le milieu de $[AB]$, $N$ le point tel que $\overrightarrow{AN} = \dfrac{1}{3}\overrightarrow{AC}$ et $P$ le symétrique de $C$ par rapport à $B$. Démontrer que $M$, $N$, $P$ sont alignés.

**J3.** (★★) On travaille avec deux vecteurs $\vec{\imath}$ et $\vec{\jmath}$ perpendiculaires représentant chacun une force de $1\,\mathrm{N}$. Un anneau est soumis à $\vec{F_1} = 2\vec{\imath}$ et $\vec{F_2} = 3\vec{\jmath}$. Quelle force $\vec{F_3}$ faut-il ajouter pour qu’il soit à l’équilibre ? Donner son intensité, valeur exacte puis arrondie au dixième de newton.

**J4.** (★★★) $ABC$ est un triangle, $I$, $J$, $K$ les milieux de $[BC]$, $[CA]$, $[AB]$, et $G$ le point tel que $\overrightarrow{AG} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC}\right)$. a) Démontrer que $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AI}$. b) Démontrer que $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$. c) En déduire que $\overrightarrow{BG} = \dfrac{2}{3}\overrightarrow{BJ}$ et que les trois médianes sont concourantes.

### K. Situations ouvertes et programmation (★★)

**K1.** Sur le quadrillage des exercices, une grenouille part de $A$ et ne fait que des sauts $\vec{u}$, $-\vec{u}$, $\vec{v}$ ou $-\vec{v}$. Peut-elle atteindre $H$ ? Et si elle avait le droit de faire des « fractions de saut » (des vecteurs $a\vec{u} + b\vec{v}$ avec $a$, $b$ réels) ?

**K2.** Un robot se déplace sur un quadrillage. Chaque déplacement est noté par un couple `(dx, dy)` : `dx` carreaux vers la droite (vers la gauche si `dx` est négatif) et `dy` carreaux vers le haut. Sans l’exécuter, dire ce qu’affiche le programme, et ce que représente le résultat en termes de vecteurs.

```python
def bilan(deplacements):
    x, y = 0, 0
    for (dx, dy) in deplacements:
        x = x + dx
        y = y + dy
    return (x, y)

print(bilan([(3, 1), (2, -1), (-5, 0)]))
print(bilan([(3, 1), (3, 1), (3, 1)]))
```

**K3.** On complète le programme précédent par la fonction suivante, qui reçoit deux déplacements $(a\,;b)$ et $(c\,;d)$ écrits avec des entiers.

```python
def meme_direction(a, b, c, d):
    return a * d - b * c == 0
```

a) Sans l’exécuter, que renvoient `meme_direction(2, -1, -4, 2)` et `meme_direction(3, 1, 6, 3)` ? b) Expliquer pourquoi, si $(c\,;d) = k\,(a\,;b)$, la fonction renvoie `True`. (Le chapitre 7 démontre la réciproque.)

**K4.** $A$, $B$, $C$ sont trois points non alignés. Combien existe-t-il de points $D$ tels que les quatre points $A$, $B$, $C$, $D$ soient les sommets d’un parallélogramme ? Les caractériser par des égalités de vecteurs.

---

## 10. Corrigés

### Exercices types

**A1. (modèle)**

> On décrit chaque vecteur par le déplacement qui va de son origine à son extrémité.  
> $\overrightarrow{AB}$ : $3$ à droite, $1$ vers le haut. $\overrightarrow{CD}$ : $3$ à droite, $1$ vers le haut. $\overrightarrow{FE}$ : de $F$ à $E$, $3$ à droite, $1$ vers le haut. $\overrightarrow{EF}$ : $3$ à gauche, $1$ vers le bas. $\overrightarrow{GC}$ : $4$ à droite, $1$ vers le haut.  
> Même déplacement signifie même direction, même sens et même norme : $\overrightarrow{CD} = \overrightarrow{FE} = \overrightarrow{AB}$. Le déplacement de $\overrightarrow{EF}$ est exactement inverse : $\overrightarrow{EF} = -\overrightarrow{AB}$. $\overrightarrow{GC}$ n’est ni égal ni opposé à $\overrightarrow{AB}$ (il n’a même pas la même direction).

**A2.** $\overrightarrow{AB} = \overrightarrow{FE}$ (A1), donc $ABEF$ est un parallélogramme (propriété du § 1.2 : $\overrightarrow{AB} = \overrightarrow{FE} \iff ABEF$ parallélogramme). De même $\overrightarrow{AG}$ et $\overrightarrow{EH}$ correspondent tous deux à « $1$ à droite, $4$ vers le haut », donc $\overrightarrow{AG} = \overrightarrow{EH}$ et $AGHE$ est un parallélogramme. Les points ne sont pas alignés : ce sont de vrais parallélogrammes.

**A3.** L’image de $C$ est le point $C'$ tel que $\overrightarrow{CC'} = \overrightarrow{AB}$ : c’est $D$. L’image de $F$ est $E$ (car $\overrightarrow{FE} = \overrightarrow{AB}$). Le point qui a pour image $D$ est $C$.

**A4.** a) $2$ carreaux à droite et $1$ au-dessous de $A$. b) $3$ carreaux au-dessus de $B$. c) $-\vec{u}$ va de $2$ vers la gauche et $1$ vers le haut : l’extrémité est à $2$ à gauche et $1$ au-dessus de $E$.

**A5.** Par Pythagore dans le triangle rectangle formé par le déplacement : $\lVert \vec{u} \rVert = \sqrt{2^2 + 1^2} = \sqrt{5}$, $\lVert \vec{v} \rVert = 3$, $\lVert \overrightarrow{AB} \rVert = \sqrt{3^2 + 1^2} = \sqrt{10}$. Non : $\overrightarrow{AB}$ et $\overrightarrow{EF}$ ont la même norme $\sqrt{10}$ mais sont opposés ; l’égalité exige aussi même direction et même sens.

**B1. (modèle)**

> a) Les lettres s’enchaînent : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.  
> b) On réordonne : $\overrightarrow{CB} + \overrightarrow{AC} = \overrightarrow{AC} + \overrightarrow{CB} = \overrightarrow{AB}$.  
> c) $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \vec{0}$.  
> d) $\overrightarrow{MN} + \overrightarrow{NP} + \overrightarrow{PM} = \overrightarrow{MP} + \overrightarrow{PM} = \vec{0}$.  
> e) $-\overrightarrow{AC} = \overrightarrow{CA}$, donc $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$.

**B2.** a) $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{AD}$. b) $\overrightarrow{MA} + \overrightarrow{BM} + \overrightarrow{AB} = \overrightarrow{BM} + \overrightarrow{MA} + \overrightarrow{AB} = \overrightarrow{BA} + \overrightarrow{AB} = \vec{0}$. c) $\overrightarrow{DA} + \overrightarrow{BD} + \overrightarrow{DC} + \overrightarrow{CB} = \overrightarrow{BD} + \overrightarrow{DA} + \overrightarrow{DC} + \overrightarrow{CB} = \overrightarrow{BA} + \overrightarrow{DB} = \overrightarrow{DB} + \overrightarrow{BA} = \overrightarrow{DA}$.

**B3.** a) Par Chasles, $\overrightarrow{AB} + \overrightarrow{BF} = \overrightarrow{AF}$. b) $\overrightarrow{AG} + \overrightarrow{GC} = \overrightarrow{AC}$. c) On enchaîne « $2$ à droite, $1$ vers le bas » puis « $3$ vers le haut » : $\vec{u} + \vec{v}$ est le déplacement « $2$ à droite, $2$ vers le haut ».

**B4.** a) Règle du parallélogramme : $\overrightarrow{AC}$. b) $\overrightarrow{CD} = \overrightarrow{BA}$, donc $\overrightarrow{AB} + \overrightarrow{BA} = \vec{0}$. c) $O$ est le milieu de $[AC]$ : $\overrightarrow{OA} + \overrightarrow{OC} = \vec{0}$. d) Parallélogramme $DABC$ vu depuis $D$ : $\overrightarrow{DA} + \overrightarrow{DC} = \overrightarrow{DB}$. e) Chasles : $\overrightarrow{AD}$.

**B5.** $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$ : par la règle du parallélogramme, $ABDC$ est un parallélogramme. $\overrightarrow{AE} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$ ; or $\overrightarrow{AE} = \overrightarrow{CB} \iff AEBC$ parallélogramme (propriété du § 1.2). Comme $A$, $B$, $C$ ne sont pas alignés, ce sont deux vrais parallélogrammes.

**C1. (modèle)**

> On développe puis on regroupe les termes en $\vec{u}$ et en $\vec{v}$, comme en calcul littéral.  
> a) $(2 + 3 - 1)\vec{u} = 4\vec{u}$.  
> b) $3\vec{u} + 3\vec{v} - 2\vec{u} + 2\vec{v} = \vec{u} + 5\vec{v}$.  
> c) $2\vec{u} - 3\vec{v} + 3\vec{v} = 2\vec{u}$.  
> d) $-\vec{u} + 2\vec{v} + 2\vec{u} - 2\vec{v} = \vec{u}$.

**C2.** $\overrightarrow{EF}$ : $3$ à gauche, $1$ vers le bas, donc $\overrightarrow{EF} = -\overrightarrow{AB}$. $\overrightarrow{BF}$ : $4$ à droite ; $\overrightarrow{DH}$ : $3$ à droite ; donc $\overrightarrow{DH} = \dfrac{3}{4}\overrightarrow{BF}$. Les vecteurs $\overrightarrow{BF}$ et $\overrightarrow{DH}$ sont colinéaires, donc $(BF) \parallel (DH)$.

**C3.** $\overrightarrow{MN} = \overrightarrow{MA} + \overrightarrow{AN} = -3\overrightarrow{AB} + 3\overrightarrow{AC} = 3\left(\overrightarrow{BA} + \overrightarrow{AC}\right) = 3\overrightarrow{BC}$. Donc $(MN) \parallel (BC)$ et $MN = 3BC$.

**C4.** $\overrightarrow{AC}$ et $\overrightarrow{AB}$ sont colinéaires et ont le point $A$ en commun : $A$, $B$, $C$ sont alignés. Le coefficient $-2$ est négatif : $C$ est du côté opposé à $B$ par rapport à $A$, avec $AC = 2AB$. Ainsi $A$ est entre $B$ et $C$ et $BC = AB + AC = 3 + 6 = 9\,\mathrm{cm}$.

**C5.** Avec $\vec{\imath} = \overrightarrow{AB}$ et $\vec{\jmath} = \overrightarrow{AD}$ : $\overrightarrow{DI} = \overrightarrow{DA} + \overrightarrow{AI} = -\vec{\jmath} + \dfrac{1}{2}\vec{\imath}$. $\overrightarrow{DE} = \overrightarrow{DA} + \overrightarrow{AB} + \overrightarrow{BE} = -\vec{\jmath} + \vec{\imath} - \vec{\jmath} = \vec{\imath} - 2\vec{\jmath}$. Donc $\overrightarrow{DE} = 2\overrightarrow{DI}$ : colinéaires avec le point $D$ commun, d’où $D$, $I$, $E$ alignés (et même $I$ milieu de $[DE]$).

**D1. (modèle)**

> On compte les carreaux horizontaux (coefficient de $\vec{\imath}$, négatif vers la gauche) puis verticaux (coefficient de $\vec{\jmath}$, négatif vers le bas).  
> $\overrightarrow{AB} = 3\vec{\imath} + \vec{\jmath}$ ; $\overrightarrow{GC} = 4\vec{\imath} + \vec{\jmath}$ ; $\vec{u} = 2\vec{\imath} - \vec{\jmath}$ ; $\vec{v} = 3\vec{\jmath}$ ; $\overrightarrow{FD} = \vec{\imath} + 5\vec{\jmath}$.

**D2.** $\overrightarrow{AC} = \vec{\imath} + \vec{\jmath}$ ; $\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\vec{\imath} + \vec{\jmath}$ ; $\overrightarrow{CA} = -\vec{\imath} - \vec{\jmath}$ ; $\overrightarrow{AI} = \overrightarrow{AD} + \overrightarrow{DI} = \vec{\jmath} + \dfrac{1}{2}\vec{\imath}$ (car $\overrightarrow{DC} = \overrightarrow{AB}$) ; $\overrightarrow{BI} = \overrightarrow{BA} + \overrightarrow{AI} = -\dfrac{1}{2}\vec{\imath} + \vec{\jmath}$.

**D3.** a) $\vec{v} = -2(2\vec{\imath} - 3\vec{\jmath}) = -2\vec{u}$ : colinéaires. b) S’il existait $k$ tel que $\vec{t} = k\vec{w}$, l’unicité de la décomposition donnerait $6 = 3k$ et $3 = k$, donc $k = 2$ et $k = 3$ : impossible. Ils ne sont pas colinéaires.

**D4.** $\overrightarrow{AM} = \overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{BC} = \overrightarrow{AB} + \dfrac{1}{3}\left(\overrightarrow{BA} + \overrightarrow{AC}\right) = \dfrac{2}{3}\overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{AC}$.

**E1. (modèle)**

> On revient aux caractérisations du § 5 : $I$ milieu équivaut à $\overrightarrow{AI} = \overrightarrow{IB}$, à $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$, à $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$.  
> a) Vrai. b) Faux : $\overrightarrow{IA}$ et $\overrightarrow{IB}$ sont de sens contraires, $\overrightarrow{IA} = -\overrightarrow{IB}$. c) Vrai : $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB} = 2\overrightarrow{AI}$. d) Vrai. e) Faux : $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB} = -\dfrac{1}{2}\overrightarrow{BA}$.

**E2.** a) $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$, donc l’expression vaut $\vec{0}$. b) $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$, donc l’expression vaut $2\overrightarrow{IM}$.

**E3.** $\overrightarrow{IJ} = \overrightarrow{IC} + \overrightarrow{CJ} = \dfrac{1}{2}\overrightarrow{BC} + \dfrac{1}{2}\overrightarrow{CA} = \dfrac{1}{2}\left(\overrightarrow{BC} + \overrightarrow{CA}\right) = \dfrac{1}{2}\overrightarrow{BA}$. On retrouve le théorème de la droite des milieux : $(IJ) \parallel (AB)$ et $IJ = \dfrac{1}{2}AB$.

**E4.** a) Par Chasles, $\overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AB} + \overrightarrow{BJ}$ et $\overrightarrow{IJ} = \overrightarrow{IC} + \overrightarrow{CD} + \overrightarrow{DJ}$. En additionnant : $2\overrightarrow{IJ} = \left(\overrightarrow{IA} + \overrightarrow{IC}\right) + \overrightarrow{AB} + \overrightarrow{CD} + \left(\overrightarrow{BJ} + \overrightarrow{DJ}\right)$. Les deux parenthèses sont nulles ($I$ milieu de $[AC]$, $J$ milieu de $[BD]$), d’où $\overrightarrow{AB} + \overrightarrow{CD} = 2\overrightarrow{IJ}$. b) $ABCD$ parallélogramme $\iff \overrightarrow{AB} = \overrightarrow{DC} \iff \overrightarrow{AB} + \overrightarrow{CD} = \vec{0} \iff \overrightarrow{IJ} = \vec{0} \iff I = J$ : on retrouve « les diagonales ont le même milieu ».

**F1. (modèle)**

> On représente les forces bout à bout : $\overrightarrow{OA}$ ($6\,\mathrm{N}$) puis $\overrightarrow{AB}$ ($8\,\mathrm{N}$), perpendiculaires. La résultante est $\overrightarrow{OB}$ (Chasles) et le triangle $OAB$ est rectangle en $A$.  
> Pythagore : $OB^2 = 6^2 + 8^2 = 100$, donc $OB = 10$. La résultante a une intensité de $10\,\mathrm{N}$.

**F2.** Avec $\vec{e}$ un vecteur de norme $1\,\mathrm{N}$ dans le sens de la première force, la résultante vaut $5\vec{e} - 3\vec{e} = 2\vec{e}$ : même direction, sens de la force de $5\,\mathrm{N}$, intensité $2\,\mathrm{N}$.

**F3.** $\overrightarrow{M_1M_2} = \overrightarrow{OM_2} - \overrightarrow{OM_1} = 3\vec{\imath} + 4\vec{\jmath}$. Comme $\vec{\imath}$ et $\vec{\jmath}$ sont perpendiculaires de norme $1\,\mathrm{m}$, Pythagore donne $M_1M_2 = \sqrt{3^2 + 4^2} = 5\,\mathrm{m}$.

**F4.** $\vec{F_1} + \vec{F_2} + \vec{F_3} = \vec{0}$, donc $\vec{F_3} = -\left(\vec{F_1} + \vec{F_2}\right)$ : c’est l’opposé de la résultante de l’exemple guidé 8. Son intensité vaut $5\,\mathrm{N}$ ; elle est dirigée vers le sud-ouest (sens contraire de $\vec{F_1} + \vec{F_2}$).

**F5.** $\overrightarrow{M_0M_3} = \overrightarrow{M_0M_1} + \overrightarrow{M_1M_2} + \overrightarrow{M_2M_3} = 3\vec{d}$ et de même $\overrightarrow{M_0M_5} = 5\vec{d}$. Donc $\overrightarrow{M_0M_5} = \dfrac{5}{3}\overrightarrow{M_0M_3}$ : colinéaires avec $M_0$ commun, les points sont alignés. $\overrightarrow{M_3M_5} = \overrightarrow{M_3M_0} + \overrightarrow{M_0M_5} = -3\vec{d} + 5\vec{d} = 2\vec{d}$, d’où $M_3M_5 = 2\lVert \vec{d} \rVert$.

### Exercices atypiques

**H1.** L’ordre des lettres est faux : $\overrightarrow{AB} = \overrightarrow{CD}$ équivaut à « $ABDC$ est un parallélogramme ». Dans $ABCD$, les côtés $[AB]$ et $[CD]$ seraient opposés, et il faudrait $\overrightarrow{AB} = \overrightarrow{DC}$ (même sens en parcourant $A \to B$ et $D \to C$).

**H2. (modèle)**

> La relation de Chasles porte sur les **vecteurs**, pas sur les longueurs : on n’a pas $AC = AB + BC$ en général.  
> Ce qu’on sait : par l’inégalité triangulaire, $AC \leqslant AB + BC = 7$, avec égalité seulement si $B \in [AC]$ ; et $AC \geqslant BC - AB = 1$. Sans autre information (par exemple un angle droit en $B$, qui donnerait $AC = 5$), on ne peut pas calculer $AC$.

**H3.** $-\overrightarrow{AC} = \overrightarrow{CA}$, donc $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$, l’opposé de $\overrightarrow{BC}$.

**H4.** Des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires donnent seulement $(AB) \parallel (CD)$. Contre-exemple : dans un parallélogramme $ABDC$, $\overrightarrow{AB} = \overrightarrow{CD}$ (donc colinéaires) mais $A$, $B$, $C$, $D$ ne sont pas alignés. Pour un alignement, il faut deux vecteurs ayant un point commun, comme $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

**I1. (modèle)**

> a) Vrai : $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{CD} + \overrightarrow{BC} = \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{BD}$.  
> b) Faux : contre-exemple $\vec{v} = -\vec{u}$ avec $\vec{u} \neq \vec{0}$ ; même norme, mais sens contraires.  
> c) Vrai : $-3\vec{u}$ est par définition un multiple de $\vec{u}$.  
> d) Faux tel qu’écrit : une somme de vecteurs est un **vecteur** ; on doit écrire $\overrightarrow{AB} + \overrightarrow{BA} = \vec{0}$, et non le nombre $0$.

**I2.** On insère $D$ et $B$ par Chasles : $\overrightarrow{AB} + \overrightarrow{CD} = \left(\overrightarrow{AD} + \overrightarrow{DB}\right) + \left(\overrightarrow{CB} + \overrightarrow{BD}\right) = \overrightarrow{AD} + \overrightarrow{CB} + \left(\overrightarrow{DB} + \overrightarrow{BD}\right) = \overrightarrow{AD} + \overrightarrow{CB}$.

**I3.** a) Si $x \neq 0$, alors $\vec{u} = -\dfrac{y}{x}\vec{v}$ et $\vec{u}$, $\vec{v}$ seraient colinéaires : exclu. Donc $x = 0$, puis $y\vec{v} = \vec{0}$ avec $\vec{v} \neq \vec{0}$ (un vecteur nul serait colinéaire à $\vec{u}$), donc $y = 0$. b) D’après a), $a - 2 = 0$ et $b + 1 = 0$ : $a = 2$, $b = -1$.

**I4.** Chasles en passant par $A$ : $\overrightarrow{PA} + 2\overrightarrow{PB} = \overrightarrow{PA} + 2\left(\overrightarrow{PA} + \overrightarrow{AB}\right) = 3\overrightarrow{PA} + 2\overrightarrow{AB}$. L’égalité équivaut donc à $3\overrightarrow{AP} = 2\overrightarrow{AB}$, soit $\overrightarrow{AP} = \dfrac{2}{3}\overrightarrow{AB}$. Cette égalité définit un seul point $P$ (l’image de $A$ par la translation de vecteur $\dfrac{2}{3}\overrightarrow{AB}$) : existence et unicité sont prouvées. $P$ est sur $[AB]$, deux fois plus près de $B$ que de $A$.

**I5.** On utilise $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$. a) $2\overrightarrow{MI} = \vec{0} \iff M = I$ : un seul point, le milieu. b) $2\overrightarrow{MI} = \overrightarrow{AB} \iff \overrightarrow{IM} = -\dfrac{1}{2}\overrightarrow{AB} = \overrightarrow{IA}$ (car $I$ est le milieu) $\iff M = A$. On peut contrôler : $\overrightarrow{AA} + \overrightarrow{AB} = \overrightarrow{AB}$.

**J1. (modèle)**

> On travaille dans la base $\vec{\imath} = \overrightarrow{AB}$, $\vec{\jmath} = \overrightarrow{AD}$.  
> $E$ symétrique de $A$ par rapport à $B$ : $B$ est le milieu de $[AE]$, donc $\overrightarrow{AE} = 2\vec{\imath}$. De même $\overrightarrow{AF} = 2\vec{\jmath}$. Dans le parallélogramme, $\overrightarrow{AC} = \vec{\imath} + \vec{\jmath}$.  
> Si $K$ est le milieu de $[EF]$, la propriété du milieu (avec $M = A$) donne $\overrightarrow{AK} = \dfrac{1}{2}\left(\overrightarrow{AE} + \overrightarrow{AF}\right) = \vec{\imath} + \vec{\jmath} = \overrightarrow{AC}$. Donc $K = C$ : $C$ est le milieu de $[EF]$.

**J2.** Base $\vec{\imath} = \overrightarrow{AB}$, $\vec{\jmath} = \overrightarrow{AC}$. $\overrightarrow{AM} = \dfrac{1}{2}\vec{\imath}$, $\overrightarrow{AN} = \dfrac{1}{3}\vec{\jmath}$ ; $B$ milieu de $[CP]$, donc $\overrightarrow{AP} = 2\overrightarrow{AB} - \overrightarrow{AC} = 2\vec{\imath} - \vec{\jmath}$ (propriété du milieu : $\overrightarrow{AC} + \overrightarrow{AP} = 2\overrightarrow{AB}$). Alors $\overrightarrow{MN} = -\dfrac{1}{2}\vec{\imath} + \dfrac{1}{3}\vec{\jmath}$ et $\overrightarrow{MP} = \dfrac{3}{2}\vec{\imath} - \vec{\jmath} = -3\overrightarrow{MN}$. Colinéaires avec $M$ commun : $M$, $N$, $P$ sont alignés.

**J3.** Équilibre : $\vec{F_3} = -\left(\vec{F_1} + \vec{F_2}\right) = -2\vec{\imath} - 3\vec{\jmath}$. Son intensité est celle de $\vec{F_1} + \vec{F_2}$ ; par Pythagore (forces perpendiculaires), $\sqrt{2^2 + 3^2} = \sqrt{13} \approx 3{,}6\,\mathrm{N}$.

**J4.** a) Propriété du milieu ($I$ milieu de $[BC]$, avec $M = A$) : $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$, donc $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AI}$. b) $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \overrightarrow{GA} + \left(\overrightarrow{GA} + \overrightarrow{AB}\right) + \left(\overrightarrow{GA} + \overrightarrow{AC}\right) = 3\overrightarrow{GA} + \overrightarrow{AB} + \overrightarrow{AC} = -3\overrightarrow{AG} + 3\overrightarrow{AG} = \vec{0}$. c) En insérant $B$ : $\vec{0} = \left(\overrightarrow{GB} + \overrightarrow{BA}\right) + \overrightarrow{GB} + \left(\overrightarrow{GB} + \overrightarrow{BC}\right)$, donc $3\overrightarrow{BG} = \overrightarrow{BA} + \overrightarrow{BC} = 2\overrightarrow{BJ}$ ($J$ milieu de $[AC]$), soit $\overrightarrow{BG} = \dfrac{2}{3}\overrightarrow{BJ}$. De même $\overrightarrow{CG} = \dfrac{2}{3}\overrightarrow{CK}$. Le point $G$ est donc sur les médianes $(AI)$, $(BJ)$ et $(CK)$ : elles sont concourantes en $G$.

**K1. (modèle)**

> Le déplacement de $A$ à $H$ est « $11$ à droite, $6$ vers le haut ». Avec $a$ sauts $\vec{u}$ (comptés négativement pour $-\vec{u}$) et $b$ sauts $\vec{v}$, la grenouille se déplace de $2a$ carreaux horizontalement (seul $\vec{u}$ déplace horizontalement) et de $-a + 3b$ verticalement.  
> Il faudrait $2a = 11$ : impossible avec $a$ entier ($11$ est impair). La grenouille ne peut pas atteindre $H$.  
> Avec des réels : $a = \dfrac{11}{2}$, puis $-\dfrac{11}{2} + 3b = 6$, soit $b = \dfrac{23}{6}$. On a $\overrightarrow{AH} = \dfrac{11}{2}\vec{u} + \dfrac{23}{6}\vec{v}$, décomposition unique puisque $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires.

**K2.** Le programme additionne les déplacements un par un (accumulateurs `x` et `y`). Premier appel : $x = 3 + 2 - 5 = 0$ et $y = 1 - 1 + 0 = 0$, il affiche `(0, 0)` : la somme des trois vecteurs est nulle, le robot revient à son point de départ. Second appel : `(9, 3)`, c’est le déplacement $3\vec{w}$ où $\vec{w}$ est « $3$ à droite, $1$ vers le haut ». La fonction calcule la **somme** des vecteurs déplacement (Chasles).

**K3.** a) $2 \times 2 - (-1) \times (-4) = 4 - 4 = 0$ : `True` (en effet $(-4\,;2) = -2\,(2\,;-1)$). $3 \times 3 - 1 \times 6 = 3 \neq 0$ : `False`. b) Si $c = ka$ et $d = kb$, alors $ad - bc = a \times kb - b \times ka = 0$ : la fonction renvoie `True`. Les entiers évitent les erreurs d’arrondi de la machine sur le test `== 0`.

**K4.** Trois points $D$ conviennent, selon la diagonale choisie : $\overrightarrow{AD} = \overrightarrow{BC}$ (parallélogramme $ADCB$, soit $ABCD$ lu dans l’autre sens), $\overrightarrow{BD} = \overrightarrow{AC}$ (parallélogramme $BDCA$, soit $ABDC$) et $\overrightarrow{AD} = \overrightarrow{CB}$ (parallélogramme $ADBC$, soit $ACBD$). Ils sont distincts : ce sont les sommets du triangle dont $ABC$ est le triangle des milieux.

---

## 11. Liens avec les autres chapitres

- **Chapitre 7** (vecteurs et coordonnées) : la décomposition $x\vec{\imath} + y\vec{\jmath}$ devient les coordonnées $\begin{pmatrix} x \\ y \end{pmatrix}$ ; la colinéarité se teste par le déterminant (programme K3).
- **Chapitre 8** (droites) : un vecteur directeur d’une droite ; alignement de trois points.
- **Chapitre 5** (équations) : l’unicité de la décomposition ramène un problème de vecteurs à des équations sur les coefficients (I3).
- **Physique-chimie** : forces, résultante, équilibre ; vecteurs position, déplacement, vitesse.
- **Chapitre 17** (logique) : équivalences du § 5, contre-exemples (I1, H4), raisonnement par l’absurde dans la démonstration d’unicité.

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Vecteurs égaux | même déplacement ; $\overrightarrow{AB} = \overrightarrow{CD} \iff ABDC$ parallélogramme | quadrillage : $\overrightarrow{AB} = \overrightarrow{FE}$ | série A |
| Simplifier une somme | $-\overrightarrow{XY} = \overrightarrow{YX}$, réordonner, Chasles | $\overrightarrow{MA} - \overrightarrow{MB} = \overrightarrow{BA}$ | série B |
| Parallélisme, alignement | exprimer, puis montrer $\vec{v} = k\vec{u}$ | $\overrightarrow{DE} = 2\overrightarrow{BC}$ | série C |
| Décomposer | Chasles vers des vecteurs de base | $\overrightarrow{AI} = \vec{\imath} + \dfrac{1}{2}\vec{\jmath}$ | série D |
| Milieu | $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ ; $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$ | $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$ | série E |
| Forces | somme vectorielle, norme par Pythagore si angle droit | $3\,\mathrm{N}$ et $4\,\mathrm{N}$ perpendiculaires : $5\,\mathrm{N}$ | série F |

**Pièges à éviter :** $\overrightarrow{AB} = \overrightarrow{CD}$ donne $ABDC$ et non $ABCD$ ; additionner des longueurs au lieu des vecteurs ; $\overrightarrow{IA} = \overrightarrow{IB}$ pour un milieu ; conclure à un alignement sans point commun ; écrire $0$ au lieu de $\vec{0}$.

---

*Version v0.1 — chapitre 6 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 9 exemples guidés, démonstrations (vecteurs égaux et parallélogramme, règle du parallélogramme, alignement, unicité de la décomposition, caractérisation du milieu), 2 compléments ★★★ (barycentre, isobarycentre), 8 figures SVG (générateur `outils/figures/gen-06-vecteurs.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-06.py`.*
