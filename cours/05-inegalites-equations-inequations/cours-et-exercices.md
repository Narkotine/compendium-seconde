# Inégalités, équations et inéquations

> Compendium seconde — chapitre 5, partie « Nombres et calculs, algèbre » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** résoudre une équation ou une inéquation, c’est trouver **tous** les nombres qui la vérifient ; en seconde, on écrit l’**ensemble des solutions** $S$ (un nombre, plusieurs, un intervalle, ou $\varnothing$) et on justifie chaque transformation.

À la fin de ce chapitre, je sais :

1. Comparer deux nombres par leur **différence** ou, s’ils sont positifs, par leur **rapport**, et interpréter le résultat.
2. Appliquer les règles sur les inégalités : ajouter, multiplier par un nombre positif ou **négatif** (le sens change).
3. Résoudre une équation du premier degré et donner l’ensemble des solutions.
4. Résoudre une équation produit nul et une équation $x^2 = a$.
5. Résoudre une équation quotient $\dfrac{A(x)}{B(x)} = k$ en tenant compte des valeurs interdites.
6. Résoudre une inéquation du premier degré et écrire ses solutions sous forme d’intervalle ; modéliser un problème.

> **Prérequis.** Collège : résolution d’équations du premier degré, test d’une égalité, produit nul en troisième. Chapitre 1 : intervalles. Chapitre 4 : développer, factoriser, valeurs interdites.

---

## 1. Comparer deux nombres

### 1.1 Par la différence

Sur la droite numérique, $a < b$ signifie que $a$ est à gauche de $b$ : il faut **ajouter** un nombre positif à $a$ pour atteindre $b$, comme sur le schéma ci-dessous.

![Sur la droite numérique, a = 3 est à gauche de b = 7,5 ; la différence b − a est positive, ce qui équivaut à a < b](figures/comparer-difference.svg)

> **Propriété.** Pour tous réels $a$ et $b$ : $\quad a < b \iff b - a > 0$ $\quad$ et $\quad a = b \iff b - a = 0$.

> **Méthode — Comparer par différence.** Calculer $b - a$, la mettre sous une forme dont on connaît le **signe** (fraction réduite, carré, produit…), puis conclure.

**Exemple guidé 1.** a) Comparer $A = \dfrac{3}{7}$ et $B = \dfrac{5}{12}$ sans calculatrice. b) Démontrer que, pour tout réel $x$, $x^2 + 1 \geqslant 2x$.

**Réflexion.** b) « Pour tout réel $x$ » : on ne peut pas tester tous les nombres. On étudie le signe de la différence $x^2 + 1 - 2x$, en reconnaissant une identité remarquable (chapitre 4, § 2).

> a) $A - B = \dfrac{3 \times 12}{84} - \dfrac{5 \times 7}{84} = \dfrac{36 - 35}{84} = \dfrac{1}{84} > 0$. Donc $A > B$.  
> b) $x^2 + 1 - 2x = x^2 - 2x + 1 = (x - 1)^2$. Un carré est positif ou nul, donc $x^2 + 1 - 2x \geqslant 0$, c’est-à-dire $x^2 + 1 \geqslant 2x$, pour tout réel $x$ (avec égalité pour $x = 1$).

**Contrôle.** a) $\dfrac{3}{7} \approx 0{,}429$ et $\dfrac{5}{12} \approx 0{,}417$ ✓. La différence $\dfrac{1}{84}$ est petite : les deux fractions sont proches.

### 1.2 Par le rapport (ratio)

Pour deux nombres **strictement positifs**, on peut aussi comparer par le **quotient** : si $\dfrac{b}{a} > 1$, alors $b > a$.

> **Propriété.** Pour $a > 0$ et $b > 0$ : $\quad b > a \iff \dfrac{b}{a} > 1$.

La différence et le rapport ne disent pas la même chose : la différence mesure une **variation additive** (« combien de plus »), le rapport une **variation multiplicative** (« combien de fois plus »).

**Exemple guidé 2.** Une ville comptait $12\,000$ habitants en 2010 et $15\,000$ en 2025 ; un village est passé de $400$ à $1\,000$ habitants. Comparer les deux évolutions par différence, puis par rapport.

> Ville : différence $15\,000 - 12\,000 = 3\,000$ habitants ; rapport $\dfrac{15\,000}{12\,000} = 1{,}25$.  
> Village : différence $1\,000 - 400 = 600$ habitants ; rapport $\dfrac{1\,000}{400} = 2{,}5$.  
> En **nombre** d’habitants, la ville a gagné davantage ($3\,000 > 600$). En **proportion**, le village a beaucoup plus grandi : sa population a été multipliée par $2{,}5$, celle de la ville par $1{,}25$ seulement (une hausse de $25\,\%$, chapitre 13).

**Contrôle.** $12\,000 \times 1{,}25 = 15\,000$ ✓ et $400 \times 2{,}5 = 1\,000$ ✓.

> **Erreur fréquente.** Comparer par rapport des nombres négatifs : $\dfrac{-6}{-3} = 2 > 1$, et pourtant $-6 < -3$. La comparaison par quotient n’est valable que pour des nombres **strictement positifs**.

---

## 2. Règles sur les inégalités

> **Propriété.** Pour tous réels $a$, $b$, $c$ :
> - **Somme.** Si $a < b$, alors $a + c < b + c$ (on peut ajouter ou soustraire le même nombre).
> - **Produit par un positif.** Si $a < b$ et $c > 0$, alors $ac < bc$ : le sens est **conservé**.
> - **Produit par un négatif.** Si $a < b$ et $c < 0$, alors $ac > bc$ : le sens est **changé**.
> - **Somme d’inégalités.** Si $a < b$ et $c < d$, alors $a + c < b + d$.
>
> *Démonstration (produit).* Si $a < b$, alors $b - a > 0$. Donc $bc - ac = (b - a)c$ est du signe de $c$. Si $c > 0$, $bc - ac > 0$, soit $ac < bc$. Si $c < 0$, $bc - ac < 0$, soit $ac > bc$.  
> *Démonstration (somme d’inégalités).* $(b + d) - (a + c) = (b - a) + (d - c)$ est la somme de deux nombres positifs, donc positive.

Les mêmes règles valent pour $\leqslant$. Le schéma ci-dessous montre pourquoi multiplier par $-2$ renverse l’ordre : la droite est « retournée » autour de $0$.

![Deux droites graduées : en haut a = 1 et b = 3 avec a < b ; en bas, après multiplication par −2, −2a = −2 et −2b = −6, avec −2a > −2b : l’ordre est renversé](figures/produit-negatif-renverse.svg)

C’est le lien avec les **fonctions affines** (chapitre 11) : $x \mapsto 2x + 1$ conserve l’ordre (elle est croissante), $x \mapsto -3x + 4$ le renverse (elle est décroissante).

**Exemple guidé 3.** On sait que $-2 \leqslant x \leqslant 3$. Encadrer $2x + 1$, puis $4 - 3x$.

