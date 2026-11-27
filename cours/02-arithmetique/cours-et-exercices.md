# Arithmétique : multiples, diviseurs, parité

> Compendium seconde — chapitre 2, partie « Nombres et calculs, arithmétique » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** au collège, on a vérifié sur des exemples que « $12$ est un multiple de $3$ » ; en seconde, on **écrit** les multiples et les nombres pairs avec une lettre ($a = kb$, $n = 2k + 1$), ce qui permet de **démontrer** des propriétés valables pour tous les entiers.

À la fin de ce chapitre, je sais :

1. Utiliser la définition « $a$ est un multiple de $b$ s’il existe un entier $k$ tel que $a = kb$ » et lister les diviseurs d’un entier.
2. Démontrer que la somme de deux multiples de $a$ est un multiple de $a$.
3. Écrire un nombre pair $2k$ et un nombre impair $2k + 1$, et démontrer que le carré d’un nombre impair est impair.
4. Décomposer un entier en produit de facteurs premiers et rendre une fraction **irréductible**.
5. Modéliser et résoudre des problèmes de partage, d’engrenages ou de calendrier.

> **Prérequis.** Collège : tables de multiplication, critères de divisibilité par $2$, $3$, $5$, $9$ et $10$, nombres premiers, simplification de fractions, division euclidienne (quotient et reste). Chapitre 1 : les ensembles $\mathbb{N}$ et $\mathbb{Z}$.

---

## 1. Multiples et diviseurs

### 1.1 La définition

On rappelle (chapitre 1) que $\mathbb{N}$ est l’ensemble des entiers naturels $0, 1, 2, \ldots$ et $\mathbb{Z}$ celui des entiers relatifs $\ldots, -2, -1, 0, 1, 2, \ldots$ Dans tout ce chapitre, les lettres $a$, $b$, $k$, $n$ désignent des **entiers relatifs**.

> **Définition.** Soit $a$ et $b$ deux entiers. On dit que $a$ est un **multiple** de $b$ s’il existe un entier $k$ tel que
> $$a = k \times b.$$
> On dit aussi que $b$ est un **diviseur** de $a$, ou que $b$ **divise** $a$ (quand $b \neq 0$).

> $42 = 6 \times 7$, donc $42$ est un multiple de $7$ (avec $k = 6$) et $7$ est un diviseur de $42$.  
> $-35 = (-5) \times 7$, donc $-35$ est aussi un multiple de $7$ (avec $k = -5$).  
> $0 = 0 \times 7$ : $0$ est un multiple de tous les entiers.

Les multiples de $3$ sont donc $\ldots, -9, -6, -3, 0, 3, 6, 9, \ldots$ : on les obtient en avançant de $3$ en $3$, dans les deux sens, comme sur le schéma ci-dessous.

![Droite des entiers de −9 à 12 ; les multiples de 3 (−9, −6, −3, 0, 3, 6, 9, 12) sont marqués en rouge, régulièrement espacés de 3](figures/multiples-de-3.svg)

> **Méthode — Montrer que $a$ est (ou n’est pas) un multiple de $b$.**
> 1. Pour montrer que **oui** : trouver l’entier $k$ et écrire $a = k \times b$.
> 2. Pour montrer que **non** : encadrer $a$ entre deux multiples consécutifs de $b$, ou effectuer la division euclidienne et constater que le reste n’est pas nul.

**Exemple guidé 1.** a) $91$ est-il un multiple de $7$ ? b) $-48$ est-il un multiple de $6$ ? c) $100$ est-il un multiple de $8$ ?

**Réflexion.** Pour répondre « oui », il faut exhiber l’entier $k$. Pour répondre « non », il faut montrer qu’**aucun** entier ne convient.

> a) $91 = 13 \times 7$, et $13$ est un entier : $91$ est un multiple de $7$.  
> b) $-48 = (-8) \times 6$, et $-8$ est un entier : $-48$ est un multiple de $6$.  
> c) $8 \times 12 = 96$ et $8 \times 13 = 104$. Comme $96 < 100 < 104$, $100$ est strictement entre deux multiples consécutifs de $8$ : ce n’est pas un multiple de $8$. (Division euclidienne : $100 = 8 \times 12 + 4$, le reste vaut $4$.)

**Contrôle.** $100 \div 8 = 12{,}5$, qui n’est pas un entier : la conclusion c) est cohérente.

> **Erreur fréquente.** Confondre « multiple de » et « diviseur de ». « $7$ est un multiple de $42$ » est faux : c’est $42$ qui est un multiple de $7$. Le multiple est le « grand » nombre (en valeur absolue) : $42 = 6 \times 7$.

> **Erreur fréquente.** Oublier les entiers négatifs. Les diviseurs de $6$ dans $\mathbb{Z}$ sont $-6, -3, -2, -1, 1, 2, 3, 6$. Quand on demande les diviseurs **positifs**, on se limite à $1, 2, 3, 6$.

### 1.2 Lister les diviseurs d’un entier

> **Méthode — Lister les diviseurs positifs de $n$ par paires.** On teste $1, 2, 3, \ldots$ dans l’ordre. Chaque fois que $d$ divise $n$, on écrit la paire $n = d \times \dfrac{n}{d}$. On s’arrête dès que $d \times d$ dépasse $n$ : les paires suivantes ont déjà été trouvées.

**Exemple guidé 2.** Lister les diviseurs positifs de $36$, puis ceux de $45$.

> $36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$ ; $5$ ne divise pas $36$, et $7 \times 7 = 49 > 36$ : on s’arrête.  
> Diviseurs positifs de $36$ : $1, 2, 3, 4, 6, 9, 12, 18, 36$ (neuf diviseurs).  
> $45 = 1 \times 45 = 3 \times 15 = 5 \times 9$ ; $2$, $4$ et $6$ ne divisent pas $45$, et $7 \times 7 = 49 > 45$.  
> Diviseurs positifs de $45$ : $1, 3, 5, 9, 15, 45$ (six diviseurs).

**Contrôle.** $36$ est un carré ($6 \times 6$) : il a un nombre impair de diviseurs, car $6$ est « seul dans sa paire ». $45$ n’est pas un carré : ses diviseurs vont par deux.

Les **critères de divisibilité** du collège accélèrent les tests : un entier est divisible par $2$ si son chiffre des unités est pair ; par $5$ s’il se termine par $0$ ou $5$ ; par $10$ s’il se termine par $0$ ; par $3$ (respectivement par $9$) si la somme de ses chiffres est divisible par $3$ (respectivement par $9$).

> $1\,746$ : la somme des chiffres vaut $1 + 7 + 4 + 6 = 18$, divisible par $9$ : $1\,746 = 9 \times 194$.

### 1.3 La somme de deux multiples

Sur le schéma ci-dessous, $12$ carreaux sont rangés en $3$ lignes de $4$ et $15$ carreaux en $3$ lignes de $5$. Mis bout à bout, ils forment encore $3$ lignes complètes : $12 + 15 = 3 \times 9$.

