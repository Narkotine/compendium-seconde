# Vocabulaire ensembliste et logique

> Compendium seconde — chapitre 17, partie transversale « Vocabulaire ensembliste et logique » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026). Chapitre de **référence** : ces notions sont rencontrées en situation dans tous les autres chapitres ; on les rassemble ici.  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** parler avec précision des ensembles (appartenance, inclusion, intersection, réunion, complémentaire), lire et écrire des propositions avec « et », « ou », « non », « si… alors », « pour tout », « il existe », et choisir le bon type de raisonnement : contre-exemple, disjonction des cas, raisonnement par l’absurde.

À la fin de ce chapitre, je sais :

1. Utiliser les symboles $\in$, $\notin$, $\subset$, $\varnothing$, $\{\ldots\}$, $\mathrm{Card}$ et les ensembles de nombres $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$, $\mathbb{Q}$, $\mathbb{R}$.
2. Déterminer une intersection, une réunion, un complémentaire (y compris d’intervalles) ; écrire un produit cartésien.
3. Reconnaître une proposition, la combiner avec « et », « ou », et formuler sa négation.
4. Formuler une implication, sa réciproque, sa contraposée, une équivalence ; lire une proposition quantifiée.
5. Prouver qu’une proposition est fausse par un contre-exemple ; rédiger un raisonnement par disjonction des cas ou par l’absurde.

> **Prérequis.** Chapitre 1 : ensembles de nombres, intervalles. Chapitre 2 : nombres pairs et impairs, multiples.

---

## 1. Ensembles, éléments, inclusion

> **Définitions.**
> - Un **ensemble** est une collection d’objets, ses **éléments**. On note $x \in A$ (« $x$ appartient à $A$ ») et $x \notin A$ sinon.
> - On peut décrire un ensemble **en extension**, en listant ses éléments entre accolades : $A = \{2, 4, 6\}$ ; ou **en compréhension**, par une propriété : $A = \{x \in \mathbb{R} \text{ tel que } x > 1\}$, c’est-à-dire $\left]1\,;+\infty\right[$.
> - L’**ensemble vide**, noté $\varnothing$, ne contient aucun élément.
> - $A$ est **inclus** dans $B$, noté $A \subset B$, si tout élément de $A$ est un élément de $B$. On dit aussi que $A$ est un **sous-ensemble** (ou une partie) de $B$.
> - Si $A$ est fini, son **cardinal** $\mathrm{Card}(A)$ est son nombre d’éléments.

> **Erreur fréquente.** Confondre $\in$ et $\subset$. Un **élément** appartient : $2 \in \mathbb{N}$. Un **ensemble** est inclus : $\{2\} \subset \mathbb{N}$. Écrire « $2 \subset \mathbb{N}$ » ou « $\{2\} \in \mathbb{N}$ » est faux.

Les ensembles de nombres du chapitre 1 sont emboîtés : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

![Ensembles de nombres emboîtés : les entiers naturels sont inclus dans les entiers relatifs, eux-mêmes inclus dans les décimaux, puis dans les rationnels, puis dans les réels ; exemples : 7 entier naturel, −3 relatif, 0,25 décimal, 1/3 rationnel, racine de 2 et pi réels non rationnels](figures/ensembles-nombres.svg)

**Exemple guidé 1.** On note $A = \{n \in \mathbb{N} \text{ tel que } n \text{ divise } 12\}$ et $B = \{1, 2, 3, 4\}$. a) Écrire $A$ en extension et donner $\mathrm{Card}(A)$. b) Compléter par $\in$, $\notin$, $\subset$ : $6 \ldots A$ ; $5 \ldots A$ ; $B \ldots A$ ; $\{12\} \ldots A$.

> a) Les diviseurs de $12$ : $A = \{1, 2, 3, 4, 6, 12\}$, et $\mathrm{Card}(A) = 6$.  
> b) $6 \in A$ ; $5 \notin A$ ; $B \subset A$ (chacun de $1$, $2$, $3$, $4$ divise $12$) ; $\{12\} \subset A$.

**Contrôle.** On relit chaque écriture : à gauche de $\in$, un élément ; à gauche de $\subset$, un ensemble (entre accolades ou nommé par une majuscule).

---

## 2. Intersection, réunion, complémentaire ; produit cartésien

> **Définitions.** Soient $A$ et $B$ deux parties d’un ensemble $E$.
> - L’**intersection** $A \cap B$ est l’ensemble des éléments qui sont dans $A$ **et** dans $B$.
> - La **réunion** $A \cup B$ est l’ensemble des éléments qui sont dans $A$ **ou** dans $B$ (éventuellement dans les deux).
> - Le **complémentaire** de $A$ dans $E$, noté $\overline{A}$ ou $E \setminus A$, est l’ensemble des éléments de $E$ qui ne sont **pas** dans $A$.
> - Si $A \cap B = \varnothing$, on dit que $A$ et $B$ sont **disjoints**.

![Trois diagrammes dans un ensemble E : en couleur, l’intersection de A et B (éléments dans A et dans B), la réunion de A et B (éléments dans A ou dans B, éventuellement les deux), le complémentaire de A (éléments de E qui ne sont pas dans A)](figures/operations-ensembles.svg)

> **Propriété (cardinal d’une réunion).** Pour deux ensembles finis $A$ et $B$ :
> $$\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B).$$
> En effet, dans $\mathrm{Card}(A) + \mathrm{Card}(B)$, les éléments de $A \cap B$ sont comptés deux fois.

**Exemple guidé 2.** Dans une classe de $30$ élèves, $18$ étudient l’anglais renforcé ($A$), $12$ l’espagnol renforcé ($B$) et $5$ les deux. Combien d’élèves étudient au moins l’une des deux options ? aucune ? seulement l’anglais ?

**Réflexion.** On remplit le diagramme **en commençant par l’intersection**.

> $\mathrm{Card}(A \cup B) = 18 + 12 - 5 = 25$ élèves étudient au moins une option.  
> $\mathrm{Card}\left(\overline{A \cup B}\right) = 30 - 25 = 5$ élèves n’en étudient aucune.  
> Seulement l’anglais : $\mathrm{Card}\left(A \cap \overline{B}\right) = 18 - 5 = 13$.

![Diagramme de deux ensembles dans une classe de 30 élèves : 13 élèves font seulement anglais, 5 font anglais et espagnol, 7 seulement espagnol, et 5 ne font ni l’un ni l’autre ; donc 18 font anglais, 12 espagnol et 25 au moins l’une des deux langues](figures/diagramme-effectifs.svg)

**Contrôle.** Les quatre zones donnent $13 + 5 + 7 + 5 = 30$.

