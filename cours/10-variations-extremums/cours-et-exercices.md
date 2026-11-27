# Variations et extremums

> Compendium seconde — chapitre 10, partie « Fonctions » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une fonction est croissante sur un intervalle quand elle **conserve l’ordre** ($a < b$ donne $f(a) \leqslant f(b)$) et décroissante quand elle le **renverse** ; le tableau de variations résume ces informations, donne les extremums et permet de comparer des images sans les calculer.

À la fin de ce chapitre, je sais :

1. Reconnaître et définir une fonction croissante, décroissante, monotone sur un intervalle.
2. Passer d’une courbe à un tableau de variations et réciproquement.
3. Déterminer un maximum ou un minimum sur un intervalle, et le démontrer dans des cas simples.
4. Comparer $f(a)$ et $f(b)$ grâce au sens de variation.
5. Résoudre un problème d’optimisation par lecture graphique, par le calcul ou par un balayage numérique.

> **Prérequis.** Chapitre 9 : image, courbe, lecture graphique. Chapitre 5 : règles sur les inégalités. Chapitre 4 : développer, factoriser, forme $a(x - \alpha)^2 + \beta$ dans des cas simples.

---

## 1. Fonction croissante, décroissante

> **Définitions.** Soit $f$ une fonction définie sur un intervalle $I$.
> - $f$ est **croissante** sur $I$ si, pour tous réels $a$ et $b$ de $I$, $a < b$ entraîne $f(a) \leqslant f(b)$ ; **strictement croissante** si $a < b$ entraîne $f(a) < f(b)$.
> - $f$ est **décroissante** sur $I$ si, pour tous $a$, $b$ de $I$, $a < b$ entraîne $f(a) \geqslant f(b)$ ; **strictement décroissante** si $a < b$ entraîne $f(a) > f(b)$.
> - $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$.

Graphiquement, une fonction croissante a une courbe qui « monte » quand on la parcourt de gauche à droite.

![Courbe de f(x) = −x² + 4x + 1 sur l’intervalle de −1 à 5 : elle monte jusqu’au point (2 ; 5) puis descend ; deux abscisses de la partie croissante donnent des images dans le même ordre, deux abscisses de la partie décroissante des images dans l’ordre inverse](figures/croissance-decroissance.svg)

> **Propriété.** La fonction $x \mapsto 3x - 2$ est strictement croissante sur $\mathbb{R}$, et la fonction carré est strictement décroissante sur $\left]-\infty\,;0\right]$.
>
> *Démonstration.* Soient $a < b$. Alors $3a < 3b$ (multiplication par $3 > 0$), puis $3a - 2 < 3b - 2$ : la première fonction est strictement croissante.  
> Soient $a < b \leqslant 0$. On étudie le signe de la différence : $b^2 - a^2 = (b - a)(b + a)$. Ici $b - a > 0$ et $a + b < 0$ (somme de deux nombres négatifs, dont $a$ strictement négatif). Le produit est négatif : $b^2 < a^2$. Sur $\left]-\infty\,;0\right]$, $a < b$ entraîne $a^2 > b^2$ : la fonction carré y est strictement décroissante.

> **Méthode — Démontrer un sens de variation.**
> 1. Prendre deux réels quelconques $a < b$ de l’intervalle.
> 2. Soit enchaîner des opérations dont on connaît l’effet sur l’ordre (chapitre 5), soit étudier le **signe de $f(b) - f(a)$**.
> 3. Conclure : $f(b) - f(a) > 0$ pour tous $a < b$ donne « strictement croissante ».

> **Erreur fréquente.** Croire que deux valeurs suffisent. $f(0) = 1$ et $f(3) = 4$ ne prouvent pas que $f$ est croissante sur $[0\,;3]$ : la courbe peut descendre puis remonter entre les deux. La définition porte sur **tous** les couples $a < b$.

---

## 2. Tableau de variations

Un **tableau de variations** résume les intervalles sur lesquels $f$ est monotone : une flèche montante pour « croissante », descendante pour « décroissante », et les images aux extrémités de chaque flèche.

![Tableau de variations de f(x) = −x² + 4x + 1 sur l’intervalle de −1 à 5 : flèche montante de −4 à 5 entre −1 et 2, puis flèche descendante de 5 à −4 entre 2 et 5](figures/tableau-variations.svg)

**Exemple guidé 1.** Dresser le tableau de variations de la fonction $k$ dont la courbe est ci-dessous (fonction définie sur $[-4\,;5]$, formée de segments).

![Courbe de la fonction k sur l’intervalle de −4 à 5, formée de segments joignant (−4 ; −1), (−2 ; 3), (1 ; −2), (4 ; 2) et (5 ; 1)](figures/courbe-k.svg)

**Réflexion.** On parcourt la courbe de gauche à droite et l’on note chaque **changement de sens**, avec l’abscisse et l’ordonnée du point.

> $k$ est croissante sur $[-4\,;-2]$ (de $-1$ à $3$), décroissante sur $[-2\,;1]$ (de $3$ à $-2$), croissante sur $[1\,;4]$ (de $-2$ à $2$), décroissante sur $[4\,;5]$ (de $2$ à $1$).  
> Tableau : $x$ : $-4$, $-2$, $1$, $4$, $5$ ; flèches : montante, descendante, montante, descendante ; valeurs : $-1$, $3$, $-2$, $2$, $1$.

**Contrôle.** Le tableau doit permettre de retracer l’allure de la courbe : quatre flèches pour quatre segments, et les valeurs aux extrémités sont celles des points anguleux.

> **Erreur fréquente.** Écrire dans la ligne des $x$ des ordonnées, ou dans les flèches des abscisses. La première ligne contient les **abscisses** où le sens change ; les valeurs aux bouts des flèches sont les **images**.

---

## 3. Maximum, minimum

