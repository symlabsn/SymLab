Quatre postes : un torse transparent avec l’appareil urinaire et un rein ouvert, un néphron géant, les analyses de cinq patients inventés, et le bilan de l’eau d’un adulte avec un rein artificiel.

## Ce que calcule le modèle

- **Traceur.** Le produit quitte le sang selon exp(−t ÷ 5), t en minutes. Il est visible dans les reins dès la première minute, dans le bassinet vers 4 minutes, dans la vessie vers 7 minutes ; le suivi dure 15 minutes. Avec un uretère bouché, la vessie n’en reçoit que la moitié.
- **Filtration.** 180 L par jour pour les deux reins (125 mL par minute). Sang reçu : 1,2 L par minute, soit 1 728 L par jour. Le filtrat a la composition du plasma sans protéines : glucose 1 g/L, sels (sodium et chlore) 7 g/L, urée 0,3 g/L.
- **Volume dans le tube.** 180 L dans la capsule, 60 L à la fin du premier tube, 36 L à la fin de l’anse, 18 L à la fin du deuxième tube, 1,5 L à la sortie ; interpolation linéaire entre ces repères.
- **Glucose.** Repris dans le premier tube, au plus 324 g par jour (225 mg par minute). Le glucose apparaît donc dans l’urine au-dessus de 324 ÷ 180 = 1,8 g/L dans le plasma. À 2,5 g/L : 450 − 324 = 126 g rejetés, soit 36 g/L dans 3,5 L d’urine.
- **Urée.** 54 g filtrés, 30 g rejetés par jour : 20 g/L dans 1,5 L.
- **Billes.** Une bille d’eau représente 1,5 L par jour, une bille de sels 30 g, de glucose 5 g, d’urée 2 g, de protéines 1 g. Chaque bille quitte le tube à l’endroit où le modèle la fait réabsorber.
- **Bilan de l’eau.** Urine = boisson + 1,3 L (aliments et eau produite par les cellules) − 0,9 L (souffle, peau, selles) − sueur, avec un minimum de 0,7 L. Eau du corps : 42 L pour 70 kg.
- **Urée du sang.** Sans rein : + 30 ÷ 42 ≈ 0,7 g/L par jour. Dialyse aux jours 2, 4 et 6 : chaque séance ramène l’urée à 35 % de sa valeur.

## Limites

- Les volumes et concentrations sont des moyennes scolaires. Les sels regroupent le sodium et le chlore. La sécrétion n’est pas animée : elle est seulement citée dans le cours.
- Le néphron est déroulé et agrandi environ 100 fois. Les longueurs relatives des segments sont adaptées à la lecture.
- L’urée varie de façon linéaire le long du premier tube, puis reste constante. En réalité, elle circule aussi dans la pyramide.
- Le bilan de l’eau ignore la soif et les hormones, qui commandent la réabsorption.
- Les patients sont inventés. Les analyses ne remplacent pas un avis médical.
- Le corps du torse est celui d’un enfant de 1,26 m ; les reins y sont légèrement agrandis.

## Vérifications

`tests/unit/labo-rein.test.ts` : traceur, trajet de l’urine, composition du filtrat et de l’urine, seuil du glucose, cohérence des cinq patients, bilan de l’eau, urée avec et sans dialyse, protocole complet et trois défis.
