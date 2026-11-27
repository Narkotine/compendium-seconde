# Fonctions affines et tableaux de signes

> Compendium seconde — chapitre 11, partie « Fonctions » (programme de seconde générale et technologique, BO n° 14 du 2 avril 2026).  
> Cours compact pour un élève de niveau moyen : intuition, méthode, exemples guidés, erreurs fréquentes, puis exercices progressifs (★ facile, ★★ standard, ★★★ approfondissement) avec corrigés détaillés.

---

## 0. Ce qu’on vise

**En une phrase :** une fonction affine $x \mapsto mx + p$ a un **taux d’accroissement constant** $m$ ; le signe de $m$ donne son sens de variation, et son zéro $-\dfrac{p}{m}$ partage la droite réelle en deux zones de signe ; en combinant ces signes dans un **tableau de signes**, on résout des inéquations produit ou quotient.

À la fin de ce chapitre, je sais :

1. Reconnaître une fonction affine, lire ou calculer son coefficient directeur $m$ et son ordonnée à l’origine $p$, la déterminer à partir de deux valeurs.
2. Donner (et démontrer) le sens de variation d’une fonction affine selon le signe de $m$.
3. Donner le signe de $mx + p$ selon les valeurs de $x$, et le relier à la position de la droite par rapport à l’axe des abscisses.
4. Dresser le tableau de signes d’un produit ou d’un quotient d’expressions affines.
5. Résoudre une inéquation $A(x) > 0$, $A(x) \leqslant 0$… où $A(x)$ est un produit ou un quotient, après avoir tout ramené à « $\ldots$ comparé à $0$ ».

> **Prérequis.** Collège : fonctions linéaires et affines, proportionnalité. Chapitre 3 : factoriser. Chapitre 5 : inéquations du premier degré, produit nul. Chapitre 9 : image, courbe. Chapitre 10 : sens de variation.

---

## 1. La fonction $x \mapsto mx + p$

*Rappel.* Dans un repère, une droite non parallèle à l’axe des ordonnées a une équation $y = mx + p$ : $p$ est l’**ordonnée à l’origine** (la droite passe par $(0\,;p)$) et $m$ est la **pente**, ou **coefficient directeur** : quand on avance de $1$ en abscisse, on monte de $m$ (ou on descend si $m < 0$).

> **Définition.** Une fonction $f$ définie sur $\mathbb{R}$ est **affine** s’il existe deux réels $m$ et $p$ tels que, pour tout réel $x$, $f(x) = mx + p$. Sa courbe est la droite d’équation $y = mx + p$.
> - Si $p = 0$, $f(x) = mx$ : $f$ est **linéaire** (situations de proportionnalité).
> - Si $m = 0$, $f(x) = p$ : $f$ est **constante**.

> **Propriété (taux d’accroissement).** Si $f(x) = mx + p$, pour tous réels $a \neq b$ :
> $$\frac{f(b) - f(a)}{b - a} = m.$$
> Le taux d’accroissement d’une fonction affine est **constant** : les accroissements de $f(x)$ sont proportionnels aux accroissements de $x$.
>
> *Démonstration.* $f(b) - f(a) = (mb + p) - (ma + p) = mb - ma = m(b - a)$. Comme $b - a \neq 0$, on divise : $\dfrac{f(b) - f(a)}{b - a} = m$.

![Droite y = 2x − 1 : ordonnée à l’origine −1 ; entre les points A(1 ; 1) et B(4 ; 7), x augmente de 3 et y de 6 : le taux d’accroissement 6 ÷ 3 = 2 est le coefficient directeur m](figures/taux-accroissement.svg)

**Exemple guidé 1.** $f(x) = 2x - 1$. a) Donner $m$ et $p$. b) Calculer le taux d’accroissement de $f$ entre $1$ et $4$.

**Réflexion.** On lit $m$ devant $x$ et $p$ la constante ; le taux se calcule par « variation de $f(x)$ sur variation de $x$ ».

> a) $m = 2$ et $p = -1$.  
> b) $f(1) = 1$ et $f(4) = 7$, donc $\dfrac{f(4) - f(1)}{4 - 1} = \dfrac{7 - 1}{3} = 2$. On retrouve $m$.

**Contrôle.** Sur la figure, de $A$ à $B$ on avance de $3$ et on monte de $6$, soit $2$ par unité.

> **Méthode — Déterminer une fonction affine connaissant deux valeurs.**
> 1. Calculer $m = \dfrac{f(b) - f(a)}{b - a}$.
> 2. Trouver $p$ en écrivant $f(a) = ma + p$.
> 3. Écrire $f(x) = mx + p$ et **contrôler** sur la seconde valeur.

**Exemple guidé 2.** Déterminer la fonction affine $f$ telle que $f(2) = 5$ et $f(6) = -3$.

**Réflexion.** Deux valeurs suffisent : la droite passe par $(2\,;5)$ et $(6\,;-3)$.

> $m = \dfrac{-3 - 5}{6 - 2} = \dfrac{-8}{4} = -2$. Puis $f(2) = -2 \times 2 + p = 5$, d’où $p = 9$. Ainsi $f(x) = -2x + 9$.

**Contrôle.** $f(6) = -12 + 9 = -3$ : la seconde valeur est bien retrouvée.

**Exemple guidé 3 (Celsius–Fahrenheit).** L’eau gèle à $0$ °C, soit $32$ °F, et bout à $100$ °C, soit $212$ °F. La température $F$ en degrés Fahrenheit est une fonction affine de la température $C$ en degrés Celsius. a) Exprimer $F$ en fonction de $C$. b) Convertir $37$ °C. c) À quelle température en Celsius correspondent $50$ °F ?

**Réflexion.** On connaît deux valeurs : $(0\,;32)$ et $(100\,;212)$. L’ordonnée à l’origine est directement $32$.

> a) $m = \dfrac{212 - 32}{100 - 0} = \dfrac{180}{100} = 1{,}8$ et $p = F(0) = 32$ : $F = 1{,}8\,C + 32$.  
> b) $F = 1{,}8 \times 37 + 32 = 66{,}6 + 32 = 98{,}6$ : $37$ °C correspondent à $98{,}6$ °F.  
> c) $1{,}8\,C + 32 = 50 \iff 1{,}8\,C = 18 \iff C = 10$ : $50$ °F correspondent à $10$ °C.

**Contrôle.** Le taux $1{,}8$ signifie : $1$ °C de plus fait $1{,}8$ °F de plus ; de $0$ à $10$ °C, on gagne $18$ °F, de $32$ à $50$.

> **Erreur fréquente.** Calculer le taux « à l’envers » : $\dfrac{b - a}{f(b) - f(a)}$, ou mélanger l’ordre : $\dfrac{f(b) - f(a)}{a - b}$. Les deux différences doivent être prises **dans le même ordre**.

---

## 2. Sens de variation selon le signe de $m$

> **Propriété (démonstration exigible).** Soit $f(x) = mx + p$.
> - Si $m > 0$, $f$ est strictement **croissante** sur $\mathbb{R}$.
> - Si $m < 0$, $f$ est strictement **décroissante** sur $\mathbb{R}$.
> - Si $m = 0$, $f$ est **constante** sur $\mathbb{R}$.
>
> *Démonstration.* Soient deux réels $a < b$. D’après le § 1, $f(b) - f(a) = m(b - a)$, et $b - a > 0$.  
> Si $m > 0$, le produit $m(b - a)$ est strictement positif : $f(b) > f(a)$. Les images sont rangées dans le même ordre que $a$ et $b$ : $f$ est strictement croissante.  
> Si $m < 0$, le produit est strictement négatif : $f(b) < f(a)$, l’ordre est inversé : $f$ est strictement décroissante.  
> Si $m = 0$, $f(b) - f(a) = 0$ : toutes les images sont égales.