> **Définitions.** Soit $f$ définie sur un intervalle $I$ et $x_0 \in I$.
> - $f(x_0)$ est le **maximum** de $f$ sur $I$ si, pour tout $x$ de $I$, $f(x) \leqslant f(x_0)$.
> - $f(x_0)$ est le **minimum** de $f$ sur $I$ si, pour tout $x$ de $I$, $f(x) \geqslant f(x_0)$.
> - Un maximum ou un minimum est un **extremum**. On précise toujours **où** il est atteint.

> **Propriété.** La fonction $f(x) = -x^2 + 4x + 1$ admet sur $\mathbb{R}$ un maximum égal à $5$, atteint en $x = 2$.
>
> *Démonstration.* Pour tout réel $x$ : $5 - f(x) = x^2 - 4x + 4 = (x - 2)^2 \geqslant 0$, donc $f(x) \leqslant 5$. De plus $f(2) = -4 + 8 + 1 = 5$ : la valeur $5$ est atteinte. C’est le maximum.

> **Méthode — Démontrer qu’un nombre $M$ est le maximum de $f$ sur $I$.**
> 1. Montrer que $M - f(x) \geqslant 0$ pour tout $x$ de $I$ (souvent en faisant apparaître un carré).
> 2. Trouver $x_0 \in I$ tel que $f(x_0) = M$.
> Les deux étapes sont nécessaires : « $f(x) \leqslant 6$ » est vrai aussi, mais $6$ n’est jamais atteint.

**Exemple guidé 2.** Avec la fonction $k$ de l’exemple guidé 1, donner le maximum et le minimum de $k$ sur $[-4\,;5]$, puis sur $[1\,;5]$.

> Sur $[-4\,;5]$ : les valeurs « hautes » du tableau sont $3$ (en $-2$) et $2$ (en $4$) ; le maximum est $3$, atteint en $x = -2$. Les valeurs « basses » sont $-1$ (en $-4$) et $-2$ (en $1$) ; le minimum est $-2$, atteint en $x = 1$.  
> Sur $[1\,;5]$ : $k$ croît de $-2$ à $2$ puis décroît jusqu’à $1$ ; maximum $2$ en $x = 4$, minimum $-2$ en $x = 1$.

**Contrôle.** Sur un intervalle fermé, les extremums sont à chercher parmi les **bornes** et les points où le sens change ; on compare toutes ces valeurs.

> **Erreur fréquente.** Donner l’abscisse à la place du maximum : « le maximum est $-2$ ». Le maximum est une **valeur** de $f$ ($3$), atteinte **en** une abscisse ($-2$).

---

## 4. Comparer des images grâce aux variations

> **Propriété.** Si $f$ est croissante sur $I$ et si $a$, $b$ sont dans $I$ avec $a < b$, alors $f(a) \leqslant f(b)$. Si $f$ est décroissante sur $I$, alors $f(a) \geqslant f(b)$. Si $a$ et $b$ ne sont pas dans un **même** intervalle de monotonie, on ne peut pas conclure directement.

![Tableau de variations d’une fonction f sur l’intervalle de −5 à 5 : f décroît de 2 à −3 entre −5 et 0, puis croît de −3 à 4 entre 0 et 5](figures/tableau-exercices.svg)

**Exemple guidé 3.** $f$ a le tableau de variations ci-dessus. Comparer, si possible : a) $f(-4)$ et $f(-1)$ ; b) $f(1)$ et $f(3)$ ; c) $f(-1)$ et $f(1)$.

> a) $-4$ et $-1$ sont dans $[-5\,;0]$, où $f$ est décroissante, et $-4 < -1$ : donc $f(-4) \geqslant f(-1)$ (strictement si la décroissance est stricte, ce qu’indique une flèche).  
> b) $1$ et $3$ sont dans $[0\,;5]$, où $f$ est croissante : $f(1) \leqslant f(3)$.  
> c) $-1$ et $1$ ne sont pas dans un même intervalle de monotonie : le tableau ne permet pas de comparer $f(-1)$ et $f(1)$.

**Contrôle.** Pour c), deux fonctions ayant ce même tableau peuvent donner des comparaisons opposées : par exemple $f(-1) = -2$ et $f(1) = -1$, ou bien $f(-1) = -1$ et $f(1) = -2{,}5$. Il faut plus d’information.

**Exemple guidé 4.** Sans calculatrice, comparer $1{,}3^2$ et $1{,}31^2$, puis $(-2{,}7)^2$ et $(-2{,}5)^2$.

> La fonction carré est croissante sur $\left[0\,;+\infty\right[$ et $1{,}3 < 1{,}31$ : $1{,}3^2 < 1{,}31^2$.  
> Elle est décroissante sur $\left]-\infty\,;0\right]$ et $-2{,}7 < -2{,}5$ : $(-2{,}7)^2 > (-2{,}5)^2$.

**Contrôle.** $(-2{,}7)^2 = 7{,}29$ et $(-2{,}5)^2 = 6{,}25$ ✓ : le nombre le plus éloigné de $0$ a le plus grand carré.

---

## 5. Problèmes d’optimisation

> **Méthode — Optimiser.**
> 1. Modéliser : variable, fonction, ensemble de définition (chapitre 9).
> 2. Chercher l’extremum : lecture graphique (approchée), calcul exact (forme avec un carré) ou balayage numérique (approché).
> 3. Répondre à la question posée (souvent la valeur de la variable **et** la valeur optimale), avec unité.