**Réflexion.** On applique les opérations **dans l’ordre du calcul**, une par une, en changeant le sens à chaque multiplication par un négatif.

> $2x + 1$ : on multiplie par $2 > 0$ : $-4 \leqslant 2x \leqslant 6$ ; on ajoute $1$ : $-3 \leqslant 2x + 1 \leqslant 7$.  
> $4 - 3x$ : on multiplie par $-3 < 0$, le sens change : $6 \geqslant -3x \geqslant -9$, soit $-9 \leqslant -3x \leqslant 6$ ; on ajoute $4$ : $-5 \leqslant 4 - 3x \leqslant 10$.

**Contrôle.** Aux bornes : pour $x = -2$, $4 - 3x = 10$ ; pour $x = 3$, $4 - 3x = -5$. La plus grande valeur vient de la plus **petite** valeur de $x$ : l’ordre est bien renversé.

> **Erreur fréquente.** Oublier de changer le sens : « $-2 \leqslant x \leqslant 3$, donc $6 \leqslant -3x \leqslant -9$ ». Cette écriture est absurde ($6$ n’est pas inférieur à $-9$) : c’est le signal qu’il fallait retourner les inégalités.

> **Erreur fréquente.** Soustraire deux inégalités membre à membre. Si $1 \leqslant a \leqslant 2$ et $3 \leqslant b \leqslant 5$, on n’a **pas** $1 - 3 \leqslant a - b \leqslant 2 - 5$. On écrit $a - b = a + (-b)$ avec $-5 \leqslant -b \leqslant -3$, puis on **additionne** : $-4 \leqslant a - b \leqslant -1$.

---

## 3. Équations du premier degré

> **Définitions.** Une **équation** d’inconnue $x$ est une égalité qui peut être vraie pour certaines valeurs de $x$ et fausse pour d’autres. Une **solution** est une valeur de $x$ qui rend l’égalité vraie. **Résoudre**, c’est trouver **toutes** les solutions ; on note $S$ l’**ensemble des solutions**.

On transforme l’équation en une équation **équivalente** (qui a les mêmes solutions) : on peut ajouter ou soustraire le même nombre aux deux membres, ou les multiplier ou diviser par le même nombre **non nul**. Le schéma ci-dessous compare l’équation à une balance en équilibre.

![Une balance en équilibre : à gauche 3 boîtes x et 2 unités, à droite 1 boîte x et 9 unités ; on retire une boîte et 2 unités de chaque côté, puis on partage en deux : x = 3,5](figures/balance-equation.svg)

> **Méthode — Résoudre $ax + b = cx + d$.**
> 1. Développer et réduire chaque membre si besoin.
> 2. Regrouper les termes en $x$ d’un côté, les constantes de l’autre.
> 3. Diviser par le coefficient de $x$ s’il n’est pas nul. S’il est nul, l’équation devient « $0 = $ constante » : soit **aucune solution**, soit **tous les réels**.
> 4. Conclure par $S = \ldots$

**Exemple guidé 4.** Résoudre : a) $5x - 3 = 2x + 9$ ; b) $3(x - 1) = 3x + 2$ ; c) $2(x + 1) - x = x + 2$.

> a) $5x - 2x = 9 + 3 \iff 3x = 12 \iff x = 4$. Donc $S = \{4\}$.  
> b) $3x - 3 = 3x + 2 \iff 3x - 3x = 2 + 3 \iff 0 = 5$, ce qui est faux. Aucun réel ne convient : $S = \varnothing$.  
> c) $2x + 2 - x = x + 2 \iff x + 2 = x + 2 \iff 0 = 0$, toujours vrai. Tout réel est solution : $S = \mathbb{R}$.

**Contrôle.** a) $5 \times 4 - 3 = 17$ et $2 \times 4 + 9 = 17$ ✓. b) et c) : avant de conclure, on a vérifié que les termes en $x$ se sont **annulés** ; ce n’est pas une erreur de calcul.

> **Erreur fréquente.** Écrire « $x = $ impossible » ou « $x = 0$ » quand on aboutit à $0 = 5$. On écrit une phrase et l’ensemble : « l’équation n’a pas de solution, $S = \varnothing$ ».

> **Erreur fréquente.** Changer de membre sans changer le signe : de $5x - 3 = 2x + 9$, écrire $5x + 2x = 9 - 3$. Soustraire $2x$ des deux membres donne $5x - 2x$, et ajouter $3$ donne $9 + 3$.

---

## 4. Équation produit nul ; équation $x^2 = a$

### 4.1 Produit nul

> **Propriété.** Un produit de facteurs est nul **si et seulement si** l’un au moins de ses facteurs est nul : $\quad A \times B = 0 \iff A = 0$ ou $B = 0$.

> **Méthode — Résoudre une équation qui n’est pas du premier degré.**
> 1. Tout ramener dans un membre : $\ldots = 0$.
> 2. **Factoriser** ce membre (chapitre 4, § 3).
> 3. Appliquer la propriété du produit nul et résoudre chaque équation du premier degré.

**Exemple guidé 5.** Résoudre : a) $(2x - 1)(x + 3) = 0$ ; b) $x^2 = 3x$ ; c) $(x + 2)^2 = 4(x + 2)$.

> a) Produit nul : $2x - 1 = 0$ ou $x + 3 = 0$, donc $x = \dfrac{1}{2}$ ou $x = -3$. $S = \left\{-3\,;\dfrac{1}{2}\right\}$.  
> b) $x^2 - 3x = 0 \iff x(x - 3) = 0 \iff x = 0$ ou $x = 3$. $S = \{0\,;3\}$.  
> c) $(x + 2)^2 - 4(x + 2) = 0 \iff (x + 2)\left[(x + 2) - 4\right] = 0 \iff (x + 2)(x - 2) = 0$. $S = \{-2\,;2\}$.

**Contrôle.** b) $0^2 = 3 \times 0$ ✓ et $3^2 = 9 = 3 \times 3$ ✓.

> **Erreur fréquente.** « Diviser par $x$ » dans $x^2 = 3x$ pour obtenir $x = 3$ : on **perd** la solution $0$. On ne divise jamais par une expression qui peut être nulle ; on factorise.

> **Erreur fréquente.** Appliquer le « produit nul » à une égalité qui ne vaut pas $0$ : $(x - 1)(x + 2) = 4$ n’implique **pas** $x - 1 = 4$ ou $x + 2 = 4$. Il faut d’abord se ramener à $\ldots = 0$.

### 4.2 Équation $x^2 = a$

La parabole d’équation $y = x^2$ (chapitre 12) est au-dessus de l’axe des abscisses. Le schéma ci-dessous montre qu’une droite horizontale $y = a$ la coupe en deux points si $a > 0$, en un point si $a = 0$, et pas du tout si $a < 0$.

