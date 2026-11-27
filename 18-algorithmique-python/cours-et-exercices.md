# Algorithmique et programmation en Python

> Compendium seconde — chapitre 18, partie transversale « Algorithmique et programmation » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026). Chapitre de **référence** : les algorithmes du programme sont étudiés en situation dans les autres chapitres ; on rassemble ici les outils du langage et les renvois.  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** écrire, lire et corriger de courts programmes Python faits de variables, d’affectations, de conditions, de boucles et de fonctions, en passant du langage naturel à Python et inversement, et simuler une expérience aléatoire.

À la fin de ce chapitre, je sais :

1. Choisir le type d’une variable (entier, flottant, booléen, chaîne de caractères) et écrire une affectation, une séquence d’instructions, une formule combinant des variables.
2. Écrire une instruction conditionnelle (`if`, `elif`, `else`).
3. Programmer une boucle bornée (`for`) et une boucle non bornée (`while`), et suivre leur exécution dans un tableau d’état.
4. Écrire une fonction à un ou plusieurs arguments, l’appeler, et distinguer `return` et `print`.
5. Écrire une fonction qui renvoie le résultat d’une expérience aléatoire, et la répéter pour obtenir une série statistique.
6. Lire, compléter, modifier ou corriger un programme, en tenant compte des nombres de la machine.

> **Prérequis.** Collège (cycle 4) : programmes par blocs, variables, boucles. Les chapitres 1 à 17 pour les contextes (renvois au § 7).

> **Lire sans exécuter.** Dans tout le chapitre, les programmes se **lisent** : on prévoit ce qu’ils font, au besoin avec un tableau d’état, avant de les tester sur machine. Les résultats annoncés sont ceux de Python 3.

---

## 1. Variables, types, affectation

> **Définitions.**
> - Une **variable** est un nom associé à une valeur stockée en mémoire.
> - L’**affectation** `a = 3` (notée $a \leftarrow 3$ en langage naturel) donne à la variable `a` la valeur $3$. Le signe `=` de Python n’est **pas** une égalité : `a = a + 1` signifie « la nouvelle valeur de `a` est l’ancienne plus $1$ ».
> - Une **séquence d’instructions** s’exécute de haut en bas, une ligne après l’autre.
> - Les **types** au programme : **entier** (`int`, par exemple `7`), **flottant** (`float`, nombre à virgule, écrit avec un point : `7.0`, `0.25`), **booléen** (`bool` : `True` ou `False`), **chaîne de caractères** (`str`, entre guillemets : `"7"`, `"bonjour"`).

| Opération | Python | Exemple | Résultat |
|---|---|---|---|
| addition, soustraction, produit | `+`, `-`, `*` | `3 * 4 - 1` | `11` |
| quotient décimal | `/` | `7 / 2` | `3.5` (flottant) |
| quotient entier | `//` | `17 // 5` | `3` |
| reste de la division euclidienne | `%` | `17 % 5` | `2` |
| puissance | `**` | `2 ** 10` | `1024` |
| comparaisons | `==`, `!=`, `<`, `<=`, `>`, `>=` | `7 > 2` | `True` |

**Exemple guidé 1.** Que contiennent `a` et `b` après la séquence suivante ?

```python
a = 3
b = a + 2
a = 2 * b
a = a + 1
```

**Réflexion.** On suit les variables ligne par ligne ; une affectation n’agit que sur la variable à sa gauche.

> Après la ligne 1 : `a` vaut $3$. Ligne 2 : `b` vaut $3 + 2 = 5$. Ligne 3 : `a` vaut $2 \times 5 = 10$ (l’ancienne valeur $3$ est effacée). Ligne 4 : `a` vaut $10 + 1 = 11$. À la fin : `a` vaut $11$ et `b` vaut $5$.

![Évolution du contenu de deux variables a et b au fil de quatre affectations : a = 3 donne a égal à 3 ; b = a + 2 donne b égal à 5 ; a = 2 * b donne a égal à 10 ; a = a + 1 donne a égal à 11, b restant égal à 5](figures/affectations.svg)

**Exemple guidé 2.** Donner le type et la valeur de : `7`, `7.0`, `"7"`, `10 / 2`, `7 // 2`, `7 % 2`, `7 > 2`, `"7" + "2"`.

> `7` : entier. `7.0` : flottant. `"7"` : chaîne. `10 / 2` vaut `5.0`, un **flottant** (l’opérateur `/` renvoie toujours un flottant). `7 // 2` vaut `3` et `7 % 2` vaut `1` (entiers : $7 = 2 \times 3 + 1$). `7 > 2` vaut `True` (booléen). `"7" + "2"` vaut `"72"` : pour des chaînes, `+` **colle** les textes.

> **Erreur fréquente.** Confondre l’affectation `=` et le test d’égalité `==`. `x = 3` range $3$ dans `x` ; `x == 3` est un booléen qui vaut `True` ou `False`.

---

## 2. Instruction conditionnelle

> **Syntaxe.**
>
> ```python
> if condition:
>     instructions exécutées si la condition est vraie
> elif autre_condition:
>     instructions exécutées si la première est fausse et la seconde vraie
> else:
>     instructions exécutées sinon
> ```
>
> Les deux-points `:` et le **décalage** (indentation, en général $4$ espaces) sont obligatoires : ils délimitent les blocs. Les parties `elif` et `else` sont facultatives. Les conditions peuvent combiner `and`, `or`, `not` (chapitre 17).

**Exemple guidé 3.** On lit la fonction suivante. Que renvoie-t-elle pour $x = 5$ ? pour $x = -2$ ? Que calcule-t-elle ?

```python
def distance_a_zero(x):
    if x >= 0:
        y = x
    else:
        y = -x
    return y
```

> Pour $x = 5$ : la condition `5 >= 0` est vraie, `y` vaut $5$. Pour $x = -2$ : la condition est fausse, on exécute `y = -x`, et `y` vaut $2$. La fonction renvoie la **distance de $x$ à $0$** sur la droite graduée, qui est toujours positive ou nulle.

![Organigramme d’une instruction conditionnelle : on teste si x est positif ou nul ; si oui, y prend la valeur x ; sinon, y prend la valeur −x ; les deux branches se rejoignent et la fonction renvoie y, la distance de x à zéro](figures/organigramme-si.svg)

