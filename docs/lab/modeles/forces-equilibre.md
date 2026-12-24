# Modèle « forces-equilibre » (1.0.0)

Atelier « Tirer, pousser, équilibrer » (`forces-equilibre-3e`, PC 3e, chapitre P3).

## Ce que calcule le modèle
- Intensité de la pesanteur arrondie à 10 N/kg, comme dans les exercices du chapitre.
- Objet suspendu ou posé : T = min(traction, P), R = P − T ; au-delà de P, l’objet est soulevé.
- Plaque de poids négligeable, fils idéaux, poulies sans frottement. Lâchée avec deux masses égales, elle se place de façon que les deux points d’attache soient sur la droite des poulies. Avec deux masses différentes, elle est entraînée jusqu’à la poulie du côté le plus chargé.
- Armoire de 40 kg, large de 90 cm, haute de 190 cm, chargée de 0 à 40 kg. Glissement si F cos a > µ (P − F sin a) ; basculement autour de l’arête avant si F (h cos a + l sin a) > P l / 2. Le seuil le plus bas l’emporte. Coefficients : carrelage 0,3 ; ciment 0,5 ; sable 0,7.
- Interaction : une seule valeur calculée, affichée par les deux capteurs (principe des actions réciproques). Aimants : F = F0 / (1 + d/d0)³ ; ressort : 0,5 N/cm, longueur à vide 8 cm.

## Limites
Même coefficient de frottement au départ et en mouvement ; décroissance de la force magnétique choisie pour l’ordre de grandeur, pas mesurée ; mouvement de la plaque dessiné avec un amortissement arbitraire.

## Vérifications
`tests/unit/labo-forces.test.ts` : partage du poids, alignement à l’équilibre pour tous les trous et quatre hauteurs de poulie, seuils de glissement et de basculement, protocole joué en entier, défis.