![Parabole y = x² ; la droite y = 7 la coupe en deux points d’abscisses −√7 et √7 ; la parabole reste au-dessus de l’axe des abscisses, donc une droite y = a avec a < 0 ne la coupe pas](figures/carre-egal-a.svg)

> **Propriété.** Soit $a$ un réel.
> - Si $a > 0$, l’équation $x^2 = a$ a deux solutions : $\sqrt{a}$ et $-\sqrt{a}$.
> - Si $a = 0$, elle a une seule solution : $0$.
> - Si $a < 0$, elle n’a pas de solution.
>
> *Démonstration (cas $a > 0$).* $x^2 = a \iff x^2 - \left(\sqrt{a}\right)^2 = 0 \iff \left(x - \sqrt{a}\right)\left(x + \sqrt{a}\right) = 0 \iff x = \sqrt{a}$ ou $x = -\sqrt{a}$. Si $a < 0$, un carré n’est jamais négatif, donc aucun réel ne convient.

**Exemple guidé 6.** Résoudre : a) $x^2 = 7$ ; b) $x^2 + 4 = 0$ ; c) $(x - 1)^2 = 9$ ; d) $3x^2 = 48$.

> a) $7 > 0$ : $S = \left\{-\sqrt{7}\,;\sqrt{7}\right\}$.  
> b) $x^2 = -4$ : un carré ne peut pas être négatif, $S = \varnothing$.  
> c) $x - 1 = 3$ ou $x - 1 = -3$, donc $x = 4$ ou $x = -2$ : $S = \{-2\,;4\}$.  
> d) $x^2 = 16$, donc $x = 4$ ou $x = -4$ : $S = \{-4\,;4\}$.

> **Erreur fréquente.** Oublier la solution négative : « $x^2 = 7$, donc $x = \sqrt{7}$ ». $\left(-\sqrt{7}\right)^2 = 7$ aussi. En revanche, si $x$ est une **longueur**, on ne garde que la solution positive, en le disant.

*Passerelle vers la première (★★★, hors programme de seconde).* Pour une fonction comme $f(x) = 2x^2 - 6x + 5$, résoudre $f(x) = 5$ revient à résoudre $2x^2 - 6x = 0$, soit $2x(x - 3) = 0$ : $x = 0$ ou $x = 3$. Les deux points de la courbe de même ordonnée $5$ sont symétriques par rapport à la droite verticale d’abscisse $\dfrac{0 + 3}{2} = 1{,}5$. En première, c’est ainsi qu’on trouve l’**axe de symétrie** d’une parabole.

---

## 5. Équation quotient

> **Méthode — Résoudre $\dfrac{A(x)}{B(x)} = k$.**
> 1. Chercher les **valeurs interdites** : $B(x) = 0$.
> 2. Pour $x$ différent des valeurs interdites, l’équation équivaut à $A(x) = k \times B(x)$ (on multiplie par $B(x) \neq 0$).
> 3. Résoudre, puis **éliminer** les solutions qui sont des valeurs interdites.
> - Cas particulier $k = 0$ : un quotient est nul si et seulement si son numérateur est nul **et** son dénominateur ne l’est pas.

**Exemple guidé 7.** Résoudre : a) $\dfrac{2x + 1}{x - 3} = 5$ ; b) $\dfrac{x + 2}{x - 1} = 0$ ; c) $\dfrac{x^2 - 1}{x - 1} = 2$.

> a) Valeur interdite : $3$. Pour $x \neq 3$ : $2x + 1 = 5(x - 3) \iff 2x + 1 = 5x - 15 \iff 16 = 3x \iff x = \dfrac{16}{3}$. Comme $\dfrac{16}{3} \neq 3$, $S = \left\{\dfrac{16}{3}\right\}$.  
> b) Valeur interdite : $1$. Le quotient est nul si et seulement si $x + 2 = 0$ et $x \neq 1$ : $S = \{-2\}$.  
> c) Valeur interdite : $1$. Pour $x \neq 1$ : $x^2 - 1 = 2(x - 1) \iff (x - 1)(x + 1) - 2(x - 1) = 0 \iff (x - 1)(x - 1) = 0 \iff x = 1$. Or $1$ est interdit : $S = \varnothing$.

**Contrôle.** a) Pour $x = \dfrac{16}{3}$ : $2x + 1 = \dfrac{35}{3}$ et $x - 3 = \dfrac{7}{3}$, le quotient vaut $\dfrac{35}{7} = 5$ ✓. c) Pour $x \neq 1$, le quotient se simplifie en $x + 1$ ; l’équation $x + 1 = 2$ donne $x = 1$, interdit : la conclusion $S = \varnothing$ est confirmée.

> **Erreur fréquente.** Oublier la vérification finale. Dans c), on « trouve » $x = 1$, mais pour $x = 1$ le quotient n’existe pas. Les valeurs interdites se cherchent **au début** et s’éliminent **à la fin**.

---

## 6. Inéquations du premier degré

Une **inéquation** se résout comme une équation, avec les règles du § 2 : le sens change quand on multiplie ou divise par un nombre **négatif**. Les solutions forment en général un **intervalle** (chapitre 1, § 5).

> **Méthode — Résoudre $ax + b < cx + d$ (ou $\leqslant$, $>$, $\geqslant$).**
> 1. Regrouper les termes en $x$ d’un côté, les constantes de l’autre.
> 2. Diviser par le coefficient de $x$ : sens **conservé** s’il est positif, **changé** s’il est négatif.
> 3. Écrire $S$ sous forme d’intervalle (crochet ouvert pour $<$ et $>$, fermé pour $\leqslant$ et $\geqslant$).

**Exemple guidé 8.** Résoudre : a) $3 - 2x > 7$ ; b) $5x - 4 \leqslant 2x + 8$ ; c) $\dfrac{x}{3} + 1 \geqslant \dfrac{x}{2}$.

> a) $-2x > 7 - 3 \iff -2x > 4$. On divise par $-2 < 0$, le sens change : $x < -2$. $S = \left]-\infty\,;-2\right[$.  
> b) $5x - 2x \leqslant 8 + 4 \iff 3x \leqslant 12 \iff x \leqslant 4$ (division par $3 > 0$). $S = \left]-\infty\,;4\right]$.  
> c) On multiplie par $6 > 0$ : $2x + 6 \geqslant 3x \iff 6 \geqslant x$. $S = \left]-\infty\,;6\right]$.

![Droite numérique : les solutions de 3 − 2x > 7 sont les réels strictement inférieurs à −2, trait rouge de moins l’infini à −2, crochet ouvert en −2](figures/solutions-inequation.svg)

**Contrôle.** a) Le schéma ci-dessus représente $S$. Pour $x = -3$ (dans $S$) : $3 + 6 = 9 > 7$ ✓ ; pour la borne $x = -2$ : $3 + 4 = 7$, qui n’est pas $> 7$, d’où le crochet ouvert ✓.