> **Erreur fréquente.** Oublier que `elif` n’est examiné que si les conditions précédentes sont **fausses**. Dans un barème « `if note >= 10` … `elif note >= 16` … », la seconde branche n’est jamais atteinte : on teste d’abord la condition la plus exigeante.

---

## 3. Boucles

> **Boucle bornée.** `for i in range(n):` répète le bloc $n$ fois, `i` prenant successivement les valeurs $0, 1, \ldots, n - 1$. Plus généralement, `range(a, b)` donne les entiers de $a$ **inclus** à $b$ **exclu**.
>
> **Boucle non bornée.** `while condition:` répète le bloc **tant que** la condition est vraie. On l’utilise quand on ne connaît pas à l’avance le nombre de répétitions. Il faut s’assurer que la condition finit par devenir fausse ; sinon, le programme tourne sans fin.

> **Méthode — tableau d’état.** Pour lire une boucle, on écrit une ligne par passage, avec la valeur de chaque variable **après** ce passage, et l’on s’arrête quand la boucle se termine.

**Exemple guidé 4.** Que renvoie `somme(100)` ?

```python
def somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s
```

**Réflexion.** `range(1, n + 1)` donne $1, 2, \ldots, n$ : il faut écrire $n + 1$ pour que $n$ soit inclus. La variable `s` **accumule** les valeurs de `i`.

> Tableau d’état pour `somme(4)` :
>
> | Passage | `i` | `s` |
> |---|---|---|
> | avant la boucle | — | $0$ |
> | 1 | $1$ | $1$ |
> | 2 | $2$ | $3$ |
> | 3 | $3$ | $6$ |
> | 4 | $4$ | $10$ |
>
> Pour `somme(100)`, la boucle calcule $1 + 2 + \cdots + 100$. En associant les termes deux à deux ($1 + 100$, $2 + 99$, …, $50 + 51$), on obtient $50$ paires de somme $101$ : `somme(100)` renvoie $50 \times 101 = 5\,050$.

**Exemple guidé 5 (algorithme de seuil, chapitre 3).** Que renvoie la fonction suivante ?

```python
def seuil():
    n = 0
    u = 1
    while u <= 1000:
        u = 2 * u
        n = n + 1
    return n
```

> Après chaque passage, `u` vaut $2^n$ : $2, 4, 8, \ldots$ La boucle continue tant que $u \leqslant 1\,000$. Comme $2^9 = 512 \leqslant 1\,000$ et $2^{10} = 1\,024 > 1\,000$, elle s’arrête quand $n = 10$. La fonction renvoie $10$ : c’est le plus petit entier $n$ tel que $2^n > 1\,000$.

![Organigramme d’une boucle non bornée tant que : partant de n = 0 et u = 1, tant que u est inférieur ou égal à 1000, on double u et on ajoute 1 à n ; quand u dépasse 1000, la boucle s’arrête et l’on renvoie n, qui vaut 10 car 2 puissance 10 vaut 1024](figures/organigramme-tant-que.svg)

> **Erreur fréquente.** Se tromper d’une unité avec `range` : `range(1, 100)` s’arrête à $99$. Autre erreur : oublier de modifier, dans une boucle `while`, la variable de la condition, ce qui produit une boucle infinie.

---

## 4. Fonctions

> **Définition.** Une **fonction** Python regroupe des instructions sous un nom ; elle reçoit des **arguments** et **renvoie** un résultat avec `return`.
>
> ```python
> def aire_rectangle(longueur, largeur):
>     return longueur * largeur
> ```
>
> L’**appel** `aire_rectangle(5, 3)` renvoie $15$. Une fonction peut avoir zéro, un ou plusieurs arguments. Dès qu’un `return` est exécuté, la fonction s’arrête.

> **`return` ou `print` ?** `return` **renvoie** une valeur au programme, qui peut la réutiliser dans un calcul ; `print` **affiche** un texte à l’écran, sans le transmettre. Une fonction sans `return` renvoie la valeur spéciale `None`.

**Exemple guidé 6 (chapitre 2).** Écrire une fonction `est_multiple(a, b)` qui renvoie `True` si l’entier $a$ est un multiple de l’entier non nul $b$, et `False` sinon. L’utiliser pour compter les multiples de $7$ entre $1$ et $100$.

**Réflexion.** $a$ est multiple de $b$ lorsque le reste de la division de $a$ par $b$ est nul : `a % b == 0`, qui est déjà un booléen.

> ```python
> def est_multiple(a, b):
>     return a % b == 0
>
> compteur = 0
> for a in range(1, 101):
>     if est_multiple(a, 7):
>         compteur = compteur + 1
> print(compteur)
> ```
>
> `est_multiple(21, 7)` renvoie `True`, `est_multiple(22, 7)` renvoie `False`. Le programme affiche `14` : les multiples de $7$ de $7$ à $98 = 7 \times 14$.

---

## 5. Hasard et simulation

