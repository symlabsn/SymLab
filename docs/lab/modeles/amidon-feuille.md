# Modèle « amidon d'une feuille » (`amidon-feuille` v1.0.0)

Expérience reliée : `amidon-feuille-6e`, SVT 6e, leçon L4 « La production d'aliments par les végétaux chlorophylliens ».
Statut : brouillon, **à vérifier scientifiquement et pédagogiquement par un professeur de SVT**.

## Règle (qualitative)
Reprise de `src/lib/svt/experiences.js` (`amidonDansZone`, déjà testée) :
- une zone sans chlorophylle (partie blanche) ne contient jamais d'amidon ;
- sans obscurité préalable, les zones vertes contiennent l'amidon des jours précédents ;
- après 48 h d'obscurité, une zone verte contient de l'amidon si elle a été éclairée au moins 4 h et n'était pas sous le cache.

Lecture à l'eau iodée : bleu-noir (amidon) ou brun-jaune (couleur de l'eau iodée). Elle n'est lisible
que si la feuille a été décolorée (eau bouillante puis alcool chaud) ; sinon la chlorophylle masque
la couleur (état `verte-masquee`, diagnostic `feuille-non-decoloree`).

## Limites
- Présence/absence seulement ; dans la réalité la coloration s'intensifie progressivement.
- 48 h et 4 h sont des durées indicatives (variables selon la plante et l'éclairement).
- Le rôle du dioxyde de carbone n'est pas modélisé.

## Fichiers
`src/lab-engine/models/amidon/{modele,moteur}.ts`, `src/lab-engine/experiences/amidon-6e.ts`,
`src/lab-engine/web/amidon/*`, `src/lab-engine/web/kits/amidon.jsx`.
Tests : `tests/unit/labo-amidon.test.ts`, `tests/e2e/labo-amidon.spec.js`.
