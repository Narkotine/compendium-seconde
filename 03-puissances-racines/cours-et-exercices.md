# Puissances, racines carrées, calcul numérique

> Compendium seconde — chapitre 3, partie « Nombres et calculs, algèbre » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** les puissances et les racines carrées sont des **raccourcis d’écriture** ; en seconde, on apprend leurs règles de calcul, on sait **pourquoi** elles marchent, et on évite les « fausses règles » qui ont l’air vraies.

À la fin de ce chapitre, je sais :

1. Calculer avec des puissances d’exposant entier relatif ($a^{-n}$, $a^0$) et appliquer les règles $a^m \times a^n$, $\left(a^m\right)^n$, $(ab)^n$, $\dfrac{a^m}{a^n}$.
2. Utiliser la racine carrée : $\left(\sqrt{a}\right)^2 = a$, $\sqrt{a^2} = \lvert a \rvert$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$ (démonstration du programme), $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.
3. Simplifier une racine ($\sqrt{72} = 6\sqrt{2}$) et rendre rationnel un dénominateur simple.
4. Mener un calcul avec des écritures fractionnaires, des puissances et des racines, en respectant les priorités.
5. Écrire un nombre en notation scientifique et donner un **ordre de grandeur**.

> **Prérequis.** Collège : puissances d’exposant positif, puissances de $10$, notation scientifique, racine carrée d’un carré parfait, théorème de Pythagore, calcul sur les fractions. Chapitre 1 : valeur absolue. Chapitre 2 : décomposition en facteurs premiers.

---

## 1. Puissances d’exposant entier relatif

### 1.1 Définitions

Pour un nombre $a$ et un entier $n \geqslant 1$, $a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ facteurs}}$. Le schéma ci-dessous montre comment prolonger cette écriture aux exposants nuls et négatifs : chaque fois que l’exposant baisse de $1$, on **divise** par $a$.

![Puissances de 2 de 2³ = 8 à 2⁻³ = 1/8 ; en baissant l’exposant de 1, on divise par 2 : 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8](figures/puissances-de-2.svg)

> **Définitions.** Soit $a$ un réel non nul et $n$ un entier naturel.
> - $a^0 = 1$ ;
> - $a^{-n} = \dfrac{1}{a^n}$ : c’est l’**inverse** de $a^n$.

> $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8} = 0{,}125$ ; $\quad 10^{-4} = \dfrac{1}{10^4} = 0{,}000\,1$ ; $\quad \left(\dfrac{2}{3}\right)^{-2} = \dfrac{1}{\left(\frac{2}{3}\right)^2} = \dfrac{9}{4}$ ; $\quad (-5)^0 = 1$.

> **Erreur fréquente.** Croire qu’un exposant négatif rend le nombre négatif : « $2^{-3} = -8$ ». Faux : $2^{-3} = \dfrac{1}{8}$ est **positif**. L’exposant négatif signifie « inverse », pas « opposé ».

> **Erreur fréquente.** Confondre $-3^2$ et $(-3)^2$. La puissance est prioritaire sur le signe : $-3^2 = -(3^2) = -9$, alors que $(-3)^2 = (-3) \times (-3) = 9$.

### 1.2 Règles de calcul

> **Propriété.** Pour $a$ et $b$ réels non nuls et $m$, $n$ entiers relatifs :
> $$a^m \times a^n = a^{m + n} \qquad \dfrac{a^m}{a^n} = a^{m - n} \qquad \left(a^m\right)^n = a^{m \times n} \qquad (ab)^n = a^n b^n \qquad \left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$$
>
> *Démonstration (exposants positifs).* $a^3 \times a^2 = (a \times a \times a) \times (a \times a)$ : on compte $3 + 2 = 5$ facteurs $a$, donc $a^5$. De même, $\left(a^3\right)^2 = a^3 \times a^3$ contient $2$ fois $3$ facteurs $a$, soit $a^6$. Et $(ab)^3 = ab \times ab \times ab = (a \times a \times a)(b \times b \times b) = a^3 b^3$, car on peut changer l’ordre des facteurs.  
> Avec un exposant négatif, on revient à la définition : $a^5 \times a^{-2} = a^5 \times \dfrac{1}{a^2} = \dfrac{a \times a \times a \times a \times a}{a \times a} = a^3 = a^{5 + (-2)}$.

**Exemple guidé 1.** Écrire sous la forme $a^n$ ou d’un produit de puissances, sans calculatrice : a) $5^3 \times 5^{-7}$ ; b) $\dfrac{10^4}{10^{-2}}$ ; c) $\left(2^{-3}\right)^4$ ; d) $\dfrac{3^5 \times 2^4}{6^3}$.

**Réflexion.** On ne peut regrouper les exposants que pour une **même base**. Pour d), on décompose $6 = 2 \times 3$ pour faire apparaître les bases $2$ et $3$.

> a) $5^3 \times 5^{-7} = 5^{3 + (-7)} = 5^{-4}$.  
> b) $\dfrac{10^4}{10^{-2}} = 10^{4 - (-2)} = 10^6$.  
> c) $\left(2^{-3}\right)^4 = 2^{-3 \times 4} = 2^{-12}$.  
> d) $6^3 = (2 \times 3)^3 = 2^3 \times 3^3$, donc $\dfrac{3^5 \times 2^4}{2^3 \times 3^3} = 3^{5 - 3} \times 2^{4 - 3} = 3^2 \times 2 = 18$.

**Contrôle.** b) $10^4 \div 0{,}01 = 10\,000 \times 100 = 1\,000\,000 = 10^6$ ✓ (diviser par $0{,}01$, c’est multiplier par $100$).

> **Erreur fréquente.** Ajouter les exposants dans une **somme** : « $2^3 + 2^4 = 2^7$ ». Faux : $2^3 + 2^4 = 8 + 16 = 24$, alors que $2^7 = 128$. La règle $a^m \times a^n = a^{m + n}$ concerne un **produit**. On peut en revanche factoriser : $2^3 + 2^4 = 2^3(1 + 2) = 3 \times 2^3$.

> **Erreur fréquente.** Multiplier les bases et les exposants : « $2^3 \times 5^3 = 10^9$ ». Faux : $(2 \times 5)^3 = 10^3$ ; seule la base change, l’exposant commun reste $3$.

### 1.3 Algorithme : première puissance qui dépasse un seuil

Un capital placé à $5\,\%$ par an est multiplié par $1{,}05$ chaque année : au bout de $n$ années, il est multiplié par $1{,}05^n$. Quand est-il **doublé** ? Le diagramme ci-dessous montre les valeurs successives.

![Diagramme en barres de 1,05 puissance n pour n de 0 à 17 ; les barres grandissent ; 1,05¹⁴ ≈ 1,98 reste sous 2 et 1,05¹⁵ ≈ 2,08 est la première valeur qui dépasse 2](figures/seuil-puissances.svg)

On cherche le plus petit entier $n$ tel que $1{,}05^n > 2$. On calcule les puissances une à une **tant que** le seuil n’est pas dépassé : c’est une boucle `while` (chapitre 18).

