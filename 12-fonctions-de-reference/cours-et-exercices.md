# Fonctions de référence

> Compendium seconde — chapitre 12, partie « Fonctions » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** cinq fonctions — carré, inverse, valeur absolue, racine carrée, cube — servent de **modèles** : on connaît par cœur leur courbe et leurs variations, et l’on s’en sert pour résoudre $x^2 = k$, $\dfrac{1}{x} < k$, $|x - a| \leqslant r$…, pour comparer des nombres sans calculatrice et pour encadrer.

À la fin de ce chapitre, je sais :

1. Tracer à main levée les courbes des cinq fonctions de référence et donner leur ensemble de définition, leurs variations et leur signe.
2. Démontrer les variations des fonctions carré et inverse.
3. Résoudre $x^2 = k$, $x^2 < k$, $x^2 > k$, $\dfrac{1}{x} = k$, $\sqrt{x} = k$, $x^3 = k$, $|x - a| = r$, $|x - a| \leqslant r$.
4. Comparer $f(a)$ et $f(b)$, et encadrer $f(x)$, en utilisant le sens de variation sur un intervalle.
5. Démontrer la position relative des courbes $y = x$ et $y = x^2$ pour $x \geqslant 0$.

> **Prérequis.** Chapitre 1 : intervalles, valeur absolue et distance. Chapitre 2 : racines carrées. Chapitre 3 : factoriser, $a^2 - b^2$. Chapitre 10 : sens de variation, tableau de variations. Chapitre 11 : tableaux de signes.

---

## 1. La fonction carré

> **Définition et propriétés.** La fonction **carré** est définie sur $\mathbb{R}$ par $f(x) = x^2$.
> - Pour tout réel $x$, $x^2 \geqslant 0$, et $x^2 = 0 \iff x = 0$.
> - $(-x)^2 = x^2$ : deux nombres opposés ont le même carré. La courbe, une **parabole** de sommet $O$, est **symétrique par rapport à l’axe des ordonnées**.

![Courbe de la fonction carré y = x², parabole symétrique par rapport à l’axe des ordonnées, de sommet O ; les points (−2 ; 4) et (2 ; 4), (−3 ; 9) et (3 ; 9) sont symétriques](figures/carre.svg)

> **Propriété (démonstration exigible).** La fonction carré est strictement **décroissante** sur $\left]-\infty\,;0\right]$ et strictement **croissante** sur $[0\,;+\infty[$.
>
> | $x$ | $-\infty$ |  | $0$ |  | $+\infty$ |
> |---|---|---|---|---|---|
> | $x^2$ |  | $\searrow$ | $0$ | $\nearrow$ |  |
>
> *Démonstration.* Soient $a < b$. On étudie le signe de $b^2 - a^2 = (b - a)(b + a)$, où $b - a > 0$.  
> Sur $[0\,;+\infty[$ : $0 \leqslant a < b$, donc $a + b > 0$. Le produit est strictement positif : $a^2 < b^2$. L’ordre est conservé : la fonction est strictement croissante.  
> Sur $\left]-\infty\,;0\right]$ : $a < b \leqslant 0$, donc $a + b < 0$. Le produit est strictement négatif : $a^2 > b^2$. L’ordre est inversé : la fonction est strictement décroissante.

> **Propriété (équations et inéquations).** Soit $k$ un réel.
> - Si $k < 0$, $x^2 = k$ n’a **aucune** solution ; si $k = 0$, une seule, $0$ ; si $k > 0$, **deux** : $\sqrt{k}$ et $-\sqrt{k}$.
> - Pour $k > 0$ : $x^2 < k \iff -\sqrt{k} < x < \sqrt{k}$ ; $x^2 > k \iff x < -\sqrt{k}$ ou $x > \sqrt{k}$.
>
> *Démonstration (cas $k > 0$).* $x^2 - k = \left(x - \sqrt{k}\right)\left(x + \sqrt{k}\right)$ : ce produit s’annule en $\pm\sqrt{k}$ et, d’après le tableau de signes (chapitre 11), il est négatif entre ces deux valeurs, positif à l’extérieur.

![Résolution graphique de x² < 4 : la parabole est sous la droite y = 4 pour x strictement compris entre −2 et 2 ; la solution est l’intervalle ouvert de −2 à 2, en vert sur l’axe des abscisses](figures/carre-inequation.svg)

**Exemple guidé 1.** Résoudre dans $\mathbb{R}$ : a) $x^2 = 7$ ; b) $x^2 = -3$ ; c) $x^2 \leqslant 5$ ; d) $x^2 > 9$.

**Réflexion.** On regarde le signe de $k$, puis on pense aux **deux** racines opposées.

> a) $7 > 0$ : $S = \left\{-\sqrt{7}\,;\sqrt{7}\right\}$.  
> b) Un carré n’est jamais strictement négatif : $S = \varnothing$.  
> c) $x^2 \leqslant 5 \iff -\sqrt{5} \leqslant x \leqslant \sqrt{5}$ : $S = \left[-\sqrt{5}\,;\sqrt{5}\right]$.  
> d) $x^2 > 9 \iff x < -3$ ou $x > 3$ : $S = \left]-\infty\,;-3\right[ \cup \left]3\,;+\infty\right[$.

**Contrôle.** Sur la parabole, la droite $y = 9$ coupe la courbe en $-3$ et $3$, et la courbe est au-dessus de cette droite à l’extérieur.

> **Erreur fréquente.** Écrire $x^2 = 9 \iff x = 3$ : on oublie $-3$. Et $x^2 < 9 \iff x < 3$ est faux : $x = -5$ vérifie $x < 3$ mais $(-5)^2 = 25$.

---

## 2. La fonction inverse

> **Définition et propriétés.** La fonction **inverse** est définie sur $\mathbb{R}^* = \left]-\infty\,;0\right[ \cup \left]0\,;+\infty\right[$ par $f(x) = \dfrac{1}{x}$ ($0$ n’a pas d’inverse).
> - $\dfrac{1}{x}$ a le signe de $x$.
> - $\dfrac{1}{-x} = -\dfrac{1}{x}$ : la courbe, une **hyperbole**, est **symétrique par rapport à l’origine** $O$.

![Courbe de la fonction inverse y = 1/x : une hyperbole en deux branches, l’une pour x > 0, l’autre pour x < 0, symétriques par rapport à l’origine ; elle ne coupe aucun des deux axes](figures/inverse.svg)

> **Propriété (démonstration exigible).** La fonction inverse est strictement **décroissante** sur $\left]-\infty\,;0\right[$ et strictement **décroissante** sur $\left]0\,;+\infty\right[$.
>
> | $x$ | $-\infty$ |  | $0$ |  | $+\infty$ |
> |---|---|---|---|---|---|
> | $\dfrac{1}{x}$ |  | $\searrow$ | $\Vert$ | $\searrow$ |  |
>
> *Démonstration.* Soient $a < b$, **dans le même intervalle** ($\left]-\infty\,;0\right[$ ou $\left]0\,;+\infty\right[$). On étudie $\dfrac{1}{b} - \dfrac{1}{a} = \dfrac{a - b}{ab}$.  
> Le numérateur $a - b$ est strictement négatif. Comme $a$ et $b$ ont le même signe, $ab > 0$. Le quotient est strictement négatif : $\dfrac{1}{b} < \dfrac{1}{a}$. L’ordre est inversé : la fonction est strictement décroissante sur chacun des deux intervalles.

> **Erreur fréquente.** Dire « la fonction inverse est décroissante sur $\mathbb{R}^*$ ». C’est faux : $-1 < 1$ et pourtant $\dfrac{1}{-1} = -1 < 1 = \dfrac{1}{1}$. La démonstration exige $ab > 0$, donc $a$ et $b$ du même côté de $0$.

> **Propriété.** Pour $k \neq 0$, $\dfrac{1}{x} = k \iff x = \dfrac{1}{k}$. L’équation $\dfrac{1}{x} = 0$ n’a pas de solution.

**Exemple guidé 2.** a) Résoudre $\dfrac{1}{x} = -4$. b) Résoudre $\dfrac{1}{x} \geqslant 2$ dans $\mathbb{R}^*$.