> **Erreur fréquente.** « $-2x > 4$, donc $x > -2$ » : on a divisé par un négatif sans changer le sens. Pour s’en convaincre, $x = 0$ vérifierait $x > -2$, mais $-2 \times 0 = 0$ n’est pas $> 4$.

---

## 7. Modéliser un problème

> **Méthode — Mettre un problème en équation ou en inéquation.**
> 1. **Choisir l’inconnue** et dire ce qu’elle représente, avec son unité et ses contraintes (entier, positif…).
> 2. **Traduire** l’énoncé par une équation ou une inéquation.
> 3. **Résoudre**.
> 4. **Interpréter** : garder les solutions qui ont un sens dans le problème et répondre par une phrase.

**Exemple guidé 9.** Une salle de sport propose deux tarifs : A, un abonnement de $30$ € par mois plus $2$ € par séance ; B, $5$ € par séance sans abonnement. À partir de combien de séances par mois le tarif A est-il strictement plus avantageux ?

**Réflexion.** L’inconnue est un **nombre de séances**, donc un entier naturel. Le graphique ci-dessous montre les deux prix.

![Prix de deux tarifs selon le nombre n de séances : A coûte 30 + 2n euros (points bleus), B coûte 5n euros (points rouges) ; les prix sont égaux à 10 séances (50 €), A est moins cher au-delà](figures/deux-tarifs.svg)

> Soit $n$ le nombre de séances dans le mois ($n$ entier naturel). Prix A : $30 + 2n$ ; prix B : $5n$.  
> A est strictement plus avantageux si $30 + 2n < 5n \iff 30 < 3n \iff n > 10$.  
> Le tarif A est plus avantageux à partir de $11$ séances par mois (pour $10$ séances, les deux tarifs coûtent $50$ €).

**Contrôle.** Pour $n = 11$ : A coûte $52$ €, B coûte $55$ € ✓. Le graphique montre que les deux séries de points se croisent en $n = 10$.

**Exemple guidé 10.** Un rectangle a pour largeur $4\,\mathrm{cm}$ et pour longueur $x + 3$ (en cm, $x > 0$). Pour quelles valeurs de $x$ son périmètre est-il au plus égal à $30\,\mathrm{cm}$ ?

> Le périmètre vaut $2\left[(x + 3) + 4\right] = 2x + 14$. On résout $2x + 14 \leqslant 30 \iff 2x \leqslant 16 \iff x \leqslant 8$.  
> Avec la contrainte $x > 0$ : $x \in \left]0\,;8\right]$.

*Passerelle vers la première (★★★, hors programme de seconde).* Une tirelire contient $200$ € et on y ajoute $15$ € chaque semaine : après $n$ semaines, elle contient $200 + 15n$ euros. Pour savoir quand on atteindra $1\,000$ €, on résout $200 + 15n \geqslant 1\,000$, soit $n \geqslant \dfrac{800}{15} \approx 53{,}3$. Comme $n$ est entier, il faut $n = 54$ semaines : c’est le **premier entier** supérieur à la solution. En première, ces valeurs $u(n) = u(0) + nr$ forment une **suite arithmétique**, et ce type de question s’appelle un « problème de seuil ».

*Pour aller plus loin (★★★).* Pour tout réel $x > 0$, $x + \dfrac{1}{x} \geqslant 2$. En effet, $x + \dfrac{1}{x} - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x}$, quotient d’un carré par un nombre positif, donc positif. C’est un cas particulier de l’inégalité entre moyennes (chapitre 4, § 6).

---

## 8. Mini-synthèse

> **À retenir.**
> - $a < b \iff b - a > 0$ ; pour $a, b > 0$, $b > a \iff \dfrac{b}{a} > 1$. Différence : variation additive ; rapport : variation multiplicative.
> - On peut ajouter un même nombre à une inégalité ; multiplier par un **négatif** change le sens.
> - Équation du premier degré : $S = \{x_0\}$, $S = \varnothing$ ou $S = \mathbb{R}$.
> - Produit nul : $AB = 0 \iff A = 0$ ou $B = 0$ ; on ramène à $0$, on factorise, on ne divise pas par $x$.
> - $x^2 = a$ : deux solutions $\pm\sqrt{a}$ si $a > 0$, une si $a = 0$, aucune si $a < 0$.
> - Équation quotient : valeurs interdites au début, éliminées à la fin.
> - Inéquation : solutions en intervalle ; modéliser = inconnue, traduction, résolution, interprétation.

---

## 9. Exercices types

### A. Comparer (★ → ★★)

**A1.** Comparer par différence, sans calculatrice : a) $\dfrac{5}{8}$ et $\dfrac{3}{5}$ ; b) $\dfrac{7}{9}$ et $\dfrac{11}{14}$ ; c) $\dfrac{1}{3} + \dfrac{1}{4}$ et $\dfrac{3}{5}$.

**A2.** (★★) Démontrer que, pour tout réel $x$ : a) $(x + 3)^2 \geqslant 6x + 9$ ; b) $x^2 + 9 \geqslant 6x$.

**A3.** Un article passe de $40$ € à $50$ €, un autre de $200$ € à $220$ €. Comparer les deux hausses par différence puis par rapport. Laquelle est la plus forte en proportion ?

**A4.** (★★) $a$ et $b$ sont deux réels strictement positifs tels que $\dfrac{a}{b} = 0{,}8$. Lequel est le plus grand ? Que vaut $\dfrac{b - a}{b}$ ?

### B. Inégalités (★ → ★★)

**B1.** On sait que $a < b$. Comparer : a) $a + 5$ et $b + 5$ ; b) $3a$ et $3b$ ; c) $-a$ et $-b$ ; d) $1 - 2a$ et $1 - 2b$ ; e) $\dfrac{a}{4}$ et $\dfrac{b}{4}$.

**B2.** On sait que $1 \leqslant x \leqslant 4$. Encadrer : a) $x + 3$ ; b) $5x$ ; c) $-x$ ; d) $2x - 7$ ; e) $10 - 3x$.

**B3.** (★★) On sait que $2 \leqslant a \leqslant 3$ et $-1 \leqslant b \leqslant 4$. Encadrer $a + b$, puis $a - b$.

**B4.** (★★) Un rectangle a une longueur $L$ comprise entre $5{,}2\,\mathrm{m}$ et $5{,}4\,\mathrm{m}$, et une largeur $\ell$ comprise entre $3{,}1\,\mathrm{m}$ et $3{,}3\,\mathrm{m}$. Encadrer son périmètre.

**B5.** Vrai ou faux ? Justifier. a) Si $x < 3$, alors $-2x < -6$. b) Si $x > 2$, alors $x^2 > 4$. c) Si $x < 2$, alors $x^2 < 4$.

### C. Équations du premier degré (★)

**C1.** Résoudre : a) $x + 7 = 3$ ; b) $4x = -10$ ; c) $3x - 5 = 13$ ; d) $-2x + 1 = 9$ ; e) $\dfrac{x}{5} = -2$.

