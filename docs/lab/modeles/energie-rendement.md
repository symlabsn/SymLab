## Ce que calcule le modèle

- **Chute.** Un objet de masse m (0,4 ; 1,5 ou 10 kg) lâché de h (1 à 10 m), g = 10 N/kg, sans frottement : Ep = m g y, Ec = m g (h − y), Em constante, v = √(2 g (h − y)). Une fois l’objet arrêté au sol, toute l’énergie est passée dans le choc (énergie thermique et déformation).
- **Chaîne d’énergie.** Une source de 12 V (batterie 90 %, panneau solaire 20 %, dynamo 60 %) alimente un récepteur (lampe à incandescence 20 W et 5 %, DEL 2,5 W et 40 %, moteur 30 W et 70 %, résistance 60 W et 85 %). Le modèle donne I = P ÷ U, R = U ÷ I, l’énergie prise à la source, reçue et utile pendant la durée choisie, et le rendement total, produit des deux rendements. Avec la résistance, 0,5 kg d’eau part de 25 °C (4 180 J/(kg·K)), sans dépasser 100 °C.
- **Maison.** Énergie de chaque appareil : n × P × heures. Mois de 30 jours. Prix par tranches (82 ; 136,49 ; 159,36 F CFA par kWh). Le film de la journée additionne la même énergie heure par heure ; le réfrigérateur marche par cycles de 2 h.

## Limites

- Frottements de l’air négligés ; l’objet est dessiné plus gros que la réalité.
- Rendements moyens et constants ; ils dépendent en vrai de l’appareil et de son usure.
- Panneau supposé en plein soleil (1 000 W/m²).
- Prix hors taxes communales, TVA et redevance ; tarif domestique petite puissance de janvier 2026.

## Vérifications

`tests/unit/labo-energie.test.ts` : conservation pendant la chute, bilan énergétique des douze chaînes, effet Joule, prix par tranches, égalité entre le compteur du film et la consommation du jour, protocole complet et trois défis.
