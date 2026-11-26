# Calcul littéral et expressions algébriques

> Compendium seconde — chapitre 4, partie « Nombres et calculs, algèbre » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une même expression peut s’écrire sous plusieurs **formes** (développée, factorisée…) ; en seconde, on apprend à passer de l’une à l’autre et surtout à **choisir** la forme qui rend un problème facile.

À la fin de ce chapitre, je sais :

1. Développer et réduire une expression, y compris avec des parenthèses précédées d’un signe « $-$ ».
2. Utiliser les trois identités remarquables dans les deux sens.
3. Factoriser une expression (facteur commun, identités remarquables).
4. Choisir la forme la plus adaptée (développée réduite ou factorisée) pour calculer une valeur, résoudre une équation ou démontrer une propriété.
5. Repérer les **valeurs interdites** d’une expression fractionnaire et réduire au même dénominateur.
6. Exprimer une variable en fonction des autres dans une formule ($U = RI$, $d = vt$, $V = \pi r^2 h$, $ax + by = c$).

> **Prérequis.** Collège : simple et double distributivité, identités remarquables (rencontrées en troisième), réduction d’une expression, calcul sur les fractions. Chapitre 3 : puissances et racines carrées.

---

## 1. Développer et réduire

### 1.1 Les règles

**Développer**, c’est transformer un produit en somme ; **réduire**, c’est regrouper les termes de même nature ($x^2$ avec $x^2$, $x$ avec $x$, constantes entre elles).

> **Propriété (distributivité).** Pour tous réels $k$, $a$, $b$, $c$, $d$ :
> $$k(a + b) = ka + kb \qquad (a + b)(c + d) = ac + ad + bc + bd.$$

Le schéma ci-dessous montre la double distributivité avec des aires : le grand rectangle est la somme des quatre petits.

![Rectangle de côtés a + b et c + d découpé en quatre rectangles d’aires ac, bc, ad et bd : (a + b)(c + d) = ac + ad + bc + bd](figures/double-distributivite.svg)

> **Règle du signe « $-$ » devant une parenthèse.** $-(a + b - c) = -a - b + c$ : on change le signe de **chaque** terme. C’est la distributivité avec $k = -1$.

**Exemple guidé 1.** Développer et réduire $A = 3(2x - 5) - (x - 4)(2x + 1)$.

**Réflexion.** Le signe « $-$ » porte sur **tout** le produit $(x - 4)(2x + 1)$ : on développe d’abord ce produit **entre crochets**, puis on enlève les crochets en changeant tous les signes.

> $3(2x - 5) = 6x - 15$.  
> $(x - 4)(2x + 1) = 2x^2 + x - 8x - 4 = 2x^2 - 7x - 4$.  
> $A = 6x - 15 - \left[2x^2 - 7x - 4\right] = 6x - 15 - 2x^2 + 7x + 4 = -2x^2 + 13x - 11$.

**Contrôle.** Pour $x = 1$ : l’expression de départ donne $3 \times (-3) - (-3) \times 3 = -9 + 9 = 0$, et la forme réduite $-2 + 13 - 11 = 0$ ✓. Un test numérique sert à **détecter** une erreur ; il ne remplace pas le calcul.

> **Erreur fréquente.** « Tu n’as changé que le premier signe » : écrire $-(2x^2 - 7x - 4) = -2x^2 - 7x - 4$. Le signe « $-$ » s’applique à **chaque** terme : $-2x^2 + 7x + 4$.

> **Erreur fréquente.** « Tu n’as multiplié que le premier terme » : $3(2x - 5) = 6x - 5$. Le facteur $3$ multiplie **tous** les termes de la parenthèse : $6x - 15$.

### 1.2 Le calcul littéral pour démontrer

**Exemple guidé 2.** On choisit un nombre, on lui ajoute $3$, on élève le résultat au carré, puis on retranche le carré du nombre de départ. Démontrer que le résultat est toujours un multiple de $3$ quand on part d’un entier.

**Réflexion.** On appelle $x$ le nombre de départ et on traduit chaque étape. Le schéma ci-dessous montre ce qui reste quand on retire $x^2$ du carré de côté $x + 3$.

![Carré de côté x + 3 dont on retire le carré x² : il reste deux bandes 3x et un carré de 9, soit (x + 3)² − x² = 6x + 9 = 3(2x + 3)](figures/programme-calcul-aire.svg)

> Le programme donne $(x + 3)^2 - x^2 = x^2 + 6x + 9 - x^2 = 6x + 9 = 3(2x + 3)$.  
> Si $x$ est un entier, $2x + 3$ est un entier : le résultat est un multiple de $3$ (chapitre 2, § 1).

**Contrôle.** On a remplacé « essayer des nombres » par un **calcul valable pour tout $x$** : c’est cela, démontrer. On lit même plus : le résultat est $3$ fois un nombre **impair** ($2x + 3$).

---

## 2. Identités remarquables

> **Propriété.** Pour tous réels $a$ et $b$ :
> $$(a + b)^2 = a^2 + 2ab + b^2 \qquad (a - b)^2 = a^2 - 2ab + b^2 \qquad (a - b)(a + b) = a^2 - b^2$$
>
> *Démonstration.* On développe avec la double distributivité :  
> $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$ (car $ba = ab$).  
> $(a - b)^2 = (a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$.  
> $(a - b)(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2$ : les deux termes en $ab$ s’annulent.

Les deux schémas ci-dessous illustrent la première et la troisième identité avec des aires (pour $a > b > 0$).

![Carré de côté a + b découpé en un carré a², un carré b² et deux rectangles ab : (a + b)² = a² + 2ab + b², et non a² + b²](figures/carre-somme.svg)

![Un carré a² auquel on retire un carré b² ; la bande restante se recompose en un rectangle de côtés a + b et a − b : a² − b² = (a − b)(a + b)](figures/difference-carres.svg)

**Exemple guidé 3.** Développer : a) $(2x + 3)^2$ ; b) $(x - 5)^2$ ; c) $(3x - 1)(3x + 1)$ ; d) $\left(\dfrac{x}{2} - 4\right)^2$.

**Réflexion.** On repère $a$ et $b$ **avant** d’écrire : dans $(2x + 3)^2$, $a = 2x$ (et pas $x$), donc $a^2 = 4x^2$.