| $m > 0$ | $m < 0$ | $m = 0$ |
|---|---|---|
| croissante : la droite « monte » | décroissante : la droite « descend » | constante : droite parallèle à l’axe des abscisses |

**Exemple guidé 4.** $f(x) = -3x + 2$. a) Donner le sens de variation de $f$. b) Sans calculer, comparer $f\left(\sqrt{2}\right)$ et $f(1{,}5)$.

**Réflexion.** On regarde le signe de $m$, puis on applique la décroissance : elle **inverse** l’ordre.

> a) $m = -3 < 0$ : $f$ est strictement décroissante sur $\mathbb{R}$.  
> b) $\sqrt{2} < 1{,}5$ (car $1{,}5^2 = 2{,}25 > 2$ et les deux nombres sont positifs). Comme $f$ est décroissante, $f\left(\sqrt{2}\right) > f(1{,}5)$.

**Contrôle.** $f(1{,}5) = -2{,}5$ et $f\left(\sqrt{2}\right) = 2 - 3\sqrt{2}$ ; la comparaison sert seulement à détecter une erreur de sens, elle ne remplace pas l’argument.

> **Erreur fréquente.** Lire le signe de $p$ au lieu de celui de $m$ : $f(x) = -3x + 2$ n’est pas croissante « parce que $2 > 0$ ». Seul le coefficient de $x$ compte. Attention aussi à l’écriture $f(x) = 5 - 2x$ : ici $m = -2$.

---

## 3. Signe de $mx + p$

*Rappel.* Le signe de $f(x)$ se lit sur la courbe : $f(x) > 0$ quand la courbe est **au-dessus** de l’axe des abscisses, $f(x) < 0$ quand elle est **au-dessous**, $f(x) = 0$ en ses points d’intersection avec l’axe.

> **Propriété.** Soit $m \neq 0$. L’expression $mx + p$ s’annule pour une seule valeur, $x_0 = -\dfrac{p}{m}$, et :
> - elle est **du signe de $m$** pour $x > x_0$ (à droite du zéro) ;
> - elle est **du signe contraire de $m$** pour $x < x_0$ (à gauche du zéro).
>
> *Démonstration.* $mx + p = 0 \iff x = -\dfrac{p}{m} = x_0$. Pour $x \neq x_0$, on écrit $mx + p = m(x - x_0)$ (en effet $m(x - x_0) = mx + p$). Si $x > x_0$, $x - x_0 > 0$ et le produit est du signe de $m$ ; si $x < x_0$, $x - x_0 < 0$ et le produit est du signe contraire.

| $x$ | $-\infty$ |  | $x_0 = -\dfrac{p}{m}$ |  | $+\infty$ |
|---|---|---|---|---|---|
| $mx + p$ |  | signe de $-m$ | $0$ | signe de $m$ |  |

![Signe de mx + p : pour y = 2x − 4 (m > 0), négatif avant 2 et positif après ; pour y = −x + 3 (m < 0), positif avant 3 et négatif après ; la partie verte de la droite est au-dessus de l’axe, la rouge au-dessous](figures/signe-affine.svg)

**Exemple guidé 5.** Dresser le tableau de signes de $-2x + 6$, puis résoudre $-2x + 6 > 0$.

**Réflexion.** Zéro : $-2x + 6 = 0 \iff x = 3$. Ici $m = -2 < 0$ : à droite de $3$, l’expression est négative.

