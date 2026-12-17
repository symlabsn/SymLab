# Modèle « réseau alimentaire » (`reseau-alimentaire` v2.0.0)

Expérience reliée : `reseau-alimentaire-6e` (v2.0.0), SVT 6e, leçon L3 « Les relations dans l'environnement ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Flèches posées par l'élève ; être vivant touché en premier ; situation choisie (raccourci) ; action sur une
population (`{ cible, type }`, type = disparition, diminution ou augmentation) ; saisons écoulées (0 à 12) ;
dernier refus et nombre de refus.

## Relations
- Alimentaires (11, « est mangé par », du mangé vers le mangeur) : criquet ← herbe, mil ; souris ← mil ;
  poule ← mil, criquet ; margouillat ← criquet ; serpent ← souris, margouillat ; épervier ← poule, serpent, souris.
- Recyclage (10) : restes de chaque être vivant → décomposeurs (champignons, bactéries, termites) ;
  décomposeurs → herbe, mil (sels minéraux).
- Refus expliqués : flèche à l'envers, végétal qui « mangerait », décomposeurs « mangés », relation absente.
- Plus longue chaîne : recherche en profondeur depuis chaque producteur, flèches alimentaires seulement.
- Privés de nourriture (immédiat) : après une disparition, de proche en proche, les consommateurs dont toutes
  les nourritures ont disparu. Contrôles : insecticide → margouillat ; feu → personne ; récolte → souris.

## Populations (modèle discret, très simplifié)
Population relative x (1 = départ). Une saison :
`g = 1,2 × (min(F / x, 3) − 1) − 0,9 × (P − 1) ± 0,7 (action)` puis `x ← x × exp(r × g)` (r : réactivité,
0,35 à 0,9) ; x < 0,03 → disparu. F : nourriture (moyenne pondérée des proies selon le régime ; pour les
végétaux 0,4 + 0,6 × min(x décomposeurs, 1,15) ; pour les décomposeurs, restes du réseau + 42,5 % de restes
venus d'ailleurs). P : pression des prédateurs (1 + Σ part de mortalité × (x prédateur − 1)).
Sans action, toutes les populations restent à 1 (vérifié par les tests).
Effectifs affichés (1 km², ordres de grandeur fictifs) : herbe 300 t, mil 60 t, criquets 200 000, souris 3 000,
poules 400, margouillats 2 000, serpents 120, éperviers 6, décomposeurs 80 t.

Contrôles (12 saisons, tests/unit/labo-reseau.test.ts) : insecticide → margouillat disparu, herbe > +20 %,
poule < −15 %, souris > +10 % ; récolte → souris disparue, épervier < −30 % ; plus de serpents → souris et
margouillats < −10 %, criquets en hausse ; sans décomposeurs → herbe et mil < −30 %, épervier < −20 %.

## Limites
Ni saison des pluies, ni migrations, ni maladies ; parts de régime et de prédation choisies pour l'enseignement,
à relire ; les nombres d'animaux visibles dans la scène 3D suivent les effectifs mais ne sont pas les vrais
effectifs ; les petits animaux sont agrandis.

## Fichiers
`src/lab-engine/models/reseau/{modele,moteur}.ts`, `src/lab-engine/experiences/reseau-6e.ts`,
`src/lab-engine/web/reseau/*` (scène 3D réaliste, vue 2D), `src/lab-engine/web/kits/reseau.jsx`,
animaux et décor dans `src/lab-engine/web/svt3d/savane.jsx`.
Tests : `tests/unit/labo-reseau.test.ts`, `tests/e2e/labo-reseau.spec.js`.