**Exemple guidé 5.** Un enclos rectangulaire est adossé à un mur ; on dispose de $40\,\mathrm{m}$ de grillage pour les trois autres côtés. Avec $x$ la largeur, l’aire vaut $A(x) = x(40 - 2x)$ pour $x \in \left]0\,;20\right[$ (chapitre 9, J1). Quelle largeur donne l’aire maximale ?

> $A(x) = -2x^2 + 40x = -2(x^2 - 20x) = -2\left[(x - 10)^2 - 100\right] = 200 - 2(x - 10)^2$.  
> Comme $(x - 10)^2 \geqslant 0$, $A(x) \leqslant 200$, avec égalité pour $x = 10$. L’aire maximale est $200\,\mathrm{m}^2$, pour une largeur de $10\,\mathrm{m}$ (et un côté de $20\,\mathrm{m}$ le long du mur).

**Contrôle.** On développe : $200 - 2(x^2 - 20x + 100) = -2x^2 + 40x$ ✓. Et $A(9) = 198 < 200$, $A(11) = 198 < 200$ : les voisins donnent moins.

Quand on ne sait pas faire apparaître un carré, on **balaie** l’intervalle avec un pas donné : on calcule les images d’une liste de valeurs régulièrement espacées et on repère la plus grande.

**Exemple guidé 6.** Une boîte sans couvercle est fabriquée dans un carré de $20\,\mathrm{cm}$ en découpant aux coins des carrés de côté $x$ : $V(x) = x(20 - 2x)^2$ pour $x \in \left]0\,;10\right[$. Encadrer, par un balayage de pas $0{,}5$, la valeur de $x$ qui rend le volume maximal.

> $V(2{,}5) = 2{,}5 \times 15^2 = 562{,}5$ ; $V(3) = 3 \times 14^2 = 588$ ; $V(3{,}5) = 3{,}5 \times 13^2 = 591{,}5$ ; $V(4) = 4 \times 12^2 = 576$.  
> Les valeurs augmentent jusqu’à $3{,}5$ puis diminuent : le maximum est atteint pour un $x$ compris entre $3$ et $4$ (il ne peut pas être hors de cet intervalle si la courbe n’a qu’une « bosse », ce que confirme le graphique).

![Volume V(x) = x(20 − 2x)² pour x entre 0 et 10 : les points du balayage de pas 0,5 encadrent le maximum, environ 592,6, atteint vers x ≈ 3,33](figures/boite-balayage.svg)

**Contrôle.** Un balayage plus fin, de pas $0{,}1$ entre $3$ et $4$, donnerait $V(3{,}3) \approx 592{,}5$ et $V(3{,}4) \approx 592{,}4$ : la précision s’améliore en réduisant le pas. (On montre en première, avec la dérivée, que le maximum exact est atteint en $x = \dfrac{10}{3}$.)

> **Méthode — Approcher un extremum par dichotomie.** Si $f$ croît puis décroît sur $[a\,;b]$, on prend le milieu $m$ et on compare $f(m)$ à $f(m + h)$ pour un petit $h$ : si $f(m) < f(m + h)$, la courbe monte encore en $m$, le maximum est à droite et l’on remplace $a$ par $m$ ; sinon on remplace $b$ par $m$. On recommence : la longueur de l’intervalle est divisée par $2$ à chaque étape.

```python
def max_dichotomie(f, a, b, precision):
    h = precision / 10
    while b - a > precision:
        m = (a + b) / 2
        if f(m) < f(m + h):
            a = m
        else:
            b = m
    return (a, b)
```

**Longueur approchée d’une courbe.** Pour estimer la longueur de la courbe de $f$ entre $a$ et $b$, on la remplace par une **ligne brisée** joignant $n + 1$ points de la courbe régulièrement espacés en abscisse, et on additionne les longueurs des $n$ segments (distance du chapitre 7). Plus $n$ est grand, plus l’estimation est proche (et elle est toujours inférieure à la vraie longueur, la ligne droite étant le plus court chemin).

![L’arc de la courbe y = x² entre x = 0 et x = 2, remplacé par une ligne brisée de 4 segments rouges dont on additionne les longueurs](figures/longueur-courbe.svg)

```python
from math import sqrt

def longueur(f, a, b, n):
    pas = (b - a) / n
    L = 0
    for i in range(n):
        x1 = a + i * pas
        x2 = x1 + pas
        L = L + sqrt((x2 - x1) ** 2 + (f(x2) - f(x1)) ** 2)
    return L
```

---

## 6. Mini-synthèse

> **À retenir.**
> - Croissante sur $I$ : $a < b$ entraîne $f(a) \leqslant f(b)$ (l’ordre est conservé) ; décroissante : l’ordre est renversé.
> - Pour démontrer : signe de $f(b) - f(a)$, ou enchaînement d’opérations.
> - Tableau de variations : abscisses des changements de sens, flèches, images aux extrémités.
> - Maximum $M$ : $f(x) \leqslant M$ pour tout $x$ **et** $M$ atteint. On donne la valeur et l’endroit.
> - Comparer $f(a)$ et $f(b)$ : seulement si $a$ et $b$ sont dans un même intervalle de monotonie.
> - Optimiser : forme avec un carré (exact) ; balayage ou dichotomie (approché).

---

## 7. Exercices types

Les exercices A1, B1 et C1 utilisent la courbe de $k$ (exemple guidé 1) ; les exercices D3 et D4 le tableau de variations du § 4.

### A. Sens de variation (★ → ★★)

**A1.** Sur quels intervalles la fonction $k$ est-elle croissante ? décroissante ?

**A2.** Démontrer que $f : x \mapsto -2x + 5$ est strictement décroissante sur $\mathbb{R}$.

**A3.** $f$ est croissante sur $[0\,;5]$ et $f(1) = 3$. Peut-on avoir $f(4) = 2$ ? Justifier.

**A4.** Une fonction $f$ définie sur $[-3\,;4]$ croît de $f(-3) = 0$ à $f(1) = 5$, puis décroît jusqu’à $f(4) = -2$. Quel est son maximum, son minimum ? Combien l’équation $f(x) = 0$ a-t-elle de solutions (la courbe est tracée sans lever le crayon) ?

**A5.** (★★) Tracer l’allure d’une courbe de fonction définie sur $[0\,;6]$, croissante sur $[0\,;2]$, décroissante sur $[2\,;5]$, croissante sur $[5\,;6]$, avec $f(0) = 1$, $f(2) = 4$, $f(5) = -1$, $f(6) = 0$. Combien de solutions a l’équation $f(x) = 0$ ?

### B. Tableaux de variations (★ → ★★)

**B1.** Dresser le tableau de variations de $k$ (refaire l’exemple guidé 1 sans le regarder).

**B2.** Dresser le tableau de variations de la fonction carré sur $[-2\,;3]$.

**B3.** Dresser le tableau de variations de la fonction $h$ du chapitre 9 (segments joignant $(-3\,;2)$, $(-1\,;4)$, $(1\,;0)$, $(3\,;-2)$, $(5\,;2)$).

**B4.** (★★) $f$ est définie sur $[-2\,;3]$ ; elle croît de $f(-2) = -1$ à $f(1) = 3$, puis décroît jusqu’à $f(3) = 0$ ; sa courbe est tracée sans lever le crayon. Que peut-on dire du signe de $f(x)$ ?

**B5.** (★★) $f$ est strictement décroissante sur $[0\,;4]$, avec $f(0) = 2$ et $f(4) = -3$, et sa courbe est tracée sans lever le crayon. Combien l’équation $f(x) = 0$ a-t-elle de solutions ? Et l’équation $f(x) = 5$ ?

### C. Extremums (★ → ★★)

**C1.** Donner le maximum et le minimum de $k$ sur $[-4\,;5]$, sur $[1\,;5]$ et sur $[-4\,;0]$ (on calculera $k(0)$).

**C2.** Démontrer que $f(x) = x^2 - 6x + 11$ admet sur $\mathbb{R}$ un minimum, à préciser, en vérifiant d’abord que $f(x) = (x - 3)^2 + 2$.

**C3.** Démontrer que $g(x) = -2x^2 + 8x - 3$ admet un maximum égal à $5$ ; en quelle valeur est-il atteint ?

**C4.** $f(x) = 3x - 1$ sur $[-2\,;4]$. Donner son minimum et son maximum.

**C5.** (★★) $f(x) = \dfrac{1}{x^2 + 1}$. Démontrer que $1$ est le maximum de $f$ sur $\mathbb{R}$. A-t-elle un minimum ?

### D. Comparer des images (★ → ★★)

**D1.** $f$ est croissante sur $[0\,;10]$. Comparer $f(2)$ et $f(7)$, puis $f\left(\sqrt{2}\right)$ et $f(1{,}5)$.

**D2.** Sans calculer les carrés, comparer : a) $(-3)^2$ et $(-2{,}5)^2$ ; b) $1{,}2^2$ et $1{,}21^2$. c) Peut-on comparer $(-4)^2$ et $3^2$ avec le sens de variation seul ?