**Exemple guidé 3.** Déterminer $I \cap J$ et $I \cup J$ pour $I = [-1\,;4]$ et $J = \left]2\,;6\right]$, puis le complémentaire de $I$ dans $\mathbb{R}$.

**Réflexion.** On place les deux intervalles sur une même droite graduée et l’on lit la zone commune (« et ») et la zone couverte (« ou »).

> $x \in I \cap J$ signifie $-1 \leqslant x \leqslant 4$ **et** $2 < x \leqslant 6$, soit $2 < x \leqslant 4$ : $I \cap J = \left]2\,;4\right]$.  
> $x \in I \cup J$ : les deux intervalles se chevauchent, leur réunion est $[-1\,;6]$.  
> Complémentaire de $I$ : $x < -1$ **ou** $x > 4$, soit $\overline{I} = \left]-\infty\,;-1\right[ \cup \left]4\,;+\infty\right[$.

> **Erreur fréquente.** Écrire $\overline{I} = \left]-\infty\,;-1\right] \cup \left[4\,;+\infty\right[$ : les bornes $-1$ et $4$ sont **dans** $I$, elles ne sont donc pas dans son complémentaire ; les crochets s’inversent.

> **Définition (couple, produit cartésien).** Un **couple** $(a\,;b)$ est une liste **ordonnée** de deux objets : $(1\,;2) \neq (2\,;1)$. Le **produit cartésien** $A \times B$ est l’ensemble des couples $(a\,;b)$ avec $a \in A$ et $b \in B$. Si $A$ et $B$ sont finis, $\mathrm{Card}(A \times B) = \mathrm{Card}(A) \times \mathrm{Card}(B)$.

On les a déjà rencontrés : les coordonnées $(x\,;y)$ d’un point sont un couple de $\mathbb{R} \times \mathbb{R}$, et les $36$ issues du lancer de deux dés (chapitre 16) forment $\{1, \ldots, 6\} \times \{1, \ldots, 6\}$.

![Produit cartésien de D = {1, 2, 3, 4, 5, 6} (résultat d’un dé) et S = {P, F} (pile ou face) : un tableau de 6 colonnes et 2 lignes contient les 12 couples, de (1 ; P) à (6 ; F) ; les trois couples formés d’un résultat pair et de pile sont colorés](figures/produit-cartesien.svg)

---

## 3. Propositions ; « et », « ou », négation

> **Définition.** Une **proposition** est un énoncé mathématique qui est soit vrai, soit faux. « $7$ est premier » est une proposition (vraie) ; « $2 + 2 = 5$ » aussi (fausse). « Calculer $3 \times 4$ » n’en est pas une. Avec une variable, « $x > 2$ » devient vrai ou faux selon la valeur donnée à $x$.

> **Connecteurs.** $P$ et $Q$ étant deux propositions :
> - « $P$ **et** $Q$ » est vraie lorsque $P$ et $Q$ sont **toutes les deux** vraies ;
> - « $P$ **ou** $Q$ » est vraie lorsque **au moins une** des deux est vraie (« ou » **inclusif** : les deux peuvent être vraies) ;
> - la **négation** « non $P$ » est vraie lorsque $P$ est fausse, et fausse lorsque $P$ est vraie.
>
> Lien avec les ensembles : $x \in A \cap B$ signifie « $x \in A$ et $x \in B$ » ; $x \in A \cup B$ signifie « $x \in A$ ou $x \in B$ » ; $x \in \overline{A}$ signifie « non ($x \in A$) ».

> **Méthode — nier une proposition simple.**
> - La négation de « $x > 3$ » est « $x \leqslant 3$ » (et non « $x < 3$ »).
> - La négation de « $P$ et $Q$ » est « (non $P$) ou (non $Q$) ».
> - La négation de « $P$ ou $Q$ » est « (non $P$) et (non $Q$) ».

**Exemple guidé 4.** Écrire la négation de : a) « $x > 3$ et $x \leqslant 7$ » ; b) « le triangle $ABC$ est rectangle ou isocèle » ; c) « $x \in [-2\,;5]$ ».

> a) « $x \leqslant 3$ **ou** $x > 7$ ». (Le contraire de « $x \in \left]3\,;7\right]$ » est « $x$ est à gauche ou à droite de cet intervalle ».)  
> b) « le triangle $ABC$ n’est pas rectangle **et** il n’est pas isocèle ».  
> c) « $x \in [-2\,;5]$ » signifie « $x \geqslant -2$ et $x \leqslant 5$ » ; sa négation est « $x < -2$ ou $x > 5$ ».

**Contrôle.** Pour toute valeur de $x$, une proposition et sa négation ne sont jamais vraies ensemble ni fausses ensemble. Avec $x = 7$ : a) est vraie, sa négation fausse ; avec $x = 8$, c’est l’inverse.

> **Erreur fréquente.** Nier « $P$ et $Q$ » par « non $P$ et non $Q$ ». Le contraire de « il pleut et il fait froid » n’est pas « il ne pleut pas et il ne fait pas froid » : il suffit qu’une des deux conditions manque.

En Python, les connecteurs s’écrivent `and`, `or`, `not`, et une proposition prend la valeur `True` ou `False` (un **booléen**, chapitre 18) :

```python
def dans_I(x):
    return x >= -1 and x <= 4
```

> `dans_I(2)` renvoie `True`, `dans_I(5)` renvoie `False`, et `not dans_I(5)` vaut `True` : $5$ est dans le complémentaire de $[-1\,;4]$.

---

## 4. Implication, réciproque, contraposée, équivalence ; quantificateurs

> **Définitions.** Soient $P$ et $Q$ deux propositions.
> - L’**implication** « $P \Rightarrow Q$ » se lit « si $P$, alors $Q$ ». Elle est fausse seulement dans un cas : $P$ vraie et $Q$ fausse.
> - Sa **réciproque** est « $Q \Rightarrow P$ ».
> - Sa **contraposée** est « (non $Q$) $\Rightarrow$ (non $P$) ».
> - L’**équivalence** « $P \Leftrightarrow Q$ » (« $P$ si et seulement si $Q$ ») signifie que $P \Rightarrow Q$ **et** $Q \Rightarrow P$ sont vraies.

> **Propriété.** Une implication et sa contraposée sont **toujours** soit toutes les deux vraies, soit toutes les deux fausses. En revanche, une implication vraie peut avoir une réciproque fausse.

> *Justification.* Dire que « $P \Rightarrow Q$ » est vraie revient à dire que le cas « $P$ vraie et $Q$ fausse » ne se produit jamais. Dire que « non $Q \Rightarrow$ non $P$ » est vraie revient à dire que le cas « non $Q$ vraie et non $P$ fausse », c’est-à-dire « $Q$ fausse et $P$ vraie », ne se produit jamais : c’est la même condition.

