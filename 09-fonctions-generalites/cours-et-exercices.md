# Fonctions : définitions et représentations

> Compendium seconde — chapitre 9, partie « Fonctions » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une fonction associe à chaque nombre $x$ d’un ensemble **un seul** nombre $f(x)$ ; on la décrit par une formule, un tableau ou une courbe, et l’on passe de l’un à l’autre pour calculer des images, trouver des antécédents et résoudre des équations ou inéquations, par le calcul ou graphiquement.

À la fin de ce chapitre, je sais :

1. Calculer une image, chercher un antécédent, et utiliser le vocabulaire et les notations $f : x \mapsto f(x)$, $u(n)$.
2. Déterminer l’ensemble de définition d’une fonction (contexte ou formule), sous forme d’intervalle ou de réunion d’intervalles.
3. Savoir si un point appartient à une courbe et lire des coordonnées sur une courbe.
4. Résoudre graphiquement $f(x) = k$, $f(x) < k$, $f(x) = g(x)$, $f(x) < g(x)$.
5. Modéliser une situation (géométrie, temps, économie) par une fonction.

> **Prérequis.** Collège : notion de fonction, image, antécédent, fonctions linéaires et affines. Chapitre 1 : intervalles, réunion. Chapitre 5 : équations, produit nul. Chapitre 8 : droites $y = mx + p$.

---

## 1. Fonction, image, antécédent

> **Définitions.** Soit $D$ un ensemble de réels (souvent un intervalle).
> - Une **fonction** $f$ définie sur $D$ associe à chaque réel $x$ de $D$ **un unique** réel, noté $f(x)$. On écrit $f : x \mapsto f(x)$.
> - $f(x)$ est l’**image** de $x$ par $f$ ; $x$ est **un antécédent** de $f(x)$.
> - Quand la variable est un entier naturel $n$ (rang, nombre de mois…), on note souvent la fonction $u$ et l’image $u(n)$.

![Une fonction vue comme une machine : un nombre x entre, un unique nombre f(x) sort ; par exemple, pour f(x) = x² − 2x − 3, −1 donne 0](figures/machine-fonction.svg)

Un nombre a **une seule** image, mais peut avoir zéro, un ou plusieurs antécédents.

**Exemple guidé 1.** $f(x) = x^2 - 2x - 3$. a) Calculer les images de $-1$, de $4$ et de $\dfrac{1}{2}$. b) Chercher les antécédents de $-3$, puis de $-5$.

**Réflexion.** Une image se **calcule** (on remplace $x$) ; un antécédent se **cherche** (on résout une équation $f(x) = k$).

> a) $f(-1) = 1 + 2 - 3 = 0$ ; $f(4) = 16 - 8 - 3 = 5$ ; $f\left(\dfrac{1}{2}\right) = \dfrac{1}{4} - 1 - 3 = -\dfrac{15}{4}$.  
> b) $f(x) = -3 \iff x^2 - 2x = 0 \iff x(x - 2) = 0 \iff x = 0$ ou $x = 2$ (produit nul). $-3$ a deux antécédents, $0$ et $2$.  
> $f(x) = -5 \iff x^2 - 2x + 2 = 0 \iff (x - 1)^2 + 1 = 0$. Or $(x - 1)^2 + 1 \geqslant 1 > 0$ : aucune solution, $-5$ n’a pas d’antécédent.

**Contrôle.** b) $f(0) = -3$ et $f(2) = 4 - 4 - 3 = -3$ ✓. On peut aussi écrire $f(x) = (x - 1)^2 - 4$ : toutes les images sont supérieures ou égales à $-4$, donc $-5$ ne peut pas être atteint.

> **Erreur fréquente.** Confondre image et antécédent. « L’antécédent de $2$ par $f : x \mapsto 3x - 1$ » ne se calcule pas par $f(2) = 5$ : on résout $3x - 1 = 2$, d’où $x = 1$. L’image de $2$, elle, vaut $5$.

> **Erreur fréquente.** Remplacer $x$ sans parenthèses : $f(-1) = -1^2 - 2 \times -1 - 3$ conduit à des erreurs de signe. On écrit $f(-1) = (-1)^2 - 2 \times (-1) - 3$.

---

## 2. Ensemble de définition

> **Définition.** L’**ensemble de définition** $D_f$ d’une fonction $f$ est l’ensemble des réels qui ont une image par $f$. Il est imposé :
> - soit par le **contexte** (une longueur est positive, un temps aussi, un nombre d’objets est entier…) ;
> - soit par la **formule** : on ne divise pas par $0$, on ne prend pas la racine carrée d’un nombre strictement négatif.

**Exemple guidé 2.** Déterminer l’ensemble de définition : a) $g(x) = \dfrac{3}{x + 1}$ ; b) $h(x) = \sqrt{2x - 6}$ ; c) l’aire $A(x)$ d’un rectangle de périmètre $20$ et de largeur $x$.

> a) $g(x)$ existe si et seulement si $x + 1 \neq 0$, soit $x \neq -1$. $D_g = \left]-\infty\,;-1\right[ \cup \left]-1\,;+\infty\right[$, que l’on note aussi $\mathbb{R} \setminus \{-1\}$.  
> b) $h(x)$ existe si et seulement si $2x - 6 \geqslant 0$, soit $x \geqslant 3$. $D_h = \left[3\,;+\infty\right[$.  
> c) Largeur et longueur $10 - x$ doivent être strictement positives : $x > 0$ et $x < 10$. $D_A = \left]0\,;10\right[$, et $A(x) = x(10 - x)$.

**Contrôle.** a) $g(-1)$ demanderait $\dfrac{3}{0}$ : impossible ✓. b) $h(3) = \sqrt{0} = 0$ existe, donc $3$ est inclus (crochet fermé) ✓.

