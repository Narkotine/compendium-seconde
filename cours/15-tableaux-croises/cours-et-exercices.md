# Croisement de deux variables qualitatives

> Compendium seconde — chapitre 15, partie « Statistiques et probabilités » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** quand on relève **deux** caractères qualitatifs sur chaque individu, on range les effectifs dans un **tableau croisé** ; on y lit des fréquences **marginales** (sur toute la population) et des fréquences **conditionnelles** (« parmi » une sous-population), en choisissant toujours la bonne **référence**.

À la fin de ce chapitre, je sais :

1. Reconnaître une variable qualitative nominale ou ordinale.
2. Lire et compléter un tableau croisé d’effectifs, par des raisonnements sur les effectifs ou à partir de fréquences conditionnelles.
3. Calculer des fréquences marginales et conditionnelles, et traduire une phrase en « parmi… » en fréquence, et inversement.
4. Lire et commenter des diagrammes en barres groupées ou empilées à $100$ %.
5. Lire un programme Python qui filtre des individus (ET, OU, NON) et qui dresse un tableau croisé.

> **Prérequis.** Chapitre 13 : proportions, pourcentage de pourcentage. Chapitre 17 (référence) : ensembles, intersection, réunion, complémentaire, connecteurs ET, OU, NON.

---

## 1. Variables qualitatives

*Rappel.* Une **population** est un ensemble d’**individus** ; un **caractère** (ou **variable**) est une propriété relevée sur chaque individu. L’**effectif** d’une partie $A$ de la population, noté $\mathrm{Card}(A)$, est son nombre d’éléments ; sa **fréquence** est $f(A) = \dfrac{\mathrm{Card}(A)}{N}$, où $N$ est l’effectif total.

> **Définitions.** Une variable est **qualitative** si ses valeurs, appelées **modalités**, ne sont pas des nombres sur lesquels on calcule.
> - Elle est **nominale** si ses modalités n’ont pas d’ordre naturel : moyen de transport, profession, espèce, département de résidence.
> - Elle est **ordinale** si ses modalités sont naturellement ordonnées : niveau d’étude, degré de satisfaction, mention au baccalauréat.
>
> Une variable **quantitative** prend des valeurs numériques sur lesquelles une moyenne a un sens (âge, taille, nombre d’enfants).

**Exemple guidé 1.** Dans une enquête auprès des élèves d’un lycée, on relève : le niveau (seconde, première, terminale), le moyen de transport principal, le temps de trajet en minutes, le degré d’accord avec la phrase « Mon trajet est fatigant » (pas du tout, plutôt non, plutôt oui, tout à fait). Préciser la nature de chaque variable.

> Niveau : qualitative **ordinale** (seconde avant première avant terminale). Moyen de transport : qualitative **nominale**. Temps de trajet : **quantitative** (chapitre 14). Degré d’accord : qualitative **ordinale**.

> **Erreur fréquente.** Croire qu’une variable codée par des nombres est quantitative : un numéro de département ($75$, $13$…) reste une variable nominale ; faire la moyenne des numéros n’a aucun sens.

---

## 2. Tableau croisé d’effectifs

> **Définition.** Un **tableau croisé d’effectifs** donne, pour chaque couple de modalités (une modalité de chaque variable), l’effectif des individus qui présentent **les deux** modalités à la fois. On ajoute une ligne et une colonne de **totaux** : ce sont les **effectifs marginaux**, et la case en bas à droite est l’effectif total $N$.

Dans tout le chapitre, on utilise l’enquête suivante (données fictives) sur les $450$ élèves d’un lycée.

| Niveau, transport | Bus | Vélo | À pied | Voiture | Total |
|---|---|---|---|---|---|
| Seconde | $90$ | $30$ | $40$ | $40$ | $200$ |
| Première | $60$ | $30$ | $30$ | $30$ | $150$ |
| Terminale | $30$ | $20$ | $20$ | $30$ | $100$ |
| Total | $180$ | $80$ | $90$ | $100$ | $450$ |

On note $S$ l’ensemble des secondes, $B$ celui des élèves venant en bus, $V$ celui des élèves venant à vélo. La case « Seconde, Bus » contient $\mathrm{Card}(S \cap B) = 90$ : les élèves qui sont en seconde **et** viennent en bus.

> **Propriété (lecture avec les ensembles).**
> - $\mathrm{Card}(S \cap B)$ est **une case** du tableau ; $\mathrm{Card}(S)$ et $\mathrm{Card}(B)$ sont des **totaux**.
> - $\mathrm{Card}(\overline{B}) = N - \mathrm{Card}(B)$ : les élèves qui ne viennent **pas** en bus.
> - $\mathrm{Card}(S \cup V) = \mathrm{Card}(S) + \mathrm{Card}(V) - \mathrm{Card}(S \cap V)$ : on retire la case comptée deux fois.

**Exemple guidé 2.** Combien d’élèves : a) sont en terminale et viennent à pied ? b) ne viennent pas en bus ? c) sont en seconde ou viennent à vélo ?

> a) Une case : $20$. b) $450 - 180 = 270$. c) $200 + 80 - 30 = 250$ (les $30$ secondes à vélo sont dans les deux totaux).

> **Méthode — Compléter un tableau croisé.**
> 1. Placer les données dans les cases et les totaux.
> 2. Utiliser que, sur chaque ligne et chaque colonne, la somme des cases est égale au total.
> 3. Avancer case par case en cherchant une ligne ou une colonne où il ne manque **qu’un** nombre.
> 4. **Contrôler** : la somme des totaux de lignes et celle des totaux de colonnes valent toutes deux $N$.

**Exemple guidé 3.** Compléter le tableau.

| | Demi-pensionnaire | Externe | Total |
|---|---|---|---|
| Filles | | $80$ | |
| Garçons | $110$ | | $190$ |
| Total | $240$ | | $400$ |

**Réflexion.** Ligne « Garçons » : il manque une case. Colonne « Demi-pensionnaire » : il manque une case. On commence par là.

> Garçons externes : $190 - 110 = 80$. Filles demi-pensionnaires : $240 - 110 = 130$. Total des filles : $130 + 80 = 210$. Total des externes : $80 + 80 = 160$.

**Contrôle.** Totaux des lignes : $210 + 190 = 400$ ; totaux des colonnes : $240 + 160 = 400$. Si l’un des deux contrôles échouait, une case serait fausse (ou l’énoncé incohérent).