Avec les ensembles : si $P$ est « $x \in A$ » et $Q$ est « $x \in B$ », l’implication « $P \Rightarrow Q$ » vraie pour tout $x$ signifie $A \subset B$.

![L’ensemble des carrés est inclus dans l’ensemble des rectangles, lui-même inclus dans l’ensemble des quadrilatères : l’implication « si c’est un carré, alors c’est un rectangle » est vraie, sa réciproque est fausse, car il existe des rectangles hors de l’ensemble des carrés](figures/implication-inclusion.svg)

**Exemple guidé 5.** On considère, pour un réel $x$, l’implication « si $x = 3$, alors $x^2 = 9$ ». Écrire sa réciproque et sa contraposée, et dire si chacune est vraie.

> Implication : vraie, car $3^2 = 9$.  
> Réciproque : « si $x^2 = 9$, alors $x = 3$ » : **fausse** ; contre-exemple : $x = -3$, pour lequel $x^2 = 9$ mais $x \neq 3$.  
> Contraposée : « si $x^2 \neq 9$, alors $x \neq 3$ » : vraie, comme l’implication.  
> Une équivalence vraie : « $x^2 = 9 \Leftrightarrow (x = 3 \text{ ou } x = -3)$ ».

> **Erreur fréquente.** Utiliser une réciproque sans l’avoir démontrée. Le théorème de Pythagore (« si $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$ ») et sa réciproque sont deux théorèmes **distincts** ; chacun doit être justifié.

> **Quantificateurs (en mots).**
> - « **Pour tout** réel $x$, $x^2 \geqslant 0$ » : la propriété est vraie pour **chaque** valeur de $x$ (quantification universelle).
> - « **Il existe** un réel $x$ tel que $x^2 = 2$ » : la propriété est vraie pour **au moins une** valeur (quantification existentielle) ; ici $x = \sqrt{2}$ convient.
>
> Les symboles $\forall$ et $\exists$ ne sont pas au programme de seconde : on écrit les phrases en toutes lettres. Une implication contient souvent un « pour tout » implicite : « si un quadrilatère est un carré, alors c’est un rectangle » veut dire « pour tout quadrilatère… ».

---

## 5. Raisonnements

> **Méthode — prouver qu’une proposition « pour tout » est fausse : le contre-exemple.** Pour montrer que « pour tout $x$, $P(x)$ » est fausse, il suffit de donner **une** valeur de $x$ pour laquelle $P(x)$ est fausse. En revanche, des exemples, même nombreux, ne prouvent **jamais** une proposition « pour tout ».

**Exemple guidé 6.** La proposition « pour tout réel $x$, $x^2 \geqslant x$ » est-elle vraie ?

**Réflexion.** C’est vrai pour $x = 2$, $x = -1$, $x = 0$… mais cela ne prouve rien. On cherche un réel entre $0$ et $1$, où le carré « rapetisse ».

> Contre-exemple : $x = 0{,}5$, pour lequel $x^2 = 0{,}25 < 0{,}5$. La proposition est fausse.

> **Méthode — disjonction des cas.** On sépare la situation en cas qui couvrent **toutes** les possibilités (par exemple : $n$ pair ou $n$ impair ; $x \geqslant 0$ ou $x < 0$), et l’on démontre la propriété dans chaque cas.

**Exemple guidé 7.** Démontrer que, pour tout entier naturel $n$, le produit $n(n + 1)$ est pair.

> *Démonstration (disjonction des cas).* Tout entier $n$ est pair ou impair.  
> Cas 1 : $n$ est pair. Il existe un entier $k$ tel que $n = 2k$, donc $n(n + 1) = 2k(n + 1) = 2 \times [k(n + 1)]$, qui est pair.  
> Cas 2 : $n$ est impair. Il existe un entier $k$ tel que $n = 2k + 1$, donc $n + 1 = 2k + 2 = 2(k + 1)$ et $n(n + 1) = 2 \times [n(k + 1)]$, qui est pair.  
> Dans les deux cas, $n(n + 1)$ est pair.

> **Méthode — raisonnement par l’absurde.** Pour démontrer $P$, on **suppose** que $P$ est fausse, et l’on en déduit une contradiction (une proposition à la fois vraie et fausse, ou une absurdité). Donc $P$ est vraie. C’est ainsi que l’on démontre que $\sqrt{2}$ est irrationnel (chapitre 1).

**Exemple guidé 8.** Démontrer que, si $n^2$ est pair, alors $n$ est pair ($n$ entier).

> *Démonstration (par l’absurde).* Supposons $n^2$ pair et $n$ **impair**. Alors $n = 2k + 1$ avec $k$ entier, et $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair : c’est contraire à l’hypothèse « $n^2$ pair ». Donc $n$ est pair.

> **Remarque.** On aurait aussi pu démontrer la **contraposée** « si $n$ est impair, alors $n^2$ est impair », qui est exactement le calcul ci-dessus. Démontrer la contraposée démontre l’implication (§ 4).

*Pour aller plus loin (★★★).* Le **paradoxe du menteur** (« cette phrase est fausse ») n’est ni vrai ni faux : ce n’est pas une proposition au sens du § 3. Au début du XXᵉ siècle, Bertrand Russell a montré qu’on ne peut pas parler sans précaution de « l’ensemble de tous les ensembles qui ne se contiennent pas eux-mêmes » : s’il se contient, il ne se contient pas, et inversement. Ce paradoxe a conduit les mathématiciens à fonder la théorie des ensembles sur des règles précises (axiomes).

---

## 6. Mini-synthèse

> **À retenir.**
> - Élément : $x \in A$ ; ensemble : $B \subset A$ ; $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.
> - $\cap$ : « et » ; $\cup$ : « ou » inclusif ; $\overline{A}$ : « non » ; $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$.
> - $A \times B$ : couples ordonnés, $\mathrm{Card}(A \times B) = \mathrm{Card}(A) \times \mathrm{Card}(B)$.
> - Négations : non($P$ et $Q$) $=$ (non $P$) ou (non $Q$) ; non($P$ ou $Q$) $=$ (non $P$) et (non $Q$) ; non($x > a$) $=$ ($x \leqslant a$).
> - $P \Rightarrow Q$ et sa contraposée non $Q \Rightarrow$ non $P$ ont la même valeur ; la réciproque $Q \Rightarrow P$ est un autre énoncé.
> - Faux « pour tout » : un contre-exemple. Vrai « pour tout » : une démonstration (cas, absurde, contraposée…), jamais des exemples.

---
## 7. Exercices types

### A. Ensembles, éléments, inclusion (★ → ★★)