> | $x$ | $-\infty$ |  | $3$ |  | $+\infty$ |
> |---|---|---|---|---|---|
> | $-2x + 6$ |  | $+$ | $0$ | $-$ |  |
>
> $-2x + 6 > 0 \iff x < 3$ : $S = \left]-\infty\,;3\right[$.

**Contrôle.** Par le calcul direct : $-2x + 6 > 0 \iff -2x > -6 \iff x < 3$ (division par $-2 < 0$ : le sens change). Les deux méthodes concordent.

> **Méthode — Signe de $mx + p$.**
> 1. Résoudre $mx + p = 0$ : $x_0 = -\dfrac{p}{m}$.
> 2. Placer $x_0$ dans le tableau, avec un $0$ en dessous.
> 3. Écrire le **signe de $m$ à droite** de $x_0$, le signe contraire à gauche.

> **Erreur fréquente.** Écrire systématiquement « $-$ puis $+$ ». C’est vrai seulement si $m > 0$ ; pour $m < 0$, c’est « $+$ puis $-$ ».

---

## 4. Tableau de signes d’un produit, d’un quotient

> **Règle des signes.** Un produit ou un quotient de deux nombres non nuls est **positif** si les deux nombres ont le même signe, **négatif** s’ils sont de signes contraires.
> - Un produit est nul si et seulement si l’un de ses facteurs est nul.
> - Un quotient $\dfrac{A}{B}$ est nul si et seulement si $A = 0$ et $B \neq 0$ ; il **n’existe pas** quand $B = 0$ (**valeur interdite**, notée par une double barre $\Vert$ dans le tableau).

> **Méthode — Tableau de signes d’un produit ou d’un quotient de facteurs affines.**
> 1. Chercher le zéro de chaque facteur et les ranger **dans l’ordre croissant** sur la ligne des $x$.
> 2. Une ligne par facteur : signe de chaque facteur (§ 3), avec $0$ sous son zéro.
> 3. Dernière ligne : règle des signes, colonne par colonne ; $0$ sous les zéros du numérateur, double barre sous les valeurs interdites.

**Exemple guidé 6.** Dresser le tableau de signes de $P(x) = (2x - 4)(-x + 3)$.

**Réflexion.** Zéros : $2x - 4 = 0 \iff x = 2$ ; $-x + 3 = 0 \iff x = 3$. On range $2 < 3$.

![Tableau de signes du produit (2x − 4)(−x + 3) : 2x − 4 s’annule en 2, −x + 3 en 3 ; le produit est négatif avant 2, positif entre 2 et 3, négatif après 3](figures/tableau-produit.svg)

> $2x - 4$ ($m = 2 > 0$) : $-$ avant $2$, $+$ après. $-x + 3$ ($m = -1 < 0$) : $+$ avant $3$, $-$ après.  
> Produit : $(-) \times (+) = -$ sur $\left]-\infty\,;2\right[$ ; $(+) \times (+) = +$ sur $\left]2\,;3\right[$ ; $(+) \times (-) = -$ sur $\left]3\,;+\infty\right[$ ; $0$ en $2$ et en $3$.

**Contrôle.** En $x = 0$ : $(-4) \times 3 = -12 < 0$, cohérent avec la première colonne ; ce test signale une erreur éventuelle, la preuve est la règle des signes.

**Exemple guidé 7.** Dresser le tableau de signes de $Q(x) = \dfrac{x + 2}{x - 1}$.

**Réflexion.** Zéro du numérateur : $-2$. Zéro du dénominateur : $1$, **valeur interdite**.

![Tableau de signes du quotient (x + 2)/(x − 1) : zéro en −2, valeur interdite 1 marquée d’une double barre ; positif avant −2, négatif entre −2 et 1, positif après 1](figures/tableau-quotient.svg)

> $x + 2$ : $-$ avant $-2$, $+$ après. $x - 1$ : $-$ avant $1$, $+$ après.  
> $Q(x)$ : $+$ sur $\left]-\infty\,;-2\right[$, $0$ en $-2$, $-$ sur $\left]-2\,;1\right[$, double barre en $1$, $+$ sur $\left]1\,;+\infty\right[$.

> **Erreur fréquente.** Mettre un $0$ sous la valeur interdite. En $x = 1$, $Q(x)$ n’existe pas : on trace une **double barre**, et $1$ ne sera jamais solution.

---

## 5. Résoudre une inéquation produit ou quotient

> **Méthode — Résoudre $A(x) > 0$ (ou $<$, $\geqslant$, $\leqslant$).**
> 1. **Tout passer dans un membre** pour comparer à $0$ (on ne multiplie jamais par une expression dont on ignore le signe).
> 2. **Factoriser**, ou réduire au même dénominateur, pour obtenir un produit ou un quotient de facteurs affines.
> 3. Dresser le **tableau de signes**.
> 4. Lire les intervalles où le signe convient ; **crochets** : fermés aux zéros si l’inégalité est large, toujours ouverts aux valeurs interdites.

**Exemple guidé 8.** Résoudre dans $\mathbb{R}$ l’inéquation $x^2 \leqslant 4x$.

**Réflexion.** On compare à $0$ : $x^2 - 4x \leqslant 0$, puis on factorise par $x$.

> $x^2 \leqslant 4x \iff x^2 - 4x \leqslant 0 \iff x(x - 4) \leqslant 0$.  
> Zéros : $0$ et $4$. $x$ : $-$ avant $0$, $+$ après ; $x - 4$ : $-$ avant $4$, $+$ après. Produit : $+$, $0$, $-$, $0$, $+$.  
> Le produit est négatif ou nul sur $[0\,;4]$ : $S = [0\,;4]$.

**Contrôle.** Diviser par $x$ pour obtenir « $x \leqslant 4$ » aurait été faux : $x = -1$ vérifie $x \leqslant 4$ mais pas $x^2 \leqslant 4x$ ($1 > -4$). On ne divise pas par une expression de signe inconnu.

**Exemple guidé 9.** Résoudre dans $\mathbb{R} \setminus \{3\}$ l’inéquation $\dfrac{2}{x - 3} < 1$.

**Réflexion.** On ne peut pas multiplier par $x - 3$ (son signe change en $3$). On compare à $0$ et on réduit au même dénominateur.

> $\dfrac{2}{x - 3} < 1 \iff \dfrac{2}{x - 3} - 1 < 0 \iff \dfrac{2 - (x - 3)}{x - 3} < 0 \iff \dfrac{5 - x}{x - 3} < 0$.  
> $5 - x$ : $+$ avant $5$, $-$ après. $x - 3$ : $-$ avant $3$, $+$ après (valeur interdite $3$).
>
> | $x$ | $-\infty$ |  | $3$ |  | $5$ |  | $+\infty$ |
> |---|---|---|---|---|---|---|---|
> | $5 - x$ |  | $+$ |  | $+$ | $0$ | $-$ |  |
> | $x - 3$ |  | $-$ | $0$ | $+$ |  | $+$ |  |
> | quotient |  | $-$ | $\Vert$ | $+$ | $0$ | $-$ |  |
>
> $S = \left]-\infty\,;3\right[ \cup \left]5\,;+\infty\right[$.

**Contrôle.** $5$ est exclu car l’inégalité est stricte (en $5$ le quotient vaut $0$, et $0 < 0$ est faux) ; $3$ est exclu car interdit.

> **Erreur fréquente.** Résoudre un produit « facteur par facteur » : $(x - 1)(x + 4) < 0$ n’équivaut **pas** à « $x - 1 < 0$ et $x + 4 < 0$ » (deux facteurs négatifs donnent un produit **positif**). Seul le tableau de signes donne la réponse.

*Passerelle vers la première (★★★, hors programme de seconde).* Une expression $a(x - x_1)(x - x_2)$, avec $a \neq 0$, est du second degré : en développant, on obtient $ax^2 + bx + c$. Sa courbe est une **parabole**. Par le produit nul, elle coupe l’axe des abscisses en $x_1$ et $x_2$ (les **racines**) ; par le tableau de signes, elle est **du signe de $a$ à l’extérieur des racines** et du signe contraire entre elles. Par symétrie, le **sommet** a pour abscisse le milieu $\dfrac{x_1 + x_2}{2}$. Exemple : $y = 2(x + 1)(x - 3)$ a pour racines $-1$ et $3$, est négative sur $\left]-1\,;3\right[$, et son sommet a pour abscisse $1$ et pour ordonnée $2 \times 2 \times (-2) = -8$. En première, on étudie ainsi les fonctions du second degré factorisées, sans formule supplémentaire.

![Parabole y = 2(x + 1)(x − 3) : elle coupe l’axe des abscisses en −1 et 3 ; elle est sous l’axe entre ces racines ; son sommet, d’abscisse 1 (milieu des racines), est le point (1 ; −8)](figures/parabole-racines.svg)

*Passerelle vers la première (★★★, hors programme de seconde).* Une fonction **affine par morceaux** est affine sur chacun de plusieurs intervalles. Exemple : un barème simplifié d’impôt prend $0$ % jusqu’à $10\,000$ € de revenu, $20$ % de la part comprise entre $10\,000$ € et $30\,000$ €, $40$ % au-delà. Pour un revenu de $25\,000$ €, l’impôt vaut $0{,}2 \times (25\,000 - 10\,000) = 3\,000$ €. Le **taux marginal** est la pente du morceau où l’on se trouve ($20$ % : un euro de plus coûte $0{,}20$ €) ; le **taux moyen** est $\dfrac{3\,000}{25\,000} = 12$ %, toujours inférieur ici. Confondre les deux fait croire à tort qu’« un passage dans la tranche supérieure fait baisser le revenu après impôt ».

![Barème simplifié affine par morceaux : impôt nul jusqu’à 10 000 € de revenu, puis 20 % de la part comprise entre 10 000 € et 30 000 €, puis 40 % au-delà ; la courbe est formée de trois segments de pentes 0, 20 % et 40 %](figures/bareme-morceaux.svg)

---

## 6. Mini-synthèse

> **À retenir.**
> - $f(x) = mx + p$ : $p = f(0)$ ; $m = \dfrac{f(b) - f(a)}{b - a}$ est constant.
> - $m > 0$ : croissante ; $m < 0$ : décroissante ; $m = 0$ : constante.
> - $mx + p$ s’annule en $-\dfrac{p}{m}$ et prend le **signe de $m$ à droite** de ce zéro.
> - Produit, quotient : une ligne par facteur, règle des signes ; double barre aux valeurs interdites.
> - Inéquation : comparer à $0$, factoriser, tableau de signes ; ne jamais multiplier ou diviser par une expression de signe inconnu.

---
## 7. Exercices types

### A. Fonctions affines, taux d’accroissement (★ → ★★)

**A1.** Pour chaque fonction, dire si elle est affine ; si oui, donner $m$ et $p$, et préciser si elle est linéaire ou constante.  
$f(x) = 3x - 5$ ; $g(x) = -\dfrac{x}{2} + 4$ ; $h(x) = 7$ ; $k(x) = 2(x - 3) + 1$ ; $l(x) = -4x$ ; $u(x) = x^2 + 1$.

**A2.** $f(x) = -3x + 4$. Calculer le taux d’accroissement de $f$ entre $1$ et $5$, puis entre $-2$ et $0$. Que remarque-t-on ?

**A3.** Déterminer la fonction affine $f$ telle que : a) $f(1) = 4$ et $f(3) = 10$ ; b) $f(-2) = 5$ et $f(4) = 2$.

