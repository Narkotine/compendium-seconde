# Probabilités et probabilités conditionnelles

> Compendium seconde — chapitre 16, partie « Statistiques et probabilités » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une probabilité est un **modèle** choisi pour une expérience aléatoire ; on le relie à la réalité par la loi des grands nombres, et l’on calcule la probabilité d’un évènement **sachant** qu’un autre est réalisé, dans un tableau croisé ou sur un arbre pondéré, sans confondre $P_A(B)$ et $P_B(A)$.

À la fin de ce chapitre, je sais :

1. Décrire un modèle probabiliste (univers, loi) et calculer des probabilités, notamment en situation d’équiprobabilité.
2. Énoncer la loi des grands nombres (version vulgarisée) et l’observer par une simulation en Python.
3. Calculer une probabilité conditionnelle à partir d’un tableau croisé d’effectifs ou d’un arbre.
4. Construire un arbre pondéré à partir d’un énoncé, interpréter ses branches et calculer la probabilité d’un chemin par produit.
5. Distinguer $P(A \cap B)$, $P_A(B)$ et $P_B(A)$, notamment pour les tests de dépistage (faux positifs, faux négatifs, sensibilité, spécificité).

> **Prérequis.** Collège : expérience aléatoire, issue, probabilité, équiprobabilité. Chapitre 15 : tableau croisé, fréquences conditionnelles. Chapitre 17 (référence) : ensembles, intersection, réunion, complémentaire.

---

## 1. Modèle probabiliste

*Rappel.* Une **expérience aléatoire** a plusieurs résultats possibles, les **issues**, et l’on ne peut pas prévoir lequel se produira. L’ensemble des issues est l’**univers**, noté $\Omega$. Un **évènement** est une partie de $\Omega$.

> **Définitions.** Soit $\Omega = \{x_1, x_2, \ldots, x_n\}$ un univers fini.
> - Une **loi de probabilité** sur $\Omega$ associe à chaque issue $x_i$ un nombre $p_i \geqslant 0$, avec $p_1 + p_2 + \cdots + p_n = 1$.
> - La **probabilité** d’un évènement $A$, notée $P(A)$, est la somme des probabilités des issues qui le réalisent.
> - Si toutes les issues ont la même probabilité $\dfrac{1}{n}$, on parle d’**équiprobabilité**, et alors
> $$P(A) = \frac{\mathrm{Card}(A)}{\mathrm{Card}(\Omega)} = \frac{\text{nombre d’issues favorables}}{\text{nombre d’issues possibles}}.$$

> **Propriétés.** Pour tous évènements $A$ et $B$ :
> - $0 \leqslant P(A) \leqslant 1$, $P(\varnothing) = 0$, $P(\Omega) = 1$ ;
> - $P\left(\overline{A}\right) = 1 - P(A)$, où $\overline{A}$ est l’évènement contraire de $A$ ;
> - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

> **Modèle et réalité.** Une loi de probabilité est une **hypothèse** du modèle : elle ne se démontre pas. « Le dé est équilibré » ou « on tire au hasard un élève » sont des hypothèses d’équiprobabilité, qu’il faut **expliciter**. Pour une punaise ou le sexe d’un enfant à la naissance, on construit le modèle à partir de fréquences observées (§ 2).

**Exemple guidé 1.** On lance un dé cubique équilibré. On note $A$ : « le résultat est pair » et $B$ : « le résultat est au moins $5$ ». Calculer $P(A)$, $P(B)$, $P(A \cap B)$, $P(A \cup B)$ et $P\left(\overline{B}\right)$.

**Réflexion.** Le dé est **supposé** équilibré : équiprobabilité sur $\Omega = \{1, 2, 3, 4, 5, 6\}$.

> $A = \{2, 4, 6\}$ : $P(A) = \dfrac{3}{6} = \dfrac{1}{2}$. $B = \{5, 6\}$ : $P(B) = \dfrac{2}{6} = \dfrac{1}{3}$.  
> $A \cap B = \{6\}$ : $P(A \cap B) = \dfrac{1}{6}$.  
> $P(A \cup B) = \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{6} = \dfrac{3 + 2 - 1}{6} = \dfrac{2}{3}$.  
> $P\left(\overline{B}\right) = 1 - \dfrac{1}{3} = \dfrac{2}{3}$.

**Contrôle.** $A \cup B = \{2, 4, 5, 6\}$ compte $4$ issues sur $6$ : $\dfrac{4}{6} = \dfrac{2}{3}$.

> **Erreur fréquente.** Additionner $P(A) + P(B)$ pour $P(A \cup B)$ quand $A$ et $B$ ne sont pas disjoints : l’issue $6$ serait comptée deux fois.

---

## 2. Loi des grands nombres et simulation

> **Loi des grands nombres (version vulgarisée).** On répète $n$ fois, de façon identique et indépendante, une expérience aléatoire, et l’on observe la **fréquence** $f$ d’un évènement $A$. « Lorsque $n$ est grand, sauf exception, la fréquence observée est proche de la probabilité » $P(A)$.

Cela justifie deux usages :
- **contrôler** un modèle : si, sur $6\,000$ lancers, un dé donne $1\,500$ fois le $6$ (fréquence $0{,}25$), l’hypothèse « dé équilibré » est très douteuse ;
- **construire** un modèle : on estime la probabilité qu’une punaise tombe pointe en haut par la fréquence observée sur un grand nombre de lancers.

**Exemple d’algorithme (programme).** On simule $n$ lancers d’un dé équilibré et l’on calcule la fréquence des $6$.

```python
from random import randint

def frequence_six(n):
    compteur = 0
    for i in range(n):
        if randint(1, 6) == 6:
            compteur = compteur + 1
    return compteur / n

for n in [10, 100, 1000, 10000]:
    print(n, frequence_six(n))
```

> `randint(1, 6)` renvoie un entier **au hasard** entre $1$ et $6$, chaque valeur ayant la probabilité $\dfrac{1}{6}$ : c’est le modèle « dé équilibré ». La fonction compte les $6$ obtenus et renvoie leur fréquence. L’affichage **change à chaque exécution** ; on observe que, pour $n = 10$, la fréquence peut être loin de $\dfrac{1}{6} \approx 0{,}167$ (par exemple $0{,}3$ ou $0$), alors que pour $n = 10\,000$, elle est en général très proche ($0{,}16\ldots$ ou $0{,}17\ldots$).

![Simulation de 1 000 lancers d’un dé équilibré : la fréquence des 6, d’abord très irrégulière, se stabilise autour de la probabilité 1/6, environ 0,167, représentée en pointillés](figures/simulation-de.svg)

**Exemple guidé 2.** On a lancé $1\,000$ fois une punaise : elle est tombée $620$ fois pointe en haut. a) Proposer un modèle. b) Sur $10$ nouveaux lancers, peut-on prévoir le nombre de « pointe en haut » ?

> a) Par la loi des grands nombres, on choisit $P(\text{pointe en haut}) \approx 0{,}62$ et $P(\text{pointe en bas}) \approx 0{,}38$. C’est un **modèle**, construit sur des fréquences observées.  
> b) Non : sur $10$ lancers, le nombre observé **fluctue** ; la loi des grands nombres ne dit rien de précis pour un petit nombre d’essais.

> **Erreur fréquente.** Croire que le hasard « compense » : après cinq piles de suite avec une pièce équilibrée, face n’est pas plus probable au lancer suivant ; la probabilité reste $\dfrac{1}{2}$. La fréquence se rapproche de $\dfrac{1}{2}$ parce que les nouveaux lancers « diluent » le début, pas parce qu’ils le corrigent.

---

## 3. Probabilité conditionnelle

> **Définition.** Soient $A$ et $B$ deux évènements, avec $P(A) \neq 0$. La **probabilité de $B$ sachant $A$** est
> $$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
> C’est la probabilité de $B$ quand on sait que $A$ est réalisé : l’univers est « réduit » à $A$.

