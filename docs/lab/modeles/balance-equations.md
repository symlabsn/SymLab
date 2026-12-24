# Modèle « balance et équations » (balance-equations 1.0.0)

Atelier : `balance-equations-4e` (Maths 4e, A3). Statut : brouillon.

- Équation a·x + b = c·x + d, avec a, c de 0 à 6 (sacs) et b, d de 0 à 20 (poids de 1 kg). La solution est une fraction exacte : x = (d − b)/(a − c).
- La masse réelle d'un sac est cette solution ; l'écart entre les plateaux est calculé à chaque geste. L'ardoise n'écrit que les étapes en équilibre.
- « Partager » n'est possible que sous la forme k·x = n, en équilibre : on garde une part sur k.
- a = c et b = d : l'égalité est vraie pour tout x. a = c et b ≠ d : aucune solution (la balance penche toujours ; un sac y pèse 3 kg, valeur choisie pour l'affichage).
- Trois problèmes à traduire (quantité, âge, budget) : l'équation est acceptée dans les deux sens.

Témoins : 3x + 2 = x + 8 → 3 ; 4x + 1 = x + 6 → 5/3 ; x + 12 = 3x → 6 ; 5x + 4 = 19 → 3.

Limites : nombres positifs seulement sur la balance.

Fichiers : `src/lab-engine/models/balance/*`, `src/lab-engine/web/balance/*`, `src/lab-engine/web/kits/balance.jsx`, `src/lab-engine/web/commun/boutique.jsx`, `src/lab-engine/experiences/balance-4e.ts`. Tests : `tests/unit/labo-balance.test.ts`, `tests/e2e/labo-4e.spec.js`.