**A4.** La droite représentant une fonction affine $f$ passe par les points $(0\,;3)$ et $(2\,;-1)$. Donner $f(x)$, puis calculer $f(5)$.

**A5.** (★★) Un taxi facture $3$ € de prise en charge et $1{,}20$ € par kilomètre. a) Exprimer le prix $f(x)$ d’une course de $x$ km. Que représentent $m$ et $p$ ? b) Prix d’une course de $25$ km ? c) Quelle distance pour $21$ € ?

### B. Sens de variation (★ → ★★)

**B1.** Donner le sens de variation de chaque fonction sur $\mathbb{R}$, en justifiant :  
$f(x) = 5x - 2$ ; $g(x) = -0{,}3x + 7$ ; $h(x) = 4$ ; $k(x) = \left(1 - \sqrt{2}\right)x$ ; $l(x) = 8 - \dfrac{x}{3}$.

**B2.** $f(x) = -2x + 3$ sur $[-1\,;4]$. Dresser le tableau de variations de $f$ et donner son maximum et son minimum.

**B3.** $f(x) = -4x + 1$. Sans calculer les images, comparer $f(\pi)$ et $f(3{,}14)$, puis $f\left(-\dfrac{1}{3}\right)$ et $f\left(-\dfrac{1}{4}\right)$.

**B4.** (★★) Pour quelles valeurs du réel $a$ la fonction $f(x) = (2a - 3)x + 1$ est-elle strictement décroissante sur $\mathbb{R}$ ?

### C. Signe d’une expression affine (★ → ★★)

**C1.** Dresser le tableau de signes de : $3x - 6$ ; $-2x + 5$ ; $\dfrac{x}{4} + 1$ ; $-x$.

**C2.** Résoudre à l’aide d’un tableau de signes, puis par le calcul direct : a) $4x - 12 > 0$ ; b) $-3x + 9 \geqslant 0$.

**C3.** La droite représentant une fonction affine $f$ passe par $(-1\,;0)$ et $(0\,;2)$. Sans chercher $f(x)$, donner le signe de $f(x)$ selon $x$. Contrôler ensuite en déterminant $f(x)$.

**C4.** Dresser le tableau de signes de $2 - \dfrac{x}{3}$, puis résoudre $2 - \dfrac{x}{3} < 0$.

**C5.** (★★) Pour quelles valeurs du réel $p$ l’expression $3x + p$ est-elle positive ou nulle pour **tout** $x$ de $[2\,;+\infty[$ ?

### D. Tableaux de signes : produits et quotients (★ → ★★)

**D1.** Dresser le tableau de signes de $(x - 1)(x + 4)$.

**D2.** Dresser le tableau de signes de $(2x + 6)(5 - x)$.

**D3.** Dresser le tableau de signes de $x(3 - x)$.

**D4.** Dresser le tableau de signes de $\dfrac{x - 2}{x + 1}$.

**D5.** (★★) Dresser le tableau de signes de $\dfrac{3 - x}{2x - 8}$.

### E. Inéquations produit et quotient (★ → ★★)

**E1.** Résoudre $(x - 1)(x + 4) < 0$.

**E2.** Résoudre $(2x + 6)(5 - x) \geqslant 0$.

**E3.** Résoudre $x^2 - 9 > 0$ (on factorisera d’abord).

**E4.** Résoudre $\dfrac{x - 2}{x + 1} \leqslant 0$.

**E5.** (★★) Résoudre $\dfrac{3}{x + 2} \geqslant 1$.

### F. Problèmes et modélisation (★ → ★★)

**F1.** Sur un marché, pour un prix $p$ (en €) compris entre $3$ et $30$, la quantité demandée est $d(p) = 120 - 4p$ et la quantité offerte $o(p) = 2p - 6$ (en milliers d’unités). a) Donner le sens de variation de $d$ et de $o$, et l’interpréter. b) Calculer le prix d’équilibre, où l’offre égale la demande, et la quantité échangée. c) Pour quels prix y a-t-il pénurie, c’est-à-dire $d(p) > o(p)$ ?

![Offre et demande : la demande d(p) = 120 − 4p diminue avec le prix, l’offre o(p) = 2p − 6 augmente ; les deux droites se coupent au point d’équilibre p = 21 €, quantité 36](figures/offre-demande.svg)

**F2.** On rappelle $F = 1{,}8\,C + 32$ (exemple guidé 3). a) Pour quelle température les deux échelles donnent-elles le même nombre ? b) Pour quelles températures le nombre en °F est-il strictement supérieur au nombre en °C ?

**F3.** Une entreprise fabrique $x$ centaines d’objets, $x \in [0\,;120]$. Son bénéfice, en centaines d’euros, est $B(x) = (x - 20)(100 - x)$. Pour quelles quantités l’entreprise est-elle bénéficiaire ($B(x) > 0$) ?

**F4.** (★★) Salle de sport : formule A à $30$ € par mois ; formule B à $10$ € par mois plus $4$ € par séance. a) Exprimer le coût mensuel de chaque formule pour $n$ séances. b) Pour combien de séances la formule B est-elle strictement moins chère ?

---

## 8. Exercices atypiques

### H. Trouver l’erreur (★★)

**H1.** Un élève écrit : « $-2x + 6 > 0 \iff x > 3$, car le zéro est $3$ et après le zéro c’est positif. » Trouver l’erreur et corriger.

**H2.** Voici la dernière ligne d’un tableau de signes de $\dfrac{x + 2}{x - 1}$ : « $+$ | $0$ | $-$ | $0$ | $+$ », avec les valeurs $-2$ et $1$. Qu’est-ce qui ne va pas ?

**H3.** Pour résoudre $(x - 1)(x + 4) < 0$, une élève écrit : « $x - 1 < 0$ et $x + 4 < 0$, donc $x < 1$ et $x < -4$, soit $S = \left]-\infty\,;-4\right[$. » Trouver l’erreur et corriger.

**H4.** Pour résoudre $\dfrac{3}{x + 2} \geqslant 1$, un élève multiplie par $x + 2$ : « $3 \geqslant x + 2$, donc $x \leqslant 1$, $S = \left]-\infty\,;1\right]$. » Montrer que ce résultat est faux et expliquer l’erreur.

### I. Comprendre et raisonner (★★ → ★★★)

**I1.** Vrai ou faux ? Justifier.  
a) Une fonction affine de coefficient directeur nul est constante.  
b) Si $m > 0$, l’expression $mx + p$ est positive pour tout $x$ supérieur à son zéro.  
c) Un produit de deux facteurs affines est toujours positif entre ses deux zéros.  
d) Si $f$ est affine et $f(1) < f(2)$, alors $f$ est croissante.

**I2.** (★★) Soit $f$ une fonction affine. Démontrer que, pour tous réels $a$ et $b$, l’image du milieu est la moyenne des images : $f\left(\dfrac{a + b}{2}\right) = \dfrac{f(a) + f(b)}{2}$.

**I3.** (★★) a) Développer $(x - 1)(x - 5)$. b) En déduire les solutions de $x^2 - 6x + 5 < 0$.

**I4.** (★★) Une fonction $f$ vérifie : pour tous réels $a \neq b$, $\dfrac{f(b) - f(a)}{b - a} = 3$. Démontrer que $f$ est affine (on pourra comparer $f(x)$ et $f(0)$).

**I5.** (★★★) Résoudre $(x - 2)^2(x + 1) > 0$.

### J. Problèmes en plusieurs étapes (★★ → ★★★)