> **Erreur fréquente.** Remplir toutes les cases sans faire le contrôle final. Un tableau croisé a beaucoup de relations entre ses cases : une seule vérification attrape la plupart des erreurs.

---

## 3. Fréquences marginales et conditionnelles

> **Définitions.** Soient $A$ et $B$ deux parties de la population, d’effectif total $N$, avec $\mathrm{Card}(A) \neq 0$.
> - La **fréquence marginale** de $B$ est $f(B) = \dfrac{\mathrm{Card}(B)}{N}$ : on rapporte un **total** à l’effectif total.
> - La **fréquence conditionnelle** de $B$ **parmi** $A$ (ou « sachant $A$ ») est
> $$f_A(B) = \frac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)}.$$
> On rapporte une **case** au **total** de la sous-population $A$.

**Exemple guidé 4.** À partir du tableau du § 2, calculer : a) la fréquence marginale des élèves venant en bus ; b) la fréquence des élèves venant en bus parmi les secondes ; c) la fréquence des secondes parmi les élèves venant en bus. Rédiger une phrase pour chaque résultat.

**Réflexion.** Le mot « parmi » désigne la **référence**, c’est-à-dire le dénominateur.

> a) $f(B) = \dfrac{180}{450} = 0{,}4$ : $40$ % des élèves du lycée viennent en bus.  
> b) $f_S(B) = \dfrac{90}{200} = 0{,}45$ : $45$ % des secondes viennent en bus.  
> c) $f_B(S) = \dfrac{90}{180} = 0{,}5$ : la moitié des élèves venant en bus sont des secondes.

![Le même effectif 90 (secondes venant en bus) rapporté à deux sous-populations : parmi les 200 secondes, il représente 45 % ; parmi les 180 élèves venant en bus, il représente 50 %](figures/parmi-deux-references.svg)

**Contrôle.** b) et c) ont le même numérateur, $90$, mais pas le même dénominateur : il n’y a aucune raison qu’ils soient égaux.

> **Erreur fréquente.** Confondre $f_S(B)$ et $f_B(S)$. « $45$ % des secondes viennent en bus » et « $45$ % des élèves venant en bus sont en seconde » sont deux phrases **différentes** ; la seconde est fausse ici.

> **Propriété.** Pour une sous-population $A$ fixée, les fréquences conditionnelles des différentes modalités de l’autre variable ont pour somme $1$ : elles forment la **répartition** de la variable **dans** $A$. Et $f(A \cap B) = f(A) \times f_A(B)$ (pourcentage de pourcentage, chapitre 13).

**Exemple guidé 5.** Dans une entreprise de $800$ salariés, $35$ % sont des cadres. $40$ % des cadres sont des femmes, ainsi que $55$ % des non-cadres. a) Dresser le tableau croisé des effectifs. b) Quelle est la fréquence des cadres parmi les femmes ?

**Réflexion.** On transforme chaque pourcentage en effectif, en partant du tout, puis on complète.

> a) Cadres : $0{,}35 \times 800 = 280$ ; non-cadres : $520$. Femmes cadres : $0{,}4 \times 280 = 112$ ; hommes cadres : $168$. Femmes non cadres : $0{,}55 \times 520 = 286$ ; hommes non cadres : $234$.
>
> | | Cadres | Non-cadres | Total |
> |---|---|---|---|
> | Femmes | $112$ | $286$ | $398$ |
> | Hommes | $168$ | $234$ | $402$ |
> | Total | $280$ | $520$ | $800$ |
>
> b) $f_{\text{femmes}}(\text{cadres}) = \dfrac{112}{398} \approx 0{,}281$ : environ $28{,}1$ % des femmes sont cadres. Parmi les hommes : $\dfrac{168}{402} \approx 41{,}8$ %.

**Contrôle.** $398 + 402 = 800$ et $280 + 520 = 800$.

---

## 4. Lire les formulations des médias

> **Méthode — Traduire une phrase en fréquence.**
> 1. Repérer la **sous-population de référence** : « parmi les… », « des… », « chez les… ».
> 2. Repérer la **caractéristique** étudiée dans cette sous-population.
> 3. Écrire $f_{\text{référence}}(\text{caractéristique})$ et vérifier que le dénominateur est bien l’effectif de la référence.

**Exemple guidé 6.** Un journal titre : « Un tiers des personnes accidentées à vélo ont moins de $18$ ans. » Un lecteur comprend : « Un tiers des moins de $18$ ans ont un accident de vélo. » Expliquer la différence.

> Le titre donne $f_{\text{accidentés à vélo}}(\text{moins de } 18 \text{ ans}) = \dfrac{1}{3}$ : la référence est l’ensemble des **accidentés**. Le lecteur parle de $f_{\text{moins de } 18 \text{ ans}}(\text{accidentés})$ : la référence est l’ensemble des **jeunes**, bien plus nombreux. Cette fréquence est beaucoup plus petite ; le titre ne permet pas de la calculer, car il ne donne pas le nombre de jeunes.

> **Erreur fréquente.** Comparer des **effectifs** de groupes de tailles différentes. Il y a plus de secondes à vélo ($30$) que de terminales à vélo ($20$), mais la fréquence du vélo est plus faible chez les secondes ($15$ %) que chez les terminales ($20$ %). Pour comparer des groupes, on compare des fréquences **conditionnelles**.

---

## 5. Représenter un croisement

> **Deux diagrammes usuels.**
> - Les **barres groupées** montrent les **effectifs** de chaque case, groupe par groupe : utiles pour lire des effectifs, trompeuses pour comparer des groupes de tailles différentes.
> - Les **barres empilées à $100$ %** montrent, pour chaque groupe, la **répartition** de l’autre variable (fréquences conditionnelles) : chaque barre a la même longueur, $100$ % ; c’est le bon outil pour **comparer des répartitions**.

![Diagramme en barres groupées des effectifs : en seconde 90 bus, 30 vélo, 40 à pied, 40 voiture ; en première 60, 30, 30, 30 ; en terminale 30, 20, 20, 30](figures/barres-groupees-transport.svg)

**Exemple guidé 7.** Construire le diagramme en barres empilées à $100$ % des moyens de transport selon le niveau, puis le commenter.

**Réflexion.** On calcule la répartition dans **chaque ligne** : on divise chaque case par le total de sa ligne.

