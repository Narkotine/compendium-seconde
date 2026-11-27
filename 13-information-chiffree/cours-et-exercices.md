# Proportions et évolutions

> Compendium seconde — chapitre 13, partie « Statistiques et probabilités » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une **proportion** compare une partie à un tout ; une **évolution** compare une valeur finale à une valeur initiale ; dans les deux cas, on raisonne avec des **multiplications** — prendre $p$ d’un tout, multiplier par un coefficient $1 + t$ — et non avec des additions de pourcentages.

À la fin de ce chapitre, je sais :

1. Calculer une proportion, une partie connaissant le tout, un tout connaissant une partie, et un pourcentage de pourcentage.
2. Passer d’un taux d’évolution $t$ au coefficient multiplicateur $1 + t$ et inversement ; calculer une variation absolue et un taux d’évolution.
3. Appliquer une évolution et retrouver une valeur initiale.
4. Calculer le taux global de plusieurs évolutions successives et le taux d’une évolution réciproque.
5. Distinguer proportion et évolution, pourcentage et **point de pourcentage**, et repérer un graphique trompeur.

> **Prérequis.** Collège : proportionnalité, pourcentages, fractions. Chapitre 2 : puissances. Les calculs sont menés **sans calculatrice** quand c’est raisonnable, comme à l’épreuve anticipée de première.

---

## 1. Proportions

*Rappel.* $t$ % signifie $\dfrac{t}{100}$ : $15\ \% = 0{,}15$, $2{,}5\ \% = 0{,}025$, $120\ \% = 1{,}2$.

> **Définition.** Soit $E$ un ensemble (la **population** de référence, le « tout ») d’effectif $n_E$, et $A$ une partie de $E$ d’effectif $n_A$. La **proportion** de $A$ dans $E$ est
> $$p = \frac{n_A}{n_E}, \qquad 0 \leqslant p \leqslant 1.$$
> On l’écrit en fraction, en décimal ou en pourcentage. Réciproquement, $n_A = p \times n_E$ et $n_E = \dfrac{n_A}{p}$.

**Exemple guidé 1.** Un lycée compte $1\,200$ élèves, dont $30$ % en seconde. Parmi les secondes, $90$ suivent l’option latin. a) Combien y a-t-il de secondes ? b) Quelle proportion des secondes fait du latin ? c) Ailleurs, $72$ élèves représentent $18$ % d’un effectif : quel est cet effectif ?

**Réflexion.** On repère à chaque fois **la partie** et **le tout** : la question « proportion de quoi, dans quoi ? » décide du dénominateur.

> a) $0{,}3 \times 1\,200 = 360$ secondes.  
> b) Le tout est l’ensemble des secondes : $p = \dfrac{90}{360} = \dfrac{1}{4} = 25$ %.  
> c) $n_E = \dfrac{72}{0{,}18} = \dfrac{7\,200}{18} = 400$ élèves.

**Contrôle.** c) $18$ % de $400$ : $0{,}18 \times 400 = 72$, c’est l’effectif donné.

> **Propriété (pourcentage de pourcentage).** Si $A \subset F \subset E$, la proportion de $A$ dans $E$ est le **produit** des proportions :
> $$p_{A \text{ dans } E} = p_{A \text{ dans } F} \times p_{F \text{ dans } E}.$$
> Si $A$ et $B$ sont deux parties **disjointes** de $E$, la proportion de $A \cup B$ est la **somme** des proportions.
>
> *Justification.* $\dfrac{n_A}{n_E} = \dfrac{n_A}{n_F} \times \dfrac{n_F}{n_E}$ (on simplifie par $n_F \neq 0$). Pour deux parties disjointes, $n_{A \cup B} = n_A + n_B$ : on divise par $n_E$.

![Pourcentage de pourcentage : les filles F représentent 60 % des élèves E ; les filles du club A représentent 40 % des filles ; donc A représente 0,6 × 0,4 = 24 % des élèves](figures/pourcentage-de-pourcentage.svg)

**Exemple guidé 2.** Dans un lycée, $60$ % des élèves sont des filles et $40$ % des filles font partie du club théâtre. Quelle proportion des élèves sont des filles du club ?

**Réflexion.** On a $A$ (filles du club) $\subset F$ (filles) $\subset E$ (élèves) : on multiplie.

> $p = 0{,}4 \times 0{,}6 = 0{,}24$ : $24$ % des élèves sont des filles du club théâtre.

**Contrôle.** Pour $1\,000$ élèves : $600$ filles, dont $40$ %, soit $240$, au club ; $\dfrac{240}{1\,000} = 24$ %.

> **Erreur fréquente.** Additionner ou soustraire : « $60 - 40 = 20$ % ». Les deux pourcentages ne portent pas sur le même tout ; un pourcentage de pourcentage se **multiplie**.

---

## 2. Variation, coefficient multiplicateur, taux d’évolution

> **Définitions.** Une grandeur passe d’une **valeur initiale** $V_0 > 0$ à une **valeur finale** $V_1$.
> - La **variation absolue** est $V_1 - V_0$ (dans l’unité de la grandeur).
> - Le **taux d’évolution** (variation relative) est $t = \dfrac{V_1 - V_0}{V_0}$, souvent exprimé en pourcentage.
> - Le **coefficient multiplicateur** est $CM = \dfrac{V_1}{V_0}$. On a $V_1 = CM \times V_0$.