**J1.** (★★★, passerelle) On reprend le barème du § 5 : impôt nul jusqu’à $10\,000$ €, $20$ % de la part entre $10\,000$ € et $30\,000$ €, $40$ % de la part au-delà. a) Calculer l’impôt pour des revenus de $8\,000$ €, $25\,000$ € et $40\,000$ €. b) Exprimer l’impôt $T(R)$ pour $R \in [10\,000\,;30\,000]$, puis pour $R \geqslant 30\,000$. c) Taux marginal et taux moyen pour $R = 40\,000$ €. d) Un revenu passe de $30\,000$ € à $31\,000$ €. Le revenu après impôt diminue-t-il ?

**J2.** (★★★, passerelle) $g(x) = -(x - 1)(x - 5)$. a) Racines de $g$. b) Tableau de signes de $g(x)$. c) Abscisse et ordonnée du sommet de la parabole. d) En développant, montrer que $g(x) = 4 - (x - 3)^2$ et en déduire que le sommet trouvé est un maximum.

**J3.** (★★) Une balle est lancée vers le haut depuis un balcon. Sa hauteur, en mètres, après $t$ secondes est $h(t) = -5t^2 + 10t + 15$. a) Vérifier que $h(t) = -5(t + 1)(t - 3)$. b) Pendant combien de temps la balle est-elle en l’air (on prend $t \geqslant 0$ et $h(t) \geqslant 0$) ? c) Pour quels instants est-elle à plus de $15$ m de hauteur ?

**J4.** (★★★) Résoudre $\dfrac{2x - 1}{x + 3} \leqslant 1$.

### K. Situations ouvertes et programmation (★★)

**K1.** Sans l’exécuter, qu’affiche ce programme ?

```python
def signe_affine(m, p, x):
    y = m * x + p
    if y > 0:
        return "+"
    elif y < 0:
        return "-"
    else:
        return "0"

for x in [1, 2, 3]:
    print(x, signe_affine(2, -4, x), signe_affine(-1, 3, x))
```

**K2.** Sans l’exécuter, qu’affiche ce programme ? Pourquoi, **ici**, ces quatre valeurs suffisent-elles à retrouver le tableau de signes du produit ?

```python
for x in [-5, 0, 2.5, 5]:
    print(x, (2 * x - 4) * (-x + 3))
```

**K3.** Proposer un produit de deux facteurs affines qui est strictement positif exactement sur $\left]-2\,;3\right[$. Plusieurs réponses sont possibles.

**K4.** Proposer un quotient de deux expressions affines, négatif sur $\left]-\infty\,;1\right[$, nul en $1$, positif sur $\left]1\,;4\right[$, non défini en $4$, négatif sur $\left]4\,;+\infty\right[$.

---
## 9. Corrigés

### Exercices types

**A1.**

> $f$ : affine, $m = 3$, $p = -5$. $g$ : affine, $m = -\dfrac{1}{2}$, $p = 4$. $h$ : affine **constante** ($m = 0$, $p = 7$).  
> $k(x) = 2x - 6 + 1 = 2x - 5$ : affine, $m = 2$, $p = -5$ (il faut développer pour lire $m$ et $p$). $l$ : **linéaire**, $m = -4$, $p = 0$.  
> $u(x) = x^2 + 1$ n’est pas affine : le terme $x^2$ ne s’écrit pas $mx$ (son taux d’accroissement n’est pas constant : entre $0$ et $1$ il vaut $1$, entre $1$ et $2$ il vaut $3$).

**A2.**

> $f(1) = 1$ et $f(5) = -11$ : $\dfrac{-11 - 1}{5 - 1} = \dfrac{-12}{4} = -3$.  
> $f(-2) = 10$ et $f(0) = 4$ : $\dfrac{4 - 10}{0 - (-2)} = \dfrac{-6}{2} = -3$.  
> Les deux taux sont égaux à $m = -3$ : le taux d’accroissement d’une fonction affine ne dépend pas des valeurs choisies.

**A3. (modèle)**

> a) $m = \dfrac{f(3) - f(1)}{3 - 1} = \dfrac{10 - 4}{2} = 3$. Puis $f(1) = 3 \times 1 + p = 4$, d’où $p = 1$ : $f(x) = 3x + 1$. Contrôle sur l’autre valeur : $f(3) = 9 + 1 = 10$.  
> b) $m = \dfrac{2 - 5}{4 - (-2)} = \dfrac{-3}{6} = -\dfrac{1}{2}$. Puis $f(-2) = -\dfrac{1}{2} \times (-2) + p = 1 + p = 5$, d’où $p = 4$ : $f(x) = -\dfrac{1}{2}x + 4$. Contrôle : $f(4) = -2 + 4 = 2$.

**A4.**

> La droite passe par $(0\,;3)$ : $p = 3$. $m = \dfrac{-1 - 3}{2 - 0} = -2$. Donc $f(x) = -2x + 3$ et $f(5) = -10 + 3 = -7$.

**A5.**

> a) $f(x) = 1{,}2x + 3$ ; $m = 1{,}2$ est le prix d’un kilomètre (en € par km), $p = 3$ est la prise en charge (le prix pour $0$ km).  
> b) $f(25) = 30 + 3 = 33$ €.  
> c) $1{,}2x + 3 = 21 \iff 1{,}2x = 18 \iff x = 15$ : $15$ km.

**B1. (modèle)**

> On regarde le **signe du coefficient de $x$**.  
> $f$ : $m = 5 > 0$, strictement croissante. $g$ : $m = -0{,}3 < 0$, strictement décroissante. $h$ : $m = 0$, constante.  
> $k$ : $m = 1 - \sqrt{2}$ ; or $\sqrt{2} > 1$ (car $2 > 1$), donc $m < 0$ : strictement décroissante.  
> $l(x) = -\dfrac{1}{3}x + 8$ : $m = -\dfrac{1}{3} < 0$, strictement décroissante.

**B2.**

> $m = -2 < 0$ : $f$ est décroissante sur $[-1\,;4]$. $f(-1) = 5$ et $f(4) = -5$.
>
> | $x$ | $-1$ |  | $4$ |
> |---|---|---|---|
> | $f(x)$ | $5$ | $\searrow$ | $-5$ |
>
> Maximum $5$, atteint en $-1$ ; minimum $-5$, atteint en $4$.

**B3.**

> $m = -4 < 0$ : $f$ est strictement décroissante, elle inverse l’ordre.  
> $\pi > 3{,}14$ (car $\pi = 3{,}1415\ldots$), donc $f(\pi) < f(3{,}14)$.  
> $-\dfrac{1}{3} < -\dfrac{1}{4}$ (car $\dfrac{1}{3} > \dfrac{1}{4}$), donc $f\left(-\dfrac{1}{3}\right) > f\left(-\dfrac{1}{4}\right)$.

**B4.**

> $f$ est affine de coefficient directeur $2a - 3$. Elle est strictement décroissante si et seulement si $2a - 3 < 0 \iff a < \dfrac{3}{2}$.

**C1. (modèle)**

> On cherche le zéro, puis on met le **signe de $m$ à droite**.
>
> | $x$ | $-\infty$ |  | $2$ |  | $+\infty$ |
> |---|---|---|---|---|---|
> | $3x - 6$ |  | $-$ | $0$ | $+$ |  |
>
> $-2x + 5 = 0 \iff x = \dfrac{5}{2}$ ; $m = -2 < 0$ : $+$ avant $\dfrac{5}{2}$, $-$ après.  
> $\dfrac{x}{4} + 1 = 0 \iff x = -4$ ; $m = \dfrac{1}{4} > 0$ : $-$ avant $-4$, $+$ après.  
> $-x = 0 \iff x = 0$ ; $m = -1 < 0$ : $+$ avant $0$, $-$ après.

