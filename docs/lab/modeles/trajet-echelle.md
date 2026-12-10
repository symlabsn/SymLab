# Modèle « plan à l'échelle et moto » (trajet-echelle 1.0.0)

Atelier : `trajet-echelle-5e` (Maths 5e, A4 « Proportionnalité »). Statut : brouillon, à relire par un professeur de mathématiques.

## Principe
- Plan d'un quartier **fictif** (30 cm × 18 cm) : École (4 ; 4), Marché (16 ; 4), Dispensaire (16 ; 13), Puits (26 ; 4), en cm. Positions inventées pour l'atelier : aucune distance réelle du Sénégal.
- Trajet en ligne droite ; longueur sur le plan lue à la règle au millimètre.
- Échelle 1/E (E = 5 000, 10 000 ou 20 000) : distance réelle (m) = longueur plan (cm) × E / 100.
- Moto à vitesse constante v (10 à 60 km/h, pas de 5) : v × 1000 / 60 mètres par minute ; distance parcourue = min(distance du trajet, mètres par minute × t). Le chronomètre avance par 1 ou 5 minutes.
- Part du trajet parcourue = distance parcourue / distance du trajet × 100, au dixième.
- Changer un réglage ramène la moto au départ.

## Valeurs témoins
- École → Marché : 12 cm ; à 1/10 000 : 1 200 m. École → Dispensaire : 15 cm ; 1 500 m à 1/10 000, 3 000 m à 1/20 000.
- 30 km/h = 500 m/min : 500, 1 000, 1 500 m à 1, 2, 3 min (33,3 % à 1 min). 45 km/h : arrivée en 2 min.
- Marché → Puits : 10 cm ; 2 km à 1/20 000.

## Fichiers
`src/lab-engine/models/trajet/{modele,moteur}.ts`, `src/lab-engine/experiences/trajet-5e.ts`,
`src/lab-engine/web/trajet/*`, `src/lab-engine/web/kits/trajet.jsx`.
Tests : `tests/unit/labo-trajet.test.ts`, `tests/e2e/labo-trajet.spec.js`.