**Réflexion.** Pour b), on sépare les deux branches : pour $x < 0$, $\dfrac{1}{x}$ est négatif ; pour $x > 0$, on utilise la décroissance.

> a) $x = \dfrac{1}{-4} = -\dfrac{1}{4}$.  
> b) Si $x < 0$, $\dfrac{1}{x} < 0 < 2$ : aucune solution.  
> Si $x > 0$ : $2 = \dfrac{1}{1/2}$ et la fonction inverse est strictement décroissante sur $\left]0\,;+\infty\right[$, donc $\dfrac{1}{x} \geqslant \dfrac{1}{1/2} \iff x \leqslant \dfrac{1}{2}$.  
> $S = \left]0\,;\dfrac{1}{2}\right]$.

**Contrôle.** Par le chapitre 11 : $\dfrac{1}{x} - 2 = \dfrac{1 - 2x}{x} \geqslant 0$ ; le tableau de signes donne le même intervalle.

---

## 3. La fonction valeur absolue

*Rappel (chapitre 1).* $|x|$ est la **distance** entre $x$ et $0$ ; $|x - a|$ est la distance entre $x$ et $a$.

> **Définition.** La fonction **valeur absolue** est définie sur $\mathbb{R}$ par $f(x) = |x|$, avec $|x| = x$ si $x \geqslant 0$ et $|x| = -x$ si $x < 0$.
> - $|x| \geqslant 0$ ; $|-x| = |x|$ : la courbe est symétrique par rapport à l’axe des ordonnées.
> - Elle est décroissante sur $\left]-\infty\,;0\right]$ (où elle vaut $-x$, affine de coefficient $-1$) et croissante sur $[0\,;+\infty[$ (où elle vaut $x$). Son minimum est $0$, atteint en $0$.

![Courbe de la fonction valeur absolue y = |x| : deux demi-droites formant un V de sommet O, y = −x pour x négatif et y = x pour x positif ; symétrique par rapport à l’axe des ordonnées](figures/valeur-absolue.svg)

> **Propriété.** Soient $a$ un réel et $r > 0$.
> - $|x - a| = r \iff x = a - r$ ou $x = a + r$.
> - $|x - a| \leqslant r \iff a - r \leqslant x \leqslant a + r$, soit $x \in [a - r\,;a + r]$.

**Exemple guidé 3.** Résoudre : a) $|x - 3| \leqslant 2$ ; b) $|x + 1| = 4$.

**Réflexion.** On lit une **distance** : $|x + 1| = |x - (-1)|$ est la distance de $x$ à $-1$.

> a) La distance de $x$ à $3$ est au plus $2$ : $x \in [3 - 2\,;3 + 2] = [1\,;5]$.  
> b) La distance de $x$ à $-1$ vaut $4$ : $x = -1 - 4 = -5$ ou $x = -1 + 4 = 3$. $S = \{-5\,;3\}$.

> **Erreur fréquente.** Lire $|x + 1|$ comme la distance de $x$ à $1$. Il faut écrire $x + 1 = x - (-1)$ : le centre est $-1$.

---

## 4. Les fonctions racine carrée et cube

> **Définition et propriétés.**
> - La fonction **racine carrée** est définie sur $[0\,;+\infty[$ par $f(x) = \sqrt{x}$ ; elle est strictement **croissante** sur $[0\,;+\infty[$ et $\sqrt{x} \geqslant 0$.
> - La fonction **cube** est définie sur $\mathbb{R}$ par $f(x) = x^3$ ; elle est strictement **croissante** sur $\mathbb{R}$, $x^3$ a le signe de $x$, et $(-x)^3 = -x^3$ : la courbe est symétrique par rapport à $O$.

![Courbe de la fonction racine carrée y = √x, définie pour x positif ou nul : elle part de O et monte de plus en plus lentement, en passant par (1 ; 1), (4 ; 2) et (9 ; 3)](figures/racine-carree.svg)

![Courbe de la fonction cube y = x³ : elle monte sur tout son domaine, passe par (−2 ; −8), O, (1 ; 1) et (2 ; 8), et elle est symétrique par rapport à l’origine](figures/cube.svg)

> **Propriété.**
> - Si $k \geqslant 0$, $\sqrt{x} = k \iff x = k^2$ ; si $k < 0$, $\sqrt{x} = k$ n’a pas de solution.
> - Pour tout réel $k$, l’équation $x^3 = k$ a **une seule** solution (la courbe, strictement croissante, coupe une fois chaque droite horizontale).

**Exemple guidé 4.** Résoudre : a) $\sqrt{x} = 3$ ; b) $\sqrt{x} \leqslant 2$ ; c) $x^3 = -8$ ; d) $x^3 > 27$.

**Réflexion.** Les deux fonctions sont croissantes : on compare les antécédents dans le même sens que les images.