> **Propriétés.**
> - $P(A \cap B) = P(A) \times P_A(B)$.
> - $P_A(B) + P_A\left(\overline{B}\right) = 1$.
> - En situation d’**équiprobabilité** (tirage au hasard d’un individu dans une population) : $P(A) = \dfrac{\mathrm{Card}(A)}{\mathrm{Card}(\Omega)}$ et $P_A(B) = \dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)}$ : la probabilité conditionnelle est la **fréquence conditionnelle** du chapitre 15.
>
> *Justification du dernier point.* $P_A(B) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{\mathrm{Card}(A \cap B)/\mathrm{Card}(\Omega)}{\mathrm{Card}(A)/\mathrm{Card}(\Omega)} = \dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)}$.

On reprend le tableau du chapitre 15 (données fictives) : $450$ élèves, par niveau et moyen de transport.

| Niveau, transport | Bus | Vélo | À pied | Voiture | Total |
|---|---|---|---|---|---|
| Seconde | $90$ | $30$ | $40$ | $40$ | $200$ |
| Première | $60$ | $30$ | $30$ | $30$ | $150$ |
| Terminale | $30$ | $20$ | $20$ | $30$ | $100$ |
| Total | $180$ | $80$ | $90$ | $100$ | $450$ |

**Exemple guidé 3.** On choisit un élève au hasard (équiprobabilité). On note $S$ : « l’élève est en seconde » et $B$ : « l’élève vient en bus ». Calculer $P(S)$, $P(S \cap B)$, $P_S(B)$ et $P_B(S)$, et traduire chacun par une phrase.

> $P(S) = \dfrac{200}{450} = \dfrac{4}{9}$ : probabilité que l’élève soit en seconde.  
> $P(S \cap B) = \dfrac{90}{450} = \dfrac{1}{5}$ : probabilité qu’il soit en seconde **et** vienne en bus.  
> $P_S(B) = \dfrac{90}{200} = \dfrac{9}{20}$ : **sachant** qu’il est en seconde, probabilité qu’il vienne en bus.  
> $P_B(S) = \dfrac{90}{180} = \dfrac{1}{2}$ : **sachant** qu’il vient en bus, probabilité qu’il soit en seconde.

**Contrôle.** $P(S) \times P_S(B) = \dfrac{4}{9} \times \dfrac{9}{20} = \dfrac{4}{20} = \dfrac{1}{5} = P(S \cap B)$.

**Exemple guidé 4.** On lance un dé équilibré. Sachant que le résultat est pair, quelle est la probabilité qu’il soit au moins $5$ ? Sachant qu’il est au moins $5$, quelle est la probabilité qu’il soit pair ?

> Avec $A = \{2, 4, 6\}$ et $B = \{5, 6\}$ : $P_A(B) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{1/6}{1/2} = \dfrac{1}{3}$ (une issue favorable, $6$, parmi les trois issues paires).  
> $P_B(A) = \dfrac{1/6}{1/3} = \dfrac{1}{2}$ (une issue paire, $6$, parmi $5$ et $6$).

> **Erreur fréquente.** Confondre $P(A \cap B)$ (« $A$ **et** $B$ ») et $P_A(B)$ (« $B$ **sachant** $A$ »). Dans l’exemple guidé 3, $P(S \cap B) = 20$ % mais $P_S(B) = 45$ %.

---

## 4. Arbres pondérés

> **Règles d’un arbre pondéré.**
> 1. Chaque branche porte une probabilité ; les branches issues d’un **même nœud** ont pour somme $1$.
> 2. Les branches du premier niveau portent des probabilités $P(A)$, $P\left(\overline{A}\right)$ ; celles du second niveau portent des probabilités **conditionnelles** : la branche de $A$ vers $B$ porte $P_A(B)$.
> 3. La probabilité d’un **chemin** est le **produit** des probabilités de ses branches : $P(A \cap B) = P(A) \times P_A(B)$ (c’est la définition de $P_A(B)$).

![Arbre pondéré général : au premier niveau les branches A et non A, de probabilités P(A) et P(non A) ; au second niveau, les branches B et non B portent les probabilités conditionnelles sachant A ou sachant non A ; au bout de chaque chemin, la probabilité de l’intersection, produit des poids](figures/arbre-general.svg)

**Exemple guidé 5.** Une urne contient $3$ boules rouges et $2$ bleues. On tire une boule au hasard, on ne la remet pas, puis on en tire une seconde. Construire l’arbre, puis calculer la probabilité de tirer deux rouges, puis une rouge suivie d’une bleue.

**Réflexion.** Au second tirage, il ne reste que $4$ boules, et leur composition dépend du premier tirage : ce sont des probabilités **conditionnelles**.

> Premier tirage : $P(R_1) = \dfrac{3}{5}$, $P(B_1) = \dfrac{2}{5}$. Sachant $R_1$, il reste $2$ rouges et $2$ bleues : $P_{R_1}(R_2) = \dfrac{2}{4}$. Sachant $B_1$, il reste $3$ rouges et $1$ bleue : $P_{B_1}(R_2) = \dfrac{3}{4}$.  
> $P(R_1 \cap R_2) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20} = \dfrac{3}{10}$. $P(R_1 \cap B_2) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{3}{10}$.

![Arbre du tirage sans remise de deux boules dans une urne de 3 rouges et 2 bleues : premier tirage rouge 3/5 ou bleu 2/5 ; après une rouge, rouge 2/4 ou bleue 2/4 ; après une bleue, rouge 3/4 ou bleue 1/4 ; les produits donnent 3/10, 3/10, 3/10 et 1/10](figures/arbre-urne.svg)

**Contrôle.** Les quatre chemins ont pour somme $\dfrac{3 + 3 + 3 + 1}{10} = 1$ : ils décrivent toutes les issues.

**Exemple guidé 6.** Dans une usine, $70$ % des pièces sortent de la machine $M_1$, les autres de $M_2$. $2$ % des pièces de $M_1$ et $5$ % des pièces de $M_2$ sont défectueuses. On prend une pièce au hasard. a) Construire l’arbre. b) Calculer la probabilité que la pièce vienne de $M_1$ et soit défectueuse, puis qu’elle vienne de $M_2$ et soit défectueuse.

**Réflexion.** « $2$ % des pièces de $M_1$ » : la référence est $M_1$, c’est $P_{M_1}(D) = 0{,}02$, une branche du **second** niveau.

> a) Premier niveau : $P(M_1) = 0{,}7$, $P(M_2) = 0{,}3$. Second niveau : $P_{M_1}(D) = 0{,}02$, $P_{M_1}\left(\overline{D}\right) = 0{,}98$ ; $P_{M_2}(D) = 0{,}05$, $P_{M_2}\left(\overline{D}\right) = 0{,}95$.  
> b) $P(M_1 \cap D) = 0{,}7 \times 0{,}02 = 0{,}014$ ; $P(M_2 \cap D) = 0{,}3 \times 0{,}05 = 0{,}015$.

![Arbre de la production : 70 % des pièces viennent de la machine 1 et 30 % de la machine 2 ; 2 % des pièces de la machine 1 et 5 % de celles de la machine 2 sont défectueuses ; P(M1 et D) = 0,014 et P(M2 et D) = 0,015](figures/arbre-usine.svg)

> **Erreur fréquente.** Écrire « $P(M_1 \cap D) = 0{,}02$ ». Le nombre $0{,}02$ est une probabilité **sachant** $M_1$ ; la probabilité du chemin est un produit.

---

## 5. Distinguer $P_A(B)$ et $P_B(A)$ : tests de dépistage

> **Vocabulaire des tests.** On note $M$ : « la personne est malade » et $T$ : « le test est positif ».
> - **Sensibilité** : $P_M(T)$, probabilité qu’un malade soit détecté.
> - **Spécificité** : $P_{\overline{M}}\left(\overline{T}\right)$, probabilité qu’une personne non malade ait un test négatif.
> - **Faux positif** : personne non malade testée positive ($\overline{M} \cap T$). **Faux négatif** : personne malade testée négative ($M \cap \overline{T}$).
> - La question du patient est en général $P_T(M)$ : « mon test est positif, quelle est la probabilité que je sois malade ? ». Ce n’est **pas** la sensibilité.

**Exemple guidé 7.** Une maladie touche $2$ % d’une population (données fictives). Un test a une sensibilité de $95$ % et une spécificité de $90$ %. On raisonne sur $10\,000$ personnes. a) Dresser le tableau croisé des effectifs. b) Une personne est tirée au hasard et son test est positif : quelle est la probabilité qu’elle soit malade ?