```python
def premiere_puissance_au_dessus(a, seuil):
    n = 0
    p = 1                  # p contient a**n
    while p <= seuil:
        n = n + 1
        p = p * a
    return n

print(premiere_puissance_au_dessus(1.05, 2))   # affiche 15
```

**Exemple guidé 2.** a) Vérifier par le calcul le résultat du programme. b) Comment modifier le programme pour trouver la première puissance de $0{,}8$ **inférieure** à $0{,}1$ ?

> a) À la calculatrice, $1{,}05^{14} \approx 1{,}980 \leqslant 2$ et $1{,}05^{15} \approx 2{,}079 > 2$. Le capital est doublé pour la première fois au bout de $15$ ans.  
> b) Quand $0 < a < 1$, les puissances **diminuent**. On répète tant que $p \geqslant 0{,}1$ : on remplace la condition par `while p >= seuil:`. On trouve $n = 11$, car $0{,}8^{10} \approx 0{,}107 \geqslant 0{,}1$ et $0{,}8^{11} \approx 0{,}086 < 0{,}1$.

**Contrôle.** Les valeurs encadrent bien le seuil : la puissance précédente est du « mauvais côté », la suivante du « bon côté ».

> *Passerelle vers la première (★★★, hors programme de seconde).* En première, on note $u(n) = u(0) \times q^n$ la valeur au bout de $n$ étapes quand on multiplie à chaque étape par $q$ : c’est une **suite géométrique**. Avec un capital de départ $u(0) = 1\,000$ € et $q = 1{,}05$, le programme ci-dessus trouve le premier $n$ tel que $u(n) > 2\,000$ ; c’est exactement un « problème de seuil » de première.

---

## 2. Racines carrées

### 2.1 Définition et premières propriétés

> **Définition.** Soit $a$ un réel **positif ou nul**. La **racine carrée** de $a$, notée $\sqrt{a}$, est le nombre **positif ou nul** dont le carré est égal à $a$ :
> $$\sqrt{a} \geqslant 0 \quad \text{et} \quad \left(\sqrt{a}\right)^2 = a.$$

Géométriquement, $\sqrt{a}$ est le côté d’un carré d’aire $a$, comme sur le schéma ci-dessous.

![Carré d’aire 7 : son côté mesure √7, environ 2,65 ; √a est le nombre positif dont le carré vaut a](figures/carre-aire-racine.svg)

> $\sqrt{49} = 7$ car $7 \geqslant 0$ et $7^2 = 49$ ; $\quad \sqrt{0{,}09} = 0{,}3$ ; $\quad \left(\sqrt{7}\right)^2 = 7$ ; $\quad \sqrt{-4}$ n’existe pas (aucun carré n’est négatif).

Que vaut $\sqrt{a^2}$ ? Si $a = 3$, $\sqrt{9} = 3$. Mais si $a = -3$, $\sqrt{(-3)^2} = \sqrt{9} = 3$, et non $-3$ : la racine carrée est toujours positive. Le schéma ci-dessous montre que l’on retrouve la **valeur absolue** (chapitre 1, § 6).

![Sur la droite numérique, a = −3 et √(a²) = √9 = 3 sont symétriques par rapport à 0 : √(a²) est la valeur absolue de a](figures/racine-carre-valeur-absolue.svg)

> **Propriété.** Pour tout réel $a$ : $\sqrt{a^2} = \lvert a \rvert$. En particulier, si $a \geqslant 0$, $\sqrt{a^2} = a$.

> **Erreur fréquente.** Écrire « $\sqrt{(-5)^2} = -5$ ». Faux : $\sqrt{(-5)^2} = \sqrt{25} = 5 = \lvert -5 \rvert$. Une racine carrée n’est jamais négative.

### 2.2 Racine d’un produit, d’un quotient

> **Propriété.** Pour tous réels positifs $a$ et $b$ :
> $$\sqrt{ab} = \sqrt{a} \times \sqrt{b}, \qquad \text{et si } b > 0 : \quad \sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}.$$
>
> *Démonstration (pour le produit).* Le nombre $\sqrt{a} \times \sqrt{b}$ est **positif**, comme produit de deux nombres positifs.  
> Son carré vaut $\left(\sqrt{a} \times \sqrt{b}\right)^2 = \left(\sqrt{a}\right)^2 \times \left(\sqrt{b}\right)^2 = a \times b$ (règle $(xy)^2 = x^2y^2$).  
> Ainsi $\sqrt{a} \times \sqrt{b}$ est un nombre positif dont le carré est $ab$. Par définition de la racine carrée, c’est $\sqrt{ab}$.  
> Le quotient se démontre de la même façon : $\dfrac{\sqrt{a}}{\sqrt{b}}$ est positif et son carré vaut $\dfrac{a}{b}$.

> $\sqrt{2} \times \sqrt{18} = \sqrt{36} = 6$ ; $\quad \sqrt{\dfrac{9}{25}} = \dfrac{3}{5}$ ; $\quad \dfrac{\sqrt{75}}{\sqrt{3}} = \sqrt{25} = 5$.

Pour la **somme**, il n’y a pas de règle. Le schéma ci-dessous donne un contre-exemple célèbre : un triangle rectangle de côtés $3$ et $4$.

![Triangle rectangle de côtés 3 et 4 : l’hypoténuse vaut √(9 + 16) = 5, alors que √9 + √16 = 7 ; donc √(a + b) n’est pas égal à √a + √b](figures/racine-somme-contre-exemple.svg)

> **Erreur fréquente.** « $\sqrt{9 + 16} = \sqrt{9} + \sqrt{16}$ ». Faux : $\sqrt{25} = 5$, alors que $3 + 4 = 7$. En général, $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ et $\sqrt{a - b} \neq \sqrt{a} - \sqrt{b}$.

*Pour aller plus loin (★★★).* Pour $a$ et $b$ positifs, on a toujours $\sqrt{a + b} \leqslant \sqrt{a} + \sqrt{b}$. En effet, les deux membres sont positifs et $\left(\sqrt{a} + \sqrt{b}\right)^2 = a + 2\sqrt{a}\sqrt{b} + b \geqslant a + b = \left(\sqrt{a + b}\right)^2$ ; or deux nombres positifs sont rangés dans le même ordre que leurs carrés (chapitre 12).

---

## 3. Simplifier une racine carrée

### 3.1 Extraire un carré

> **Méthode — Écrire $\sqrt{n}$ sous la forme $a\sqrt{b}$ avec $b$ entier le plus petit possible.**
> 1. Chercher le **plus grand carré parfait** qui divise $n$ ($4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$, $100$…), ou décomposer $n$ en facteurs premiers.
> 2. Écrire $n = a^2 \times b$, puis $\sqrt{n} = \sqrt{a^2} \times \sqrt{b} = a\sqrt{b}$.

**Exemple guidé 3.** Simplifier $\sqrt{72}$, $\sqrt{300}$, puis $A = 3\sqrt{20} - \sqrt{45} + 2\sqrt{5}$.

**Réflexion.** Pour additionner des racines, il faut la **même** racine, comme on additionne des « $\sqrt{5}$ » comme des objets : $3\sqrt{5} + 2\sqrt{5} = 5\sqrt{5}$.