![Douze carreaux rangés en 3 lignes de 4 et quinze carreaux en 3 lignes de 5 ; mis bout à bout, ils forment 3 lignes de 9 : la somme de deux multiples de 3 est un multiple de 3](figures/somme-multiples.svg)

> **Propriété.** Soit $a$ un entier. La somme de deux multiples de $a$ est un multiple de $a$.
>
> *Démonstration.* Soit $m$ et $n$ deux multiples de $a$. Par définition, il existe deux entiers $k$ et $k'$ tels que $m = k \times a$ et $n = k' \times a$.  
> Alors $m + n = k \times a + k' \times a = (k + k') \times a$ (on factorise par $a$).  
> Or $k + k'$ est un entier, comme somme de deux entiers. Donc $m + n$ s’écrit « un entier fois $a$ » : c’est un multiple de $a$.

On démontre de la même façon que la **différence** $m - n = (k - k') \times a$ de deux multiples de $a$ est un multiple de $a$, et que $p \times m = (p \times k) \times a$ l’est aussi pour tout entier $p$.

> **Erreur fréquente.** Utiliser la même lettre pour deux nombres différents : « $m = ka$ et $n = ka$ ». Cela voudrait dire que $m = n$ ! Deux multiples quelconques s’écrivent avec **deux lettres** différentes : $k$ et $k'$.

> **Erreur fréquente.** Croire la réciproque. « Si $m + n$ est un multiple de $3$, alors $m$ et $n$ sont des multiples de $3$ » est faux : $4 + 5 = 9$ est un multiple de $3$, mais ni $4$ ni $5$ n’en sont. Un seul **contre-exemple** suffit à montrer qu’une affirmation est fausse (chapitre 17, § 5).

**Exemple guidé 3.** Démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$.

**Réflexion.** « Toujours » : vérifier sur $4 + 5 + 6 = 15$ ne suffit pas, il faut une **lettre**. Trois entiers consécutifs s’écrivent $n$, $n + 1$, $n + 2$.

> Soit $n$ un entier. La somme de $n$, $n + 1$ et $n + 2$ vaut
> $$n + (n + 1) + (n + 2) = 3n + 3 = 3 \times (n + 1).$$
> Comme $n + 1$ est un entier, cette somme est un multiple de $3$, quel que soit l’entier $n$.

**Contrôle.** Pour $n = 4$ : $4 + 5 + 6 = 15 = 3 \times 5$, et on a bien $n + 1 = 5$ ✓. La formule dit même plus : la somme vaut **trois fois le nombre du milieu**.

### 1.4 Deux algorithmes

Pour savoir si un entier naturel $a$ est un multiple d’un entier naturel $b$ non nul, on regarde si le **reste** de la division euclidienne de $a$ par $b$ est nul. En Python, ce reste s’écrit `a % b` et le quotient entier `a // b` (chapitre 18).

```python
def est_multiple(a, b):
    return a % b == 0

print(est_multiple(91, 7))    # affiche True
print(est_multiple(100, 8))   # affiche False
```

Pour trouver le **plus grand multiple** de $a$ inférieur ou égal à $b$ (avec $a$ et $b$ entiers naturels, $a \neq 0$), on part de $0$ et on avance de $a$ en $a$ tant qu’on ne dépasse pas $b$, comme sur le schéma ci-dessous.

![Droite graduée de 0 à 56 avec les multiples de 7 ; le dernier multiple avant 52 est 49 = 7 × 7, le suivant 56 dépasse 52](figures/plus-grand-multiple.svg)

```python
def plus_grand_multiple(a, b):
    m = 0
    while m + a <= b:
        m = m + a
    return m

print(plus_grand_multiple(7, 52))   # affiche 49
```

**Exemple guidé 4.** Sans programme, trouver le plus grand multiple de $7$ inférieur ou égal à $52$, puis celui de $12$ inférieur ou égal à $100$.

> $7 \times 7 = 49 \leqslant 52$ et $7 \times 8 = 56 > 52$ : le plus grand multiple de $7$ inférieur ou égal à $52$ est $49$.  
> $12 \times 8 = 96 \leqslant 100$ et $12 \times 9 = 108 > 100$ : c’est $96$.

**Contrôle.** $52 - 49 = 3$ et $100 - 96 = 4$ sont les **restes** des divisions euclidiennes ; ils sont bien plus petits que $7$ et que $12$. Le programme donne la même chose : $m$ prend les valeurs $0, 7, 14, \ldots, 49$, puis la boucle s’arrête car $49 + 7 = 56 > 52$.

---

## 2. Nombres pairs et impairs

### 2.1 Écrire un nombre pair, un nombre impair

> **Définitions.**
> - Un entier $n$ est **pair** s’il est un multiple de $2$ : il existe un entier $k$ tel que $n = 2k$.
> - Un entier $n$ est **impair** s’il n’est pas pair. Il s’écrit alors $n = 2k + 1$ avec $k$ entier.

Le schéma ci-dessous range des jetons par deux : un nombre pair de jetons tombe juste, un nombre impair laisse **un** jeton seul.

![Huit jetons rangés en 4 colonnes de 2, rien ne reste : 8 = 2 × 4 est pair. Neuf jetons : 4 colonnes de 2 et un jeton seul : 9 = 2 × 4 + 1 est impair](figures/pair-impair-jetons.svg)

> $14 = 2 \times 7$ est pair ($k = 7$) ; $15 = 2 \times 7 + 1$ est impair ($k = 7$) ; $-3 = 2 \times (-2) + 1$ est impair ($k = -2$) ; $0 = 2 \times 0$ est pair.

> **Erreur fréquente.** Écrire « un nombre impair s’écrit $2k + 1$ » puis prendre $k = 3{,}5$ pour obtenir $8$. La lettre $k$ doit être un **entier** : c’est toute la force de l’écriture.

### 2.2 Parité d’une somme, d’un produit

On démontre les règles en écrivant les deux nombres avec **deux lettres** $k$ et $k'$.

> **Propriété.** Pour deux entiers :
> - pair $+$ pair $=$ pair ; impair $+$ impair $=$ pair ; pair $+$ impair $=$ impair ;
> - pair $\times$ n’importe quel entier $=$ pair ; impair $\times$ impair $=$ impair.
>
> *Démonstration (deux cas).* Si $m = 2k + 1$ et $n = 2k' + 1$ sont impairs : $m + n = 2k + 2k' + 2 = 2(k + k' + 1)$, et $k + k' + 1$ est un entier, donc $m + n$ est pair.  
> Pour le produit : $m \times n = (2k + 1)(2k' + 1) = 4kk' + 2k + 2k' + 1 = 2(2kk' + k + k') + 1$, et $2kk' + k + k'$ est un entier, donc $m \times n$ est impair.  
> Les autres cas se traitent de la même façon (exercice C3).

**Exemple guidé 5.** Démontrer que, pour tout entier $n$, le produit $n(n + 1)$ est pair.

**Réflexion.** On ne sait pas si $n$ est pair ou impair : on étudie **les deux cas** (raisonnement par disjonction des cas, chapitre 17, § 5).

> *Cas 1 : $n$ est pair.* Alors $n = 2k$ et $n(n + 1) = 2 \times k(n + 1)$, qui est pair.  
> *Cas 2 : $n$ est impair.* Alors $n + 1$ est pair : $n + 1 = 2k$, et $n(n + 1) = 2 \times nk$, qui est pair.  
> Dans tous les cas, $n(n + 1)$ est pair.

**Contrôle.** $n(n + 1)$ est le produit de deux entiers **consécutifs** : l’un des deux est forcément pair. Par exemple $7 \times 8 = 56$ et $-4 \times (-3) = 12$ sont pairs ✓.

### 2.3 Le carré d’un nombre impair

Le schéma ci-dessous découpe un carré de côté $2k + 1$ (ici $k = 3$, côté $7$) : un grand carré de côté $2k$, deux bandes de $2k$ carreaux et un carreau de coin.

![Carré de 7 sur 7 carreaux découpé en un carré de 6 sur 6 (4k² = 36), deux bandes de 6 (4k = 12) et un carreau de coin : 49 = 2 × 24 + 1 est impair](figures/carre-impair.svg)

> **Propriété.** Le carré d’un nombre impair est impair.
>
> *Démonstration.* Soit $n$ un nombre impair : il existe un entier $k$ tel que $n = 2k + 1$.  
> Avec l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$ (chapitre 4) :
> $$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$
> Or $2k^2 + 2k$ est un entier. Donc $n^2$ s’écrit $2K + 1$ avec $K = 2k^2 + 2k$ entier : $n^2$ est impair.

> **Conséquence.** Si $n^2$ est pair, alors $n$ est pair. En effet, si $n$ était impair, $n^2$ serait impair d’après la propriété. C’est ce résultat qu’on utilise pour démontrer que $\sqrt{2}$ est irrationnel (chapitre 1, § 3.2).

On montre de même que le carré d’un nombre pair est pair : $(2k)^2 = 4k^2 = 2 \times 2k^2$.

> **Erreur fréquente.** « J’ai vérifié que $1^2$, $3^2$, $5^2$ et $7^2$ sont impairs, donc c’est démontré. » Non : quatre exemples, ou même mille, ne prouvent pas une propriété valable pour **tous** les impairs. Seul le calcul avec $2k + 1$ la démontre.

*Pour aller plus loin (★★★).* Le calcul donne plus : $n^2 = 4k(k + 1) + 1$. Comme $k(k + 1)$ est pair (exemple guidé 5), $4k(k + 1)$ est un multiple de $8$. Le carré d’un impair s’écrit donc $8K + 1$ : $9 = 8 + 1$, $25 = 24 + 1$, $49 = 48 + 1$.

---

## 3. Nombres premiers et décomposition

### 3.1 Les nombres premiers

> **Définition.** Un entier naturel est **premier** s’il a **exactement deux** diviseurs positifs : $1$ et lui-même.

> Les nombres premiers inférieurs à $50$ : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$.  
> $1$ n’est pas premier (il n’a qu’un diviseur) ; $2$ est le seul nombre premier pair.

> **Méthode — Tester si $n$ est premier.** On cherche un diviseur parmi les nombres premiers $2, 3, 5, 7, 11, \ldots$ dans l’ordre. On peut s’arrêter dès que $p \times p > n$ : si $n$ avait un diviseur plus grand, il aurait aussi un diviseur plus petit, déjà testé.

**Exemple guidé 6.** $97$ et $221$ sont-ils premiers ?

> $97$ : il n’est divisible ni par $2$ (impair), ni par $3$ (somme des chiffres $16$), ni par $5$, ni par $7$ ($7 \times 13 = 91$, $7 \times 14 = 98$). Le premier suivant est $11$ et $11 \times 11 = 121 > 97$ : on s’arrête. $97$ est premier.  
> $221$ : pas divisible par $2$, $3$ (somme $5$), $5$, $7$ ($7 \times 31 = 217$, reste $4$), $11$ ($11 \times 20 = 220$, reste $1$). Avec $13$ : $13 \times 17 = 221$. Donc $221$ n’est pas premier.

**Contrôle.** Pour $221$, on aurait pu s’arrêter à $13$ au plus tard, car $17 \times 17 = 289 > 221$ ; on a trouvé le diviseur $13$ juste avant.

### 3.2 Décomposer en facteurs premiers

> **Propriété (admise).** Tout entier naturel supérieur ou égal à $2$ s’écrit comme un **produit de nombres premiers**, et cette écriture est **unique** à l’ordre des facteurs près.

> **Méthode — Décomposer un entier.** On divise par le plus petit nombre premier possible, tant qu’on peut ($2$, puis $3$, puis $5$…), et on recommence avec le quotient jusqu’à obtenir $1$ ou un nombre premier. On regroupe ensuite les facteurs égaux avec des puissances.

![Arbre de décomposition : 360 = 2 × 180, 180 = 2 × 90, 90 = 2 × 45, 45 = 3 × 15, 15 = 3 × 5 ; donc 360 = 2³ × 3² × 5](figures/arbre-360.svg)

**Exemple guidé 7.** Décomposer $540$ et $324$ en produit de facteurs premiers. L’un de ces nombres est-il un carré parfait ?

> $540 = 2 \times 270 = 2 \times 2 \times 135 = 2^2 \times 3 \times 45 = 2^2 \times 3 \times 3 \times 15 = 2^2 \times 3^3 \times 5$.  
> $324 = 2 \times 162 = 2^2 \times 81 = 2^2 \times 3^4$.  
> Un carré parfait a tous ses exposants **pairs** : $324 = 2^2 \times 3^4 = \left(2 \times 3^2\right)^2 = 18^2$ est un carré ; $540$ n’en est pas un (exposants $3$ et $1$ impairs).

**Contrôle.** $2^2 \times 3^3 \times 5 = 4 \times 27 \times 5 = 540$ ✓ ; $18^2 = 324$ ✓.

> **Erreur fréquente.** S’arrêter trop tôt : « $540 = 4 \times 135$ ». Ce n’est pas une décomposition en facteurs **premiers** : $4$ et $135$ ne sont pas premiers. On continue jusqu’à n’avoir que des nombres premiers.

---

## 4. Fractions irréductibles

> **Définition.** Une fraction $\dfrac{a}{b}$ (avec $b \neq 0$) est **irréductible** si $a$ et $b$ n’ont pas d’autre diviseur positif commun que $1$.

> **Méthode — Rendre une fraction irréductible.**
> 1. Décomposer le numérateur et le dénominateur en facteurs premiers (ou repérer un grand diviseur commun).
> 2. Simplifier par **tous** les facteurs communs.
> 3. Vérifier qu’il ne reste aucun facteur premier commun.

**Exemple guidé 8.** Rendre irréductibles $\dfrac{360}{840}$ et $\dfrac{126}{210}$.

**Réflexion.** Simplifier petit à petit (par $2$, puis encore par $2$…) marche, mais on risque d’oublier un facteur. Avec les décompositions, on voit **tous** les facteurs communs d’un coup.

> $360 = 2^3 \times 3^2 \times 5$ et $840 = 2^3 \times 3 \times 5 \times 7$. Les facteurs communs sont $2^3 \times 3 \times 5 = 120$ :
> $$\dfrac{360}{840} = \dfrac{2^3 \times 3 \times 5 \times 3}{2^3 \times 3 \times 5 \times 7} = \dfrac{3}{7}.$$
> $126 = 2 \times 3^2 \times 7$ et $210 = 2 \times 3 \times 5 \times 7$. Facteurs communs : $2 \times 3 \times 7 = 42$. Donc $\dfrac{126}{210} = \dfrac{3}{5}$.

**Contrôle.** $3$ et $7$ sont premiers et différents, de même que $3$ et $5$ : il ne reste aucun facteur commun, les fractions sont bien irréductibles.

Le résultat d’un calcul de fractions se donne **toujours** sous forme irréductible.

> $\dfrac{5}{12} + \dfrac{7}{18}$ : $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, le plus petit dénominateur commun est $2^2 \times 3^2 = 36$. $\dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}$, irréductible car $29$ est premier et ne divise pas $36$.

> **Erreur fréquente.** Simplifier dans une **somme** : $\dfrac{2 + 3}{2 + 5} = \dfrac{3}{5}$ est faux (en réalité $\dfrac{5}{7}$). On ne simplifie que par un facteur commun d’un **produit** : $\dfrac{2 \times 3}{2 \times 5} = \dfrac{3}{5}$.

> **Erreur fréquente.** S’arrêter à mi-chemin : $\dfrac{24}{36} = \dfrac{12}{18}$ n’est pas irréductible ($12$ et $18$ sont pairs). Le bon résultat est $\dfrac{2}{3}$.

*Pour aller plus loin (★★★, hors programme).* Le plus grand diviseur commun de $a$ et $b$, appelé **PGCD**, se calcule sans décomposition par l’**algorithme d’Euclide** : on remplace $(a\,;b)$ par $(b\,;r)$, où $r$ est le reste de la division de $a$ par $b$, jusqu’à obtenir un reste nul. Pour $(840\,;360)$ : $840 = 2 \times 360 + 120$, puis $360 = 3 \times 120 + 0$. Le dernier reste non nul, $120$, est le PGCD.

---

## 5. Problèmes

Beaucoup de situations de la vie courante se ramènent à des multiples et des diviseurs : partager en parts égales (diviseurs **communs**), attendre que deux cycles se retrouvent (multiples **communs**).

**Exemple guidé 9 (partage).** Un fleuriste a $84$ roses et $126$ tulipes. Il veut composer le plus grand nombre possible de bouquets **identiques**, en utilisant toutes les fleurs. Combien de bouquets, et que contient chacun ?

**Réflexion.** Le nombre de bouquets doit diviser $84$ (les roses se partagent exactement) **et** $126$. On cherche donc le plus grand diviseur commun.

> $84 = 2^2 \times 3 \times 7$ et $126 = 2 \times 3^2 \times 7$. Le plus grand diviseur commun est $2 \times 3 \times 7 = 42$.  
> Le fleuriste compose $42$ bouquets, chacun de $84 \div 42 = 2$ roses et $126 \div 42 = 3$ tulipes.

**Contrôle.** $42 \times 2 = 84$ roses et $42 \times 3 = 126$ tulipes : toutes les fleurs sont utilisées. Avec plus de $42$ bouquets, il faudrait un diviseur commun plus grand ; or $2$ et $3$ n’ont plus de facteur commun.

**Exemple guidé 10 (engrenages).** Deux roues dentées s’engrènent : la roue $A$ a $12$ dents, la roue $B$ en a $18$. On marque une dent de chaque roue au point de contact. Au bout de combien de dents passées les deux marques se retrouvent-elles en contact pour la première fois ? Combien de tours chaque roue a-t-elle faits ?

![Deux roues dentées qui s’engrènent : A a 12 dents, B en a 18 ; elles retrouvent leur position de départ quand 36 dents sont passées, après 3 tours de A et 2 tours de B](figures/engrenages.svg)

**Réflexion.** La marque de $A$ revient au contact toutes les $12$ dents, celle de $B$ toutes les $18$ dents. On cherche le plus petit nombre non nul qui est **à la fois** multiple de $12$ et de $18$.

> Multiples de $18$ : $18$, $36$, $54$… $18$ n’est pas un multiple de $12$ ; $36 = 12 \times 3$ en est un.  
> Les marques se retrouvent après $36$ dents : la roue $A$ a fait $36 \div 12 = 3$ tours et la roue $B$, $36 \div 18 = 2$ tours.

**Contrôle.** Avec les décompositions : $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$ ; le plus petit multiple commun prend chaque facteur avec son plus grand exposant : $2^2 \times 3^2 = 36$ ✓.

> **Erreur fréquente.** Multiplier directement : « $12 \times 18 = 216$ dents ». C’est bien un multiple commun, mais pas le **plus petit** : les marques se sont déjà retrouvées à $36$, $72$, $108$…

> **Méthode — Problèmes de calendrier.** Les jours de la semaine reviennent tous les $7$ jours. Pour savoir quel jour on sera dans $n$ jours, on effectue la division euclidienne de $n$ par $7$ : seul le **reste** compte. Exemple : un vendredi, dans $100$ jours, on sera un dimanche, car $100 = 7 \times 14 + 2$ et deux jours après un vendredi vient le dimanche.

---

## 6. Mini-synthèse

> **À retenir.**
> - $a$ est un multiple de $b$ s’il existe un **entier** $k$ tel que $a = kb$ ; on dit aussi que $b$ divise $a$.
> - La somme (et la différence) de deux multiples de $a$ est un multiple de $a$ : $ka + k'a = (k + k')a$.
> - Pair : $n = 2k$ ; impair : $n = 2k + 1$, avec $k$ entier. Deux nombres différents s’écrivent avec deux lettres.
> - Le carré d’un impair est impair : $(2k + 1)^2 = 2(2k^2 + 2k) + 1$. Donc si $n^2$ est pair, $n$ est pair.
> - Tout entier $\geqslant 2$ se décompose de façon unique en produit de nombres premiers.
> - Une fraction est irréductible quand numérateur et dénominateur n’ont plus de facteur commun ; on simplifie des produits, jamais des sommes.
> - Partage en parts égales : diviseur commun ; cycles qui se retrouvent : multiple commun.

---

## 7. Exercices types

### A. Multiples et diviseurs (★)

**A1.** Justifier par une égalité $a = k \times b$ : a) $63$ est un multiple de $9$ ; b) $-56$ est un multiple de $8$ ; c) $0$ est un multiple de $13$ ; d) $17$ est un diviseur de $85$.