**Réflexion.** On passe par les **effectifs** : malades, puis détectés parmi eux ; non-malades, puis faux positifs parmi eux.

> a) Malades : $0{,}02 \times 10\,000 = 200$, dont $0{,}95 \times 200 = 190$ positifs et $10$ faux négatifs. Non malades : $9\,800$, dont $0{,}9 \times 9\,800 = 8\,820$ négatifs et $980$ faux positifs.
>
> | | $T$ (positif) | $\overline{T}$ (négatif) | Total |
> |---|---|---|---|
> | $M$ | $190$ | $10$ | $200$ |
> | $\overline{M}$ | $980$ | $8\,820$ | $9\,800$ |
> | Total | $1\,170$ | $8\,830$ | $10\,000$ |
>
> b) $P_T(M) = \dfrac{190}{1\,170} \approx 0{,}162$ : environ $16$ % seulement, alors que la sensibilité est de $95$ %.

**Contrôle.** Il y a beaucoup plus de faux positifs ($980$) que de vrais positifs ($190$), car les non-malades sont $49$ fois plus nombreux que les malades : $10$ % d’une grande population l’emporte sur $95$ % d’une petite.

> **Erreur fréquente.** Croire que « le test est fiable à $95$ % » signifie « si mon test est positif, je suis malade avec une probabilité de $95$ % ». C’est confondre $P_M(T)$ et $P_T(M)$, l’**inversion du conditionnement**.

*Pour aller plus loin (★★★).* **Le problème des partis** (Pascal et Fermat, 1654). Deux joueurs de même force misent chacun $32$ pistoles ; le premier à gagner $3$ manches emporte les $64$ pistoles. La partie est interrompue alors que A mène $2$ manches à $1$. Comment partager équitablement ? Pascal raisonne sur la suite possible : B ne l’emporte que s’il gagne les **deux** manches suivantes, chemin de probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$ ; dans tous les autres cas, A gagne. A gagne donc avec la probabilité $1 - \dfrac{1}{4} = \dfrac{3}{4}$ : il doit recevoir $\dfrac{3}{4} \times 64 = 48$ pistoles, et B $16$. Cette correspondance est souvent présentée comme la naissance du calcul des probabilités.

*Passerelle vers la première (★★★, hors programme de seconde).* Deux évènements $A$ et $B$ (de probabilités non nulles) sont **indépendants** si savoir que $A$ est réalisé ne change pas la probabilité de $B$ : $P_A(B) = P(B)$, ce qui équivaut à $P(A \cap B) = P(A) \times P(B)$. Avec un dé équilibré, $A$ : « pair » et $C$ : « $1$ ou $2$ » sont indépendants : $P_A(C) = \dfrac{1}{3} = P(C)$. Dans le tableau du § 3, « venir à pied » est indépendant du niveau : $P_S(\text{pied}) = \dfrac{40}{200} = 20$ % $= P(\text{pied})$.

*Passerelle vers la première (★★★, hors programme de seconde).* Une **épreuve de Bernoulli** a deux issues, succès $S$ (probabilité $p$) et échec $E$ ($1 - p$). En répétant $2$ ou $3$ fois la même épreuve de façon **indépendante**, toutes les branches $S$ portent $p$, toutes les branches $E$ portent $1 - p$. Avec $p = 0{,}3$ et deux épreuves : $P(SS) = 0{,}3^2 = 0{,}09$ et $P(SE) = 0{,}3 \times 0{,}7 = 0{,}21$.

![Arbre de deux épreuves de Bernoulli identiques et indépendantes, de succès S et d’échec E : chaque branche S a pour poids p et chaque branche E a pour poids 1 − p ; les chemins donnent p², p(1 − p), (1 − p)p et (1 − p)²](figures/arbre-bernoulli.svg)

*Passerelle vers la première (★★★, hors programme de seconde ; hors attendu de seconde).* Le programme de seconde précise que le calcul de la probabilité d’un évènement à partir de ses probabilités conditionnelles relatives à une partition « n’est pas un attendu ». En première technologique, on **additionne** les chemins qui mènent à un même évènement (formule des probabilités totales) : dans l’usine, $P(D) = 0{,}014 + 0{,}015 = 0{,}029$. Le célèbre **problème de Monty Hall** se traite ainsi : un candidat choisit une porte parmi trois (une seule cache une voiture) ; l’animateur, qui sait où est la voiture, ouvre une autre porte, perdante, et propose de changer. En changeant, on gagne si le premier choix était perdant, soit avec la probabilité $\dfrac{2}{3}$.

---

## 6. Mini-synthèse

> **À retenir.**
> - Une loi de probabilité est une **hypothèse** ; équiprobabilité : $P(A) = \dfrac{\mathrm{Card}(A)}{\mathrm{Card}(\Omega)}$.
> - $P\left(\overline{A}\right) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
> - Loi des grands nombres : pour $n$ grand, sauf exception, fréquence $\approx$ probabilité.
> - $P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ ; tableau : $\dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)}$.
> - Arbre : somme $1$ à chaque nœud ; second niveau $=$ conditionnelles ; chemin $=$ produit.
> - Test : sensibilité $P_M(T)$, spécificité $P_{\overline{M}}\left(\overline{T}\right)$ ; la question du patient est $P_T(M)$.

---
## 7. Exercices types

Sauf mention contraire, les dés et les pièces sont supposés **équilibrés**, et « au hasard » signifie qu’il y a équiprobabilité. Le tableau des $450$ élèves est celui du § 3 (données fictives).

### A. Modèle probabiliste, équiprobabilité (★ → ★★)

**A1.** On lance un dé cubique. On note $C$ : « le résultat est un multiple de $3$ » et $D$ : « le résultat est un nombre premier ». Calculer $P(C)$, $P(D)$, $P(C \cap D)$, $P(C \cup D)$ et $P\left(\overline{D}\right)$.

**A2.** On tire une carte au hasard dans un jeu de $32$ cartes ($4$ couleurs de $8$ cartes, dont un roi par couleur). Calculer la probabilité de tirer : a) un roi ; b) un cœur ; c) le roi de cœur ; d) un roi ou un cœur ; e) une carte qui n’est pas un cœur.

**A3.** Un dé est truqué : les faces $1$ à $5$ ont chacune la probabilité $0{,}12$. a) Quelle est la probabilité de la face $6$ ? b) Calculer la probabilité d’obtenir un résultat pair, puis un résultat au plus égal à $5$.

**A4.** On lance deux pièces, une rouge et une bleue. a) Écrire l’univers. b) Calculer la probabilité d’obtenir au moins un pile, puis exactement un pile.

**A5.** (★★) On lance deux dés, un rouge et un bleu, et l’on fait la somme. a) Combien l’univers des couples de résultats compte-t-il d’issues ? Pourquoi sont-elles équiprobables ? b) Calculer la probabilité d’obtenir une somme égale à $7$, puis au moins égale à $10$, puis égale à $2$.

### B. Loi des grands nombres, simulation (★ → ★★)

**B1.** On lance $10\,000$ fois une pièce $X$ : elle tombe $5\,030$ fois sur pile. On lance $10\,000$ fois une pièce $Y$ : elle tombe $6\,200$ fois sur pile. Que peut-on penser de l’hypothèse « la pièce est équilibrée » pour chacune ?

**B2.** Vrai ou faux ? Justifier.  
a) Si l’on lance $1\,000$ fois une pièce équilibrée, on obtient exactement $500$ piles.  
b) Sur $10$ lancers d’une pièce équilibrée, la fréquence des piles peut valoir $0{,}8$.  
c) Plus on fait de lancers, plus la fréquence observée est, en général, proche de la probabilité.  
d) Après cinq faces de suite, pile est plus probable au lancer suivant.

**B3.** On lit (sans l’exécuter) le programme suivant.

```python
from random import randint

def simulation(n):
    s = 0
    for i in range(n):
        s = s + randint(0, 1)
    return s / n
```

a) Quelle expérience l’instruction `randint(0, 1)` modélise-t-elle, si l’on code pile par $1$ et face par $0$ ? b) Que contient `s` à la fin de la boucle ? c) Quelle valeur approximative attend-on pour `simulation(10000)` ? Peut-on prévoir exactement le résultat ?