> **Erreur fréquente.** Écrire $D_g = \left]-\infty\,;-1\right] \cup \left[-1\,;+\infty\right[$ : cette réunion est $\mathbb{R}$ tout entier. La valeur interdite doit être **exclue des deux côtés** : crochets ouverts en $-1$.

---

## 3. Courbe représentative

> **Définition.** Dans un repère, la **courbe représentative** $\mathscr{C}_f$ de $f$ est l’ensemble des points de coordonnées $(x\,;f(x))$, pour $x \in D_f$. On dit que $\mathscr{C}_f$ a pour **équation** $y = f(x)$.
>
> **Propriété.** $M(a\,;b) \in \mathscr{C}_f \iff a \in D_f$ et $b = f(a)$.

Comme chaque $x$ n’a qu’une image, une droite verticale coupe une courbe de fonction **au plus une fois** : c’est le « test des verticales ».

![Trois courbes et une verticale en pointillés : une parabole et un demi-cercle sont coupés au plus une fois, ce sont des courbes de fonctions ; un cercle est coupé deux fois, ce n’en est pas une](figures/test-verticales.svg)

**Exemple guidé 3.** $f(x) = x^2 - 2x - 3$. Les points $A(2\,;-3)$ et $B(-2\,;3)$ sont-ils sur $\mathscr{C}_f$ ? Déterminer les points d’intersection de $\mathscr{C}_f$ avec les axes.

> $f(2) = -3$ : $A \in \mathscr{C}_f$. $f(-2) = 4 + 4 - 3 = 5 \neq 3$ : $B \notin \mathscr{C}_f$.  
> Axe des ordonnées ($x = 0$) : $f(0) = -3$, point $(0\,;-3)$.  
> Axe des abscisses ($y = 0$) : $x^2 - 2x - 3 = 0 \iff (x + 1)(x - 3) = 0$ (on développe pour contrôler : $x^2 - 3x + x - 3$ ✓), donc $x = -1$ ou $x = 3$ : points $(-1\,;0)$ et $(3\,;0)$.

**Contrôle.** Sur la figure ci-dessous, la courbe coupe bien l’axe des abscisses en $-1$ et $3$, et l’axe des ordonnées en $-3$.

![Courbe de f(x) = x² − 2x − 3 sur l’intervalle de −2 à 4 ; lecture de l’image f(4) = 5 en vert ; lecture des antécédents de −3, qui sont 0 et 2, sur la droite y = −3 en rouge](figures/courbe-image-antecedent.svg)

> **Méthode — Lire sur une courbe.**
> - **Image de $a$ :** on part de $a$ sur l’axe des abscisses, on monte (ou descend) jusqu’à la courbe, puis on lit l’ordonnée.
> - **Antécédents de $k$ :** on trace la droite horizontale $y = k$ ; les abscisses de ses points d’intersection avec la courbe sont les antécédents.
> - Une lecture graphique est **approchée** ; si une formule est connue, on confirme par le calcul.

---

## 4. Résolutions graphiques

> **Propriété.** Soient $f$ et $g$ deux fonctions définies sur $D$, de courbes $\mathscr{C}_f$ et $\mathscr{C}_g$.
> - Les solutions de $f(x) = k$ sont les abscisses des points de $\mathscr{C}_f$ d’ordonnée $k$.
> - Les solutions de $f(x) < k$ sont les abscisses des points de $\mathscr{C}_f$ situés **strictement au-dessous** de la droite $y = k$.
> - Les solutions de $f(x) = g(x)$ sont les abscisses des points d’intersection de $\mathscr{C}_f$ et $\mathscr{C}_g$.
> - Les solutions de $f(x) < g(x)$ sont les abscisses des points où $\mathscr{C}_f$ est strictement au-dessous de $\mathscr{C}_g$.

![Courbe de f(x) = x² − 2x − 3 et droite y = x + 1 ; f(x) < 0 sur l’intervalle ouvert de −1 à 3, en rouge sur l’axe ; la courbe et la droite se coupent aux points d’abscisses −1 et 4](figures/resolution-graphique.svg)

**Exemple guidé 4.** Avec $f(x) = x^2 - 2x - 3$ sur $[-2\,;4]$ (figure ci-dessus) : résoudre graphiquement a) $f(x) < 0$ ; b) $f(x) \geqslant -3$.

> a) La courbe est strictement au-dessous de l’axe des abscisses entre $-1$ et $3$ (exclus, car en ces points $f(x) = 0$) : $S = \left]-1\,;3\right[$.  
> b) La courbe est sur ou au-dessus de la droite $y = -3$ pour $x$ de $-2$ à $0$ et de $2$ à $4$ : $S = [-2\,;0] \cup [2\,;4]$.

**Contrôle.** b) On confirme par le calcul : $f(x) + 3 = x(x - 2)$, positif quand $x$ et $x - 2$ ont le même signe, c’est-à-dire $x \leqslant 0$ ou $x \geqslant 2$ (chapitre 11, tableaux de signes) ✓.

