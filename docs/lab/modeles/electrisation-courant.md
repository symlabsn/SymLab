# Modèle « electrisation-courant » (1.0.0)

Atelier « Des charges en mouvement » (`electrisation-3e`, PC 3e, chapitre P5).

## Ce que calcule le modèle
- Charge d’une baguette après n allers-retours : Q = signe × 50 nC × rendement × (1 − exp(−n / 6)), multipliée par 0,25 dans l’air humide. Rendements : ébonite 1 (laine) ou 0,7 (soie), PVC 0,8 ou 0,5, verre 0,5 ou 1, acier tenu à la main 0. Le chiffon porte la charge opposée ; nombre d’électrons = |Q| / 1,6 × 10⁻¹⁹ C.
- Confettis soulevés : 0,8 par nanocoulomb, 40 au plus, à partir de 4 nC.
- Deux baguettes de 40 nC : F = 9 × 10⁹ × q² / d², avec d de 4 à 20 cm ; répulsion si les signes sont égaux, attraction sinon. La baguette mystère est positive.
- Électroscopes : la charge se partage également à travers un barreau conducteur (cuivre, acier), elle reste à gauche avec un isolant (verre, bois sec, PVC). Écart des feuilles : 38° × |q|^0,6.
- Solutions, même pile et mêmes électrodes : 0 (eau distillée, eau sucrée, huile), 2 mA (robinet), 8 mA (citron), 20 mA (eau salée) ; Q = I t et n = Q / e.

## Limites
Charges, confettis et intensités : ordres de grandeur. Force calculée entre charges ponctuelles placées au bout frotté. La très faible conductivité de l’eau distillée est négligée. Pas d’électrolyse visible aux électrodes. Les ions sont dessinés très agrandis et leur vitesse n’est pas à l’échelle.

## Vérifications
`tests/unit/labo-electrisation.test.ts` : croissance et limite de la charge, bilan nul, loi de Coulomb, partage de la charge, Q = I t, protocole joué en entier, défis.