> a) $a = 2x$, $b = 3$ : $(2x)^2 + 2 \times 2x \times 3 + 3^2 = 4x^2 + 12x + 9$.  
> b) $a = x$, $b = 5$ : $x^2 - 10x + 25$.  
> c) $a = 3x$, $b = 1$ : $(3x)^2 - 1^2 = 9x^2 - 1$.  
> d) $a = \dfrac{x}{2}$, $b = 4$ : $\dfrac{x^2}{4} - 2 \times \dfrac{x}{2} \times 4 + 16 = \dfrac{x^2}{4} - 4x + 16$.

**Contrôle.** a) Pour $x = 1$ : $(2 + 3)^2 = 25$ et $4 + 12 + 9 = 25$ ✓.

> **Erreur fréquente.** « $(x + 5)^2 = x^2 + 25$ » : il manque le **double produit** $2 \times x \times 5 = 10x$. Le schéma du carré le montre : il y a deux rectangles $ab$. Pour $x = 1$ : $(1 + 5)^2 = 36$, alors que $1 + 25 = 26$.

> **Erreur fréquente.** « $(2x)^2 = 2x^2$ » : le carré porte sur le $2$ **et** sur le $x$ : $(2x)^2 = 4x^2$.

**Exemple guidé 4 (calcul mental).** Calculer sans calculatrice $101^2$, $49 \times 51$ et $99^2$.

> $101^2 = (100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$.  
> $49 \times 51 = (50 - 1)(50 + 1) = 2\,500 - 1 = 2\,499$.  
> $99^2 = (100 - 1)^2 = 10\,000 - 200 + 1 = 9\,801$.

*Pour aller plus loin (★★★).* En développant de la même façon : $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ et $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ (on écrit $(a + b)^3 = (a + b)^2(a + b)$, puis on distribue).

---

## 3. Factoriser

**Factoriser**, c’est transformer une somme en **produit**. C’est le sens inverse du développement.

> **Méthode — Factoriser une expression.**
> 1. Chercher un **facteur commun** à tous les termes (un nombre, $x$, une parenthèse entière) : $ka + kb = k(a + b)$.
> 2. Sinon, reconnaître une **identité remarquable** : $a^2 + 2ab + b^2 = (a + b)^2$, $a^2 - 2ab + b^2 = (a - b)^2$, $a^2 - b^2 = (a - b)(a + b)$.
> 3. Contrôler en redéveloppant de tête.

**Exemple guidé 5.** Factoriser : a) $5x^2 - 15x$ ; b) $(x + 2)(3x - 1) - (x + 2)(x + 4)$ ; c) $9x^2 - 12x + 4$ ; d) $25 - (x + 1)^2$.

**Réflexion.** a) et b) : facteur commun ($5x$, puis la parenthèse $(x + 2)$). c) Trois termes avec deux carrés $9x^2 = (3x)^2$ et $4 = 2^2$ : on teste une identité. d) Une différence de deux carrés.

> a) $5x^2 - 15x = 5x \times x - 5x \times 3 = 5x(x - 3)$.  
> b) Le facteur commun est $(x + 2)$ : $(x + 2)\left[(3x - 1) - (x + 4)\right] = (x + 2)(3x - 1 - x - 4) = (x + 2)(2x - 5)$.  
> c) $9x^2 = (3x)^2$, $4 = 2^2$ et $2 \times 3x \times 2 = 12x$ : c’est $a^2 - 2ab + b^2$ avec $a = 3x$, $b = 2$. Donc $9x^2 - 12x + 4 = (3x - 2)^2$.  
> d) $25 - (x + 1)^2 = 5^2 - (x + 1)^2 = \left[5 - (x + 1)\right]\left[5 + (x + 1)\right] = (4 - x)(6 + x)$.

**Contrôle.** On redéveloppe : c) $(3x - 2)^2 = 9x^2 - 12x + 4$ ✓ ; d) $(4 - x)(6 + x) = 24 + 4x - 6x - x^2 = 24 - 2x - x^2$, et $25 - (x^2 + 2x + 1) = 24 - 2x - x^2$ ✓.

> **Erreur fréquente.** Oublier les crochets en b) : $(x + 2)(3x - 1 - x + 4)$. Le signe « $-$ » devant la seconde parenthèse change **les deux** signes de $(x + 4)$ : on obtient $-x - 4$.

> **Erreur fréquente.** Factoriser à moitié : $5x^2 - 15x = 5(x^2 - 3x)$ n’est pas faux, mais n’est pas « complètement » factorisé : $x$ est encore commun aux deux termes.

> **Erreur fréquente.** « $x^2 + 9 = (x + 3)^2$ ». Faux : il manque $6x$. Et $x^2 + 9$ n’est pas une différence de carrés : il est **impossible** de le factoriser en seconde.

---

## 4. Choisir la forme adaptée

Une même expression a plusieurs formes ; chacune répond facilement à certaines questions.

> **Méthode — Quelle forme choisir ?**
> - **Forme factorisée** : pour résoudre $f(x) = 0$ (produit nul, chapitre 5) ou étudier un signe (chapitre 11).
> - **Forme développée réduite** : pour calculer une image comme $f(0)$, ou résoudre $f(x) = c$ quand $c$ est le terme constant.
> - **Forme « carré + constante »** (comme $(x - 1)^2 - 4$) : pour trouver un minimum ou un maximum (chapitre 10).

**Exemple guidé 6.** Soit $f(x) = (x - 1)^2 - 4$. a) Montrer que $f(x) = x^2 - 2x - 3$ et que $f(x) = (x - 3)(x + 1)$. b) En choisissant la forme adaptée : calculer $f(0)$ ; résoudre $f(x) = 0$ ; résoudre $f(x) = -3$ ; montrer que $f(x) \geqslant -4$ pour tout $x$.

**Réflexion.** On démontre les deux autres formes **à partir** de la forme donnée. Puis, pour chaque question, on cherche la forme où la réponse « se lit ».

> a) Développée : $(x - 1)^2 - 4 = x^2 - 2x + 1 - 4 = x^2 - 2x - 3$.  
> Factorisée : $(x - 1)^2 - 4 = (x - 1)^2 - 2^2 = (x - 1 - 2)(x - 1 + 2) = (x - 3)(x + 1)$.  
> b) $f(0)$ : forme développée, $f(0) = -3$.  
> $f(x) = 0$ : forme factorisée, $(x - 3)(x + 1) = 0$. Un produit est nul si et seulement si l’un de ses facteurs est nul : $x = 3$ ou $x = -1$.  
> $f(x) = -3$ : forme développée, $x^2 - 2x - 3 = -3 \iff x^2 - 2x = 0 \iff x(x - 2) = 0 \iff x = 0$ ou $x = 2$.  
> Minimum : forme $(x - 1)^2 - 4$. Un carré est positif ou nul, donc $(x - 1)^2 - 4 \geqslant -4$, avec égalité pour $x = 1$.