> **Erreur fréquente.** Répondre par des ordonnées : pour $f(x) < 0$, écrire « $S = [-4\,;0[$ » (les valeurs de $f(x)$ sous l’axe). Les solutions d’une équation ou inéquation en $x$ sont des **abscisses** : on les lit sur l’axe horizontal.

**Exemple guidé 5.** Avec $g(x) = x + 1$ : résoudre graphiquement $f(x) = g(x)$ et $f(x) < g(x)$, puis confirmer par le calcul.

> Les courbes se coupent aux points d’abscisses $-1$ et $4$ : $f(x) = g(x)$ a pour solutions $-1$ et $4$. Entre ces deux abscisses, la parabole est sous la droite : $f(x) < g(x)$ pour $x \in \left]-1\,;4\right[$.  
> Calcul : $f(x) = g(x) \iff x^2 - 3x - 4 = 0 \iff (x + 1)(x - 4) = 0 \iff x = -1$ ou $x = 4$.

**Contrôle.** $f(4) = 5 = g(4)$ et $f(-1) = 0 = g(-1)$ ✓. Pour $x = 0$, dans l’intervalle trouvé : $f(0) = -3 < 1 = g(0)$, cohérent avec la lecture.

---

## 5. Modéliser une situation

> **Méthode — Modéliser par une fonction.**
> 1. Choisir la **variable** (ce qui varie librement) et préciser son unité.
> 2. Exprimer la grandeur étudiée en fonction de cette variable : formule $f(x)$.
> 3. Déterminer l’ensemble de définition **imposé par le contexte**.
> 4. Répondre à la question par le calcul, un tableau ou la courbe, puis par une phrase avec unité.

**Exemple guidé 6.** Un rectangle a pour périmètre $20\,\mathrm{cm}$ ; on note $x$ sa largeur. Exprimer son aire $A(x)$, calculer $A(3)$, et lire sur la courbe la largeur qui donne l’aire maximale.

> Longueur : $\dfrac{20}{2} - x = 10 - x$. Aire : $A(x) = x(10 - x)$, pour $x \in \left]0\,;10\right[$.  
> $A(3) = 3 \times 7 = 21\,\mathrm{cm}^2$.  
> La courbe monte jusqu’à $x = 5$, où $A(5) = 25$, puis descend : l’aire est maximale pour le carré de côté $5\,\mathrm{cm}$.

![Courbe de l’aire A(x) = x(10 − x) d’un rectangle de périmètre 20 : elle passe par (3 ; 21) et culmine à 25 pour x = 5, le carré](figures/aire-rectangle.svg)

**Contrôle.** Le maximum lu se démontre : $25 - A(x) = x^2 - 10x + 25 = (x - 5)^2 \geqslant 0$, donc $A(x) \leqslant 25$ pour tout $x$, avec égalité pour $x = 5$ (chapitre 10).

**Exemple guidé 7.** On lance une balle verticalement ; sa hauteur, en mètres, au bout de $t$ secondes est $h(t) = -5t^2 + 20t$. Quand retombe-t-elle au sol ? À quels instants est-elle à $15\,\mathrm{m}$ ?

> Au sol : $h(t) = 0 \iff 5t(4 - t) = 0 \iff t = 0$ ou $t = 4$. Elle part à $t = 0$ et retombe à $t = 4\,\mathrm{s}$ ; le modèle est valable pour $t \in [0\,;4]$.  
> $h(t) = 15 \iff -5t^2 + 20t - 15 = 0 \iff t^2 - 4t + 3 = 0 \iff (t - 1)(t - 3) = 0$. Elle est à $15\,\mathrm{m}$ à $t = 1\,\mathrm{s}$ (en montant) et à $t = 3\,\mathrm{s}$ (en descendant).

**Contrôle.** $h(1) = -5 + 20 = 15$ ✓ et $h(3) = -45 + 60 = 15$ ✓. La symétrie des deux instants autour de $t = 2$ est cohérente : la balle met autant de temps à monter qu’à redescendre.

*Passerelle vers la première (★★★, hors programme de seconde).* Certains phénomènes sont **discrets** : la variable est un entier $n$. Avec des carreaux, on construit des motifs en T : la barre du haut compte $2n + 1$ carreaux et le pied $n$ carreaux, soit $u(n) = 3n + 1$ carreaux. Le tableau des valeurs $(n\,;u(n))$ est $(1\,;4)$, $(2\,;7)$, $(3\,;10)$ : on passe de $u(n)$ à $u(n + 1)$ en **ajoutant $3$**, et les points du nuage sont alignés. De même, une épargne de $150$ € à laquelle on ajoute $20$ € par mois vaut $u(n) = 150 + 20n$ après $n$ mois. En première, ces fonctions de l’entier $n$ s’appellent des **suites arithmétiques** ; les programmes de première les notent d’abord $u(n)$, avant la notation $u_n$.

![Motifs en T pour n = 1, 2, 3 : 4, 7 puis 10 carreaux ; on ajoute 3 carreaux à chaque étape, u(n) = 3n + 1](figures/motif-en-T.svg)

---

## 6. Mini-synthèse

> **À retenir.**
> - Une fonction associe à chaque $x$ de $D_f$ **une seule** image $f(x)$ ; un nombre peut avoir $0$, $1$ ou plusieurs antécédents.
> - Image : on calcule $f(a)$. Antécédents de $k$ : on résout $f(x) = k$.
> - $D_f$ : contexte, dénominateur non nul, nombre sous une racine positif ou nul.
> - $M(a\,;b) \in \mathscr{C}_f \iff a \in D_f$ et $b = f(a)$.
> - Résolution graphique : on lit des **abscisses** ; $f(x) < g(x)$ là où $\mathscr{C}_f$ est sous $\mathscr{C}_g$.

---

## 7. Exercices types

Les exercices de la série D utilisent la courbe de la fonction $h$ ci-dessous, définie sur $[-3\,;5]$ et formée de segments ; ceux de la série E utilisent la figure du § 4 ($f(x) = x^2 - 2x - 3$ sur $[-2\,;4]$ et $g(x) = x + 1$).

![Courbe de la fonction h définie sur l’intervalle de −3 à 5, formée de segments joignant les points (−3 ; 2), (−1 ; 4), (1 ; 0), (3 ; −2) et (5 ; 2)](figures/courbe-exercices.svg)

### A. Images et antécédents (★ → ★★)

**A1.** $f(x) = 3x^2 - 5$. Calculer les images de $0$, $-2$, $\dfrac{1}{3}$ et $\sqrt{2}$.

**A2.** $g(x) = \dfrac{2x - 1}{x + 3}$. Calculer $g(0)$, $g(1)$ et $g(-1)$. Chercher le ou les antécédents de $0$.

**A3.** $f(x) = 2x + 7$. Chercher les antécédents de $1$ et de $0$.

**A4.** Compléter le tableau de valeurs de $f(x) = x^2 - 4x$ pour $x = -1, 0, 1, 2, 3, 4$. Quels nombres du tableau ont deux antécédents dans le tableau ?

**A5.** (★★) $f(x) = x^2$. Chercher les antécédents de $9$, de $0$, de $-4$ et de $5$.

### B. Ensembles de définition (★ → ★★)

**B1.** Déterminer l’ensemble de définition : a) $f(x) = 5x - 1$ ; b) $g(x) = \dfrac{1}{x - 4}$ ; c) $h(x) = \sqrt{x + 3}$ ; d) $k(x) = \dfrac{1}{x^2}$.