**D3.** Avec le tableau du § 4, comparer si possible : a) $f(-3)$ et $f(-2)$ ; b) $f(2)$ et $f(4{,}5)$ ; c) $f(-5)$ et $f(5)$.

**D4.** (★★) Avec le même tableau, encadrer $f(x)$ pour $x \in [-5\,;0]$, puis pour $x \in [-5\,;5]$.

### E. Démontrer des variations (★ → ★★)

**E1.** Démontrer que $x \mapsto 4x + 3$ est strictement croissante sur $\mathbb{R}$.

**E2.** Démontrer que $x \mapsto -\dfrac{x}{3} + 2$ est strictement décroissante sur $\mathbb{R}$.

**E3.** Démontrer que la fonction carré est strictement croissante sur $\left[0\,;+\infty\right[$.

**E4.** (★★) $f(x) = (x - 1)^2 + 2$. Démontrer que $f$ est strictement croissante sur $\left[1\,;+\infty\right[$ en étudiant le signe de $f(b) - f(a)$.

**E5.** (★★) Démontrer que la fonction inverse $x \mapsto \dfrac{1}{x}$ est strictement décroissante sur $\left]0\,;+\infty\right[$.

### F. Optimisation (★★)

**F1.** Démontrer que $A(x) = x(40 - 2x) = 200 - 2(x - 10)^2$ (enclos de l’exemple guidé 5) et retrouver le maximum.

**F2.** Pour la boîte de l’exemple guidé 6, calculer aussi $V(2)$ et $V(4{,}5)$ et dresser le tableau de valeurs du balayage de pas $0{,}5$ de $2$ à $5$. Entre quelles valeurs entières est le maximum ?

**F3.** Le bénéfice d’un artisan pour $q$ objets vendus ($0 \leqslant q \leqslant 100$) est $B(q) = -q^2 + 120q - 2\,000$ euros. Vérifier que $B(q) = 1\,600 - (q - 60)^2$ et en déduire le bénéfice maximal.

**F4.** (★★) Un rectangle a un sommet en $O$, deux côtés sur les axes et le sommet opposé $M(x\,;6 - 2x)$ sur la droite $y = 6 - 2x$, avec $0 < x < 3$. Exprimer son aire $A(x)$ et déterminer son maximum.

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Théo écrit : « $f(2) = 3$ et $f(5) = 7$, donc $f$ est croissante sur $[2\,;5]$. » Corriger par un contre-exemple.

**H2.** Pour une fonction $f$ décroissante sur $[-5\,;0]$, Mila écrit : « $-3 < -1$ donc $f(-3) < f(-1)$. » Corriger.

**H3.** Rayan écrit : « sur $[-3\,;2]$, le maximum de la fonction carré est $f(2) = 4$, car $2$ est la plus grande valeur de $x$. » Corriger.

**H4.** Un tableau de variations indique : $x$ : $0$, $2$, $5$ ; valeurs : $1$, $4$, $-3$ (montée puis descente). Zoé écrit « le maximum est $2$ ». Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier. a) Si $f$ est strictement croissante, $f(a) = f(b)$ entraîne $a = b$. b) Si $f$ est croissante sur $[0\,;1]$ et sur $[1\,;2]$, elle est croissante sur $[0\,;2]$. c) La fonction inverse est décroissante sur $\mathbb{R} \setminus \{0\}$. d) Une fonction strictement croissante sur $[0\,;1]$ atteint son maximum en $1$.