**Contrôle.** $f(3) = (3 - 1)^2 - 4 = 0$ ✓ et $f(2) = 1 - 4 = -3$ ✓ avec la forme de départ.

> **Erreur fréquente.** Résoudre $x^2 - 2x - 3 = 0$ en « isolant $x$ » : $x^2 - 2x = 3$, puis bloquer. Avec deux termes en $x$ de degrés différents, on ne peut pas isoler $x$ : il faut **factoriser**.

---

## 5. Expressions fractionnaires ; valeurs interdites

> **Définition.** Dans une expression qui contient un quotient, les **valeurs interdites** sont les valeurs de $x$ qui annulent un dénominateur : on ne peut pas diviser par $0$.

> **Méthode — Réduire au même dénominateur.**
> 1. Chercher les valeurs interdites (dénominateurs nuls).
> 2. Écrire chaque terme avec le dénominateur commun (souvent le **produit** des dénominateurs).
> 3. Additionner les numérateurs, réduire ; ne simplifier que par un **facteur** commun.

**Exemple guidé 7.** a) Donner la valeur interdite de $A(x) = \dfrac{2}{x - 3} + 1$, puis l’écrire avec un seul quotient. b) Même question pour $B(x) = \dfrac{1}{x} - \dfrac{1}{x + 1}$.

> a) $x - 3 = 0 \iff x = 3$ : la valeur interdite est $3$. Pour $x \neq 3$ :
> $$A(x) = \dfrac{2}{x - 3} + \dfrac{x - 3}{x - 3} = \dfrac{2 + x - 3}{x - 3} = \dfrac{x - 1}{x - 3}.$$
> b) Valeurs interdites : $0$ et $-1$. Pour $x \neq 0$ et $x \neq -1$, le dénominateur commun est $x(x + 1)$ :
> $$B(x) = \dfrac{x + 1}{x(x + 1)} - \dfrac{x}{x(x + 1)} = \dfrac{x + 1 - x}{x(x + 1)} = \dfrac{1}{x(x + 1)}.$$

**Contrôle.** Pour $x = 1$ : $\dfrac{1}{1} - \dfrac{1}{2} = \dfrac{1}{2}$ et $\dfrac{1}{1 \times 2} = \dfrac{1}{2}$ ✓.

> **Erreur fréquente.** Simplifier « à travers » un signe $+$ : $\dfrac{x + 3}{x} = 3$, ou $\dfrac{x + 3}{x} = 1 + 3$. Faux : $\dfrac{x + 3}{x} = \dfrac{x}{x} + \dfrac{3}{x} = 1 + \dfrac{3}{x}$. On ne simplifie que par un **facteur** commun au numérateur et au dénominateur (chapitre 2, § 4).

> **Erreur fréquente.** Oublier la valeur interdite à la fin. Le résultat $\dfrac{x - 1}{x - 3}$ n’a de sens que pour $x \neq 3$ ; on le précise.

---

## 6. Isoler une variable dans une formule

En physique et en économie, une même formule sert à calculer n’importe laquelle de ses lettres. Isoler une variable, c’est résoudre une équation dont l’**inconnue** est cette lettre et dont les autres lettres sont des **paramètres**.

> **Méthode — Exprimer une variable en fonction des autres.**
> 1. Faire passer d’un côté tout ce qui contient la variable cherchée, de l’autre le reste (on ajoute ou on soustrait la même chose aux deux membres).
> 2. Diviser les deux membres par le facteur de la variable (supposé **non nul**).
> 3. Si la variable est au carré et **positive** (une longueur, une vitesse…), prendre la racine carrée.

**Exemple guidé 8.** a) $U = RI$ (loi d’Ohm, $R \neq 0$) : exprimer $I$. b) $V = \pi r^2 h$ (volume d’un cylindre, voir le schéma ci-dessous) : exprimer $h$, puis $r$. c) $3x + 2y = 12$ : exprimer $y$ en fonction de $x$.

![Cylindre de rayon r et de hauteur h, de volume V = πr²h ; on en déduit h = V / (πr²) et, comme r est positif, r = √(V / (πh))](figures/cylindre-isoler.svg)

> a) On divise les deux membres par $R$ : $I = \dfrac{U}{R}$.  
> b) On divise par $\pi r^2$ (non nul) : $h = \dfrac{V}{\pi r^2}$.  
> Pour $r$ : on divise par $\pi h$, donc $r^2 = \dfrac{V}{\pi h}$ ; comme $r > 0$, $r = \sqrt{\dfrac{V}{\pi h}}$.  
> c) On soustrait $3x$ : $2y = 12 - 3x$ ; on divise par $2$ : $y = 6 - \dfrac{3}{2}x$, soit $y = -1{,}5x + 6$.

**Contrôle.** c) Avec $x = 2$ : $y = -3 + 6 = 3$, et $3 \times 2 + 2 \times 3 = 12$ ✓. La forme $y = -1{,}5x + 6$ est celle d’une **équation de droite** (chapitre 8).

**Exemple guidé 9 (énergie cinétique).** $E = \dfrac{1}{2}mv^2$, avec $E$ en joules, $m$ en kilogrammes et $v$ en mètres par seconde. Exprimer $v$, puis calculer la vitesse d’une balle de $0{,}5\,\mathrm{kg}$ dont l’énergie est $25\,\mathrm{J}$.

> On multiplie par $2$ : $2E = mv^2$ ; on divise par $m$ : $v^2 = \dfrac{2E}{m}$ ; comme $v \geqslant 0$, $v = \sqrt{\dfrac{2E}{m}}$.  
> $v = \sqrt{\dfrac{2 \times 25}{0{,}5}} = \sqrt{100} = 10\,\mathrm{m/s}$.

**Contrôle.** $\dfrac{1}{2} \times 0{,}5 \times 10^2 = 25$ ✓ : on retrouve l’énergie de l’énoncé.