> Seconde : $\dfrac{90}{200} = 45$ %, $\dfrac{30}{200} = 15$ %, $20$ %, $20$ %. Première : $40$ %, $20$ %, $20$ %, $20$ %. Terminale : $30$ %, $20$ %, $20$ %, $30$ %.

![Diagramme en barres empilées à 100 % : répartition des moyens de transport dans chaque niveau ; en seconde 45 % bus, 15 % vélo, 20 % à pied, 20 % voiture ; en première 40 %, 20 %, 20 %, 20 % ; en terminale 30 %, 20 %, 20 %, 30 %](figures/barres-empilees-transport.svg)

> Commentaire : la part du bus diminue nettement de la seconde ($45$ %) à la terminale ($30$ %), au profit de la voiture ($20$ % puis $30$ %) ; la marche reste stable à $20$ % dans les trois niveaux.

**Contrôle.** Chaque barre totalise $100$ % : $45 + 15 + 20 + 20 = 100$.

---

## 6. Filtrer et croiser avec Python

**Exemples d’algorithme (programme).** Les données d’une enquête sont souvent un **fichier des individus** : une ligne par individu, une colonne par variable. En Python, on peut représenter deux colonnes par deux listes de même longueur ; l’individu numéro `i` a pour niveau `niveau[i]` et pour transport `transport[i]` (les numéros commencent à `0`).

```python
niveau    = ["2de", "1re", "2de", "Tle", "2de", "1re", "Tle", "2de"]
transport = ["bus", "velo", "velo", "bus", "pied", "bus", "voiture", "bus"]

n_et = 0
n_ou = 0
n_non = 0
for i in range(len(niveau)):
    if niveau[i] == "2de" and transport[i] == "bus":
        n_et = n_et + 1
    if niveau[i] == "2de" or transport[i] == "velo":
        n_ou = n_ou + 1
    if not transport[i] == "bus":
        n_non = n_non + 1
print(n_et, n_ou, n_non)
```

> La boucle parcourt les individus $0$ à $7$ et incrémente un **compteur** pour chaque condition vérifiée. Les individus $0$ et $7$ sont en seconde **et** en bus : $2$. Ceux qui sont en seconde **ou** à vélo sont les numéros $0$, $1$, $2$, $4$, $7$ : $5$. Ceux qui ne viennent **pas** en bus sont $1$, $2$, $4$, $6$ : $4$. Affichage : `2 5 4`.

Le second algorithme dresse le tableau croisé, puis calcule une fréquence conditionnelle :

```python
def effectif(niv, tr):
    n = 0
    for i in range(len(niveau)):
        if niveau[i] == niv and transport[i] == tr:
            n = n + 1
    return n

for niv in ["2de", "1re", "Tle"]:
    print(niv, effectif(niv, "bus"), effectif(niv, "velo"), effectif(niv, "pied"), effectif(niv, "voiture"))

n_2de = 0
for i in range(len(niveau)):
    if niveau[i] == "2de":
        n_2de = n_2de + 1
print(effectif("2de", "bus") / n_2de)
```

> `effectif(niv, tr)` compte les individus qui ont **à la fois** le niveau `niv` et le transport `tr` : c’est une case du tableau croisé. Affichage : `2de 2 1 1 0`, `1re 1 1 0 0`, `Tle 1 0 0 1`, puis la fréquence du bus parmi les $4$ secondes, $\dfrac{2}{4}$ : `0.5`.

---

## 7. Mini-synthèse

> **À retenir.**
> - Variable qualitative : **nominale** (pas d’ordre) ou **ordinale** (ordre naturel).
> - Tableau croisé : une case $= \mathrm{Card}(A \cap B)$ ; les totaux $=$ effectifs marginaux ; contrôle : totaux de lignes et de colonnes donnent tous deux $N$.
> - Fréquence marginale : total $\div N$. Fréquence conditionnelle : case $\div$ total de la référence, $f_A(B) = \dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)}$.
> - « Parmi… » désigne le dénominateur ; $f_A(B) \neq f_B(A)$ en général.
> - Comparer des groupes : fréquences conditionnelles, barres empilées à $100$ %.

---
## 8. Exercices types

Sauf mention contraire, les exercices utilisent le tableau des $450$ élèves du § 2 (niveau et moyen de transport).

### A. Variables, lecture d’un tableau (★ → ★★)

**A1.** Préciser la nature de chaque variable (qualitative nominale, qualitative ordinale, quantitative) : couleur des yeux ; mention au baccalauréat ; nombre de frères et sœurs ; catégorie socioprofessionnelle ; degré de satisfaction d’un client ; code postal.

**A2.** Une mairie interroge $1\,200$ habitants sur leur quartier, leur tranche d’âge et leur avis sur un projet de piste cyclable (favorable, sans avis, défavorable). Préciser la population, les individus, l’effectif total et les variables, avec leur nature.

**A3.** Lire dans le tableau du § 2 : a) le nombre de terminales venant à pied ; b) le nombre d’élèves venant à vélo ; c) le nombre d’élèves qui ne sont pas en seconde ; d) le nombre de premières qui ne viennent pas en voiture.

**A4.** (★★) Avec les notations du § 2 ($S$ : secondes ; $B$ : bus ; $V$ : vélo), calculer $\mathrm{Card}(S \cup B)$, $\mathrm{Card}(S \cap \overline{B})$ et $\mathrm{Card}\left(\overline{S} \cap V\right)$, en traduisant chaque ensemble par une phrase.

### B. Compléter un tableau croisé (★ → ★★)

**B1.** Compléter le tableau.

| | Demi-pensionnaire | Externe | Interne | Total |
|---|---|---|---|---|
| Filles | $96$ | | $12$ | $160$ |
| Garçons | | | $18$ | |
| Total | $180$ | | | $300$ |

**B2.** Compléter le tableau des options suivies, selon le niveau.

| | Seconde | Première | Terminale | Total |
|---|---|---|---|---|
| Latin | $20$ | | $10$ | $45$ |
| Section européenne | | $30$ | | $90$ |
| Aucune | $150$ | | | |
| Total | $200$ | $150$ | $100$ | $450$ |

**B3.** Sur $250$ clients d’un magasin, $140$ sont des femmes. $60$ des hommes ont la carte de fidélité, et $175$ clients au total l’ont. Dresser le tableau croisé (sexe, carte de fidélité).