> $\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36} \times \sqrt{2} = 6\sqrt{2}$.  
> $\sqrt{300} = \sqrt{100 \times 3} = 10\sqrt{3}$.  
> $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$ et $\sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$, donc
> $$A = 3 \times 2\sqrt{5} - 3\sqrt{5} + 2\sqrt{5} = (6 - 3 + 2)\sqrt{5} = 5\sqrt{5}.$$

**Contrôle.** $72 = 2^3 \times 3^2 = (2 \times 3)^2 \times 2$ : on retrouve $6\sqrt{2}$. Il ne reste sous la racine aucun carré parfait autre que $1$.

> **Erreur fréquente.** Choisir un carré trop petit : $\sqrt{72} = \sqrt{4 \times 18} = 2\sqrt{18}$ n’est pas fini, car $18 = 9 \times 2$ contient encore un carré. On continue : $2\sqrt{18} = 2 \times 3\sqrt{2} = 6\sqrt{2}$.

### 3.2 Développer avec des racines ; dénominateur rationnel (★★)

On développe comme en calcul littéral (chapitre 4), en utilisant $\left(\sqrt{a}\right)^2 = a$.

> $\left(2 + \sqrt{3}\right)^2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$ ; $\quad \left(\sqrt{5} - 1\right)\left(\sqrt{5} + 1\right) = 5 - 1 = 4$.

Un quotient comme $\dfrac{1}{\sqrt{2}}$ est plus facile à manipuler (et à estimer) quand le dénominateur est un entier. On multiplie le numérateur et le dénominateur par le **même** nombre.

> **Méthode — Rendre rationnel un dénominateur.**
> - Dénominateur $\sqrt{b}$ : multiplier en haut et en bas par $\sqrt{b}$.
> - Dénominateur $a + \sqrt{b}$ (★★★) : multiplier en haut et en bas par $a - \sqrt{b}$, car $\left(a + \sqrt{b}\right)\left(a - \sqrt{b}\right) = a^2 - b$.

**Exemple guidé 4.** Écrire sans racine au dénominateur : a) $\dfrac{1}{\sqrt{2}}$ ; b) $\dfrac{6}{\sqrt{3}}$ ; c) (★★★) $\dfrac{4}{\sqrt{5} - 1}$.

> a) $\dfrac{1}{\sqrt{2}} = \dfrac{1 \times \sqrt{2}}{\sqrt{2} \times \sqrt{2}} = \dfrac{\sqrt{2}}{2}$.  
> b) $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.  
> c) $\dfrac{4}{\sqrt{5} - 1} = \dfrac{4\left(\sqrt{5} + 1\right)}{\left(\sqrt{5} - 1\right)\left(\sqrt{5} + 1\right)} = \dfrac{4\left(\sqrt{5} + 1\right)}{5 - 1} = \sqrt{5} + 1$.

**Contrôle.** a) $\dfrac{\sqrt{2}}{2} \approx \dfrac{1{,}414}{2} = 0{,}707$, et $1 \div 1{,}414 \approx 0{,}707$ ✓. Sous la forme $\dfrac{\sqrt{2}}{2}$, l’estimation se fait de tête.

---

## 4. Écritures fractionnaires et calculs mixtes

On rappelle les **priorités** : d’abord les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions. Une grande barre de fraction joue le rôle de parenthèses pour le numérateur et le dénominateur.

> **Méthode — Mener un calcul fractionnaire.**
> 1. Repérer l’opération « principale » (la dernière à effectuer).
> 2. Calculer séparément le numérateur et le dénominateur d’une fraction « à étages ».
> 3. Diviser par une fraction, c’est multiplier par son inverse.
> 4. Simplifier avant de multiplier et donner le résultat sous forme irréductible (chapitre 2, § 4).

**Exemple guidé 5 (sans calculatrice).** Calculer $B = \dfrac{\dfrac{2}{3} - \dfrac{1}{4}}{1 + \dfrac{1}{6}}$ et $C = \dfrac{5}{2} - \dfrac{3}{2} \times \left(\dfrac{1}{3}\right)^2$.

**Réflexion.** Dans $B$, la grande barre est l’opération principale : on calcule le haut, le bas, puis on divise. Dans $C$, la puissance passe avant la multiplication, qui passe avant la soustraction.

> Numérateur de $B$ : $\dfrac{2}{3} - \dfrac{1}{4} = \dfrac{8}{12} - \dfrac{3}{12} = \dfrac{5}{12}$. Dénominateur : $1 + \dfrac{1}{6} = \dfrac{7}{6}$.  
> $B = \dfrac{5}{12} \div \dfrac{7}{6} = \dfrac{5}{12} \times \dfrac{6}{7} = \dfrac{5 \times 6}{2 \times 6 \times 7} = \dfrac{5}{14}$.  
> $C = \dfrac{5}{2} - \dfrac{3}{2} \times \dfrac{1}{9} = \dfrac{5}{2} - \dfrac{3}{18} = \dfrac{5}{2} - \dfrac{1}{6} = \dfrac{15}{6} - \dfrac{1}{6} = \dfrac{14}{6} = \dfrac{7}{3}$.

**Contrôle.** $B$ : le numérateur $\dfrac{5}{12} \approx 0{,}42$ est plus petit que le dénominateur $\dfrac{7}{6} \approx 1{,}17$, donc $B < 1$ ; or $\dfrac{5}{14} \approx 0{,}36$ ✓.

> **Erreur fréquente.** Diviser par une fraction en divisant « haut par haut et bas par bas » au hasard, ou oublier d’inverser : $\dfrac{5}{12} \div \dfrac{7}{6} \neq \dfrac{5}{12} \times \dfrac{7}{6}$. On multiplie par l’**inverse** $\dfrac{6}{7}$.

**Exemple guidé 6 (puissances et fractions).** Écrire $D = \dfrac{2^{-3} \times 4^2}{8^{-1}}$ sous la forme $2^n$.

> On écrit tout en base $2$ : $4^2 = \left(2^2\right)^2 = 2^4$ et $8^{-1} = \left(2^3\right)^{-1} = 2^{-3}$.  
> $D = \dfrac{2^{-3} \times 2^4}{2^{-3}} = \dfrac{2^1}{2^{-3}} = 2^{1 - (-3)} = 2^4$.

**Contrôle.** $D = \dfrac{\frac{1}{8} \times 16}{\frac{1}{8}} = 16 = 2^4$ ✓.

---

## 5. Notation scientifique et ordres de grandeur

> **Définition.** La **notation scientifique** d’un nombre décimal non nul est son écriture sous la forme $a \times 10^n$, où $n$ est un entier relatif et $a$ un décimal tel que $1 \leqslant \lvert a \rvert < 10$ (un seul chiffre non nul avant la virgule).

> $345\,000\,000 = 3{,}45 \times 10^8$ ; $\quad 0{,}000\,052 = 5{,}2 \times 10^{-5}$ ; $\quad -0{,}7 = -7 \times 10^{-1}$.

> **Méthode — Passer en notation scientifique.** Déplacer la virgule pour n’avoir qu’un chiffre non nul avant elle. Si on la déplace de $k$ rangs vers la **gauche** (nombre « grand »), l’exposant est $+k$ ; vers la **droite** (nombre « petit »), l’exposant est $-k$.