**B2.** Un rectangle a pour périmètre $20\,\mathrm{m}$ et pour largeur $x$. Quel est l’ensemble de définition de la fonction qui à $x$ associe la longueur ?

**B3.** Écrire comme réunion d’intervalles l’ensemble de définition de $f(x) = \dfrac{1}{x^2 - 4}$.

**B4.** Déterminer l’ensemble de définition de $f(x) = \sqrt{6 - 2x}$.

**B5.** (★★) Déterminer l’ensemble de définition de $f(x) = \dfrac{\sqrt{x}}{x - 1}$.

### C. Courbes et points (★ → ★★)

**C1.** $f(x) = x^2 - 3x + 1$. Les points $A(2\,;-1)$, $B(-1\,;3)$, $C(0\,;1)$ sont-ils sur $\mathscr{C}_f$ ?

**C2.** $f(x) = \dfrac{1}{x + 1}$. Donner le point de $\mathscr{C}_f$ d’abscisse $3$, puis le point de $\mathscr{C}_f$ d’ordonnée $2$.

**C3.** Parmi les trois courbes de la figure du § 3 (test des verticales), lesquelles représentent une fonction ? Justifier avec une phrase.

**C4.** Déterminer les points d’intersection de la courbe de $f(x) = x^2 - x - 6$ avec les axes du repère.

**C5.** (★★) $f(x) = 2x^2 - 4$. Déterminer les points de $\mathscr{C}_f$ d’ordonnée $4$.

### D. Lectures graphiques (★ → ★★)

**D1.** Lire $h(-2)$, $h(0)$, $h(2)$, $h(4)$. Quelle est la plus grande valeur prise par $h$ ? La plus petite ?

**D2.** Lire les antécédents par $h$ de $0$, de $2$, de $4$, de $5$ et de $-1$.

**D3.** Résoudre graphiquement : a) $h(x) > 0$ ; b) $h(x) \leqslant 2$.

**D4.** (★★) Selon la valeur du réel $k$, combien l’équation $h(x) = k$ a-t-elle de solutions ?

### E. Résolutions graphiques et confirmation (★ → ★★)

**E1.** Résoudre graphiquement $f(x) = g(x)$.

**E2.** Résoudre graphiquement $f(x) < g(x)$, puis $f(x) \geqslant g(x)$ sur $[-2\,;4]$.

**E3.** Vérifier que $f(x) - g(x) = (x + 1)(x - 4)$ et retrouver par le calcul les solutions de E1.

**E4.** Résoudre graphiquement $f(x) \geqslant 0$ sur $[-2\,;4]$.

**E5.** (★★) Combien de solutions ont les équations $f(x) = -4$ et $f(x) = -5$ ? Confirmer en écrivant $f(x) = (x - 1)^2 - 4$.

### F. Modélisation (★ → ★★)

**F1.** Pour le rectangle de l’exemple guidé 6, calculer $A(2)$, $A(5)$, $A(8)$. Que remarque-t-on pour $A(2)$ et $A(8)$ ? Expliquer.

**F2.** Avec $h(t) = -5t^2 + 20t$ (exemple guidé 7), calculer $h(2)$ et $h(0{,}5)$. À quel instant la balle est-elle à $20\,\mathrm{m}$ ?

**F3.** Une entreprise a des coûts fixes de $200$ € par jour et un coût de $0{,}50$ € par objet fabriqué. Exprimer le coût $C(q)$ pour $q$ objets ; préciser l’ensemble de définition ; calculer $C(100)$ et le nombre d’objets pour un coût de $450$ €.

**F4.** (★★) Dans une feuille carrée de $20\,\mathrm{cm}$ de côté, on découpe aux quatre coins un carré de côté $x$, puis on relève les bords pour former une boîte sans couvercle. a) Exprimer le volume $V(x)$ et donner son ensemble de définition. b) Calculer $V(2)$, $V(3)$, $V(4)$, $V(5)$. Quelle valeur entière de $x$ donne le plus grand volume ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Pour $f(x) = 3x - 1$, Ambre écrit : « l’antécédent de $2$ est $5$ ». Corriger.

**H2.** Pour $g(x) = \dfrac{1}{x - 3}$, Louis écrit : « $D_g = \mathbb{R} \setminus \{0\}$, car on ne divise pas par $0$ ». Corriger.

**H3.** Avec la figure du § 4, Jade résout $f(x) < 0$ et écrit $S = [-4\,;0[$. Corriger.

**H4.** Pour $f(x) = x^2$, Nils écrit $f(a + 1) = a^2 + 1$. Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier. a) Un nombre peut avoir plusieurs antécédents. b) Un nombre peut avoir plusieurs images. c) Tout réel a un antécédent par $x \mapsto x^2$. d) $0$ a une image par $x \mapsto \dfrac{1}{x}$.

