# Statistiques à une variable

> Compendium seconde — chapitre 14, partie « Statistiques et probabilités » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** pour résumer une série statistique, on donne un indicateur de **position** (moyenne ou médiane) **et** un indicateur de **dispersion** (écart type ou écart interquartile) ; on choisit le couple adapté, on sait le calculer sur des données brutes, des effectifs ou des classes, et l’on s’en sert pour comparer deux séries.

À la fin de ce chapitre, je sais :

1. Calculer une moyenne, y compris pondérée, et utiliser la linéarité de la moyenne.
2. Déterminer médiane et quartiles, tracer et lire une boîte à moustaches.
3. Calculer et interpréter un écart type ; lire une fonction Python qui renvoie une moyenne et un écart type.
4. Prévoir l’effet de l’ajout ou de la suppression d’une valeur sur la moyenne et la médiane.
5. Pour des données regroupées en classes de même amplitude : histogramme, polygone des fréquences cumulées, moyenne, classe médiane et estimation de la médiane.
6. Comparer deux séries à l’aide des couples (moyenne ; écart type) ou (médiane ; écart interquartile).

> **Prérequis.** Collège : moyenne, médiane, quartiles, étendue, diagrammes. Chapitre 2 : racines carrées. Chapitre 13 : proportions, fréquences en pourcentage.

---

## 1. Moyenne, médiane, quartiles

*Vocabulaire.* Une **série statistique** est la liste des valeurs d’un **caractère** (note, taille, durée…) relevées sur une **population** de $N$ individus. Si la valeur $x_i$ apparaît $n_i$ fois, $n_i$ est son **effectif** et $f_i = \dfrac{n_i}{N}$ sa **fréquence**.

> **Définition (moyenne).** La moyenne d’une série de valeurs $x_1, \ldots, x_p$ d’effectifs $n_1, \ldots, n_p$ (avec $N = n_1 + \cdots + n_p$) est
> $$\overline{x} = \frac{n_1 x_1 + n_2 x_2 + \cdots + n_p x_p}{N} = f_1 x_1 + f_2 x_2 + \cdots + f_p x_p.$$
> Avec des **coefficients** à la place des effectifs, on parle de **moyenne pondérée**.

**Exemple guidé 1.** Un élève a obtenu $12$ (coefficient $2$), $15$ (coefficient $3$) et $9$ (coefficient $1$). Calculer sa moyenne.

**Réflexion.** Chaque note compte autant de fois que son coefficient ; on divise par la **somme des coefficients**.

> $\overline{x} = \dfrac{2 \times 12 + 3 \times 15 + 1 \times 9}{2 + 3 + 1} = \dfrac{24 + 45 + 9}{6} = \dfrac{78}{6} = 13$.

**Contrôle.** $13$ est entre la plus petite note ($9$) et la plus grande ($15$), plus proche de $15$, la note la plus lourde.

> **Propriété (linéarité de la moyenne).** Si l’on transforme chaque valeur $x_i$ en $a x_i + b$, la moyenne devient $a\overline{x} + b$.
>
> *Justification.* $\dfrac{\sum n_i(a x_i + b)}{N} = a \dfrac{\sum n_i x_i}{N} + b \dfrac{\sum n_i}{N} = a\overline{x} + b$.

**Exemple guidé 2.** a) La température moyenne d’une semaine est $15$ °C. Quelle est-elle en °F, sachant que $F = 1{,}8\,C + 32$ ? b) Un professeur ajoute $2$ points à toutes les copies d’une classe de moyenne $9{,}5$. Nouvelle moyenne ?

> a) $1{,}8 \times 15 + 32 = 27 + 32 = 59$ °F, sans reconvertir chaque jour.  
> b) $9{,}5 + 2 = 11{,}5$.

> **Définitions (médiane, quartiles).** Les valeurs étant **rangées dans l’ordre croissant** :
> - la **médiane** $Me$ partage la série en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales. Si $N$ est impair, c’est la valeur de rang $\dfrac{N + 1}{2}$ ; si $N$ est pair, on prend la moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$ ;
> - le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu’au moins $25$ % des valeurs lui soient inférieures ou égales : c’est la valeur de rang $\dfrac{N}{4}$ arrondi à l’entier **supérieur** ;
> - le **troisième quartile** $Q_3$ est la plus petite valeur telle qu’au moins $75$ % des valeurs lui soient inférieures ou égales : rang $\dfrac{3N}{4}$ arrondi à l’entier supérieur.

**Exemple guidé 3.** Voici $13$ durées, en minutes : $3$, $5$, $6$, $7$, $8$, $8$, $9$, $10$, $11$, $12$, $14$, $15$, $20$. Déterminer la médiane et les quartiles, puis tracer la boîte à moustaches.

**Réflexion.** La série est déjà rangée ; on calcule les **rangs**.

> $N = 13$ est impair : $Me$ est la valeur de rang $7$, soit $Me = 9$.  
> $\dfrac{13}{4} = 3{,}25$ : $Q_1$ est la valeur de rang $4$, $Q_1 = 7$. $\dfrac{3 \times 13}{4} = 9{,}75$ : $Q_3$ est la valeur de rang $10$, $Q_3 = 12$.  
> Minimum $3$, maximum $20$.

![Boîte à moustaches de la série de l’exemple guidé 3 : minimum 3, premier quartile 7, médiane 9, troisième quartile 12, maximum 20 ; la boîte va de 7 à 12, les moustaches de 3 à 7 et de 12 à 20](figures/boite-moustaches.svg)

**Contrôle.** Au moins $25$ % des valeurs ($4$ sur $13$, soit environ $31$ %) sont inférieures ou égales à $7$ ; avec $6$ on n’en aurait que $3$, soit environ $23$ %.

> **Erreur fréquente.** Chercher la médiane sans **ranger** les valeurs, ou confondre le **rang** et la **valeur** (« la médiane est $7$ » parce que c’est le rang).

---

## 2. Dispersion : écart type, écart interquartile