**A1.** Compléter par $\in$, $\notin$, $\subset$ ou $\not\subset$ : a) $-3 \ldots \mathbb{N}$ ; b) $\dfrac{1}{4} \ldots \mathbb{D}$ ; c) $\{0, 1\} \ldots \mathbb{N}$ ; d) $\mathbb{Z} \ldots \mathbb{Q}$ ; e) $\sqrt{2} \ldots \mathbb{Q}$ ; f) $[0\,;1] \ldots \mathbb{Z}$.

**A2.** Écrire en extension : a) l’ensemble des diviseurs de $18$ ; b) l’ensemble des entiers relatifs $n$ tels que $-2 \leqslant n < 3$ ; c) l’ensemble des issues paires d’un dé ; d) l’ensemble des nombres premiers inférieurs à $20$.

**A3.** Donner le cardinal de chacun des ensembles de A2.

**A4.** Pour chacun des nombres $7$ ; $-3$ ; $0{,}25$ ; $\dfrac{1}{3}$ ; $\sqrt{9}$ ; $\pi$ ; $-\dfrac{12}{4}$, donner le plus petit des ensembles $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$, $\mathbb{Q}$, $\mathbb{R}$ auquel il appartient.

**A5.** (★★) Écrire toutes les parties de l’ensemble $\{a, b, c\}$ (sans oublier $\varnothing$ et l’ensemble lui-même). Combien y en a-t-il ?

### B. Opérations sur les ensembles (★ → ★★)

**B1.** Dans $E = \{1, 2, \ldots, 10\}$, on note $A$ l’ensemble des nombres pairs et $B$ celui des multiples de $3$. Écrire en extension $A$, $B$, $A \cap B$, $A \cup B$, $\overline{A}$ et $A \cap \overline{B}$.

**B2.** Écrire sous forme d’un intervalle ou d’une réunion d’intervalles :  
a) $[-2\,;5] \cap [1\,;8]$ et $[-2\,;5] \cup [1\,;8]$ ;  
b) $\left]-\infty\,;3\right[ \cap \left[0\,;+\infty\right[$ ;  
c) le complémentaire de $\left[0\,;+\infty\right[$ dans $\mathbb{R}$ ;  
d) $[-4\,;-1] \cap [2\,;6]$.

**B3.** Dans un club de $40$ adhérents, $25$ jouent au football, $18$ au basket et $8$ aux deux. a) Représenter la situation par un diagramme. b) Combien d’adhérents pratiquent au moins un des deux sports ? aucun ? seulement le football ?

**B4.** On note $A = \{1, 2, 3\}$ et $B = \{x, y\}$. a) Écrire $A \times B$ en extension et donner son cardinal. b) Le couple $(x\,;1)$ appartient-il à $A \times B$ ? c) Écrire $B \times A$.

**B5.** (★★) Deux ensembles finis $A$ et $B$ vérifient $\mathrm{Card}(A) = 12$, $\mathrm{Card}(B) = 9$ et $\mathrm{Card}(A \cup B) = 17$. Calculer $\mathrm{Card}(A \cap B)$, puis le nombre d’éléments qui sont dans $A$ mais pas dans $B$.

### C. Propositions, connecteurs, négation (★ → ★★)

**C1.** Parmi les énoncés suivants, lesquels sont des propositions ? Pour celles-ci, dire si elles sont vraies ou fausses. a) « $15$ est un multiple de $4$. » b) « Résoudre $2x = 6$. » c) « $\sqrt{16} = 4$. » d) « $0$ est un entier naturel. » e) « Quelle heure est-il ? » f) « $\pi$ est un nombre décimal. »

**C2.** On prend $x = 3$. Dire si chaque proposition est vraie ou fausse : a) « $x > 2$ et $x < 5$ » ; b) « $x < 0$ ou $x$ est pair » ; c) « $x > 2$ ou $x$ est pair » ; d) « $x$ est impair et $x^2 = 6$ ».

**C3.** Écrire la négation de chaque proposition : a) « $x \geqslant 2$ » ; b) « le triangle est rectangle et isocèle » ; c) « $n$ est pair ou multiple de $3$ » ; d) « $x \in [1\,;4]$ » ; e) « $x < -1$ ou $x \geqslant 2$ ».

**C4.** Traduire par un intervalle ou une réunion d’intervalles l’ensemble des réels $x$ tels que : a) « $x > -1$ et $x \leqslant 3$ » ; b) « $x < 0$ ou $x > 2$ » ; c) « $x \geqslant 1$ et $x \geqslant 4$ » ; d) « $x \geqslant 1$ ou $x \geqslant 4$ ».

**C5.** (★★) Écrire chaque phrase comme une proposition utilisant une variable : a) « Le carré d’un réel est toujours positif ou nul. » b) « $n$ est un nombre pair. » c) « Certains réels sont égaux à leur carré. » d) « $a$ est un multiple de $5$. »

### D. Implication, réciproque, contraposée, équivalence (★ → ★★)

**D1.** On considère, pour un réel $x$, l’implication « si $x > 2$, alors $x^2 > 4$ ». a) Est-elle vraie ? b) Écrire sa réciproque ; est-elle vraie ? c) Écrire sa contraposée ; est-elle vraie ?

**D2.** « Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires. » a) Cette implication est-elle vraie ? b) Énoncer sa réciproque et montrer qu’elle est fausse.

**D3.** Dire si chaque équivalence est vraie ou fausse ($x$ réel) : a) « $2x + 1 = 7 \Leftrightarrow x = 3$ » ; b) « $x^2 = 4 \Leftrightarrow x = 2$ » ; c) « $x > 3 \Leftrightarrow x^2 > 9$ » ; d) « $x^2 = 0 \Leftrightarrow x = 0$ ».

**D4.** Compléter par $\Rightarrow$, $\Leftarrow$ ou $\Leftrightarrow$ (le symbole le plus précis possible ; $x$ réel, $n$ entier) : a) $x = 2 \ldots x^2 = 4$ ; b) $ABCD$ est un rectangle $\ldots$ $ABCD$ est un carré ; c) $n$ est pair $\ldots$ $n + 1$ est impair ; d) $x < 1 \ldots x < 2$.

**D5.** (★★) Dire si chaque proposition quantifiée est vraie ou fausse, et justifier : a) « Pour tout réel $x$, $(x + 1)^2 = x^2 + 2x + 1$. » b) « Il existe un réel $x$ tel que $x^2 = x$. » c) « Il existe un entier $n$ tel que $2n + 1$ est pair. » d) « Pour tout réel $x$, $x + 1 > x$. »

### E. Contre-exemples (★ → ★★)

**E1.** Montrer que la proposition « pour tout réel $x$, $x^2 > 0$ » est fausse.

**E2.** Montrer que chaque proposition est fausse : a) « Pour tous réels $a$ et $b$, si $a < b$, alors $a^2 < b^2$. » b) « Pour tous réels positifs $a$ et $b$, $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$. » c) « Tout nombre impair est premier. »

