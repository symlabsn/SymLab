# Modèle « anatomie animale » (`anatomie-animale` v1.0.0)

Expérience reliée : `anatomie-animale-6e` (complément « qualité des simulations 3D » du 23/12/2026,
§3), SVT 6e, leçon L6 « Déplacement chez les animaux ». Statut : brouillon, **à relire par un
professeur de SVT**.

## État
- Animal : cheval, poule, pigeon, tilapia du Nil, grenouille (*Hoplobatrachus occipitalis*).
- Couche : corps, transparent (squelette et organes ensemble), squelette, muscles, organes.
- Partie choisie ; état (repos ou mouvement) ; durée de comptage (15, 30 ou 60 s) ; comptage du cœur ;
  parties touchées et couches vues (protocole) ; quiz (question, réponses, parties reconnues).

## Fiches
Environ 200 parties (`src/lab-engine/models/anatomie/fiches.ts`) : nom, système (respirer, circuler,
digérer, éliminer, commander, bouger, reproduire), rôle en quelques mots, explication d'une ou deux
phrases. Un test vérifie que chaque pièce sculptée a sa fiche et inversement.

## Règles
- Battements comptés = arrondi(fréquence × durée ÷ 60) ; fréquence déduite = battements × 60 ÷ durée.
- Fréquences (par minute) : cheval 36 au repos, 184 au galop ; poule 275 au repos ; pigeon 112 au repos,
  670 en vol ; tilapia 33 dans une eau à 25 °C ; grenouille 40 à 25 °C. En mouvement, aucune valeur
  n'est donnée pour la poule, le tilapia et la grenouille : l'atelier le dit et ne compte pas.
- Respiration animée : cheval 12, poule 22, pigeon 20 mouvements par minute.
- Quiz : partie tirée au sort (graine de la séance) parmi les 12 principales de la couche affichée,
  quatre noms différents, une seule réponse par question.

## Valeurs de contrôle
- Cheval au repos, 15 s : 9 battements, 36 par minute. Poule, 15 s : 69 battements, 276 par minute.
- Pigeon, 15 s : 28 battements (112 par minute) au repos, 168 (672 par minute) en vol, soit 6 fois plus.
- Tilapia, 15 s : 8 battements, 32 par minute. Grenouille, 15 s : 10 battements, 40 par minute.

## Rendu
- Scène 3D (`src/lab-engine/web/anatomie/Scene3D.jsx`) : podium éclairé dans le milieu de l'animal ;
  tilapia dans un bassin de verre. Os et organes sculptés à part (`scripts/sculpture/anatomie.mjs`),
  attachés aux os d'animation : on voit le squelette galoper, voler, nager ou sauter. Muscles dessinés
  sur la peau ou sur un corps sans plumes (fibres, tendons). Fenêtre ouverte dans la peau pour les
  organes ; le cœur bat à la fréquence du modèle, les poumons se gonflent.
- Légendes HTML reliées par un trait, douze au plus (six sur téléphone), cliquables.
- Version 2D (`Vue2D.jsx`) : planches vectorielles tirées des mêmes sculptures
  (`node scripts/sculpture/planches.mjs`), cliquables, pour les appareils sans WebGL ou modestes.
- Animations réduites : le comptage donne tout de suite son résultat.

## Limites
Animaux adultes moyens ; organes simplifiés, couleurs renforcées ; petits animaux agrandis (poule × 5,
pigeon × 6,5, tilapia × 7, grenouille × 25) ; les fréquences changent avec l'âge, la peur, la
température et l'effort.

## Fichiers
- `src/lab-engine/models/anatomie/` : fiches, modèle, moteur.
- `src/lab-engine/web/anatomie/`, `src/lab-engine/web/kits/anatomie.jsx`, `src/lab-engine/web/svt3d/anatomie.jsx`.
- `src/lab-engine/web/svt3d/sculpture/anatomie/` : sculptures et plans (fenêtres, zones, muscles).
- Tests : `tests/unit/labo-anatomie.test.ts`, `tests/e2e/labo-anatomie.spec.js`.