> **Erreur fréquente.** Diviser un seul terme : de $2y = 12 - 3x$, écrire $y = 6 - 3x$. On divise **tout** le membre de droite par $2$ : $y = 6 - 1{,}5x$.

*Pour aller plus loin (★★★).* Pour deux réels strictement positifs $a$ et $b$, la **moyenne arithmétique** $\dfrac{a + b}{2}$ est toujours supérieure ou égale à la **moyenne géométrique** $\sqrt{ab}$. En effet, $\dfrac{a + b}{2} - \sqrt{ab} = \dfrac{a - 2\sqrt{a}\sqrt{b} + b}{2} = \dfrac{\left(\sqrt{a} - \sqrt{b}\right)^2}{2} \geqslant 0$. Le schéma ci-dessous en donne une preuve géométrique : la hauteur ne dépasse jamais le rayon.

![Demi-cercle de diamètre a + b ; la hauteur élevée au point qui sépare a et b mesure √(ab), le rayon mesure (a + b)/2 : la moyenne géométrique est inférieure à la moyenne arithmétique](figures/moyennes-demi-cercle.svg)

---

## 7. Mini-synthèse

> **À retenir.**
> - Développer : $k(a + b) = ka + kb$ et $(a + b)(c + d) = ac + ad + bc + bd$ ; un « $-$ » devant une parenthèse change **tous** les signes.
> - $(a + b)^2 = a^2 + 2ab + b^2$ ; $(a - b)^2 = a^2 - 2ab + b^2$ ; $(a - b)(a + b) = a^2 - b^2$.
> - Factoriser : facteur commun d’abord, puis identités ; contrôler en redéveloppant.
> - Forme factorisée pour $f(x) = 0$ ; forme développée pour $f(0)$ ; forme « carré + constante » pour un extremum.
> - Valeurs interdites : celles qui annulent un dénominateur ; on ne simplifie que par un facteur.
> - Isoler une variable : mêmes opérations sur les deux membres ; diviser par un facteur non nul.

---

## 8. Exercices types

### A. Développer et réduire (★)

**A1.** Développer et réduire : a) $4(3x - 2)$ ; b) $-2(5 - x)$ ; c) $x(x + 7)$ ; d) $-3x(2x - 1)$.

**A2.** Développer et réduire : a) $(x + 2)(x + 5)$ ; b) $(2x - 1)(x + 3)$ ; c) $(3 - x)(4x - 2)$ ; d) $(x - 1)(x^2 + x + 1)$.

**A3.** Développer et réduire : a) $5 - (2x - 3)$ ; b) $2(x + 1) - 3(x - 4)$ ; c) $x^2 - (x - 2)(x + 3)$ ; d) $(2x + 1)(x - 1) - (x + 1)(x - 2)$.

**A4.** On choisit un nombre, on le multiplie par $4$, on ajoute $8$, on divise par $2$, puis on retranche le double du nombre de départ. Montrer que l’on obtient toujours le même résultat.

**A5.** (★★) Montrer que, pour tout réel $x$, $(x + 1)(x + 2) - x(x + 3) = 2$.

### B. Identités remarquables (★ → ★★)

**B1.** Développer : a) $(x + 4)^2$ ; b) $(x - 3)^2$ ; c) $(x - 6)(x + 6)$ ; d) $(5x + 2)^2$ ; e) $(1 - 3x)^2$ ; f) $(2x - 7)(2x + 7)$.

**B2.** Développer : a) $\left(x + \dfrac{1}{2}\right)^2$ ; b) $\left(\dfrac{2}{3}x - 3\right)^2$ ; c) $\left(x - \sqrt{2}\right)\left(x + \sqrt{2}\right)$.

**B3.** Calculer sans calculatrice : a) $1\,001^2$ ; b) $998 \times 1\,002$ ; c) $29^2$ ; d) $10{,}2^2$.

**B4.** (★★) Développer et réduire $E = (2x + 1)^2 - (x - 3)^2$.

**B5.** (★★) Compléter : a) $(x + \ldots)^2 = x^2 + 14x + \ldots$ ; b) $(\ldots - 5)^2 = 9x^2 - \ldots + 25$ ; c) $(\ldots)(\ldots) = 16x^2 - 49$.

### C. Factoriser (★ → ★★)

**C1.** Factoriser : a) $6x + 18$ ; b) $x^2 - 4x$ ; c) $12x^2 + 8x$ ; d) $7x - 7$.

**C2.** Factoriser : a) $x^2 - 25$ ; b) $4x^2 - 9$ ; c) $x^2 + 6x + 9$ ; d) $x^2 - 10x + 25$ ; e) $16x^2 + 8x + 1$.

**C3.** (★★) Factoriser : a) $(x + 1)(2x + 3) + (x + 1)(x - 5)$ ; b) $(3x - 2)^2 - (3x - 2)(x + 4)$ ; c) $(2x - 1) - (2x - 1)(x + 3)$.

**C4.** (★★) Factoriser : a) $(x + 2)^2 - 9$ ; b) $(2x + 1)^2 - (x - 4)^2$ ; c) $x^2 - 3$.

**C5.** (★★) Factoriser $A = (x - 3)^2 + 2x - 6$.

### D. Choisir la forme adaptée (★★)

**D1.** On donne $f(x) = (x + 2)^2 - 9$. a) Développer et réduire $f(x)$. b) Factoriser $f(x)$. c) En utilisant la forme la plus adaptée : calculer $f(0)$, $f(-2)$ ; résoudre $f(x) = 0$ ; résoudre $f(x) = -5$.

**D2.** On donne $g(x) = 2x^2 - 8$. a) Factoriser $g(x)$. b) Résoudre $g(x) = 0$. c) Résoudre $g(x) = -8$.

**D3.** Un rectangle a pour longueur $x + 5$ et pour largeur $x + 1$ (en cm, $x > 0$). On retire dans un coin un carré de côté $x$. a) Exprimer l’aire restante en fonction de $x$, sous forme réduite. b) Pour quelle valeur de $x$ l’aire restante vaut-elle $29\,\mathrm{cm}^2$ ?

**D4.** (★★) On donne $h(x) = (3x - 1)^2 - 16$. a) Factoriser $h(x)$. b) Résoudre $h(x) = 0$. c) Quelle est la plus petite valeur prise par $h(x)$ ? Pour quel $x$ ?

### E. Expressions fractionnaires (★★)