> **Fonctions de hasard** (module `random`, à importer).
> - `randint(a, b)` renvoie un entier **au hasard** entre $a$ et $b$ **inclus**, chaque valeur ayant la même probabilité.
> - `random()` renvoie un flottant au hasard dans $\left[0\,;1\right[$ ; la condition `random() < p` est vraie avec la probabilité $p$.
>
> Une fonction qui renvoie le résultat d’une expérience aléatoire donne une valeur **différente** à chaque appel ; en la répétant, on obtient une **série statistique** (chapitres 14 et 16).

**Exemple guidé 7.** On lit le programme suivant. Que modélise `somme_des()` ? Que fait `frequence(7, 1000)` ?

```python
from random import randint

def somme_des():
    return randint(1, 6) + randint(1, 6)

def frequence(valeur, n):
    compteur = 0
    for i in range(n):
        if somme_des() == valeur:
            compteur = compteur + 1
    return compteur / n
```

> `somme_des()` simule le lancer de **deux** dés équilibrés et renvoie la somme ; chaque appel tire deux nouveaux dés. `frequence(7, 1000)` répète $1\,000$ fois l’expérience, compte les sommes égales à $7$, et renvoie leur fréquence. D’après la loi des grands nombres (chapitre 16), on attend une valeur proche de la probabilité $\dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}167$, différente à chaque exécution.

![Diagramme en bâtons de la série statistique obtenue en appelant 1 000 fois une fonction qui renvoie la somme de deux dés simulés : les effectifs observés des sommes 2 à 12 sont proches des effectifs attendus par le modèle, en pointillés, maximaux pour la somme 7](figures/simulation-sommes.svg)

> **Erreur fréquente.** Écrire `s = somme_des()` **avant** la boucle, puis tester `s == valeur` dans la boucle : on tire les dés une seule fois, et le compteur vaut $0$ ou $n$. Il faut appeler la fonction **dans** la boucle.

---

## 6. Lire, compléter, corriger ; nombres de la machine

> **Méthode — corriger un programme.**
> 1. Les erreurs de **syntaxe** : deux-points oubliés, indentation incorrecte, `=` à la place de `==`, parenthèses non fermées. Python refuse alors d’exécuter le programme.
> 2. Les erreurs de **logique** : le programme s’exécute mais donne un mauvais résultat (borne de `range`, condition mal écrite, variable initialisée au mauvais endroit). On les détecte avec un tableau d’état sur un petit cas dont on connaît la réponse.

**Exemple guidé 8.** Le programme suivant doit renvoyer le produit $1 \times 2 \times \cdots \times n$. Il contient trois erreurs. Les trouver.

```python
def produit(n)
    p = 0
    for i in range(1, n):
        p = p * i
    return p
```

> 1. Ligne 1 : il manque les deux-points : `def produit(n):` (erreur de syntaxe).  
> 2. Ligne 2 : un produit s’initialise à $1$, pas à $0$ (sinon `p` reste $0$) : `p = 1`.  
> 3. Ligne 3 : `range(1, n)` s’arrête à $n - 1$ ; il faut `range(1, n + 1)`.  
> Contrôle sur un petit cas : avec la version corrigée, `produit(4)` renvoie $1 \times 2 \times 3 \times 4 = 24$.

> **Nombres de la machine.** Les **entiers** sont calculés exactement. Les **flottants** sont stockés en binaire avec un nombre limité de chiffres : la plupart des décimaux, comme $0{,}1$, n’y sont représentés que de façon **approchée**. Ainsi `0.1 + 0.2 == 0.3` vaut `False` en Python (la somme vaut `0.30000000000000004`). Conséquences : on ne teste pas l’égalité de deux flottants ; on compare leur écart à une petite tolérance, par exemple `abs(x - y) < 1e-9` ; ou l’on travaille sur des entiers (compter en centimes plutôt qu’en euros).

---

## 7. Les algorithmes du programme dans le compendium

| Chapitre | Algorithme | Notions Python |
|---|---|---|
| 1 | balayage : encadrement de $\sqrt{2}$ à $10^{-n}$ près | `while`, comparaison |
| 2 | tester si $a$ est multiple de $b$ ; plus grand multiple de $a$ inférieur ou égal à $b$ | `%`, `//`, fonction booléenne |
| 3 | première puissance dépassant un seuil | `while`, compteur |
| 7, 8 | alignement de trois points ; équation de la droite passant par deux points | fonction à plusieurs arguments, condition |
| 10 | extremum par balayage ou dichotomie ; longueur approchée d’une courbe | `for`, `while`, accumulateur |
| 14 | fonction renvoyant une moyenne, un écart type (lecture) | accumulateur, `return` de deux valeurs |
| 15 | filtrer des individus (ET, OU, NON) ; tableau croisé | `and`, `or`, `not`, compteur |
| 16 | simuler une expérience aléatoire, stabilisation des fréquences | `randint`, compteur, fréquence |

*Passerelle vers la première (★★★, hors programme de seconde).* Le programme de seconde précise : « Aucune connaissance sur les listes n’est exigée. » En première technologique, on manipule des **listes** : `L = [12, 15, 9, 14]` ; `len(L)` vaut $4$ ; `L[0]` vaut $12$ (la numérotation commence à $0$) ; `for x in L:` parcourt les valeurs. La somme d’une liste s’obtient avec un accumulateur : `s = 0`, puis `s = s + x` pour chaque `x` de `L`, soit $50$ ici, et une moyenne de $12{,}5$.

*Passerelle vers la première (★★★, hors programme de seconde).* On nomme **compteur** une variable qui augmente de $1$ à chaque évènement (`compteur = compteur + 1`) et **accumulateur** une variable qui ajoute des valeurs (`s = s + x`). Pour simuler une **épreuve de Bernoulli** de paramètre $p$ (chapitre 16), on écrit `if random() < p:` : la condition est vraie avec la probabilité $p$ ; en la répétant $n$ fois avec un compteur, on simule le nombre de succès.

*Passerelle vers la première (★★★, hors programme de seconde).* Une **suite** définie par récurrence se calcule par une boucle : avec $u = 1\,000$ (un capital en euros placé à $5$ % par an), la boucle `for i in range(3): u = u * 1.05` donne la valeur du capital après $3$ ans, soit $1\,000 \times 1{,}05^3 = 1\,157{,}625$ euros (suite géométrique, chapitre 13) ; `u = u + 50` donnerait une suite arithmétique ($1\,150$ euros après $3$ ans).

---

## 8. Mini-synthèse

> **À retenir.**
> - `=` affecte, `==` compare ; types : `int`, `float`, `bool`, `str` ; `/` donne un flottant, `//` et `%` le quotient et le reste entiers.
> - `if … elif … else` : deux-points et indentation ; `elif` n’est testé que si ce qui précède est faux.
> - `for i in range(a, b)` : $a$ inclus, $b$ exclu ; `while` : tant que la condition est vraie, attention aux boucles infinies.
> - Fonction : `def nom(arguments):` … `return valeur` ; `print` affiche, `return` renvoie.
> - Hasard : `randint(a, b)` ($a$ et $b$ inclus), `random() < p` ; appeler la fonction aléatoire **dans** la boucle.
> - Lire un programme : tableau d’état ; comparer des flottants avec une tolérance.

---
## 9. Exercices types

Sauf mention contraire, les programmes se **lisent** sans ordinateur ; on peut ensuite contrôler sur machine.

### A. Variables, types, affectations (★ → ★★)

**A1.** Donner le type (entier, flottant, booléen, chaîne) de chaque valeur : a) `12` ; b) `12.5` ; c) `"12"` ; d) `3 < 2` ; e) `9 / 3` ; f) `9 // 3` ; g) `"vrai"` ; h) `True`.

**A2.** Que contiennent `a` et `b` à la fin ? Que fait cette séquence ?

```python
a = 5
b = 3
a = a + b
b = a - b
a = a - b
```