**I2.** (★★) $f(x) = x^2 - 4x + 1$. Démontrer que, pour tout réel $t$, $f(2 + t) = f(2 - t)$. Interpréter graphiquement.

**I3.** (★★) $f$ est une fonction affine, $f(x) = mx + p$, telle que $f(1) = 3$ et $f(3) = 7$. Déterminer $m$ et $p$.

**I4.** (★★) $f(x) = x^2 + 2x - 3$. Démontrer que $f(x) = (x + 1)^2 - 4$. En déduire que $-5$ n’a pas d’antécédent, et que $-4$ en a exactement un.

**I5.** (★★★) Le cercle de centre $O$ et de rayon $1$ est-il la courbe d’une fonction ? Démontrer que le demi-cercle supérieur est la courbe de $x \mapsto \sqrt{1 - x^2}$ et préciser son ensemble de définition.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Avec $40\,\mathrm{m}$ de grillage, on clôture un enclos rectangulaire adossé à un mur (le mur forme un côté et n’est pas grillagé). On note $x$ la largeur (côtés perpendiculaires au mur). a) Exprimer l’aire $A(x)$ et donner son ensemble de définition. b) Calculer $A(10)$. c) Pour quelles valeurs de $x$ l’aire vaut-elle $150\,\mathrm{m}^2$ ?

**J2.** (★★) Forfait A : $10$ € par mois et $0{,}50$ € par gigaoctet ; forfait B : $20$ € par mois et $0{,}10$ € par gigaoctet. On note $x$ le nombre de gigaoctets consommés. Exprimer les prix $a(x)$ et $b(x)$ ; pour quelles consommations le forfait A est-il strictement moins cher ?

**J3.** (★★) $ABCD$ est un rectangle avec $AB = 8$ et $BC = 6$ ; $M$ est un point de $[AB]$ et $AM = x$. a) Exprimer en fonction de $x$ l’aire du triangle $AMD$, puis l’aire $f(x)$ du quadrilatère $MBCD$. b) Pour quelle valeur de $x$ l’aire de $MBCD$ est-elle le double de celle de $AMD$ ?

**J4.** (★★★) On reprend les motifs en T de la passerelle : $u(n) = 3n + 1$. a) Combien de carreaux pour le motif $n = 10$ ? b) Quel motif compte $100$ carreaux ? c) Un motif peut-il compter exactement $50$ carreaux ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, écrire ce qu’affiche ce programme. À quoi sert-il ?

```python
def f(x):
    return x ** 2 - 2 * x - 3

for x in range(-2, 5):
    print(x, f(x))
```

**K2.** Sans l’exécuter, que fait ce programme et qu’affiche-t-il (avec la fonction `f` de K1) ?

```python
for k in range(-4, 9):
    x = k / 2
    if f(x) == 0:
        print(x)
```

**K3.** Proposer une fonction $f$ définie sur $[0\,;4]$ dont la courbe passe par $(0\,;1)$, $(2\,;3)$ et $(4\,;1)$, et telle que l’équation $f(x) = 2$ ait exactement deux solutions. (Plusieurs réponses sont possibles.)

**K4.** Sans l’exécuter, qu’affiche ce programme ? Quel problème résout-il ?

```python
u = 150
n = 0
while u < 500:
    u = u + 20
    n = n + 1
print(n, u)
```

---

## 9. Corrigés

### Exercices types

**A1. (modèle)**

> On remplace $x$ par chaque nombre, entre parenthèses.  
> $f(0) = 3 \times 0^2 - 5 = -5$ ; $f(-2) = 3 \times (-2)^2 - 5 = 12 - 5 = 7$ ; $f\left(\dfrac{1}{3}\right) = 3 \times \dfrac{1}{9} - 5 = \dfrac{1}{3} - 5 = -\dfrac{14}{3}$ ; $f\left(\sqrt{2}\right) = 3 \times 2 - 5 = 1$.

**A2.** $g(0) = -\dfrac{1}{3}$ ; $g(1) = \dfrac{1}{4}$ ; $g(-1) = \dfrac{-3}{2} = -\dfrac{3}{2}$. Un quotient est nul si et seulement si son numérateur est nul (et le dénominateur non nul) : $2x - 1 = 0$, $x = \dfrac{1}{2}$ (et $\dfrac{1}{2} + 3 \neq 0$). L’antécédent de $0$ est $\dfrac{1}{2}$.

**A3.** $2x + 7 = 1 \iff x = -3$ ; $2x + 7 = 0 \iff x = -\dfrac{7}{2}$.

**A4.** $f(-1) = 5$, $f(0) = 0$, $f(1) = -3$, $f(2) = -4$, $f(3) = -3$, $f(4) = 0$. Les nombres $0$ (antécédents $0$ et $4$) et $-3$ (antécédents $1$ et $3$) ont deux antécédents dans le tableau.

**A5.** $x^2 = 9 \iff x = -3$ ou $x = 3$ ; $x^2 = 0 \iff x = 0$ ; $x^2 = -4$ n’a pas de solution (un carré est positif) ; $x^2 = 5 \iff x = -\sqrt{5}$ ou $x = \sqrt{5}$ (chapitre 5).

**B1. (modèle)**