> **Propriété.** $CM = 1 + t$.
> - Augmenter de $t$ % revient à multiplier par $1 + \dfrac{t}{100}$ ; diminuer de $t$ % revient à multiplier par $1 - \dfrac{t}{100}$.
> - $CM > 1$ : hausse ; $CM < 1$ : baisse ; $CM = 1$ : stabilité. Une baisse ne dépasse jamais $100$ % ($CM \geqslant 0$).
>
> *Justification.* $1 + t = 1 + \dfrac{V_1 - V_0}{V_0} = \dfrac{V_0 + V_1 - V_0}{V_0} = \dfrac{V_1}{V_0}$.

![Coefficient multiplicateur : passer de 80 € à 92 €, c’est multiplier par 92 ÷ 80 = 1,15, soit une hausse de 15 %](figures/coefficient-multiplicateur.svg)

**Exemple guidé 3.** Un article passe de $80$ € à $92$ €. Calculer la variation absolue, le taux d’évolution et le coefficient multiplicateur.

**Réflexion.** Le taux se rapporte toujours à la valeur **initiale**.

> Variation absolue : $92 - 80 = 12$ €.  
> Taux : $t = \dfrac{12}{80} = \dfrac{3}{20} = 0{,}15 = 15$ %.  
> Coefficient : $CM = \dfrac{92}{80} = 1{,}15$, et l’on retrouve $1 + 0{,}15$.

**Exemple guidé 4.** a) Un manteau à $45$ € est soldé à $-30$ %. Nouveau prix ? b) Après une hausse de $20$ %, un loyer vaut $150$ €. Quel était le loyer initial ?

**Réflexion.** a) On multiplie par $CM = 0{,}7$. b) On connaît $V_1$ et $CM = 1{,}2$ : on **divise**.

> a) $45 \times 0{,}7 = 31{,}5$ €.  
> b) $V_0 = \dfrac{V_1}{CM} = \dfrac{150}{1{,}2} = \dfrac{1\,500}{12} = 125$ €.

**Contrôle.** b) $125 \times 1{,}2 = 150$ : on retrouve la valeur finale.

> **Erreur fréquente.** Pour retrouver une valeur initiale, retirer $20$ % de la valeur finale : $150 \times 0{,}8 = 120$ €. Faux : les $20$ % portaient sur la valeur **initiale**, pas sur $150$. On divise par le coefficient.

> **Méthode — Les trois calculs de base.**
> 1. Appliquer un taux : $V_1 = V_0 \times (1 + t)$.
> 2. Calculer un taux : $t = \dfrac{V_1 - V_0}{V_0} = \dfrac{V_1}{V_0} - 1$.
> 3. Retrouver la valeur initiale : $V_0 = \dfrac{V_1}{1 + t}$.

---

## 3. Évolutions successives

> **Propriété.** Si une grandeur subit successivement des évolutions de coefficients $CM_1$, $CM_2$, …, $CM_n$, le **coefficient global** est le **produit** $CM = CM_1 \times CM_2 \times \cdots \times CM_n$. Le taux global, ou **taux équivalent**, est $CM - 1$.
>
> *Justification (deux évolutions).* $V_1 = CM_1 \times V_0$ et $V_2 = CM_2 \times V_1 = CM_2 \times CM_1 \times V_0$.

![Évolutions successives : 100 augmenté de 10 % donne 110, puis diminué de 10 % donne 99 ; le coefficient global est 1,1 × 0,9 = 0,99, soit une baisse de 1 %](figures/evolutions-successives.svg)

**Exemple guidé 5.** a) Un prix augmente de $10$ % puis baisse de $10$ %. Taux global ? b) Un loyer augmente de $5$ % trois années de suite. Taux global ?

**Réflexion.** On multiplie les coefficients ; on ne somme pas les taux.

> a) $CM = 1{,}1 \times 0{,}9 = 0{,}99$ ; taux global $0{,}99 - 1 = -0{,}01$ : baisse de $1$ %.  
> b) $CM = 1{,}05^3 = 1{,}157\,625$ ; taux global $+15{,}762\,5$ %, soit environ $+15{,}8$ %, et non $+15$ %.

**Contrôle.** a) Sur $100$ € : $110$ € puis $110 - 11 = 99$ €. La baisse de $10$ % porte sur $110$, pas sur $100$.

> **Erreur fréquente.** Additionner des taux successifs : « $+10$ % puis $-10$ %, c’est $0$ % ». Chaque taux s’applique à une **nouvelle** valeur de référence.

---

## 4. Évolution réciproque

> **Propriété.** Si une évolution a pour coefficient $CM$ (non nul), l’évolution qui ramène à la valeur initiale, appelée **évolution réciproque**, a pour coefficient $\dfrac{1}{CM}$. Son taux, le **taux réciproque**, est $\dfrac{1}{1 + t} - 1$.
>
> *Justification.* $V_1 = CM \times V_0 \iff V_0 = \dfrac{1}{CM} \times V_1$.

![Évolution réciproque : de 80 € à 100 €, coefficient 1,25 (hausse de 25 %) ; pour revenir de 100 € à 80 €, coefficient 1 ÷ 1,25 = 0,8 (baisse de 20 %)](figures/evolution-reciproque.svg)

**Exemple guidé 6.** a) Un prix a augmenté de $25$ %. De quel pourcentage doit-il baisser pour revenir au prix initial ? b) Une action a perdu $20$ %. De combien doit-elle remonter ?

**Réflexion.** On prend l’inverse du coefficient, sans calculatrice : $1{,}25 = \dfrac{5}{4}$ et $0{,}8 = \dfrac{4}{5}$.