**C2.** Résoudre : a) $7x - 4 = 3x + 8$ ; b) $2(x - 3) = 5x + 3$ ; c) $4 - (x + 1) = 2x$ ; d) $\dfrac{x}{2} + \dfrac{x}{3} = 10$.

**C3.** Résoudre et conclure par l’ensemble des solutions : a) $2(3x - 1) = 6x + 5$ ; b) $5(x + 2) - 3x = 2(x + 5)$.

**C4.** Pour quelle valeur de $x$ les expressions $A = 3x - 7$ et $B = 5 - x$ sont-elles égales ?

**C5.** (★★) On partage $84$ € entre trois personnes : la deuxième reçoit $6$ € de plus que la première, la troisième le double de la première. Combien reçoit chacune ?

### D. Produit nul et $x^2 = a$ (★ → ★★)

**D1.** Résoudre : a) $(x - 4)(x + 1) = 0$ ; b) $(3x + 2)(5 - x) = 0$ ; c) $x(2x - 7) = 0$ ; d) $(x + 3)^2 = 0$.

**D2.** Résoudre : a) $x^2 = 25$ ; b) $x^2 = 5$ ; c) $x^2 = -9$ ; d) $2x^2 = 18$ ; e) $x^2 - 12 = 0$.

**D3.** (★★) Résoudre en factorisant d’abord : a) $x^2 - 5x = 0$ ; b) $4x^2 - 9 = 0$ ; c) $x^2 = -2x$ ; d) $(x - 1)(x + 4) = 3(x - 1)$.

**D4.** (★★) Résoudre : a) $(x + 2)^2 = 16$ ; b) $(2x - 1)^2 = 3$ ; c) $(x - 5)^2 + 1 = 0$.

**D5.** (★★) Un carré de côté $x$ (en cm) a la même aire qu’un rectangle de $8\,\mathrm{cm}$ sur $4{,}5\,\mathrm{cm}$. Calculer $x$.

### E. Équations quotients (★★)

**E1.** Résoudre : a) $\dfrac{x - 4}{x + 2} = 0$ ; b) $\dfrac{3}{x} = 6$ ; c) $\dfrac{x + 1}{x - 2} = 3$.

**E2.** Résoudre : a) $\dfrac{2x - 1}{x + 3} = 2$ ; b) $\dfrac{5}{x - 1} = \dfrac{3}{x + 1}$.

**E3.** Résoudre $\dfrac{x^2 - 9}{x + 3} = 0$.

**E4.** Le prix moyen par personne d’un repas de groupe est $\dfrac{180 + 12x}{x}$ euros, où $x$ est le nombre de personnes. Pour combien de personnes ce prix moyen est-il de $16$ € ?

### F. Inéquations (★ → ★★)

**F1.** Résoudre et donner $S$ sous forme d’intervalle : a) $x + 4 > 1$ ; b) $3x \leqslant -6$ ; c) $-5x < 15$ ; d) $2x - 3 \geqslant 7$.

**F2.** Résoudre : a) $4x + 1 < x - 8$ ; b) $2(x - 1) \geqslant 5x + 4$ ; c) $3 - x > 2x + 9$ ; d) $\dfrac{x - 1}{2} \leqslant \dfrac{x + 1}{3}$.

**F3.** Représenter sur une droite graduée l’ensemble des solutions de $-3x + 2 \leqslant 8$.

**F4.** (★★) Résoudre le système : $2x - 1 > 3$ et $x + 4 \leqslant 10$. Donner $S$ sous forme d’intervalle.

**F5.** (★★) Un forfait téléphonique coûte $12$ € par mois plus $0{,}15$ € par SMS au-delà du forfait. Avec un budget de $20$ €, combien de SMS supplémentaires peut-on envoyer au maximum ?

---

## 10. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Ali résout $-3x > 12$ : « $x > -4$ ». Corriger et expliquer.

**H2.** Clara résout $x^2 = 4x$ : « je divise par $x$ : $x = 4$, donc $S = \{4\}$ ». Quelle solution a-t-elle perdue ? Corriger.

**H3.** Enzo résout $(x - 2)(x + 1) = 10$ : « $x - 2 = 10$ ou $x + 1 = 10$, donc $x = 12$ ou $x = 9$ ». Montrer que c’est faux.

**H4.** Maëlle résout $x^2 = 16$ : « $x = 4$ ». Que manque-t-il ?

**H5.** Bastien résout $\dfrac{x^2 - 4}{x - 2} = 4$ : « $x^2 - 4 = 4x - 8$, donc $x^2 - 4x + 4 = 0$, $(x - 2)^2 = 0$, $S = \{2\}$ ». Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Donner un exemple d’équation du premier degré dont l’ensemble des solutions est : a) $\{-3\}$ ; b) $\varnothing$ ; c) $\mathbb{R}$.

**I2.** (★★) Sans résoudre, expliquer pourquoi l’équation $(x - 1)^2 = -5$ n’a pas de solution, et pourquoi l’inéquation $(x - 1)^2 \geqslant -5$ a pour ensemble de solutions $\mathbb{R}$.

**I3.** (★★) $a$ est un réel non nul. Résoudre l’équation $ax + 3 = 0$, d’inconnue $x$. Pour quelle valeur de $a$ la solution vaut-elle $6$ ?

**I4.** (★★★, passerelle) La hauteur d’un ballon lancé est $h(t) = -5t^2 + 20t + 1$ (en mètres, $t$ en secondes). a) Résoudre $h(t) = 1$. b) En déduire à quel instant le ballon atteint sa hauteur maximale, en admettant la symétrie de la trajectoire.

**I5.** (★★★) Démontrer que, pour tous réels strictement positifs $a$ et $b$, $\dfrac{a}{b} + \dfrac{b}{a} \geqslant 2$.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** Un loueur de vélos propose : formule 1, $8$ € de frais fixes plus $3$ € par heure ; formule 2, $5$ € par heure. a) Exprimer le prix de chaque formule pour $t$ heures. b) Pour quelles durées la formule 1 est-elle plus avantageuse ? c) Retrouver le résultat sur un graphique.

**J2.** Un terrain rectangulaire a une longueur égale au double de sa largeur $x$. On l’entoure d’une clôture qui coûte $12$ € le mètre, et le budget est de $1\,080$ €. a) Quelle largeur maximale peut-on choisir ? b) Le terrain doit aussi avoir une aire d’au moins $800\,\mathrm{m}^2$ : résoudre $2x^2 \geqslant 800$ pour $x > 0$, puis donner toutes les largeurs possibles.

**J3.** (★★★) On cherche deux entiers consécutifs dont le produit vaut $132$. a) Montrer que le plus petit, $n$, vérifie $n^2 + n - 132 = 0$. b) Vérifier que $n^2 + n - 132 = (n - 11)(n + 12)$, puis conclure.

**J4.** (★★★, passerelle) Un réservoir contient $500$ litres et perd $12$ litres par jour. a) Exprimer le volume restant après $n$ jours. b) Au bout de combien de jours entiers restera-t-il moins de $100$ litres ?