> a) $x = 3^2 = 9$.  
> b) $2 = \sqrt{4}$ et la racine est croissante sur $[0\,;+\infty[$ : $\sqrt{x} \leqslant \sqrt{4} \iff 0 \leqslant x \leqslant 4$. $S = [0\,;4]$ (sans oublier $x \geqslant 0$).  
> c) $(-2)^3 = -8$, et c’est la seule solution : $x = -2$.  
> d) $27 = 3^3$ et la fonction cube est strictement croissante : $x^3 > 3^3 \iff x > 3$. $S = \left]3\,;+\infty\right[$.

> **Erreur fréquente.** Résoudre $\sqrt{x} \leqslant 2$ par $x \leqslant 4$ : les négatifs ne sont pas dans l’ensemble de définition. La solution est $[0\,;4]$.

---

## 5. Positions relatives de $y = x$ et $y = x^2$

> **Propriété (démonstration exigible).** Pour $x \geqslant 0$ :
> - si $0 \leqslant x \leqslant 1$, alors $x^2 \leqslant x$ : la parabole est **sous** la droite $y = x$ ;
> - si $x \geqslant 1$, alors $x^2 \geqslant x$ : la parabole est **au-dessus**.
>
> Les deux courbes se coupent en $(0\,;0)$ et $(1\,;1)$.
>
> *Démonstration.* On étudie le signe de la différence : $x^2 - x = x(x - 1)$. Pour $x \geqslant 0$, le facteur $x$ est positif ou nul ; le signe de la différence est donc celui de $x - 1$ (ou nul en $0$). Si $0 \leqslant x \leqslant 1$, $x - 1 \leqslant 0$ et $x^2 - x \leqslant 0$ ; si $x \geqslant 1$, $x - 1 \geqslant 0$ et $x^2 - x \geqslant 0$. Égalité si et seulement si $x = 0$ ou $x = 1$.

![Positions relatives sur l’intervalle de 0 à 2 : entre 0 et 1, la courbe de x² est sous la droite y = x, elle-même sous la courbe de √x ; les trois se croisent en (1 ; 1) ; après 1, l’ordre s’inverse](figures/positions-x-x2.svg)

> **Méthode — Position relative de deux courbes $y = f(x)$ et $y = g(x)$.** Étudier le **signe de la différence** $f(x) - g(x)$ (factoriser, tableau de signes) : là où elle est positive, $\mathscr{C}_f$ est au-dessus de $\mathscr{C}_g$.

*Pour aller plus loin (★★★).* On compare aussi $\sqrt{x}$ et $x$ pour $x \geqslant 0$ : $x - \sqrt{x} = \sqrt{x}\left(\sqrt{x} - 1\right)$, du signe de $\sqrt{x} - 1$, donc négatif sur $[0\,;1]$ et positif sur $[1\,;+\infty[$. Ainsi, sur $[0\,;1]$ : $x^2 \leqslant x \leqslant \sqrt{x}$, et sur $[1\,;+\infty[$ : $\sqrt{x} \leqslant x \leqslant x^2$. Les courbes de la racine carrée et du carré sur $\mathbb{R}^+$ sont **symétriques par rapport à la droite $y = x$** : le point $(a\,;a^2)$ de l’une correspond au point $(a^2\,;a)$ de l’autre, car $\sqrt{a^2} = a$ pour $a \geqslant 0$.

**Exemple guidé 5.** Sans calculatrice, ranger $0{,}3$, $0{,}3^2$ et $\sqrt{0{,}3}$ dans l’ordre croissant.

**Réflexion.** $0{,}3$ est entre $0$ et $1$ : on applique la comparaison précédente.

> Pour $x \in [0\,;1]$, $x^2 \leqslant x \leqslant \sqrt{x}$. Donc $0{,}3^2 < 0{,}3 < \sqrt{0{,}3}$ (inégalités strictes car $0{,}3 \neq 0$ et $0{,}3 \neq 1$).

**Contrôle.** $0{,}3^2 = 0{,}09$ et $\sqrt{0{,}3} > 0{,}5$ car $0{,}5^2 = 0{,}25 < 0{,}3$ : l’ordre est confirmé.

---

## 6. Comparer et encadrer

> **Méthode — Comparer $f(a)$ et $f(b)$ sans calculer.**
> 1. Vérifier que $a$ et $b$ sont dans un **même intervalle** où $f$ est monotone.
> 2. Comparer $a$ et $b$.
> 3. Conclure : même ordre si $f$ est croissante, ordre inversé si elle est décroissante.

> **Méthode — Encadrer $f(x)$ quand $x \in [a\,;b]$.** Dresser le tableau de variations de $f$ **sur $[a\,;b]$** et lire le minimum et le maximum. Si $f$ change de sens dans l’intervalle, les bornes ne sont pas forcément $f(a)$ et $f(b)$.

**Exemple guidé 6.** Comparer sans calculatrice : a) $(-2{,}5)^2$ et $(-1{,}7)^2$ ; b) $\dfrac{1}{\pi}$ et $\dfrac{1}{3}$ ; c) $(-3)^2$ et $2^2$.

**Réflexion.** On repère l’intervalle et le sens de variation.

> a) $-2{,}5 < -1{,}7 \leqslant 0$ et le carré est décroissant sur $\left]-\infty\,;0\right]$ : $(-2{,}5)^2 > (-1{,}7)^2$.  
> b) $0 < 3 < \pi$ et l’inverse est décroissante sur $\left]0\,;+\infty\right[$ : $\dfrac{1}{\pi} < \dfrac{1}{3}$.  
> c) $-3$ et $2$ ne sont pas dans un même intervalle de monotonie. On utilise la symétrie : $(-3)^2 = 3^2$, et $0 \leqslant 2 < 3$ avec le carré croissant sur $[0\,;+\infty[$ : $2^2 < 3^2 = (-3)^2$.

**Exemple guidé 7.** Encadrer $x^2$ lorsque : a) $2 \leqslant x \leqslant 3$ ; b) $-3 \leqslant x \leqslant 1$. Encadrer $\dfrac{1}{x}$ lorsque c) $2 \leqslant x \leqslant 5$.

**Réflexion.** En b), l’intervalle contient $0$ : le carré y change de sens.

> a) Carré croissant sur $[2\,;3]$ : $4 \leqslant x^2 \leqslant 9$.  
> b) Sur $[-3\,;0]$, le carré décroît de $9$ à $0$ ; sur $[0\,;1]$, il croît de $0$ à $1$. Minimum $0$ (en $0$), maximum $9$ (en $-3$) : $0 \leqslant x^2 \leqslant 9$.  
> c) Inverse décroissante sur $[2\,;5]$ : $\dfrac{1}{5} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{2}$ (l’ordre des bornes s’inverse).

> **Erreur fréquente.** En b), « élever l’encadrement au carré » : $(-3)^2 \leqslant x^2 \leqslant 1^2$, soit $9 \leqslant x^2 \leqslant 1$, ce qui est absurde. On n’élève au carré un encadrement que si tous les nombres sont **positifs**.

*Passerelle vers la première (★★★, hors programme de seconde).* À partir de $y = x^2$, on obtient d’autres paraboles. La courbe de $y = ax^2$ ($a \neq 0$) est tournée **vers le haut si $a > 0$**, **vers le bas si $a < 0$**, d’autant plus resserrée que $|a|$ est grand. Celle de $y = ax^2 + c$ s’en déduit en montant de $c$ (ou en descendant si $c < 0$) : son **sommet** est $(0\,;c)$. Exemple : $y = -\dfrac{1}{2}x^2 + 2$ est tournée vers le bas, de sommet $(0\,;2)$ ; elle coupe l’axe des abscisses quand $x^2 = 4$, soit en $-2$ et $2$, et elle est positive entre ces deux valeurs. En première, on associe ainsi une parabole à une expression du second degré.

![Paraboles y = x² et y = 2x², tournées vers le haut, la seconde plus resserrée ; parabole y = −x²/2 + 2, tournée vers le bas, de sommet (0 ; 2), qui coupe l’axe des abscisses en −2 et 2](figures/paraboles-ax2c.svg)