> a) Aucune division, aucune racine : $D_f = \mathbb{R}$.  
> b) $x - 4 \neq 0 \iff x \neq 4$ : $D_g = \left]-\infty\,;4\right[ \cup \left]4\,;+\infty\right[$.  
> c) $x + 3 \geqslant 0 \iff x \geqslant -3$ : $D_h = \left[-3\,;+\infty\right[$.  
> d) $x^2 \neq 0 \iff x \neq 0$ : $D_k = \left]-\infty\,;0\right[ \cup \left]0\,;+\infty\right[$.

**B2.** Longueur $10 - x$ ; largeur et longueur strictement positives : $0 < x < 10$, ensemble $\left]0\,;10\right[$. (Si l’on impose de plus que la largeur soit inférieure ou égale à la longueur, $x \leqslant 5$.)

**B3.** $x^2 - 4 = 0 \iff x = -2$ ou $x = 2$. $D_f = \left]-\infty\,;-2\right[ \cup \left]-2\,;2\right[ \cup \left]2\,;+\infty\right[$.

**B4.** $6 - 2x \geqslant 0 \iff -2x \geqslant -6 \iff x \leqslant 3$ (on divise par $-2 < 0$, le sens change). $D_f = \left]-\infty\,;3\right]$.

**B5.** Il faut $x \geqslant 0$ (racine) et $x \neq 1$ (dénominateur) : $D_f = \left[0\,;1\right[ \cup \left]1\,;+\infty\right[$.

**C1. (modèle)**

> On calcule l’image de l’abscisse et on la compare à l’ordonnée.  
> $f(2) = 4 - 6 + 1 = -1$ : $A \in \mathscr{C}_f$. $f(-1) = 1 + 3 + 1 = 5 \neq 3$ : $B \notin \mathscr{C}_f$. $f(0) = 1$ : $C \in \mathscr{C}_f$.

**C2.** $f(3) = \dfrac{1}{4}$ : point $\left(3\,;\dfrac{1}{4}\right)$. $\dfrac{1}{x + 1} = 2 \iff x + 1 = \dfrac{1}{2} \iff x = -\dfrac{1}{2}$ (avec $x \neq -1$) : point $\left(-\dfrac{1}{2}\,;2\right)$.

**C3.** La parabole et le demi-cercle : chaque droite verticale les coupe au plus une fois, chaque abscisse a au plus une image. Le cercle n’est pas la courbe d’une fonction : certaines verticales le coupent en deux points, une même abscisse aurait deux « images ».

**C4.** Axe des ordonnées : $f(0) = -6$, point $(0\,;-6)$. Axe des abscisses : $x^2 - x - 6 = (x - 3)(x + 2)$ (on développe : $x^2 + 2x - 3x - 6$ ✓) ; produit nul : $(-2\,;0)$ et $(3\,;0)$.

**C5.** $2x^2 - 4 = 4 \iff x^2 = 4 \iff x = -2$ ou $x = 2$ : points $(-2\,;4)$ et $(2\,;4)$.

**D1. (modèle)**

> On part de l’abscisse, on rejoint la courbe verticalement, on lit l’ordonnée. Les segments passent par des nœuds du quadrillage, la lecture est exacte.  
> $h(-2) = 3$ (milieu du segment de $(-3\,;2)$ à $(-1\,;4)$) ; $h(0) = 2$ ; $h(2) = -1$ ; $h(4) = 0$.  
> La plus grande valeur est $4$ (atteinte en $-1$), la plus petite $-2$ (atteinte en $3$).

**D2.** $0$ : antécédents $1$ et $4$. $2$ : antécédents $-3$, $0$ et $5$. $4$ : un seul, $-1$. $5$ : aucun (la courbe ne dépasse pas $4$). $-1$ : $2$ et $3{,}5$ (sur le segment de $(3\,;-2)$ à $(5\,;2)$, $h$ augmente de $2$ par unité, donc $h(3{,}5) = -1$).

**D3.** a) La courbe est strictement au-dessus de l’axe des abscisses pour $x \in \left[-3\,;1\right[ \cup \left]4\,;5\right]$. b) La courbe est sur ou sous la droite $y = 2$ en $x = -3$, puis de $x = 0$ à $x = 5$ : $S = \{-3\} \cup [0\,;5]$. (Entre $-3$ et $0$, exclus, la courbe est au-dessus de $y = 2$.)

**D4.** On fait « glisser » la droite horizontale $y = k$. $k < -2$ ou $k > 4$ : aucune solution. $k = -2$ ou $k = 4$ : une solution. $-2 < k < 2$ : deux solutions. $k = 2$ : trois solutions ($-3$, $0$, $5$). $2 < k < 4$ : deux solutions.

**E1. (modèle)**

> On repère les points d’intersection de la parabole et de la droite, puis on lit leurs **abscisses**.  
> Ils ont pour abscisses $-1$ et $4$ : l’équation $f(x) = g(x)$ a deux solutions, $-1$ et $4$.