> **Définitions.**
> - L’**étendue** est $\max - \min$.
> - L’**écart interquartile** est $Q_3 - Q_1$ : la boîte contient au moins la moitié des valeurs, les plus « centrales ».
> - L’**écart type** $\sigma$ mesure la dispersion des valeurs **autour de la moyenne** : c’est la racine carrée de la moyenne des carrés des écarts à la moyenne,
> $$\sigma = \sqrt{\frac{n_1(x_1 - \overline{x})^2 + n_2(x_2 - \overline{x})^2 + \cdots + n_p(x_p - \overline{x})^2}{N}}.$$
> Il s’exprime dans la même unité que les valeurs ; $\sigma = 0$ si et seulement si toutes les valeurs sont égales.

**Exemple guidé 4.** Calculer l’écart type de la série $2$, $4$, $4$, $4$, $5$, $5$, $7$, $9$.

**Réflexion.** On calcule d’abord la moyenne, puis les écarts, leurs carrés, la moyenne des carrés, et enfin la racine.

> $\overline{x} = \dfrac{2 + 4 \times 3 + 5 \times 2 + 7 + 9}{8} = \dfrac{40}{8} = 5$.  
> Écarts : $-3$ ; $-1$ (trois fois) ; $0$ (deux fois) ; $2$ ; $4$. Carrés : $9$, $1$, $1$, $1$, $0$, $0$, $4$, $16$, de somme $32$.  
> Moyenne des carrés : $\dfrac{32}{8} = 4$. Écart type : $\sigma = \sqrt{4} = 2$.

![Série 2, 4, 4, 4, 5, 5, 7, 9 représentée par des points sur un axe : la moyenne vaut 5 ; les écarts à la moyenne vont de −3 à +4 ; la moyenne des carrés des écarts vaut 4, l’écart type vaut 2](figures/ecarts-moyenne.svg)

**Contrôle.** La somme des écarts est nulle : $-3 - 3 + 0 + 2 + 4 = 0$. C’est toujours le cas ; c’est pourquoi on élève les écarts au carré avant d’en faire la moyenne.

> **Propriété.** Si l’on transforme chaque valeur $x_i$ en $x_i + b$, l’écart type ne change pas ; en $a x_i$ avec $a > 0$, il est multiplié par $a$.

> **Erreur fréquente.** Diviser par $N - 1$, oublier la racine carrée (on obtient la **variance**, ici $4$), ou oublier les effectifs $n_i$ devant les carrés.

**Exemple d’algorithme (programme).** La fonction suivante, à lire et à comprendre, renvoie la moyenne et l’écart type d’une liste de valeurs. Aucune connaissance sur les listes n’est exigée : `for x in L` parcourt les valeurs une par une, `len(L)` est le nombre de valeurs.

```python
from math import sqrt

def moyenne_ecart_type(L):
    N = len(L)
    s = 0
    for x in L:
        s = s + x
    m = s / N
    q = 0
    for x in L:
        q = q + (x - m) ** 2
    return m, sqrt(q / N)

print(moyenne_ecart_type([2, 4, 4, 4, 5, 5, 7, 9]))
```

> La première boucle cumule la somme des valeurs ($40$), d’où `m` $= 5{,}0$. La seconde cumule les carrés des écarts ($32$) ; `q / N` vaut $4{,}0$ et sa racine $2{,}0$. Le programme affiche `(5.0, 2.0)`.

---

## 3. Ajouter ou supprimer une valeur

> **Propriété.** Si une série de $N$ valeurs a pour moyenne $\overline{x}$, sa **somme** est $N\overline{x}$.
> - En ajoutant une valeur $a$, la nouvelle moyenne est $\dfrac{N\overline{x} + a}{N + 1}$ ; elle augmente si $a > \overline{x}$, diminue si $a < \overline{x}$.
> - La **médiane** dépend seulement du rang des valeurs : une valeur extrême ajoutée ou modifiée la déplace peu. On dit que la médiane est **robuste**, la moyenne **sensible** aux valeurs extrêmes.

**Exemple guidé 5.** Cinq salariés gagnent $1\,500$ €, $1\,600$ €, $1\,700$ €, $1\,800$ € et $1\,900$ € par mois. Le directeur, qui gagne $9\,700$ €, est ajouté à la série. Comparer moyenne et médiane avant et après.

**Réflexion.** On passe par la somme pour la moyenne, par les rangs pour la médiane.

> Avant : somme $8\,500$, moyenne $1\,700$ € ; médiane (rang $3$) $1\,700$ €.  
> Après : somme $8\,500 + 9\,700 = 18\,200$, moyenne $\dfrac{18\,200}{6} \approx 3\,033$ € ; médiane : moyenne des valeurs de rangs $3$ et $4$, $\dfrac{1\,700 + 1\,800}{2} = 1\,750$ €.

**Contrôle.** Avec ce seul ajout, cinq salariés sur six gagnent moins que la moyenne : la moyenne ne représente plus bien le « salaire typique », la médiane si.

> **Erreur fréquente.** Recalculer une nouvelle moyenne en faisant la moyenne de l’ancienne moyenne et de la nouvelle valeur : $\dfrac{1\,700 + 9\,700}{2} = 5\,700$ €. Les $5$ anciennes valeurs pèsent $5$ fois plus que la nouvelle.

---

## 4. Données regroupées en classes