**I2.** (★★) $f$ et $g$ sont croissantes sur $I$. Démontrer que $f + g$ est croissante sur $I$.

**I3.** (★★) $f$ est croissante sur $I$. Démontrer que $-f$ est décroissante sur $I$.

**I4.** (★★) $f(x) = x^2 - 2x$. Démontrer que $f$ a pour minimum $-1$, atteint en $1$. En déduire que, pour tout réel $x$, $x^2 + 1 \geqslant 2x$.

**I5.** (★★★) $f(x) = x + \dfrac{1}{x}$ sur $\left]0\,;+\infty\right[$. a) Démontrer que $f(x) \geqslant 2$, avec égalité pour $x = 1$. b) Démontrer que, pour $0 < a < b$, $f(b) - f(a) = (b - a)\left(1 - \dfrac{1}{ab}\right)$. En déduire les variations de $f$ sur $\left]0\,;1\right]$ et sur $\left[1\,;+\infty\right[$.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Dans un repère orthonormé, $A(4\,;0)$ et $M(t\,;t)$ est un point de la droite $y = x$. Exprimer $AM^2$ en fonction de $t$ et déterminer la position de $M$ qui rend $AM$ minimale, ainsi que cette distance.

**J2.** (★★) Un cinéma a $300$ spectateurs à $8$ € la place ; chaque baisse de $0{,}50$ € attire $30$ spectateurs de plus. Après $n$ baisses, la recette est $R(n) = (8 - 0{,}5n)(300 + 30n)$. Développer, écrire $R(n) = 2\,535 - 15(n - 3)^2$ et conclure.

**J3.** (★★) $ABCD$ est un carré de côté $4$. On place $M \in [AB]$, $N \in [BC]$, $P \in [CD]$, $Q \in [DA]$ avec $AM = BN = CP = DQ = x$. On admet que $MNPQ$ est un carré. Exprimer son aire $f(x)$ en retirant quatre triangles, puis trouver la valeur de $x$ qui la rend minimale.

**J4.** (★★★) On approche la longueur de l’arc de la courbe $y = x^2$ entre $x = 0$ et $x = 1$. a) Avec $1$ segment : calculer la longueur exacte. b) Avec $2$ segments (points d’abscisses $0$, $\dfrac{1}{2}$, $1$) : montrer que la longueur vaut $\dfrac{\sqrt{5} + \sqrt{13}}{4}$ et en donner une valeur approchée. c) Pourquoi ces nombres sont-ils inférieurs à la vraie longueur ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, que renvoie l’appel ci-dessous ?

```python
def balayage(f, a, b, pas):
    meilleur = a
    x = a
    while x <= b:
        if f(x) > f(meilleur):
            meilleur = x
        x = x + pas
    return meilleur

def V(x):
    return x * (20 - 2 * x) ** 2

print(balayage(V, 2, 5, 0.5))
```

**K2.** On applique la fonction `max_dichotomie` du § 5 à $f(x) = -x^2 + 4x + 1$ sur $[0\,;5]$ avec `precision = 0.5`. Décrire les deux premières étapes (valeurs de $m$, comparaison, nouvel intervalle).

**K3.** Sans l’exécuter, que calcule `longueur(lambda x: x ** 2, 0, 1, 2)` avec la fonction du § 5 ? Donner une valeur approchée. Que se passe-t-il quand on augmente le dernier argument ?

**K4.** Proposer une fonction définie sur $[0\,;4]$, croissante, telle que $f(0) = 0$ et $f(4) = 2$, et qui ne soit pas affine. Justifier qu’elle est croissante.

---

## 9. Corrigés

### Exercices types

**A1.** $k$ est croissante sur $[-4\,;-2]$ et sur $[1\,;4]$, décroissante sur $[-2\,;1]$ et sur $[4\,;5]$.

**A2. (modèle)**

> Soient $a < b$ deux réels. On multiplie par $-2 < 0$ : le sens change, $-2a > -2b$. On ajoute $5$ : $-2a + 5 > -2b + 5$, soit $f(a) > f(b)$.  
> Pour tous $a < b$, $f(a) > f(b)$ : $f$ est strictement décroissante sur $\mathbb{R}$.

**A3.** Non : $1 < 4$ et $f$ croissante donnent $f(1) \leqslant f(4)$, soit $f(4) \geqslant 3$.

**A4.** Maximum $5$ (en $1$), minimum $-2$ (en $4$) : il faut comparer $f(-3) = 0$ et $f(4) = -2$. Solutions de $f(x) = 0$ : $x = -3$ ; sur $\left]-3\,;1\right]$, $f$ croît à partir de $0$ et ne revient pas à $0$ (on suppose la croissance stricte, comme l’indique la flèche) ; sur $[1\,;4]$, $f$ passe de $5$ à $-2$ sans lever le crayon, elle prend une fois la valeur $0$. Donc **deux** solutions.