> a) $\dfrac{1}{1{,}25} = \dfrac{4}{5} = 0{,}8$ : baisse de $20$ %.  
> b) $\dfrac{1}{0{,}8} = \dfrac{5}{4} = 1{,}25$ : hausse de $25$ %.

**Contrôle.** $80 \times 1{,}25 = 100$ et $100 \times 0{,}8 = 80$ (figure).

> **Erreur fréquente.** Croire que la réciproque de $+t$ % est $-t$ % : après $+25$ %, une baisse de $25$ % donne $1{,}25 \times 0{,}75 = 0{,}9375$, soit $-6{,}25$ % au total.

---

## 5. Proportion ou évolution ? Lire les médias

> **Points de pourcentage.** Quand une **proportion** exprimée en pourcentage évolue, on distingue :
> - la variation **absolue**, en **points de pourcentage** : de $8$ % à $10$ %, c’est $+2$ points ;
> - la variation **relative**, en pourcentage : $\dfrac{10 - 8}{8} = 0{,}25$, soit $+25$ %.

**Exemple guidé 7.** Le taux de chômage d’une région passe de $8$ % à $10$ % de la population active. Un journal titre : « Le chômage augmente de $2$ % ». Que faut-il en penser ?

**Réflexion.** Le « $2$ » est une différence de deux pourcentages : ce sont des **points**.

> Le taux de chômage a augmenté de $2$ **points** de pourcentage. En variation relative, le **nombre** de chômeurs (à population active constante) a augmenté de $\dfrac{2}{8} = 25$ %. Le titre minimise fortement la hausse.

> **Méthode — Lire une information chiffrée.**
> 1. Identifier la nature du nombre : proportion (partie/tout) ou évolution (finale/initiale) ?
> 2. Identifier la **référence** : de quel tout ? par rapport à quelle valeur initiale ?
> 3. Pour une proportion qui varie, distinguer points et pourcentage.
> 4. Sur un graphique, regarder l’**origine de l’axe** vertical.

![Même donnée, deux graphiques : un indice passe de 102 à 104 ; avec un axe commençant à 100, la seconde barre paraît deux fois plus haute ; avec un axe commençant à 0, on voit une hausse d’environ 2 %](figures/axe-tronque.svg)

> **Erreur fréquente.** Juger une évolution « à l’œil » sur un graphique dont l’axe ne commence pas à $0$. De $102$ à $104$, le taux est $\dfrac{2}{102} \approx 2$ %, même si la barre paraît doubler.

*Passerelle vers la première (★★★, hors programme de seconde).* Appliquer $n$ fois le même taux $t$ revient à multiplier par $CM^n$ : $V(n) = V(0) \times CM^n$. Par exemple, $1\,000$ € placés à $3$ % par an valent $1\,000 \times 1{,}03^n$ € après $n$ ans. Pour savoir quand le capital double, on cherche le plus petit entier $n$ tel que $1{,}03^n \geqslant 2$, par essais ($1{,}03^{23} \approx 1{,}974$ ; $1{,}03^{24} \approx 2{,}033$, donc $n = 24$) ou par une boucle `while` (chapitre 18). En première, ces suites de valeurs s’appellent des **suites géométriques**.

*Passerelle vers la première (★★★, hors programme de seconde).* Le **taux d’évolution moyen** sur $n$ périodes est le taux $t_m$ qui, appliqué $n$ fois, donne la même évolution globale : $(1 + t_m)^n = CM$. Par exemple, une hausse globale de $21$ % en deux ans correspond à $(1 + t_m)^2 = 1{,}21 = 1{,}1^2$, soit $t_m = 10$ % par an, et non $10{,}5$ %. En première générale, on calcule $CM^{1/n}$ à la calculatrice.

*Passerelle vers la première (★★★, hors programme de seconde).* On place $1\,000$ € à $5$ % par an. En **intérêts simples**, on gagne chaque année $5$ % du capital **initial**, soit $50$ € : $C(n) = 1\,000 + 50n$, une évolution **linéaire** (on ajoute toujours la même quantité). En **intérêts composés**, les intérêts s’ajoutent au capital et rapportent à leur tour : $C(n) = 1\,000 \times 1{,}05^n$, une évolution **exponentielle** (on multiplie toujours par le même nombre). Après $10$ ans : $1\,500$ € contre environ $1\,628{,}89$ €.

![Capital de 1 000 € placé à 5 % pendant 10 ans : en intérêts simples il gagne 50 € par an et atteint 1 500 € ; en intérêts composés il est multiplié par 1,05 chaque année et atteint environ 1 628,89 €](figures/interets-simples-composes.svg)

---

## 6. Mini-synthèse

> **À retenir.**
> - Proportion : $p = \dfrac{\text{partie}}{\text{tout}}$ ; partie $= p \times$ tout ; pourcentage de pourcentage : on multiplie.
> - Évolution : $t = \dfrac{V_1 - V_0}{V_0}$, $CM = \dfrac{V_1}{V_0} = 1 + t$.
> - Valeur initiale : $V_0 = \dfrac{V_1}{CM}$ (on divise, on ne retire pas le pourcentage).
> - Évolutions successives : on **multiplie** les coefficients.
> - Réciproque : coefficient $\dfrac{1}{CM}$ ; la réciproque de $+t$ % n’est pas $-t$ %.
> - Proportion qui varie : distinguer **points** et **pour cent**.

---
## 7. Exercices types

### A. Proportions (★ → ★★)

**A1.** Une classe de $35$ élèves compte $14$ externes. Quelle est la proportion d’externes, en fraction irréductible, en décimal et en pourcentage ?