**A2.** Vrai ou faux ? Justifier. a) $114$ est un multiple de $6$. b) $7$ est un multiple de $21$. c) $75$ est un multiple de $4$. d) $-1$ est un diviseur de tout entier.

**A3.** Lister les diviseurs positifs de : a) $28$ ; b) $50$ ; c) $64$ ; d) $31$.

**A4.** Sans poser de division, dire si $2\,025$ est divisible par $2$, $3$, $5$, $9$ et $10$.

**A5.** Trouver le plus grand multiple de $9$ inférieur ou égal à $100$, et le plus petit multiple de $9$ supérieur ou égal à $100$.

### B. Démontrer avec des multiples (★ → ★★)

**B1.** $m = 5k$ et $n = 5k'$, avec $k$ et $k'$ entiers. Montrer que $m - n$ et $3m + 2n$ sont des multiples de $5$.

**B2.** Démontrer que la somme de cinq entiers consécutifs est un multiple de $5$.

**B3.** (★★) Démontrer que la somme de deux multiples de $6$ est un multiple de $3$.

**B4.** (★★) Démontrer que, si $a$ est un multiple de $4$ et $b$ un multiple de $6$, alors $3a + 2b$ est un multiple de $12$.

### C. Parité (★ → ★★)

**C1.** Écrire chaque nombre sous la forme $2k$ ou $2k + 1$ (préciser $k$) : a) $38$ ; b) $47$ ; c) $-12$ ; d) $-9$ ; e) $1$.