*Passerelle vers la première (★★★, hors programme de seconde).* Pour trouver l’**axe de symétrie** de la parabole $y = ax^2 + bx + c$, on résout $f(x) = c$ : $ax^2 + bx = 0 \iff x(ax + b) = 0$, soit $x = 0$ ou $x = -\dfrac{b}{a}$ (produit nul, chapitre 5). Les deux points de même ordonnée $c$ sont symétriques : l’axe passe à mi-chemin, en $x = -\dfrac{b}{2a}$. Exemple : $f(x) = x^2 - 4x + 3$ ; $f(x) = 3 \iff x(x - 4) = 0 \iff x = 0$ ou $x = 4$. L’axe est $x = 2$ et le sommet $(2\,;f(2)) = (2\,;-1)$. Le programme de première précise : « Aucune formule n’est attendue » ; c’est ce raisonnement qui compte.

![Parabole y = x² − 4x + 3 : la droite y = 3 la coupe aux points d’abscisses 0 et 4 ; l’axe de symétrie est la droite x = 2, à mi-chemin ; le sommet est (2 ; −1)](figures/axe-symetrie.svg)

---

## 7. Mini-synthèse

> **À retenir.**
> - Carré : décroissante sur $\left]-\infty\,;0\right]$, croissante sur $[0\,;+\infty[$ ; $x^2 = k > 0$ a deux solutions $\pm\sqrt{k}$.
> - Inverse : définie sur $\mathbb{R}^*$, décroissante sur **chacun** des intervalles $\left]-\infty\,;0\right[$ et $\left]0\,;+\infty\right[$.
> - Valeur absolue : $|x - a| \leqslant r \iff x \in [a - r\,;a + r]$.
> - Racine carrée (sur $[0\,;+\infty[$) et cube (sur $\mathbb{R}$) : croissantes.
> - Sur $[0\,;1]$ : $x^2 \leqslant x \leqslant \sqrt{x}$ ; sur $[1\,;+\infty[$ : l’ordre s’inverse.
> - Comparer ou encadrer : toujours sur un intervalle où la fonction est monotone.

---
## 8. Exercices types

### A. Fonction carré (★ → ★★)

**A1.** Résoudre dans $\mathbb{R}$ : a) $x^2 = 16$ ; b) $x^2 = 0$ ; c) $x^2 = -4$ ; d) $x^2 = 3$ ; e) $(x - 1)^2 = 9$.

**A2.** Résoudre dans $\mathbb{R}$ : a) $x^2 < 9$ ; b) $x^2 \geqslant 2$ ; c) $x^2 \leqslant -1$ ; d) $x^2 > 0$.

**A3.** Comparer sans calculatrice, en justifiant : a) $(-3{,}2)^2$ et $(-3{,}1)^2$ ; b) $\left(\dfrac{1}{3}\right)^2$ et $\left(\dfrac{1}{4}\right)^2$ ; c) $(-5)^2$ et $4^2$.

**A4.** Encadrer $x^2$ lorsque : a) $1 \leqslant x \leqslant 4$ ; b) $-2 \leqslant x \leqslant -\dfrac{1}{2}$ ; c) $-1 \leqslant x \leqslant 3$.

**A5.** (★★) À l’aide de la figure du § 1 (parabole et droite $y = 4$), résoudre graphiquement $x^2 \geqslant 4$, puis confirmer par le calcul.

### B. Fonction inverse (★ → ★★)

**B1.** Résoudre : a) $\dfrac{1}{x} = 5$ ; b) $\dfrac{1}{x} = -\dfrac{2}{3}$ ; c) $\dfrac{1}{x} = 0$.

**B2.** Comparer sans calculatrice : a) $\dfrac{1}{0{,}7}$ et $\dfrac{1}{0{,}8}$ ; b) $\dfrac{1}{-3}$ et $\dfrac{1}{-2}$ ; c) $\dfrac{1}{-2}$ et $\dfrac{1}{3}$.

**B3.** Encadrer $\dfrac{1}{x}$ lorsque : a) $1 \leqslant x \leqslant 4$ ; b) $-5 \leqslant x \leqslant -2$.

**B4.** Résoudre : a) $\dfrac{1}{x} < 3$ sur $\left]0\,;+\infty\right[$ ; b) $\dfrac{1}{x} > -1$ sur $\left]-\infty\,;0\right[$.

**B5.** (★★) Résoudre $\dfrac{1}{x} \leqslant 4$ dans $\mathbb{R}^*$.

### C. Valeur absolue (★ → ★★)

**C1.** Écrire sans valeur absolue : $|-7|$ ; $|3 - \pi|$ ; $\left|\sqrt{2} - 2\right|$ ; $|5 - 2|$.

**C2.** Résoudre : a) $|x| = 5$ ; b) $|x - 2| = 3$ ; c) $|x + 4| = 0$ ; d) $|x| = -1$.

**C3.** Résoudre et écrire la solution sous forme d’intervalle ou de réunion : a) $|x - 1| \leqslant 3$ ; b) $|x + 2| < 1$ ; c) $|x| \geqslant 2$.

**C4.** (★★) $f(x) = |x - 2|$. Écrire $f(x)$ sans valeur absolue selon que $x \geqslant 2$ ou $x < 2$, puis dresser le tableau de variations de $f$ sur $\mathbb{R}$ et donner son minimum.

### D. Racine carrée et cube (★ → ★★)

**D1.** Résoudre : a) $\sqrt{x} = 5$ ; b) $\sqrt{x} = -2$ ; c) $\sqrt{x} = 0{,}3$.

**D2.** Comparer sans calculatrice : a) $\sqrt{0{,}5}$ et $\sqrt{0{,}6}$ ; b) $\sqrt{17}$ et $4$.

**D3.** Résoudre : a) $x^3 = 27$ ; b) $x^3 = -1$ ; c) $x^3 = \dfrac{1}{8}$.

**D4.** a) Comparer $(-2)^3$ et $(-1{,}5)^3$. b) Encadrer $x^3$ lorsque $-1 \leqslant x \leqslant 2$.

**D5.** (★★) Résoudre : a) $\sqrt{x} \leqslant 3$ ; b) $\sqrt{x} > 2$.

### E. Positions relatives (★ → ★★)

**E1.** Sans calculatrice, comparer $0{,}7^2$ et $0{,}7$, puis $1{,}3^2$ et $1{,}3$.

**E2.** Ranger dans l’ordre croissant $0{,}4$ ; $0{,}4^2$ ; $\sqrt{0{,}4}$, puis $5$ ; $5^2$ ; $\sqrt{5}$.

**E3.** Résoudre dans $\mathbb{R}$ (pas seulement pour $x \geqslant 0$) l’inéquation $x^2 \leqslant x$.

**E4.** (★★) Étudier la position relative de la parabole $y = x^2$ et de la droite $y = 2x + 3$ (on pourra vérifier que $x^2 - 2x - 3 = (x + 1)(x - 3)$).

### F. Problèmes (★ → ★★)

**F1.** Le côté $c$ d’un carré, en cm, vérifie $3 \leqslant c \leqslant 3{,}5$. Encadrer son aire.

**F2.** Une voiture parcourt $120$ km à une vitesse constante $v$ comprise entre $80$ et $100$ km/h. Exprimer la durée $t$ du trajet en fonction de $v$, puis l’encadrer (en heures, puis en minutes).

