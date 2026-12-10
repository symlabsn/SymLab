# Modèle « réseau alimentaire » (`reseau-alimentaire` v1.0.0)

Expérience reliée : `reseau-alimentaire-6e`, SVT 6e, leçon L3 « Les relations dans l'environnement ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Flèches posées par l'élève (du mangé vers le mangeur) ; être vivant touché en premier ; perturbation choisie ;
dernier refus et nombre de refus.

## Règles
- Savane simplifiée, régimes réduits (11 relations) : criquet ← herbe, mil ; souris ← mil ; poule ← mil,
  criquet ; margouillat ← criquet ; serpent ← souris, margouillat ; épervier ← poule, serpent, souris.
  Ces régimes sont des simplifications pédagogiques à relire.
- Refus expliqués : flèche à l'envers, végétal qui « mangerait » un végétal, relation absente du tableau.
- Plus longue chaîne : recherche en profondeur depuis chaque producteur, dans les flèches de l'élève.
- Perturbation : retire des êtres vivants (insecticide → criquets ; feu → herbe ; récolte → mil), puis retire
  de proche en proche les consommateurs dont toutes les nourritures ont disparu (selon le vrai réseau).
  Contrôles : insecticide → margouillat ; feu → personne ; récolte → souris.

## Fichiers
`src/lab-engine/models/reseau/{modele,moteur}.ts`, `src/lab-engine/experiences/reseau-6e.ts`,
`src/lab-engine/web/reseau/*`, `src/lab-engine/web/kits/reseau.jsx`.
Tests : `tests/unit/labo-reseau.test.ts`, `tests/e2e/labo-reseau.spec.js`.
