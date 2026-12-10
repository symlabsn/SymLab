# Modèle « bandes de fractions » (bandes-fractions 1.0.0)

Atelier : `fractions-5e` (Maths 5e, A3 « Fractions »). Statut : brouillon, à relire par un professeur de mathématiques.

## Principe
- Deux bandes A et B. L'unité est coupée en d parts égales (1 à 60), n parts sont coloriées (0 à 2d) : la bande montre n/d.
- « Couper en k » (k = 2, 3, 4, 5) : n/d devient (n × k)/(d × k) ; la longueur coloriée ne change pas. Refusé au-delà de 60 parts par unité.
- « Regrouper par k » : possible seulement si k divise n et d ; n/d devient (n : k)/(d : k).
- Comparaison exacte par produits en croix (n × d' et n' × d), entiers seulement.
- « A + B bout à bout » et « Retirer B de A » : refusés si les dénominateurs diffèrent ; sinon (n ± n')/d. La différence est refusée si B est plus long que A.
- Encadrement du résultat par deux entiers consécutifs.

## Valeurs témoins
- 12/18 → 6/9 → 2/3 (irréductible) ; regrouper par 4 refusé.
- 2/3 = 8/12, 3/4 = 9/12, 2/3 < 3/4, 2/3 + 3/4 = 17/12, entre 1 et 2.
- 5/6 − 1/4 = 10/12 − 3/12 = 7/12 ; 3/5 = 12/20.

## Fichiers
`src/lab-engine/models/fractions/{modele,moteur}.ts`, `src/lab-engine/experiences/fractions-5e.ts`,
`src/lab-engine/web/fractions/*`, `src/lab-engine/web/kits/fractions.jsx`.
Tests : `tests/unit/labo-fractions.test.ts`, `tests/e2e/labo-fractions.spec.js`.