**B4.** (★★) On a lancé $3\,600$ fois deux dés et noté la somme. On a obtenu $97$ fois la somme $2$, $612$ fois la somme $7$ et $104$ fois la somme $12$. Calculer ces trois fréquences et les comparer aux probabilités (exercice A5). Le résultat est-il compatible avec le modèle des dés équilibrés ?

### C. Probabilités conditionnelles (★ → ★★)

**C1.** On choisit au hasard un élève du tableau du § 3. On note $T$ : « l’élève est en terminale » et $V$ : « l’élève vient à vélo ». Calculer $P(T)$, $P(V)$, $P(T \cap V)$, $P_T(V)$ et $P_V(T)$.

**C2.** Même tableau. On note $R$ : « l’élève est en première », $W$ : « l’élève vient en voiture », $B$ : « l’élève vient en bus » et $S$ : « l’élève est en seconde ». Calculer $P_R(W)$, $P_W(R)$ et $P_B\left(\overline{S}\right)$, puis traduire chacun par une phrase.

**C3.** Dans un club de $200$ personnes (données fictives), il y a $120$ garçons, dont $30$ portent des lunettes, et $80$ filles, dont $28$ portent des lunettes. On choisit une personne au hasard ; $G$ : « c’est un garçon », $F$ : « c’est une fille », $L$ : « elle porte des lunettes ». a) Dresser le tableau croisé. b) Calculer $P_G(L)$, $P_F(L)$ et $P_L(F)$.

**C4.** On lance un dé. $A$ : « le résultat est au moins $3$ » ; $B$ : « le résultat est pair ». Calculer $P_A(B)$ et $P_B(A)$.

**C5.** (★★) On sait que $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \cap B) = 0{,}1$. Calculer $P_A(B)$, $P_B(A)$ et $P_A\left(\overline{B}\right)$.

### D. Arbres pondérés (★ → ★★)

**D1.** On donne $P(A) = 0{,}3$, $P_A(B) = 0{,}6$ et $P_{\overline{A}}(B) = 0{,}2$. Construire l’arbre pondéré complet, puis calculer les probabilités des quatre chemins.

**D2.** Une urne contient $4$ boules rouges et $6$ blanches. On tire successivement deux boules, **sans remise**. Construire l’arbre, puis calculer la probabilité de tirer deux rouges, deux blanches, puis une rouge suivie d’une blanche.

**D3.** Même urne, mais on **remet** la première boule avant le second tirage. Reprendre les calculs de D2. Qu’est-ce qui change dans l’arbre ?

**D4.** Dans un magasin (données fictives), $60$ % des clients ont une carte de fidélité. $30$ % des clients ayant la carte et $10$ % des autres achètent un article en promotion. On choisit un client au hasard ; $C$ : « il a la carte », $A$ : « il achète un article en promotion ». Construire l’arbre, puis calculer $P(C \cap A)$ et $P\left(\overline{C} \cap A\right)$.

**D5.** (★★) On sait que $P(A) = 0{,}4$, $P(A \cap B) = 0{,}12$ et $P\left(\overline{A} \cap B\right) = 0{,}24$. Construire l’arbre pondéré complet de premier niveau $A$, $\overline{A}$.

### E. Tests de dépistage, $P_A(B)$ et $P_B(A)$ (★ → ★★)

On note $M$ : « la personne est malade » et $T$ : « le test est positif ». Toutes les données sont fictives.

**E1.** Traduire chaque phrase par une égalité utilisant $P$, $P_M$, $P_{\overline{M}}$ ou $P_T$.  
a) « Le test détecte $98$ % des malades. »  
b) « $3$ % des personnes non malades ont un test positif. »  
c) « Parmi les personnes testées positives, $40$ % sont malades. »  
d) « $1$ % de la population est malade et testée négative. »

**E2.** Un test a une sensibilité de $90$ % et une spécificité de $97$ %. a) Traduire ces deux données. b) En déduire $P_M\left(\overline{T}\right)$ et $P_{\overline{M}}(T)$, et dire ce qu’elles représentent.

**E3.** Une maladie touche $10$ % d’une population. Un test a une sensibilité de $80$ % et une spécificité de $90$ %. a) Sur $1\,000$ personnes, dresser le tableau croisé des effectifs ($M$, $\overline{M}$ ; $T$, $\overline{T}$). b) Calculer $P_T(M)$ et $P_{\overline{T}}\left(\overline{M}\right)$.

**E4.** Avec le tableau de E3 : a) combien y a-t-il de faux positifs ? de faux négatifs ? b) Quelle est la proportion de faux positifs parmi les tests positifs ?

**E5.** (★★) On reprend le test de l’exemple guidé 7 (sensibilité $95$ %, spécificité $90$ %), mais dans un groupe à risque où la maladie touche $20$ % des personnes. Sur $10\,000$ personnes, calculer $P_T(M)$ et le comparer au résultat de l’exemple guidé 7. Commenter.

### F. Problèmes (★★)

**F1.** Dans un lycée, $55$ % des élèves sont des filles. $40$ % des filles et $30$ % des garçons prennent le bus. On choisit un élève au hasard. a) Construire l’arbre ($F$, $\overline{F}$, puis $B$, $\overline{B}$). b) Calculer la probabilité que ce soit une fille qui prend le bus, puis un garçon qui prend le bus. c) Calculer $P_F\left(\overline{B}\right)$.

**F2.** Six élèves se portent candidats pour être délégués : $2$ filles et $4$ garçons. On tire au sort deux délégués, l’un après l’autre. Calculer la probabilité que les deux délégués soient des filles, puis que les deux soient des garçons.

**F3.** Un jour donné, il pleut avec la probabilité $0{,}3$. S’il pleut, le bus est en retard avec la probabilité $0{,}4$ ; sinon, avec la probabilité $0{,}1$. Calculer la probabilité qu’il pleuve et que le bus soit en retard, puis qu’il ne pleuve pas et que le bus soit en retard.

**F4.** Une usine (données fictives) a produit $1\,200$ pièces sur la machine $M_1$, dont $24$ défectueuses, et $800$ pièces sur la machine $M_2$, dont $40$ défectueuses. On choisit une pièce au hasard ; $D$ : « elle est défectueuse ». a) Dresser le tableau croisé. b) Calculer $P_{M_1}(D)$ et $P_{M_2}(D)$. c) On constate que la pièce est défectueuse : quelle est la probabilité qu’elle vienne de $M_2$ ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** À la roulette (deux couleurs, rouge et noir, supposées équiprobables, sans le zéro), le rouge est sorti cinq fois de suite. Un joueur affirme : « Le noir a maintenant plus de chances de sortir, la loi des grands nombres va rétablir l’équilibre. » Corriger.

**H2.** Dans l’usine de l’exemple guidé 6, un élève écrit : « $2$ % des pièces de $M_1$ sont défectueuses, donc la probabilité qu’une pièce prise au hasard vienne de $M_1$ et soit défectueuse est $0{,}02$. » Corriger.

**H3.** Un élève construit un arbre avec $P(A) = 0{,}6$, $P\left(\overline{A}\right) = 0{,}3$, $P_A(B) = 0{,}7$ et $P_A\left(\overline{B}\right) = 0{,}4$. Qu’est-ce qui ne va pas ?

**H4.** « Le test de l’exemple guidé 7 a une sensibilité de $95$ %. Mon test est positif : je suis malade avec une probabilité de $95$ %. » Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier ($A$ et $B$ sont des évènements de probabilités non nulles).  
a) $P_A(B) \leqslant 1$.  
b) Pour tous évènements $A$ et $B$, $P_A(B) = P_B(A)$.  
c) $P(A \cap B) \leqslant P(A)$.  
d) $P_A(A) = 1$.

**I2.** (★★) Démontrer que $P_A(B) + P_A\left(\overline{B}\right) = 1$. *Indication : $A \cap B$ et $A \cap \overline{B}$ sont disjoints et leur réunion est $A$.*

**I3.** (★★) a) Démontrer que $P(A) \times P_A(B) = P(B) \times P_B(A)$. b) En déduire $P_B(A)$ lorsque $P(A) = 0{,}2$, $P_A(B) = 0{,}6$ et $P(B) = 0{,}3$.