**A5.** Une courbe monte de $(0\,;1)$ à $(2\,;4)$, descend jusqu’à $(5\,;-1)$, remonte jusqu’à $(6\,;0)$. $f(x) = 0$ a une solution dans $\left]2\,;5\right[$ (on passe de $4$ à $-1$) et la solution $x = 6$ : deux solutions. Sur $[0\,;2]$ les valeurs restent supérieures ou égales à $1$.

**B1. (modèle)**

> On repère les points où la courbe change de sens : $(-2\,;3)$, $(1\,;-2)$, $(4\,;2)$, plus les extrémités $(-4\,;-1)$ et $(5\,;1)$.  
> Ligne des $x$ : $-4$, $-2$, $1$, $4$, $5$. Ligne de $k$ : $-1$ ↗ $3$ ↘ $-2$ ↗ $2$ ↘ $1$.

**B2.** $x$ : $-2$, $0$, $3$ ; valeurs : $4$ ↘ $0$ ↗ $9$ (décroissante sur $[-2\,;0]$, croissante sur $[0\,;3]$).

**B3.** $x$ : $-3$, $-1$, $3$, $5$ ; valeurs : $2$ ↗ $4$ ↘ $-2$ ↗ $2$. (Le point $(1\,;0)$ n’est pas un changement de sens : $h$ décroît de $-1$ à $3$.)

**B4.** Sur $[1\,;3]$, $f$ décroît de $3$ à $0$ : $f(x) \geqslant 0$, nul seulement en $3$ si la décroissance est stricte. Sur $[-2\,;1]$, $f$ croît de $-1$ à $3$ : elle s’annule en un réel $\alpha$ de $\left]-2\,;1\right[$, est négative avant, positive après. Donc $f(x) < 0$ sur $\left[-2\,;\alpha\right[$ et $f(x) \geqslant 0$ sur $[\alpha\,;3]$. On ne connaît pas $\alpha$ exactement.

**B5.** $f$ passe de $2$ à $-3$ sans lever le crayon : elle prend la valeur $0$ ; comme elle est strictement décroissante, elle ne la prend qu’**une** fois. $f(x) = 5$ n’a aucune solution : pour $x \in [0\,;4]$, $f(x) \leqslant f(0) = 2$.

**C1. (modèle)**

> Sur $[-4\,;5]$ : candidats $k(-4) = -1$, $k(-2) = 3$, $k(1) = -2$, $k(4) = 2$, $k(5) = 1$ ; maximum $3$ en $-2$, minimum $-2$ en $1$.  
> Sur $[1\,;5]$ : maximum $2$ en $4$, minimum $-2$ en $1$.  
> Sur $[-4\,;0]$ : sur le segment de $(-2\,;3)$ à $(1\,;-2)$, $k$ diminue de $\dfrac{5}{3}$ par unité, donc $k(0) = 3 - 2 \times \dfrac{5}{3} = -\dfrac{1}{3}$. Candidats : $-1$, $3$, $-\dfrac{1}{3}$ ; maximum $3$ en $-2$, minimum $-1$ en $-4$.

**C2.** $(x - 3)^2 + 2 = x^2 - 6x + 9 + 2 = x^2 - 6x + 11$ ✓. Comme $(x - 3)^2 \geqslant 0$, $f(x) \geqslant 2$, et $f(3) = 2$ : le minimum est $2$, atteint en $3$.

**C3.** $-2(x - 2)^2 + 5 = -2x^2 + 8x - 8 + 5 = g(x)$. Donc $5 - g(x) = 2(x - 2)^2 \geqslant 0$ et $g(2) = 5$ : maximum $5$, atteint en $x = 2$.

**C4.** $f$ est croissante (pente $3 > 0$) : minimum $f(-2) = -7$, maximum $f(4) = 11$.

**C5.** $x^2 + 1 \geqslant 1 > 0$, donc $\dfrac{1}{x^2 + 1} \leqslant 1$ (deux nombres positifs sont rangés dans l’ordre inverse de leurs inverses), et $f(0) = 1$ : maximum $1$ en $0$. $f(x) > 0$ pour tout $x$, mais pour tout nombre $m > 0$ on trouve $x$ avec $f(x) < m$ (prendre $x$ grand) : aucune valeur n’est la plus petite, $f$ n’a pas de minimum.

**D1.** $2 < 7$ : $f(2) \leqslant f(7)$. $\sqrt{2} < 1{,}5$ car $\left(\sqrt{2}\right)^2 = 2 < 2{,}25 = 1{,}5^2$ (nombres positifs) : $f\left(\sqrt{2}\right) \leqslant f(1{,}5)$.

**D2.** a) Carré décroissant sur $\left]-\infty\,;0\right]$ et $-3 < -2{,}5$ : $(-3)^2 > (-2{,}5)^2$. b) Carré croissant sur $\left[0\,;+\infty\right[$ et $1{,}2 < 1{,}21$ : $1{,}2^2 < 1{,}21^2$. c) Non : $-4$ et $3$ ne sont pas dans un même intervalle de monotonie. On utilise $(-4)^2 = 4^2$ et $3 < 4$, d’où $3^2 < (-4)^2$.

**D3. (modèle)**

> a) $-3$ et $-2$ sont dans $[-5\,;0]$, où $f$ décroît, et $-3 < -2$ : $f(-3) > f(-2)$.  
> b) $2$ et $4{,}5$ sont dans $[0\,;5]$, où $f$ croît : $f(2) < f(4{,}5)$.  
> c) Valeurs du tableau : $f(-5) = 2 < 4 = f(5)$. (Ici la comparaison est possible parce que les deux images sont **données**.)

**D4.** Sur $[-5\,;0]$, $f$ décroît de $2$ à $-3$ : $-3 \leqslant f(x) \leqslant 2$. Sur $[-5\,;5]$, la plus petite valeur est $-3$ et la plus grande $4$ : $-3 \leqslant f(x) \leqslant 4$.

**E1. (modèle)**

> Soient $a < b$. $f(b) - f(a) = (4b + 3) - (4a + 3) = 4(b - a)$. Or $b - a > 0$ et $4 > 0$ : $f(b) - f(a) > 0$, soit $f(a) < f(b)$.  
> $f$ est strictement croissante sur $\mathbb{R}$.

**E2.** $f(b) - f(a) = -\dfrac{b - a}{3} < 0$ pour $a < b$ : strictement décroissante.