L’**ordre de grandeur** d’un nombre est la puissance de $10$ la plus proche : c’est ce qui permet de comparer des tailles très différentes, comme sur l’échelle ci-dessous, ou de contrôler un résultat.

![Échelle des longueurs en puissances de 10, de 10⁻¹⁰ m (un atome) à 10⁷ m (la Terre), en passant par une bactérie, une fourmi, un enfant et une ville](figures/echelle-puissances-10.svg)

**Exemple guidé 7.** La lumière parcourt environ $3 \times 10^8\,\mathrm{m}$ par seconde. La distance de la Terre au Soleil est d’environ $1{,}5 \times 10^{11}\,\mathrm{m}$. Combien de temps la lumière du Soleil met-elle pour nous parvenir ?

**Réflexion.** Temps $=$ distance $\div$ vitesse. On sépare les nombres « devant » et les puissances de $10$.

> $t = \dfrac{1{,}5 \times 10^{11}}{3 \times 10^8} = \dfrac{1{,}5}{3} \times 10^{11 - 8} = 0{,}5 \times 10^3 = 500\,\mathrm{s}$.  
> $500\,\mathrm{s} = 8 \times 60 + 20$ : la lumière met environ $8$ minutes et $20$ secondes.

**Contrôle.** Ordre de grandeur : $10^{11} \div 10^8 = 10^3$ ; on trouve bien quelques centaines de secondes.

> **Erreur fréquente.** Laisser « $0{,}5 \times 10^3$ » en croyant que c’est la notation scientifique : il faut $1 \leqslant a < 10$, donc $5 \times 10^2$.

> **Erreur fréquente.** Se tromper de sens : $0{,}000\,052 = 5{,}2 \times 10^{5}$ est faux. Un nombre plus petit que $1$ a un exposant **négatif**.

*Passerelle vers la première (★★★, hors programme de seconde).* On peut écrire $\sqrt{a} = a^{\frac{1}{2}}$ pour $a > 0$ : les règles des puissances restent vraies, puisque $a^{\frac{1}{2}} \times a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a^1 = a$, ce qui est bien la définition de $\sqrt{a}$. En première générale, ces exposants « fractionnaires » servent à étudier les fonctions exponentielles.

---

## 6. Mini-synthèse

> **À retenir.**
> - $a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$ (inverse, pas opposé).
> - Même base : $a^m a^n = a^{m + n}$, $\dfrac{a^m}{a^n} = a^{m - n}$, $\left(a^m\right)^n = a^{mn}$ ; même exposant : $a^n b^n = (ab)^n$. Aucune règle pour une somme.
> - $\sqrt{a}$ ($a \geqslant 0$) est le nombre positif de carré $a$ ; $\sqrt{a^2} = \lvert a \rvert$.
> - $\sqrt{ab} = \sqrt{a}\sqrt{b}$ et $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$, mais $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.
> - Simplifier : $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$ ; $\dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.
> - Notation scientifique $a \times 10^n$ avec $1 \leqslant \lvert a \rvert < 10$ ; l’ordre de grandeur sert à contrôler un résultat.

---

## 7. Exercices types

### A. Puissances (★)

**A1.** Calculer sans calculatrice : a) $3^{-2}$ ; b) $(-2)^3$ ; c) $-2^4$ ; d) $10^{-3}$ ; e) $\left(\dfrac{1}{2}\right)^{-3}$ ; f) $7^0$.

**A2.** Écrire sous la forme $a^n$ : a) $3^4 \times 3^{-6}$ ; b) $\dfrac{5^2}{5^{-3}}$ ; c) $\left(7^{-2}\right)^{-3}$ ; d) $2^5 \times 5^5$ ; e) $\dfrac{10^{-2} \times 10^5}{10^4}$.

**A3.** Vrai ou faux ? a) $2^3 \times 2^4 = 2^{12}$. b) $3^2 + 3^2 = 3^4$. c) $(-1)^{100} = 1$. d) $5^{-1} = -5$. e) $4^3 = 2^6$.

**A4.** Écrire sous la forme $2^n \times 3^m$ : a) $12^3$ ; b) $\dfrac{6^4}{2^3}$ ; c) $\dfrac{18^2}{4^{-1}}$.

**A5.** Calculer sans calculatrice et donner le résultat sous forme d’une fraction ou d’une puissance de $10$ : a) $2^{-1} + 2^{-2}$ ; b) $\left(2^3\right)^{-1} \times 4^2$ ; c) $10^2 \times 10^{-5} \times 10^0$.

### B. Racines carrées (★ → ★★)

**B1.** Calculer : a) $\sqrt{81}$ ; b) $\sqrt{0{,}16}$ ; c) $\left(\sqrt{11}\right)^2$ ; d) $\sqrt{(-7)^2}$ ; e) $\sqrt{\dfrac{49}{64}}$ ; f) $\sqrt{3} \times \sqrt{27}$.

**B2.** Simplifier : a) $\sqrt{50}$ ; b) $\sqrt{48}$ ; c) $\sqrt{98}$ ; d) $\sqrt{180}$ ; e) $\sqrt{0{,}08}$.

**B3.** (★★) Écrire sous la forme $a\sqrt{b}$ : a) $\sqrt{12} + \sqrt{27}$ ; b) $2\sqrt{50} - 3\sqrt{8}$ ; c) $\sqrt{75} - 2\sqrt{3} + \sqrt{12}$.

**B4.** Vrai ou faux ? a) $\sqrt{16 + 9} = 7$. b) $\sqrt{4 \times 25} = 10$. c) $\sqrt{x^2} = x$ pour tout réel $x$. d) $\sqrt{2} \times \sqrt{8} = 4$.

**B5.** (★★) Un carré a une aire de $50\,\mathrm{cm}^2$. Donner la valeur exacte de son côté sous la forme $a\sqrt{b}$, puis son arrondi au millimètre.

### C. Développer, dénominateurs (★★)

**C1.** Développer et réduire : a) $\sqrt{2}\left(\sqrt{2} + 3\right)$ ; b) $\left(1 + \sqrt{5}\right)^2$ ; c) $\left(3 - \sqrt{2}\right)^2$ ; d) $\left(2\sqrt{3} - 1\right)\left(2\sqrt{3} + 1\right)$.

**C2.** Écrire sans racine au dénominateur : a) $\dfrac{3}{\sqrt{3}}$ ; b) $\dfrac{5}{\sqrt{10}}$ ; c) $\dfrac{\sqrt{2}}{\sqrt{6}}$ ; d) $\dfrac{1}{2\sqrt{5}}$.

**C3.** (★★★) Écrire sans racine au dénominateur : a) $\dfrac{1}{\sqrt{2} + 1}$ ; b) $\dfrac{2}{3 - \sqrt{7}}$.

**C4.** (★★) Un carré a pour côté $\sqrt{3} + 1$. Calculer son aire exacte et son périmètre exact.

**C5.** (★★) Montrer que $\left(\sqrt{6} - \sqrt{2}\right)^2 = 8 - 4\sqrt{3}$.

### D. Calculs fractionnaires (★ → ★★)