**C2.** Sans calculer, donner la parité de : a) $1\,357 + 2\,469$ ; b) $1\,357 \times 2\,469$ ; c) $248 \times 135$ ; d) $135^2$ ; e) $1\,357 - 2\,469$.

**C3.** Démontrer que la somme d’un nombre pair et d’un nombre impair est impaire, puis que le produit d’un nombre pair par un entier quelconque est pair.

**C4.** (★★) $n$ désigne un entier. Démontrer que $(n + 1)^2 - n^2$ est impair.

**C5.** (★★) Démontrer que la somme de deux nombres impairs consécutifs est un multiple de $4$.

### D. Nombres premiers, décomposition (★ → ★★)

**D1.** Parmi $51$, $53$, $57$, $59$, $87$, $91$, lesquels sont premiers ? Justifier.

**D2.** Décomposer en produit de facteurs premiers : a) $84$ ; b) $150$ ; c) $252$ ; d) $1\,000$.

**D3.** (★★) $2\,310 = 2 \times 3 \times 5 \times 7 \times 11$. Sans calcul supplémentaire, dire si $2\,310$ est divisible par $6$, par $14$, par $13$, par $35$.

**D4.** (★★) Décomposer $784$ et $1\,176$, puis dire lequel est un carré parfait et donner sa racine carrée.