**C2.**

> a) Zéro $3$, $m = 4 > 0$ : $4x - 12 > 0$ à droite de $3$. $S = \left]3\,;+\infty\right[$. Directement : $4x > 12 \iff x > 3$.  
> b) Zéro $3$, $m = -3 < 0$ : positif à gauche de $3$, nul en $3$. $S = \left]-\infty\,;3\right]$. Directement : $-3x \geqslant -9 \iff x \leqslant 3$ (division par $-3$ : le sens change).

**C3.**

> La droite coupe l’axe des abscisses en $-1$ : c’est le zéro de $f$. De $(-1\,;0)$ à $(0\,;2)$, elle monte : $m > 0$. Donc $f(x) < 0$ sur $\left]-\infty\,;-1\right[$, $f(-1) = 0$, $f(x) > 0$ sur $\left]-1\,;+\infty\right[$.  
> Contrôle : $p = 2$, $m = \dfrac{2 - 0}{0 - (-1)} = 2$, $f(x) = 2x + 2$, de zéro $-1$ et de coefficient positif.

**C4.**

> $2 - \dfrac{x}{3} = 0 \iff \dfrac{x}{3} = 2 \iff x = 6$ ; $m = -\dfrac{1}{3} < 0$ : $+$ avant $6$, $-$ après. $2 - \dfrac{x}{3} < 0 \iff x > 6$ : $S = \left]6\,;+\infty\right[$.

**C5.**

> $3x + p$ est croissante ($m = 3 > 0$). Sur $[2\,;+\infty[$, sa plus petite valeur est donc celle en $2$ : $6 + p$. L’expression est positive ou nulle sur tout l’intervalle si et seulement si $6 + p \geqslant 0 \iff p \geqslant -6$.  
> Autre rédaction : $3x + p \geqslant 0 \iff x \geqslant -\dfrac{p}{3}$ ; il faut $-\dfrac{p}{3} \leqslant 2$, soit $p \geqslant -6$.

**D1.**

> Zéros : $1$ et $-4$, rangés $-4 < 1$. $x - 1$ : $-$ avant $1$, $+$ après ; $x + 4$ : $-$ avant $-4$, $+$ après.  
> Produit : $+$ sur $\left]-\infty\,;-4\right[$, $0$ en $-4$, $-$ sur $\left]-4\,;1\right[$, $0$ en $1$, $+$ sur $\left]1\,;+\infty\right[$.

**D2. (modèle)**

> Zéros : $2x + 6 = 0 \iff x = -3$ ; $5 - x = 0 \iff x = 5$.
>
> | $x$ | $-\infty$ |  | $-3$ |  | $5$ |  | $+\infty$ |
> |---|---|---|---|---|---|---|---|
> | $2x + 6$ |  | $-$ | $0$ | $+$ |  | $+$ |  |
> | $5 - x$ |  | $+$ |  | $+$ | $0$ | $-$ |  |
> | produit |  | $-$ | $0$ | $+$ | $0$ | $-$ |  |
>
> ($2x + 6$ a un coefficient positif ; $5 - x$ a pour coefficient $-1 < 0$, donc il est positif avant $5$.)

**D3.**

> Zéros : $0$ et $3$. $x$ : $-$ avant $0$, $+$ après ; $3 - x$ : $+$ avant $3$, $-$ après.  
> Produit : $-$ sur $\left]-\infty\,;0\right[$, $0$ en $0$, $+$ sur $\left]0\,;3\right[$, $0$ en $3$, $-$ sur $\left]3\,;+\infty\right[$.

**D4.**

> Zéro du numérateur : $2$ ; valeur interdite : $-1$. On range $-1 < 2$.  
> $x - 2$ : $-$ avant $2$, $+$ après ; $x + 1$ : $-$ avant $-1$, $+$ après.  
> Quotient : $+$ sur $\left]-\infty\,;-1\right[$, double barre en $-1$, $-$ sur $\left]-1\,;2\right[$, $0$ en $2$, $+$ sur $\left]2\,;+\infty\right[$.

**D5.**

> Zéro du numérateur : $3$ ($3 - x$ : $+$ avant, $-$ après). Valeur interdite : $2x - 8 = 0 \iff x = 4$ ($2x - 8$ : $-$ avant, $+$ après).  
> Quotient : $\dfrac{+}{-} = -$ sur $\left]-\infty\,;3\right[$ ; $0$ en $3$ ; $\dfrac{-}{-} = +$ sur $\left]3\,;4\right[$ ; double barre en $4$ ; $\dfrac{-}{+} = -$ sur $\left]4\,;+\infty\right[$.

**E1.**

> D’après le tableau de D1, le produit est strictement négatif entre ses zéros : $S = \left]-4\,;1\right[$ (crochets ouverts : inégalité stricte).

**E2. (modèle)**

> L’inéquation compare déjà un produit à $0$. Tableau de signes : celui de D2 ($-$, $0$, $+$, $0$, $-$).  
> On cherche « positif **ou nul** » : la colonne $+$ et les deux zéros. $S = [-3\,;5]$ (crochets fermés : inégalité large).

**E3.**

> $x^2 - 9 = (x - 3)(x + 3)$ (identité $a^2 - b^2$). Zéros : $-3$ et $3$. Signes : $+$, $0$, $-$, $0$, $+$.  
> $S = \left]-\infty\,;-3\right[ \cup \left]3\,;+\infty\right[$.

**E4.**

> D’après le tableau de D4, le quotient est négatif sur $\left]-1\,;2\right[$ et nul en $2$ ; $-1$ est interdit. $S = \left]-1\,;2\right]$.

**E5.**

> On compare à $0$ : $\dfrac{3}{x + 2} - 1 \geqslant 0 \iff \dfrac{3 - (x + 2)}{x + 2} \geqslant 0 \iff \dfrac{1 - x}{x + 2} \geqslant 0$.  
> $1 - x$ : $+$ avant $1$, $-$ après ; $x + 2$ : $-$ avant $-2$ (interdit), $+$ après.  
> Quotient : $-$ sur $\left]-\infty\,;-2\right[$, double barre, $+$ sur $\left]-2\,;1\right[$, $0$ en $1$, $-$ ensuite. $S = \left]-2\,;1\right]$.

**F1. (modèle)**

> a) $d$ a pour coefficient $-4 < 0$ : elle est décroissante (plus c’est cher, moins on achète). $o$ a pour coefficient $2 > 0$ : elle est croissante (plus c’est cher, plus les producteurs proposent).  
> b) $d(p) = o(p) \iff 120 - 4p = 2p - 6 \iff 126 = 6p \iff p = 21$. Quantité : $d(21) = 120 - 84 = 36$, et $o(21) = 42 - 6 = 36$. Équilibre : $21$ €, $36\,000$ unités.  
> c) $d(p) > o(p) \iff 120 - 4p - (2p - 6) > 0 \iff 126 - 6p > 0 \iff p < 21$. Pénurie pour $p \in [3\,;21[$ : sur la figure, la droite de la demande est au-dessus de celle de l’offre à gauche du point d’équilibre.

**F2.**

> a) $1{,}8\,C + 32 = C \iff 0{,}8\,C = -32 \iff C = -40$ : à $-40$ °C, il fait aussi $-40$ °F.  
> b) $1{,}8\,C + 32 > C \iff 0{,}8\,C + 32 > 0$ ; expression affine de zéro $-40$ et de coefficient $0{,}8 > 0$ : positive pour $C > -40$.