**E1.** Donner les valeurs interdites : a) $\dfrac{3}{x + 4}$ ; b) $\dfrac{x}{2x - 5}$ ; c) $\dfrac{1}{x(x - 1)}$ ; d) $\dfrac{x + 1}{x^2 - 9}$.

**E2.** Écrire sous la forme d’un seul quotient, en précisant les valeurs interdites : a) $\dfrac{1}{x} + 2$ ; b) $3 - \dfrac{2}{x + 1}$ ; c) $\dfrac{1}{x - 1} + \dfrac{1}{x + 1}$.

**E3.** Montrer que, pour $x \neq -2$, $\dfrac{x^2 - 4}{x + 2} = x - 2$.

**E4.** (★★) Montrer que, pour $x \neq 0$, $\dfrac{x + 3}{x} - \dfrac{3}{x} = 1$.

**E5.** (★★) Montrer que, pour $x \neq 0$ et $x \neq 2$, $\dfrac{2}{x} - \dfrac{1}{x - 2} = \dfrac{x - 4}{x(x - 2)}$.

### F. Isoler une variable (★ → ★★)

**F1.** Exprimer : a) $t$ en fonction de $d$ et $v$ dans $d = vt$ ($v \neq 0$) ; b) $R$ en fonction de $U$ et $I$ dans $U = RI$ ; c) $c$ en fonction de $V$, $a$ et $b$ dans $V = abc$.

**F2.** Exprimer $y$ en fonction de $x$ : a) $2x + y = 7$ ; b) $x - 4y = 8$ ; c) $5x + 3y - 15 = 0$.

**F3.** L’aire d’un disque est $S = \pi r^2$. Exprimer $r$ en fonction de $S$, puis calculer le rayon d’un disque d’aire $50\,\mathrm{cm}^2$ (arrondi au millimètre).

**F4.** (★★) Le prix $P$ (en euros) d’une course de taxi est $P = 2{,}5 + 1{,}2d$, où $d$ est la distance en kilomètres. a) Exprimer $d$ en fonction de $P$. b) Quelle distance a-t-on parcourue pour $20{,}5$ € ?

**F5.** (★★) La formule de conversion des températures est $F = 1{,}8C + 32$. a) Exprimer $C$ en fonction de $F$. b) Convertir $98{,}6\,^\circ\mathrm{F}$ en degrés Celsius.

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Léa écrit : $(x + 3)^2 = x^2 + 9$. Montrer par un calcul que c’est faux, puis corriger.

**H2.** Adam développe : $7 - (3x - 2) = 7 - 3x - 2 = 5 - 3x$. Corriger.

**H3.** Inès factorise : $(x + 1)(x - 2) - (x + 1) = (x + 1)(x - 2)$. Où est l’erreur ? Corriger.

**H4.** Noé simplifie : $\dfrac{2x + 6}{2} = x + 6$. Corriger.

**H5.** Sofia isole $y$ dans $4x + 2y = 10$ : « $2y = 10 - 4x$, donc $y = 5 - 4x$ ». Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Démontrer que, pour tout réel $x$, $(x + 1)^2 - (x - 1)^2 = 4x$. En déduire, sans calculatrice, $1\,001^2 - 999^2$.

**I2.** (★★) Démontrer que le produit de deux entiers consécutifs, augmenté du plus grand des deux, est un carré parfait. (On pourra noter $n$ et $n + 1$ ces entiers.)

**I3.** (★★) On note $a$ et $b$ deux réels. Démontrer que $a^2 + b^2 \geqslant 2ab$. Dans quel cas a-t-on l’égalité ?

**I4.** (★★★) Développer $(a + b + c)^2$ en écrivant $a + b + c = (a + b) + c$. En déduire $111^2$ sans calculatrice.

**I5.** (★★★) Démontrer que, pour $a > 0$ et $b > 0$, $\dfrac{a + b}{2} \geqslant \sqrt{ab}$. Un rectangle a pour dimensions $4$ et $9$ : comparer son demi-périmètre et le double du côté du carré de même aire.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** Un jardin carré de côté $x$ mètres ($x > 2$) est entouré d’une allée de $1\,\mathrm{m}$ de large. a) Exprimer l’aire de l’allée en fonction de $x$, sous forme réduite. b) Quelle est la taille du jardin si l’allée a une aire de $48\,\mathrm{m}^2$ ?

**J2.** On considère $A = (2x - 3)^2 - (x + 1)^2$. a) Développer et réduire $A$. b) Factoriser $A$. c) Résoudre $A = 0$. d) Calculer $A$ pour $x = \sqrt{2}$, en choisissant la forme la plus pratique.

**J3.** (★★★) La résistance équivalente $R$ de deux résistances $R_1$ et $R_2$ montées en parallèle vérifie $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$. a) Montrer que $R = \dfrac{R_1 R_2}{R_1 + R_2}$. b) Calculer $R$ pour $R_1 = 30\,\Omega$ et $R_2 = 60\,\Omega$. c) Exprimer $R_2$ en fonction de $R$ et $R_1$.

### K. Situations ouvertes et programmation (★★)

**K1.** Voici une fonction Python. a) Que renvoie `f(5)` ? et `f(-2)` ? b) Écrire l’expression calculée en fonction de `x`, puis la simplifier.

```python
def f(x):
    a = x + 4
    b = x - 4
    return a * b + 16
```

**K2.** Trouver trois expressions différentes, l’une développée, l’une factorisée, l’une de la forme « carré + constante », égales à $x^2 - 6x + 8$ pour tout $x$. Pour chacune, donner une question à laquelle elle répond facilement.

**K3.** Un élève affirme : « Pour tout entier $n$, $n^2 + n + 41$ est un nombre premier. » Il l’a vérifié pour $n = 0, 1, 2, \ldots, 10$. A-t-il démontré sa conjecture ? Calculer l’expression pour $n = 40$ en la factorisant partiellement.

---

## 10. Corrigés

### Exercices types

**A1. (modèle)**

> On multiplie le facteur par **chaque** terme de la parenthèse, en respectant les signes.  
> a) $4 \times 3x - 4 \times 2 = 12x - 8$.  
> b) $-2 \times 5 - 2 \times (-x) = -10 + 2x$.  
> c) $x \times x + x \times 7 = x^2 + 7x$.  
> d) $-3x \times 2x - 3x \times (-1) = -6x^2 + 3x$.