**A3.** Donner la valeur de : a) `17 // 5` ; b) `17 % 5` ; c) `2 ** 10` ; d) `7 / 2` ; e) `"ab" * 3` ; f) `(3 + 4) * 2 ** 2`.

**A4.** Écrire en Python les affectations suivantes, `prix_ht`, `r` et `n` étant déjà définis : a) le prix TTC, avec une TVA de $20$ % ; b) l’aire d’un disque de rayon `r` (on utilisera `pi`, importé du module `math`) ; c) un booléen `pair` qui vaut `True` si l’entier `n` est pair.

**A5.** (★★) Que vaut `x` à la fin ? Exprimer le résultat en fonction de la valeur de départ $x_0 = 2$.

```python
x = 2
x = x * x
x = x * x
x = x + 1
```

### B. Instruction conditionnelle (★ → ★★)

**B1.** Écrire une fonction `parite(n)` qui renvoie la chaîne `"pair"` si l’entier `n` est pair et `"impair"` sinon.

**B2.** On lit la fonction ci-dessous. Que renvoie-t-elle pour un âge de $8$, $12$, $17$, $25$ et $70$ ans ?

```python
def tarif(age):
    if age < 12:
        prix = 5
    elif age < 18:
        prix = 7
    elif age < 65:
        prix = 10
    else:
        prix = 6
    return prix
```

**B3.** Écrire une fonction `maximum(a, b)` qui renvoie le plus grand des deux nombres $a$ et $b$.

**B4.** Compléter la fonction suivante, qui renvoie la solution de l’équation $ax + b = 0$ (chapitre 5) lorsque $a \neq 0$, et la chaîne `"pas une seule solution"` sinon. Que renvoie `solution(2, -6)` ?

```python
def solution(a, b):
    if ...:
        return ...
    else:
        return "pas une seule solution"
```

**B5.** (★★) Une année est bissextile si elle est divisible par $4$ mais pas par $100$, ou si elle est divisible par $400$. Écrire une fonction `bissextile(n)` qui renvoie un booléen. Que renvoie-t-elle pour $2024$, $1900$, $2000$, $2026$ ?

### C. Boucles (★ → ★★)

**C1.** Écrire une fonction `somme_carres(n)` qui renvoie $1^2 + 2^2 + \cdots + n^2$. Que renvoie `somme_carres(10)` ?

**C2.** Dresser le tableau d’état du programme suivant et donner la valeur finale de `s`.

```python
s = 0
for i in range(1, 5):
    s = s + 2 * i
```

**C3.** Un capital augmente de $5$ % par an. On cherche au bout de combien d’années il aura doublé. Compléter la fonction et donner le résultat, sachant que $1{,}05^{14} \approx 1{,}980$ et $1{,}05^{15} \approx 2{,}079$.

```python
def doublement():
    n = 0
    c = 1
    while ...:
        c = c * 1.05
        n = n + 1
    return n
```

**C4.** Écrire un programme qui compte les entiers de $1$ à $100$ qui sont multiples de $3$ ou de $5$. Quel nombre affiche-t-il ?

**C5.** (★★) Que renvoie la fonction suivante ? Combien de passages dans la boucle ?

```python
def suite():
    u = 2
    k = 0
    while u < 100:
        u = u + 7
        k = k + 1
    return u, k
```

### D. Fonctions (★ → ★★)

**D1.** On définit `f` ci-dessous. Calculer `f(2)`, `f(-1)` et `f(0.5)`.

```python
def f(x):
    return x ** 2 - 3 * x + 1
```

**D2.** Écrire une fonction `distance(xA, yA, xB, yB)` qui renvoie la distance $AB$ dans un repère orthonormé (chapitre 7). Que renvoie `distance(0, 0, 3, 4)` ?

**D3.** Qu’affiche le programme suivant ? Expliquer.

```python
def double_a(x):
    print(2 * x)

def double_b(x):
    return 2 * x

y = double_b(5) + 1
print(y)
z = double_a(5)
print(z)
```

**D4.** Écrire une fonction `milieu(xA, yA, xB, yB)` qui renvoie les coordonnées du milieu de $[AB]$. Que renvoie `milieu(1, 2, 5, 8)` ?

**D5.** (★★) Compléter la fonction `plus_grand_multiple(a, b)` qui renvoie le plus grand multiple de l’entier $a > 0$ inférieur ou égal à l’entier $b \geqslant 0$ (chapitre 2), en utilisant `//`. Que renvoie `plus_grand_multiple(7, 100)` ?

```python
def plus_grand_multiple(a, b):
    return ...
```

### E. Hasard et simulation (★ → ★★)

**E1.** Écrire une fonction `nombre_piles(n)` qui simule $n$ lancers d’une pièce équilibrée et renvoie le nombre de piles. Quelle valeur approximative attend-on pour `nombre_piles(1000)` ?

**E2.** On lit la fonction suivante. a) Quelle est la probabilité que `essai()` renvoie `1` ? b) Que renvoie `succes(100)`, approximativement ?

```python
from random import random

def essai():
    if random() < 0.3:
        return 1
    else:
        return 0

def succes(n):
    s = 0
    for i in range(n):
        s = s + essai()
    return s
```

**E3.** Écrire une fonction `attente()` qui lance un dé équilibré jusqu’à obtenir un $6$ et renvoie le nombre de lancers effectués.

**E4.** (★★) On appelle $1\,000$ fois la fonction `attente()` de E3, et l’on calcule la moyenne des $1\,000$ résultats. a) Écrire le programme. b) Les valeurs renvoyées par `attente()` sont-elles toujours les mêmes ? Que peut-on dire de la série obtenue ?

### F. Lire, compléter, corriger (★★)

**F1.** Le programme suivant doit afficher « gagné » si `x` vaut $3$. Corriger les erreurs.

```python
x = randint(1, 6)
if x = 3
print("gagné")
```

**F2.** Une élève veut calculer $1 + 2 + \cdots + 10$ et écrit le programme ci-dessous. Il affiche $45$. Expliquer et corriger.

```python
s = 0
for i in range(1, 10):
    s = s + i
print(s)
```

**F3.** Qu’affiche `print(0.1 * 3 == 0.3)` ? Expliquer, puis proposer un test correct.