**B4.** (★★) Sur $1\,200$ électeurs, $45$ % ont moins de $40$ ans. Parmi les moins de $40$ ans, $30$ % ont voté pour la proposition A ; parmi les autres, $50$ %. Dresser le tableau croisé des effectifs (âge, vote).

**B5.** (★★) Dans un lycée de $1\,000$ élèves, $48$ % sont des filles. $25$ % des filles et $35$ % des garçons font du sport en club. Dresser le tableau croisé, puis calculer la proportion d’élèves pratiquant un sport en club.

### C. Fréquences marginales (★ → ★★)

**C1.** Calculer les fréquences marginales des quatre moyens de transport (tableau du § 2). Vérifier que leur somme vaut $1$.

**C2.** Calculer les fréquences marginales des trois niveaux (arrondies à $0{,}1$ %).

**C3.** Dans un groupe de $200$ personnes, on a relevé le sexe et le port de lunettes.

| | Lunettes | Sans lunettes | Total |
|---|---|---|---|
| Femmes | $36$ | $64$ | $100$ |
| Hommes | $44$ | $56$ | $100$ |
| Total | $80$ | $120$ | $200$ |

Dresser le tableau des **fréquences** (chaque effectif divisé par $200$), totaux compris.

**C4.** (★★) Dans un tableau des fréquences d’une population, on lit $f(A \cap B) = 0{,}12$, $f(A \cap \overline{B}) = 0{,}18$ et $f(\overline{A} \cap B) = 0{,}34$. Calculer $f\left(\overline{A} \cap \overline{B}\right)$, $f(A)$ et $f(B)$.

### D. Fréquences conditionnelles (★ → ★★)

**D1.** Calculer la fréquence des élèves venant en voiture parmi les terminales. Rédiger une phrase.

**D2.** Calculer la fréquence des secondes parmi les élèves venant à vélo. Rédiger une phrase.

**D3.** Calculer, dans chaque niveau, la fréquence des élèves venant à pied. Que remarque-t-on ?

**D4.** Avec le tableau de C3, calculer : a) la fréquence des porteurs de lunettes parmi les femmes ; b) la fréquence des femmes parmi les porteurs de lunettes. Pourquoi sont-elles différentes ?

**D5.** (★★) Calculer la répartition (en pourcentages) du niveau parmi les élèves venant en voiture, et vérifier que la somme vaut $100$ %.

### E. Lire et rédiger (★ → ★★)

**E1.** Traduire chaque phrase par une fréquence de la forme $f_A(B)$, en précisant $A$ et $B$ : a) « $60$ % des fumeurs sont des hommes. » b) « Chez les hommes, $30$ % fument. » c) « Un client sur cinq ayant acheté un téléphone a pris une assurance. »

**E2.** Dans le tableau du § 2, on calcule $\dfrac{30}{80}$. Laquelle de ces phrases traduit ce calcul ? a) « $37{,}5$ % des secondes viennent à vélo. » b) « $37{,}5$ % des élèves venant à vélo sont des secondes. » c) « $37{,}5$ % des élèves sont des secondes venant à vélo. »

**E3.** Un article affirme : « Parmi les personnes tuées sur la route, $13$ % sont des cyclistes. » Peut-on en déduire la proportion de cyclistes tués parmi les cyclistes ? Quelle information manque ?

**E4.** (★★) Deux clubs de football : le club A compte $120$ licenciés, dont $30$ se sont blessés dans l’année ; le club B en compte $40$, dont $16$ blessés. Un dirigeant affirme : « Le club A est plus dangereux, il y a eu presque deux fois plus de blessés. » Qu’en penser ?

**E5.** (★★) À partir de la case « Première, Bus » ($60$), écrire deux phrases vraies commençant l’une par « Parmi les premières… », l’autre par « Parmi les élèves venant en bus… », avec le pourcentage correspondant.

### F. Diagrammes (★ → ★★)

Les exercices F1, F3, F4 et F5 portent sur une enquête de satisfaction (données fictives) : magasin X, $200$ clients : $60$ très satisfaits, $90$ satisfaits, $30$ peu satisfaits, $20$ pas satisfaits ; magasin Y, $50$ clients : $20$, $20$, $5$, $5$.

![Barres empilées à 100 % de la satisfaction des clients : magasin X (200 clients) 30 % très satisfaits, 45 % satisfaits, 15 % peu satisfaits, 10 % pas satisfaits ; magasin Y (50 clients) 40 %, 40 %, 10 %, 10 %](figures/satisfaction-empilees.svg)

**F1.** Sur le diagramme empilé, lire la proportion de clients « très satisfaits » ou « satisfaits » dans chaque magasin. Lequel a les clients les plus satisfaits ?

**F2.** On veut comparer la répartition des moyens de transport en seconde et en terminale. Quel diagramme choisir : barres groupées des effectifs, ou barres empilées à $100$ % ? Justifier.

**F3.** La variable « satisfaction » est-elle nominale ou ordinale ? Pourquoi l’ordre des couleurs dans les barres n’est-il pas quelconque ?

**F4.** (★★) Retrouver, par le calcul, les pourcentages affichés sur le diagramme empilé, puis calculer la fréquence marginale des clients « très satisfaits » sur l’ensemble des deux magasins.

**F5.** (★★) Voici le diagramme en barres groupées des effectifs. Expliquer pourquoi il donne une impression trompeuse sur la satisfaction des clients de Y.

![Barres groupées des effectifs de satisfaction : magasin X 60 très satisfaits, 90 satisfaits, 30 peu satisfaits, 20 pas satisfaits ; magasin Y 20, 20, 5, 5 ; les barres de X paraissent bien plus hautes car X a quatre fois plus de clients](figures/satisfaction-groupees.svg)

---

## 9. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** « La moitié des élèves venant en bus sont des secondes, donc la moitié des secondes viennent en bus. » Corriger.

**H2.** « $45$ % des secondes et $40$ % des premières viennent en bus ; donc, parmi les élèves de seconde et de première, $\dfrac{45 + 40}{2} = 42{,}5$ % viennent en bus. » Corriger.

**H3.** Pour calculer la fréquence marginale du bus, un élève écrit $\dfrac{90}{200} = 45$ %. Qu’a-t-il calculé en réalité ? Corriger.