**A2.** Calculer sans calculatrice : $15$ % de $240$ ; $2{,}5$ % de $4\,000$ ; $120$ % de $50$.

**A3.** a) $72$ élèves représentent $18$ % des élèves d’un collège. Combien le collège compte-t-il d’élèves ? b) $45$ € représentent $30$ % d’un budget. Quel est ce budget ?

**A4.** Dans une entreprise, $70$ % des salariés travaillent à temps plein, et $20$ % des salariés à temps plein sont cadres. Quelle proportion des salariés sont des cadres à temps plein ?

**A5.** (★★) a) Dans une ville, $25$ % des habitants ont moins de $20$ ans et $15$ % ont entre $20$ et $30$ ans. Quelle proportion a moins de $30$ ans ? b) $30$ % des habitants pratiquent un sport, et un tiers des sportifs jouent au football. Quelle proportion des habitants joue au football ?

### B. Taux d’évolution et coefficient multiplicateur (★ → ★★)

**B1.** Donner le coefficient multiplicateur associé à : une hausse de $8$ % ; une baisse de $15$ % ; une hausse de $150$ % ; une baisse de $3{,}5$ %. Que signifie « multiplier par $3$ » en taux d’évolution ?

**B2.** Donner le taux d’évolution associé au coefficient : $1{,}32$ ; $0{,}7$ ; $2$ ; $0{,}995$.

**B3.** a) Un vélo passe de $250$ € à $290$ €. Variation absolue et taux d’évolution ? b) Une population passe de $12\,000$ à $10\,200$ habitants. Taux d’évolution ?

**B4.** Calculer : a) $60$ € augmentés de $15$ % ; b) $1\,250$ € diminués de $8$ %.

**B5.** (★★) a) Après une baisse de $20$ %, un prix vaut $64$ €. Quel était le prix initial ? b) Après une hausse de $12{,}5$ %, un abonnement coûte $45$ €. Quel était son prix ?

### C. Évolutions successives (★ → ★★)

**C1.** Un prix augmente de $20$ %, puis de $30$ %. Quel est le taux global ?

**C2.** Un prix baisse de $20$ %, puis augmente de $20$ %. Est-il revenu à sa valeur initiale ? Taux global ?

**C3.** Une valeur baisse de $10$ % trois fois de suite. Quel est le taux global ?

**C4.** (★★) Démontrer qu’une hausse de $t$ % suivie d’une baisse de $t$ % (avec $0 < t < 100$) donne toujours une baisse globale, et calculer cette baisse en fonction de $t$.

**C5.** (★★) Après une hausse de $25$ %, quelle seconde évolution faut-il appliquer pour obtenir une hausse globale de $50$ % ?

### D. Évolution réciproque (★ → ★★)

**D1.** Après une hausse de $60$ %, de quel pourcentage faut-il baisser pour revenir à la valeur initiale ?

**D2.** Une action a perdu la moitié de sa valeur. De quel pourcentage doit-elle augmenter pour retrouver sa valeur ?

**D3.** Un prix toutes taxes comprises (TTC) de $120$ € inclut une TVA de $20$ % appliquée au prix hors taxes (HT). Quel est le prix HT ?

**D4.** (★★) Pendant les soldes, un prix baisse de $40$ %. De quel pourcentage doit-il augmenter après les soldes pour revenir au prix initial ? Donner la valeur exacte, puis l’arrondi au dixième.

### E. Proportion ou évolution ? (★ → ★★)

**E1.** Le taux de réussite à un examen passe de $80$ % à $84$ %. Exprimer cette évolution en points de pourcentage, puis en pourcentage.

**E2.** « Le prix de ce jeu a augmenté de $100$ %, puis il a baissé de $50$ %. » Que vaut-il par rapport à son prix de départ ?

**E3.** Un parti obtient $20$ % des voix à une élection et $25$ % à la suivante. Un premier journal écrit « $+5$ % », un second « $+25$ % ». Qui a raison ? Rédiger une phrase correcte.

**E4.** (★★) Sur la figure du § 5, un indice passe de $102$ à $104$. a) Calculer le taux d’évolution, arrondi à $0{,}1$ %. b) Sur le graphique de gauche, la seconde barre mesure combien de fois la première ? Pourquoi est-ce trompeur ?

### F. Problèmes (★ → ★★)

**F1.** Un salaire de $2\,000$ € augmente de $3$ % par an pendant deux ans. Quel est le salaire au bout de deux ans ? Quel est le taux global ?

**F2.** Un magasin annonce « $-30$ % sur l’étiquette, puis $-20$ % supplémentaires en caisse ». Un client pense obtenir $-50$ %. Quel est le taux de réduction réel ?

**F3.** a) Un article coûte $250$ € HT. La TVA est de $20$ %. Prix TTC ? b) Un livre coûte $66$ € TTC avec une TVA de $10$ %. Prix HT ?

**F4.** (★★) Une ville compte $40\,000$ habitants en 2020. Sa population augmente de $5$ % en 2021, puis diminue de $4$ % en 2022. Combien d’habitants en 2022 ? Taux global sur les deux ans ?

**F5.** (★★) Un magasin vend $400$ articles en un mois, dont $30$ % de chaussures. Le mois suivant, les ventes de chaussures augmentent de $20$ % et les autres ventes ne changent pas. a) Combien d’articles sont vendus le mois suivant ? b) Quelle est alors la proportion de chaussures, arrondie à $0{,}1$ % ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** « Une hausse de $10$ % suivie d’une hausse de $20$ %, c’est une hausse de $30$ %. » Corriger.