**F4.** (★★) On cherche l’encadrement de $\sqrt{2}$ au dixième (chapitre 1) sans utiliser de flottants : on cherche le plus grand entier $k$ tel que $k^2 \leqslant 200$, car alors $\dfrac{k}{10} \leqslant \sqrt{2} < \dfrac{k + 1}{10}$. Compléter le programme, puis donner l’encadrement obtenu.

```python
k = 10
while ...:
    k = k + 1
print(k)
```

---

## 10. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Un élève écrit la fonction ci-dessous, puis `y = carre(3) + 1`. Python signale une erreur. Pourquoi ? Corriger.

```python
def carre(x):
    print(x * x)
```

**H2.** Ce programme ne s’arrête jamais. Pourquoi ? Corriger pour qu’il affiche le premier entier $n$ tel que $3^n > 500$.

```python
n = 0
while 3 ** n <= 500:
    print(n)
```

**H3.** Pour tester si $x \in [0\,;10]$, un élève écrit `x >= 0 or x <= 10`. Montrer que ce test vaut toujours `True`. Corriger.

**H4.** La fonction suivante doit renvoyer la somme des $n$ premiers entiers impairs. Pour $n = 3$, elle renvoie $5$ au lieu de $1 + 3 + 5 = 9$. Trouver l’erreur.

```python
def somme_impairs(n):
    for i in range(n):
        s = 0
        s = s + 2 * i + 1
    return s
```

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) `for i in range(5):` fait $5$ passages, `i` prenant les valeurs $1$ à $5$.  
b) Le bloc d’une boucle `while` peut n’être jamais exécuté.  
c) Une fonction peut n’avoir aucun argument.  
d) `x == 3` modifie la valeur de `x`.

**I2.** Réécrire la boucle suivante avec `while`, sans changer le résultat.

```python
s = 0
for i in range(1, 11):
    s = s + i
```

**I3.** Donner la valeur et le type de : a) `int("12") + 3` ; b) `str(12) + "3"` ; c) `float(3)` ; d) `len("seconde")`.

**I4.** (★★★, passerelle vers la première, hors programme de seconde) On définit `L = [12, 15, 9, 14]`. a) Que valent `len(L)` et `L[2]` ? b) Écrire une boucle qui calcule la somme des éléments de `L`, puis la moyenne.

**I5.** (★★★, passerelle vers la première, hors programme de seconde) Que vaut `u` après chacun des programmes suivants ? Interpréter en termes de placement d’un capital de $1\,000$ euros.

```python
u = 1000
for i in range(3):
    u = u * 1.05
```

```python
u = 1000
for i in range(3):
    u = u + 50
```

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Algorithme de Syracuse : partant d’un entier $n > 0$, s’il est pair on le divise par $2$, sinon on le multiplie par $3$ et on ajoute $1$ ; on recommence jusqu’à obtenir $1$. a) Écrire une fonction `etapes(n)` qui renvoie le nombre d’étapes pour atteindre $1$. b) Calculer à la main `etapes(6)`.

**J2.** (★★★) Dichotomie (chapitre 10). On lit le programme suivant, qui encadre la solution positive de $x^2 = 2$. Dresser le tableau d’état pour `n = 3` et donner l’encadrement final.

```python
def dichotomie(n):
    a = 1
    b = 2
    for i in range(n):
        m = (a + b) / 2
        if m * m < 2:
            a = m
        else:
            b = m
    return a, b
```

**J3.** (★★★) Alignement (chapitre 7). Les points $A(x_A\,;y_A)$, $B(x_B\,;y_B)$ et $C(x_C\,;y_C)$ sont alignés si et seulement si $(x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A) = 0$. a) Écrire une fonction `alignes(xA, yA, xB, yB, xC, yC)` qui renvoie un booléen. b) Que renvoie-t-elle pour $A(1\,;2)$, $B(3\,;6)$, $C(4\,;8)$ ? pour $A(0\,;0)$, $B(1\,;2)$, $C(2\,;3)$ ? c) Pourquoi vaut-il mieux l’utiliser avec des coordonnées entières ?

**J4.** (★★★) Méthode de Monte-Carlo. On tire au hasard un point $M(x\,;y)$ dans le carré $[0\,;1] \times [0\,;1]$. a) Expliquer pourquoi la probabilité que $x^2 + y^2 \leqslant 1$ est $\dfrac{\pi}{4}$ (quart de disque de rayon $1$, d’aire $\dfrac{\pi}{4}$, dans un carré d’aire $1$). b) Écrire une fonction `estimation(n)` qui renvoie une valeur approchée de $\pi$ à partir de $n$ points.

### K. Situations ouvertes et programmation (★★)

**K1.** Traduire en Python l’algorithme écrit en langage naturel, sous la forme d’une fonction `prix_final(prix)`.

> Si le prix est supérieur ou égal à $100$ euros, on applique une remise de $10$ % ; sinon, on ajoute $5$ euros de frais de port. On renvoie le prix final.

**K2.** Décrire en langage naturel ce que fait la fonction suivante, et donner `mystere(3, 4)`.

```python
def mystere(a, n):
    p = 1
    for i in range(n):
        p = p * a
    return p
```

**K3.** Écrire une fonction `est_premier(n)` qui renvoie `True` si l’entier $n \geqslant 2$ est premier, en testant les diviseurs possibles de $2$ à $n - 1$. Que renvoie-t-elle pour $91$ et pour $97$ ?

**K4.** On lance deux dés ; on gagne si l’on obtient un double. Écrire une fonction `partie()` qui renvoie `True` en cas de victoire, puis une fonction qui estime la probabilité de gagner sur $n$ parties. Quelle valeur attend-on ?

---
## 11. Corrigés

### Exercices types

**A1. (modèle)**

> On regarde l’écriture : guillemets pour une chaîne, point décimal pour un flottant, `True`/`False` ou comparaison pour un booléen ; et l’on se rappelle que `/` donne toujours un flottant.  
> a) entier ; b) flottant ; c) chaîne ; d) booléen (valeur `False`) ; e) flottant (`3.0`) ; f) entier (`3`) ; g) chaîne (ce n’est pas le booléen `True`) ; h) booléen.

**A2.**

> Tableau d’état : `a = 5`, `b = 3` ; puis `a` vaut $8$ ; puis `b` vaut $8 - 3 = 5$ ; puis `a` vaut $8 - 5 = 3$. À la fin, `a` vaut $3$ et `b` vaut $5$ : la séquence **échange** les valeurs de `a` et `b`.

**A3.**

