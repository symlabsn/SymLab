# Modèle « membres et déplacement » (`membres-animaux` v2.0.0)

Expérience reliée : `membres-deplacement-6e` (fiche SV6-06), SVT 6e, leçon L6 « Déplacement chez les
animaux : adaptation aux déplacements en milieu terrestre, aérien et aquatique ». Statut : brouillon,
**à relire par un professeur de SVT**. La version 1.0.0 (cheval, chien, Homme, grenouille mesurés au
mètre ruban) est remplacée.

## État
- Animal choisi : cheval (450 kg, membre antérieur bras 30 cm + avant-bras 36 cm + main 52 cm),
  pigeon biset (350 g, envergure 65 cm ; aile 4,5 + 5,5 + 6 cm), tilapia du Nil (500 g, 30 cm ;
  nageoires caudale, dorsale, anale, pectorales, pelviennes).
- Milieu de l'essai : terre, air ou eau ; allure (ou repos) ; piste de 10, 25, 50 ou 100 m ; couche
  d'anatomie (corps entier, organes locomoteurs, squelette) ; couches déjà vues pour chaque animal ;
  essai chronométré ; tableau d'adaptation (3 animaux × organes, forme du corps, revêtement).

## Règles
- Allures (vitesse m/s ; cycles/s) : cheval pas 1,75 ; 0,95 — trot 3,9 ; 1,4 — galop 12,1 ; 2 — nage
  1,1 ; 0,9. Pigeon vol battu 17 ; 7 — vol plané 11 ; 0 — marche 0,45 ; 2,5. Tilapia nage lente 0,45 ;
  2,5 (1,5 longueur/s) — nage rapide 1,2 ; 6 (4 longueurs/s).
- Impossible : cheval dans l'air, pigeon dans l'eau, tilapia sur terre et dans l'air (message de
  raison, mesure enregistrée « impossible »).
- Temps (s, au dixième) = distance ÷ vitesse ; cycles = temps × cadence ; distance par cycle =
  vitesse ÷ cadence. Le temps n'existe qu'après « Chronométrer » pour la configuration exacte
  (animal, milieu, allure, distance) ; vitesse mesurée = distance ÷ temps chronométré.
- Eau ÷ air : rapport des masses volumiques ≈ 833 (1 000 et 1,2 kg/m³).
- Valeurs : ordres de grandeur publiés (sources dans `docs/curriculum/validation-log.md`, entrée
  SV6-06). La cadence du vol battu (7 battements/s) est une estimation.

## Valeurs de contrôle
- Cheval au galop sur 100 m : 8,3 s ; 16,5 foulées ; 12,05 m/s = 43,4 km/h ; 6,06 m par foulée
  (modèle : 12,1 m/s = 43,6 km/h ; 6,05 m par foulée). Question : 43 km/h (± 1).
- Pigeon, vol battu sur 100 m : 5,9 s, 61 km/h. Tilapia, nage rapide : 4,3 km/h ; cheval qui nage :
  4 km/h.
- Membre antérieur du cheval : 118 cm ; aile du pigeon : 16 cm.

## Rendu
Berge du fleuve en bloc-diagramme (`src/lab-engine/web/svt3d/berge.jsx`) : piste de terre avec
piquets tous les 5 m, ciel, fleuve en coupe derrière une vitre ; le décor défile à la vitesse de
l'animal. Trois animaux articulés (`src/lab-engine/web/svt3d/locomotion.jsx`, maillages à os) :
cheval (pas, trot, galop, nage ; cinématique inverse des membres), pigeon (battements, repli de
l'aile, plumes portées par les os de la main, marche), tilapia (onde du corps, nageoires). Couches :
corps en verre bleuté, organes colorés (bleu bras, vert avant-bras, orange main ou caudale),
squelette avec étiquettes attachées aux os. Vue 2D légère : berge en coupe et silhouettes.

## Limites
Animaux adultes moyens ; terrain plat ; pas de fatigue ni d'accélération ; le chronomètre n'a pas
d'erreur de déclenchement ; les temps longs sont accélérés à l'écran ; les trois animaux sont à la
même échelle.

## Fichiers
`src/lab-engine/models/membres/{modele,moteur}.ts`, `src/lab-engine/experiences/membres-6e.ts`,
`src/lab-engine/web/membres/*`, `src/lab-engine/web/kits/membres.jsx`. Tests :
`tests/unit/labo-membres.test.ts`, `tests/e2e/labo-membres.spec.js`.