**D1.** Calculer sans calculatrice et donner le résultat sous forme irréductible : a) $\dfrac{3}{4} - \dfrac{5}{6}$ ; b) $\dfrac{2}{5} \times \dfrac{15}{8}$ ; c) $\dfrac{4}{9} \div \dfrac{2}{3}$ ; d) $1 - \dfrac{2}{3} \times \dfrac{9}{4}$.

**D2.** (★★) Calculer : a) $\dfrac{1 + \dfrac{1}{2}}{1 - \dfrac{1}{4}}$ ; b) $\dfrac{\dfrac{5}{6}}{\dfrac{10}{9}}$ ; c) $\left(\dfrac{2}{3}\right)^2 - \dfrac{1}{3}$.

**D3.** (★★) Écrire sous la forme $2^n$ : a) $\dfrac{8^2 \times 2^{-5}}{4}$ ; b) $\dfrac{16^{-1} \times 2^7}{\left(2^{-1}\right)^3}$.

**D4.** (★★) Calculer sans calculatrice $E = \dfrac{\dfrac{1}{2} + \dfrac{1}{3}}{\dfrac{1}{2} - \dfrac{1}{3}}$.

### E. Notation scientifique, ordres de grandeur (★)

**E1.** Écrire en notation scientifique : a) $72\,000$ ; b) $0{,}004\,5$ ; c) $-913{,}2$ ; d) $0{,}1$ ; e) $54 \times 10^{-7}$ ; f) $0{,}03 \times 10^9$.

**E2.** Calculer et donner le résultat en notation scientifique : a) $\left(3 \times 10^5\right) \times \left(4 \times 10^{-2}\right)$ ; b) $\dfrac{6 \times 10^{-3}}{2 \times 10^{-8}}$ ; c) $\left(2 \times 10^{-3}\right)^3$.

**E3.** Donner un ordre de grandeur, puis la valeur exacte : $\dfrac{4\,950 \times 0{,}002\,1}{0{,}035}$.

**E4.** Une cellule humaine mesure environ $2 \times 10^{-5}\,\mathrm{m}$. Combien de cellules faudrait-il aligner pour faire $1\,\mathrm{m}$ ?

**E5.** Ranger dans l’ordre croissant : $3{,}2 \times 10^{-4}$ ; $5 \times 10^{-5}$ ; $0{,}001\,2$ ; $2{,}9 \times 10^{-3}$.

### F. Seuils (★★)

**F1.** Trouver, par des calculs successifs, la première puissance de $2$ qui dépasse $1\,000$, puis la première puissance de $3$ qui dépasse $1\,000$.

**F2.** Une population de bactéries est multipliée par $1{,}1$ chaque heure. Au bout de combien d’heures a-t-elle doublé ? (Utiliser la calculatrice.)

**F3.** Une balle perd $20\,\%$ de sa hauteur à chaque rebond : après $n$ rebonds, elle remonte à $2 \times 0{,}8^n$ mètres. Après combien de rebonds remonte-t-elle à moins de $20\,\mathrm{cm}$ ?

**F4.** (★★) Le prix d’un appareil, $100$ €, baisse de $10\,\%$ chaque mois : au bout de $n$ mois, il vaut $100 \times 0{,}9^n$ €. Au bout de combien de mois aura-t-il baissé de plus de moitié ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Lucas écrit : $2^3 \times 3^2 = 6^5$. Expliquer l’erreur et calculer correctement.

**H2.** Manon écrit : $\sqrt{36 + 64} = 6 + 8 = 14$. Corriger.

**H3.** Rayan écrit : $10^{-3} = -1\,000$. Corriger.

**H4.** Zoé simplifie : $\sqrt{72} = \sqrt{9 \times 8} = 3\sqrt{8}$, « c’est fini ». A-t-elle raison ?

**H5.** Hugo écrit : $\sqrt{(-4)^2} = -4$. Corriger en citant la propriété du cours.

**H6.** Jade écrit : $0{,}000\,38 = 3{,}8 \times 10^{4}$. Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Ranger dans l’ordre croissant sans calculatrice : $2^{-3}$ ; $2^{-2}$ ; $\left(\dfrac{1}{2}\right)^{5}$ ; $0{,}2$.

**I2.** (★★) Comparer $3\sqrt{2}$ et $2\sqrt{3}$ sans calculatrice. (On pourra comparer leurs carrés.)

**I3.** (★★) Démontrer que, pour $a$ et $b$ positifs avec $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$, en imitant la démonstration du § 2.2.

**I4.** (★★★) Montrer que $\left(\sqrt{3} + \sqrt{2}\right)\left(\sqrt{3} - \sqrt{2}\right) = 1$. En déduire l’inverse de $\sqrt{3} + \sqrt{2}$.

**I5.** (★★★, passerelle) Avec la règle $a^m \times a^n = a^{m + n}$ étendue aux fractions, que vaut $9^{\frac{1}{2}}$ ? Justifier en calculant $9^{\frac{1}{2}} \times 9^{\frac{1}{2}}$.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** Un écran a une diagonale de $\sqrt{8\,000}\,\mathrm{cm}$ et un format tel que sa longueur vaut deux fois sa largeur $\ell$. a) Montrer que $5\ell^2 = 8\,000$. b) Calculer la valeur exacte de $\ell$, puis de la longueur. c) Donner l’aire de l’écran.

**J2.** Le disque dur d’un ordinateur contient $2 \times 10^{12}$ octets. Une photo occupe en moyenne $4 \times 10^6$ octets. a) Combien de photos peut-il contenir ? b) Si l’on prend $50$ photos par jour, combien d’années faut-il pour le remplir ? (On prendra $365$ jours par an et on arrondira à l’unité.)

**J3.** (★★★) Un carré $ABCD$ a pour côté $1$. On construit le carré de côté $[AC]$, puis le carré de côté la diagonale de ce nouveau carré, et ainsi de suite. a) Calculer le côté du deuxième et du troisième carré. b) Exprimer le côté et l’aire du $n$-ième carré à l’aide de puissances. c) À partir de quel carré l’aire dépasse-t-elle $1\,000$ ?

### K. Situations ouvertes et programmation (★★)

**K1.** On exécute `premiere_puissance_au_dessus(2, 1000)` (§ 1.3). Que renvoie la fonction ? Écrire les valeurs successives de `n` et `p` pendant les trois premiers tours de boucle.

**K2.** Écrire une fonction Python `premiere_puissance_en_dessous(a, seuil)` qui renvoie le plus petit entier $n$ tel que $a^n < \text{seuil}$ (pour $0 < a < 1$). Que renvoie-t-elle pour $a = 0{,}5$ et $\text{seuil} = 0{,}01$ ?

**K3.** (★★★) Lina cherche deux entiers naturels $a$ et $b$, qui ne sont **pas** des carrés parfaits, tels que $\sqrt{a} + \sqrt{b}$ soit un entier. a) Elle essaie $a = 2$ et $b = 8$. Que trouve-t-elle ? b) On suppose que $\sqrt{a} + \sqrt{b} = m$, avec $m$ entier. En élevant $\sqrt{b} = m - \sqrt{a}$ au carré, montrer que $\sqrt{a}$ serait rationnel. Conclure.

---

## 9. Corrigés

### Exercices types