**F3.** Un cube a pour volume $V = c^3$, en cm³. a) Quelle est l’arête d’un cube de $64$ cm³ ? b) Pour quelles arêtes le volume est-il au plus $1\,000$ cm³ ?

**F4.** (★★) Un disque de rayon $r$ (en cm) a pour aire $\pi r^2$. Pour quels rayons l’aire est-elle au plus $100\pi$ cm² ? au moins $25\pi$ cm² ?

**F5.** (★★) Un objet lâché sans vitesse parcourt en chute libre $d = 5t^2$ mètres en $t$ secondes (valeur approchée de la physique). a) Combien de temps met-il pour tomber de $45$ m ? b) À partir de quel instant a-t-il parcouru au moins $20$ m ?

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** « $x^2 = 9 \iff x = 3$. » Corriger.

**H2.** « Si $-3 \leqslant x \leqslant 1$, alors $(-3)^2 \leqslant x^2 \leqslant 1^2$, donc $9 \leqslant x^2 \leqslant 1$. » L’élève, troublé, conclut que l’exercice est faux. Expliquer l’erreur et donner le bon encadrement.

**H3.** « La fonction inverse est décroissante sur $\mathbb{R}^*$. Comme $-1 < 2$, on a $\dfrac{1}{-1} > \dfrac{1}{2}$. » Trouver l’erreur.

**H4.** « Pour tout réel $x$, $\sqrt{x^2} = x$. » Donner un contre-exemple et corriger la formule.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) Si $a < b$, alors $a^2 < b^2$.  
b) Si $0 \leqslant a < b$, alors $\sqrt{a} < \sqrt{b}$.  
c) Pour tout réel $x$, $x^3$ et $x$ ont le même signe.  
d) Pour tous réels $a$ et $b$, $|a + b| = |a| + |b|$.

**I2.** (★★) Démontrer que la fonction cube est strictement croissante sur $\mathbb{R}$. On admettra que $b^3 - a^3 = (b - a)\left(a^2 + ab + b^2\right)$ et l’on vérifiera que $a^2 + ab + b^2 = \left(a + \dfrac{b}{2}\right)^2 + \dfrac{3b^2}{4}$.

**I3.** (★★) Démontrer que, pour $x \in [0\,;1]$, $x \leqslant \sqrt{x}$ (on factorisera $\sqrt{x} - x$ par $\sqrt{x}$).

**I4.** (★★★, passerelle) On considère $g(x) = -2x^2 + 8$. a) Comment la parabole est-elle tournée ? Quel est son sommet ? b) Résoudre $g(x) = 0$. c) Donner le signe de $g(x)$.

**I5.** (★★★, passerelle) $f(x) = 2x^2 - 12x + 7$. a) Résoudre $f(x) = 7$. b) En déduire l’axe de symétrie de la parabole et les coordonnées de son sommet.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) a) Résoudre $\dfrac{1}{x} = x$ dans $\mathbb{R}^*$. b) Étudier, sur $\left]0\,;+\infty\right[$, la position relative de l’hyperbole $y = \dfrac{1}{x}$ et de la droite $y = x$.

**J2.** (★★) Un enclos rectangulaire a une aire de $36$ m² ; sa largeur $x$ (en m) est comprise entre $3$ et $6$. a) Exprimer sa longueur $L$ en fonction de $x$. b) Encadrer $L$. c) La largeur est-elle toujours inférieure ou égale à la longueur ?

**J3.** (★★) Une mesure $x$ vérifie $|x - 3| \leqslant 0{,}5$. a) Traduire par un encadrement de $x$. b) Encadrer $x^2$, puis $\dfrac{1}{x}$.

**J4.** (★★★) a) Pour $x \geqslant 1$, ranger $\sqrt{x}$, $x$, $x^2$, $x^3$ dans l’ordre croissant, en le démontrant (on étudiera $x^3 - x^2$). b) Que devient ce rangement pour $x \in \left]0\,;1\right[$ ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, qu’affiche ce programme ? Quel résultat du cours illustre-t-il ?

```python
for x in [0.5, 1, 2]:
    if x ** 2 < x:
        print(x, "carré plus petit")
    elif x ** 2 == x:
        print(x, "égalité")
    else:
        print(x, "carré plus grand")
```

**K2.** Sans l’exécuter, qu’affiche ce programme ? Que calcule-t-il ?

```python
n = 0
while (n + 1) ** 2 <= 50:
    n = n + 1
print(n)
```

**K3.** Trouver deux réels $a < b$ tels que $\dfrac{1}{a} < \dfrac{1}{b}$. Pourquoi cela ne contredit-il pas la décroissance de la fonction inverse ?

**K4.** Proposer deux intervalles différents $I$ tels que, pour tout $x$ de $I$, $1 \leqslant x^2 \leqslant 4$. Existe-t-il un intervalle contenant $0$ qui convienne ?

---
## 10. Corrigés

### Exercices types

**A1. (modèle)**

> On regarde le signe du second membre, puis on pense aux deux nombres opposés.  
> a) $16 > 0$ et $16 = 4^2$ : $S = \{-4\,;4\}$. b) $S = \{0\}$. c) Un carré n’est jamais négatif : $S = \varnothing$.  
> d) $S = \left\{-\sqrt{3}\,;\sqrt{3}\right\}$.  
> e) On pose $X = x - 1$ : $X^2 = 9 \iff X = 3$ ou $X = -3$, donc $x = 4$ ou $x = -2$. $S = \{-2\,;4\}$.

**A2.**

> a) $x^2 < 9 \iff -3 < x < 3$ : $S = \left]-3\,;3\right[$.  
> b) $x^2 \geqslant 2 \iff x \leqslant -\sqrt{2}$ ou $x \geqslant \sqrt{2}$ : $S = \left]-\infty\,;-\sqrt{2}\right] \cup \left[\sqrt{2}\,;+\infty\right[$.  
> c) $x^2 \geqslant 0 > -1$ pour tout $x$ : $S = \varnothing$.  
> d) $x^2 > 0 \iff x \neq 0$ : $S = \mathbb{R}^*$.

**A3.**

> a) $-3{,}2 < -3{,}1 \leqslant 0$ et le carré est décroissant sur $\left]-\infty\,;0\right]$ : $(-3{,}2)^2 > (-3{,}1)^2$.  
> b) $0 \leqslant \dfrac{1}{4} < \dfrac{1}{3}$ et le carré est croissant sur $[0\,;+\infty[$ : $\left(\dfrac{1}{4}\right)^2 < \left(\dfrac{1}{3}\right)^2$.  
> c) $(-5)^2 = 5^2$ et $0 \leqslant 4 < 5$ : $4^2 < 5^2 = (-5)^2$.

**A4.**

> a) Carré croissant sur $[1\,;4]$ : $1 \leqslant x^2 \leqslant 16$.  
> b) Carré décroissant sur $\left[-2\,;-\dfrac{1}{2}\right]$, l’ordre s’inverse : $\dfrac{1}{4} \leqslant x^2 \leqslant 4$.  
> c) L’intervalle contient $0$ : sur $[-1\,;0]$, $x^2$ décroît de $1$ à $0$ ; sur $[0\,;3]$, il croît de $0$ à $9$. Donc $0 \leqslant x^2 \leqslant 9$.