**H4.** « Il y a plus de secondes à vélo ($30$) que de terminales à vélo ($20$) : les secondes utilisent davantage le vélo. » Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) Les fréquences marginales des modalités d’une variable ont pour somme $1$.  
b) Pour toutes parties $A$ et $B$, $f_A(B) = f_B(A)$.  
c) Une fréquence conditionnelle est toujours comprise entre $0$ et $1$.  
d) Si $f(A) = f(B)$, alors $f_A(B) = f_B(A)$.

**I2.** (★★) Démontrer que $f(A \cap B) = f(A) \times f_A(B)$. Vérifier avec $A = S$ (secondes) et $B$ (bus).

**I3.** (★★) Démontrer que $f(B) = f(A) \times f_A(B) + f\left(\overline{A}\right) \times f_{\overline{A}}(B)$. Vérifier sur le tableau de B5.

**I4.** (★★★) Deux hôpitaux (données fictives). Hôpital 1 : $100$ cas bénins, dont $2$ décès ; $400$ cas graves, dont $80$ décès. Hôpital 2 : $400$ cas bénins, dont $12$ décès ; $100$ cas graves, dont $25$ décès. a) Calculer le taux de décès de chaque hôpital, tous cas confondus. b) Puis parmi les cas bénins, et parmi les cas graves. c) Quel hôpital semble le meilleur ? Expliquer le paradoxe.

**I5.** (★★) Pour la variable « satisfaction » du magasin X (série F), peut-on parler de médiane ? Si oui, la déterminer. Peut-on parler de médiane pour la variable « moyen de transport » ?

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) Dans une population fictive de $2\,000$ personnes, $60$ % sont vaccinées contre une maladie. Pendant l’hiver, $2$ % des personnes vaccinées et $10$ % des non vaccinées tombent malades. a) Dresser le tableau croisé des effectifs. b) Quelle proportion des malades est vaccinée ? c) Un réseau social affirme : « Près d’un quart des malades étaient vaccinés, le vaccin ne sert à rien. » Réfuter.

**J2.** (★★) Un test de dépistage (données fictives) est appliqué à $10\,000$ personnes, dont $1$ % sont malades. Le test est positif pour $90$ % des malades et pour $5$ % des personnes non malades. a) Dresser le tableau croisé (état, résultat du test). b) Parmi les personnes testées positives, quelle proportion est malade ?

**J3.** (★★) Sur une année, dans un département (données fictives) : $200$ accidents impliquant un piéton, dont $20$ mortels ; $300$ impliquant un cycliste, dont $15$ mortels ; $1\,500$ impliquant seulement des automobilistes, dont $45$ mortels. a) Dresser le tableau croisé (type d’usager, gravité). b) Quel type d’accident compte le plus de décès ? c) Lequel a la plus forte proportion d’accidents mortels ?

**J4.** (★★★) Un club de $500$ adhérents compte $40$ % de femmes ; $30$ % des adhérents font de la compétition, et la moitié des compétiteurs sont des femmes. Calculer la fréquence des compétiteurs parmi les femmes, puis parmi les hommes.

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, qu’affiche ce programme ?

```python
sexe  = ["F", "G", "F", "F", "G", "G", "F", "G", "F", "G"]
sport = ["oui", "non", "oui", "non", "oui", "oui", "non", "non", "oui", "oui"]

a = 0
b = 0
c = 0
for i in range(len(sexe)):
    if sexe[i] == "F" and sport[i] == "oui":
        a = a + 1
    if sexe[i] == "G" or sport[i] == "non":
        b = b + 1
    if not sport[i] == "oui":
        c = c + 1
print(a, b, c)
```

**K2.** Ce programme utilise les listes de K1. Sans l’exécuter, dire ce qu’il affiche et ce que représente chaque nombre. La pratique sportive est-elle plus fréquente chez les filles ou chez les garçons ?

```python
def effectif(s, sp):
    n = 0
    for i in range(len(sexe)):
        if sexe[i] == s and sport[i] == sp:
            n = n + 1
    return n

for s in ["F", "G"]:
    print(s, effectif(s, "oui"), effectif(s, "non"))
print(effectif("F", "oui") / (effectif("F", "oui") + effectif("F", "non")))
```

**K3.** Construire un tableau croisé de deux variables à deux modalités ($A$ ou $\overline{A}$, $B$ ou $\overline{B}$), d’effectif total $100$, tel que $f_A(B) = 50$ % et $f_B(A) = 25$ %.

**K4.** Écrire un titre de journal **trompeur** à partir du tableau du § 2, puis la phrase exacte qu’il aurait fallu écrire.

---
## 10. Corrigés

### Exercices types

**A1. (modèle)**

> On se demande : les modalités sont-elles des nombres sur lesquels on calcule ? sinon, ont-elles un ordre naturel ?  
> Couleur des yeux : qualitative nominale. Mention au baccalauréat : qualitative ordinale (sans mention, assez bien, bien, très bien). Nombre de frères et sœurs : quantitative. Catégorie socioprofessionnelle : qualitative nominale. Degré de satisfaction : qualitative ordinale. Code postal : qualitative nominale (c’est un code, pas une mesure).

**A2.**

> Population : les $1\,200$ habitants interrogés ; individu : un habitant ; effectif total $N = 1\,200$. Variables : quartier (qualitative nominale) ; tranche d’âge (qualitative ordinale, obtenue en regroupant une variable quantitative) ; avis sur le projet (qualitative ordinale).

**A3.**

> a) $20$. b) $80$ (total de la colonne). c) $450 - 200 = 250$. d) $150 - 30 = 120$.

**A4.**

> $S \cup B$ : élèves en seconde **ou** venant en bus : $200 + 180 - 90 = 290$.  
> $S \cap \overline{B}$ : secondes qui ne viennent **pas** en bus : $200 - 90 = 110$.  
> $\overline{S} \cap V$ : élèves venant à vélo qui ne sont **pas** en seconde : $80 - 30 = 50$.

**B1. (modèle)**

> On cherche une ligne ou une colonne où il ne manque qu’un nombre.  
> Ligne « Filles » : externes $160 - 96 - 12 = 52$. Colonne « Total » : garçons $300 - 160 = 140$. Colonne « Demi-pensionnaire » : garçons $180 - 96 = 84$. Colonne « Interne » : total $12 + 18 = 30$. Ligne « Garçons » : externes $140 - 84 - 18 = 38$. Colonne « Externe » : total $52 + 38 = 90$.
>
> | | Demi-pensionnaire | Externe | Interne | Total |
> |---|---|---|---|---|
> | Filles | $96$ | $52$ | $12$ | $160$ |
> | Garçons | $84$ | $38$ | $18$ | $140$ |
> | Total | $180$ | $90$ | $30$ | $300$ |
>
> Contrôle : $180 + 90 + 30 = 300$ et $160 + 140 = 300$.