Quand le caractère est **continu** (durée, taille…), on regroupe les valeurs en **classes** $[a\,;b[$ de **même amplitude** $b - a$.

**Exemple guidé 6.** On a relevé la durée du trajet domicile-lycée de $50$ élèves.

| Durée (min) | $[0\,;10[$ | $[10\,;20[$ | $[20\,;30[$ | $[30\,;40[$ | $[40\,;50[$ |
|---|---|---|---|---|---|
| Effectif | $8$ | $12$ | $15$ | $10$ | $5$ |

a) Représenter la série par un histogramme. b) Estimer la durée moyenne. c) Construire le polygone des fréquences cumulées croissantes. d) Déterminer la classe médiane et estimer la médiane.

**Réflexion.** Les classes ont la même amplitude : la hauteur des rectangles peut être l’effectif. Pour la moyenne, faute de connaître les valeurs, on suppose la répartition **uniforme** dans chaque classe : chaque classe est représentée par son **centre**.

![Histogramme des durées de trajet de 50 élèves, classes de même amplitude 10 minutes : 8 élèves de 0 à 10 min, 12 de 10 à 20, 15 de 20 à 30, 10 de 30 à 40, 5 de 40 à 50](figures/histogramme-trajets.svg)

> b) Centres : $5$, $15$, $25$, $35$, $45$.  
> $\overline{x} \approx \dfrac{8 \times 5 + 12 \times 15 + 15 \times 25 + 10 \times 35 + 5 \times 45}{50} = \dfrac{40 + 180 + 375 + 350 + 225}{50} = \dfrac{1\,170}{50} = 23{,}4$ min.  
> c) Effectifs cumulés : $8$, $20$, $35$, $45$, $50$ ; fréquences cumulées : $16$ %, $40$ %, $70$ %, $90$ %, $100$ %. On place les points $(10\,;16)$, $(20\,;40)$… à la **borne supérieure** de chaque classe, à partir de $(0\,;0)$.  
> d) La moitié de l’effectif est $25$ : le $25^{\text{e}}$ élève est dans $[20\,;30[$ (effectif cumulé $20$ avant $20$ min, $35$ avant $30$ min). C’est la **classe médiane**. Si la répartition y est uniforme, on lit sur le segment : $Me \approx 20 + 10 \times \dfrac{50 - 40}{70 - 40} = 20 + \dfrac{10}{3} \approx 23{,}3$ min.

![Polygone des fréquences cumulées croissantes des durées de trajet : il relie les points (0 ; 0 %), (10 ; 16 %), (20 ; 40 %), (30 ; 70 %), (40 ; 90 %), (50 ; 100 %) ; la fréquence 50 % est atteinte vers 23,3 minutes, estimation de la médiane](figures/polygone-cumule.svg)

**Contrôle.** La moyenne estimée ($23{,}4$) et la médiane estimée ($23{,}3$) sont dans la classe médiane : cohérent pour une série peu dissymétrique.

> **Propriété (moyenne d’une série en classes).** Si l’on connaît la **moyenne $m_k$ de chaque classe** et son effectif $n_k$, la moyenne de la série est la moyenne pondérée $\dfrac{\sum n_k m_k}{N}$. Quand on ne connaît que les classes, on remplace $m_k$ par le **centre** : c’est exact si la répartition est uniforme dans chaque classe, et c’est une **estimation** sinon.

> **Erreur fréquente.** Placer les points du polygone des fréquences cumulées au **centre** des classes. La fréquence cumulée $40$ % signifie « $40$ % des élèves ont mis **moins de $20$ min** » : elle se place à la borne supérieure, $20$.

---

## 5. Comparer deux séries

> **Méthode — Comparer deux séries.**
> 1. Choisir un **couple** d’indicateurs : (moyenne ; écart type), ou (médiane ; écart interquartile) si la série a des valeurs extrêmes.
> 2. Comparer les **positions** (qui est « plus haut » ?), puis les **dispersions** (qui est plus « régulier » ?).
> 3. Conclure en une phrase, dans le contexte, sans oublier les nuances (deux séries peuvent avoir la même moyenne et des dispersions très différentes).

**Exemple guidé 7.** Deux classes A et B ont passé le même devoir. Les boîtes à moustaches sont données ci-dessous. Comparer les deux séries.

![Deux boîtes à moustaches sur le même axe : série A de minimum 4, quartiles 8 et 12, médiane 10, maximum 16 ; série B de minimum 2, quartiles 6 et 15, médiane 11, maximum 19 ; la boîte de B est bien plus large](figures/deux-boites.svg)

**Réflexion.** On lit $Me$ et $Q_3 - Q_1$ pour chaque série.

> Position : $Me_A = 10$ et $Me_B = 11$ ; les médianes sont proches, un peu plus élevée en B.  
> Dispersion : $Q_3 - Q_1 = 4$ en A et $9$ en B ; étendues $12$ et $17$. Les notes de B sont beaucoup plus dispersées.  
> Conclusion : niveau médian comparable, mais la classe A est bien plus **homogène** ; en B coexistent de très bonnes et de très faibles copies (au moins un quart des notes de B sont au moins $15$, alors qu’en A la note maximale est $16$ et au moins trois quarts des notes valent au plus $12$).

> **Erreur fréquente.** Conclure « B est meilleure car sa médiane est plus haute » sans regarder la dispersion, ou comparer la moyenne d’une série à la médiane de l’autre.

*Passerelle vers la première (★★★, hors programme de seconde).* Quand on relève **deux** caractères quantitatifs sur chaque individu (heures de révision $x$ et note $y$), on représente la série par un **nuage de points** $(x_i\,;y_i)$. Le **point moyen** est $G\left(\overline{x}\,;\overline{y}\right)$. Pour les cinq élèves $(1\,;8)$, $(2\,;9)$, $(3\,;11)$, $(4\,;12)$, $(5\,;15)$ : $\overline{x} = 3$ et $\overline{y} = \dfrac{55}{5} = 11$, donc $G(3\,;11)$. Une droite d’**ajustement** passe en général par $G$ ; ici $y = 1{,}7x + 5{,}9$ convient, car $1{,}7 \times 3 + 5{,}9 = 11$ (chapitre 8 : un point appartient à une droite si ses coordonnées vérifient l’équation).

*Passerelle vers la première (★★★, hors programme de seconde).* Une droite d’ajustement sert à **interpoler** (estimer une valeur à l’intérieur des données : pour $2{,}5$ h, $1{,}7 \times 2{,}5 + 5{,}9 = 10{,}15$) ou à **extrapoler** (au-delà : pour $10$ h, $22{,}9$). L’extrapolation est ici absurde, puisqu’une note ne dépasse pas $20$ : un modèle n’est valable que dans un domaine, qu’il faut discuter. En première, on étudie ces ajustements affines.

![Nuage de cinq points (heures de révision, note) : (1 ; 8), (2 ; 9), (3 ; 11), (4 ; 12), (5 ; 15) ; le point moyen G(3 ; 11) est marqué d’un carré ; la droite y = 1,7x + 5,9 passe par G et suit le nuage](figures/nuage-point-moyen.svg)

---

## 6. Mini-synthèse

> **À retenir.**
> - Moyenne : $\overline{x} = \dfrac{\sum n_i x_i}{N}$ ; linéarité : $a x + b$ a pour moyenne $a\overline{x} + b$.
> - Médiane et quartiles : ranger, puis travailler sur les **rangs** ($Q_1$ : rang $\dfrac{N}{4}$ arrondi au-dessus).
> - Écart type : racine de la moyenne des carrés des écarts ; insensible à l’ajout d’une constante.
> - Ajout d’une valeur : passer par la **somme** $N\overline{x}$ ; la médiane est robuste, la moyenne sensible.
> - Classes : centres pour la moyenne ; fréquences cumulées aux bornes supérieures ; classe médiane, puis estimation linéaire.
> - Comparer : un indicateur de position **et** un de dispersion.

---
## 7. Exercices types

### A. Moyennes (★ → ★★)

**A1.** Calculer la moyenne de la série $7$, $12$, $9$, $15$, $11$, $6$.

**A2.** Voici les notes d’une classe.

| Note | $8$ | $10$ | $12$ | $15$ |
|---|---|---|---|---|
| Effectif | $3$ | $5$ | $8$ | $4$ |

Calculer la moyenne de la classe.

**A3.** Calculer la moyenne pondérée des notes $14$ (coefficient $4$), $9$ (coefficient $2$), $11$ (coefficient $3$) et $16$ (coefficient $1$).

**A4.** Une série $x$ a pour moyenne $12$. a) Quelle est la moyenne de la série obtenue en remplaçant chaque valeur $x_i$ par $3x_i - 4$ ? b) Des prix ont pour moyenne $40$ € ; ils augmentent tous de $5$ %. Nouvelle moyenne ?

**A5.** (★★) La moyenne de quatre notes vaut $11$ ; les trois premières sont $9$, $12$ et $10$. a) Quelle est la quatrième ? b) Quelle cinquième note faudrait-il obtenir pour que la moyenne des cinq notes soit $12$ ?

### B. Médiane, quartiles, boîtes (★ → ★★)

**B1.** Déterminer la médiane de la série $3$, $8$, $5$, $12$, $9$, $7$, $10$.

**B2.** Déterminer la médiane de la série $14$, $9$, $11$, $16$, $12$, $10$.

**B3.** Déterminer la médiane et les quartiles de la série rangée : $2$, $3$, $5$, $6$, $6$, $7$, $8$, $9$, $10$, $12$, $13$, $15$.

**B4.** Déterminer la médiane et les quartiles de la série de l’exercice A2.

**B5.** (★★) Tracer la boîte à moustaches de la série de B3 ; donner son étendue et son écart interquartile.

### C. Écart type et dispersion (★ → ★★)

**C1.** Calculer la moyenne et l’écart type de la série $3$, $5$, $7$ (valeur exacte, puis arrondi au centième).

**C2.** Que vaut l’écart type de la série $10$, $10$, $10$, $10$ ? Interpréter.

**C3.** Calculer l’écart type de la série suivante (valeur exacte et arrondi au centième).

| Valeur | $1$ | $3$ | $5$ |
|---|---|---|---|
| Effectif | $2$ | $4$ | $2$ |

**C4.** Une série a pour moyenne $8$ et pour écart type $1{,}5$. Donner la moyenne et l’écart type de la série obtenue : a) en ajoutant $3$ à chaque valeur ; b) en multipliant chaque valeur par $2$ ; c) en remplaçant chaque valeur $x_i$ par $2x_i + 3$.