**D5.** (★★) Par quel plus petit entier naturel non nul faut-il multiplier $90$ pour obtenir un carré parfait ? Quel est ce carré ?

### E. Fractions irréductibles (★ → ★★)

**E1.** Rendre irréductible : a) $\dfrac{18}{24}$ ; b) $\dfrac{45}{75}$ ; c) $\dfrac{84}{126}$ ; d) $\dfrac{150}{252}$.

**E2.** Les fractions suivantes sont-elles irréductibles ? a) $\dfrac{17}{51}$ ; b) $\dfrac{35}{48}$ ; c) $\dfrac{91}{143}$.

**E3.** Calculer et donner le résultat sous forme irréductible : a) $\dfrac{5}{6} + \dfrac{3}{10}$ ; b) $\dfrac{7}{12} - \dfrac{5}{18}$ ; c) $\dfrac{14}{15} \times \dfrac{25}{21}$ ; d) $\dfrac{9}{16} \div \dfrac{15}{8}$.

**E4.** (★★) Sans calculatrice, simplifier $\dfrac{2^5 \times 3^2 \times 7}{2^3 \times 3^3 \times 5}$.

**E5.** (★★) Sachant que $1\,001 = 7 \times 11 \times 13$, rendre irréductible $\dfrac{1\,001}{1\,573}$.

### F. Problèmes (★★)

**F1.** Une classe de $35$ élèves doit être répartie en groupes de même effectif, d’au moins $2$ élèves et de moins de $35$ élèves. Quelles sont les possibilités ?

**F2.** Une salle rectangulaire de $4{,}20\,\mathrm{m}$ sur $3{,}30\,\mathrm{m}$ doit être pavée avec des dalles carrées identiques, sans découpe. Quelle est la plus grande taille de dalle possible (en cm, nombre entier) ? Combien faut-il alors de dalles ?

**F3.** Deux phares s’allument ensemble à minuit. L’un s’allume toutes les $15$ secondes, l’autre toutes les $25$ secondes. Au bout de combien de temps s’allument-ils de nouveau ensemble ?

**F4.** Le 1er septembre 2026 était un mardi. Quel jour de la semaine était le 1er janvier 2027 ? (Septembre compte $30$ jours, octobre $31$, novembre $30$, décembre $31$.)

**F5.** (★★) Un collectionneur a entre $100$ et $150$ billes. S’il les range par $6$ ou par $8$, il en reste toujours $1$ ; s’il les range par $5$, il n’en reste aucune. Combien a-t-il de billes ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Léo écrit : « $6$ est un multiple de $18$, car $18 = 3 \times 6$. » Corriger.

**H2.** Inès veut montrer que la somme de deux impairs est paire : « Soit $2k + 1$ et $2k + 1$ deux impairs ; leur somme vaut $4k + 2 = 2(2k + 1)$. » Quelle est l’erreur ? Rédiger une démonstration correcte.

**H3.** Malo affirme : « $1$ est premier, car il n’est divisible que par $1$ et par lui-même. » Corriger.

**H4.** Chloé simplifie : $\dfrac{12 + 5}{12 + 9} = \dfrac{5}{9}$. Corriger.

**H5.** Nathan écrit : « $n = 2k + 1$ avec $k = 2{,}5$, donc $6$ est impair. » Où est l’erreur ?

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier par une démonstration ou un contre-exemple. a) Le produit de deux multiples de $3$ est un multiple de $9$. b) La somme de deux nombres premiers est toujours paire. c) Si $a$ divise $b$ et $b$ divise $c$, alors $a$ divise $c$.

**I2.** (★★) Démontrer que le carré d’un nombre pair est un multiple de $4$.

**I3.** (★★★) Démontrer que, pour tout entier $n$, le nombre $n^2 + n + 1$ est impair.

**I4.** (★★★) $n$ est un entier impair. Démontrer que $n^2 - 1$ est un multiple de $8$. (On pourra écrire $n = 2k + 1$ et utiliser l’exemple guidé 5.)

**I5.** (★★★) Démontrer par l’absurde que, si $n^2$ est un multiple de $3$, alors $n$ est un multiple de $3$. (Un entier qui n’est pas multiple de $3$ s’écrit $3k + 1$ ou $3k + 2$.)

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** Un chocolatier a $240$ chocolats noirs et $180$ chocolats au lait. Il veut faire des boîtes identiques, avec le moins de chocolats possible par boîte… mais au plus $12$ boîtes, et en utilisant tous les chocolats. a) Le nombre de boîtes doit diviser $240$ et $180$ : lister les diviseurs communs. b) Combien de boîtes fait-il et que contient chaque boîte ?