**H2.** « Après une baisse de $25$ %, il suffit d’une hausse de $25$ % pour revenir au prix de départ. » Corriger, en donnant le taux nécessaire.

**H3.** Un élève lit « Prix soldé : $80$ € après une remise de $20$ % ». Il calcule le prix d’origine ainsi : $80 \times 1{,}2 = 96$ €. Trouver l’erreur.

**H4.** « Le taux de chômage est passé de $10$ % à $12$ % : il a augmenté de $2$ %. » Corriger.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) Un taux d’évolution ne peut pas être inférieur à $-100$ %.  
b) Un coefficient multiplicateur de $0{,}8$ correspond à une baisse de $80$ %.  
c) Appliquer $+10$ % puis $-5$ % donne le même résultat que $-5$ % puis $+10$ %.  
d) Une hausse de $200$ % revient à doubler.

**I2.** (★★) Deux évolutions successives ont pour taux $t_1$ et $t_2$. Démontrer que le taux global est $t_1 + t_2 + t_1 t_2$. Dans quel cas est-il supérieur à $t_1 + t_2$ ?

**I3.** (★★) Démontrer que le taux réciproque d’un taux $t$ (avec $t > -1$) est $-\dfrac{t}{1 + t}$. Vérifier sur $t = 25$ %.

**I4.** (★★★, passerelle) Une somme de $500$ € est placée à $4$ % par an, intérêts composés. On note $V(n)$ sa valeur après $n$ ans. a) Calculer $V(1)$ et $V(2)$, puis exprimer $V(n)$ en fonction de $n$. b) Sachant que $1{,}04^{17} \approx 1{,}948$ et $1{,}04^{18} \approx 2{,}026$, au bout de combien d’années la somme aura-t-elle doublé ?

**I5.** (★★★, passerelle) a) Un prix augmente de $44$ % en deux ans. Quel est le taux d’évolution annuel moyen ? b) Une population baisse de $19$ % en deux ans. Taux annuel moyen ? (Calculs exacts, sans calculatrice.)

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★) En 2024, il s’est vendu $1{,}8$ million de voitures neuves dans un pays, dont $10$ % de voitures électriques. En 2025, les ventes totales baissent de $5$ % et celles de voitures électriques augmentent de $20$ %. a) Nombre de voitures électriques vendues en 2025 ? b) Part des voitures électriques en 2025, arrondie à $0{,}1$ % ? c) Évolution de cette part, en points puis en pourcentage (arrondi à $1$ %).

**J2.** (★★) Une action vaut $50$ € au départ. Elle gagne $10$ % la première année, perd $20$ % la deuxième, gagne $25$ % la troisième. a) Valeur après trois ans ? b) Taux global ? c) Quelle évolution, la quatrième année, la ramènerait à $50$ € ?

**J3.** (★★) Une ville compte $55$ % de femmes. $20$ % des femmes et $15$ % des hommes ont plus de $65$ ans. Quelle proportion des habitants a plus de $65$ ans ?

**J4.** (★★★) Un commerçant achète un article $80$ € HT. Il fixe son prix de vente HT en ajoutant une marge de $50$ % du prix d’achat, puis applique une TVA de $20$ %. Pendant les soldes, il baisse le prix TTC de $25$ %. a) Prix TTC avant et pendant les soldes ? b) Pendant les soldes, quel est son bénéfice HT sur cet article, et quel pourcentage du prix d’achat représente-t-il ?

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, qu’affiche ce programme ?

```python
def evolution(v0, t):
    return v0 * (1 + t / 100)

print(evolution(200, 25))
print(evolution(80, -25))
print(evolution(evolution(80, 25), -20))
```

**K2.** Sans l’exécuter, qu’affiche ce programme ? Quelle question résout-il ? (On donne $1{,}1^7 \approx 1{,}949$ et $1{,}1^8 \approx 2{,}144$.)

```python
v = 1000
n = 0
while v < 2000:
    v = v * 1.1
    n = n + 1
print(n)
```

**K3.** Proposer deux évolutions successives, non nulles, dont l’évolution globale est nulle. Y en a-t-il une infinité ?

**K4.** Commenter cette phrase entendue à la radio : « Les prix ont baissé de $3$ % cette année, après une hausse de $3$ % l’an dernier : ils sont revenus à leur niveau d’il y a deux ans. »

---
## 9. Corrigés

### Exercices types

**A1. (modèle)**

> La partie : les $14$ externes ; le tout : les $35$ élèves de la classe.  
> $p = \dfrac{14}{35} = \dfrac{2 \times 7}{5 \times 7} = \dfrac{2}{5} = 0{,}4 = 40$ %.

**A2.**

> $0{,}15 \times 240 = 36$ ; $0{,}025 \times 4\,000 = 100$ ; $1{,}2 \times 50 = 60$.

**A3.**

> a) $\dfrac{72}{0{,}18} = 400$ élèves. b) $\dfrac{45}{0{,}3} = 150$ €. (Contrôles : $0{,}18 \times 400 = 72$ ; $0{,}3 \times 150 = 45$.)

**A4.**

> Cadres à temps plein $\subset$ temps plein $\subset$ salariés : $p = 0{,}2 \times 0{,}7 = 0{,}14$, soit $14$ % des salariés.

**A5.**

> a) Les deux tranches d’âge sont disjointes : $25 + 15 = 40$ % des habitants ont moins de $30$ ans.  
> b) Footballeurs $\subset$ sportifs $\subset$ habitants : $\dfrac{1}{3} \times 0{,}3 = 0{,}1$, soit $10$ % des habitants.