**C5.** (★★) Série : $4$, $5$, $5$, $6$, $6$, $7$, $30$. Calculer l’étendue, les quartiles et l’écart interquartile. Lequel des deux indicateurs de dispersion est le plus influencé par la valeur $30$ ?

### D. Ajouter ou supprimer une valeur (★ → ★★)

**D1.** Cinq valeurs ont pour moyenne $12$. On ajoute la valeur $18$. Quelle est la nouvelle moyenne ?

**D2.** Dix valeurs ont pour moyenne $14$. On supprime la valeur $23$. Quelle est la nouvelle moyenne ?

**D3.** Série : $8$, $9$, $11$, $12$, $15$. a) Moyenne et médiane ? b) On remplace $15$ par $50$ (erreur de saisie). Que deviennent moyenne et médiane ?

**D4.** (★★) Une série de $8$ valeurs a pour moyenne $10$. Quelle valeur faut-il ajouter pour que la moyenne devienne $11$ ?

### E. Données regroupées en classes (★ → ★★)

Les exercices E1, E2, E3 et E5 portent sur les tailles, en cm, des $40$ élèves d’un club.

| Taille (cm) | $[150\,;160[$ | $[160\,;170[$ | $[170\,;180[$ | $[180\,;190[$ |
|---|---|---|---|---|
| Effectif | $6$ | $12$ | $18$ | $4$ |

**E1.** Estimer la taille moyenne, en supposant la répartition uniforme dans chaque classe.

**E2.** Calculer les fréquences cumulées croissantes et construire le polygone des fréquences cumulées.

**E3.** Déterminer la classe médiane, puis estimer la médiane en supposant la répartition uniforme dans cette classe.

**E4.** Dans un autre club, on connaît, pour chaque classe d’âge, l’effectif et l’âge moyen.

| Âge (ans) | $[10\,;20[$ | $[20\,;30[$ | $[30\,;40[$ |
|---|---|---|---|
| Effectif | $15$ | $20$ | $5$ |
| Âge moyen de la classe | $14$ | $24$ | $37$ |

a) Calculer l’âge moyen des membres. b) Quelle estimation aurait-on obtenue avec les centres des classes ? Pourquoi est-ce différent ?

**E5.** (★★) Estimer, à l’aide du polygone de E2, le premier quartile des tailles.

### F. Comparer deux séries (★ → ★★)

**F1.** Au même contrôle, la classe A a une moyenne de $11{,}2$ et un écart type de $2{,}1$ ; la classe B, une moyenne de $11{,}5$ et un écart type de $4{,}8$. Comparer les deux classes.

**F2.** On résume deux séries de notes par (minimum ; $Q_1$ ; médiane ; $Q_3$ ; maximum) : A $= (4\,;8\,;10\,;12\,;16)$ et B $= (2\,;6\,;11\,;15\,;19)$ (figure du § 5). a) Dans quelle série au moins la moitié des notes sont-elles supérieures ou égales à $11$ ? b) Peut-on affirmer qu’au moins un quart des élèves de B ont au moins $15$ ? c) Laquelle est la plus homogène ?

**F3.** Dans une entreprise, le salaire moyen est de $3\,200$ € et le salaire médian de $2\,100$ €. Lequel des deux indicateurs décrit le mieux le salaire « d’un salarié typique » ? Que peut-on dire de la répartition des salaires ?

**F4.** (★★) Deux machines fabriquent des vis dont la longueur doit être comprise entre $49{,}5$ mm et $50{,}5$ mm. Sur un échantillon, la machine 1 donne une moyenne de $50{,}0$ mm et un écart type de $0{,}2$ mm ; la machine 2, une moyenne de $50{,}0$ mm et un écart type de $0{,}6$ mm. Quelle machine est la plus fiable ? Justifier.

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** « La classe 1 ($20$ élèves) a $12$ de moyenne, la classe 2 ($30$ élèves) a $9$. La moyenne des $50$ élèves est $\dfrac{12 + 9}{2} = 10{,}5$. » Corriger.

**H2.** « La médiane de $1$, $3$, $8$, $2$, $7$ est $8$, la valeur du milieu. » Corriger.

**H3.** « On ajoute $2$ points à toutes les notes : l’écart type augmente de $2$. » Corriger.

**H4.** Pour le tableau des tailles (série E), un élève affirme : « La classe médiane est $[170\,;180[$, car c’est la classe qui a le plus grand effectif. » La conclusion est juste, mais le raisonnement est faux : expliquer, avec un contre-exemple.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) La moyenne est toujours comprise entre la plus petite et la plus grande valeur.  
b) La médiane et la moyenne d’une série sont toujours égales.  
c) Si l’écart type d’une série est nul, toutes ses valeurs sont égales.  
d) Au moins la moitié des valeurs d’une série sont comprises entre $Q_1$ et $Q_3$ (au sens large).

**I2.** (★★) Démontrer que si chaque valeur $x_i$ (d’effectif $n_i$) est remplacée par $a x_i + b$, la moyenne devient $a\overline{x} + b$.

**I3.** (★★) Démontrer que la somme des écarts à la moyenne, $n_1(x_1 - \overline{x}) + \cdots + n_p(x_p - \overline{x})$, est nulle.

**I4.** (★★★, passerelle) On relève, pour cinq élèves, le nombre $x$ d’heures de révision et la note $y$ : $(1\,;8)$, $(2\,;9)$, $(3\,;11)$, $(4\,;12)$, $(5\,;15)$. a) Calculer les coordonnées du point moyen $G$. b) Vérifier que la droite $y = 1{,}7x + 5{,}9$ passe par $G$. c) Une autre droite, $y = 2x + 5$, passe-t-elle par $G$ ?

**I5.** (★★★, passerelle) Avec la droite $y = 1{,}7x + 5{,}9$ de I4 : a) estimer la note d’un élève ayant révisé $3{,}5$ h ; b) puis $12$ h. c) Discuter la pertinence de chaque estimation.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Neuf élèves ont obtenu $6$, $8$, $9$, $10$, $12$, $12$, $13$, $15$, $17$. a) Moyenne (arrondie au centième) et médiane ? b) Un dixième élève obtient $4$. Nouvelle moyenne et nouvelle médiane ? c) Lequel des deux indicateurs a le plus varié ?

