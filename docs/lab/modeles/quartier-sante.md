# Modèle « quartier et santé » (`quartier-sante` v1.0.0)

Expériences reliées : `paludisme-quartier-6e` (L9), `ascaridiase-quartier-6e` (L10), `cholera-quartier-6e` (L11),
SVT 6e. Statut : brouillon, **à relire par un professeur de SVT**.

## État
Maladie ; mesures de prévention cochées (verrouillées une fois le temps lancé) ; jour ; tirage.
Quartier fictif : 12 maisons, 60 habitants (sain, malade, guéri).

## Règles (individu par individu, tirage reproductible)
Les mécanismes suivent le cours ; **tous les nombres sont illustratifs, ce ne sont pas des données de santé**.
- Paludisme (56 jours) : 4 malades au départ ; incubation 10 jours ; maladie 14 jours (3 avec soins rapides) ;
  risque quotidien 0,2 × (gîtes/10) × (malades/60), × 0,3 avec moustiquaires ; 10 gîtes, 2 si on supprime les eaux.
- Ascaridiase (84 jours) : 10 porteurs ; chaque porteur dépose des œufs (×0,1 avec latrines) qui deviennent
  infestants 21 jours plus tard et disparaissent de 2 % par jour ; risque 0,0003 × œufs mûrs, ×0,3 (mains),
  ×0,5 (légumes) ; déparasitage : tous les porteurs guéris au jour 28, mais réinfestation possible.
- Choléra (28 jours) : 2 malades ; incubation 2 jours, maladie 5 jours ; souillure de l'eau
  W ← 0,6 W + malades (×0,35 avec latrines) ; risque 0,004 × W, ×0,05 (eau traitée), ×0,6 (mains).
- Contrôles (tirage 1, cas au dernier jour) : paludisme sans mesure 51, toutes 4 ; ascaridiase sans mesure 58,
  latrines 21, déparasitage seul 67 ; choléra sans mesure 58, eau traitée 2.

## Fichiers
`src/lab-engine/models/quartier/{modele,moteur}.ts`, `src/lab-engine/experiences/sante-6e.ts`,
`src/lab-engine/web/quartier/*`, `src/lab-engine/web/kits/quartier.jsx`.
Tests : `tests/unit/labo-quartier.test.ts`, `tests/e2e/labo-sante.spec.js`.