**J2.** Deux bus partent ensemble d’un terminus à $7\,\mathrm{h}$. Le bus $1$ revient au terminus toutes les $40$ minutes, le bus $2$ toutes les $1\,\mathrm{h}\;10$. a) À quelle heure se retrouvent-ils pour la première fois au terminus ? b) Combien de tours chaque bus a-t-il faits ?

**J3.** (★★★) On cherche les entiers naturels $n$ tels que la fraction $\dfrac{n + 7}{n}$ soit un entier. a) Montrer que $\dfrac{n + 7}{n} = 1 + \dfrac{7}{n}$. b) En déduire toutes les valeurs de $n$.

### K. Situations ouvertes et programmation (★★)

**K1.** On considère la fonction Python ci-dessous. a) Que renvoie `mystere(30)` ? b) Que fait cette fonction ?

```python
def mystere(n):
    compteur = 0
    for d in range(1, n + 1):
        if n % d == 0:
            compteur = compteur + 1
    return compteur
```

**K2.** Compléter la fonction `est_premier(n)` pour qu’elle renvoie `True` si l’entier $n \geqslant 2$ est premier et `False` sinon, en utilisant la fonction `mystere` de K1.

```python
def est_premier(n):
    return ...
```

**K3.** Trouver tous les entiers naturels à deux chiffres qui ont exactement trois diviseurs positifs. Que remarque-t-on ?

---

## 9. Corrigés

### Exercices types

**A1. (modèle)**

> a) $63 = 7 \times 9$ et $7$ est un entier : $63$ est un multiple de $9$.  
> b) $-56 = (-7) \times 8$ et $-7$ est un entier : $-56$ est un multiple de $8$.  
> c) $0 = 0 \times 13$ et $0$ est un entier : $0$ est un multiple de $13$.  
> d) $85 = 5 \times 17$ : $85$ est un multiple de $17$, donc $17$ est un diviseur de $85$.

**A2.** a) Vrai : $114 = 19 \times 6$. b) Faux : $7 < 21$ et $7 \neq 0$ ; c’est $21 = 3 \times 7$ qui est un multiple de $7$. c) Faux : $4 \times 18 = 72$ et $4 \times 19 = 76$, donc $75$ est strictement entre deux multiples consécutifs de $4$. d) Vrai : tout entier $n$ s’écrit $n = (-n) \times (-1)$.

**A3.** a) $28 = 1 \times 28 = 2 \times 14 = 4 \times 7$ : $1, 2, 4, 7, 14, 28$. b) $50 = 1 \times 50 = 2 \times 25 = 5 \times 10$ : $1, 2, 5, 10, 25, 50$. c) $64 = 1 \times 64 = 2 \times 32 = 4 \times 16 = 8 \times 8$ : $1, 2, 4, 8, 16, 32, 64$. d) $31$ n’est divisible par aucun des nombres de $2$ à $5$, et $6 \times 6 = 36 > 31$ : ses seuls diviseurs positifs sont $1$ et $31$ ($31$ est premier).

**A4.** Le chiffre des unités est $5$ : $2\,025$ est divisible par $5$, mais ni par $2$ ni par $10$. La somme des chiffres vaut $2 + 0 + 2 + 5 = 9$ : il est divisible par $3$ et par $9$ ($2\,025 = 9 \times 225$).

**A5.** $9 \times 11 = 99 \leqslant 100$ et $9 \times 12 = 108 > 100$. Le plus grand multiple de $9$ inférieur ou égal à $100$ est $99$ ; le plus petit supérieur ou égal à $100$ est $108$.

**B1. (modèle)**

> $m - n = 5k - 5k' = 5(k - k')$, et $k - k'$ est un entier : $m - n$ est un multiple de $5$.  
> $3m + 2n = 15k + 10k' = 5(3k + 2k')$, et $3k + 2k'$ est un entier : $3m + 2n$ est un multiple de $5$.

**B2.** Cinq entiers consécutifs s’écrivent $n$, $n + 1$, $n + 2$, $n + 3$, $n + 4$ avec $n$ entier. Leur somme vaut $5n + 10 = 5(n + 2)$, et $n + 2$ est un entier : c’est un multiple de $5$ (cinq fois le nombre du milieu).

**B3.** Soit $m = 6k$ et $n = 6k'$ avec $k$, $k'$ entiers. Alors $m + n = 6(k + k') = 3 \times 2(k + k')$, et $2(k + k')$ est un entier : $m + n$ est un multiple de $3$.

**B4.** $a = 4k$ et $b = 6k'$ avec $k$, $k'$ entiers. Donc $3a + 2b = 12k + 12k' = 12(k + k')$, et $k + k'$ est un entier : $3a + 2b$ est un multiple de $12$.

**C1.** a) $38 = 2 \times 19$ ($k = 19$) ; b) $47 = 2 \times 23 + 1$ ($k = 23$) ; c) $-12 = 2 \times (-6)$ ($k = -6$) ; d) $-9 = 2 \times (-5) + 1$ ($k = -5$) ; e) $1 = 2 \times 0 + 1$ ($k = 0$).

**C2. (modèle)**

> On regarde la parité de chaque terme ou facteur : $1\,357$ et $135$ sont impairs, $2\,469$ est impair, $248$ est pair.  
> a) impair $+$ impair : la somme est **paire**. b) impair $\times$ impair : le produit est **impair**. c) pair $\times$ entier : le produit est **pair**. d) carré d’un impair : **impair**. e) La différence de deux impairs $(2k + 1) - (2k' + 1) = 2(k - k')$ est **paire**.

**C3.** Soit $m = 2k$ pair et $n = 2k' + 1$ impair. Alors $m + n = 2(k + k') + 1$, avec $k + k'$ entier : la somme est impaire. Soit $p$ un entier quelconque : $m \times p = 2 \times (kp)$, avec $kp$ entier : le produit est pair.

**C4.** On développe : $(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1$. Comme $n$ est un entier, $2n + 1$ est impair.

**C5.** Deux impairs consécutifs s’écrivent $2k + 1$ et $2k + 3$ avec $k$ entier. Leur somme vaut $4k + 4 = 4(k + 1)$, avec $k + 1$ entier : c’est un multiple de $4$.

**D1. (modèle)**

> $51 = 3 \times 17$ (somme des chiffres $6$) : pas premier.  
> $53$ : pas divisible par $2$, $3$ (somme $8$), $5$, $7$ ($7 \times 7 = 49$, $7 \times 8 = 56$), et $11 \times 11 = 121 > 53$ : $53$ est premier.  
> $57 = 3 \times 19$ (somme $12$) : pas premier.  
> $59$ : pas divisible par $2$, $3$ (somme $14$), $5$, $7$ ($7 \times 8 = 56$, reste $3$), et $11 \times 11 > 59$ : $59$ est premier.  
> $87 = 3 \times 29$ (somme $15$) : pas premier. $91 = 7 \times 13$ : pas premier.

**D2.** a) $84 = 2^2 \times 3 \times 7$ ; b) $150 = 2 \times 3 \times 5^2$ ; c) $252 = 2^2 \times 3^2 \times 7$ ; d) $1\,000 = 2^3 \times 5^3$.