**B1.**

> $+8$ % : $1{,}08$. $-15$ % : $0{,}85$. $+150$ % : $2{,}5$. $-3{,}5$ % : $0{,}965$.  
> Multiplier par $3$ : $CM = 3 = 1 + 2$, soit une hausse de $200$ %.

**B2.**

> $1{,}32$ : $+32$ %. $0{,}7$ : $-30$ %. $2$ : $+100$ %. $0{,}995$ : $-0{,}5$ %.

**B3. (modèle)**

> a) Variation absolue : $290 - 250 = 40$ €. Taux : $t = \dfrac{40}{250} = \dfrac{16}{100} = 16$ %.  
> b) $t = \dfrac{10\,200 - 12\,000}{12\,000} = \dfrac{-1\,800}{12\,000} = -0{,}15$, soit une baisse de $15$ %.

**B4.**

> a) $60 \times 1{,}15 = 69$ €. b) $1\,250 \times 0{,}92 = 1\,150$ €.

**B5.**

> a) $V_0 = \dfrac{64}{0{,}8} = 80$ €. b) $V_0 = \dfrac{45}{1{,}125} = 40$ € (car $1{,}125 \times 40 = 45$).

**C1. (modèle)**

> On multiplie les coefficients : $CM = 1{,}2 \times 1{,}3 = 1{,}56$. Taux global : $1{,}56 - 1 = 0{,}56$, soit $+56$ % (et non $+50$ %).

**C2.**

> $CM = 0{,}8 \times 1{,}2 = 0{,}96$ : baisse globale de $4$ %. Le prix n’est pas revenu à sa valeur initiale.

**C3.**

> $CM = 0{,}9^3 = 0{,}729$ : baisse globale de $27{,}1$ % (et non $30$ %).

**C4.**

> Avec $u = \dfrac{t}{100}$ : $CM = (1 + u)(1 - u) = 1 - u^2$. Comme $u \neq 0$, $u^2 > 0$ et $CM < 1$ : c’est une baisse, de $u^2$, soit $\dfrac{t^2}{100}$ %. Exemple : $+10$ % puis $-10$ % donne $-1$ %.

**C5.**

> On cherche $CM_2$ tel que $1{,}25 \times CM_2 = 1{,}5$ : $CM_2 = \dfrac{1{,}5}{1{,}25} = 1{,}2$. Il faut une hausse de $20$ %.

**D1. (modèle)**

> Coefficient de la hausse : $1{,}6$. Coefficient réciproque : $\dfrac{1}{1{,}6} = \dfrac{10}{16} = \dfrac{5}{8} = 0{,}625$. Taux réciproque : $0{,}625 - 1 = -0{,}375$ : il faut baisser de $37{,}5$ %.

**D2.**

> Perdre la moitié : $CM = 0{,}5$. Réciproque : $\dfrac{1}{0{,}5} = 2$, soit une hausse de $100$ %.

**D3.**

> TTC $=$ HT $\times 1{,}2$, donc HT $= \dfrac{120}{1{,}2} = 100$ €.

**D4.**

> $CM = 0{,}6$ ; réciproque $\dfrac{1}{0{,}6} = \dfrac{10}{6} = \dfrac{5}{3}$. Taux : $\dfrac{5}{3} - 1 = \dfrac{2}{3}$, soit exactement $\dfrac{200}{3}$ %, environ $66{,}7$ %.

**E1. (modèle)**

> Ce sont des proportions : on distingue les deux variations.  
> En points : $84 - 80 = +4$ points de pourcentage. En pourcentage : $\dfrac{84 - 80}{80} = \dfrac{4}{80} = 0{,}05$, soit $+5$ %.

**E2.**

> $CM = 2 \times 0{,}5 = 1$ : le jeu est revenu exactement à son prix de départ.

**E3.**

> Les deux ont un argument, mais « $+5$ % » est mal formulé : la part des voix a gagné $5$ **points** de pourcentage. En variation relative, $\dfrac{25 - 20}{20} = 25$ %. Phrase correcte : « La part du parti est passée de $20$ % à $25$ % des voix, soit un gain de $5$ points, ce qui représente une hausse relative de $25$ %. »

**E4.**

> a) $t = \dfrac{104 - 102}{102} = \dfrac{2}{102} \approx 0{,}0196$, soit environ $+2{,}0$ %.  
> b) À gauche, l’axe commence à $100$ : les barres mesurent $102 - 100 = 2$ et $104 - 100 = 4$ graduations, la seconde paraît **deux fois** plus haute. L’œil lit un doublement alors que la hausse est d’environ $2$ %.

**F1. (modèle)**

> $CM$ global $= 1{,}03^2 = 1{,}0609$. Salaire : $2\,000 \times 1{,}0609 = 2\,121{,}80$ €. Taux global : $+6{,}09$ % (un peu plus que $6$ %, car la seconde hausse porte aussi sur la première).

**F2.**

> $CM = 0{,}7 \times 0{,}8 = 0{,}56$ : réduction réelle de $44$ %, et non $50$ %.

**F3.**

> a) $250 \times 1{,}2 = 300$ € TTC. b) $\dfrac{66}{1{,}1} = 60$ € HT.

**F4.**

> 2021 : $40\,000 \times 1{,}05 = 42\,000$. 2022 : $42\,000 \times 0{,}96 = 40\,320$ habitants.  
> $CM = 1{,}05 \times 0{,}96 = 1{,}008$ : hausse globale de $0{,}8$ %.

**F5.**