**E2.** Entre $-1$ et $4$, la parabole est sous la droite : $f(x) < g(x)$ pour $x \in \left]-1\,;4\right[$. Sur $[-2\,;4]$, $f(x) \geqslant g(x)$ pour $x \in [-2\,;-1] \cup \{4\}$.

**E3.** $f(x) - g(x) = x^2 - 3x - 4$ et $(x + 1)(x - 4) = x^2 - 4x + x - 4 = x^2 - 3x - 4$ ✓. $f(x) = g(x) \iff (x + 1)(x - 4) = 0 \iff x = -1$ ou $x = 4$.

**E4.** La courbe est sur ou au-dessus de l’axe des abscisses de $-2$ à $-1$ et de $3$ à $4$ : $S = [-2\,;-1] \cup [3\,;4]$.

**E5.** Le point le plus bas de la courbe est $(1\,;-4)$ : $f(x) = -4$ a une solution, $x = 1$, et $f(x) = -5$ n’en a aucune. Confirmation : $(x - 1)^2 - 4 = x^2 - 2x - 3$ ✓ ; $f(x) = -4 \iff (x - 1)^2 = 0 \iff x = 1$ ; $f(x) = -5 \iff (x - 1)^2 = -1$, impossible.

**F1. (modèle)**

> $A(2) = 2 \times 8 = 16$, $A(5) = 25$, $A(8) = 8 \times 2 = 16$.  
> $A(2) = A(8)$ : un rectangle de largeur $2$ et de longueur $8$ est le même que celui de largeur $8$ et de longueur $2$, tourné d’un quart de tour. En général $A(10 - x) = (10 - x) \times x = A(x)$.

**F2.** $h(2) = -20 + 40 = 20$ ; $h(0{,}5) = -1{,}25 + 10 = 8{,}75$. $h(t) = 20 \iff -5t^2 + 20t - 20 = 0 \iff t^2 - 4t + 4 = 0 \iff (t - 2)^2 = 0 \iff t = 2$ : un seul instant, $t = 2\,\mathrm{s}$, le sommet de la trajectoire.

**F3.** $C(q) = 200 + 0{,}5q$, pour $q$ entier naturel (on ne fabrique pas une fraction d’objet). $C(100) = 250$ €. $200 + 0{,}5q = 450 \iff q = 500$ objets.

**F4.** a) Le fond est un carré de côté $20 - 2x$ et la hauteur vaut $x$ : $V(x) = x(20 - 2x)^2$, pour $x \in \left]0\,;10\right[$. b) $V(2) = 2 \times 16^2 = 512$ ; $V(3) = 3 \times 14^2 = 588$ ; $V(4) = 4 \times 12^2 = 576$ ; $V(5) = 5 \times 10^2 = 500$ (en $\mathrm{cm}^3$). Parmi ces entiers, $x = 3$ donne le plus grand volume ; le vrai maximum se cherche au chapitre 10 (il est un peu au-dessus de $3$).

### Exercices atypiques

**H1.** Ambre a calculé l’**image** de $2$ ($f(2) = 5$). Un antécédent de $2$ est une solution de $3x - 1 = 2$ : $x = 1$. Contrôle : $f(1) = 2$ ✓.

**H2. (modèle)**

> On ne divise pas par $0$, mais le nombre qui ne doit pas être nul est le **dénominateur** $x - 3$, pas $x$.  
> $x - 3 \neq 0 \iff x \neq 3$, donc $D_g = \mathbb{R} \setminus \{3\} = \left]-\infty\,;3\right[ \cup \left]3\,;+\infty\right[$. D’ailleurs $g(0) = -\dfrac{1}{3}$ existe.

**H3.** Jade a lu les **ordonnées** des points sous l’axe. Les solutions d’une inéquation en $x$ sont des abscisses : la courbe est sous l’axe pour $x$ entre $-1$ et $3$ exclus, $S = \left]-1\,;3\right[$.

**H4.** On remplace $x$ par $(a + 1)$ tout entier : $f(a + 1) = (a + 1)^2 = a^2 + 2a + 1$ (identité remarquable). Contre-exemple à l’écriture de Nils : pour $a = 1$, $f(2) = 4$, alors que $a^2 + 1 = 2$.

**I1. (modèle)**

> a) Vrai : pour $f(x) = x^2$, $9$ a deux antécédents, $-3$ et $3$.  
> b) Faux : par définition d’une fonction, chaque nombre de l’ensemble de définition a **une seule** image.  
> c) Faux : $-1$ n’a pas d’antécédent, car un carré est positif ou nul.  
> d) Faux : $\dfrac{1}{0}$ n’existe pas ; $0$ n’est pas dans l’ensemble de définition.

**I2.** $f(2 + t) = (2 + t)^2 - 4(2 + t) + 1 = 4 + 4t + t^2 - 8 - 4t + 1 = t^2 - 3$ et $f(2 - t) = 4 - 4t + t^2 - 8 + 4t + 1 = t^2 - 3$. Égalité pour tout $t$ : deux points de la courbe d’abscisses symétriques par rapport à $2$ ont la même ordonnée ; la courbe est symétrique par rapport à la droite verticale $x = 2$.

**I3.** $m + p = 3$ et $3m + p = 7$. En soustrayant : $2m = 4$, $m = 2$, puis $p = 1$. $f(x) = 2x + 1$ ; contrôle : $f(3) = 7$ ✓.

**I4.** $(x + 1)^2 - 4 = x^2 + 2x + 1 - 4 = x^2 + 2x - 3$ ✓. Comme $(x + 1)^2 \geqslant 0$, on a $f(x) \geqslant -4$ pour tout $x$ : $-5$ n’est jamais atteint. $f(x) = -4 \iff (x + 1)^2 = 0 \iff x = -1$ : un seul antécédent.

**I5.** Le cercle n’est pas une courbe de fonction : la verticale $x = 0$ le coupe en $(0\,;1)$ et $(0\,;-1)$. Un point $M(x\,;y)$ est sur le cercle si et seulement si $OM = 1$, soit $x^2 + y^2 = 1$. Sur le demi-cercle supérieur, $y \geqslant 0$, donc $y = \sqrt{1 - x^2}$ (le seul nombre positif dont le carré vaut $1 - x^2$). Il faut $1 - x^2 \geqslant 0$, soit $x \in [-1\,;1]$ : c’est l’ensemble de définition.

**J1. (modèle)**

