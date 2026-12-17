# Modèle « mini-ferme » (`bacs-culture` v2.0.0)

Expérience reliée : `bacs-culture-6e` (fiche SV6-05), SVT 6e, leçon L5 « Amélioration de la production
d'aliments par les animaux et les végétaux chlorophylliens ». Statut : brouillon, **à relire par un
professeur de SVT**. L'identifiant `bacs-culture` est conservé pour ne pas casser les liens existants.

## État
- Quatre parcelles de mil souna (A à D, 1,8 m × 1,8 m = 3,24 m², 9 poquets) avec quatre pratiques :
  eau (aucun arrosage, insuffisant, arrosoir chaque jour, goutte-à-goutte, sol inondé), fumure (sans,
  compost et fumier, engrais minéral en microdose), lumière (plein soleil, ombrière), semence (locale,
  améliorée).
- Deux enclos d'embouche de 3 jeunes béliers (environ 25 kg) : alimentation (pâturage seul, + fane
  d'arachide, ration d'embouche), abreuvement (à volonté, limité), soins (vaccinés et déparasités, sans),
  abri (ombragé, plein soleil).
- Semaine 0 à 12, récolte (oui/non), numéro de saison (graine du tirage).

## Règles
- Pratiques choisies avant le semis (semaine 0), verrouillées ensuite ; « Nouvelle saison » remet à 0
  avec un autre tirage.
- Croissance : part de la taille adulte = logistique normalisée (0 au semis, 1 à la semaine 12).
  Taille adulte = 200 cm × eau^0,6 × fumure^0,45 × semence^0,2 (× 1,06 à l'ombre : étiolement).
  Variation de 0,88 à 1,12 d'un pied à l'autre.
- Stades : semis (0), levée (1), tallage (2-4), montaison (5-7), épiaison (8-9), remplissage des grains
  (10-11), maturité (12).
- Rendement (après récolte) = 750 kg/ha × eau × fumure × lumière × semence × (0,96 à 1,04), arrondi à
  10 kg. Coefficients : eau 0,08 / 0,5 / 1 / 1,15 / 0,55 ; fumure 1 / 1,4 / 1,45 ; lumière 1 / 0,5 ;
  semence 1 / 1,25. Grains de la parcelle (g) = rendement (kg/ha) × 3,24 / 10.
- Eau apportée : 0 / 60 / 180 / 120 / 450 L par semaine et par parcelle.
- Embouche : masse = départ (25 kg × 0,94 à 1,06) + GMQ × (0,9 à 1,1) × 7 × semaines.
  GMQ = 30 (pâturage) / 75 (fane) / 150 (ration) g/j × abreuvement (1 ; 0,6) × soins (1 ; 0,65) × abri (1 ; 0,85).
- **Tous ces coefficients sont des ordres de grandeur supposés** (voir sources dans
  `docs/curriculum/validation-log.md`, entrée SV6-05), à vérifier par un professeur ou un agent
  agricole. Le modèle vise les comparaisons qualitatives.

## Valeurs de contrôle (saison 1 ; B compost, C goutte-à-goutte, D ombrière ; enclos 2 ration)
- Semaine 4 : A 45,1 cm ; B 52,8 ; C 50,6 ; D 48,1. Semaine 8 : 178,6 ; 208,9 ; 200 ; 190,8 cm.
- Récolte : A 760 kg/ha (246 g) ; B 1 080 ; C 860 ; D 380 kg/ha. Eau : A 2 160 L, C 1 440 L.
- Moutons à la semaine 12 : enclos 1 27,7 kg ; enclos 2 37,3 kg (GMQ mesuré 148 g/j).

## Limites
Essai de contre-saison (pas de pluie) ; ni ravageurs, ni maladies des plantes ; effets multiplicatifs
indépendants (pas d'interaction eau × fumure) ; embouche très simplifiée.

## Fichiers
`src/lab-engine/models/culture/{modele,moteur}.ts`, `src/lab-engine/experiences/culture-6e.ts`,
`src/lab-engine/web/culture/*`, `src/lab-engine/web/kits/culture.jsx`, objets 3D
`src/lab-engine/web/svt3d/ferme.jsx`. Tests : `tests/unit/labo-culture.test.ts`,
`tests/e2e/labo-culture.spec.js`.