**A2.** a) $x^2 + 5x + 2x + 10 = x^2 + 7x + 10$. b) $2x^2 + 6x - x - 3 = 2x^2 + 5x - 3$. c) $12x - 6 - 4x^2 + 2x = -4x^2 + 14x - 6$. d) $x^3 + x^2 + x - x^2 - x - 1 = x^3 - 1$.

**A3.** a) $5 - 2x + 3 = 8 - 2x$. b) $2x + 2 - 3x + 12 = -x + 14$. c) $(x - 2)(x + 3) = x^2 + x - 6$, donc $x^2 - \left[x^2 + x - 6\right] = -x + 6$. d) $(2x + 1)(x - 1) = 2x^2 - x - 1$ et $(x + 1)(x - 2) = x^2 - x - 2$ ; la différence vaut $2x^2 - x - 1 - x^2 + x + 2 = x^2 + 1$.

**A4.** Avec $x$ le nombre de départ : $\dfrac{4x + 8}{2} - 2x = 2x + 4 - 2x = 4$. On obtient toujours $4$.

**A5.** $(x + 1)(x + 2) = x^2 + 3x + 2$ et $x(x + 3) = x^2 + 3x$. La différence vaut $x^2 + 3x + 2 - x^2 - 3x = 2$, pour tout réel $x$.

**B1. (modèle)**

> On repère $a$ et $b$, puis on applique l’identité.  
> a) $a = x$, $b = 4$ : $x^2 + 8x + 16$.  
> b) $a = x$, $b = 3$ : $x^2 - 6x + 9$.  
> c) $a = x$, $b = 6$ : $x^2 - 36$.  
> d) $a = 5x$, $b = 2$ : $25x^2 + 20x + 4$.  
> e) $a = 1$, $b = 3x$ : $1 - 6x + 9x^2$.  
> f) $a = 2x$, $b = 7$ : $4x^2 - 49$.

**B2.** a) $x^2 + x + \dfrac{1}{4}$ ($2 \times x \times \dfrac{1}{2} = x$). b) $\dfrac{4}{9}x^2 - 4x + 9$ ($2 \times \dfrac{2}{3}x \times 3 = 4x$). c) $x^2 - 2$.

**B3.** a) $(1\,000 + 1)^2 = 1\,000\,000 + 2\,000 + 1 = 1\,002\,001$. b) $(1\,000 - 2)(1\,000 + 2) = 1\,000\,000 - 4 = 999\,996$. c) $(30 - 1)^2 = 900 - 60 + 1 = 841$. d) $(10 + 0{,}2)^2 = 100 + 4 + 0{,}04 = 104{,}04$.

**B4.** $(2x + 1)^2 = 4x^2 + 4x + 1$ et $(x - 3)^2 = x^2 - 6x + 9$. $E = 4x^2 + 4x + 1 - x^2 + 6x - 9 = 3x^2 + 10x - 8$.

**B5.** a) $2 \times x \times b = 14x$ donne $b = 7$ : $(x + 7)^2 = x^2 + 14x + 49$. b) $9x^2 = (3x)^2$ : $(3x - 5)^2 = 9x^2 - 30x + 25$. c) $16x^2 - 49 = (4x)^2 - 7^2 = (4x - 7)(4x + 7)$.

**C1.** a) $6(x + 3)$ ; b) $x(x - 4)$ ; c) $4x(3x + 2)$ ; d) $7(x - 1)$.

**C2. (modèle)**

> a) Différence de deux carrés, $x^2 - 5^2$ : $(x - 5)(x + 5)$.  
> b) $(2x)^2 - 3^2 = (2x - 3)(2x + 3)$.  
> c) $x^2 + 2 \times x \times 3 + 3^2 = (x + 3)^2$.  
> d) $x^2 - 2 \times x \times 5 + 5^2 = (x - 5)^2$.  
> e) $(4x)^2 + 2 \times 4x \times 1 + 1^2 = (4x + 1)^2$.  
> Contrôle de tête : on redéveloppe chaque produit et on retrouve l’expression donnée.

**C3.** a) $(x + 1)\left[(2x + 3) + (x - 5)\right] = (x + 1)(3x - 2)$. b) $(3x - 2)\left[(3x - 2) - (x + 4)\right] = (3x - 2)(2x - 6) = 2(3x - 2)(x - 3)$. c) $(2x - 1) \times 1 - (2x - 1)(x + 3) = (2x - 1)\left[1 - (x + 3)\right] = (2x - 1)(-x - 2) = -(2x - 1)(x + 2)$.

**C4.** a) $(x + 2)^2 - 3^2 = (x + 2 - 3)(x + 2 + 3) = (x - 1)(x + 5)$. b) $\left[(2x + 1) - (x - 4)\right]\left[(2x + 1) + (x - 4)\right] = (x + 5)(3x - 3) = 3(x + 5)(x - 1)$. c) $3 = \left(\sqrt{3}\right)^2$ : $x^2 - 3 = \left(x - \sqrt{3}\right)\left(x + \sqrt{3}\right)$.

**C5.** $2x - 6 = 2(x - 3)$ : le facteur commun est $(x - 3)$. $A = (x - 3)(x - 3) + 2(x - 3) = (x - 3)(x - 3 + 2) = (x - 3)(x - 1)$.

**D1. (modèle)**

> a) $f(x) = x^2 + 4x + 4 - 9 = x^2 + 4x - 5$.  
> b) $f(x) = (x + 2)^2 - 3^2 = (x + 2 - 3)(x + 2 + 3) = (x - 1)(x + 5)$.  
> c) $f(0)$ : forme développée, $f(0) = -5$. $f(-2)$ : forme de départ, $f(-2) = 0^2 - 9 = -9$.  
> $f(x) = 0$ : forme factorisée. Un produit est nul si et seulement si l’un de ses facteurs est nul : $x - 1 = 0$ ou $x + 5 = 0$, donc $x = 1$ ou $x = -5$.  
> $f(x) = -5$ : forme développée. $x^2 + 4x - 5 = -5 \iff x^2 + 4x = 0 \iff x(x + 4) = 0 \iff x = 0$ ou $x = -4$.

**D2.** a) $g(x) = 2(x^2 - 4) = 2(x - 2)(x + 2)$. b) Produit nul : $x = 2$ ou $x = -2$. c) $2x^2 - 8 = -8 \iff 2x^2 = 0 \iff x = 0$.