**I4.** (★★★, passerelle vers la première, hors programme de seconde) On lance un dé. $A$ : « pair » ; $C$ : « $1$ ou $2$ » ; $E$ : « au plus $3$ ». a) Comparer $P_A(C)$ et $P(C)$. b) Comparer $P_A(E)$ et $P(E)$. c) Lesquels de ces évènements sont indépendants de $A$ ?

**I5.** (★★★, passerelle vers la première, hors programme de seconde) On lance trois fois une pièce équilibrée, les lancers étant indépendants. a) Construire l’arbre. b) Calculer la probabilité d’obtenir trois piles. c) Combien de chemins comportent exactement deux piles ? En déduire la probabilité d’obtenir exactement deux piles.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★★) Une maladie touche $4$ % d’une population. Un test a une sensibilité de $90$ % et une spécificité de $95$ %. a) Sur $5\,000$ personnes, dresser le tableau croisé des effectifs. b) Calculer $P_T(M)$. c) Calculer $P_{\overline{T}}\left(\overline{M}\right)$. d) Le test est-il plus utile pour « rassurer » ou pour « diagnostiquer » ?

**J2.** (★★★) À un QCM, chaque question propose $4$ réponses dont une seule est juste. Un élève connaît la réponse à $60$ % des questions ; sinon, il répond au hasard. a) Sur $1\,000$ questions, combien de réponses justes attend-on ? b) La réponse à une question est juste : quelle est la probabilité que l’élève connaissait la réponse ?

**J3.** (★★★) Deux joueurs de même force misent chacun $50$ € ; le premier à gagner $4$ manches emporte les $100$ €. La partie est interrompue alors que A mène $3$ manches à $2$. Comment partager équitablement la mise, selon le raisonnement de Pascal ?

**J4.** (★★★) Problème de Monty Hall (voir la passerelle du § 5). On imagine $300$ parties. a) Dans combien de parties le premier choix du candidat est-il la bonne porte ? b) Dans combien de parties le candidat gagne-t-il s’il change toujours de porte ? s’il ne change jamais ? c) Conclure.

### K. Situations ouvertes et programmation (★★)

**K1.** Écrire une fonction Python `frequence_sept(n)` qui simule $n$ lancers de deux dés et renvoie la fréquence de la somme $7$. Quelle valeur approximative attend-on pour `frequence_sept(100000)` ?

**K2.** Un joueur soupçonne son dé : sur $60$ lancers, il a obtenu $15$ fois le $6$. Peut-on conclure que le dé est truqué ? Que faudrait-il faire pour se faire une idée plus sûre ?

**K3.** Construire un tableau croisé de $100$ individus, avec deux caractères $A$ et $B$, tel que $P_A(B) = 0{,}8$ et $P_B(A) = 0{,}2$ (un individu étant tiré au hasard).

**K4.** Avec un dé, trouver deux évènements $A$ et $B$ tels que $P_A(B) > P(B)$, puis deux évènements tels que $P_A(B) < P(B)$. Interpréter.

---
## 9. Corrigés

### Exercices types

**A1. (modèle)**

> Le dé est supposé équilibré : équiprobabilité sur $\Omega = \{1, 2, 3, 4, 5, 6\}$, et l’on compte les issues favorables.  
> $C = \{3, 6\}$ : $P(C) = \dfrac{2}{6} = \dfrac{1}{3}$. $D = \{2, 3, 5\}$ ($1$ n’est pas premier) : $P(D) = \dfrac{3}{6} = \dfrac{1}{2}$.  
> $C \cap D = \{3\}$ : $P(C \cap D) = \dfrac{1}{6}$.  
> $P(C \cup D) = \dfrac{1}{3} + \dfrac{1}{2} - \dfrac{1}{6} = \dfrac{2 + 3 - 1}{6} = \dfrac{2}{3}$ ; en effet $C \cup D = \{2, 3, 5, 6\}$.  
> $P\left(\overline{D}\right) = 1 - \dfrac{1}{2} = \dfrac{1}{2}$.

**A2.**

> Équiprobabilité sur les $32$ cartes. a) $\dfrac{4}{32} = \dfrac{1}{8}$. b) $\dfrac{8}{32} = \dfrac{1}{4}$. c) $\dfrac{1}{32}$. d) $\dfrac{4}{32} + \dfrac{8}{32} - \dfrac{1}{32} = \dfrac{11}{32}$ (le roi de cœur n’est compté qu’une fois). e) $1 - \dfrac{1}{4} = \dfrac{3}{4}$.

**A3.**

> a) La somme des probabilités des issues vaut $1$ : $P(6) = 1 - 5 \times 0{,}12 = 1 - 0{,}6 = 0{,}4$.  
> b) $P(\text{pair}) = P(2) + P(4) + P(6) = 0{,}12 + 0{,}12 + 0{,}4 = 0{,}64$. « Au plus $5$ » est le contraire de « $6$ » : $1 - 0{,}4 = 0{,}6$. Le modèle n’est **pas** équiprobable : on ne peut pas compter les issues.

**A4.**

> a) En écrivant d’abord la pièce rouge : $\Omega = \{PP, PF, FP, FF\}$, $4$ issues équiprobables.  
> b) « Au moins un pile » est le contraire de $FF$ : $1 - \dfrac{1}{4} = \dfrac{3}{4}$. « Exactement un pile » : $\{PF, FP\}$, soit $\dfrac{2}{4} = \dfrac{1}{2}$.

**A5.**

> a) Un couple (résultat rouge ; résultat bleu) : $6 \times 6 = 36$ issues. Les dés sont équilibrés et se distinguent : chaque couple a la même probabilité $\dfrac{1}{36}$. (Les **sommes** $2$ à $12$, elles, ne sont pas équiprobables.)  
> b) Somme $7$ : $(1 ; 6)$, $(2 ; 5)$, $(3 ; 4)$, $(4 ; 3)$, $(5 ; 2)$, $(6 ; 1)$, soit $\dfrac{6}{36} = \dfrac{1}{6}$.  
> Somme au moins $10$ : $(4 ; 6)$, $(5 ; 5)$, $(6 ; 4)$ (somme $10$), $(5 ; 6)$, $(6 ; 5)$ (somme $11$), $(6 ; 6)$ (somme $12$), soit $\dfrac{6}{36} = \dfrac{1}{6}$.  
> Somme $2$ : seulement $(1 ; 1)$, soit $\dfrac{1}{36}$.

**B1. (modèle)**

> On compare la fréquence observée, sur un grand nombre de lancers, à la probabilité $0{,}5$ du modèle « pièce équilibrée ».  
> Pièce $X$ : $f = \dfrac{5\,030}{10\,000} = 0{,}503$, très proche de $0{,}5$ : rien ne remet en cause l’hypothèse (cela ne la **prouve** pas).  
> Pièce $Y$ : $f = 0{,}62$, très éloignée de $0{,}5$ sur $10\,000$ lancers : d’après la loi des grands nombres, ce serait une « exception » très improbable ; l’hypothèse d’équilibre est très douteuse, et l’on choisirait plutôt le modèle $P(\text{pile}) \approx 0{,}62$.

**B2.**

> a) Faux : la fréquence est **proche** de $0{,}5$, mais le nombre de piles fluctue ($493$, $508$…).  
> b) Vrai : obtenir $8$ piles sur $10$ est possible ; sur peu de lancers, la fréquence peut être loin de $0{,}5$.  
> c) Vrai : c’est la loi des grands nombres (« sauf exception »).  
> d) Faux : les lancers sont indépendants, la pièce n’a pas de mémoire ; la probabilité de pile reste $\dfrac{1}{2}$.

**B3.**

> a) `randint(0, 1)` renvoie $0$ ou $1$, chacun avec la probabilité $\dfrac{1}{2}$ : c’est le lancer d’une pièce équilibrée.  
> b) On ajoute $1$ à chaque pile et $0$ à chaque face : `s` contient le **nombre de piles** sur les $n$ lancers. La fonction renvoie donc la fréquence des piles.  
> c) D’après la loi des grands nombres, on attend une valeur proche de $0{,}5$ (par exemple $0{,}4968$ ou $0{,}5031$). On ne peut pas prévoir le résultat exact : il change à chaque exécution.