**D3.** Par l’unicité de la décomposition : $6 = 2 \times 3$, $14 = 2 \times 7$ et $35 = 5 \times 7$ apparaissent dans le produit, donc $2\,310$ est divisible par $6$, $14$ et $35$. Le nombre premier $13$ n’apparaît pas dans la décomposition : $2\,310$ n’est pas divisible par $13$.

**D4.** $784 = 2^4 \times 7^2$ : tous les exposants sont pairs, $784 = \left(2^2 \times 7\right)^2 = 28^2$. $1\,176 = 2^3 \times 3 \times 7^2$ : les exposants de $2$ et de $3$ sont impairs, ce n’est pas un carré parfait.

**D5.** $90 = 2 \times 3^2 \times 5$. Pour un carré, tous les exposants doivent être pairs : il manque un facteur $2$ et un facteur $5$. Le plus petit multiplicateur est $2 \times 5 = 10$, et $90 \times 10 = 900 = 2^2 \times 3^2 \times 5^2 = 30^2$.

**E1. (modèle)**

> a) $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$ ; facteurs communs $2 \times 3 = 6$ : $\dfrac{18}{24} = \dfrac{3}{4}$.  
> b) $45 = 3^2 \times 5$ et $75 = 3 \times 5^2$ ; facteurs communs $3 \times 5 = 15$ : $\dfrac{45}{75} = \dfrac{3}{5}$.  
> c) $84 = 2^2 \times 3 \times 7$ et $126 = 2 \times 3^2 \times 7$ ; facteurs communs $2 \times 3 \times 7 = 42$ : $\dfrac{84}{126} = \dfrac{2}{3}$.  
> d) $150 = 2 \times 3 \times 5^2$ et $252 = 2^2 \times 3^2 \times 7$ ; facteurs communs $2 \times 3 = 6$ : $\dfrac{150}{252} = \dfrac{25}{42}$.  
> Dans chaque résultat, numérateur et dénominateur n’ont plus de facteur premier commun.

**E2.** a) Non : $51 = 3 \times 17$, donc $\dfrac{17}{51} = \dfrac{1}{3}$. b) Oui : $35 = 5 \times 7$ et $48 = 2^4 \times 3$ n’ont aucun facteur premier commun. c) Non : $91 = 7 \times 13$ et $143 = 11 \times 13$, donc $\dfrac{91}{143} = \dfrac{7}{11}$.

**E3.** a) Dénominateur commun $30$ : $\dfrac{25}{30} + \dfrac{9}{30} = \dfrac{34}{30} = \dfrac{17}{15}$. b) Dénominateur commun $36$ : $\dfrac{21}{36} - \dfrac{10}{36} = \dfrac{11}{36}$. c) $\dfrac{14 \times 25}{15 \times 21} = \dfrac{2 \times 7 \times 5 \times 5}{3 \times 5 \times 3 \times 7} = \dfrac{10}{9}$. d) $\dfrac{9}{16} \times \dfrac{8}{15} = \dfrac{3 \times 3 \times 8}{2 \times 8 \times 3 \times 5} = \dfrac{3}{10}$.

**E4.** On simplifie par $2^3$ et par $3^2$ : $\dfrac{2^5 \times 3^2 \times 7}{2^3 \times 3^3 \times 5} = \dfrac{2^2 \times 7}{3 \times 5} = \dfrac{28}{15}$.

**E5.** On décompose $1\,573$ : $1\,573 = 11 \times 143 = 11^2 \times 13$. Les facteurs communs sont $11 \times 13 = 143$ : $\dfrac{1\,001}{1\,573} = \dfrac{7 \times 11 \times 13}{11 \times 11 \times 13} = \dfrac{7}{11}$.

**F1. (modèle)**

> L’effectif d’un groupe doit être un diviseur de $35$. Or $35 = 5 \times 7$ : ses diviseurs positifs sont $1$, $5$, $7$ et $35$.  
> Avec au moins $2$ élèves et moins de $35$ élèves par groupe, il reste deux possibilités : $7$ groupes de $5$ élèves, ou $5$ groupes de $7$ élèves.

**F2.** En centimètres : $420$ et $330$. Le côté de la dalle doit diviser les deux. $420 = 2^2 \times 3 \times 5 \times 7$ et $330 = 2 \times 3 \times 5 \times 11$ : le plus grand diviseur commun est $2 \times 3 \times 5 = 30$. Dalles de $30\,\mathrm{cm}$ de côté : $420 \div 30 = 14$ dalles en longueur, $330 \div 30 = 11$ en largeur, soit $14 \times 11 = 154$ dalles.

**F3.** On cherche le plus petit multiple commun non nul de $15 = 3 \times 5$ et $25 = 5^2$ : $3 \times 5^2 = 75$. Ils s’allument de nouveau ensemble au bout de $75$ secondes, soit $1$ minute et $15$ secondes.

**F4.** Du 1er septembre au 1er janvier, il s’écoule $30 + 31 + 30 + 31 = 122$ jours. Or $122 = 7 \times 17 + 3$ : le jour de la semaine avance de $3$. Trois jours après un mardi vient le **vendredi** : le 1er janvier 2027 est un vendredi.

**F5.** Si le reste vaut $1$ par $6$ et par $8$, le nombre de billes moins $1$ est un multiple commun de $6 = 2 \times 3$ et de $8 = 2^3$, donc un multiple de $2^3 \times 3 = 24$. Entre $99$ et $149$, les multiples de $24$ sont $120$ et $144$ : le nombre de billes vaut $121$ ou $145$. Seul $145$ est un multiple de $5$ ($145 = 5 \times 29$) : il a $145$ billes.

### Exercices atypiques

**H1.** C’est l’inverse : $18 = 3 \times 6$ montre que $18$ est un multiple de $6$, ou que $6$ est un diviseur de $18$.

**H2. (modèle)**

> Inès a écrit les deux impairs avec la **même** lettre $k$ : ce sont donc deux fois le même nombre, et elle n’a traité que le cas « $n + n$ ».  
> Démonstration correcte : soit $m = 2k + 1$ et $n = 2k' + 1$ deux impairs, avec $k$ et $k'$ entiers. Alors $m + n = 2k + 2k' + 2 = 2(k + k' + 1)$. Comme $k + k' + 1$ est un entier, $m + n$ est pair.

**H3.** Un nombre premier a **exactement deux** diviseurs positifs distincts. Or $1$ n’en a qu’un ($1$ lui-même) : $1$ n’est pas premier.

**H4.** On ne simplifie pas une somme : $\dfrac{12 + 5}{12 + 9} = \dfrac{17}{21}$, qui est irréductible ($17$ est premier et ne divise pas $21$).

**H5.** Dans l’écriture $2k + 1$, $k$ doit être un **entier**. Or $2{,}5$ n’est pas un entier. $6 = 2 \times 3$ est pair.

**I1. (modèle)**