**E3.** Montrer que « la somme de deux nombres irrationnels est irrationnelle » est fausse.

**E4.** (★★) Un élève remarque que $n^2 + n + 41$ est un nombre premier pour $n = 0, 1, 2, 3, 4, 5$ et conclut : « pour tout entier naturel $n$, $n^2 + n + 41$ est premier ». Montrer qu’il a tort en essayant $n = 40$.

### F. Raisonnements : cas, absurde, contraposée (★★)

**F1.** Démontrer par disjonction des cas que, pour tout entier $n$, $n^2 + 3n$ est pair.

**F2.** Démontrer par l’absurde qu’il n’existe pas de plus grand entier naturel.

**F3.** Démontrer, en passant par la contraposée, que si $3n + 1$ est pair, alors $n$ est impair ($n$ entier).

**F4.** (★★) Démontrer par disjonction des cas que, pour tout entier $n$, le reste de la division de $n^2$ par $3$ est $0$ ou $1$. *Indication : $n$ s’écrit $3q$, $3q + 1$ ou $3q + 2$.*

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Un élève écrit : « La négation de $x > 2$ est $x < 2$. » Corriger.

**H2.** « L’implication “si $x = 3$, alors $x^2 = 9$” est vraie, donc sa réciproque “si $x^2 = 9$, alors $x = 3$” est vraie aussi. » Corriger.

**H3.** « J’ai vérifié que $2^n + 1$ est premier pour $n = 1$, $2$ et $4$ ; donc $2^n + 1$ est premier pour tout entier $n \geqslant 1$. » Relever les deux erreurs de raisonnement.

**H4.** Un élève écrit : « $2 \subset \mathbb{N}$ ; $\{1, 2\} \in \mathbb{N}$ ; $\varnothing \in \{1, 2\}$ ». Corriger chaque écriture.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier ($A$ et $B$ sont des parties d’un ensemble $E$).  
a) $\varnothing \subset A$.  
b) $A \cap B \subset A \cup B$.  
c) Si $A \subset B$, alors $A \cup B = B$.  
d) $A \cup \overline{A} = E$.

**I2.** (★★) Expliquer, à l’aide d’un diagramme d’ensembles, pourquoi « $A \subset B$ » équivaut à « $\overline{B} \subset \overline{A}$ ». Quel lien avec la contraposée ?

**I3.** (★★) Au restaurant, le menu indique « fromage ou dessert ». Au sens mathématique (« ou » inclusif), un client peut-il prendre les deux ? Que signifie le menu au sens courant ? Écrire, avec « et », « ou », « non », la proposition « exactement l’un des deux ».

**I4.** (★★★) Démontrer la formule $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$ en découpant $A \cup B$ en trois parties disjointes.

**I5.** (★★★) a) Combien de couples différents obtient-on en lançant un dé rouge et un dé bleu ? b) Un code est formé d’une lettre parmi A, B, C, D puis d’un chiffre de $0$ à $9$ : combien de codes possibles ? c) Combien de codes « lettre, chiffre, chiffre » ?

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Démontrer par l’absurde qu’il n’existe pas d’entiers $a$ et $b$ tels que $6a + 9b = 100$.

**J2.** (★★★) Sur une île, les chevaliers disent toujours la vérité et les fripons mentent toujours. Arthur dit : « Bertrand et moi sommes deux fripons. » Déterminer, par disjonction des cas, la nature d’Arthur et celle de Bertrand.

**J3.** (★★★) Démontrer par l’absurde que, parmi $13$ personnes, deux au moins sont nées le même mois.

**J4.** (★★★) a) Démontrer par disjonction des cas que, pour tout entier $n$, $n^3 - n$ est un multiple de $3$. *Indication : $n^3 - n = (n - 1)n(n + 1)$.* b) En déduire, sans calcul, que $2026^3 - 2026$ est un multiple de $3$.

### K. Situations ouvertes et programmation (★★)

**K1.** On lit (sans l’exécuter) la fonction suivante.

```python
def test(x):
    return (x < -2 or x > 3) and not x == 5
```

a) Pour quelles valeurs de $x$ renvoie-t-elle `True` ? Écrire cet ensemble avec des intervalles. b) Que renvoient `test(0)`, `test(4)` et `test(5)` ?

**K2.** Inventer une implication vraie dont la réciproque est fausse, et une implication vraie dont la réciproque est vraie (on pourra puiser dans la géométrie). Pour chacune, écrire la contraposée.

**K3.** Construire deux ensembles $A$ et $B$ de nombres entiers tels que $\mathrm{Card}(A) = 5$, $\mathrm{Card}(B) = 4$ et $\mathrm{Card}(A \cup B) = 7$. Que vaut nécessairement $\mathrm{Card}(A \cap B)$ ?

**K4.** Un règlement indique : « Si un élève a plus de $16$ de moyenne, alors il reçoit les félicitations. » Léa a reçu les félicitations ; Tom a $12$ de moyenne ; Inès n’a pas reçu les félicitations. Que peut-on affirmer avec certitude sur chacun ?

---
## 9. Corrigés

### Exercices types

**A1. (modèle)**

> On regarde d’abord la nature de l’objet de gauche : un **nombre** appelle $\in$ ou $\notin$ ; un **ensemble** appelle $\subset$ ou $\not\subset$.  
> a) $-3 \notin \mathbb{N}$ (négatif). b) $\dfrac{1}{4} = 0{,}25 \in \mathbb{D}$. c) $\{0, 1\} \subset \mathbb{N}$. d) $\mathbb{Z} \subset \mathbb{Q}$ (tout entier $n$ s’écrit $\dfrac{n}{1}$). e) $\sqrt{2} \notin \mathbb{Q}$ (chapitre 1). f) $[0\,;1] \not\subset \mathbb{Z}$, car $0{,}5 \in [0\,;1]$ et $0{,}5 \notin \mathbb{Z}$.

**A2.**

> a) $\{1, 2, 3, 6, 9, 18\}$. b) $\{-2, -1, 0, 1, 2\}$ ($3$ est exclu). c) $\{2, 4, 6\}$. d) $\{2, 3, 5, 7, 11, 13, 17, 19\}$.

**A3.**

> a) $6$. b) $5$. c) $3$. d) $8$.

**A4.**

> $7 \in \mathbb{N}$ ; $-3 \in \mathbb{Z}$ ; $0{,}25 \in \mathbb{D}$ ; $\dfrac{1}{3} \in \mathbb{Q}$ (non décimal) ; $\sqrt{9} = 3 \in \mathbb{N}$ ; $\pi \in \mathbb{R}$ (irrationnel) ; $-\dfrac{12}{4} = -3 \in \mathbb{Z}$. On simplifie d’abord l’écriture avant de classer.