**B4.**

> Fréquences : somme $2$ : $\dfrac{97}{3\,600} \approx 0{,}027$ ; somme $7$ : $\dfrac{612}{3\,600} = 0{,}17$ ; somme $12$ : $\dfrac{104}{3\,600} \approx 0{,}029$.  
> Probabilités (A5) : $\dfrac{1}{36} \approx 0{,}028$ ; $\dfrac{1}{6} \approx 0{,}167$ ; $\dfrac{1}{36} \approx 0{,}028$.  
> Les fréquences sont proches des probabilités : les observations sont compatibles avec le modèle des dés équilibrés (elles ne le prouvent pas).

**C1. (modèle)**

> Tirage au hasard : chaque probabilité est un quotient d’effectifs ; pour une probabilité **sachant** $X$, le dénominateur est l’effectif de $X$.  
> $P(T) = \dfrac{100}{450} = \dfrac{2}{9}$ ; $P(V) = \dfrac{80}{450} = \dfrac{8}{45}$ ; $P(T \cap V) = \dfrac{20}{450} = \dfrac{2}{45}$.  
> $P_T(V) = \dfrac{20}{100} = \dfrac{1}{5}$ ; $P_V(T) = \dfrac{20}{80} = \dfrac{1}{4}$.  
> Lien avec la définition : $\dfrac{P(T \cap V)}{P(T)} = \dfrac{2/45}{2/9} = \dfrac{2}{45} \times \dfrac{9}{2} = \dfrac{1}{5}$.

**C2.**

> $P_R(W) = \dfrac{30}{150} = \dfrac{1}{5}$ : sachant que l’élève est en première, probabilité qu’il vienne en voiture.  
> $P_W(R) = \dfrac{30}{100} = \dfrac{3}{10}$ : sachant qu’il vient en voiture, probabilité qu’il soit en première.  
> $P_B\left(\overline{S}\right) = \dfrac{60 + 30}{180} = \dfrac{1}{2}$ : sachant qu’il vient en bus, probabilité qu’il ne soit pas en seconde (c’est aussi $1 - P_B(S) = 1 - \dfrac{1}{2}$).

**C3.**

> a)
>
> | | $L$ | $\overline{L}$ | Total |
> |---|---|---|---|
> | $G$ | $30$ | $90$ | $120$ |
> | $F$ | $28$ | $52$ | $80$ |
> | Total | $58$ | $142$ | $200$ |
>
> b) $P_G(L) = \dfrac{30}{120} = \dfrac{1}{4}$ ; $P_F(L) = \dfrac{28}{80} = \dfrac{7}{20} = 0{,}35$ ; $P_L(F) = \dfrac{28}{58} = \dfrac{14}{29} \approx 0{,}483$.  
> Les filles portent plus souvent des lunettes ($35$ % contre $25$ %), et pourtant moins de la moitié des porteurs de lunettes sont des filles : il y a moins de filles dans le club.

**C4.**

> $A = \{3, 4, 5, 6\}$, $B = \{2, 4, 6\}$, $A \cap B = \{4, 6\}$.  
> $P_A(B) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{2/6}{4/6} = \dfrac{1}{2}$ (deux issues paires parmi quatre). $P_B(A) = \dfrac{2/6}{3/6} = \dfrac{2}{3}$.

**C5.**

> $P_A(B) = \dfrac{0{,}1}{0{,}4} = 0{,}25$ ; $P_B(A) = \dfrac{0{,}1}{0{,}5} = 0{,}2$ ; $P_A\left(\overline{B}\right) = 1 - 0{,}25 = 0{,}75$.

**D1. (modèle)**

> On complète chaque nœud pour que la somme des branches vaille $1$, puis on multiplie le long de chaque chemin.  
> Premier niveau : $P(A) = 0{,}3$, $P\left(\overline{A}\right) = 0{,}7$. Après $A$ : $P_A(B) = 0{,}6$, $P_A\left(\overline{B}\right) = 0{,}4$. Après $\overline{A}$ : $P_{\overline{A}}(B) = 0{,}2$, $P_{\overline{A}}\left(\overline{B}\right) = 0{,}8$.  
> $P(A \cap B) = 0{,}3 \times 0{,}6 = 0{,}18$ ; $P\left(A \cap \overline{B}\right) = 0{,}3 \times 0{,}4 = 0{,}12$ ;  
> $P\left(\overline{A} \cap B\right) = 0{,}7 \times 0{,}2 = 0{,}14$ ; $P\left(\overline{A} \cap \overline{B}\right) = 0{,}7 \times 0{,}8 = 0{,}56$.  
> Contrôle : $0{,}18 + 0{,}12 + 0{,}14 + 0{,}56 = 1$.

**D2.**

> Premier tirage : $P(R_1) = \dfrac{4}{10}$, $P(W_1) = \dfrac{6}{10}$ ($W$ : blanche). Sachant $R_1$ : $3$ rouges et $6$ blanches restent ; sachant $W_1$ : $4$ rouges et $5$ blanches.  
> $P(R_1 \cap R_2) = \dfrac{4}{10} \times \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$ ; $P(W_1 \cap W_2) = \dfrac{6}{10} \times \dfrac{5}{9} = \dfrac{30}{90} = \dfrac{1}{3}$ ; $P(R_1 \cap W_2) = \dfrac{4}{10} \times \dfrac{6}{9} = \dfrac{24}{90} = \dfrac{4}{15}$.

**D3.**

> Avec remise, l’urne est la même au second tirage : les branches du second niveau portent $\dfrac{4}{10}$ et $\dfrac{6}{10}$, **quel que soit** le premier tirage.  
> $P(R_1 \cap R_2) = 0{,}4^2 = 0{,}16$ ; $P(W_1 \cap W_2) = 0{,}6^2 = 0{,}36$ ; $P(R_1 \cap W_2) = 0{,}4 \times 0{,}6 = 0{,}24$.

**D4.**

> Premier niveau : $P(C) = 0{,}6$, $P\left(\overline{C}\right) = 0{,}4$. Second niveau : $P_C(A) = 0{,}3$, $P_{\overline{C}}(A) = 0{,}1$ (et $0{,}7$, $0{,}9$ pour $\overline{A}$).  
> $P(C \cap A) = 0{,}6 \times 0{,}3 = 0{,}18$ ; $P\left(\overline{C} \cap A\right) = 0{,}4 \times 0{,}1 = 0{,}04$.

**D5.**

> On « remonte » l’arbre avec $P_A(B) = \dfrac{P(A \cap B)}{P(A)}$.  
> $P_A(B) = \dfrac{0{,}12}{0{,}4} = 0{,}3$, donc $P_A\left(\overline{B}\right) = 0{,}7$. $P\left(\overline{A}\right) = 0{,}6$, $P_{\overline{A}}(B) = \dfrac{0{,}24}{0{,}6} = 0{,}4$, donc $P_{\overline{A}}\left(\overline{B}\right) = 0{,}6$.

**E1. (modèle)**

> On repère le groupe de référence (« des malades », « parmi les positifs ») : il devient l’indice. Sans groupe de référence, c’est une probabilité d’intersection ou une probabilité simple.  
> a) $P_M(T) = 0{,}98$. b) $P_{\overline{M}}(T) = 0{,}03$. c) $P_T(M) = 0{,}4$. d) $P\left(M \cap \overline{T}\right) = 0{,}01$.

**E2.**

> a) Sensibilité : $P_M(T) = 0{,}9$ ; spécificité : $P_{\overline{M}}\left(\overline{T}\right) = 0{,}97$.  
> b) $P_M\left(\overline{T}\right) = 1 - 0{,}9 = 0{,}1$ : proportion de **faux négatifs** parmi les malades. $P_{\overline{M}}(T) = 1 - 0{,}97 = 0{,}03$ : proportion de **faux positifs** parmi les non-malades.

**E3.**