> a) **Vrai.** Soit $m = 3k$ et $n = 3k'$ avec $k$, $k'$ entiers. Alors $m \times n = 9kk'$, et $kk'$ est un entier : le produit est un multiple de $9$.  
> b) **Faux.** Contre-exemple : $2$ et $3$ sont premiers, et $2 + 3 = 5$ est impair.  
> c) **Vrai.** Il existe des entiers $k$ et $k'$ tels que $b = ka$ et $c = k'b$. Alors $c = k'(ka) = (k'k)a$, et $k'k$ est un entier : $a$ divise $c$.

**I2.** Un nombre pair s’écrit $n = 2k$ avec $k$ entier. Alors $n^2 = 4k^2$, et $k^2$ est un entier : $n^2$ est un multiple de $4$.

**I3.** $n^2 + n + 1 = n(n + 1) + 1$. D’après l’exemple guidé 5, $n(n + 1)$ est pair : il s’écrit $2K$ avec $K$ entier. Donc $n^2 + n + 1 = 2K + 1$ est impair.

**I4.** Avec $n = 2k + 1$ : $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$. D’après l’exemple guidé 5, $k(k + 1)$ est pair : $k(k + 1) = 2K$ avec $K$ entier. Donc $n^2 - 1 = 8K$ est un multiple de $8$.

**I5.** Supposons que $n^2$ soit un multiple de $3$ mais que $n$ ne le soit pas. Alors $n = 3k + 1$ ou $n = 3k + 2$ avec $k$ entier.  
Si $n = 3k + 1$ : $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, qui n’est pas un multiple de $3$ (reste $1$).  
Si $n = 3k + 2$ : $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, qui n’est pas non plus un multiple de $3$.  
Dans les deux cas, on contredit l’hypothèse : donc $n$ est un multiple de $3$.

**J1. (modèle)**

> a) $240 = 2^4 \times 3 \times 5$ et $180 = 2^2 \times 3^2 \times 5$. Leur plus grand diviseur commun est $2^2 \times 3 \times 5 = 60$, et les diviseurs communs sont les diviseurs de $60$ : $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$.  
> b) Moins de chocolats par boîte signifie **plus** de boîtes ; avec au plus $12$ boîtes, le plus grand diviseur commun possible est $12$.  
> Il fait $12$ boîtes, contenant chacune $240 \div 12 = 20$ chocolats noirs et $180 \div 12 = 15$ chocolats au lait, soit $35$ chocolats.

**J2.** a) $1\,\mathrm{h}\;10 = 70$ minutes. On cherche le plus petit multiple commun de $40 = 2^3 \times 5$ et $70 = 2 \times 5 \times 7$ : $2^3 \times 5 \times 7 = 280$ minutes, soit $4\,\mathrm{h}\;40$. Ils se retrouvent à $11\,\mathrm{h}\;40$. b) Le bus $1$ a fait $280 \div 40 = 7$ tours et le bus $2$, $280 \div 70 = 4$ tours.

**J3.** a) $\dfrac{n + 7}{n} = \dfrac{n}{n} + \dfrac{7}{n} = 1 + \dfrac{7}{n}$ (avec $n \neq 0$). b) La fraction est un entier si et seulement si $\dfrac{7}{n}$ est un entier, c’est-à-dire si $n$ est un diviseur positif de $7$. Comme $7$ est premier : $n = 1$ (la fraction vaut $8$) ou $n = 7$ (la fraction vaut $2$).

**K1. (modèle)**

> a) La boucle teste tous les entiers $d$ de $1$ à $30$ ; le compteur augmente de $1$ chaque fois que le reste de $30$ par $d$ est nul, c’est-à-dire quand $d$ divise $30$. Les diviseurs de $30$ sont $1, 2, 3, 5, 6, 10, 15, 30$ : `mystere(30)` renvoie `8`.  
> b) La fonction renvoie le **nombre de diviseurs positifs** de $n$.

**K2.** Un entier $n \geqslant 2$ est premier si et seulement s’il a exactement deux diviseurs positifs :

```python
def est_premier(n):
    return mystere(n) == 2
```

**K3.** Un nombre qui a exactement trois diviseurs est le carré d’un nombre premier $p$ : ses diviseurs sont $1$, $p$ et $p^2$. À deux chiffres : $25 = 5^2$ et $49 = 7^2$ ($3^2 = 9$ n’a qu’un chiffre et $11^2 = 121$ en a trois). On remarque que ce sont des carrés de nombres premiers : les diviseurs autres que $1$ et le nombre lui-même vont par paires, sauf la racine carrée, qui est seule dans sa paire (exemple guidé 2).

---

## 10. Liens avec les autres chapitres

- **Chapitre 1** (nombres réels) : la parité sert à démontrer que $\sqrt{2}$ est irrationnel ; les fractions irréductibles servent à reconnaître un décimal.
- **Chapitre 3** (puissances et racines) : les décompositions $2^a \times 3^b \times \ldots$ et la simplification de $\sqrt{n}$ (exemple : $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$).
- **Chapitre 4** (calcul littéral) : factoriser, c’est faire apparaître un multiple : $ka + k'a = (k + k')a$ ; identité $(2k + 1)^2$.
- **Chapitre 17** (logique) : contre-exemple, disjonction des cas, raisonnement par l’absurde, réciproque d’une propriété.
- **Chapitre 18** (Python) : opérateurs `%` et `//`, boucles `for` et `while`, fonctions qui renvoient un booléen.
- **Chapitre 19** (automatismes) : critères de divisibilité, fractions irréductibles, calcul mental.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Montrer qu’un nombre est multiple d’un autre | trouver l’entier $k$ tel que $a = kb$ | $91 = 13 \times 7$ | série A |
| Démontrer avec des multiples | deux lettres $k$, $k'$, puis factoriser | $ka + k'a = (k + k')a$ | série B, I1 |
| Écrire pair, impair | $2k$, $2k + 1$ avec $k$ entier | $-9 = 2 \times (-5) + 1$ | série C |
| Carré d’un impair | développer $(2k + 1)^2$ | $2(2k^2 + 2k) + 1$ | C4, I3, I4 |
| Décomposer, tester un premier | diviser par $2, 3, 5, \ldots$ tant que $p^2 \leqslant n$ | $360 = 2^3 \times 3^2 \times 5$ | série D |
| Fraction irréductible | simplifier par tous les facteurs communs | $\dfrac{360}{840} = \dfrac{3}{7}$ | série E |
| Problème de partage ou de cycles | diviseur commun / multiple commun | $12$ et $18$ : $36$ | séries F et J |

**Pièges à éviter :** « $7$ est un multiple de $21$ » (c’est l’inverse) ; la même lettre $k$ pour deux nombres ; des exemples à la place d’une démonstration ; simplifier une somme ; $1$ n’est pas premier.

---

*Version v0.1 — chapitre 2 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 10 exemples guidés, 2 démonstrations du programme, 2 algorithmes du programme en Python, 7 figures SVG (générateur `outils/figures/gen-02-arithmetique.py`), 45 exercices (29 types, 16 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-02.py`.*