**A1. (modèle)**

> a) $3^{-2} = \dfrac{1}{3^2} = \dfrac{1}{9}$ : un exposant négatif donne l’inverse.  
> b) $(-2)^3 = (-2) \times (-2) \times (-2) = -8$ : trois facteurs négatifs donnent un produit négatif.  
> c) $-2^4 = -(2^4) = -16$ : la puissance passe avant le signe « $-$ ».  
> d) $10^{-3} = \dfrac{1}{1\,000} = 0{,}001$.  
> e) $\left(\dfrac{1}{2}\right)^{-3} = \dfrac{1}{\left(\frac{1}{2}\right)^3} = \dfrac{1}{\frac{1}{8}} = 8$.  
> f) $7^0 = 1$ par définition.

**A2.** a) $3^{4 + (-6)} = 3^{-2}$ ; b) $5^{2 - (-3)} = 5^5$ ; c) $7^{(-2) \times (-3)} = 7^6$ ; d) même exposant : $(2 \times 5)^5 = 10^5$ ; e) $10^{-2 + 5 - 4} = 10^{-1}$.

**A3.** a) Faux : $2^{3 + 4} = 2^7$. b) Faux : $3^2 + 3^2 = 2 \times 3^2 = 18$, alors que $3^4 = 81$. c) Vrai : un nombre pair de facteurs $-1$ donne $1$. d) Faux : $5^{-1} = \dfrac{1}{5}$. e) Vrai : $4^3 = \left(2^2\right)^3 = 2^6 = 64$.

**A4.** a) $12 = 2^2 \times 3$, donc $12^3 = 2^6 \times 3^3$. b) $6^4 = 2^4 \times 3^4$, donc $\dfrac{6^4}{2^3} = 2^1 \times 3^4$. c) $18^2 = \left(2 \times 3^2\right)^2 = 2^2 \times 3^4$ et $4^{-1} = 2^{-2}$, donc $\dfrac{18^2}{4^{-1}} = 2^{2 - (-2)} \times 3^4 = 2^4 \times 3^4$.

**A5.** a) $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$. b) $\left(2^3\right)^{-1} = 2^{-3}$ et $4^2 = 2^4$, donc le produit vaut $2^{-3 + 4} = 2^1 = 2$. c) $10^{2 - 5 + 0} = 10^{-3}$.

**B1.** a) $9$ ; b) $0{,}4$ ; c) $11$ ; d) $\sqrt{49} = 7 = \lvert -7 \rvert$ ; e) $\dfrac{7}{8}$ ; f) $\sqrt{81} = 9$.

**B2. (modèle)**

> On cherche le plus grand carré parfait qui divise le nombre.  
> a) $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$.  
> b) $\sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}$.  
> c) $\sqrt{98} = \sqrt{49 \times 2} = 7\sqrt{2}$.  
> d) $\sqrt{180} = \sqrt{36 \times 5} = 6\sqrt{5}$.  
> e) $\sqrt{0{,}08} = \sqrt{\dfrac{8}{100}} = \dfrac{\sqrt{4 \times 2}}{10} = \dfrac{2\sqrt{2}}{10} = \dfrac{\sqrt{2}}{5}$.

**B3.** a) $2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$. b) $2 \times 5\sqrt{2} - 3 \times 2\sqrt{2} = 10\sqrt{2} - 6\sqrt{2} = 4\sqrt{2}$. c) $5\sqrt{3} - 2\sqrt{3} + 2\sqrt{3} = 5\sqrt{3}$.

**B4.** a) Faux : $\sqrt{25} = 5$. b) Vrai : $\sqrt{100} = 10$ (ou $\sqrt{4} \times \sqrt{25} = 2 \times 5$). c) Faux : $\sqrt{x^2} = \lvert x \rvert$ ; pour $x = -2$, $\sqrt{4} = 2 \neq -2$. d) Vrai : $\sqrt{16} = 4$.

**B5.** Le côté $c$ est positif et $c^2 = 50$, donc $c = \sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}\,\mathrm{cm}$. À la calculatrice, $5\sqrt{2} \approx 7{,}071$ : arrondi au millimètre, $c \approx 7{,}1\,\mathrm{cm}$.

**C1. (modèle)**

> a) On distribue : $\sqrt{2} \times \sqrt{2} + 3\sqrt{2} = 2 + 3\sqrt{2}$.  
> b) Identité $(a + b)^2 = a^2 + 2ab + b^2$ : $1 + 2\sqrt{5} + 5 = 6 + 2\sqrt{5}$.  
> c) Identité $(a - b)^2 = a^2 - 2ab + b^2$ : $9 - 6\sqrt{2} + 2 = 11 - 6\sqrt{2}$.  
> d) Identité $(a - b)(a + b) = a^2 - b^2$ : $\left(2\sqrt{3}\right)^2 - 1 = 4 \times 3 - 1 = 11$.

**C2.** a) $\dfrac{3\sqrt{3}}{3} = \sqrt{3}$ ; b) $\dfrac{5\sqrt{10}}{10} = \dfrac{\sqrt{10}}{2}$ ; c) $\sqrt{\dfrac{2}{6}} = \sqrt{\dfrac{1}{3}} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ ; d) $\dfrac{\sqrt{5}}{2 \times 5} = \dfrac{\sqrt{5}}{10}$.

**C3.** a) $\dfrac{\sqrt{2} - 1}{\left(\sqrt{2} + 1\right)\left(\sqrt{2} - 1\right)} = \dfrac{\sqrt{2} - 1}{2 - 1} = \sqrt{2} - 1$. b) $\dfrac{2\left(3 + \sqrt{7}\right)}{\left(3 - \sqrt{7}\right)\left(3 + \sqrt{7}\right)} = \dfrac{2\left(3 + \sqrt{7}\right)}{9 - 7} = 3 + \sqrt{7}$.

**C4.** Aire : $\left(\sqrt{3} + 1\right)^2 = 3 + 2\sqrt{3} + 1 = 4 + 2\sqrt{3}$ (unités d’aire). Périmètre : $4\left(\sqrt{3} + 1\right) = 4\sqrt{3} + 4$.

**C5.** Avec $(a - b)^2 = a^2 - 2ab + b^2$ : $\left(\sqrt{6} - \sqrt{2}\right)^2 = 6 - 2\sqrt{6}\sqrt{2} + 2 = 8 - 2\sqrt{12}$. Or $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, donc le carré vaut $8 - 4\sqrt{3}$.

**D1. (modèle)**

> a) Dénominateur commun $12$ : $\dfrac{9}{12} - \dfrac{10}{12} = -\dfrac{1}{12}$.  
> b) On simplifie avant de multiplier : $\dfrac{2 \times 15}{5 \times 8} = \dfrac{2 \times 3 \times 5}{5 \times 2 \times 4} = \dfrac{3}{4}$.  
> c) Diviser par $\dfrac{2}{3}$, c’est multiplier par $\dfrac{3}{2}$ : $\dfrac{4}{9} \times \dfrac{3}{2} = \dfrac{12}{18} = \dfrac{2}{3}$.  
> d) La multiplication est prioritaire : $\dfrac{2}{3} \times \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$, puis $1 - \dfrac{3}{2} = -\dfrac{1}{2}$.