**J2.** (★★) On a demandé à $20$ familles leur nombre d’enfants.

| Nombre d’enfants | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Effectif | $5$ | $8$ | $5$ | $2$ |

Calculer la moyenne, puis l’écart type (arrondi au centième).

**J3.** (★★) Une entreprise de $40$ salariés a un salaire moyen de $2\,000$ €. Les $10$ cadres ont un salaire moyen de $3\,500$ €. Quel est le salaire moyen des autres salariés ?

**J4.** (★★★) Les notes d’un devoir ont pour moyenne $9$ et pour écart type $4$. Le professeur les transforme par $y = 0{,}75x + 5$. a) Nouvelle moyenne et nouvel écart type ? b) Que deviennent les notes $0$ et $20$ ? c) L’ordre des élèves est-il conservé ? L’écart entre deux élèves ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, qu’affiche le programme du § 2 pour la liste `[3, 5, 7]` ? (On donnera la seconde valeur sous la forme d’une racine.)

**K2.** Sans l’exécuter, qu’affiche ce programme ?

```python
def mediane(L):
    L = sorted(L)
    n = len(L)
    if n % 2 == 1:
        return L[n // 2]
    else:
        return (L[n // 2 - 1] + L[n // 2]) / 2

print(mediane([14, 9, 11, 16, 12, 10]))
print(mediane([3, 8, 5, 12, 9, 7, 10]))
```

On précise que `sorted` range dans l’ordre croissant, que `n // 2` est le quotient entier et que les rangs Python commencent à `0`.

**K3.** Proposer une série de $5$ nombres entiers de moyenne $10$, de médiane $8$ et d’étendue $12$.

**K4.** Proposer une série de $6$ valeurs dont la moyenne est strictement supérieure au troisième quartile. Qu’en conclure sur la moyenne comme résumé de la série ?

---
## 9. Corrigés

### Exercices types

**A1.**

> Somme : $7 + 12 + 9 + 15 + 11 + 6 = 60$ ; $6$ valeurs. $\overline{x} = \dfrac{60}{6} = 10$.

**A2. (modèle)**

> Effectif total : $N = 3 + 5 + 8 + 4 = 20$. Chaque note est multipliée par son effectif :  
> $\overline{x} = \dfrac{3 \times 8 + 5 \times 10 + 8 \times 12 + 4 \times 15}{20} = \dfrac{24 + 50 + 96 + 60}{20} = \dfrac{230}{20} = 11{,}5$.

**A3.**

> $\overline{x} = \dfrac{4 \times 14 + 2 \times 9 + 3 \times 11 + 1 \times 16}{4 + 2 + 3 + 1} = \dfrac{56 + 18 + 33 + 16}{10} = \dfrac{123}{10} = 12{,}3$.

**A4.**

> a) Linéarité : $3 \times 12 - 4 = 32$. b) Chaque prix est multiplié par $1{,}05$ : moyenne $40 \times 1{,}05 = 42$ €.

**A5.**

> a) Somme des quatre notes : $4 \times 11 = 44$ ; la quatrième vaut $44 - (9 + 12 + 10) = 44 - 31 = 13$.  
> b) Il faut une somme de $5 \times 12 = 60$ : la cinquième note doit valoir $60 - 44 = 16$.