**E3.** Pour $0 \leqslant a < b$ : $b^2 - a^2 = (b - a)(b + a)$, avec $b - a > 0$ et $b + a > 0$ ($b > 0$). Donc $a^2 < b^2$.

**E4.** Pour $1 \leqslant a < b$ : $f(b) - f(a) = (b - 1)^2 - (a - 1)^2 = (b - a)(a + b - 2)$. Or $b - a > 0$ et $a + b - 2 = (a - 1) + (b - 1) > 0$ (car $a - 1 \geqslant 0$ et $b - 1 > 0$). Donc $f(b) - f(a) > 0$.

**E5.** Pour $0 < a < b$ : $\dfrac{1}{b} - \dfrac{1}{a} = \dfrac{a - b}{ab}$. Le numérateur est strictement négatif, le dénominateur strictement positif : $\dfrac{1}{b} < \dfrac{1}{a}$.

**F1. (modèle)**

> $200 - 2(x - 10)^2 = 200 - 2(x^2 - 20x + 100) = -2x^2 + 40x = x(40 - 2x)$ ✓.  
> $(x - 10)^2 \geqslant 0$, donc $A(x) \leqslant 200$ ; $A(10) = 200$ avec $10 \in \left]0\,;20\right[$. Maximum : $200\,\mathrm{m}^2$ pour $x = 10\,\mathrm{m}$.

**F2.** $V(2) = 512$ ; $V(2{,}5) = 562{,}5$ ; $V(3) = 588$ ; $V(3{,}5) = 591{,}5$ ; $V(4) = 576$ ; $V(4{,}5) = 4{,}5 \times 11^2 = 544{,}5$ ; $V(5) = 500$. Le plus grand est $V(3{,}5)$, ses voisins $V(3)$ et $V(4)$ sont plus petits : le maximum est atteint entre $3$ et $4$.

**F3.** $1\,600 - (q^2 - 120q + 3\,600) = -q^2 + 120q - 2\,000$ ✓. $B(q) \leqslant 1\,600$ avec égalité pour $q = 60 \in [0\,;100]$ : bénéfice maximal $1\,600$ € pour $60$ objets.

**F4.** $A(x) = x(6 - 2x) = -2x^2 + 6x = -2\left(x - \dfrac{3}{2}\right)^2 + \dfrac{9}{2}$ (en développant : $-2x^2 + 6x - \dfrac{9}{2} + \dfrac{9}{2}$ ✓). Maximum $\dfrac{9}{2} = 4{,}5$, pour $x = \dfrac{3}{2}$ (point $M\left(\dfrac{3}{2}\,;3\right)$).

### Exercices atypiques

**H1.** Deux valeurs ne suffisent pas. Contre-exemple : la fonction affine par morceaux joignant $(2\,;3)$, $(3\,;1)$, $(5\,;7)$ vérifie $f(2) = 3$ et $f(5) = 7$, mais elle **décroît** sur $[2\,;3]$.

**H2. (modèle)**

> Une fonction décroissante **renverse** l’ordre : $-3 < -1$ entraîne $f(-3) \geqslant f(-1)$.  
> L’écriture de Mila serait celle d’une fonction croissante.

**H3.** La fonction carré n’est pas monotone sur $[-3\,;2]$ : elle décroît sur $[-3\,;0]$ puis croît sur $[0\,;2]$. Les candidats sont $f(-3) = 9$ et $f(2) = 4$ : le maximum est $9$, atteint en $-3$.

**H4.** $2$ est l’abscisse où le maximum est atteint ; le maximum est la valeur $4$.

**I1. (modèle)**

> a) Vrai : si $a \neq b$, par exemple $a < b$, alors $f(a) < f(b)$, donc $f(a) \neq f(b)$.  
> b) Vrai : si $a < b$ sont dans un même morceau, c’est direct ; si $a < 1 < b$, alors $f(a) \leqslant f(1) \leqslant f(b)$.  
> c) Faux : $-1 < 1$ et $\dfrac{1}{-1} = -1 < 1 = \dfrac{1}{1}$. Elle est décroissante sur chacun des intervalles $\left]-\infty\,;0\right[$ et $\left]0\,;+\infty\right[$, pas sur leur réunion.  
> d) Vrai : pour tout $x \in [0\,;1[$, $x < 1$ donne $f(x) < f(1)$.

**I2.** Si $a < b$ dans $I$ : $f(a) \leqslant f(b)$ et $g(a) \leqslant g(b)$ ; en additionnant (chapitre 5), $f(a) + g(a) \leqslant f(b) + g(b)$.

**I3.** Si $a < b$ : $f(a) \leqslant f(b)$, et en multipliant par $-1$, $-f(a) \geqslant -f(b)$.

**I4.** $f(x) = (x - 1)^2 - 1 \geqslant -1$ et $f(1) = -1$ : minimum $-1$ en $1$. Donc $x^2 - 2x \geqslant -1$, soit $x^2 + 1 \geqslant 2x$ pour tout $x$.

**I5.** a) $f(x) - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x} \geqslant 0$ pour $x > 0$, nul pour $x = 1$. b) $f(b) - f(a) = (b - a) + \dfrac{1}{b} - \dfrac{1}{a} = (b - a) - \dfrac{b - a}{ab} = (b - a)\left(1 - \dfrac{1}{ab}\right)$. Si $0 < a < b \leqslant 1$, alors $ab < 1$, $1 - \dfrac{1}{ab} < 0$ : $f(b) < f(a)$, $f$ décroît sur $\left]0\,;1\right]$. Si $1 \leqslant a < b$, alors $ab > 1$ : $f(b) > f(a)$, $f$ croît sur $\left[1\,;+\infty\right[$.

**J1. (modèle)**

> $AM^2 = (t - 4)^2 + t^2 = 2t^2 - 8t + 16 = 2(t - 2)^2 + 8$ (en développant : $2t^2 - 8t + 8 + 8$ ✓).  
> $AM^2 \geqslant 8$, avec égalité pour $t = 2$. Comme $AM$ est positive, elle est minimale quand $AM^2$ l’est : $M(2\,;2)$ et $AM = \sqrt{8} = 2\sqrt{2}$.

**J2.** $R(n) = 2\,400 + 240n - 150n - 15n^2 = -15n^2 + 90n + 2\,400$. Et $2\,535 - 15(n^2 - 6n + 9) = -15n^2 + 90n + 2\,400$ ✓. Maximum $2\,535$ € pour $n = 3$ baisses : place à $6{,}50$ €, $390$ spectateurs ($6{,}5 \times 390 = 2\,535$ ✓).

**J3.** Chaque triangle retiré (par exemple $MBN$) est rectangle, de côtés $4 - x$ et $x$ : aire $\dfrac{x(4 - x)}{2}$. $f(x) = 16 - 2x(4 - x) = 2x^2 - 8x + 16 = 2(x - 2)^2 + 8$. Minimum $8$ pour $x = 2$ (les sommets de $MNPQ$ sont les milieux des côtés), sur $[0\,;4]$.

**J4.** a) De $(0\,;0)$ à $(1\,;1)$ : $\sqrt{2} \approx 1{,}414$. b) De $(0\,;0)$ à $\left(\dfrac{1}{2}\,;\dfrac{1}{4}\right)$ : $\sqrt{\dfrac{1}{4} + \dfrac{1}{16}} = \dfrac{\sqrt{5}}{4}$ ; de $\left(\dfrac{1}{2}\,;\dfrac{1}{4}\right)$ à $(1\,;1)$ : $\sqrt{\dfrac{1}{4} + \dfrac{9}{16}} = \dfrac{\sqrt{13}}{4}$. Total $\dfrac{\sqrt{5} + \sqrt{13}}{4} \approx 1{,}460$. c) Chaque segment est le plus court chemin entre ses extrémités, donc plus court que l’arc de courbe correspondant.