> a) `3` ($17 = 5 \times 3 + 2$). b) `2`. c) `1024`. d) `3.5`. e) `"ababab"`. f) La puissance passe avant le produit : $7 \times 2^2 = 7 \times 4 = 28$.

**A4.**

> a) `prix_ttc = prix_ht * 1.2` (augmenter de $20$ %, c’est multiplier par $1{,}2$, chapitre 13).  
> b) `from math import pi`, puis `aire = pi * r ** 2`.  
> c) `pair = n % 2 == 0`.

**A5.**

> `x` vaut successivement $2$, $4$, $16$, $17$. Avec $x_0$ quelconque : $x_0^2$, puis $\left(x_0^2\right)^2 = x_0^4$, puis $x_0^4 + 1$ ; ici $2^4 + 1 = 17$.

**B1. (modèle)**

> On teste la parité par le reste de la division par $2$, puis on renvoie la chaîne voulue dans chaque branche.
>
> ```python
> def parite(n):
>     if n % 2 == 0:
>         return "pair"
>     else:
>         return "impair"
> ```

**B2.**

> $8$ ans : `8 < 12`, prix $5$. $12$ ans : `12 < 12` est faux, `12 < 18` est vrai, prix $7$. $17$ ans : prix $7$. $25$ ans : prix $10$. $70$ ans : aucune condition vraie, branche `else`, prix $6$. Chaque `elif` sous-entend que les conditions précédentes sont fausses : la deuxième branche concerne $12 \leqslant \text{âge} < 18$.

**B3.**

> ```python
> def maximum(a, b):
>     if a >= b:
>         return a
>     else:
>         return b
> ```

**B4.**

> `if a != 0:` puis `return -b / a`. En effet, si $a \neq 0$, $ax + b = 0 \Leftrightarrow x = -\dfrac{b}{a}$. `solution(2, -6)` renvoie `3.0` (un flottant, à cause de `/`).

**B5.**

> ```python
> def bissextile(n):
>     return (n % 4 == 0 and n % 100 != 0) or n % 400 == 0
> ```
>
> $2024$ : divisible par $4$, pas par $100$ : `True`. $1900$ : divisible par $100$, pas par $400$ : `False`. $2000$ : divisible par $400$ : `True`. $2026$ : pas divisible par $4$ ($2026 = 4 \times 506 + 2$) ni par $400$ : `False`.

**C1. (modèle)**

> On initialise un accumulateur à $0$ et on lui ajoute $i^2$ pour $i$ allant de $1$ à $n$ **inclus**, d’où `range(1, n + 1)`.
>
> ```python
> def somme_carres(n):
>     s = 0
>     for i in range(1, n + 1):
>         s = s + i ** 2
>     return s
> ```
>
> `somme_carres(10)` renvoie $1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 = 385$.

**C2.**

> | `i` | $1$ | $2$ | $3$ | $4$ |
> |---|---|---|---|---|
> | `s` après le passage | $2$ | $6$ | $12$ | $20$ |
>
> `range(1, 5)` donne $1$, $2$, $3$, $4$ ; la valeur finale est $s = 2(1 + 2 + 3 + 4) = 20$.

**C3.**

> Condition : `c < 2` (on continue tant que le capital n’a pas doublé). Après $n$ passages, `c` vaut $1{,}05^n$. Comme $1{,}05^{14} \approx 1{,}980 < 2$ et $1{,}05^{15} \approx 2{,}079 \geqslant 2$, la fonction renvoie $15$ : le capital double au bout de $15$ ans.

**C4.**

> ```python
> compteur = 0
> for n in range(1, 101):
>     if n % 3 == 0 or n % 5 == 0:
>         compteur = compteur + 1
> print(compteur)
> ```
>
> Il affiche $47$ : $33$ multiples de $3$, plus $20$ multiples de $5$, moins les $6$ multiples de $15$ comptés deux fois (chapitre 17 : $\mathrm{Card}(A \cup B) = 33 + 20 - 6$).

**C5.**

> Après $k$ passages, $u = 2 + 7k$. La boucle s’arrête au premier $k$ tel que $2 + 7k \geqslant 100$, soit $7k \geqslant 98$, $k = 14$, et alors $u = 100$. La fonction renvoie `(100, 14)` : $14$ passages.

**D1. (modèle)**

> On remplace `x` par la valeur, en respectant les priorités (puissance, puis produit, puis somme).  
> `f(2)` : $4 - 6 + 1 = -1$. `f(-1)` : $1 + 3 + 1 = 5$. `f(0.5)` : $0{,}25 - 1{,}5 + 1 = -0{,}25$ (Python affiche `-0.25`).

**D2.**

> ```python
> from math import sqrt
>
> def distance(xA, yA, xB, yB):
>     return sqrt((xB - xA) ** 2 + (yB - yA) ** 2)
> ```
>
> `distance(0, 0, 3, 4)` renvoie `5.0`, car $\sqrt{9 + 16} = \sqrt{25} = 5$.

**D3.**

> Le programme affiche `11`, puis `10`, puis `None`. En effet, `double_b(5)` **renvoie** $10$, donc `y` vaut $11$. L’appel `double_a(5)` **affiche** $10$ mais ne renvoie rien : `z` reçoit `None`, qui est ensuite affiché.

**D4.**

> ```python
> def milieu(xA, yA, xB, yB):
>     return (xA + xB) / 2, (yA + yB) / 2
> ```
>
> `milieu(1, 2, 5, 8)` renvoie `(3.0, 5.0)` : le milieu a pour coordonnées $(3\,;5)$.

**D5.**

> `return a * (b // a)`. Le quotient entier `b // a` est le nombre de fois que $a$ « tient » dans $b$. `plus_grand_multiple(7, 100)` : $100 // 7 = 14$, renvoie $7 \times 14 = 98$.

**E1. (modèle)**

> On simule chaque lancer par `randint(0, 1)` (pile codé $1$) et l’on compte les piles avec un compteur.
>
> ```python
> from random import randint
>
> def nombre_piles(n):
>     compteur = 0
>     for i in range(n):
>         if randint(0, 1) == 1:
>             compteur = compteur + 1
>     return compteur
> ```
>
> D’après la loi des grands nombres, la fréquence des piles est proche de $0{,}5$ : on attend environ $500$ piles, le résultat exact changeant à chaque appel.

**E2.**