**B2.**

> Latin, première : $45 - 20 - 10 = 15$. Européenne, seconde : $200 - 20 - 150 = 30$ ; européenne, terminale : $90 - 30 - 30 = 30$. Aucune, première : $150 - 15 - 30 = 105$ ; aucune, terminale : $100 - 10 - 30 = 60$ ; aucune, total : $150 + 105 + 60 = 315$.  
> Contrôle : $45 + 90 + 315 = 450$.

**B3.**

> Hommes : $250 - 140 = 110$, dont $60$ avec carte et $50$ sans. Femmes avec carte : $175 - 60 = 115$ ; sans carte : $140 - 115 = 25$. Sans carte au total : $75$.
>
> | | Carte | Sans carte | Total |
> |---|---|---|---|
> | Femmes | $115$ | $25$ | $140$ |
> | Hommes | $60$ | $50$ | $110$ |
> | Total | $175$ | $75$ | $250$ |

**B4.**

> Moins de $40$ ans : $0{,}45 \times 1\,200 = 540$, dont $0{,}3 \times 540 = 162$ pour A et $378$ contre. $40$ ans ou plus : $660$, dont $0{,}5 \times 660 = 330$ pour A et $330$ contre. Pour A au total : $492$ ; contre : $708$.

**B5.**

> Filles : $480$, dont $0{,}25 \times 480 = 120$ en club. Garçons : $520$, dont $0{,}35 \times 520 = 182$ en club. Total en club : $302$, soit $30{,}2$ % des élèves.

**C1. (modèle)**

> On divise chaque **total** de colonne par $N = 450$.  
> Bus : $\dfrac{180}{450} = 0{,}4$. Vélo : $\dfrac{80}{450} = \dfrac{8}{45} \approx 0{,}178$. À pied : $\dfrac{90}{450} = 0{,}2$. Voiture : $\dfrac{100}{450} = \dfrac{2}{9} \approx 0{,}222$.  
> Somme : $\dfrac{180 + 80 + 90 + 100}{450} = \dfrac{450}{450} = 1$.

**C2.**

> Seconde : $\dfrac{200}{450} \approx 44{,}4$ % ; première : $\dfrac{150}{450} \approx 33{,}3$ % ; terminale : $\dfrac{100}{450} \approx 22{,}2$ %.

**C3.**

> | | Lunettes | Sans lunettes | Total |
> |---|---|---|---|
> | Femmes | $0{,}18$ | $0{,}32$ | $0{,}5$ |
> | Hommes | $0{,}22$ | $0{,}28$ | $0{,}5$ |
> | Total | $0{,}4$ | $0{,}6$ | $1$ |

**C4.**

> Les quatre cases ont pour somme $1$ : $f\left(\overline{A} \cap \overline{B}\right) = 1 - 0{,}12 - 0{,}18 - 0{,}34 = 0{,}36$.  
> $f(A) = 0{,}12 + 0{,}18 = 0{,}3$ ; $f(B) = 0{,}12 + 0{,}34 = 0{,}46$.

**D1. (modèle)**

> Référence : les terminales ($100$). Case : terminales en voiture ($30$). $f = \dfrac{30}{100} = 30$ %. Phrase : « $30$ % des terminales viennent en voiture. »

**D2.**

> Référence : les élèves venant à vélo ($80$). $f = \dfrac{30}{80} = 0{,}375$ : « $37{,}5$ % des élèves venant à vélo sont en seconde. »

**D3.**

> Seconde : $\dfrac{40}{200} = 20$ % ; première : $\dfrac{30}{150} = 20$ % ; terminale : $\dfrac{20}{100} = 20$ %. La fréquence de la marche est la même dans les trois niveaux, et égale à la fréquence marginale $\dfrac{90}{450} = 20$ % : la marche ne dépend pas du niveau.

**D4.**

> a) $\dfrac{36}{100} = 36$ %. b) $\dfrac{36}{80} = 45$ %. Même numérateur, mais deux références différentes : les $100$ femmes, puis les $80$ porteurs de lunettes.

**D5.**

> Référence : les $100$ élèves venant en voiture. Seconde : $40$ % ; première : $30$ % ; terminale : $30$ %. Somme : $100$ %.

**E1. (modèle)**

> a) Référence : les fumeurs. $f_{\text{fumeurs}}(\text{hommes}) = 0{,}6$.  
> b) Référence : les hommes. $f_{\text{hommes}}(\text{fumeurs}) = 0{,}3$.  
> c) Référence : les acheteurs d’un téléphone. $f_{\text{acheteurs}}(\text{assurance}) = \dfrac{1}{5} = 0{,}2$.

**E2.**

> $30$ est la case « Seconde, Vélo », $80$ le total des élèves venant à vélo : c’est la phrase b). La phrase a) correspondrait à $\dfrac{30}{200}$, la phrase c) à $\dfrac{30}{450}$.

**E3.**

> Non. La phrase donne $f_{\text{tués}}(\text{cyclistes}) = 0{,}13$. Pour obtenir $f_{\text{cyclistes}}(\text{tués})$, il faudrait connaître le nombre de cyclistes (ou, mieux, le nombre de kilomètres parcourus à vélo), qui n’est pas donné.

**E4.**

> On compare des groupes de tailles différentes : il faut des fréquences conditionnelles. Club A : $\dfrac{30}{120} = 25$ % de blessés ; club B : $\dfrac{16}{40} = 40$ %. Rapporté au nombre de licenciés, c’est le club B qui a le plus de blessés.

**E5.**

> « Parmi les premières, $40$ % viennent en bus » ($\dfrac{60}{150}$). « Parmi les élèves venant en bus, un tiers sont en première » ($\dfrac{60}{180} \approx 33{,}3$ %).

**F1. (modèle)**

> On additionne les deux premières parts de chaque barre. X : $30 + 45 = 75$ % ; Y : $40 + 40 = 80$ %. Les clients de Y sont, en proportion, plus satisfaits (et Y a aussi la plus forte part de « très satisfaits »).

**F2.**