**K1. (modèle)**

> `x` prend les valeurs $2$ ; $2{,}5$ ; $3$ ; $3{,}5$ ; $4$ ; $4{,}5$ ; $5$ (des multiples de $0{,}5$, exacts en machine). `meilleur` garde l’abscisse de la plus grande image rencontrée : $V$ vaut $512$ ; $562{,}5$ ; $588$ ; $591{,}5$ ; $576$ ; $544{,}5$ ; $500$.  
> La fonction renvoie `3.5`.

**K2.** Étape 1 : $m = 2{,}5$, $f(2{,}5) = 4{,}75$ et $f(2{,}55) \approx 4{,}70 < 4{,}75$ : la courbe descend, $b$ devient $2{,}5$, intervalle $[0\,;2{,}5]$. Étape 2 : $m = 1{,}25$, $f(1{,}25) = 4{,}4375$ et $f(1{,}3) = 4{,}51 > 4{,}4375$ : la courbe monte, $a$ devient $1{,}25$, intervalle $[1{,}25\,;2{,}5]$. Le maximum, en $2$, est bien dans cet intervalle. (Ici $h = 0{,}05$.)

**K3.** Elle calcule la longueur de la ligne brisée à $2$ segments de J4 : $\dfrac{\sqrt{5} + \sqrt{13}}{4} \approx 1{,}46$. En augmentant $n$, la ligne brisée épouse mieux la courbe et le résultat augmente vers la vraie longueur (environ $1{,}479$).

**K4.** Par exemple $f(x) = \dfrac{x^2}{8}$ : $f(0) = 0$, $f(4) = 2$, et pour $0 \leqslant a < b$, $f(b) - f(a) = \dfrac{(b - a)(b + a)}{8} > 0$. Autre exemple : $f(x) = \sqrt{x}$ (croissante, chapitre 12).

---

## 10. Liens avec les autres chapitres

- **Chapitre 9** : courbes et lectures graphiques ; modélisations reprises ici (enclos, boîte).
- **Chapitre 5** : règles sur les inégalités, base de toutes les démonstrations de variations.
- **Chapitre 11** : variations des fonctions affines selon le signe de $m$.
- **Chapitre 12** : variations des fonctions de référence (carré, inverse, racine).
- **Chapitre 7** : distance dans un repère (J1, longueur d’une courbe).
- **Chapitre 18** : boucles `while`, fonctions en argument (balayage, dichotomie).

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Sens de variation | $a < b$ : comparer $f(a)$ et $f(b)$ | $-2x + 5$ décroissante | séries A, E |
| Tableau de variations | abscisses des changements, flèches, images | $k$ : $-1$ ↗ $3$ ↘ $-2$ ↗ $2$ ↘ $1$ | série B |
| Extremum | $M - f(x) \geqslant 0$ et $M$ atteint | $-x^2 + 4x + 1 \leqslant 5$, égal en $2$ | série C |
| Comparer des images | même intervalle de monotonie | $(-2{,}7)^2 > (-2{,}5)^2$ | série D |
| Optimiser | carré, ou balayage | enclos : $200\,\mathrm{m}^2$ en $x = 10$ | série F |

**Pièges à éviter :** conclure une monotonie à partir de deux valeurs ; oublier de renverser l’ordre pour une fonction décroissante ; confondre le maximum et l’endroit où il est atteint ; oublier les bornes de l’intervalle ; comparer des images sur deux intervalles de monotonie différents.

---

*Version v0.1 — chapitre 10 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 6 exemples guidés, démonstrations (variations de $x \mapsto 3x - 2$ et du carré, maximum de $-x^2 + 4x + 1$), algorithmes du programme (balayage, dichotomie, longueur approchée d’une courbe), 6 figures SVG (générateur `outils/figures/gen-10-variations.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-10.py`.*
