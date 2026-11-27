# 3. Puissances, racines carrées, calcul numérique — plan du chapitre

- Partie du programme : **Nombres et calculs, algèbre** (BO n° 14 du 2 avril 2026).
- Statut : **RÉDIGÉ (v0.1) — voir cours-et-exercices.md**.
- Format : `cours-et-exercices.md` + `figures/*.svg` (convention du README, § 3).

## Sections prévues

- § 1 Puissances entières relatives : règles (rappel + justification)
- § 2 Racines carrées : définition, √(a²) = |a|, √(ab) = √a √b, √a/√b
- § 3 Simplifier, rendre un dénominateur rationnel (★★)
- § 4 Écritures fractionnaires et calculs mixtes
- § 5 Notation scientifique, ordres de grandeur (automatismes)

## Démonstrations du programme

- Pour a, b ≥ 0 : √(ab) = √a √b

## Exemples d’algorithme du programme (Python)

- Première puissance d’un nombre dépassant un seuil

## Pour aller plus loin (★★★, facultatif)

- √(a + b) ≤ √a + √b (★★★)

## Passerelles vers la première (★★★, facultatif, HORS PROGRAMME DE SECONDE)

> Chaque passerelle est signalée dans le cours par « *Passerelle vers la première (★★★, hors programme de seconde).* », placée après le cœur du chapitre, sans exercice obligatoire (au plus 2 exercices ★★★ dans la série atypique).

- Seuil sur les puissances (algorithme du programme) relu comme une suite : u(n) = u(0) × qⁿ, premier n tel que u(n) dépasse un seuil (boucle while) — 1re : suites géométriques
- Écrire √a = a^(1/2) et constater que les règles des puissances restent vraies (a^(1/2) × a^(1/2) = a) — 1re générale : exposant 1/n, fonctions exponentielles
