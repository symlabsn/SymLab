## Ce que calcule le modèle

- **À l’air** : cinq lames de 10 cm × 20 cm × 1 mm (20 cm³). La masse vient de la masse volumique. L’épaisseur perdue est `2 × vitesse × durée`, avec une vitesse par face pour un climat sec et pour une côte salée. La part de surface couverte suit une loi exponentielle ; le vert-de-gris apparaît ensuite sur le cuivre. Une lame de fer dont l’épaisseur perdue atteint 1 mm est percée.
- **Dans la flamme** : la part oxydée est `durée ÷ durée complète`, bornée à 1 ; la durée complète dépend du métal et du gaz. La masse de dioxygène fixée vient de l’équation-bilan : 64 g pour 168 g de fer, 96 g pour 108 g d’aluminium, 32 g pour 130 g de zinc, 127 g de cuivre ou 414 g de plomb.
- **Dans l’acide** : `n(H₂) = min(n(M) × z ÷ 2, n(H⁺) ÷ 2)`, atteint selon une loi exponentielle ; l’aluminium démarre après un retard de 2 min (alumine). Le cuivre et le plomb ne réagissent pas. Le volume est compté avec 24 L/mol. Un tube « aboie » à partir de 4 mL de gaz.

## Limites

- Les vitesses d’usure et les durées sont des ordres de grandeur ; un métal réel s’use aussi par piqûres.
- Les fumées d’oxyde ne font pas perdre de matière.
- Le plomb est en réalité très lentement attaqué par l’acide chlorhydrique.
- Au-delà de 250 mL, l’éprouvette déborde : le volume calculé reste affiché.

## Vérifications

`tests/unit/labo-metaux.test.ts` : masses des lames, usure plus rapide sur la côte, fer percé, conservation de la masse pour les cinq oxydations, stœchiométrie des attaques, réactif limitant, retard de l’aluminium, protocole complet et trois défis.
