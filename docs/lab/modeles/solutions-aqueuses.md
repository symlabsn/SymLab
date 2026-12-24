## Ce que calcule le modèle

Trois postes, avec une eau à 20 °C.

- **Dissoudre** : la balance affiche la masse posée, coupelle comprise (12,4 g) tant que la tare n’est pas faite. La fiole contient 50, 100 ou 250 mL au trait. `Cm = m ÷ V` et `C = Cm ÷ M`, avec le volume **réellement** versé. La solution est prête si tout est dissous, si le mélange est fait et si le bas du ménisque est au trait, à 0,25 mL près.
- **Diluer** : la solution mère de sulfate de cuivre est à 0,5 mol/L. La quantité de matière prélevée par la pipette (5, 10 ou 20 mL) se retrouve dans la fiole fille : `C₂ = C₁ × V₁ ÷ V₂`.
- **Saturer** : la masse dissoute est limitée par la solubilité (sel 360, sucre 2 000, sulfate de cuivre 320 g par litre d’eau) ; le reste forme le dépôt.

La couleur du sulfate de cuivre suit une loi en exponentielle de la concentration, choisie pour rester lisible à l’écran de 0,02 à 0,5 mol/L.

Dans la scène, 1 unité vaut 10 cm. Le niveau du liquide dans la fiole vient de l’intégration de son profil : 1 mL dans le col déplace le ménisque d’environ 8 mm.

## Limites

- Les solubilités dépendent de la température ; ici elle est fixe.
- Au poste « Saturer », la concentration est rapportée au volume d’eau, pas au volume final de la solution.
- L’augmentation de volume due au soluté est négligée dans la fiole : on complète au trait.
- La durée de dissolution est raccourcie.

## Vérifications

`tests/unit/labo-solutions.test.ts` : 2,5 g dans 100 mL (25 g/L, 0,1 mol/L), tare oubliée, trait dépassé, conservation de la quantité de matière pour les neuf dilutions possibles, saturation du sel, ordre des teintes, protocole complet et trois défis.