**A5.**

> Par nombre d’éléments : $\varnothing$ ; $\{a\}$, $\{b\}$, $\{c\}$ ; $\{a, b\}$, $\{a, c\}$, $\{b, c\}$ ; $\{a, b, c\}$. Il y en a $1 + 3 + 3 + 1 = 8$. (Pour chaque élément, on choisit de le prendre ou non : $2 \times 2 \times 2 = 8$.)

**B1. (modèle)**

> On écrit d’abord $A$ et $B$ en extension, puis on lit chaque opération : « et », « ou », « non ».  
> $A = \{2, 4, 6, 8, 10\}$ ; $B = \{3, 6, 9\}$.  
> $A \cap B = \{6\}$ ; $A \cup B = \{2, 3, 4, 6, 8, 9, 10\}$ ; $\overline{A} = \{1, 3, 5, 7, 9\}$ ; $A \cap \overline{B} = \{2, 4, 8, 10\}$ (pairs non multiples de $3$).  
> Contrôle : $\mathrm{Card}(A \cup B) = 5 + 3 - 1 = 7$.

**B2.**

> a) $[-2\,;5] \cap [1\,;8] = [1\,;5]$ et $[-2\,;5] \cup [1\,;8] = [-2\,;8]$.  
> b) $x < 3$ et $x \geqslant 0$ : $\left[0\,;3\right[$.  
> c) $\left]-\infty\,;0\right[$ (la borne $0$ est dans l’intervalle de départ, donc exclue du complémentaire).  
> d) Aucun réel n’est à la fois $\leqslant -1$ et $\geqslant 2$ : $\varnothing$ ; les intervalles sont disjoints.

**B3.**

> a) Dans le diagramme : $8$ dans l’intersection, $25 - 8 = 17$ seulement football, $18 - 8 = 10$ seulement basket.  
> b) Au moins un sport : $25 + 18 - 8 = 35$. Aucun : $40 - 35 = 5$. Seulement le football : $17$.  
> Contrôle : $17 + 8 + 10 + 5 = 40$.

**B4.**

> a) $A \times B = \{(1\,;x), (1\,;y), (2\,;x), (2\,;y), (3\,;x), (3\,;y)\}$ ; $\mathrm{Card}(A \times B) = 3 \times 2 = 6$.  
> b) Non : la première coordonnée doit appartenir à $A$ ; $(x\,;1)$ appartient à $B \times A$.  
> c) $B \times A = \{(x\,;1), (x\,;2), (x\,;3), (y\,;1), (y\,;2), (y\,;3)\}$ : en général $A \times B \neq B \times A$.

**B5.**

> $\mathrm{Card}(A \cap B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cup B) = 12 + 9 - 17 = 4$.  
> Dans $A$ mais pas dans $B$ : $\mathrm{Card}\left(A \cap \overline{B}\right) = 12 - 4 = 8$.

**C1. (modèle)**

> Une proposition est un énoncé qui est vrai ou faux ; une consigne ou une question n’en est pas une.  
> a) Proposition fausse ($15 = 4 \times 3 + 3$). b) Pas une proposition (consigne). c) Proposition vraie. d) Proposition vraie. e) Pas une proposition (question). f) Proposition fausse ($\pi$ est irrationnel).

**C2.**

> a) Vraie : $3 > 2$ et $3 < 5$. b) Fausse : $3 < 0$ est faux et « $3$ est pair » est faux. c) Vraie : $3 > 2$ suffit. d) Fausse : $3^2 = 9 \neq 6$.

**C3.**

> a) « $x < 2$ ». b) « le triangle n’est pas rectangle ou il n’est pas isocèle ». c) « $n$ est impair et $n$ n’est pas multiple de $3$ ». d) « $x < 1$ ou $x > 4$ ». e) « $x \geqslant -1$ et $x < 2$ », c’est-à-dire $x \in \left[-1\,;2\right[$.

**C4.**

> a) $\left]-1\,;3\right]$. b) $\left]-\infty\,;0\right[ \cup \left]2\,;+\infty\right[$. c) Les deux conditions à la fois : $\left[4\,;+\infty\right[$. d) Au moins une des deux : $\left[1\,;+\infty\right[$.

**C5.**

> a) « Pour tout réel $x$, $x^2 \geqslant 0$. » b) « Il existe un entier $k$ tel que $n = 2k$. » c) « Il existe un réel $x$ tel que $x^2 = x$. » d) « Il existe un entier $k$ tel que $a = 5k$. »

**D1. (modèle)**

> Pour chaque énoncé, on cherche soit une démonstration, soit un contre-exemple.  
> a) Vraie : si $x > 2$, alors $x$ et $2$ sont positifs, et la fonction carré est croissante sur $\left[0\,;+\infty\right[$ (chapitre 12), donc $x^2 > 2^2 = 4$.  
> b) Réciproque : « si $x^2 > 4$, alors $x > 2$ ». Fausse : pour $x = -3$, $x^2 = 9 > 4$ mais $-3 < 2$.  
> c) Contraposée : « si $x^2 \leqslant 4$, alors $x \leqslant 2$ ». Vraie, comme l’implication.

**D2.**

> a) Vraie : les diagonales d’un losange sont perpendiculaires (propriété du losange).  
> b) Réciproque : « si les diagonales d’un quadrilatère sont perpendiculaires, alors c’est un losange ». Fausse : avec $A(0\,;2)$, $B(1\,;0)$, $C(0\,;-1)$, $D(-1\,;0)$, les diagonales $(AC)$ et $(BD)$ sont les axes du repère, donc perpendiculaires, mais $AB = \sqrt{5}$ et $BC = \sqrt{2}$ : $ABCD$ (un « cerf-volant ») n’est pas un losange.

**D3.**

> a) Vraie : $2x + 1 = 7 \Leftrightarrow 2x = 6 \Leftrightarrow x = 3$. b) Fausse : $x = -2$ vérifie $x^2 = 4$. c) Fausse : $x = -4$ vérifie $x^2 = 16 > 9$ mais pas $x > 3$. d) Vraie : un produit $x \times x$ est nul si et seulement si $x = 0$.

**D4.**

> a) $x = 2 \Rightarrow x^2 = 4$ (pas l’inverse : $-2$). b) $ABCD$ rectangle $\Leftarrow$ $ABCD$ carré. c) $n$ pair $\Leftrightarrow$ $n + 1$ impair. d) $x < 1 \Rightarrow x < 2$ (pas l’inverse : $1{,}5$).

**D5.**