### K. Situations ouvertes et programmation (★★)

**K1.** Compléter la fonction Python suivante, qui renvoie la solution de $ax + b = 0$ quand $a \neq 0$, et un message sinon.

```python
def resoudre(a, b):
    if a != 0:
        return ...
    elif b == 0:
        return "tous les réels"
    else:
        return ...
```

**K2.** Inventer une équation quotient dont l’unique « solution trouvée par le calcul » est en fait une valeur interdite, puis la résoudre.

**K3.** Combien de nombres entiers vérifient à la fois $3x - 2 > -11$ et $5 - x \geqslant 1$ ? Les lister.

---

## 11. Corrigés

### Exercices types

**A1. (modèle)**

> a) $\dfrac{5}{8} - \dfrac{3}{5} = \dfrac{25 - 24}{40} = \dfrac{1}{40} > 0$, donc $\dfrac{5}{8} > \dfrac{3}{5}$.  
> b) $\dfrac{7}{9} - \dfrac{11}{14} = \dfrac{98 - 99}{126} = -\dfrac{1}{126} < 0$, donc $\dfrac{7}{9} < \dfrac{11}{14}$.  
> c) $\dfrac{1}{3} + \dfrac{1}{4} = \dfrac{7}{12}$ et $\dfrac{7}{12} - \dfrac{3}{5} = \dfrac{35 - 36}{60} = -\dfrac{1}{60} < 0$, donc $\dfrac{1}{3} + \dfrac{1}{4} < \dfrac{3}{5}$.

**A2.** a) $(x + 3)^2 - (6x + 9) = x^2 + 6x + 9 - 6x - 9 = x^2 \geqslant 0$. b) $x^2 + 9 - 6x = (x - 3)^2 \geqslant 0$. Dans les deux cas, la différence est un carré, donc positive ou nulle.

**A3.** Premier article : $+10$ € et rapport $\dfrac{50}{40} = 1{,}25$. Second : $+20$ € et rapport $\dfrac{220}{200} = 1{,}1$. Le second a augmenté davantage en euros, mais le premier davantage en proportion ($+25\,\%$ contre $+10\,\%$).

**A4.** $\dfrac{a}{b} = 0{,}8 < 1$ avec $a$, $b > 0$, donc $a < b$ : $b$ est le plus grand. $\dfrac{b - a}{b} = 1 - \dfrac{a}{b} = 1 - 0{,}8 = 0{,}2$ : $a$ est inférieur de $20\,\%$ à $b$.

**B1.** a) $a + 5 < b + 5$ ; b) $3a < 3b$ ($3 > 0$) ; c) $-a > -b$ ($-1 < 0$) ; d) $-2a > -2b$, donc $1 - 2a > 1 - 2b$ ; e) $\dfrac{a}{4} < \dfrac{b}{4}$.

**B2. (modèle)**

> a) On ajoute $3$ : $4 \leqslant x + 3 \leqslant 7$.  
> b) On multiplie par $5 > 0$ : $5 \leqslant 5x \leqslant 20$.  
> c) On multiplie par $-1 < 0$, le sens change : $-4 \leqslant -x \leqslant -1$.  
> d) $2 \leqslant 2x \leqslant 8$, puis on soustrait $7$ : $-5 \leqslant 2x - 7 \leqslant 1$.  
> e) On multiplie par $-3 < 0$ : $-12 \leqslant -3x \leqslant -3$, puis on ajoute $10$ : $-2 \leqslant 10 - 3x \leqslant 7$.

**B3.** Somme : $2 + (-1) \leqslant a + b \leqslant 3 + 4$, soit $1 \leqslant a + b \leqslant 7$. Différence : $-4 \leqslant -b \leqslant 1$, puis on additionne avec $2 \leqslant a \leqslant 3$ : $-2 \leqslant a - b \leqslant 4$.

**B4.** $8{,}3 \leqslant L + \ell \leqslant 8{,}7$, donc $16{,}6 \leqslant 2(L + \ell) \leqslant 17{,}4$ : le périmètre est compris entre $16{,}6\,\mathrm{m}$ et $17{,}4\,\mathrm{m}$.

**B5.** a) Faux : en multipliant par $-2 < 0$, le sens change, $-2x > -6$. b) Vrai : si $x > 2$, alors $x$ est positif et $x \times x > 2 \times x > 2 \times 2$. c) Faux : contre-exemple $x = -3 < 2$, mais $(-3)^2 = 9 > 4$.

**C1.** a) $x = 3 - 7 = -4$ ; b) $x = -\dfrac{10}{4} = -\dfrac{5}{2}$ ; c) $3x = 18$, $x = 6$ ; d) $-2x = 8$, $x = -4$ ; e) $x = -10$. Dans chaque cas, $S$ contient une seule valeur : $S = \{-4\}$, $\left\{-\dfrac{5}{2}\right\}$, $\{6\}$, $\{-4\}$, $\{-10\}$.

**C2. (modèle)**

> a) $7x - 3x = 8 + 4 \iff 4x = 12 \iff x = 3$. $S = \{3\}$.  
> b) $2x - 6 = 5x + 3 \iff -3x = 9 \iff x = -3$. $S = \{-3\}$.  
> c) $4 - x - 1 = 2x \iff 3 = 3x \iff x = 1$. $S = \{1\}$.  
> d) On multiplie les deux membres par $6$ : $3x + 2x = 60 \iff 5x = 60 \iff x = 12$. $S = \{12\}$.

**C3.** a) $6x - 2 = 6x + 5 \iff -2 = 5$ : faux, $S = \varnothing$. b) $5x + 10 - 3x = 2x + 10 \iff 2x + 10 = 2x + 10$ : toujours vrai, $S = \mathbb{R}$.

**C4.** $3x - 7 = 5 - x \iff 4x = 12 \iff x = 3$. Les deux expressions valent alors $2$.

**C5.** Soit $x$ la part de la première (en €). $x + (x + 6) + 2x = 84 \iff 4x = 78 \iff x = 19{,}5$. Parts : $19{,}50$ €, $25{,}50$ € et $39$ € (total $84$ €).

**D1.** a) $S = \{-1\,;4\}$ ; b) $3x + 2 = 0$ ou $5 - x = 0$ : $S = \left\{-\dfrac{2}{3}\,;5\right\}$ ; c) $S = \left\{0\,;\dfrac{7}{2}\right\}$ ; d) $x + 3 = 0$ : $S = \{-3\}$.

**D2. (modèle)**

> a) $25 > 0$ : $x = 5$ ou $x = -5$, $S = \{-5\,;5\}$.  
> b) $5 > 0$ : $S = \left\{-\sqrt{5}\,;\sqrt{5}\right\}$.  
> c) Un carré n’est jamais négatif : $S = \varnothing$.  
> d) $x^2 = 9$ : $S = \{-3\,;3\}$.  
> e) $x^2 = 12$ et $\sqrt{12} = 2\sqrt{3}$ : $S = \left\{-2\sqrt{3}\,;2\sqrt{3}\right\}$.