> Les deux niveaux n’ont pas le même effectif ($200$ et $100$) : les barres groupées d’effectifs favoriseraient visuellement la seconde. Les barres empilées à $100$ % montrent la **répartition** dans chaque niveau : c’est le bon choix pour comparer.

**F3.**

> Ordinale : les modalités vont de « très satisfait » à « pas satisfait ». On empile les parts dans cet ordre pour pouvoir lire des cumuls (« satisfaits ou mieux ») d’un seul coup d’œil.

**F4.**

> X : $\dfrac{60}{200} = 30$ %, $\dfrac{90}{200} = 45$ %, $\dfrac{30}{200} = 15$ %, $\dfrac{20}{200} = 10$ %. Y : $\dfrac{20}{50} = 40$ %, $40$ %, $\dfrac{5}{50} = 10$ %, $10$ %.  
> Très satisfaits sur les $250$ clients : $\dfrac{60 + 20}{250} = 32$ %.

**F5.**

> Le diagramme montre des **effectifs** : X a quatre fois plus de clients que Y, ses barres sont donc bien plus hautes ($60$ contre $20$ très satisfaits). On croit X meilleur alors que, rapporté au nombre de clients, Y a davantage de clients très satisfaits ($40$ % contre $30$ %).

### Exercices atypiques

**H1. (modèle)**

> L’élève confond $f_B(S)$ et $f_S(B)$. La moitié des élèves venant en bus sont des secondes : $\dfrac{90}{180}$. Mais parmi les secondes, la fréquence du bus est $\dfrac{90}{200} = 45$ %, pas $50$ %.

**H2.**

> On ne fait pas la moyenne de deux fréquences portant sur des groupes d’effectifs différents. Il faut revenir aux effectifs : $\dfrac{90 + 60}{200 + 150} = \dfrac{150}{350} = \dfrac{3}{7} \approx 42{,}9$ %. Le résultat est proche ici, mais par hasard.

**H3.**

> $\dfrac{90}{200}$ est la fréquence du bus **parmi les secondes** (fréquence conditionnelle). La fréquence marginale se calcule avec le total de la colonne et l’effectif total : $\dfrac{180}{450} = 40$ %.

**H4.**

> Il compare des effectifs de groupes de tailles différentes. En fréquences conditionnelles : $\dfrac{30}{200} = 15$ % des secondes et $\dfrac{20}{100} = 20$ % des terminales viennent à vélo. Ce sont les terminales qui utilisent proportionnellement davantage le vélo.

**I1. (modèle)**

> a) **Vrai** : la somme des totaux d’une variable est $N$ ; divisée par $N$, elle vaut $1$.  
> b) **Faux** : $f_S(B) = 45$ % et $f_B(S) = 50$ %.  
> c) **Vrai** : $A \cap B \subset A$, donc $0 \leqslant \mathrm{Card}(A \cap B) \leqslant \mathrm{Card}(A)$.  
> d) **Vrai** : $f(A) = f(B)$ donne $\mathrm{Card}(A) = \mathrm{Card}(B)$ ; les deux fréquences conditionnelles ont alors le même numérateur, $\mathrm{Card}(A \cap B)$, et le même dénominateur.

**I2.**

> $f(A) \times f_A(B) = \dfrac{\mathrm{Card}(A)}{N} \times \dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)} = \dfrac{\mathrm{Card}(A \cap B)}{N} = f(A \cap B)$.  
> Vérification : $\dfrac{200}{450} \times \dfrac{90}{200} = \dfrac{90}{450} = 0{,}2$, et la case « Seconde, Bus » vaut bien $90$, soit $20$ % des élèves.

**I3.**

> $B$ est la réunion des deux parties **disjointes** $A \cap B$ et $\overline{A} \cap B$ ; donc $f(B) = f(A \cap B) + f\left(\overline{A} \cap B\right)$, et l’on applique I2 à chacune.  
> Vérification (B5, $A$ : filles, $B$ : club) : $0{,}48 \times 0{,}25 + 0{,}52 \times 0{,}35 = 0{,}12 + 0{,}182 = 0{,}302$, soit $30{,}2$ %.

**I4.**

> a) Hôpital 1 : $\dfrac{2 + 80}{500} = 16{,}4$ %. Hôpital 2 : $\dfrac{12 + 25}{500} = 7{,}4$ %.  
> b) Cas bénins : $2$ % contre $3$ %. Cas graves : $20$ % contre $25$ %.  
> c) L’hôpital 1 fait mieux dans **chaque** catégorie, mais moins bien au total, parce qu’il soigne surtout des cas graves ($400$ sur $500$), plus souvent mortels. C’est le **paradoxe de Simpson** : une comparaison globale peut s’inverser quand on tient compte d’une troisième variable. Il faut comparer à catégorie égale.

**I5.**

> La satisfaction est ordinale : on peut ranger les $200$ réponses et chercher la valeur du milieu. Effectifs cumulés : $60$ (très satisfait), $150$ (satisfait ou mieux). Les réponses de rangs $100$ et $101$ sont « satisfait » : la médiane est « satisfait ».  
> Le moyen de transport est nominal : ses modalités n’ont pas d’ordre, la médiane n’a pas de sens.

**J1. (modèle)**

> a) Vaccinés : $0{,}6 \times 2\,000 = 1\,200$, dont $0{,}02 \times 1\,200 = 24$ malades. Non vaccinés : $800$, dont $0{,}1 \times 800 = 80$ malades.
>
> | | Malades | Non malades | Total |
> |---|---|---|---|
> | Vaccinés | $24$ | $1\,176$ | $1\,200$ |
> | Non vaccinés | $80$ | $720$ | $800$ |
> | Total | $104$ | $1\,896$ | $2\,000$ |
>
> b) $f_{\text{malades}}(\text{vaccinés}) = \dfrac{24}{104} \approx 0{,}231$, environ $23$ %.  
> c) Ce chiffre a pour référence les **malades**. Pour juger le vaccin, on compare la fréquence de la maladie **parmi les vaccinés** ($2$ %) et **parmi les non vaccinés** ($10$ %) : on tombe cinq fois moins malade quand on est vacciné. Les vaccinés sont nombreux parmi les malades parce qu’ils sont nombreux dans la population.

**J2.**