**B1. (modèle)**

> On range : $3$, $5$, $7$, $8$, $9$, $10$, $12$. $N = 7$ est impair : la médiane est la valeur de rang $\dfrac{7 + 1}{2} = 4$, soit $Me = 8$.

**B2.**

> Rangée : $9$, $10$, $11$, $12$, $14$, $16$. $N = 6$ est pair : $Me$ est la moyenne des valeurs de rangs $3$ et $4$, $\dfrac{11 + 12}{2} = 11{,}5$.

**B3.**

> $N = 12$. Médiane : moyenne des valeurs de rangs $6$ et $7$, $\dfrac{7 + 8}{2} = 7{,}5$.  
> $\dfrac{12}{4} = 3$ : $Q_1$ est la valeur de rang $3$, $Q_1 = 5$. $\dfrac{3 \times 12}{4} = 9$ : $Q_3$ est la valeur de rang $9$, $Q_3 = 10$.

**B4.**

> $N = 20$ ; effectifs cumulés : $3$ (note $8$), $8$ (note $10$), $16$ (note $12$), $20$ (note $15$).  
> Médiane : valeurs de rangs $10$ et $11$, toutes deux égales à $12$ (rangs $9$ à $16$) : $Me = 12$.  
> $Q_1$ : rang $\dfrac{20}{4} = 5$, note $10$. $Q_3$ : rang $15$, note $12$.

**B5.**

> Boîte de $Q_1 = 5$ à $Q_3 = 10$, trait de la médiane à $7{,}5$, moustaches de $2$ à $5$ et de $10$ à $15$. Étendue : $15 - 2 = 13$. Écart interquartile : $10 - 5 = 5$.

**C1. (modèle)**

> Moyenne : $\dfrac{3 + 5 + 7}{3} = 5$. Écarts : $-2$, $0$, $2$ ; carrés : $4$, $0$, $4$.  
> Moyenne des carrés : $\dfrac{8}{3}$. Écart type : $\sigma = \sqrt{\dfrac{8}{3}} \approx 1{,}63$.

**C2.**

> Moyenne $10$, tous les écarts sont nuls : $\sigma = 0$. Il n’y a aucune dispersion, toutes les valeurs sont égales.

**C3.**

> $N = 8$ ; moyenne $\dfrac{2 \times 1 + 4 \times 3 + 2 \times 5}{8} = \dfrac{24}{8} = 3$.  
> Carrés des écarts : $(1 - 3)^2 = 4$, $0$, $(5 - 3)^2 = 4$, pondérés par les effectifs : $\dfrac{2 \times 4 + 4 \times 0 + 2 \times 4}{8} = 2$. $\sigma = \sqrt{2} \approx 1{,}41$.

**C4.**

> a) Moyenne $11$, écart type inchangé $1{,}5$ (les écarts à la moyenne ne changent pas).  
> b) Moyenne $16$, écart type $3$ (tous les écarts sont doublés).  
> c) Moyenne $2 \times 8 + 3 = 19$, écart type $2 \times 1{,}5 = 3$.

**C5.**

> Étendue : $30 - 4 = 26$. $N = 7$ : $\dfrac{7}{4} = 1{,}75$, $Q_1$ est de rang $2$, $Q_1 = 5$ ; $\dfrac{21}{4} = 5{,}25$, $Q_3$ est de rang $6$, $Q_3 = 7$. Écart interquartile : $2$.  
> L’étendue est très influencée par la valeur $30$ ; l’écart interquartile ne l’est pas (il ne dépend que des valeurs centrales).

**D1. (modèle)**

> On passe par la somme : $5 \times 12 = 60$, puis $60 + 18 = 78$ pour $6$ valeurs. Nouvelle moyenne : $\dfrac{78}{6} = 13$.

**D2.**

> Somme : $10 \times 14 = 140$ ; après suppression : $140 - 23 = 117$ pour $9$ valeurs, moyenne $\dfrac{117}{9} = 13$.

**D3.**

> a) Moyenne $\dfrac{55}{5} = 11$, médiane (rang $3$) $11$.  
> b) Somme $55 - 15 + 50 = 90$, moyenne $18$ ; la série rangée est $8$, $9$, $11$, $12$, $50$ : médiane toujours $11$. La médiane résiste à la valeur aberrante, pas la moyenne.

**D4.**

> Somme actuelle : $8 \times 10 = 80$. Il faut $9 \times 11 = 99$ : on ajoute $99 - 80 = 19$.

**E1. (modèle)**

> Répartition uniforme : chaque classe est représentée par son centre, $155$, $165$, $175$, $185$.  
> $\overline{x} \approx \dfrac{6 \times 155 + 12 \times 165 + 18 \times 175 + 4 \times 185}{40} = \dfrac{930 + 1\,980 + 3\,150 + 740}{40} = \dfrac{6\,800}{40} = 170$ cm.

**E2.**

> Effectifs cumulés : $6$, $18$, $36$, $40$ ; fréquences cumulées croissantes : $15$ %, $45$ %, $90$ %, $100$ %.  
> Points du polygone : $(150\,;0)$, $(160\,;15)$, $(170\,;45)$, $(180\,;90)$, $(190\,;100)$, placés aux bornes supérieures des classes, reliés par des segments.

**E3.**

> La moitié de l’effectif est $20$. Moins de $170$ cm : $18$ élèves ; moins de $180$ cm : $36$. Les élèves de rangs $20$ et $21$ sont dans $[170\,;180[$ : c’est la classe médiane.  
> Sur le segment du polygone entre $(170\,;45)$ et $(180\,;90)$ : $Me \approx 170 + 10 \times \dfrac{50 - 45}{90 - 45} = 170 + \dfrac{10}{9} \approx 171{,}1$ cm.

**E4.**

> a) Moyenne pondérée par les moyennes de classes : $\dfrac{15 \times 14 + 20 \times 24 + 5 \times 37}{40} = \dfrac{210 + 480 + 185}{40} = \dfrac{875}{40} = 21{,}875$ ans.  
> b) Avec les centres : $\dfrac{15 \times 15 + 20 \times 25 + 5 \times 35}{40} = \dfrac{900}{40} = 22{,}5$ ans. La différence vient de ce que les âges ne sont pas répartis uniformément dans les classes (l’âge moyen de la première classe est $14$, pas $15$). Le calcul a) est exact, le calcul b) est une estimation.