**A5.**

> Graphiquement, la parabole est au-dessus de la droite $y = 4$, ou la touche, pour $x \leqslant -2$ et pour $x \geqslant 2$.  
> Par le calcul : $x^2 \geqslant 4 \iff x^2 - 4 \geqslant 0 \iff (x - 2)(x + 2) \geqslant 0$ ; tableau de signes : $+$, $0$, $-$, $0$, $+$. $S = \left]-\infty\,;-2\right] \cup [2\,;+\infty[$.

**B1. (modèle)**

> Pour $k \neq 0$, $\dfrac{1}{x} = k \iff x = \dfrac{1}{k}$.  
> a) $x = \dfrac{1}{5}$. b) $x = \dfrac{1}{-2/3} = -\dfrac{3}{2}$. c) Un quotient de numérateur $1$ n’est jamais nul : $S = \varnothing$.

**B2.**

> a) $0 < 0{,}7 < 0{,}8$ et l’inverse est décroissante sur $\left]0\,;+\infty\right[$ : $\dfrac{1}{0{,}7} > \dfrac{1}{0{,}8}$.  
> b) $-3 < -2 < 0$ et l’inverse est décroissante sur $\left]-\infty\,;0\right[$ : $\dfrac{1}{-3} > \dfrac{1}{-2}$ (en effet $-\dfrac{1}{3} > -\dfrac{1}{2}$).  
> c) Les nombres ne sont pas du même côté de $0$ : on compare les signes. $\dfrac{1}{-2} < 0 < \dfrac{1}{3}$.

**B3.**

> a) Inverse décroissante sur $[1\,;4]$ : $\dfrac{1}{4} \leqslant \dfrac{1}{x} \leqslant 1$.  
> b) Inverse décroissante sur $[-5\,;-2]$ : $\dfrac{1}{-2} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{-5}$, soit $-\dfrac{1}{2} \leqslant \dfrac{1}{x} \leqslant -\dfrac{1}{5}$.

**B4.**

> a) $3 = \dfrac{1}{1/3}$ ; sur $\left]0\,;+\infty\right[$, l’inverse est strictement décroissante : $\dfrac{1}{x} < \dfrac{1}{1/3} \iff x > \dfrac{1}{3}$. $S = \left]\dfrac{1}{3}\,;+\infty\right[$.  
> b) $-1 = \dfrac{1}{-1}$ ; sur $\left]-\infty\,;0\right[$, l’inverse est strictement décroissante : $\dfrac{1}{x} > \dfrac{1}{-1} \iff x < -1$. $S = \left]-\infty\,;-1\right[$.

**B5.**

> Si $x < 0$ : $\dfrac{1}{x} < 0 \leqslant 4$, l’inégalité est toujours vraie.  
> Si $x > 0$ : $4 = \dfrac{1}{1/4}$ et, par décroissance, $\dfrac{1}{x} \leqslant \dfrac{1}{1/4} \iff x \geqslant \dfrac{1}{4}$.  
> $S = \left]-\infty\,;0\right[ \cup \left[\dfrac{1}{4}\,;+\infty\right[$.

**C1.**

> $|-7| = 7$. $3 - \pi < 0$, donc $|3 - \pi| = \pi - 3$. $\sqrt{2} - 2 < 0$ (car $\sqrt{2} < 2$), donc $\left|\sqrt{2} - 2\right| = 2 - \sqrt{2}$. $|5 - 2| = |3| = 3$.

**C2. (modèle)**

> On lit des distances.  
> a) Distance de $x$ à $0$ égale à $5$ : $S = \{-5\,;5\}$.  
> b) Distance de $x$ à $2$ égale à $3$ : $x = 2 - 3 = -1$ ou $x = 2 + 3 = 5$. $S = \{-1\,;5\}$.  
> c) Distance de $x$ à $-4$ nulle : $x = -4$, $S = \{-4\}$.  
> d) Une distance n’est jamais négative : $S = \varnothing$.

**C3.**

> a) Distance à $1$ au plus $3$ : $S = [-2\,;4]$.  
> b) $|x + 2| = |x - (-2)|$ : distance à $-2$ strictement inférieure à $1$ : $S = \left]-3\,;-1\right[$.  
> c) Distance à $0$ au moins $2$ : $S = \left]-\infty\,;-2\right] \cup [2\,;+\infty[$.

**C4.**

> Si $x \geqslant 2$, $x - 2 \geqslant 0$ et $f(x) = x - 2$ ; si $x < 2$, $f(x) = -(x - 2) = 2 - x$.  
> Sur $\left]-\infty\,;2\right]$, $f(x) = 2 - x$ est affine de coefficient $-1$ : décroissante. Sur $[2\,;+\infty[$, $f(x) = x - 2$ : croissante.
>
> | $x$ | $-\infty$ |  | $2$ |  | $+\infty$ |
> |---|---|---|---|---|---|
> | $f(x)$ |  | $\searrow$ | $0$ | $\nearrow$ |  |
>
> Minimum $0$, atteint en $2$.

**D1. (modèle)**

> Pour $k \geqslant 0$, $\sqrt{x} = k \iff x = k^2$.  
> a) $x = 25$. b) Une racine carrée est positive ou nulle : $S = \varnothing$. c) $x = 0{,}3^2 = 0{,}09$.

**D2.**

> a) $0 \leqslant 0{,}5 < 0{,}6$ et la racine carrée est croissante : $\sqrt{0{,}5} < \sqrt{0{,}6}$.  
> b) $4 = \sqrt{16}$ et $16 < 17$ : $4 < \sqrt{17}$.

**D3.**

> a) $3^3 = 27$ : $x = 3$, seule solution. b) $(-1)^3 = -1$ : $x = -1$. c) $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$ : $x = \dfrac{1}{2}$.

**D4.**

> a) $-2 < -1{,}5$ et la fonction cube est croissante sur $\mathbb{R}$ : $(-2)^3 < (-1{,}5)^3$.  
> b) Cube croissant sur $[-1\,;2]$ : $(-1)^3 \leqslant x^3 \leqslant 2^3$, soit $-1 \leqslant x^3 \leqslant 8$.

**D5.**