> a) Chaussures : $0{,}3 \times 400 = 120$, puis $120 \times 1{,}2 = 144$. Autres : $280$. Total : $144 + 280 = 424$ articles.  
> b) $\dfrac{144}{424} \approx 0{,}3396$, soit environ $34{,}0$ %. La proportion gagne environ $4$ points, et non $20$ % de $30$ %, soit $6$ points : le tout a changé aussi.

### Exercices atypiques

**H1. (modèle)**

> On ne somme pas des taux successifs : on multiplie les coefficients. $CM = 1{,}1 \times 1{,}2 = 1{,}32$ : hausse globale de $32$ %.

**H2.**

> $0{,}75 \times 1{,}25 = 0{,}937\,5$ : on reste $6{,}25$ % sous le prix de départ. Il faut le coefficient $\dfrac{1}{0{,}75} = \dfrac{4}{3}$, soit une hausse de $\dfrac{1}{3}$, environ $33{,}3$ %.

**H3.**

> La remise de $20$ % porte sur le prix **d’origine**, pas sur $80$ €. $80 = 0{,}8 \times V_0$, donc $V_0 = \dfrac{80}{0{,}8} = 100$ €. (Avec $96$ €, la remise de $20$ % donnerait $76{,}80$ €, pas $80$ €.)

**H4.**

> Le taux de chômage, une proportion, a augmenté de $2$ **points**. En variation relative : $\dfrac{12 - 10}{10} = 20$ %.

**I1. (modèle)**

> a) **Vrai** : $V_1 \geqslant 0$, donc $CM = \dfrac{V_1}{V_0} \geqslant 0$ et $t = CM - 1 \geqslant -1$.  
> b) **Faux** : $CM = 0{,}8 = 1 - 0{,}2$, c’est une baisse de $20$ %.  
> c) **Vrai** : $1{,}1 \times 0{,}95 = 0{,}95 \times 1{,}1 = 1{,}045$ ; la multiplication est commutative.  
> d) **Faux** : $CM = 1 + 2 = 3$ : la valeur triple. Doubler, c’est $+100$ %.

**I2.**

> $(1 + t_1)(1 + t_2) - 1 = 1 + t_1 + t_2 + t_1 t_2 - 1 = t_1 + t_2 + t_1 t_2$.  
> Le taux global dépasse $t_1 + t_2$ si et seulement si $t_1 t_2 > 0$, c’est-à-dire si les deux taux sont non nuls et **de même signe** (deux hausses ou deux baisses).

**I3.**

> Coefficient réciproque : $\dfrac{1}{1 + t}$. Taux : $\dfrac{1}{1 + t} - 1 = \dfrac{1 - (1 + t)}{1 + t} = -\dfrac{t}{1 + t}$.  
> Pour $t = 0{,}25$ : $-\dfrac{0{,}25}{1{,}25} = -0{,}2$, soit $-20$ % (exemple guidé 6).

**I4.**

> a) $V(1) = 500 \times 1{,}04 = 520$ € ; $V(2) = 520 \times 1{,}04 = 540{,}80$ €. Chaque année on multiplie par $1{,}04$ : $V(n) = 500 \times 1{,}04^n$.  
> b) La somme a doublé quand $500 \times 1{,}04^n \geqslant 1\,000$, soit $1{,}04^n \geqslant 2$. Comme $1{,}04^{17} \approx 1{,}948 < 2$ et $1{,}04^{18} \approx 2{,}026 \geqslant 2$, il faut $18$ ans.

**I5.**

> a) $(1 + t_m)^2 = 1{,}44 = 1{,}2^2$, avec $1 + t_m > 0$ : $1 + t_m = 1{,}2$, soit $+20$ % par an.  
> b) $(1 + t_m)^2 = 0{,}81 = 0{,}9^2$ : $1 + t_m = 0{,}9$, soit $-10$ % par an (et non $-9{,}5$ %).

**J1. (modèle)**

> a) 2024 : $0{,}1 \times 1\,800\,000 = 180\,000$ voitures électriques. 2025 : $180\,000 \times 1{,}2 = 216\,000$.  
> b) Total 2025 : $1\,800\,000 \times 0{,}95 = 1\,710\,000$. Part : $\dfrac{216\,000}{1\,710\,000} \approx 0{,}1263$, soit environ $12{,}6$ %.  
> c) En points : $12{,}6 - 10 = +2{,}6$ points environ. En pourcentage : la part est multipliée par $\dfrac{1{,}2}{0{,}95} \approx 1{,}263$, soit environ $+26$ %.

**J2.**

> a) $50 \times 1{,}1 = 55$ ; $55 \times 0{,}8 = 44$ ; $44 \times 1{,}25 = 55$ €.  
> b) $CM = 1{,}1 \times 0{,}8 \times 1{,}25 = 1{,}1$ : $+10$ %.  
> c) Coefficient $\dfrac{50}{55} = \dfrac{10}{11} \approx 0{,}909$ : baisse d’environ $9{,}1$ % (exactement $\dfrac{1}{11}$).

**J3.**

> Femmes de plus de $65$ ans : $0{,}2 \times 0{,}55 = 0{,}11$ des habitants. Hommes : $0{,}45$ des habitants, dont $15$ % : $0{,}15 \times 0{,}45 = 0{,}067\,5$. Les deux groupes sont disjoints : $0{,}11 + 0{,}067\,5 = 0{,}177\,5$, soit $17{,}75$ % des habitants.

**J4.**