**D3.** a) Aire restante : $(x + 5)(x + 1) - x^2 = x^2 + 6x + 5 - x^2 = 6x + 5$. b) $6x + 5 = 29 \iff 6x = 24 \iff x = 4$ : pour $x = 4\,\mathrm{cm}$.

**D4.** a) $h(x) = (3x - 1)^2 - 4^2 = (3x - 1 - 4)(3x - 1 + 4) = (3x - 5)(3x + 3) = 3(3x - 5)(x + 1)$. b) Produit nul : $3x - 5 = 0$ ou $x + 1 = 0$, donc $x = \dfrac{5}{3}$ ou $x = -1$. c) Forme de départ : un carré est positif ou nul, donc $h(x) \geqslant -16$ ; l’égalité a lieu quand $3x - 1 = 0$, soit $x = \dfrac{1}{3}$. La plus petite valeur est $-16$.

**E1. (modèle)**

> On cherche les valeurs qui annulent le dénominateur.  
> a) $x + 4 = 0 \iff x = -4$ : valeur interdite $-4$.  
> b) $2x - 5 = 0 \iff x = 2{,}5$ : valeur interdite $2{,}5$.  
> c) $x(x - 1) = 0 \iff x = 0$ ou $x = 1$ (produit nul) : valeurs interdites $0$ et $1$.  
> d) $x^2 - 9 = (x - 3)(x + 3) = 0 \iff x = 3$ ou $x = -3$ : valeurs interdites $-3$ et $3$.

**E2.** a) Pour $x \neq 0$ : $\dfrac{1 + 2x}{x}$. b) Pour $x \neq -1$ : $\dfrac{3(x + 1) - 2}{x + 1} = \dfrac{3x + 1}{x + 1}$. c) Pour $x \neq 1$ et $x \neq -1$ : $\dfrac{(x + 1) + (x - 1)}{(x - 1)(x + 1)} = \dfrac{2x}{(x - 1)(x + 1)}$.

**E3.** Pour $x \neq -2$, on factorise le numérateur : $\dfrac{x^2 - 4}{x + 2} = \dfrac{(x - 2)(x + 2)}{x + 2} = x - 2$, en simplifiant par le **facteur** non nul $x + 2$.

**E4.** Pour $x \neq 0$, même dénominateur : $\dfrac{x + 3 - 3}{x} = \dfrac{x}{x} = 1$.

**E5.** Dénominateur commun $x(x - 2)$ : $\dfrac{2(x - 2)}{x(x - 2)} - \dfrac{x}{x(x - 2)} = \dfrac{2x - 4 - x}{x(x - 2)} = \dfrac{x - 4}{x(x - 2)}$.

**F1.** a) On divise par $v$ : $t = \dfrac{d}{v}$. b) On divise par $I$ ($I \neq 0$) : $R = \dfrac{U}{I}$. c) On divise par $ab$ ($ab \neq 0$) : $c = \dfrac{V}{ab}$.

**F2. (modèle)**

> a) On soustrait $2x$ aux deux membres : $y = 7 - 2x$.  
> b) On soustrait $x$ : $-4y = 8 - x$ ; on divise par $-4$ : $y = \dfrac{8 - x}{-4} = \dfrac{x}{4} - 2$.  
> c) On isole le terme en $y$ : $3y = 15 - 5x$ ; on divise par $3$ : $y = 5 - \dfrac{5}{3}x$.

**F3.** $r^2 = \dfrac{S}{\pi}$ et $r > 0$, donc $r = \sqrt{\dfrac{S}{\pi}}$. Pour $S = 50$ : $r = \sqrt{\dfrac{50}{\pi}} \approx 3{,}989$, soit $r \approx 4{,}0\,\mathrm{cm}$ au millimètre.

**F4.** a) $1{,}2d = P - 2{,}5$, donc $d = \dfrac{P - 2{,}5}{1{,}2}$. b) $d = \dfrac{20{,}5 - 2{,}5}{1{,}2} = \dfrac{18}{1{,}2} = 15\,\mathrm{km}$.

**F5.** a) $1{,}8C = F - 32$, donc $C = \dfrac{F - 32}{1{,}8}$. b) $C = \dfrac{98{,}6 - 32}{1{,}8} = \dfrac{66{,}6}{1{,}8} = 37\,^\circ\mathrm{C}$.

### Exercices atypiques

**H1.** Pour $x = 1$ : $(1 + 3)^2 = 16$, alors que $1^2 + 9 = 10$ : un seul contre-exemple prouve que l’égalité est fausse. Correction : $(x + 3)^2 = x^2 + 6x + 9$ ; Léa a oublié le double produit $2 \times x \times 3 = 6x$.

**H2.** Le signe « $-$ » change **les deux** signes : $-(3x - 2) = -3x + 2$. Donc $7 - (3x - 2) = 7 - 3x + 2 = 9 - 3x$.

**H3. (modèle)**

> Le second terme $(x + 1)$ s’écrit $(x + 1) \times 1$ : il ne « disparaît » pas quand on met $(x + 1)$ en facteur, il laisse le facteur $1$.  
> $(x + 1)(x - 2) - (x + 1) \times 1 = (x + 1)\left[(x - 2) - 1\right] = (x + 1)(x - 3)$.  
> Contrôle en redéveloppant : $(x + 1)(x - 3) = x^2 - 2x - 3$, et $(x + 1)(x - 2) - (x + 1) = x^2 - x - 2 - x - 1 = x^2 - 2x - 3$ ✓.

**H4.** Noé n’a divisé que le premier terme par $2$. On divise **chaque** terme : $\dfrac{2x + 6}{2} = \dfrac{2x}{2} + \dfrac{6}{2} = x + 3$ (ou on factorise : $\dfrac{2(x + 3)}{2} = x + 3$).

**H5.** Il faut diviser tout le membre de droite par $2$ : $y = \dfrac{10 - 4x}{2} = 5 - 2x$.

**I1. (modèle)**

> On développe les deux carrés : $(x + 1)^2 = x^2 + 2x + 1$ et $(x - 1)^2 = x^2 - 2x + 1$.  
> Leur différence vaut $x^2 + 2x + 1 - x^2 + 2x - 1 = 4x$, pour tout réel $x$.  
> Avec $x = 1\,000$ : $1\,001^2 - 999^2 = 4 \times 1\,000 = 4\,000$.