**D2.** a) Numérateur $\dfrac{3}{2}$, dénominateur $\dfrac{3}{4}$ : $\dfrac{3}{2} \times \dfrac{4}{3} = 2$. b) $\dfrac{5}{6} \times \dfrac{9}{10} = \dfrac{45}{60} = \dfrac{3}{4}$. c) $\dfrac{4}{9} - \dfrac{3}{9} = \dfrac{1}{9}$.

**D3.** a) $8^2 = 2^6$ et $4 = 2^2$ : $\dfrac{2^6 \times 2^{-5}}{2^2} = 2^{6 - 5 - 2} = 2^{-1}$. b) $16^{-1} = 2^{-4}$ et $\left(2^{-1}\right)^3 = 2^{-3}$ : $\dfrac{2^{-4} \times 2^7}{2^{-3}} = 2^{3 - (-3)} = 2^6$.

**D4.** Numérateur : $\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$. Dénominateur : $\dfrac{3}{6} - \dfrac{2}{6} = \dfrac{1}{6}$. Donc $E = \dfrac{5}{6} \times \dfrac{6}{1} = 5$.

**E1. (modèle)**

> a) $72\,000 = 7{,}2 \times 10^4$ (virgule déplacée de $4$ rangs vers la gauche).  
> b) $0{,}004\,5 = 4{,}5 \times 10^{-3}$ (de $3$ rangs vers la droite : exposant négatif).  
> c) $-913{,}2 = -9{,}132 \times 10^2$.  
> d) $0{,}1 = 1 \times 10^{-1}$.  
> e) $54 \times 10^{-7} = 5{,}4 \times 10^1 \times 10^{-7} = 5{,}4 \times 10^{-6}$.  
> f) $0{,}03 \times 10^9 = 3 \times 10^{-2} \times 10^9 = 3 \times 10^7$.

**E2.** a) $12 \times 10^{3} = 1{,}2 \times 10^4$. b) $3 \times 10^{-3 - (-8)} = 3 \times 10^5$. c) $2^3 \times 10^{-9} = 8 \times 10^{-9}$.

**E3.** Ordre de grandeur : $\dfrac{5\,000 \times 0{,}002}{0{,}04} = \dfrac{10}{0{,}04} = 250$. Valeur exacte : $4\,950 \times 0{,}002\,1 = 10{,}395$ et $10{,}395 \div 0{,}035 = 297$. L’ordre de grandeur est cohérent.

**E4.** $\dfrac{1}{2 \times 10^{-5}} = 0{,}5 \times 10^5 = 5 \times 10^4$ : il faudrait environ $50\,000$ cellules.

**E5.** On compare d’abord les exposants (en notation scientifique : $0{,}001\,2 = 1{,}2 \times 10^{-3}$) : $10^{-5} < 10^{-4} < 10^{-3}$. Puis, à exposant égal, on compare les nombres devant : $1{,}2 < 2{,}9$. Ordre : $5 \times 10^{-5} < 3{,}2 \times 10^{-4} < 0{,}001\,2 < 2{,}9 \times 10^{-3}$.

**F1.** $2^9 = 512 \leqslant 1\,000$ et $2^{10} = 1\,024 > 1\,000$ : c’est $2^{10}$. $3^6 = 729 \leqslant 1\,000$ et $3^7 = 2\,187 > 1\,000$ : c’est $3^7$.

**F2. (modèle)**

> Au bout de $n$ heures, la population est multipliée par $1{,}1^n$. On cherche le plus petit entier $n$ tel que $1{,}1^n > 2$.  
> À la calculatrice : $1{,}1^7 \approx 1{,}95 \leqslant 2$ et $1{,}1^8 \approx 2{,}14 > 2$.  
> La population a doublé pour la première fois au bout de $8$ heures.

**F3.** On cherche le plus petit $n$ tel que $2 \times 0{,}8^n < 0{,}2$, c’est-à-dire $0{,}8^n < 0{,}1$. D’après l’exemple guidé 2, $0{,}8^{10} \approx 0{,}107$ et $0{,}8^{11} \approx 0{,}086$ : la balle remonte à moins de $20\,\mathrm{cm}$ à partir du $11^{\text{e}}$ rebond.

**F4.** Baisser de plus de moitié, c’est valoir moins de $50$ € : on cherche le plus petit $n$ tel que $100 \times 0{,}9^n < 50$, soit $0{,}9^n < 0{,}5$. À la calculatrice, $0{,}9^6 \approx 0{,}531 \geqslant 0{,}5$ et $0{,}9^7 \approx 0{,}478 < 0{,}5$ : au bout de $7$ mois.

### Exercices atypiques

**H1.** On ne peut pas regrouper des puissances de bases **et** d’exposants différents. On calcule : $2^3 \times 3^2 = 8 \times 9 = 72$ (alors que $6^5 = 7\,776$).

**H2.** Il n’y a pas de règle pour la racine d’une somme. On calcule d’abord la somme : $\sqrt{36 + 64} = \sqrt{100} = 10$.

**H3.** L’exposant négatif signifie « inverse » : $10^{-3} = \dfrac{1}{10^3} = 0{,}001$, qui est positif.

**H4.** Non : $8 = 4 \times 2$ contient encore le carré $4$. $3\sqrt{8} = 3 \times 2\sqrt{2} = 6\sqrt{2}$. Il fallait prendre directement le plus grand carré : $72 = 36 \times 2$.

**H5. (modèle)**

> La propriété du cours dit : pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$.  
> Ici $a = -4$, donc $\sqrt{(-4)^2} = \lvert -4 \rvert = 4$. On peut aussi calculer d’abord le carré : $(-4)^2 = 16$ et $\sqrt{16} = 4$.  
> Une racine carrée n’est jamais négative : $-4$ ne peut pas convenir.

**H6.** $0{,}000\,38$ est plus petit que $1$ : l’exposant est négatif. On déplace la virgule de $4$ rangs vers la droite : $0{,}000\,38 = 3{,}8 \times 10^{-4}$.

**I1.** $2^{-3} = 0{,}125$ ; $2^{-2} = 0{,}25$ ; $\left(\dfrac{1}{2}\right)^5 = \dfrac{1}{32} = 0{,}031\,25$. Ordre : $\left(\dfrac{1}{2}\right)^5 < 2^{-3} < 0{,}2 < 2^{-2}$.

**I2. (modèle)**

> Les deux nombres sont positifs : ils sont rangés dans le même ordre que leurs carrés.  
> $\left(3\sqrt{2}\right)^2 = 9 \times 2 = 18$ et $\left(2\sqrt{3}\right)^2 = 4 \times 3 = 12$.  
> Comme $18 > 12$, on conclut que $3\sqrt{2} > 2\sqrt{3}$.

**I3.** Le nombre $\dfrac{\sqrt{a}}{\sqrt{b}}$ est positif (quotient d’un nombre positif par un nombre strictement positif). Son carré vaut $\dfrac{\left(\sqrt{a}\right)^2}{\left(\sqrt{b}\right)^2} = \dfrac{a}{b}$. C’est donc le nombre positif dont le carré vaut $\dfrac{a}{b}$ : par définition, $\dfrac{\sqrt{a}}{\sqrt{b}} = \sqrt{\dfrac{a}{b}}$.