**F3.**

> Zéros : $20$ et $100$. $x - 20$ : $-$ avant $20$, $+$ après ; $100 - x$ : $+$ avant $100$, $-$ après. Produit : $-$, $0$, $+$, $0$, $-$.  
> $B(x) > 0 \iff x \in \left]20\,;100\right[$ (contenu dans $[0\,;120]$). L’entreprise est bénéficiaire pour une production strictement comprise entre $2\,000$ et $10\,000$ objets.

**F4.**

> a) $A(n) = 30$ ; $B(n) = 10 + 4n$.  
> b) $10 + 4n < 30 \iff 4n < 20 \iff n < 5$. La formule B est strictement moins chère pour $0$, $1$, $2$, $3$ ou $4$ séances par mois (à $5$ séances, les deux coûtent $30$ €).

### Exercices atypiques

**H1. (modèle)**

> Le zéro est bien $3$, mais « après le zéro c’est positif » n’est vrai que si $m > 0$. Ici $m = -2 < 0$ : $-2x + 6$ est **positive avant** $3$ et négative après.  
> Correction : $-2x + 6 > 0 \iff -2x > -6 \iff x < 3$ (le sens change en divisant par $-2$). $S = \left]-\infty\,;3\right[$.

**H2.**

> En $x = 1$, le dénominateur $x - 1$ est nul : le quotient **n’existe pas**. Il faut une **double barre**, pas un $0$. Sinon, on risquerait d’inclure $1$ dans une solution de « $\leqslant 0$ » ou « $\geqslant 0$ ». Les signes, eux, sont justes.

**H3.**

> Un produit est négatif quand ses facteurs sont de **signes contraires**, pas quand ils sont tous deux négatifs. Pour $x < -4$, les deux facteurs sont négatifs et le produit est positif : par exemple $(-6) \times (-1) = 6$ pour $x = -5$.  
> Correction par le tableau de signes (D1) : $S = \left]-4\,;1\right[$.

**H4.**

> Pour $x = -3$ (qui vérifie $x \leqslant 1$) : $\dfrac{3}{-3 + 2} = -3$, et $-3 \geqslant 1$ est faux. Le résultat est donc faux.  
> L’erreur : multiplier par $x + 2$ sans connaître son signe. Pour $x < -2$, $x + 2 < 0$ et le sens de l’inégalité aurait dû changer. Il faut comparer à $0$ et faire un tableau de signes (E5) : $S = \left]-2\,;1\right]$.

**I1. (modèle)**

> a) **Vrai** : si $m = 0$, $f(x) = p$ pour tout $x$.  
> b) **Vrai** : pour $x > x_0$, $mx + p = m(x - x_0)$ est un produit de deux nombres strictement positifs.  
> c) **Faux** : $(x - 1)(x - 3)$ vaut $1 \times (-1) = -1 < 0$ en $x = 2$, entre ses zéros $1$ et $3$. Le signe entre les zéros dépend des coefficients.  
> d) **Vrai** : $f(2) - f(1) = m(2 - 1) = m$, donc $m > 0$ et $f$ est croissante.

**I2.**

> Soit $f(x) = mx + p$. D’une part $f\left(\dfrac{a + b}{2}\right) = m\dfrac{a + b}{2} + p$. D’autre part $\dfrac{f(a) + f(b)}{2} = \dfrac{ma + p + mb + p}{2} = \dfrac{m(a + b) + 2p}{2} = m\dfrac{a + b}{2} + p$. Les deux expressions sont égales.

**I3.**

> a) $(x - 1)(x - 5) = x^2 - 5x - x + 5 = x^2 - 6x + 5$.  
> b) $x^2 - 6x + 5 < 0 \iff (x - 1)(x - 5) < 0$. Zéros $1$ et $5$ ; les deux facteurs ont un coefficient positif. Produit : $+$, $0$, $-$, $0$, $+$. $S = \left]1\,;5\right[$.

**I4.**

> Pour $x \neq 0$, on applique l’hypothèse avec $a = 0$ et $b = x$ : $\dfrac{f(x) - f(0)}{x - 0} = 3$, donc $f(x) - f(0) = 3x$, soit $f(x) = 3x + f(0)$. Cette égalité est aussi vraie pour $x = 0$. En posant $p = f(0)$, on a $f(x) = 3x + p$ pour tout réel $x$ : $f$ est affine, de coefficient directeur $3$.

**I5.**

> $(x - 2)^2 \geqslant 0$ pour tout $x$, et $(x - 2)^2 = 0$ seulement en $x = 2$.  
> Le produit est donc strictement positif si et seulement si $(x - 2)^2 > 0$ **et** $x + 1 > 0$, c’est-à-dire $x \neq 2$ et $x > -1$.  
> $S = \left]-1\,;2\right[ \cup \left]2\,;+\infty\right[$. (Dans un tableau de signes, la ligne $(x - 2)^2$ porte $+$, $0$, $+$ : le carré ne change pas de signe en $2$.)

**J1. (modèle)**

> a) $8\,000$ € : sous le seuil, impôt $0$ €. $25\,000$ € : $0{,}2 \times 15\,000 = 3\,000$ €. $40\,000$ € : $0{,}2 \times 20\,000 + 0{,}4 \times 10\,000 = 4\,000 + 4\,000 = 8\,000$ €.  
> b) Sur $[10\,000\,;30\,000]$ : $T(R) = 0{,}2(R - 10\,000) = 0{,}2R - 2\,000$. Pour $R \geqslant 30\,000$ : $T(R) = 4\,000 + 0{,}4(R - 30\,000) = 0{,}4R - 8\,000$. Les deux formules donnent $4\,000$ en $30\,000$ : la courbe ne fait pas de saut.  
> c) Taux marginal : $40$ % (pente du dernier morceau). Taux moyen : $\dfrac{8\,000}{40\,000} = 20$ %.  
> d) $T(30\,000) = 4\,000$, revenu après impôt $26\,000$ € ; $T(31\,000) = 12\,400 - 8\,000 = 4\,400$, revenu après impôt $26\,600$ €. Il **augmente** de $600$ € : seuls les $1\,000$ € supplémentaires sont taxés à $40$ %.

**J2.**

> a) $g(x) = 0 \iff x = 1$ ou $x = 5$ (produit nul).  
> b) $-(x - 1)(x - 5)$ : le produit $(x - 1)(x - 5)$ a pour signes $+$, $0$, $-$, $0$, $+$ ; le signe $-$ devant les inverse : $g(x)$ est négatif sur $\left]-\infty\,;1\right[$, nul en $1$, positif sur $\left]1\,;5\right[$, nul en $5$, négatif sur $\left]5\,;+\infty\right[$.  
> c) Abscisse du sommet : $\dfrac{1 + 5}{2} = 3$ ; ordonnée : $g(3) = -(2)(-2) = 4$. Sommet $(3\,;4)$.  
> d) $g(x) = -(x^2 - 6x + 5) = -x^2 + 6x - 5$ et $4 - (x - 3)^2 = 4 - x^2 + 6x - 9 = -x^2 + 6x - 5$ : égalité. Comme $(x - 3)^2 \geqslant 0$, $g(x) \leqslant 4 = g(3)$ : $4$ est le maximum de $g$, atteint en $3$.

**J3.**