> a) Vraie : identité remarquable, valable pour tout $x$. b) Vraie : $x = 1$ convient ($1^2 = 1$). c) Fausse : pour tout entier $n$, $2n + 1 = 2n + 1$ est impair. d) Vraie : $x + 1 - x = 1 > 0$ pour tout $x$.

**E1. (modèle)**

> Une proposition « pour tout » est fausse dès qu’**une** valeur la met en défaut.  
> Pour $x = 0$, $x^2 = 0$, et $0 > 0$ est faux. La proposition est fausse (la proposition vraie est « pour tout réel $x$, $x^2 \geqslant 0$ »).

**E2.**

> a) $a = -3$, $b = 1$ : $a < b$ mais $a^2 = 9 > 1 = b^2$.  
> b) $a = b = 1$ : $\sqrt{1 + 1} = \sqrt{2}$, alors que $\sqrt{1} + \sqrt{1} = 2$, et $\sqrt{2} \neq 2$ car $2^2 = 4 \neq 2$.  
> c) $9 = 3 \times 3$ est impair mais n’est pas premier.

**E3.**

> $\sqrt{2}$ est irrationnel, et $-\sqrt{2}$ aussi (si $-\sqrt{2} = \dfrac{p}{q}$, alors $\sqrt{2} = \dfrac{-p}{q}$ serait rationnel). Leur somme $\sqrt{2} + \left(-\sqrt{2}\right) = 0$ est rationnelle.

**E4.**

> Pour $n = 40$ : $40^2 + 40 + 41 = 40 \times (40 + 1) + 41 = 40 \times 41 + 41 = 41 \times 41$. Ce nombre est divisible par $41$, il n’est pas premier. Six exemples ne prouvaient rien ; un seul contre-exemple suffit à réfuter.

**F1. (modèle)**

> On factorise, puis on sépare selon la parité de $n$ ; les deux cas couvrent tous les entiers.  
> $n^2 + 3n = n(n + 3)$.  
> Cas 1 : $n$ pair, $n = 2k$ ($k$ entier). Alors $n(n + 3) = 2 \times [k(n + 3)]$ est pair.  
> Cas 2 : $n$ impair, $n = 2k + 1$. Alors $n + 3 = 2k + 4 = 2(k + 2)$ et $n(n + 3) = 2 \times [n(k + 2)]$ est pair.  
> Dans tous les cas, $n^2 + 3n$ est pair.

**F2.**

> Supposons qu’il existe un plus grand entier naturel $N$. Alors $N + 1$ est un entier naturel et $N + 1 > N$ : $N$ n’est pas le plus grand, contradiction. Il n’existe donc pas de plus grand entier naturel.

**F3.**

> La contraposée de « si $3n + 1$ est pair, alors $n$ est impair » est « si $n$ est pair, alors $3n + 1$ est impair ».  
> Si $n = 2k$, alors $3n + 1 = 6k + 1 = 2 \times 3k + 1$, qui est impair. La contraposée est vraie, donc l’implication aussi.

**F4.**

> Cas 1 : $n = 3q$. $n^2 = 9q^2 = 3 \times 3q^2$ : reste $0$.  
> Cas 2 : $n = 3q + 1$. $n^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$ : reste $1$.  
> Cas 3 : $n = 3q + 2$. $n^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$ : reste $1$.  
> Tout entier est dans l’un des trois cas : le reste est toujours $0$ ou $1$ (jamais $2$).

### Exercices atypiques

**H1. (modèle)**

> Le contraire de « strictement plus grand que $2$ » contient la valeur $2$ elle-même. La négation de $x > 2$ est $x \leqslant 2$. Pour $x = 2$, la proposition $x > 2$ est fausse, et $x < 2$ aussi : ce n’est donc pas sa négation.

**H2.**

> Une implication vraie peut avoir une réciproque fausse. Ici, $x = -3$ vérifie $x^2 = 9$ sans vérifier $x = 3$ : la réciproque est fausse. Seule la **contraposée** a toujours la même valeur que l’implication.

**H3.**

> Première erreur : des exemples, même nombreux, ne démontrent pas une proposition « pour tout ». Seconde erreur : l’élève a sauté $n = 3$, qui est un contre-exemple : $2^3 + 1 = 9 = 3 \times 3$ n’est pas premier.

**H4.**

> $2$ est un élément : $2 \in \mathbb{N}$. $\{1, 2\}$ est un ensemble : $\{1, 2\} \subset \mathbb{N}$. $\varnothing$ est un ensemble, inclus dans tout ensemble : $\varnothing \subset \{1, 2\}$ (et $\varnothing \notin \{1, 2\}$, dont les éléments sont $1$ et $2$).

**I1. (modèle)**

> a) Vrai : pour être faux, il faudrait un élément de $\varnothing$ qui ne soit pas dans $A$ ; or $\varnothing$ n’a aucun élément.  
> b) Vrai : un élément de $A$ et de $B$ est, en particulier, dans $A$ ou dans $B$.  
> c) Vrai : les éléments de $A$ sont déjà dans $B$, la réunion n’ajoute rien.  
> d) Vrai : tout élément de $E$ est dans $A$ ou n’y est pas.

**I2.**

> Si le disque $A$ est à l’intérieur du disque $B$, tout ce qui est hors de $B$ est aussi hors de $A$ : $\overline{B} \subset \overline{A}$ ; et inversement. En logique : « $x \in A \Rightarrow x \in B$ » a pour contraposée « $x \notin B \Rightarrow x \notin A$ » ; l’inclusion $A \subset B$ et l’inclusion $\overline{B} \subset \overline{A}$ traduisent une implication et sa contraposée.

**I3.**

> Au sens mathématique, « fromage ou dessert » est vrai si le client prend les deux. Au sens courant du menu, c’est un « ou » **exclusif** : l’un ou l’autre, pas les deux. « Exactement l’un des deux » s’écrit : « (fromage et non dessert) ou (dessert et non fromage) ».

**I4.**

> $A \cup B$ est la réunion de trois parties disjointes : $A \cap \overline{B}$ (seulement $A$), $A \cap B$ (les deux), $\overline{A} \cap B$ (seulement $B$). Donc $\mathrm{Card}(A \cup B) = \mathrm{Card}\left(A \cap \overline{B}\right) + \mathrm{Card}(A \cap B) + \mathrm{Card}\left(\overline{A} \cap B\right)$.  
> Or $\mathrm{Card}(A) = \mathrm{Card}\left(A \cap \overline{B}\right) + \mathrm{Card}(A \cap B)$ et $\mathrm{Card}(B) = \mathrm{Card}\left(\overline{A} \cap B\right) + \mathrm{Card}(A \cap B)$. En ajoutant : $\mathrm{Card}(A) + \mathrm{Card}(B) = \mathrm{Card}(A \cup B) + \mathrm{Card}(A \cap B)$, d’où la formule.