**D3.** a) $x(x - 5) = 0$ : $S = \{0\,;5\}$. b) $(2x - 3)(2x + 3) = 0$ : $S = \left\{-\dfrac{3}{2}\,;\dfrac{3}{2}\right\}$. c) $x^2 + 2x = 0 \iff x(x + 2) = 0$ : $S = \{-2\,;0\}$. d) $(x - 1)(x + 4) - 3(x - 1) = 0 \iff (x - 1)(x + 1) = 0$ : $S = \{-1\,;1\}$.

**D4.** a) $x + 2 = 4$ ou $x + 2 = -4$ : $S = \{-6\,;2\}$. b) $2x - 1 = \sqrt{3}$ ou $2x - 1 = -\sqrt{3}$ : $S = \left\{\dfrac{1 - \sqrt{3}}{2}\,;\dfrac{1 + \sqrt{3}}{2}\right\}$. c) $(x - 5)^2 = -1$ : $S = \varnothing$.

**D5.** $x^2 = 8 \times 4{,}5 = 36$ et $x > 0$ (longueur) : $x = 6\,\mathrm{cm}$. La solution $-6$ est écartée car une longueur est positive.

**E1. (modèle)**

> a) Valeur interdite $-2$. Le quotient est nul si et seulement si $x - 4 = 0$ et $x \neq -2$ : $S = \{4\}$.  
> b) Valeur interdite $0$. Pour $x \neq 0$ : $3 = 6x \iff x = \dfrac{1}{2}$, qui n’est pas interdit : $S = \left\{\dfrac{1}{2}\right\}$.  
> c) Valeur interdite $2$. Pour $x \neq 2$ : $x + 1 = 3(x - 2) \iff x + 1 = 3x - 6 \iff 7 = 2x \iff x = \dfrac{7}{2}$, qui n’est pas interdit : $S = \left\{\dfrac{7}{2}\right\}$.

**E2.** a) Valeur interdite $-3$. $2x - 1 = 2x + 6 \iff -1 = 6$ : faux, $S = \varnothing$. b) Valeurs interdites $1$ et $-1$. On multiplie par $(x - 1)(x + 1) \neq 0$ : $5(x + 1) = 3(x - 1) \iff 5x + 5 = 3x - 3 \iff 2x = -8 \iff x = -4$, non interdit : $S = \{-4\}$.

**E3.** Valeur interdite $-3$. Le numérateur $(x - 3)(x + 3)$ est nul pour $x = 3$ ou $x = -3$ ; on élimine $-3$ : $S = \{3\}$.

**E4.** $x$ est un entier non nul. $\dfrac{180 + 12x}{x} = 16 \iff 180 + 12x = 16x \iff 180 = 4x \iff x = 45$ : pour $45$ personnes.

**F1.** a) $x > -3$ : $S = \left]-3\,;+\infty\right[$. b) $x \leqslant -2$ : $S = \left]-\infty\,;-2\right]$. c) On divise par $-5 < 0$, le sens change : $x > -3$, $S = \left]-3\,;+\infty\right[$. d) $2x \geqslant 10$, $x \geqslant 5$ : $S = \left[5\,;+\infty\right[$.

**F2. (modèle)**

> a) $4x - x < -8 - 1 \iff 3x < -9 \iff x < -3$ (division par $3 > 0$) : $S = \left]-\infty\,;-3\right[$.  
> b) $2x - 2 \geqslant 5x + 4 \iff -3x \geqslant 6 \iff x \leqslant -2$ (division par $-3 < 0$, le sens change) : $S = \left]-\infty\,;-2\right]$.  
> c) $-x - 2x > 9 - 3 \iff -3x > 6 \iff x < -2$ : $S = \left]-\infty\,;-2\right[$.  
> d) On multiplie par $6 > 0$ : $3(x - 1) \leqslant 2(x + 1) \iff 3x - 3 \leqslant 2x + 2 \iff x \leqslant 5$ : $S = \left]-\infty\,;5\right]$.

**F3.** $-3x \leqslant 6 \iff x \geqslant -2$ (division par $-3$, le sens change) : $S = \left[-2\,;+\infty\right[$. Sur la droite : trait de $-2$ jusqu’au bout de la flèche, crochet en $-2$ tourné vers le trait (borne comprise).

**F4.** $2x - 1 > 3 \iff x > 2$ et $x + 4 \leqslant 10 \iff x \leqslant 6$. Les deux conditions ensemble : $S = \left]2\,;+\infty\right[ \cap \left]-\infty\,;6\right] = \left]2\,;6\right]$.

**F5.** Soit $n$ le nombre de SMS supplémentaires (entier naturel). $12 + 0{,}15n \leqslant 20 \iff 0{,}15n \leqslant 8 \iff n \leqslant \dfrac{8}{0{,}15} \approx 53{,}3$. On peut envoyer au plus $53$ SMS supplémentaires.

### Exercices atypiques

**H1.** En divisant par $-3$, qui est négatif, il faut **changer le sens** : $x < -4$, $S = \left]-\infty\,;-4\right[$. Par exemple, $x = 0$ vérifie $x > -4$ mais pas $-3x > 12$.

**H2. (modèle)**

> En divisant par $x$, Clara a supposé $x \neq 0$ sans le dire, et elle a perdu la solution $0$ (en effet $0^2 = 4 \times 0$).  
> Correction : $x^2 - 4x = 0 \iff x(x - 4) = 0$. Un produit est nul si et seulement si l’un de ses facteurs est nul : $x = 0$ ou $x = 4$. Donc $S = \{0\,;4\}$.

**H3.** La propriété du produit nul ne s’applique que si le produit vaut $0$. Pour $x = 12$ : $(12 - 2)(12 + 1) = 130 \neq 10$. Il faut écrire $(x - 2)(x + 1) - 10 = 0$, soit $x^2 - x - 12 = 0$, puis factoriser : $(x - 4)(x + 3) = 0$, donc $S = \{-3\,;4\}$.

**H4.** Il manque la solution négative : $(-4)^2 = 16$. $S = \{-4\,;4\}$.

**H5.** $2$ est une valeur interdite (le dénominateur $x - 2$ s’annule). La seule « solution » trouvée est interdite, donc $S = \varnothing$. On le voit aussi en simplifiant : pour $x \neq 2$, le quotient vaut $x + 2$, et $x + 2 = 4$ donne $x = 2$, interdit.

**I1.** Par exemple : a) $x + 3 = 0$ ; b) $x + 1 = x + 2$ ; c) $2(x + 1) = 2x + 2$.

**I2.** Un carré est toujours positif ou nul : $(x - 1)^2 = -5$ est impossible, $S = \varnothing$. Pour la même raison, $(x - 1)^2 \geqslant 0 > -5$ pour tout réel $x$ : l’inéquation est toujours vraie, $S = \mathbb{R}$.