**I4.** Avec l’identité $(x + y)(x - y) = x^2 - y^2$ : $\left(\sqrt{3}\right)^2 - \left(\sqrt{2}\right)^2 = 3 - 2 = 1$. Le produit de $\sqrt{3} + \sqrt{2}$ par $\sqrt{3} - \sqrt{2}$ vaut $1$ : l’inverse de $\sqrt{3} + \sqrt{2}$ est $\sqrt{3} - \sqrt{2}$.

**I5.** Avec la règle : $9^{\frac{1}{2}} \times 9^{\frac{1}{2}} = 9^{\frac{1}{2} + \frac{1}{2}} = 9^1 = 9$. Le nombre $9^{\frac{1}{2}}$ (positif) a donc pour carré $9$ : c’est $\sqrt{9} = 3$.

**J1. (modèle)**

> a) La longueur vaut $2\ell$. Par le théorème de Pythagore dans un demi-écran (triangle rectangle de côtés $\ell$ et $2\ell$, d’hypoténuse la diagonale) : $\ell^2 + (2\ell)^2 = \left(\sqrt{8\,000}\right)^2$, soit $\ell^2 + 4\ell^2 = 8\,000$, donc $5\ell^2 = 8\,000$.  
> b) $\ell^2 = 1\,600$ et $\ell > 0$, donc $\ell = \sqrt{1\,600} = 40\,\mathrm{cm}$. La longueur vaut $80\,\mathrm{cm}$.  
> c) Aire : $40 \times 80 = 3\,200\,\mathrm{cm}^2$.

**J2.** a) $\dfrac{2 \times 10^{12}}{4 \times 10^6} = 0{,}5 \times 10^6 = 5 \times 10^5$ photos, soit $500\,000$ photos. b) $500\,000 \div 50 = 10\,000$ jours, et $10\,000 \div 365 \approx 27{,}4$ : il faut environ $27$ ans.

**J3.** a) La diagonale d’un carré de côté $c$ mesure $\sqrt{c^2 + c^2} = c\sqrt{2}$. Deuxième carré : côté $\sqrt{2}$ ; troisième : $\sqrt{2} \times \sqrt{2} = 2$. b) À chaque étape, le côté est multiplié par $\sqrt{2}$ : le $n$-ième carré a pour côté $\left(\sqrt{2}\right)^{n - 1}$ et pour aire $\left(\left(\sqrt{2}\right)^{n - 1}\right)^2 = 2^{n - 1}$. c) $2^9 = 512 \leqslant 1\,000$ et $2^{10} = 1\,024 > 1\,000$ : il faut $n - 1 = 10$, donc à partir du $11^{\text{e}}$ carré.

**K1. (modèle)**

> Au départ `n = 0` et `p = 1`. Premier tour : `1 <= 1000`, donc `n = 1`, `p = 2`. Deuxième tour : `n = 2`, `p = 4`. Troisième tour : `n = 3`, `p = 8`.  
> La boucle continue tant que `p <= 1000` ; elle s’arrête quand `p = 1024`, avec `n = 10`. La fonction renvoie `10` (comme F1).

**K2.** On garde la même structure, avec la condition contraire :

```python
def premiere_puissance_en_dessous(a, seuil):
    n = 0
    p = 1
    while p >= seuil:
        n = n + 1
        p = p * a
    return n
```

Pour $a = 0{,}5$ et $\text{seuil} = 0{,}01$ : $0{,}5^6 = 0{,}015\,625 \geqslant 0{,}01$ et $0{,}5^7 = 0{,}007\,812\,5 < 0{,}01$, la fonction renvoie `7`.

**K3.** a) $\sqrt{2} + \sqrt{8} = \sqrt{2} + 2\sqrt{2} = 3\sqrt{2}$, qui n’est pas un entier ($\sqrt{2}$ est irrationnel). b) $m$ est un entier strictement positif (somme de deux racines non nulles). En élevant au carré : $b = m^2 - 2m\sqrt{a} + a$, donc $2m\sqrt{a} = m^2 + a - b$ et $\sqrt{a} = \dfrac{m^2 + a - b}{2m}$. Ce quotient de deux entiers est rationnel. Or $a$ n’est pas un carré parfait, donc $\sqrt{a}$ est irrationnel (chapitre 1, § 3) : c’est une contradiction. Lina ne trouvera **jamais** de tels entiers.

---

## 10. Liens avec les autres chapitres

- **Chapitre 1** (nombres réels) : $\sqrt{2}$ irrationnel, valeur absolue dans $\sqrt{a^2} = \lvert a \rvert$, encadrements et arrondis.
- **Chapitre 2** (arithmétique) : décomposition en facteurs premiers pour simplifier $\sqrt{n}$ ou écrire $2^n \times 3^m$.
- **Chapitre 4** (calcul littéral) : identités remarquables avec des racines, expressions fractionnaires.
- **Chapitre 12** (fonctions de référence) : fonctions carré, inverse, racine carrée ; deux nombres positifs sont rangés comme leurs carrés.
- **Chapitre 13** (évolutions) : des hausses successives de $5\,\%$ multiplient par $1{,}05^n$.
- **Chapitre 18** (Python) : boucle `while` pour un seuil.
- **Chapitre 19** (automatismes) : puissances de $10$, notation scientifique, ordres de grandeur, calcul sans calculatrice.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Exposant négatif ou nul | $a^{-n} = \dfrac{1}{a^n}$, $a^0 = 1$ | $2^{-3} = \dfrac{1}{8}$ | A1, H3 |
| Règles des puissances | même base : on ajoute ou soustrait les exposants | $\dfrac{10^4}{10^{-2}} = 10^6$ | séries A et D3 |
| Racine d’un produit | $\sqrt{ab} = \sqrt{a}\sqrt{b}$ ($a, b \geqslant 0$) | $\sqrt{2}\sqrt{18} = 6$ | série B |
| Simplifier une racine | plus grand carré qui divise | $\sqrt{72} = 6\sqrt{2}$ | B2, B3 |
| Dénominateur rationnel | multiplier par $\sqrt{b}$ | $\dfrac{6}{\sqrt{3}} = 2\sqrt{3}$ | série C |
| Notation scientifique | $a \times 10^n$, $1 \leqslant \lvert a \rvert < 10$ | $0{,}000\,052 = 5{,}2 \times 10^{-5}$ | série E |
| Seuil d’une puissance | calculer de proche en proche (boucle `while`) | $1{,}05^{15} > 2$ | série F, K |

**Pièges à éviter :** $2^{-3} \neq -8$ ; $-3^2 = -9$ ; pas de règle pour $2^3 + 2^4$ ni pour $\sqrt{a + b}$ ; $\sqrt{(-5)^2} = 5$ ; $0{,}5 \times 10^3$ n’est pas une notation scientifique.

---

*Version v0.1 — chapitre 3 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 1 démonstration du programme ($\sqrt{ab}$), algorithme de seuil en Python, 2 passerelles vers la première, 6 figures SVG (générateur `outils/figures/gen-03-puissances-racines.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-03.py`.*