> a) `random()` est un flottant au hasard dans $\left[0\,;1\right[$ ; la condition `random() < 0.3` est vraie avec la probabilité $0{,}3$.  
> b) `succes(100)` compte les `1` sur $100$ essais : on attend environ $30$ succès (le nombre fluctue d’un appel à l’autre).

**E3.**

> ```python
> from random import randint
>
> def attente():
>     n = 1
>     while randint(1, 6) != 6:
>         n = n + 1
>     return n
> ```
>
> Le premier lancer a lieu dans le test du `while` ; chaque fois qu’il ne donne pas $6$, on compte un lancer de plus. On ne sait pas à l’avance combien de lancers il faudra : c’est un cas typique de boucle non bornée.

**E4.**

> a)
>
> ```python
> s = 0
> for i in range(1000):
>     s = s + attente()
> print(s / 1000)
> ```
>
> b) Non : chaque appel renvoie un nombre aléatoire ($1$, $2$, $3$, …, parfois $15$ ou plus). Les $1\,000$ résultats forment une **série statistique** ; on observe en général une moyenne proche de $6$. (Justifier ce nombre demande la notion d’espérance, vue en première.)

**F1. (modèle)**

> On cherche d’abord les erreurs qui empêchent l’exécution, puis on relit la logique.  
> Il manque l’import de `randint` ; le test d’égalité s’écrit `==` ; il manque les deux-points ; l’instruction du bloc doit être indentée.
>
> ```python
> from random import randint
>
> x = randint(1, 6)
> if x == 3:
>     print("gagné")
> ```

**F2.**

> `range(1, 10)` donne $1$ à $9$ : le programme calcule $1 + \cdots + 9 = 45$. Correction : `for i in range(1, 11):`, et il affiche $55$.

**F3.**

> Il affiche `False` : $0{,}1$ n’est pas représenté exactement en binaire, et `0.1 * 3` vaut `0.30000000000000004`. On compare l’écart à une tolérance : `print(abs(0.1 * 3 - 0.3) < 1e-9)` affiche `True`.

**F4.**

> Condition : `(k + 1) ** 2 <= 200`. Partant de $k = 10$, on augmente $k$ tant que $(k + 1)^2 \leqslant 200$ ; comme $14^2 = 196 \leqslant 200$ et $15^2 = 225 > 200$, le programme affiche $14$.  
> Donc $1{,}4^2 = 1{,}96 \leqslant 2 < 2{,}25 = 1{,}5^2$, d’où $1{,}4 \leqslant \sqrt{2} < 1{,}5$. Tous les calculs sont faits sur des entiers : aucun problème d’arrondi.

### Exercices atypiques

**H1. (modèle)**

> `carre` **affiche** $x^2$ mais ne le **renvoie** pas : `carre(3)` vaut `None`, et `None + 1` provoque une erreur. Il faut remplacer `print(x * x)` par `return x * x` ; alors `y` vaut $10$.

**H2.**

> `n` ne change jamais : la condition `3 ** 0 <= 500` reste vraie, la boucle est infinie (et affiche $0$ sans fin). Correction :
>
> ```python
> n = 0
> while 3 ** n <= 500:
>     n = n + 1
> print(n)
> ```
>
> Il affiche $6$, car $3^5 = 243 \leqslant 500$ et $3^6 = 729 > 500$.

**H3.**

> Tout réel vérifie au moins une des deux conditions : s’il est négatif, il est $\leqslant 10$ ; sinon, il est $\geqslant 0$. Le « ou » est donc toujours vrai. Il faut « et » (chapitre 17 : $x \in [0\,;10]$ signifie $x \geqslant 0$ **et** $x \leqslant 10$) : `x >= 0 and x <= 10`.

**H4.**

> `s = 0` est **dans** la boucle : l’accumulateur est remis à zéro à chaque passage, et seule la dernière valeur, $2 \times 2 + 1 = 5$, est conservée. Il faut placer `s = 0` avant la boucle ; alors `somme_impairs(3)` renvoie $1 + 3 + 5 = 9$.

**I1. (modèle)**

> a) Faux : $5$ passages, mais `i` prend les valeurs $0$, $1$, $2$, $3$, $4$.  
> b) Vrai : si la condition est fausse dès le départ (par exemple `while 1 > 2:`), le bloc n’est jamais exécuté.  
> c) Vrai : par exemple `somme_des()` au § 5.  
> d) Faux : `x == 3` est un test qui renvoie `True` ou `False` sans modifier `x`.

**I2.**

> ```python
> s = 0
> i = 1
> while i <= 10:
>     s = s + i
>     i = i + 1
> ```
>
> Avec `while`, il faut initialiser `i` et l’augmenter soi-même. Les deux programmes donnent $s = 55$.

**I3.**

> a) `15` (entier : la chaîne `"12"` est convertie en l’entier $12$). b) `"123"` (chaîne : on colle `"12"` et `"3"`). c) `3.0` (flottant). d) `7` (entier : nombre de caractères du mot « seconde »).

**I4.**

> a) `len(L)` vaut $4$ ; `L[2]` vaut $9$ (les positions sont numérotées $0$, $1$, $2$, $3$).  
> b)
>
> ```python
> s = 0
> for x in L:
>     s = s + x
> moyenne = s / len(L)
> ```
>
> $s = 12 + 15 + 9 + 14 = 50$ et `moyenne` vaut `12.5`.

**I5.**

> Premier programme : $u = 1\,000 \times 1{,}05^3 = 1\,157{,}625$ (Python affiche `1157.625`) : capital placé à $5$ % par an à **intérêts composés**, après $3$ ans (chapitre 13).  
> Second programme : $u = 1\,000 + 3 \times 50 = 1\,150$ : capital augmenté de $50$ euros par an (**intérêts simples** de $5$ % du capital initial).

**J1. (modèle)**

> On traduit « jusqu’à obtenir $1$ » par une boucle `while n != 1`, et l’on compte les étapes.
>
> ```python
> def etapes(n):
>     k = 0
>     while n != 1:
>         if n % 2 == 0:
>             n = n // 2
>         else:
>             n = 3 * n + 1
>         k = k + 1
>     return k
> ```
>
> b) $6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$ : `etapes(6)` renvoie $8$. (On ne sait pas démontrer que la boucle s’arrête pour tout entier de départ : c’est un problème ouvert, la conjecture de Syracuse.)

**J2.**