> a) $3 = \sqrt{9}$ ; la racine est croissante sur $[0\,;+\infty[$ : $\sqrt{x} \leqslant \sqrt{9} \iff 0 \leqslant x \leqslant 9$. $S = [0\,;9]$.  
> b) $2 = \sqrt{4}$ : $\sqrt{x} > \sqrt{4} \iff x > 4$. $S = \left]4\,;+\infty\right[$.

**E1. (modèle)**

> On utilise le § 5 : pour $0 \leqslant x \leqslant 1$, $x^2 \leqslant x$ ; pour $x \geqslant 1$, $x^2 \geqslant x$ (égalité seulement en $0$ et $1$).  
> $0{,}7 \in \left]0\,;1\right[$ : $0{,}7^2 < 0{,}7$. $1{,}3 > 1$ : $1{,}3^2 > 1{,}3$.

**E2.**

> $0{,}4 \in \left]0\,;1\right[$ : $0{,}4^2 < 0{,}4 < \sqrt{0{,}4}$.  
> $5 > 1$ : $\sqrt{5} < 5 < 5^2$.

**E3.**

> $x^2 \leqslant x \iff x^2 - x \leqslant 0 \iff x(x - 1) \leqslant 0$. Zéros $0$ et $1$ ; produit $+$, $0$, $-$, $0$, $+$. $S = [0\,;1]$. (Pour $x < 0$, $x^2 > 0 > x$ : aucun négatif n’est solution, ce que confirme le tableau.)

**E4.**

> $x^2 - (2x + 3) = x^2 - 2x - 3$, et $(x + 1)(x - 3) = x^2 - 3x + x - 3 = x^2 - 2x - 3$.  
> Tableau de signes : $+$ sur $\left]-\infty\,;-1\right[$, $0$ en $-1$, $-$ sur $\left]-1\,;3\right[$, $0$ en $3$, $+$ ensuite.  
> La parabole est **sous** la droite sur $\left]-1\,;3\right[$, **au-dessus** à l’extérieur ; elles se coupent en $(-1\,;1)$ et $(3\,;9)$.

**F1. (modèle)**

> L’aire est $A = c^2$. Le carré est croissant sur $[0\,;+\infty[$, et $3 \leqslant c \leqslant 3{,}5$ avec des nombres positifs : $9 \leqslant A \leqslant 12{,}25$. L’aire est comprise entre $9$ et $12{,}25$ cm².

**F2.**

> $t = \dfrac{120}{v}$. L’inverse est décroissante sur $\left]0\,;+\infty\right[$ : $80 \leqslant v \leqslant 100$ donne $\dfrac{1}{100} \leqslant \dfrac{1}{v} \leqslant \dfrac{1}{80}$, puis, en multipliant par $120 > 0$ : $1{,}2 \leqslant t \leqslant 1{,}5$. La durée est comprise entre $1{,}2$ h et $1{,}5$ h, soit entre $72$ et $90$ minutes.

**F3.**

> a) $c^3 = 64 = 4^3$ : $c = 4$ cm (seule solution).  
> b) $c^3 \leqslant 1\,000 = 10^3 \iff c \leqslant 10$ (cube croissant). Avec $c > 0$ : arête dans $\left]0\,;10\right]$ cm.

**F4.**

> $\pi r^2 \leqslant 100\pi \iff r^2 \leqslant 100$ ; comme $r > 0$ et que le carré est croissant sur $[0\,;+\infty[$, $r \leqslant 10$ : $r \in \left]0\,;10\right]$.  
> $\pi r^2 \geqslant 25\pi \iff r^2 \geqslant 25 \iff r \geqslant 5$ (car $r > 0$).

**F5.**

> a) $5t^2 = 45 \iff t^2 = 9 \iff t = 3$ (car $t \geqslant 0$) : $3$ s.  
> b) $5t^2 \geqslant 20 \iff t^2 \geqslant 4 \iff t \geqslant 2$ (car $t \geqslant 0$) : à partir de $2$ s.

### Exercices atypiques

**H1. (modèle)**

> L’élève a oublié la racine négative : $(-3)^2 = 9$ aussi. Correction : $x^2 = 9 \iff x = 3$ ou $x = -3$, $S = \{-3\,;3\}$.

**H2.**

> On ne peut « élever au carré » un encadrement que si tous les nombres sont **positifs** (le carré est croissant sur $[0\,;+\infty[$ seulement). Ici l’intervalle $[-3\,;1]$ contient $0$, où le carré change de sens.  
> Sur $[-3\,;0]$, $x^2$ décroît de $9$ à $0$ ; sur $[0\,;1]$, il croît de $0$ à $1$. Bon encadrement : $0 \leqslant x^2 \leqslant 9$.

**H3.**

> La fonction inverse est décroissante sur $\left]-\infty\,;0\right[$ et sur $\left]0\,;+\infty\right[$ **séparément**, pas sur $\mathbb{R}^*$ tout entier. $-1$ et $2$ ne sont pas du même côté de $0$, et d’ailleurs $\dfrac{1}{-1} = -1 < \dfrac{1}{2}$. La conclusion est fausse.

**H4.**

> Pour $x = -3$ : $\sqrt{(-3)^2} = \sqrt{9} = 3 \neq -3$. La bonne formule est $\sqrt{x^2} = |x|$ : elle donne $x$ si $x \geqslant 0$ et $-x$ si $x < 0$.

**I1. (modèle)**

> a) **Faux** : $-3 < 1$ mais $(-3)^2 = 9 > 1 = 1^2$. Le carré n’est croissant que sur $[0\,;+\infty[$.  
> b) **Vrai** : la racine carrée est strictement croissante sur $[0\,;+\infty[$.  
> c) **Vrai** : $x^3 = x \times x^2$ ; si $x \neq 0$, $x^2 > 0$ et $x^3$ a le signe de $x$ ; si $x = 0$, les deux sont nuls.  
> d) **Faux** : pour $a = 1$ et $b = -1$, $|a + b| = 0$ mais $|a| + |b| = 2$.

**I2.**

> $\left(a + \dfrac{b}{2}\right)^2 + \dfrac{3b^2}{4} = a^2 + ab + \dfrac{b^2}{4} + \dfrac{3b^2}{4} = a^2 + ab + b^2$.  
> Soient $a < b$. Alors $b - a > 0$. La somme $\left(a + \dfrac{b}{2}\right)^2 + \dfrac{3b^2}{4}$ est positive ou nulle ; elle ne serait nulle que si $b = 0$ et $a + \dfrac{b}{2} = 0$, c’est-à-dire $a = b = 0$, ce qui est exclu ($a < b$). Donc $a^2 + ab + b^2 > 0$.  
> Ainsi $b^3 - a^3 = (b - a)\left(a^2 + ab + b^2\right) > 0$ : $a^3 < b^3$. La fonction cube est strictement croissante sur $\mathbb{R}$.

**I3.**

> $\sqrt{x} - x = \sqrt{x} - \left(\sqrt{x}\right)^2 = \sqrt{x}\left(1 - \sqrt{x}\right)$ pour $x \geqslant 0$.  
> Si $0 \leqslant x \leqslant 1$, la racine étant croissante, $0 \leqslant \sqrt{x} \leqslant \sqrt{1} = 1$, donc $\sqrt{x} \geqslant 0$ et $1 - \sqrt{x} \geqslant 0$. Le produit est positif ou nul : $x \leqslant \sqrt{x}$.

**I4.**

> a) $a = -2 < 0$ : parabole tournée vers le bas ; sommet $(0\,;8)$ (la parabole $y = -2x^2$ montée de $8$).  
> b) $-2x^2 + 8 = 0 \iff x^2 = 4 \iff x = -2$ ou $x = 2$.  
> c) $g(x) = -2(x^2 - 4) = -2(x - 2)(x + 2)$ : $g(x) < 0$ sur $\left]-\infty\,;-2\right[$ et sur $\left]2\,;+\infty\right[$, $g(x) > 0$ sur $\left]-2\,;2\right[$, nul en $\pm 2$.

**I5.**

> a) $f(x) = 7 \iff 2x^2 - 12x = 0 \iff 2x(x - 6) = 0 \iff x = 0$ ou $x = 6$.  
> b) Les points d’abscisses $0$ et $6$ ont la même ordonnée $7$ : l’axe de symétrie est la droite $x = \dfrac{0 + 6}{2} = 3$. Sommet : $f(3) = 18 - 36 + 7 = -11$, soit $(3\,;-11)$.