**E5.**

> $25$ % est entre $15$ % (à $160$ cm) et $45$ % (à $170$ cm) : $Q_1 \approx 160 + 10 \times \dfrac{25 - 15}{45 - 15} = 160 + \dfrac{10}{3} \approx 163{,}3$ cm.

**F1. (modèle)**

> Position : les moyennes sont très proches ($11{,}2$ et $11{,}5$), un peu plus élevée en B.  
> Dispersion : l’écart type de B ($4{,}8$) est plus du double de celui de A ($2{,}1$).  
> Conclusion : niveau moyen comparable, mais la classe A est bien plus homogène ; en B, les résultats sont très étalés autour de la moyenne.

**F2.**

> a) Dans B, la médiane vaut $11$ : au moins la moitié des notes sont supérieures ou égales à $11$. Dans A, la médiane vaut $10$ : on ne peut pas l’affirmer.  
> b) Oui : $Q_3 = 15$ est la **plus petite** valeur telle qu’au moins $75$ % des notes lui soient inférieures ou égales ; donc strictement moins de $75$ % des notes sont inférieures à $15$, et plus de $25$ % sont supérieures ou égales à $15$.  
> c) A : écart interquartile $4$, étendue $12$ ; B : $9$ et $17$. A est la plus homogène.

**F3.**

> La médiane : au moins la moitié des salariés gagnent au plus $2\,100$ €. La moyenne, bien plus élevée, est tirée vers le haut par quelques très hauts salaires : la répartition est très dissymétrique.

**F4.**

> Les deux machines sont centrées sur $50{,}0$ mm. La tolérance est de $\pm 0{,}5$ mm autour de la moyenne. Pour la machine 1, cela représente $2{,}5$ écarts types ; pour la machine 2, moins d’un écart type. Les vis de la machine 2 sont bien plus dispersées, donc plus souvent hors tolérance : la machine 1 est la plus fiable.

### Exercices atypiques

**H1. (modèle)**

> Les deux classes n’ont pas le même effectif : il faut pondérer. Somme des notes : $20 \times 12 + 30 \times 9 = 240 + 270 = 510$. Moyenne des $50$ élèves : $\dfrac{510}{50} = 10{,}2$.

**H2.**

> Il faut d’abord **ranger** : $1$, $2$, $3$, $7$, $8$. La médiane est la valeur de rang $3$ : $Me = 3$.

**H3.**

> Ajouter $2$ à toutes les notes ajoute $2$ à la moyenne : chaque écart $x_i - \overline{x}$ est inchangé, donc l’écart type aussi. La dispersion n’a pas changé, la série a seulement été « décalée ».

**H4.**

> La classe médiane est celle qui contient la valeur de rang médian ; on la trouve avec les **effectifs cumulés**, pas avec le plus grand effectif (qui donne la classe **modale**). Contre-exemple : effectifs $10$, $4$, $4$, $4$, $8$ pour les classes $[0\,;10[$, …, $[40\,;50[$ ($N = 30$). La classe de plus grand effectif est $[0\,;10[$ ; mais les effectifs cumulés sont $10$, $14$, $18$… : les rangs $15$ et $16$ sont dans $[20\,;30[$, la classe médiane.

**I1. (modèle)**

> a) **Vrai** : en remplaçant chaque valeur par le minimum, la somme diminue, donc $\overline{x} \geqslant \min$ ; de même $\overline{x} \leqslant \max$.  
> b) **Faux** : pour $1$, $2$, $9$, la médiane vaut $2$ et la moyenne $4$.  
> c) **Vrai** : $\sigma = 0$ signifie que la somme des $n_i(x_i - \overline{x})^2$, tous positifs ou nuls, est nulle ; chaque terme est nul, donc chaque $x_i = \overline{x}$.  
> d) **Vrai** : par définition de $Q_1$, moins de $25$ % des valeurs sont strictement inférieures à $Q_1$ ; et au plus $25$ % sont strictement supérieures à $Q_3$. Il en reste au moins $50$ % dans $[Q_1\,;Q_3]$.

**I2.**

> La nouvelle moyenne est $\dfrac{n_1(a x_1 + b) + \cdots + n_p(a x_p + b)}{N} = a \times \dfrac{n_1 x_1 + \cdots + n_p x_p}{N} + b \times \dfrac{n_1 + \cdots + n_p}{N} = a\overline{x} + b \times \dfrac{N}{N} = a\overline{x} + b$.

**I3.**

> $\sum n_i(x_i - \overline{x}) = \sum n_i x_i - \overline{x}\sum n_i = N\overline{x} - \overline{x} \times N = 0$, car $\sum n_i x_i = N\overline{x}$ par définition de la moyenne.

**I4.**

> a) $\overline{x} = \dfrac{1 + 2 + 3 + 4 + 5}{5} = 3$ ; $\overline{y} = \dfrac{8 + 9 + 11 + 12 + 15}{5} = \dfrac{55}{5} = 11$. $G(3\,;11)$.  
> b) $1{,}7 \times 3 + 5{,}9 = 5{,}1 + 5{,}9 = 11$ : $G$ est sur la droite.  
> c) $2 \times 3 + 5 = 11$ : oui, elle passe aussi par $G$. Passer par le point moyen ne suffit donc pas à déterminer une droite d’ajustement ; en première, on apprend à choisir la « meilleure ».

**I5.**

> a) $1{,}7 \times 3{,}5 + 5{,}9 = 5{,}95 + 5{,}9 = 11{,}85$, environ $11{,}9$.  
> b) $1{,}7 \times 12 + 5{,}9 = 20{,}4 + 5{,}9 = 26{,}3$.  
> c) a) est une **interpolation** ($3{,}5$ est dans le domaine observé, de $1$ à $5$ h) : estimation raisonnable. b) est une **extrapolation** loin des données, et le résultat dépasse $20$ : le modèle affine n’est plus valable.

**J1. (modèle)**