> a) Prix de vente HT : $80 \times 1{,}5 = 120$ €. TTC : $120 \times 1{,}2 = 144$ €. Soldes : $144 \times 0{,}75 = 108$ € TTC.  
> b) Prix HT soldé : $\dfrac{108}{1{,}2} = 90$ €. Bénéfice HT : $90 - 80 = 10$ €, soit $\dfrac{10}{80} = 12{,}5$ % du prix d’achat. (La marge de $50$ % puis la remise de $25$ % ne « s’annulent » pas à $25$ % : $1{,}5 \times 0{,}75 = 1{,}125$.)

**K1. (modèle)**

> `evolution(v0, t)` multiplie `v0` par le coefficient $1 + \dfrac{t}{100}$.  
> $200 \times 1{,}25 = 250$ ; $80 \times 0{,}75 = 60$ ; $80 \times 1{,}25 = 100$, puis $100 \times 0{,}8 = 80$. Python affiche des nombres décimaux (divisions) :
>
> ```
> 250.0
> 60.0
> 80.0
> ```
>
> La dernière ligne illustre l’évolution réciproque : $+25$ % puis $-20$ % ramène à la valeur de départ.

**K2.**

> `v` est multiplié par $1{,}1$ à chaque tour : après $n$ tours, $v = 1\,000 \times 1{,}1^n$. La boucle continue tant que $v < 2\,000$, c’est-à-dire tant que $1{,}1^n < 2$. Or $1{,}1^7 \approx 1{,}949 < 2$ et $1{,}1^8 \approx 2{,}144 \geqslant 2$ : la boucle s’arrête à $n = 8$. Affichage : `8`.  
> Question résolue : au bout de combien d’années un capital placé à $10$ % par an, intérêts composés, a-t-il doublé ?

**K3.**

> Exemple : $+25$ % puis $-20$ % ($1{,}25 \times 0{,}8 = 1$). Il y en a une infinité : pour tout taux $t > -1$ non nul, l’évolution $t$ suivie de son taux réciproque $-\dfrac{t}{1 + t}$ (I3) donne un coefficient global $1$. Autre exemple : $+100$ % puis $-50$ %.

**K4.**

> Le coefficient global est $1{,}03 \times 0{,}97 = 0{,}999\,1$ : les prix sont **légèrement inférieurs** (de $0{,}09$ %) à ceux d’il y a deux ans. La phrase est fausse, même si l’écart est petit : une hausse et une baisse de même taux ne se compensent jamais exactement (C4).

---

## 10. Liens avec les autres chapitres

- **Chapitre 2** (puissances) : $CM^n$, coefficients multipliés.
- **Chapitre 11** (fonctions affines) : intérêts simples, évolution linéaire ; taux d’accroissement constant.
- **Chapitre 14** (statistiques) : fréquences, qui sont des proportions.
- **Chapitre 15** (tableaux croisés) : proportions dans une sous-population, pourcentages de pourcentages.
- **Chapitre 18** (Python) : boucle `while` pour un seuil (K2).

### Et en première ?

- Les quatre **automatismes « Évolutions et variations »** de première, générale et technologique, sont exactement les capacités de ce chapitre : appliquer un taux, calculer un taux, composer des évolutions successives, calculer une évolution réciproque.
- **1re générale** : suites géométriques (évolution relative constante, $\times CM$ à chaque étape), fonctions exponentielles $x \mapsto a^x$, taux d’évolution moyen (deuxième passerelle du § 5).
- **1re technologique** : suites géométriques comme « modèles discrets d’évolutions relatives constantes ».
- **Épreuve anticipée** : questions à réponse courte sur les pourcentages, **sans calculatrice** ; d’où les calculs exacts privilégiés ici ($\dfrac{1}{1{,}25} = \dfrac{4}{5}$, $1{,}44 = 1{,}2^2$…).
- Référence : `COMPARAISON-PREMIERE.md` et `sources/`.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Proportion, partie, tout | $p = \dfrac{n_A}{n_E}$ ; $n_A = p\,n_E$ ; $n_E = \dfrac{n_A}{p}$ | $72$ élèves $= 18$ % de $400$ | série A |
| Pourcentage de pourcentage | multiplier les proportions | $40$ % de $60$ % $= 24$ % | A4, A5 |
| Taux, coefficient | $t = \dfrac{V_1 - V_0}{V_0}$, $CM = 1 + t$ | $80 \to 92$ : $+15$ %, $CM = 1{,}15$ | série B |
| Valeur initiale | diviser par $CM$ | $150$ après $+20$ % : $125$ | B5 |
| Évolutions successives | multiplier les $CM$ | $+10$ % puis $-10$ % : $-1$ % | série C |
| Réciproque | $\dfrac{1}{CM}$ | $+25$ % : réciproque $-20$ % | série D |
| Points ou pour cent | différence de proportions : points | $8$ % $\to 10$ % : $+2$ points, $+25$ % | série E |

**Pièges à éviter :** additionner des pourcentages de touts différents ; sommer des taux successifs ; croire que la réciproque de $+t$ % est $-t$ % ; retirer le pourcentage de la valeur finale pour retrouver la valeur initiale ; confondre points et pour cent ; lire un graphique à axe tronqué.

---

*Version v0.1 — chapitre 13 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 7 exemples guidés, 3 passerelles vers la première (V(n) = V(0) × CMⁿ et seuil, taux moyen, intérêts simples et composés), rubrique « Et en première ? », 6 figures SVG (générateur `outils/figures/gen-13-information.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-13.py`. Aucune démonstration n’est imposée par le programme ; les justifications courtes des propriétés en tiennent lieu.*