**J1. (modèle)**

> a) Pour $x \neq 0$ : $\dfrac{1}{x} = x \iff 1 = x^2 \iff x = -1$ ou $x = 1$.  
> b) On étudie le signe de la différence : $\dfrac{1}{x} - x = \dfrac{1 - x^2}{x} = \dfrac{(1 - x)(1 + x)}{x}$. Sur $\left]0\,;+\infty\right[$, $1 + x > 0$ et $x > 0$ : la différence a le signe de $1 - x$.  
> Sur $\left]0\,;1\right[$, l’hyperbole est au-dessus de la droite ; sur $\left]1\,;+\infty\right[$, au-dessous ; elles se coupent en $(1\,;1)$.

**J2.**

> a) $x \times L = 36$, donc $L = \dfrac{36}{x}$.  
> b) L’inverse est décroissante sur $[3\,;6]$ : $\dfrac{1}{6} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{3}$, d’où $6 \leqslant L \leqslant 12$ (en multipliant par $36 > 0$).  
> c) $x \leqslant 6 \leqslant L$ : oui, la largeur est toujours inférieure ou égale à la longueur (égalité pour le carré de côté $6$ m).

**J3.**

> a) $|x - 3| \leqslant 0{,}5 \iff 2{,}5 \leqslant x \leqslant 3{,}5$.  
> b) Nombres positifs, carré croissant : $6{,}25 \leqslant x^2 \leqslant 12{,}25$. Inverse décroissante sur $[2{,}5\,;3{,}5]$ : $\dfrac{1}{3{,}5} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{2{,}5}$, soit $\dfrac{2}{7} \leqslant \dfrac{1}{x} \leqslant \dfrac{2}{5}$.

**J4.**

> a) Pour $x \geqslant 1$ : d’après le § 5 et le « pour aller plus loin », $\sqrt{x} \leqslant x \leqslant x^2$. De plus $x^3 - x^2 = x^2(x - 1) \geqslant 0$, car $x^2 \geqslant 0$ et $x - 1 \geqslant 0$. Donc $\sqrt{x} \leqslant x \leqslant x^2 \leqslant x^3$.  
> b) Pour $x \in \left]0\,;1\right[$ : $x^2 > 0$ et $x - 1 < 0$, donc $x^3 < x^2$ ; et $x^2 < x < \sqrt{x}$. L’ordre s’inverse : $x^3 < x^2 < x < \sqrt{x}$.

**K1. (modèle)**

> $0{,}5^2 = 0{,}25 < 0{,}5$ ; $1^2 = 1$ ; $2^2 = 4 > 2$. Affichage :
>
> ```
> 0.5 carré plus petit
> 1 égalité
> 2 carré plus grand
> ```
>
> Il illustre la position relative de $y = x^2$ et $y = x$ (§ 5) : le carré est plus petit sur $\left]0\,;1\right[$, égal en $1$, plus grand au-delà. Trois valeurs illustrent, la démonstration du § 5 prouve.

**K2.**

> La boucle augmente `n` tant que $(n + 1)^2 \leqslant 50$. Pour $n = 6$, $7^2 = 49 \leqslant 50$ : `n` passe à $7$. Pour $n = 7$, $8^2 = 64 > 50$ : arrêt. Affichage : `7`.  
> Le programme calcule le plus grand entier dont le carré est inférieur ou égal à $50$, c’est-à-dire la partie entière de $\sqrt{50}$ ($7 \leqslant \sqrt{50} < 8$).

**K3.**

> $a = -1$ et $b = 1$ : $\dfrac{1}{a} = -1 < 1 = \dfrac{1}{b}$. Pas de contradiction : la fonction inverse est décroissante sur **chacun** des intervalles $\left]-\infty\,;0\right[$ et $\left]0\,;+\infty\right[$, et ici $a$ et $b$ sont de part et d’autre de $0$.

**K4.**

> $I = [1\,;2]$ : carré croissant, $1 \leqslant x^2 \leqslant 4$. $I = [-2\,;-1]$ : carré décroissant, $1 \leqslant x^2 \leqslant 4$. (Tout intervalle inclus dans l’un d’eux convient aussi.)  
> Aucun intervalle contenant $0$ ne convient, car $0^2 = 0 < 1$.

---

## 11. Liens avec les autres chapitres

- **Chapitre 1** (nombres réels) : valeur absolue comme distance, intervalles $[a - r\,;a + r]$.
- **Chapitre 2** (puissances, racines) : $\sqrt{a^2} = |a|$, racines carrées.
- **Chapitre 5** (équations) : $x^2 = k$, produit nul pour l’axe de symétrie.
- **Chapitre 10** (variations) : comparer et encadrer grâce au sens de variation.
- **Chapitre 11** (signes) : signe de $x^2 - k$, de $\dfrac{1 - x^2}{x}$, positions relatives par le signe d’une différence.

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Résoudre $x^2 = k$, $x^2 < k$ | signe de $k$ ; $\pm\sqrt{k}$ ; entre ou à l’extérieur | $x^2 > 9$ : $\left]-\infty\,;-3\right[ \cup \left]3\,;+\infty\right[$ | série A |
| Inverse | décroissante sur chaque branche ; séparer $x < 0$ et $x > 0$ | $\dfrac{1}{x} \geqslant 2$ : $\left]0\,;\dfrac{1}{2}\right]$ | série B |
| Valeur absolue | distance au centre $a$ | $\lvert x - 3\rvert \leqslant 2$ : $[1\,;5]$ | série C |
| Racine, cube | croissantes ; $\sqrt{x}$ exige $x \geqslant 0$ | $\sqrt{x} \leqslant 2$ : $[0\,;4]$ | série D |
| $x$ et $x^2$ | signe de $x(x - 1)$ | $0{,}3^2 < 0{,}3 < \sqrt{0{,}3}$ | série E |
| Comparer, encadrer | intervalle de monotonie, tableau de variations | $-3 \leqslant x \leqslant 1$ : $0 \leqslant x^2 \leqslant 9$ | A3, A4, F |

**Pièges à éviter :** oublier la solution négative de $x^2 = k$ ; élever au carré un encadrement contenant des négatifs ; dire « inverse décroissante sur $\mathbb{R}^*$ » ; oublier $x \geqslant 0$ sous une racine ; lire $|x + 1|$ comme une distance à $1$ ; écrire $\sqrt{x^2} = x$.

---

*Version v0.1 — chapitre 12 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 4 démonstrations (variations du carré et de l’inverse, inéquation x² < k, position de y = x et y = x²), 1 « pour aller plus loin » (racine carrée et carré sur R+), 2 passerelles vers la première (paraboles ax² + c, axe de symétrie par f(x) = c), 9 figures SVG (générateur `outils/figures/gen-12-reference.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-12.py`.*