> | Passage | `m` | `m * m` | test `< 2` | `a` | `b` |
> |---|---|---|---|---|---|
> | départ | — | — | — | $1$ | $2$ |
> | 1 | $1{,}5$ | $2{,}25$ | faux | $1$ | $1{,}5$ |
> | 2 | $1{,}25$ | $1{,}5625$ | vrai | $1{,}25$ | $1{,}5$ |
> | 3 | $1{,}375$ | $1{,}890625$ | vrai | $1{,}375$ | $1{,}5$ |
>
> La fonction renvoie `(1.375, 1.5)` : $1{,}375 \leqslant \sqrt{2} \leqslant 1{,}5$. À chaque passage, l’amplitude de l’encadrement est divisée par $2$.

**J3.**

> a)
>
> ```python
> def alignes(xA, yA, xB, yB, xC, yC):
>     return (xB - xA) * (yC - yA) - (yB - yA) * (xC - xA) == 0
> ```
>
> b) Premier cas : $(3 - 1)(8 - 2) - (6 - 2)(4 - 1) = 12 - 12 = 0$ : `True`. Second cas : $1 \times 3 - 2 \times 2 = -1$ : `False`.  
> c) Avec des entiers, le calcul est exact. Avec des flottants, une expression mathématiquement nulle peut valoir $5{,}5 \times 10^{-17}$ par exemple, et le test `== 0` échouerait ; il faudrait une tolérance (§ 6).

**J4.**

> a) Les points du carré sont équirépartis ; ceux qui vérifient $x^2 + y^2 \leqslant 1$ forment le quart de disque de centre $O$ et de rayon $1$, d’aire $\dfrac{\pi \times 1^2}{4} = \dfrac{\pi}{4}$. La probabilité est le rapport des aires : $\dfrac{\pi / 4}{1} = \dfrac{\pi}{4}$.  
> b)
>
> ```python
> from random import random
>
> def estimation(n):
>     compteur = 0
>     for i in range(n):
>         x = random()
>         y = random()
>         if x ** 2 + y ** 2 <= 1:
>             compteur = compteur + 1
>     return 4 * compteur / n
> ```
>
> La fréquence `compteur / n` est proche de $\dfrac{\pi}{4}$ pour $n$ grand, donc `estimation(n)` est proche de $\pi \approx 3{,}14$.

**K1. (modèle)**

> On repère la condition (« si… sinon ») et les deux calculs : une remise de $10$ % revient à multiplier par $0{,}9$.
>
> ```python
> def prix_final(prix):
>     if prix >= 100:
>         return prix * 0.9
>     else:
>         return prix + 5
> ```
>
> Par exemple, `prix_final(80)` renvoie $85$ et `prix_final(200)` renvoie $180$ (Python affiche `180.0`).

**K2.**

> La fonction part de $p = 1$ et multiplie $p$ par $a$, $n$ fois : elle renvoie $a^n$. `mystere(3, 4)` renvoie $3^4 = 81$.

**K3.**

> ```python
> def est_premier(n):
>     for d in range(2, n):
>         if n % d == 0:
>             return False
>     return True
> ```
>
> Dès qu’un diviseur est trouvé, `return False` arrête la fonction ; si la boucle se termine sans en trouver, $n$ est premier. $91 = 7 \times 13$ : `False`. $97$ n’a aucun diviseur entre $2$ et $96$ : `True`. (Il suffirait de tester $d$ tant que $d^2 \leqslant n$, chapitre 2.)

**K4.**

> ```python
> from random import randint
>
> def partie():
>     return randint(1, 6) == randint(1, 6)
>
> def estimation(n):
>     victoires = 0
>     for i in range(n):
>         if partie():
>             victoires = victoires + 1
>     return victoires / n
> ```
>
> Il y a $6$ doubles parmi les $36$ couples équiprobables : la probabilité de gagner est $\dfrac{6}{36} = \dfrac{1}{6}$, et l’on attend une estimation proche de $0{,}167$ pour $n$ grand.

---

## 12. Liens avec les autres chapitres

- **Tous les chapitres** : voir le tableau du § 7, qui renvoie aux algorithmes du programme traités en situation.
- **Chapitre 2** (arithmétique) : `%` et `//`, divisibilité, nombres premiers.
- **Chapitres 9 à 12** (fonctions) : une fonction Python qui calcule $f(x)$ ; tableaux de valeurs par boucle.
- **Chapitres 14 et 16** : séries statistiques produites par répétition d’une fonction aléatoire, loi des grands nombres.
- **Chapitre 17** (logique) : booléens, `and`, `or`, `not`, négation d’une condition.

---

## 13. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Types, affectation | `int`, `float`, `bool`, `str` ; `=` affecte | `7 / 2` vaut `3.5` | série A |
| Condition | `if … elif … else`, deux-points, indentation | barème par âge | série B |
| Boucle bornée | `for i in range(a, b)`, $b$ exclu | $1 + \cdots + 100 = 5\,050$ | C1, C2, C4 |
| Boucle non bornée | `while condition:` ; modifier la variable testée | $2^{10} > 1\,000$ | C3, C5, H2 |
| Fonction | `def`, arguments, `return` (pas `print`) | `distance(0, 0, 3, 4)` vaut `5.0` | série D |
| Simuler | `randint`, `random() < p`, appel dans la boucle | fréquence de la somme $7$ | série E |
| Corriger | syntaxe puis logique ; tableau d’état | `range(1, 11)` | série F, H |

**Pièges à éviter :** confondre `=` et `==` ; oublier les deux-points ou l’indentation ; se tromper d’une unité avec `range` ; oublier de faire évoluer la variable d’un `while` ; réinitialiser un accumulateur dans la boucle ; utiliser `print` au lieu de `return` ; tirer au hasard une seule fois avant la boucle ; tester l’égalité de deux flottants.

---

*Version v0.1 — chapitre 18 du compendium seconde (27 novembre 2026), chapitre de référence rédigé sur le modèle du pilote 01 : 8 exemples guidés (dont seuil, multiple, simulation), tableau de renvois vers les algorithmes du programme des chapitres 1 à 16, 3 passerelles vers la première (listes, compteur et accumulateur, suites), 4 figures SVG (générateur `outils/figures/gen-18-python.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; programmes et résultats recalculés par `outils/relecture/check-18.py`, qui exécute les programmes du chapitre. Conformément au programme, aucune connaissance sur les listes n’est exigée en dehors des passerelles.*
