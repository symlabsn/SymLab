Quatre postes : un flacon de levures avec ou sans air, cinq pâtes à pain à cinq températures, deux pots de lait dans une étuve, et deux cultures de levures à compter.

## Ce que calcule le modèle

- **Température.** L’activité d’un microbe, de 0 à 1, suit le modèle des températures cardinales (Rosso et coll., 1993) : γ(T) = (T − Tmax)(T − Tmin)² ÷ [(Topt − Tmin)((Topt − Tmin)(T − Topt) − (Topt − Tmax)(Topt + Tmin − 2T))]. Levures : 2, 35 et 47 °C. Ferments lactiques : 15, 43 et 52 °C.
- **Flacon.** 200 mL d’eau, 2 g de glucose. Le glucose disparaît à vitesse constante : 1 g par heure sans air, 0,4 g par heure avec air, multipliés par γ. Les masses suivent les équations : 180 g de glucose donnent 92 g d’éthanol et 88 g de CO₂ (fermentation), ou, avec 192 g de O₂, 264 g de CO₂ et 108 g d’eau (respiration). Gaz : 24 L par mole. Le ballon est à l’échelle de ce volume.
- **Bandelettes.** Positives au-dessus de 0,1 g/L.
- **Pâte.** V = 40 × (1 + 1,9 × (1 − exp(−0,0166 γ t))) en mL, t en minutes : la pâte double en 45 minutes environ à 35 °C.
- **Lait.** Une courbe en S selon γ × t : pH de 6,6 à 4,2 ; le lait caille à pH 4,6, au bout de 4 h 05 à 43 °C. Acide lactique : jusqu’à 9 g/L ; 342 g de lactose donnent 360 g d’acide.
- **Comptage.** Croissance logistique à partir de 10 millions de levures par mL : plafond 135 avec air (0,6 par heure), 35 sans air (0,45 par heure). Le glucose utilisé est proportionnel aux levures formées. Un rectangle de cellule de Malassez (0,01 mm³) et une dilution par 20 donnent 2 millions de levures par mL pour une levure comptée.
- **Énergie.** 16 kJ par gramme de glucose respiré, 1,2 kJ par gramme fermenté (énergies libres standard de 2 870 et 218 kJ par mole environ).

## Limites

- En présence de beaucoup de sucre, de vraies levures fermentent un peu même avec de l’air (effet Crabtree). L’atelier sépare les deux cas.
- Le CO₂ dissous n’est pas compté. Les levures n’ont aucune réserve : sans glucose, rien ne se passe.
- Au-delà de la température maximale, la mort est immédiate. En réalité, elle prend quelques minutes.
- La pâte ne retombe jamais. Le lait du témoin est supposé sans microbes.
- Les levures sont dessinées trois fois trop grosses par rapport au quadrillage, pour être faciles à toucher.

## Vérifications

`tests/unit/labo-fermentation.test.ts` : températures cardinales, conservation de la masse, témoins, heure de prise du lait, doublement de la pâte, comptage, protocole complet et trois défis.
