## Ce que calcule le modèle

- **Reconnaître** : neuf solutions avec un pH moyen fixe. Le BBT est jaune sous 6,0, vert de 6,0 à 7,6, bleu au-dessus. Le papier pH arrondit à l’unité, le pH-mètre affiche le dixième. La couleur du bissap masque celle du BBT : le test est noté « illisible ».
- **Doser** : acide fort et base forte. Les quantités de H⁺ et de OH⁻ se compensent une pour une ; le pH vient de l’excès de l’une ou de l’autre, avec le produit ionique 10⁻¹⁴. La burette contient 25 mL à 0,1 mol/L, l’équivalence est à `C × V ÷ 0,1`. La loupe montre 7 pastilles par millimole. L’échauffement utilise 57 kJ par mole d’eau formée.
- **Calcaire** : `CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂`. La quantité dissoute est limitée par l’acide ou par le bloc de 10 g ; elle suit une loi exponentielle dont la durée dépend de l’acide choisi. Le volume de gaz est compté avec 24 L/mol.

## Limites

- Les pH des produits courants varient d’un échantillon à l’autre.
- Le vinaigre est un acide faible : seule sa réaction plus lente est représentée.
- La durée de l’attaque du calcaire est un ordre de grandeur.
- La solubilité du dioxyde de carbone dans l’eau est négligée.

## Vérifications

`tests/unit/labo-acides.test.ts` : couleurs et natures, volume équivalent, pH 7 à l’équivalence, saut d’une goutte à l’autre, électroneutralité à chaque ajout, dosage inverse, stœchiométrie du calcaire, protocole complet et trois défis.