> a) Les deux côtés perpendiculaires au mur mesurent $x$, le côté parallèle $40 - 2x$. $A(x) = x(40 - 2x)$, avec $x > 0$ et $40 - 2x > 0$ : $D = \left]0\,;20\right[$.  
> b) $A(10) = 10 \times 20 = 200\,\mathrm{m}^2$.  
> c) $x(40 - 2x) = 150 \iff -2x^2 + 40x - 150 = 0 \iff x^2 - 20x + 75 = 0 \iff (x - 5)(x - 15) = 0$ (on développe : $x^2 - 15x - 5x + 75$ ✓). Donc $x = 5$ ou $x = 15$, toutes deux dans $D$ : enclos $5 \times 30$ ou $15 \times 10$.

**J2.** $a(x) = 10 + 0{,}5x$ et $b(x) = 20 + 0{,}1x$, pour $x \geqslant 0$. $a(x) < b(x) \iff 0{,}4x < 10 \iff x < 25$. Le forfait A est strictement moins cher pour une consommation inférieure à $25$ gigaoctets (à $25$, les deux coûtent $22{,}50$ €).

**J3.** a) Le triangle $AMD$ est rectangle en $A$ : aire $\dfrac{x \times 6}{2} = 3x$. Le rectangle a pour aire $48$, donc $f(x) = 48 - 3x$, pour $x \in [0\,;8]$. b) $48 - 3x = 2 \times 3x \iff 48 = 9x \iff x = \dfrac{16}{3}$, qui est bien dans $[0\,;8]$.

**J4.** a) $u(10) = 31$. b) $3n + 1 = 100 \iff n = 33$ : le motif $n = 33$. c) $3n + 1 = 50 \iff n = \dfrac{49}{3}$, qui n’est pas un entier : aucun motif ne compte $50$ carreaux.

**K1. (modèle)**

> La boucle prend les entiers $x$ de $-2$ à $4$ (la borne $5$ est exclue) et affiche $x$ et $f(x)$ : `-2 5`, `-1 0`, `0 -3`, `1 -4`, `2 -3`, `3 0`, `4 5`.  
> Le programme dresse un **tableau de valeurs** de $f$ ; ce sont les points à placer pour tracer la courbe du § 4.

**K2.** $k$ va de $-4$ à $8$, donc $x = \dfrac{k}{2}$ va de $-2$ à $4$ par pas de $0{,}5$. Le programme affiche les valeurs de ce tableau qui annulent $f$ : `-1.0` puis `3.0`. Il cherche les antécédents de $0$ par balayage ; il ne trouverait pas une solution qui ne serait pas un multiple de $0{,}5$ (le test `== 0` ne sert qu’avec des valeurs exactes en machine).

**K3.** Une réponse : $f(x) = 3 - \dfrac{(x - 2)^2}{2}$. On vérifie $f(0) = 3 - 2 = 1$, $f(2) = 3$, $f(4) = 1$. $f(x) = 2 \iff (x - 2)^2 = 2 \iff x = 2 - \sqrt{2}$ ou $x = 2 + \sqrt{2}$, deux solutions dans $[0\,;4]$. Autre réponse : la fonction affine par morceaux joignant $(0\,;1)$, $(2\,;3)$, $(4\,;1)$, pour laquelle $f(x) = 2$ en $x = 1$ et $x = 3$.

**K4.** Le programme ajoute $20$ à `u` et $1$ à `n` tant que `u` est strictement inférieur à $500$. Après $17$ tours, `u` vaut $490 < 500$ ; après $18$ tours, $510$ : la boucle s’arrête et affiche `18 510`. Il répond à la question : « au bout de combien de mois l’épargne $150 + 20n$ atteint-elle $500$ € ? » (on vérifie : $150 + 20n \geqslant 500 \iff n \geqslant 17{,}5$, et $n$ est entier).

---

## 10. Liens avec les autres chapitres

- **Chapitre 5** (équations, inéquations) : chercher un antécédent, c’est résoudre $f(x) = k$ ; les résolutions graphiques se confirment par le calcul.
- **Chapitre 10** (variations) : lire où une courbe monte ou descend, trouver un maximum (aire du rectangle, boîte F4).
- **Chapitre 11** (fonctions affines, signes) : courbes droites ; signe d’un produit pour résoudre $f(x) > 0$.
- **Chapitre 12** (fonctions de référence) : carré, inverse, racine carrée, dont les ensembles de définition apparaissent ici.
- **Chapitre 18** (Python) : tableaux de valeurs, balayage, boucle `while` (K1, K2, K4).

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Image | remplacer $x$, avec parenthèses | $f(x) = x^2 - 2x - 3$ : $f(-1) = 0$ | série A |
| Antécédent | résoudre $f(x) = k$ | antécédents de $-3$ : $0$ et $2$ | A2, A5 |
| Ensemble de définition | contexte ; dénominateur $\neq 0$ ; racine d’un positif | $\dfrac{3}{x + 1}$ : $\mathbb{R} \setminus \{-1\}$ | série B |
| Point sur une courbe | comparer $f(a)$ et $b$ | $f(2) = -3$ : $(2\,;-3) \in \mathscr{C}_f$ | série C |
| Résolution graphique | droite $y = k$ ou seconde courbe ; lire les abscisses | $f(x) < 0$ : $\left]-1\,;3\right[$ | séries D, E |
| Modéliser | variable, formule, domaine, réponse avec unité | $A(x) = x(10 - x)$, $x \in \left]0\,;10\right[$ | série F |

**Pièges à éviter :** confondre image et antécédent ; oublier les parenthèses en remplaçant ; inclure une valeur interdite ; répondre par des ordonnées ; croire qu’une lecture graphique est exacte sans la confirmer.

---

*Version v0.1 — chapitre 9 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 1 passerelle vers la première (phénomène discret u(n), motif en T, épargne), 7 figures SVG (générateur `outils/figures/gen-09-fonctions.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-09.py`. Aucune démonstration n’est imposée par le programme pour ce chapitre ; les contrôles par le calcul jouent ce rôle.*