**I5.**

> a) $6 \times 6 = 36$ couples. b) $4 \times 10 = 40$ codes ($\mathrm{Card}(L \times C) = \mathrm{Card}(L) \times \mathrm{Card}(C)$). c) $4 \times 10 \times 10 = 400$ codes.

**J1. (modèle)**

> On suppose le contraire, puis on cherche une propriété (ici, être multiple de $3$) qui serait à la fois vraie et fausse.  
> Supposons qu’il existe des entiers $a$ et $b$ tels que $6a + 9b = 100$. Alors $100 = 3(2a + 3b)$ serait un multiple de $3$. Or $100 = 3 \times 33 + 1$ n’est pas un multiple de $3$ : contradiction. De tels entiers n’existent donc pas.

**J2.**

> Cas 1 : Arthur est un chevalier. Il dit la vérité, donc Arthur est un fripon : contradiction. Ce cas est impossible.  
> Cas 2 : Arthur est un fripon. Il ment, donc « nous sommes deux fripons » est faux : au moins l’un des deux n’est pas un fripon. Comme Arthur en est un, Bertrand est un chevalier.  
> Conclusion : Arthur est un fripon et Bertrand un chevalier.

**J3.**

> Supposons que les $13$ personnes soient nées toutes à des mois différents. Il faudrait alors $13$ mois différents, alors qu’une année n’en compte que $12$ : contradiction. Donc deux personnes au moins sont nées le même mois (c’est le « principe des tiroirs »).

**J4.**

> a) $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$. Cas $n = 3q$ : le facteur $n$ est multiple de $3$. Cas $n = 3q + 1$ : le facteur $n - 1 = 3q$ l’est. Cas $n = 3q + 2$ : le facteur $n + 1 = 3(q + 1)$ l’est. Dans tous les cas, le produit est un multiple de $3$.  
> b) C’est le cas $n = 2026$ de la propriété démontrée pour **tout** entier $n$.

**K1. (modèle)**

> On traduit chaque morceau : `or` est « ou », `and` est « et », `not x == 5` est « $x \neq 5$ ».  
> a) La fonction renvoie `True` lorsque ($x < -2$ ou $x > 3$) et $x \neq 5$ : $\left]-\infty\,;-2\right[ \cup \left]3\,;5\right[ \cup \left]5\,;+\infty\right[$.  
> b) `test(0)` renvoie `False` ($0$ n’est ni $< -2$ ni $> 3$) ; `test(4)` renvoie `True` ; `test(5)` renvoie `False` (la condition `not x == 5` est fausse).

**K2.**

> Exemple de réciproque fausse : « si $ABCD$ est un carré, alors $ABCD$ est un losange » (un losange non carré la met en défaut) ; contraposée : « si $ABCD$ n’est pas un losange, alors ce n’est pas un carré ».  
> Exemple de réciproque vraie : « si le triangle $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$ » (Pythagore et sa réciproque) ; contraposée : « si $BC^2 \neq AB^2 + AC^2$, alors $ABC$ n’est pas rectangle en $A$ ». D’autres réponses conviennent.

**K3.**

> $\mathrm{Card}(A \cap B) = 5 + 4 - 7 = 2$ nécessairement. Exemple : $A = \{1, 2, 3, 4, 5\}$ et $B = \{4, 5, 6, 7\}$ : $A \cup B = \{1, \ldots, 7\}$ a bien $7$ éléments.

**K4.**

> Léa : rien de certain ; c’est la réciproque (« félicitations $\Rightarrow$ plus de $16$ ») qui permettrait de conclure, et elle n’est pas donnée.  
> Tom : rien de certain ; quand l’hypothèse « plus de $16$ » est fausse, l’implication ne dit rien.  
> Inès : par contraposée (« pas de félicitations $\Rightarrow$ pas plus de $16$ »), sa moyenne est au plus $16$.

---

## 10. Liens avec les autres chapitres

- **Chapitre 1** (nombres réels) : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$, intervalles, irrationalité de $\sqrt{2}$ par l’absurde.
- **Chapitre 2** (arithmétique) : parité, multiples, disjonction des cas, contraposée.
- **Chapitres 5, 11 et 12** : ensembles de solutions d’équations et d’inéquations, équivalences entre équations, réunions d’intervalles.
- **Chapitres 6 à 8** (géométrie) : réciproques de Pythagore et de Thalès, caractérisations (« si et seulement si »).
- **Chapitres 15 et 16** : $A \cap B$, $A \cup B$, $\overline{A}$, $\mathrm{Card}$, produit cartésien des issues ; $P_A(B) \neq P_B(A)$ rappelle qu’une implication n’est pas sa réciproque.
- **Chapitre 18** (Python) : booléens, `and`, `or`, `not`, conditions.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Appartenance, inclusion | élément : $\in$ ; ensemble : $\subset$ | $2 \in \mathbb{N}$, $\{2\} \subset \mathbb{N}$ | série A |
| Intersection, réunion | « et », « ou » ; droite graduée | $[-1\,;4] \cap \left]2\,;6\right] = \left]2\,;4\right]$ | série B |
| Cardinal d’une réunion | $\mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$ | $18 + 12 - 5 = 25$ | B3, B5 |
| Nier | « et » $\leftrightarrow$ « ou » ; $>$ devient $\leqslant$ | non($x > 3$) : $x \leqslant 3$ | série C |
| Réciproque, contraposée | $Q \Rightarrow P$ ; non $Q \Rightarrow$ non $P$ | $x^2 = 9 \Rightarrow x = 3$ : faux | série D |
| Réfuter | un contre-exemple | $x = 0{,}5$ : $x^2 < x$ | série E |
| Démontrer | cas, absurde, contraposée | $n(n + 1)$ pair | série F, J |

**Pièges à éviter :** écrire $\subset$ pour un élément ou $\in$ pour un ensemble ; nier $x > a$ par $x < a$ ; nier « et » par « et » ; croire qu’une implication vraie a une réciproque vraie ; prouver un « pour tout » avec des exemples ; inverser les crochets dans un complémentaire ; oublier que $(a\,;b) \neq (b\,;a)$.

---

*Version v0.1 — chapitre 17 du compendium seconde (27 novembre 2026), chapitre de référence rédigé sur le modèle du pilote 01 : 8 exemples guidés, 1 justification (implication et contraposée), 2 démonstrations rédigées (disjonction des cas, absurde), 1 exemple Python (booléens), 1 approfondissement (paradoxes du menteur et de Russell), 5 figures SVG (générateur `outils/figures/gen-17-ensembles.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-17.py`. Le programme n’impose ni démonstration ni algorithme dans cette partie transversale ; les symboles $\forall$ et $\exists$, hors programme, ne sont pas utilisés.*