> a) $-5(t + 1)(t - 3) = -5(t^2 - 3t + t - 3) = -5(t^2 - 2t - 3) = -5t^2 + 10t + 15$.  
> b) Pour $t \geqslant 0$, $t + 1 > 0$, donc $-5(t + 1) < 0$ et $h(t)$ est du signe contraire de $t - 3$ : $h(t) \geqslant 0 \iff t - 3 \leqslant 0 \iff t \leqslant 3$. La balle est en l’air pendant $3$ s, de $t = 0$ à $t = 3$ (elle touche le sol à $t = 3$).  
> c) $h(t) > 15 \iff -5t^2 + 10t > 0 \iff -5t(t - 2) > 0 \iff t(t - 2) < 0$. Zéros $0$ et $2$, produit négatif entre eux : $t \in \left]0\,;2\right[$. La balle est au-dessus de $15$ m (hauteur du balcon) entre $0$ et $2$ s.

**J4.**

> On compare à $0$ : $\dfrac{2x - 1}{x + 3} - 1 \leqslant 0 \iff \dfrac{2x - 1 - (x + 3)}{x + 3} \leqslant 0 \iff \dfrac{x - 4}{x + 3} \leqslant 0$.  
> Zéro $4$ ; valeur interdite $-3$. $x - 4$ : $-$ avant $4$, $+$ après ; $x + 3$ : $-$ avant $-3$, $+$ après.  
> Quotient : $+$ sur $\left]-\infty\,;-3\right[$, double barre, $-$ sur $\left]-3\,;4\right[$, $0$ en $4$, $+$ ensuite. $S = \left]-3\,;4\right]$.

**K1. (modèle)**

> La fonction calcule $y = mx + p$ et renvoie son signe sous forme de texte. Ligne par ligne :  
> $x = 1$ : $2 - 4 = -2$ et $-1 + 3 = 2$ ; $x = 2$ : $0$ et $1$ ; $x = 3$ : $2$ et $0$. Affichage :
>
> ```
> 1 - +
> 2 0 +
> 3 + 0
> ```
>
> On retrouve les zéros $2$ de $2x - 4$ et $3$ de $-x + 3$ (exemple guidé 6).

**K2.**

> $(2 \times (-5) - 4)(5 + 3) = (-14) \times 8 = -112$ ; en $0$ : $(-4) \times 3 = -12$ ; en $2{,}5$ : $1{,}0 \times 0{,}5 = 0{,}5$ ; en $5$ : $6 \times (-2) = -12$. Affichage : `-5 -112`, `0 -12`, `2.5 0.5`, `5 -12`.  
> Ici, on **sait** que les seuls zéros sont $2$ et $3$, et que chaque facteur affine garde un signe constant entre deux zéros consécutifs ; le produit aussi, par la règle des signes. Une valeur par intervalle ($0$ dans $\left]-\infty\,;2\right[$, $2{,}5$ dans $\left]2\,;3\right[$, $5$ dans $\left]3\,;+\infty\right[$) donne donc le signe sur tout l’intervalle. Sans cette connaissance des zéros, quelques valeurs calculées ne prouveraient rien.

**K3.**

> Une réponse : $(x + 2)(3 - x)$. Zéros $-2$ et $3$ ; $x + 2$ : $-$ puis $+$ ; $3 - x$ : $+$ puis $-$. Produit : $-$ sur $\left]-\infty\,;-2\right[$, $+$ sur $\left]-2\,;3\right[$, $-$ sur $\left]3\,;+\infty\right[$. Autres réponses : $-(x + 2)(x - 3)$, $(2x + 4)(6 - 2x)$…

**K4.**

> Une réponse : $\dfrac{x - 1}{4 - x}$. Numérateur : zéro $1$, $-$ puis $+$. Dénominateur : nul en $4$, $+$ avant, $-$ après. Quotient : $\dfrac{-}{+} = -$ sur $\left]-\infty\,;1\right[$, $0$ en $1$, $\dfrac{+}{+} = +$ sur $\left]1\,;4\right[$, double barre en $4$, $\dfrac{+}{-} = -$ ensuite. Autre réponse : $\dfrac{1 - x}{x - 4}$.

---

## 10. Liens avec les autres chapitres

- **Chapitre 5** (équations, inéquations) : inéquations du premier degré, produit nul ; ici on les combine dans un tableau de signes.
- **Chapitre 8** (droites) : la courbe d’une fonction affine est la droite $y = mx + p$ ; pente et coefficient directeur sont le même nombre.
- **Chapitre 10** (variations) : la démonstration du § 2 suit la méthode « $a < b$, signe de $f(b) - f(a)$ ».
- **Chapitre 12** (fonctions de référence) : signe de $x^2 - k$, de $\dfrac{1}{x}$, positions relatives de courbes par le signe d’une différence.
- **Chapitre 13** (information chiffrée) : évolutions à taux constant **ajouté** (affine) ou **multiplié** (exponentiel en première).

### Et en première ?

- **1re générale** (mathématiques dans l’enseignement scientifique) : les fonctions affines sont remobilisées, en « travail succinct », et mises en parallèle avec les **suites arithmétiques** (ajouter $m$ à chaque pas).
- **Automatismes de 1re** (générale et technologique) : signe d’une expression du premier degré et d’une expression factorisée du second degré, tracé d’une droite, coefficient directeur par deux points.
- **Second degré** sous la forme $a(x - x_1)(x - x_2)$ : racines par le produit nul et signe par le tableau de signes de ce chapitre (première passerelle du § 5), sans discriminant.
- **1re technologique** : taux de variation et monotonie, puis nombre dérivé : la tangente à une courbe est une droite $y = mx + p$.
- **Épreuve anticipée** (sans calculatrice) : signes et droites y sont des questions à réponse courte.
- Référence : `COMPARAISON-PREMIERE.md` et `sources/`.

---

## 11. Fiche-synthèse

| Je dois savoir… | Comment | Exemple express | S’entraîner |
|---|---|---|---|
| Lire $m$ et $p$ | développer, puis coefficient de $x$ et constante | $2(x - 3) + 1 = 2x - 5$ | A1 |
| Déterminer $f$ affine | $m = \dfrac{f(b) - f(a)}{b - a}$, puis $p$ | $f(2) = 5$, $f(6) = -3$ : $f(x) = -2x + 9$ | A3, A4 |
| Sens de variation | signe de $m$ | $-3x + 2$ : décroissante | série B |
| Signe de $mx + p$ | zéro $-\dfrac{p}{m}$, signe de $m$ à droite | $-2x + 6$ : $+$ avant $3$, $-$ après | série C |
| Tableau d’un produit, d’un quotient | une ligne par facteur, règle des signes, double barre | $(2x - 4)(-x + 3)$ : $-$, $+$, $-$ | série D |
| Inéquation | comparer à $0$, factoriser ou réduire, tableau | $x^2 \leqslant 4x$ : $[0\,;4]$ | série E |

**Pièges à éviter :** lire le signe de $p$ au lieu de $m$ ; écrire « $-$ puis $+$ » sans regarder $m$ ; mettre $0$ sous une valeur interdite ; résoudre un produit facteur par facteur ; multiplier ou diviser par une expression de signe inconnu ; oublier de fermer ou d’ouvrir les crochets selon l’inégalité.

---

*Version v0.1 — chapitre 11 du compendium seconde (27 novembre 2026), rédigé sur le modèle du pilote 01 : 9 exemples guidés, 3 démonstrations (taux d’accroissement constant, variations des fonctions affines, signe de mx + p), 2 passerelles vers la première (parabole a(x − x₁)(x − x₂), barème affine par morceaux), rubrique « Et en première ? », 7 figures SVG (générateur `outils/figures/gen-11-affines.py`), 45 exercices (28 types, 17 atypiques), 100 % corrigés ; résultats recalculés par `outils/relecture/check-11.py`.*
