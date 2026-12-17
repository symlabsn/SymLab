# Modèle « collection naturaliste » (`cle-determination` v1.0.0)

Expérience reliée : `collection-naturaliste-6e`, SVT 6e, leçon L2 « Classification et répartition des êtres vivants »
(fiche SV6-02 des directives collège : laboratoire d'identification, clé interactive, collection 3D, arbre de classement).
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Spécimen posé sur le plateau d'observation ; pour chaque spécimen, la suite des réponses oui / non de l'élève
à la clé ; le milieu choisi pour chaque spécimen ; couches d'observation (loupe, radiographie).

## Règles
- Dix spécimens d'animaux du Sénégal, un par groupe du cours : roussette (mammifères), tisserin gendarme (oiseaux),
  margouillat (reptiles), grenouille (amphibiens), tilapia (poissons), criquet (insectes), araignée (arachnides),
  cloporte (crustacés), escargot achatine (mollusques), ver de terre (vers).
- Clé dichotomique (celle du cours L2, complétée pour les invertébrés) : colonne vertébrale ? → poils ? plumes ?
  écailles ? nageoires ? ; sinon pattes articulées ? → 6 pattes ? 8 pattes ? (sinon crustacés) ; sans pattes : coquille ?
- Chaque question a une réponse calculée à partir des caractères du spécimen : le modèle repère la première
  réponse fausse de l'élève (affichée quand la clé est finie).
- Milieux de vie acceptés : roussette, tisserin → arbre ; margouillat → savane ou arbre ; grenouille → mare ;
  tilapia → fleuve ou mare ; criquet → savane ; araignée → arbre ou savane ; cloporte, escargot, ver → sol humide.
- Simplifications annoncées : pas de myriapodes, de serpents ni de poissons sans écailles dans la clé.

## Fichiers
`src/lab-engine/models/classification/{modele,moteur}.ts`, `src/lab-engine/experiences/collection-6e.ts`,
`src/lab-engine/web/classification/*`, `src/lab-engine/web/kits/classification.jsx`.
Tests : `tests/unit/labo-classification.test.ts`, `tests/e2e/labo-classification.spec.js`.