> a) Somme : $102$ ; moyenne $\dfrac{102}{9} \approx 11{,}33$. Médiane : rang $5$, $Me = 12$.  
> b) Somme $106$ pour $10$ élèves : moyenne $10{,}6$. Série rangée : $4$, $6$, $8$, $9$, $10$, $12$, $12$, $13$, $15$, $17$ ; médiane : $\dfrac{10 + 12}{2} = 11$.  
> c) La moyenne baisse d’environ $0{,}73$ point, la médiane de $1$ point. Ici, la médiane a plus varié : « robuste » signifie qu’une valeur **extrême** la déplace peu (le $4$ aurait pu être $0$ sans changer la médiane), pas qu’elle ne bouge jamais.

**J2.**

> Moyenne : $\dfrac{5 \times 0 + 8 \times 1 + 5 \times 2 + 2 \times 3}{20} = \dfrac{24}{20} = 1{,}2$.  
> Carrés des écarts : $(0 - 1{,}2)^2 = 1{,}44$ ; $(1 - 1{,}2)^2 = 0{,}04$ ; $(2 - 1{,}2)^2 = 0{,}64$ ; $(3 - 1{,}2)^2 = 3{,}24$.  
> Moyenne pondérée : $\dfrac{5 \times 1{,}44 + 8 \times 0{,}04 + 5 \times 0{,}64 + 2 \times 3{,}24}{20} = \dfrac{7{,}2 + 0{,}32 + 3{,}2 + 6{,}48}{20} = \dfrac{17{,}2}{20} = 0{,}86$. $\sigma = \sqrt{0{,}86} \approx 0{,}93$.

**J3.**

> Masse salariale totale : $40 \times 2\,000 = 80\,000$ €. Cadres : $10 \times 3\,500 = 35\,000$ €. Autres : $80\,000 - 35\,000 = 45\,000$ € pour $30$ salariés, soit $1\,500$ € en moyenne.

**J4.**

> a) Moyenne : $0{,}75 \times 9 + 5 = 11{,}75$. Écart type : $0{,}75 \times 4 = 3$ (le $+5$ ne change pas la dispersion).  
> b) $0 \mapsto 5$ et $20 \mapsto 0{,}75 \times 20 + 5 = 20$ : les notes restent entre $5$ et $20$.  
> c) Oui, l’ordre est conservé ($0{,}75 > 0$ : fonction affine croissante, chapitre 11). L’écart entre deux élèves est multiplié par $0{,}75$.

**K1. (modèle)**

> Somme $15$, `m` $= 5{,}0$. Carrés des écarts : $4 + 0 + 4 = 8$ ; `q / N` $= \dfrac{8}{3}$ ; la fonction renvoie $\sqrt{\dfrac{8}{3}} \approx 1{,}633$ (C1). Affichage : `(5.0, 1.632993161855452)`.

**K2.**

> Première liste : rangée `[9, 10, 11, 12, 14, 16]`, $n = 6$ pair, on renvoie la moyenne de `L[2]` et `L[3]`, soit $\dfrac{11 + 12}{2}$ : affiche `11.5`.  
> Seconde liste : rangée `[3, 5, 7, 8, 9, 10, 12]`, $n = 7$ impair, `L[3]` (quatrième valeur) : affiche `8`.  
> Le décalage de rang (Python compte à partir de $0$) explique `n // 2` au lieu de $\dfrac{n + 1}{2}$.

**K3.**

> Une réponse : $5$, $8$, $8$, $12$, $17$. Médiane (rang $3$) : $8$ ; étendue $17 - 5 = 12$ ; somme $50$, moyenne $10$. Méthode : on fixe la médiane $8$ et deux extrêmes écartés de $12$, puis on ajuste les deux valeurs restantes pour que la somme fasse $50$.

**K4.**

> Une réponse : $1$, $1$, $1$, $1$, $1$, $100$. $Q_3$ : rang $\dfrac{18}{4} = 4{,}5$, arrondi à $5$ : $Q_3 = 1$. Moyenne : $\dfrac{105}{6} = 17{,}5 > Q_3$. Une seule valeur très grande suffit à placer la moyenne au-dessus de plus de trois quarts des valeurs : la moyenne seule peut être un mauvais résumé.

---

## 10. Liens avec les autres chapitres

- **Chapitre 2** (racines carrées) : calcul de l’écart type.
- **Chapitre 8** (droites) : droite d’ajustement passant par le point moyen (passerelles).
- **Chapitre 11** (fonctions affines) : linéarité de la moyenne, transformation affine de notes (J4).
- **Chapitre 13** (proportions) : fréquences, pourcentages, fréquences cumulées.
- **Chapitre 16** (probabilités) : la fréquence observée sur un échantillon et la probabilité ; échantillonnage.
- **Chapitre 18** (Python) : fonctions renvoyant moyenne et écart type, accumulateurs.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Moyenne | $\dfrac{\sum n_i x_i}{N}$ ; linéarité | coefficients $2$, $3$, $1$ : $13$ | série A |
| Médiane, quartiles | ranger ; rangs $\dfrac{N}{4}$, $\dfrac{3N}{4}$ arrondis au-dessus | $13$ valeurs : rangs $4$, $7$, $10$ | série B |
| Écart type | racine de la moyenne des carrés des écarts | $2, 4, 4, 4, 5, 5, 7, 9$ : $\sigma = 2$ | série C |
| Ajout d’une valeur | passer par la somme $N\overline{x}$ | $5$ valeurs de moyenne $12$, $+18$ : $13$ | série D |
| Classes | centres ; fréquences cumulées aux bornes supérieures ; classe médiane | trajets : $\overline{x} \approx 23{,}4$, $Me \approx 23{,}3$ | série E |
| Comparer | position et dispersion | mêmes médianes, écarts interquartiles $4$ et $9$ | série F |

**Pièges à éviter :** faire la moyenne de moyennes sans pondérer ; oublier de ranger ; confondre rang et valeur ; oublier la racine dans l’écart type ; placer les fréquences cumulées au centre des classes ; confondre classe médiane et classe de plus grand effectif ; comparer deux séries sur la seule moyenne.

---

*Version v0.1 — chapitre 14 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, exemple d’algorithme du programme (fonction renvoyant moyenne et écart type, lecture), 2 passerelles vers la première (nuage et point moyen, interpolation et extrapolation), 6 figures SVG (générateur `outils/figures/gen-14-statistiques.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-14.py`. Conventions : quartiles au sens du lycée (plus petite valeur de la série atteignant 25 % ou 75 % des effectifs cumulés), écart type « population » (division par N), classes de même amplitude comme dans le programme.*
