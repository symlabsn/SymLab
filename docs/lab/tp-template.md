# Gabarit de fiche d’activité (TP, observation, investigation, analyse)

La fiche est obligatoire pour chaque chapitre de SVT et de physique-chimie (prompt maître,
section 10.5). Elle est écrite dans le contenu du chapitre (`fiche`), vérifiée par
`problemesFiche` (`src/modules/content/chapitre.js`), affichée en résumé dans la partie
« Activité » du chapitre et en entier sur `/bibliotheque/<classe>/<matière>/<chapitre>/fiche`,
où l’élève la remplit, puis l’imprime ou l’enregistre en PDF.

Un chapitre qui ne se prête pas à une expérience utilise une fiche d’observation,
d’investigation ou d’analyse de documents, pas un « TP » forcé.

## Champs

| Champ | Obligatoire | Contenu |
| --- | --- | --- |
| `type` | oui | `tp`, `observation`, `investigation` ou `analyse` |
| `titre`, `duree` | oui | titre de la fiche ; durée (« 55 min ») |
| `objectifs`, `prerequis` | oui | listes |
| `problematique` | oui | la question à laquelle la fiche répond |
| `hypotheses` | `tp` et `investigation` | hypothèses possibles, montrées après celle de l’élève |
| `materiel.virtuel`, `materiel.reel` | au moins un | matériel du laboratoire virtuel ; matériel de classe |
| `securite` | oui | consignes ; « Pas de risque particulier » s’il n’y en a pas |
| `protocole` | oui, 3 étapes ou plus | étapes numérotées |
| `tableau` | `tp` | `{ titre, colonnes: [{ nom, unite }], lignes: [[…]], attendu: […] }` ; une case `''` est à remplir |
| `observations` | oui | ce que l’élève doit noter |
| `graphique` | non | `{ titre, x, y }` quand un graphique est attendu |
| `questions` | oui, 2 ou plus | `{ question, reponse, indices? }` |
| `calculs` | non | `{ question, reponse }` quand des calculs sont attendus |
| `conclusion` | oui | conclusion attendue, montrée après celle de l’élève |
| `criteres` | oui, 2 ou plus | critères d’évaluation (cases à cocher pour s’auto-évaluer) |
| `sources` | oui | sources et version du modèle du matériel virtuel |

La classe, la série, la discipline, le chapitre et la référence du programme viennent du
référentiel : la page de la fiche les affiche sans qu’on les recopie.

## Règles

- Contenu original SymLab ; aucun texte ni exercice copié d’un fascicule ou d’un manuel.
- Résultats attendus cohérents avec le modèle du matériel virtuel (même règles, mêmes seuils).
- Réponse attendue visible seulement après un essai écrit ; indices un par un.
- Les réponses restent sur l’appareil (clé `symlab-bibliotheque-v1`) ; le nom de l’élève ne
  s’écrit qu’à la main, sur la fiche imprimée.