> a) Malades : $100$, dont $0{,}8 \times 100 = 80$ positifs et $20$ négatifs. Non malades : $900$, dont $0{,}9 \times 900 = 810$ négatifs et $90$ positifs.
>
> | | $T$ | $\overline{T}$ | Total |
> |---|---|---|---|
> | $M$ | $80$ | $20$ | $100$ |
> | $\overline{M}$ | $90$ | $810$ | $900$ |
> | Total | $170$ | $830$ | $1\,000$ |
>
> b) $P_T(M) = \dfrac{80}{170} = \dfrac{8}{17} \approx 0{,}471$ ; $P_{\overline{T}}\left(\overline{M}\right) = \dfrac{810}{830} = \dfrac{81}{83} \approx 0{,}976$.

**E4.**

> a) Faux positifs ($\overline{M} \cap T$) : $90$ ; faux négatifs ($M \cap \overline{T}$) : $20$.  
> b) $\dfrac{90}{170} = \dfrac{9}{17} \approx 52{,}9$ % : plus de la moitié des tests positifs sont des faux positifs.

**E5.**

> Malades : $2\,000$, dont $0{,}95 \times 2\,000 = 1\,900$ positifs. Non malades : $8\,000$, dont $0{,}1 \times 8\,000 = 800$ faux positifs. Positifs : $2\,700$.  
> $P_T(M) = \dfrac{1\,900}{2\,700} = \dfrac{19}{27} \approx 0{,}704$, contre $\approx 0{,}162$ dans l’exemple guidé 7.  
> Le test est le même, mais $P_T(M)$ dépend fortement de la proportion de malades dans le groupe testé : c’est pourquoi on dépiste en priorité les groupes à risque.

**F1. (modèle)**

> On repère les données « parmi les filles », « parmi les garçons » : ce sont les branches du second niveau.  
> a) $P(F) = 0{,}55$, $P\left(\overline{F}\right) = 0{,}45$ ; $P_F(B) = 0{,}4$, $P_F\left(\overline{B}\right) = 0{,}6$ ; $P_{\overline{F}}(B) = 0{,}3$, $P_{\overline{F}}\left(\overline{B}\right) = 0{,}7$.  
> b) $P(F \cap B) = 0{,}55 \times 0{,}4 = 0{,}22$ ; $P\left(\overline{F} \cap B\right) = 0{,}45 \times 0{,}3 = 0{,}135$.  
> c) $P_F\left(\overline{B}\right) = 1 - 0{,}4 = 0{,}6$ (lu sur l’arbre).

**F2.**

> Tirage sans remise. Deux filles : $\dfrac{2}{6} \times \dfrac{1}{5} = \dfrac{2}{30} = \dfrac{1}{15}$. Deux garçons : $\dfrac{4}{6} \times \dfrac{3}{5} = \dfrac{12}{30} = \dfrac{2}{5}$.

**F3.**

> Arbre : pluie $0{,}3$, pas de pluie $0{,}7$ ; puis retard $0{,}4$ ou $0{,}1$.  
> $P(\text{pluie} \cap \text{retard}) = 0{,}3 \times 0{,}4 = 0{,}12$ ; $P(\overline{\text{pluie}} \cap \text{retard}) = 0{,}7 \times 0{,}1 = 0{,}07$.

**F4.**

> a)
>
> | | $D$ | $\overline{D}$ | Total |
> |---|---|---|---|
> | $M_1$ | $24$ | $1\,176$ | $1\,200$ |
> | $M_2$ | $40$ | $760$ | $800$ |
> | Total | $64$ | $1\,936$ | $2\,000$ |
>
> b) $P_{M_1}(D) = \dfrac{24}{1\,200} = 0{,}02$ ; $P_{M_2}(D) = \dfrac{40}{800} = 0{,}05$.  
> c) $P_D(M_2) = \dfrac{40}{64} = \dfrac{5}{8} = 0{,}625$ : bien que $M_2$ produise moins de pièces, elle fournit la majorité des pièces défectueuses.

### Exercices atypiques

**H1. (modèle)**

> C’est l’erreur du joueur. Les tirages sont indépendants : la roulette n’a pas de mémoire, et le noir garde la probabilité $\dfrac{1}{2}$. La loi des grands nombres ne « compense » rien : elle dit que, sur un très grand nombre de tirages, les cinq premiers rouges pèsent de moins en moins dans la fréquence.

**H2.**

> $0{,}02$ est $P_{M_1}(D)$, une probabilité **sachant** $M_1$. La probabilité demandée est celle d’un chemin : $P(M_1 \cap D) = P(M_1) \times P_{M_1}(D) = 0{,}7 \times 0{,}02 = 0{,}014$.

**H3.**

> Les branches issues d’un même nœud doivent avoir pour somme $1$. Or $0{,}6 + 0{,}3 = 0{,}9$ et $0{,}7 + 0{,}4 = 1{,}1$. Si $P(A) = 0{,}6$ et $P_A(B) = 0{,}7$ sont exactes, il faut $P\left(\overline{A}\right) = 0{,}4$ et $P_A\left(\overline{B}\right) = 0{,}3$.

**H4.**

> La sensibilité est $P_M(T) = 0{,}95$ ; la question posée porte sur $P_T(M)$, qui est différente (inversion du conditionnement). Dans l’exemple guidé 7, $P_T(M) = \dfrac{190}{1\,170} \approx 16$ % seulement, car les faux positifs ($980$) sont plus nombreux que les vrais positifs ($190$).

**I1. (modèle)**

> a) Vrai : $A \cap B$ est inclus dans $A$, donc $P(A \cap B) \leqslant P(A)$ et $P_A(B) = \dfrac{P(A \cap B)}{P(A)} \leqslant 1$.  
> b) Faux : contre-exemple de l’exemple guidé 4, $P_A(B) = \dfrac{1}{3}$ et $P_B(A) = \dfrac{1}{2}$.  
> c) Vrai : $A \cap B$ est inclus dans $A$ (chaque issue de $A \cap B$ est une issue de $A$).  
> d) Vrai : $P_A(A) = \dfrac{P(A \cap A)}{P(A)} = \dfrac{P(A)}{P(A)} = 1$ ; sachant que $A$ est réalisé, $A$ est certain.

**I2.**

> $A \cap B$ et $A \cap \overline{B}$ sont disjoints (une issue ne peut pas être à la fois dans $B$ et hors de $B$) et leur réunion est $A$. Donc $P(A \cap B) + P\left(A \cap \overline{B}\right) = P(A)$.  
> En divisant par $P(A) \neq 0$ : $\dfrac{P(A \cap B)}{P(A)} + \dfrac{P\left(A \cap \overline{B}\right)}{P(A)} = 1$, c’est-à-dire $P_A(B) + P_A\left(\overline{B}\right) = 1$. C’est la règle « somme $1$ » à un nœud du second niveau de l’arbre.

**I3.**

> a) Par définition, $P(A) \times P_A(B) = P(A \cap B)$ et $P(B) \times P_B(A) = P(B \cap A)$. Or $A \cap B = B \cap A$, d’où l’égalité.  
> b) $P_B(A) = \dfrac{P(A) \times P_A(B)}{P(B)} = \dfrac{0{,}2 \times 0{,}6}{0{,}3} = \dfrac{0{,}12}{0{,}3} = 0{,}4$.

**I4.**

> a) $P(C) = \dfrac{2}{6} = \dfrac{1}{3}$ ; $A \cap C = \{2\}$, $P_A(C) = \dfrac{1/6}{1/2} = \dfrac{1}{3}$ : égales.  
> b) $P(E) = \dfrac{3}{6} = \dfrac{1}{2}$ ; $A \cap E = \{2\}$, $P_A(E) = \dfrac{1}{3}$ : différentes.  
> c) $C$ est indépendant de $A$ (savoir que le résultat est pair ne change pas la probabilité de $C$) ; $E$ ne l’est pas.

**I5.**

> a) Arbre à trois niveaux, chaque nœud ayant deux branches $P$ et $F$ de poids $\dfrac{1}{2}$ : $8$ chemins.  
> b) $P(PPP) = \left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$.  
> c) Trois chemins : $PPF$, $PFP$, $FPP$, chacun de probabilité $\dfrac{1}{8}$, soit $\dfrac{3}{8}$ (la somme des chemins relève de la première).

**J1. (modèle)**

