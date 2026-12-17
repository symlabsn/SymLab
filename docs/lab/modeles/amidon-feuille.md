# Modèle « plantes sous cloche : production d'amidon » (`amidon-feuille` v2.0.0)

Expérience reliée : `amidon-feuille-6e`, SVT 6e, leçon L4 « La production d'aliments par les
végétaux chlorophylliens » (fiche SV6-04 des directives du 2026-12-17).
Statut : brouillon, **à vérifier scientifiquement et pédagogiquement par un professeur de SVT**.

## Montage
Deux géraniums à feuilles panachées (centre vert, bordure blanche sans chlorophylle), chacun sous
une cloche de verre d'environ 20 L posée sur une plaque. Pour chaque cloche, l'élève règle :
- la **lumière** : lampe éteinte, 25, 50 ou 100 % ;
- l'**eau** : plante arrosée, ou sol sec depuis 5 jours (la plante flétrit) ;
- l'**air** : air normal (420 ppm de CO₂), coupelle de **potasse** (absorbe le CO₂) ou bécher de
  bicarbonate et de vinaigre (air **enrichi** à 1 200 ppm au départ).

Un capteur de CO₂ dans chaque bouchon trace sa courbe sur une console (relevé toutes les 30 min).
Trois feuilles par plante se touchent (A1 à A3, B1 à B3) : cache en aluminium, prélèvement, test.

## Règles (semi-quantitatives)
Pas de calcul : 15 min. Pour chaque cloche, rythme de fabrication P = fL × fE × fC (1 = lampe à
100 %, plante arrosée, 420 ppm) :
- fL = (1 − e^(−2,3 L/100)) / (1 − e^(−2,3)) : croît vite puis plafonne (L en %) ;
- fE = (t − 0,3) / 0,6 borné à [0, 1], t = turgescence (1 arrosée ; 0,3 sol sec ; reprise de
  0,25 par heure après arrosage) : une plante flétrie ferme ses stomates ;
- fC = [C / (C + 300)] / [420 / 720], C = CO₂ de la cloche en ppm.

Gaz dans la cloche (ppm par heure) : la plante absorbe 75 × P, la plante et le sol du pot rejettent
18 (respiration), la potasse absorbe 2,5 × C. Dioxygène : rejeté autant que le CO₂ absorbé,
consommé autant que le CO₂ respiré ; 1 ppm = 0,02 mL dans 20 L. « Matière fabriquée » ≈ 1,23 mg
de glucides par mL de dioxygène rejeté (bilan net).

Amidon d'une partie verte (unités arbitraires, 0 à 1) : + 0,17 × P par heure si elle reçoit la
lumière (pas sous le cache), − 0,02 par heure dans toutes les parties (respiration, transport).
Une plante restée à la lumière les jours précédents part de 0,8 ; 48 h d'obscurité l'épuisent. La
partie blanche n'en contient jamais. Après 48 h d'obscurité, les cloches sont refermées sur un air
neuf (capteurs remis au départ).

Lecture à l'eau iodée : **bleu-noir** si amidon ≥ 0,5, **bleu pâle** si ≥ 0,3, **brun-jaune**
sinon. Lisible seulement après décoloration (eau bouillante puis alcool chaud) ; sinon la
chlorophylle masque la couleur (état `verte-masquee`, diagnostic `feuille-non-decoloree`).

Valeurs de contrôle (après 48 h d'obscurité, tests unitaires) :
- référence (100 %, arrosée, air normal) : 2 h brun-jaune, 3 h bleu pâle, 4 h bleu-noir ;
  CO₂ de 420 à 227 ppm en 4 h ; il remonte la nuit ;
- potasse : CO₂ ≈ 6 ppm, feuille brun-jaune même après 6 h ;
- air enrichi : bleu-noir dès 3 h (le témoin n'est que bleu pâle) ;
- sol sec : brun-jaune ; lampe à 25 % : brun-jaune à 4 h, bleu pâle à 8 h.

Diagnostics : `sans-deamidonnage`, `plusieurs-differences` (les cloches diffèrent par plus d'un
facteur), `fletrie-A|B`, `ordre-test`, `feuille-non-decoloree`.

## Limites
- Amidon en unités arbitraires ; durées indicatives (48 h, environ 4 h), température constante.
- Valeurs de CO₂ indicatives pour une cloche de 20 L ; vitesses d'absorption choisies pour que les
  résultats classiques apparaissent en quelques heures.
- Sels minéraux, ouverture réelle des stomates et température non modélisés en détail.

## Fichiers
`src/lab-engine/models/amidon/{modele,moteur}.ts`, `src/lab-engine/experiences/amidon-6e.ts`,
`src/lab-engine/web/amidon/*`, `src/lab-engine/web/kits/amidon.jsx`, bibliothèque 3D
`src/lab-engine/web/svt3d/{plantes,verrerie}.jsx`.
Tests : `tests/unit/labo-amidon.test.ts`, `tests/e2e/labo-amidon.spec.js`.