**I2.** $n(n + 1) + (n + 1) = (n + 1)(n + 1) = (n + 1)^2$ (factorisation par $n + 1$) : c’est le carré de l’entier $n + 1$.

**I3.** $a^2 + b^2 - 2ab = (a - b)^2 \geqslant 0$, car un carré est positif ou nul. Donc $a^2 + b^2 \geqslant 2ab$, avec égalité si et seulement si $(a - b)^2 = 0$, c’est-à-dire $a = b$.

**I4.** $(a + b + c)^2 = (a + b)^2 + 2(a + b)c + c^2 = a^2 + 2ab + b^2 + 2ac + 2bc + c^2$. Avec $111 = 100 + 10 + 1$ : $10\,000 + 100 + 1 + 2 \times 1\,000 + 2 \times 100 + 2 \times 10 = 12\,321$.

**I5.** $\dfrac{a + b}{2} - \sqrt{ab} = \dfrac{\left(\sqrt{a} - \sqrt{b}\right)^2}{2} \geqslant 0$ (§ 6). Rectangle $4 \times 9$ : aire $36$, le carré de même aire a pour côté $\sqrt{36} = 6$. Demi-périmètre du rectangle : $4 + 9 = 13$ ; double du côté du carré : $12$. On a bien $13 \geqslant 12$, c’est-à-dire $\dfrac{4 + 9}{2} = 6{,}5 \geqslant \sqrt{4 \times 9} = 6$.

**J1. (modèle)**

> a) Le jardin avec l’allée forme un carré de côté $x + 2$. L’aire de l’allée est la différence des aires :
> $$(x + 2)^2 - x^2 = x^2 + 4x + 4 - x^2 = 4x + 4.$$
> b) On résout $4x + 4 = 48$ : $4x = 44$, donc $x = 11$. Le jardin mesure $11\,\mathrm{m}$ de côté.

**J2.** a) $4x^2 - 12x + 9 - (x^2 + 2x + 1) = 3x^2 - 14x + 8$. b) Différence de carrés : $\left[(2x - 3) - (x + 1)\right]\left[(2x - 3) + (x + 1)\right] = (x - 4)(3x - 2)$. c) Produit nul : $x = 4$ ou $x = \dfrac{2}{3}$. d) Forme développée : $3 \times 2 - 14\sqrt{2} + 8 = 14 - 14\sqrt{2}$.

**J3.** a) $\dfrac{1}{R} = \dfrac{R_2 + R_1}{R_1 R_2}$, donc, en prenant l’inverse, $R = \dfrac{R_1 R_2}{R_1 + R_2}$. b) $R = \dfrac{30 \times 60}{90} = 20\,\Omega$. c) $\dfrac{1}{R_2} = \dfrac{1}{R} - \dfrac{1}{R_1} = \dfrac{R_1 - R}{R R_1}$, donc $R_2 = \dfrac{R R_1}{R_1 - R}$ (avec $R_1 \neq R$).

**K1. (modèle)**

> a) Pour $x = 5$ : `a = 9`, `b = 1`, la fonction renvoie $9 \times 1 + 16 = 25$. Pour $x = -2$ : `a = 2`, `b = -6`, elle renvoie $-12 + 16 = 4$.  
> b) L’expression est $(x + 4)(x - 4) + 16 = x^2 - 16 + 16 = x^2$ : la fonction renvoie le **carré** de $x$ ($25 = 5^2$, $4 = (-2)^2$).

**K2.** Développée : $x^2 - 6x + 8$ (pour calculer l’image de $0$ : $8$). Factorisée : $(x - 2)(x - 4)$ (pour résoudre l’équation $= 0$ : $x = 2$ ou $x = 4$). Carré + constante : $(x - 3)^2 - 1$ (pour le minimum : $-1$, atteint en $x = 3$). On contrôle en développant : $(x - 2)(x - 4) = x^2 - 6x + 8$ et $(x - 3)^2 - 1 = x^2 - 6x + 9 - 1$ ✓.

**K3.** Non : des vérifications, même nombreuses, ne démontrent pas une propriété pour tous les entiers. Pour $n = 40$ : $40^2 + 40 + 41 = 40(40 + 1) + 41 = 40 \times 41 + 41 = 41 \times 41 = 41^2$, qui n’est pas premier. C’est un contre-exemple : la conjecture est fausse.

---

## 11. Liens avec les autres chapitres

- **Chapitre 2** (arithmétique) : démontrer avec des lettres ($2k + 1$, $3(n + 1)$) est du calcul littéral.
- **Chapitre 3** (racines) : identités remarquables avec des racines, dénominateurs rationnels.
- **Chapitre 5** (équations) : forme factorisée et équation produit nul ; valeurs interdites et équation quotient.
- **Chapitre 8** (droites) : isoler $y$ dans $ax + by = c$ donne l’équation réduite d’une droite.
- **Chapitres 10 et 11** (fonctions) : forme « carré + constante » pour un extremum ; forme factorisée pour un tableau de signes.
- **Chapitre 17** (logique) : identité (vraie pour tout $x$) ou équation (vraie pour certains $x$) ; contre-exemple.

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Développer, réduire | distributivité ; « $-$ » change tous les signes | $-(2x - 3) = -2x + 3$ | série A |
| Identités remarquables | repérer $a$ et $b$ ; ne pas oublier $2ab$ | $(2x + 3)^2 = 4x^2 + 12x + 9$ | série B |
| Factoriser | facteur commun, puis identités | $25 - (x + 1)^2 = (4 - x)(6 + x)$ | série C |
| Choisir la forme | factorisée pour $= 0$, développée pour $f(0)$ | $(x - 3)(x + 1) = 0$ | série D, J2 |
| Valeurs interdites | dénominateur nul | $\dfrac{1}{x(x - 1)}$ : $0$ et $1$ | série E |
| Isoler une variable | mêmes opérations sur les deux membres | $V = \pi r^2 h \iff h = \dfrac{V}{\pi r^2}$ | série F |

**Pièges à éviter :** $(a + b)^2 \neq a^2 + b^2$ ; $(2x)^2 = 4x^2$ ; changer **tous** les signes après un « $-$ » ; ne simplifier que des facteurs ; diviser **tout** un membre.

---

*Version v0.1 — chapitre 4 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 9 exemples guidés, démonstration des identités remarquables, 6 figures SVG (générateur `outils/figures/gen-04-calcul-litteral.py`), 45 exercices (29 types, 16 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-04.py`.*