> On traduit les pourcentages en effectifs, en partant de la proportion de malades.  
> a) Malades : $0{,}04 \times 5\,000 = 200$, dont $0{,}9 \times 200 = 180$ positifs et $20$ négatifs. Non malades : $4\,800$, dont $0{,}95 \times 4\,800 = 4\,560$ négatifs et $240$ positifs.
>
> | | $T$ | $\overline{T}$ | Total |
> |---|---|---|---|
> | $M$ | $180$ | $20$ | $200$ |
> | $\overline{M}$ | $240$ | $4\,560$ | $4\,800$ |
> | Total | $420$ | $4\,580$ | $5\,000$ |
>
> b) $P_T(M) = \dfrac{180}{420} = \dfrac{3}{7} \approx 42{,}9$ %.  
> c) $P_{\overline{T}}\left(\overline{M}\right) = \dfrac{4\,560}{4\,580} = \dfrac{228}{229} \approx 99{,}6$ %.  
> d) Un test négatif est très fiable (rassurer) ; un test positif ne suffit pas à diagnostiquer, il faut un second examen.

**J2.**

> a) Questions connues : $600$, toutes justes. Questions inconnues : $400$, dont $\dfrac{1}{4} \times 400 = 100$ justes. Réponses justes : $700$.  
> b) $P_{\text{juste}}(\text{connue}) = \dfrac{600}{700} = \dfrac{6}{7} \approx 0{,}857$.

**J3.**

> B ne gagne que s’il remporte les **deux** manches suivantes : $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$. Dans tous les autres cas, A gagne : probabilité $1 - \dfrac{1}{4} = \dfrac{3}{4}$.  
> Partage équitable : A reçoit $\dfrac{3}{4} \times 100 = 75$ € et B reçoit $25$ €.

**J4.**

> a) Le premier choix est fait au hasard parmi trois portes : on attend $100$ parties sur $300$ où il est bon, $200$ où il est mauvais.  
> b) S’il change : quand le premier choix est mauvais, l’animateur ouvre l’autre porte perdante, et la porte restante cache la voiture ; il gagne dans $200$ parties. S’il ne change jamais, il gagne dans les $100$ parties où son premier choix était bon.  
> c) Changer double les chances : environ $\dfrac{2}{3}$ contre $\dfrac{1}{3}$.

**K1. (modèle)**

> On reprend le schéma du compteur du § 2, en tirant deux dés à chaque tour.
>
> ```python
> from random import randint
>
> def frequence_sept(n):
>     compteur = 0
>     for i in range(n):
>         if randint(1, 6) + randint(1, 6) == 7:
>             compteur = compteur + 1
>     return compteur / n
> ```
>
> D’après A5 et la loi des grands nombres, on attend une valeur proche de $\dfrac{1}{6} \approx 0{,}167$ ; le résultat exact change à chaque exécution.

**K2.**

> Fréquence observée : $\dfrac{15}{60} = 0{,}25$, contre $\dfrac{1}{6} \approx 0{,}167$. Mais $60$ lancers, c’est peu : la fréquence fluctue beaucoup (dans l’exemple de simulation du § 2, elle s’écarte nettement de $\dfrac{1}{6}$ pour quelques dizaines de lancers). On ne peut pas conclure. Il faudrait lancer le dé un très grand nombre de fois (plusieurs milliers) : si la fréquence reste nettement au-dessus de $\dfrac{1}{6}$, le dé est très probablement truqué.

**K3.**

> On veut $\dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)} = 0{,}8$ et $\dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(B)} = 0{,}2$ : $B$ doit être $4$ fois plus grand que $A$. Une solution : $\mathrm{Card}(A \cap B) = 16$, $\mathrm{Card}(A) = 20$, $\mathrm{Card}(B) = 80$.
>
> | | $B$ | $\overline{B}$ | Total |
> |---|---|---|---|
> | $A$ | $16$ | $4$ | $20$ |
> | $\overline{A}$ | $64$ | $16$ | $80$ |
> | Total | $80$ | $20$ | $100$ |
>
> $P_A(B) = \dfrac{16}{20} = 0{,}8$ et $P_B(A) = \dfrac{16}{80} = 0{,}2$. (D’autres tableaux conviennent.)

**K4.**

> $A = \{5, 6\}$ et $B = \{6\}$ : $P_A(B) = \dfrac{1}{2} > P(B) = \dfrac{1}{6}$ ; savoir que le résultat est grand **rend** $B$ plus probable.  
> $A = \{1, 2\}$ et $B = \{6\}$ : $P_A(B) = 0 < \dfrac{1}{6}$ ; savoir $A$ rend $B$ impossible.  
> Une information peut augmenter ou diminuer la probabilité d’un évènement ; quand elle ne la change pas, les évènements sont indépendants (exercice I4).

---

## 10. Liens avec les autres chapitres

- **Chapitre 13** (proportions) : pourcentage de pourcentage, $P(A \cap B) = P(A) \times P_A(B)$.
- **Chapitre 14** (statistiques) : fréquences, moyenne pondérée (future espérance).
- **Chapitre 15** (tableaux croisés) : la fréquence conditionnelle $f_A(B)$ devient $P_A(B)$ quand on tire un individu au hasard.
- **Chapitre 17** (ensembles et logique) : $A \cap B$, $A \cup B$, $\overline{A}$, réciproque d’une implication (à rapprocher de $P_A(B) \neq P_B(A)$).
- **Chapitre 18** (Python) : `randint`, compteur dans une boucle, simulation.

### Et en première ?

- **Automatismes de 1re** (générale et technologique) : « Calculer des probabilités conditionnelles lorsque les évènements sont présentés sous forme de tableau croisé d’effectifs ou d’arbres pondérés » et « Distinguer $P(A \cap B)$, $P_A(B)$, $P_B(A)$ » : identiques à ce chapitre.
- **1re générale** (« Phénomènes aléatoires ») et **1re technologique** : indépendance ($P_B(A) = P(A)$), répétition d’épreuves de Bernoulli identiques et indépendantes (arbre, $n \leqslant 4$), simulation (passerelles du § 5).
- **1re technologique** : formule des probabilités totales (somme de chemins, hors attendu de seconde), variables aléatoires et espérance, fluctuation d’échantillonnage.
- **Épreuve anticipée** : questions à réponse courte sur les arbres et les tableaux, sans calculatrice.
- Référence : `COMPARAISON-PREMIERE.md` et `sources/`.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Calculer en équiprobabilité | favorables $\div$ possibles | somme $7$ avec deux dés : $\dfrac{6}{36}$ | série A |
| Utiliser la loi des grands nombres | $n$ grand : fréquence $\approx$ probabilité | $5\,030$ piles sur $10\,000$ : compatible | série B |
| Probabilité conditionnelle | $\dfrac{P(A \cap B)}{P(A)}$ ; tableau : case $\div$ total de $A$ | $P_S(B) = \dfrac{90}{200}$ | série C |
| Construire un arbre | somme $1$ par nœud ; second niveau conditionnel | $P_{M_1}(D) = 0{,}02$ | série D |
| Probabilité d’un chemin | produit des branches | $0{,}7 \times 0{,}02 = 0{,}014$ | D, F |
| Inverser le conditionnement | revenir aux effectifs | $P_T(M) = \dfrac{190}{1\,170}$ | série E, J1 |

**Pièges à éviter :** confondre $P(A \cap B)$, $P_A(B)$ et $P_B(A)$ ; prendre une probabilité de branche pour celle d’un chemin ; oublier que les branches d’un nœud ont pour somme $1$ ; croire que le hasard « compense » ; conclure sur un petit nombre d’essais ; additionner $P(A) + P(B)$ quand $A$ et $B$ ne sont pas disjoints.

---

*Version v0.1 — chapitre 16 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 1 exemple d’algorithme du programme (simulation et stabilisation des fréquences), 1 approfondissement (problème des partis), 3 passerelles vers la première, rubrique « Et en première ? », 5 figures SVG (générateur `outils/figures/gen-16-probabilites.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-16.py`. Les données des tests et des enquêtes sont fictives, choisies pour des calculs exacts. Conformément au programme, le calcul d’une probabilité par somme des chemins (probabilités totales) n’est pas un attendu : il n’apparaît que dans une passerelle signalée et dans le corrigé de l’exercice passerelle I5 ; J3 passe par l’évènement contraire et J4 par les effectifs.*