> a) Malades : $100$, dont $90$ positifs et $10$ négatifs. Non malades : $9\,900$, dont $0{,}05 \times 9\,900 = 495$ positifs et $9\,405$ négatifs. Positifs : $585$ ; négatifs : $9\,415$.  
> b) $\dfrac{90}{585} \approx 0{,}154$ : seulement environ $15{,}4$ % des personnes positives sont malades, car les non-malades sont très nombreux et $5$ % d’entre eux, c’est beaucoup.

**J3.**

> a)
>
> | | Mortel | Non mortel | Total |
> |---|---|---|---|
> | Piéton | $20$ | $180$ | $200$ |
> | Cycliste | $15$ | $285$ | $300$ |
> | Automobilistes seuls | $45$ | $1\,455$ | $1\,500$ |
> | Total | $80$ | $1\,920$ | $2\,000$ |
>
> b) Les accidents entre automobilistes comptent le plus d’accidents mortels ($45$).  
> c) Proportion d’accidents mortels : piétons $\dfrac{20}{200} = 10$ %, cyclistes $5$ %, automobilistes $3$ %. Les accidents impliquant un piéton sont, en proportion, les plus graves.

**J4.**

> Femmes : $0{,}4 \times 500 = 200$ ; hommes : $300$. Compétiteurs : $0{,}3 \times 500 = 150$, dont $75$ femmes et $75$ hommes.  
> Parmi les femmes : $\dfrac{75}{200} = 37{,}5$ % de compétitrices ; parmi les hommes : $\dfrac{75}{300} = 25$ %.

**K1. (modèle)**

> On suit les dix individus. Filles **et** sport : individus $0$, $2$, $8$, donc `a` $= 3$. Garçons **ou** pas de sport : garçons $1$, $4$, $5$, $7$, $9$ et non-sportifs $1$, $3$, $6$, $7$, réunis en $1$, $3$, $4$, $5$, $6$, $7$, $9$, donc `b` $= 7$. **Pas** de sport : $1$, $3$, $6$, $7$, donc `c` $= 4$. Affichage : `3 7 4`.

**K2.**

> Filles : $5$ (individus $0$, $2$, $3$, $6$, $8$), dont $3$ sportives ; garçons : $5$, dont $3$ sportifs (individus $4$, $5$, $9$). Affichage : `F 3 2`, `G 3 2`, puis $\dfrac{3}{5}$ : `0.6`.  
> Les deux premières lignes forment le tableau croisé ; `0.6` est $f_{\text{filles}}(\text{sport})$. Elle est égale à $f_{\text{garçons}}(\text{sport}) = \dfrac{3}{5}$ : dans ce petit échantillon, la pratique sportive ne dépend pas du sexe.

**K3.**

> On veut $\dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(A)} = \dfrac{1}{2}$ et $\dfrac{\mathrm{Card}(A \cap B)}{\mathrm{Card}(B)} = \dfrac{1}{4}$. Avec $\mathrm{Card}(A \cap B) = 10$ : $\mathrm{Card}(A) = 20$ et $\mathrm{Card}(B) = 40$.
>
> | | $B$ | $\overline{B}$ | Total |
> |---|---|---|---|
> | $A$ | $10$ | $10$ | $20$ |
> | $\overline{A}$ | $30$ | $50$ | $80$ |
> | Total | $40$ | $60$ | $100$ |

**K4.**

> Titre trompeur : « La moitié des secondes viennent en bus. » Phrase exacte : « La moitié des élèves venant en bus sont des secondes ; parmi les secondes, $45$ % viennent en bus. » (Autre exemple : « Les secondes, champions du vélo : $30$ cyclistes ! », alors que la fréquence du vélo y est la plus faible, $15$ %.)

---

## 11. Liens avec les autres chapitres

- **Chapitre 13** (proportions) : fréquence $=$ proportion, pourcentage de pourcentage $f(A \cap B) = f(A) \times f_A(B)$.
- **Chapitre 14** (statistiques à une variable) : fréquences, médiane d’une variable ordinale.
- **Chapitre 16** (probabilités) : en tirant un individu au hasard, les fréquences du tableau deviennent des probabilités ; $f_A(B)$ devient $P_A(B)$.
- **Chapitre 17** (ensembles et logique) : intersection, réunion, complémentaire, ET, OU, NON.
- **Chapitre 18** (Python) : compteurs, boucles sur une liste, conditions composées.

### Et en première ?

- **1re générale** (mathématiques dans l’enseignement scientifique) : « Analyse statistique de deux caractères qualitatifs. Tableau croisé d’effectifs » ouvre la partie « Analyse de l’information chiffrée » ; ce chapitre en est le socle, à compléter par les diagrammes croisés du § 5.
- **Automatismes de 1re** : probabilités conditionnelles lues dans un tableau croisé d’effectifs.
- **1re technologique** (Python) : « Réaliser un tableau croisé de données sur deux critères à partir de données brutes », dans le prolongement direct du § 6.
- En première vient ensuite le croisement de deux caractères **quantitatifs** : nuage de points, ajustement affine (passerelles du chapitre 14).
- Référence : `COMPARAISON-PREMIERE.md` et `sources/`.

---

## 12. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Nature d’une variable | nombres ? ordre naturel ? | satisfaction : ordinale | A1, A2 |
| Compléter un tableau | ligne ou colonne à une seule inconnue ; contrôle par $N$ | garçons externes $190 - 110 = 80$ | série B |
| Fréquence marginale | total $\div N$ | bus : $\dfrac{180}{450} = 40$ % | série C |
| Fréquence conditionnelle | case $\div$ total de la référence | bus parmi les secondes : $45$ % | série D |
| Lire une phrase | « parmi » $=$ dénominateur | secondes parmi les bus : $50$ % | série E |
| Comparer des groupes | barres empilées à $100$ % | bus : $45$ %, $40$ %, $30$ % | série F |

**Pièges à éviter :** confondre $f_A(B)$ et $f_B(A)$ ; comparer des effectifs de groupes de tailles différentes ; faire la moyenne de fréquences conditionnelles sans pondérer ; oublier le contrôle des totaux ; traiter une variable codée par des nombres comme quantitative.

---

*Version v0.1 — chapitre 15 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 2 exemples d’algorithme du programme (filtre ET, OU, NON ; tableau croisé et fréquence conditionnelle), rubrique « Et en première ? », 5 figures SVG (générateur `outils/figures/gen-15-croises.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-15.py`. Toutes les données sont fictives, choisies pour des calculs exacts ; elles imitent des contextes réels (enquête au lycée, sécurité routière, santé) sans prétendre les reproduire.*