**I3.** $ax = -3 \iff x = -\dfrac{3}{a}$ (car $a \neq 0$), donc $S = \left\{-\dfrac{3}{a}\right\}$. La solution vaut $6$ si $-\dfrac{3}{a} = 6$, soit $a = -\dfrac{1}{2}$.

**I4.** a) $-5t^2 + 20t + 1 = 1 \iff -5t^2 + 20t = 0 \iff -5t(t - 4) = 0 \iff t = 0$ ou $t = 4$. b) Le ballon est à la même hauteur aux instants $0$ et $4$ ; par symétrie, la hauteur maximale est atteinte au milieu, à $t = 2$ secondes (et $h(2) = 21\,\mathrm{m}$).

**I5. (modèle)**

> On compare par différence et on réduit au même dénominateur $ab$ :
> $$\dfrac{a}{b} + \dfrac{b}{a} - 2 = \dfrac{a^2 + b^2 - 2ab}{ab} = \dfrac{(a - b)^2}{ab}.$$
> Le numérateur est un carré, donc positif ou nul ; le dénominateur $ab$ est strictement positif, car $a > 0$ et $b > 0$. Le quotient est donc positif ou nul.  
> Conclusion : $\dfrac{a}{b} + \dfrac{b}{a} \geqslant 2$, avec égalité si et seulement si $a = b$.

**J1. (modèle)**

> a) Formule 1 : $8 + 3t$ euros ; formule 2 : $5t$ euros, avec $t$ la durée en heures ($t > 0$).  
> b) La formule 1 est plus avantageuse si $8 + 3t < 5t \iff 8 < 2t \iff t > 4$. Elle est donc plus avantageuse pour une location de plus de $4$ heures ; pour $4$ heures, les deux coûtent $20$ €.  
> c) On trace les droites d’équations $y = 8 + 3t$ et $y = 5t$ : elles se coupent au point de coordonnées $(4\,;20)$, et la première est sous la seconde pour $t > 4$ (même lecture que le schéma du § 7).

**J2.** a) Périmètre : $2(x + 2x) = 6x$ mètres ; coût $12 \times 6x = 72x$. On résout $72x \leqslant 1\,080 \iff x \leqslant 15$ : largeur au plus $15\,\mathrm{m}$. b) $2x^2 \geqslant 800 \iff x^2 \geqslant 400$ ; pour $x > 0$, cela équivaut à $x \geqslant 20$ (deux nombres positifs sont rangés comme leurs carrés). Il faudrait $x \geqslant 20$ et $x \leqslant 15$ : **aucune** largeur ne convient, le budget est insuffisant.

**J3.** a) Les entiers sont $n$ et $n + 1$ : $n(n + 1) = 132 \iff n^2 + n - 132 = 0$. b) $(n - 11)(n + 12) = n^2 + 12n - 11n - 132 = n^2 + n - 132$. Produit nul : $n = 11$ ou $n = -12$. Les solutions sont $11$ et $12$, ou $-12$ et $-11$.

**J4.** a) $V(n) = 500 - 12n$ litres. b) $500 - 12n < 100 \iff -12n < -400 \iff n > \dfrac{400}{12} \approx 33{,}3$. Il restera moins de $100$ litres à partir du $34^{\text{e}}$ jour.

**K1. (modèle)**

> Si $a \neq 0$, $ax + b = 0 \iff x = -\dfrac{b}{a}$. Si $a = 0$ et $b \neq 0$, l’équation devient $b = 0$, qui est faux : pas de solution.

```python
def resoudre(a, b):
    if a != 0:
        return -b / a
    elif b == 0:
        return "tous les réels"
    else:
        return "pas de solution"
```

**K2.** Par exemple $\dfrac{x^2 - 9}{x - 3} = 6$. Valeur interdite $3$. Pour $x \neq 3$, $x^2 - 9 = 6x - 18 \iff x^2 - 6x + 9 = 0 \iff (x - 3)^2 = 0 \iff x = 3$, interdit : $S = \varnothing$.

**K3.** $3x - 2 > -11 \iff x > -3$ et $5 - x \geqslant 1 \iff x \leqslant 4$. Les entiers de $\left]-3\,;4\right]$ sont $-2, -1, 0, 1, 2, 3, 4$ : il y en a $7$.

---

## 12. Liens avec les autres chapitres

- **Chapitre 1** (intervalles) : les solutions d’une inéquation s’écrivent avec des intervalles ; intersection pour un système.
- **Chapitre 4** (calcul littéral) : factoriser pour résoudre ; valeurs interdites.
- **Chapitre 8** (droites) : un système de deux équations du premier degré correspond à l’intersection de deux droites.
- **Chapitres 9 à 12** (fonctions) : résoudre $f(x) = k$ ou $f(x) < k$ graphiquement ; sens de variation d’une fonction affine et règle du produit par un négatif ; signe d’un produit, d’un quotient.
- **Chapitre 13** (évolutions) : comparaison par rapport et coefficient multiplicateur.
- **Chapitre 17** (logique) : équivalence $\iff$ entre deux équations ; « ou » dans le produit nul.

---

## 13. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Comparer | signe de $b - a$ ; ou $\dfrac{b}{a}$ si positifs | $\dfrac{3}{7} - \dfrac{5}{12} = \dfrac{1}{84}$ | série A |
| Encadrer | opérations une à une ; négatif : sens changé | $-2 \leqslant x \leqslant 3 \Rightarrow -5 \leqslant 4 - 3x \leqslant 10$ | série B |
| Équation du 1er degré | regrouper, diviser ; $S = \varnothing$ ou $\mathbb{R}$ possibles | $3x - 3 = 3x + 2$ : $S = \varnothing$ | série C |
| Produit nul, $x^2 = a$ | ramener à $0$, factoriser ; $\pm\sqrt{a}$ | $x^2 = 3x$ : $S = \{0\,;3\}$ | série D |
| Équation quotient | valeurs interdites au début et à la fin | $\dfrac{2x + 1}{x - 3} = 5$ : $S = \left\{\dfrac{16}{3}\right\}$ | série E |
| Inéquation | sens changé si on divise par un négatif | $3 - 2x > 7$ : $S = \left]-\infty\,;-2\right[$ | série F |
| Modéliser | inconnue, traduction, résolution, phrase | tarif A dès $11$ séances | J1, J2 |

**Pièges à éviter :** diviser par un négatif sans changer le sens ; diviser par $x$ ; produit nul sans « $= 0$ » ; oublier $-\sqrt{a}$ ; garder une valeur interdite ; soustraire deux inégalités.

---

*Version v0.1 — chapitre 5 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 10 exemples guidés, démonstrations des règles sur les inégalités et de la résolution de $x^2 = a$, 2 passerelles vers la première, 6 figures SVG (générateur `outils/figures/gen-05-inegalites-equations.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-05.py`.*
