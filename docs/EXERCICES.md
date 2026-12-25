# Exercices et préparation au BFEM et au BAC

La banque d'exercices sert la page [`/exams`](../src/app/exams/page.js) : des **sujets blancs**
au format des épreuves officielles, et des **exercices par chapitre**. Elle couvre la 3e
(BFEM) et les Terminales S1 et S2 (BAC), en mathématiques, sciences physiques et SVT.
Chaque chapitre des programmes de 3e et de Terminale S1 et S2 a au moins un exercice
(contrôlé par un test). Le format accepte déjà tous les niveaux, de la 6e à la Terminale.

| Au 25 décembre 2026 | Sujets blancs | Exercices corrigés |
| --- | --- | --- |
| BFEM | 14 (maths 5, sciences physiques 5, SVT 4) | 47 |
| BAC S1 et S2 | 22 (maths 5 en S1 et 5 en S2, sciences physiques 5, SVT 3 en S1 et 4 en S2) | 71 |

Chaque sujet a sa page (`/exams/<identifiant>`) : le sujet, la vérification des réponses, le
corrigé, la note que l'élève se donne, et l'impression. Les filtres du catalogue sont dans
l'adresse (`/exams?examen=S2&matiere=svt`).

| Fichier | Rôle |
| --- | --- |
| `src/modules/assessments/banque/<examen>-<matière>.js` | la première banque |
| `src/modules/assessments/banque/<examen>-<matière>-sujets.js` | les exercices écrits pour les sujets blancs |
| `src/modules/assessments/banque/figures.js` | aides pour dessiner les figures (SVG) |
| `src/modules/assessments/sujets.js` | la composition des sujets blancs |
| `src/modules/assessments/epreuves.js` | contrôles des sujets blancs, coefficients, liens vers les sujets officiels |
| `src/modules/assessments/exercices.js`, `correction.js` | format, contrôles, lecture des réponses, correction et note |
| `src/modules/assessments/typographie.js` | mise en page à l'affichage : espaces insécables, formules chimiques droites |
| `src/modules/assessments/examens.js` | format officiel du BFEM et du BAC S1-S2 (barèmes, durées) |
| `src/app/exams/` | le catalogue et la page d'un sujet |
| `tests/unit/exercices.test.js` | contrôle de la banque et des sujets blancs |
| `tests/unit/exercices-reponses.test.js`, `tests/unit/calculs/` | **recalcul indépendant de chaque réponse numérique** |
| `tests/e2e/examens.spec.js` | parcours d'un élève, accessibilité, téléphone et ordinateur |

## Règle d'or : aucun corrigé sans vérification

Une réponse fausse dans un corrigé fait plus de mal qu'une absence de corrigé. Chaque
question dont le résultat est un nombre déclare `answer`. Le test
`exercices-reponses.test.js` recalcule ce nombre à partir des données de l'énoncé, par un
calcul écrit à part. Le test échoue, et la CI bloque la publication :

- si une réponse déclarée n'a pas de calcul de vérification ;
- si la valeur déclarée et la valeur recalculée diffèrent de plus que la tolérance ;
- si un calcul vise une question disparue.

Les factorisations, les solutions d'équations ou de petites inégalités des corrigés se
vérifient aussi, en quelques points (`IDENTITIES`). Les raisonnements et les rédactions
restent à la charge des relecteurs (circuit éditorial).

Cette règle a été appliquée à l'ancienne banque de la page Examens. Elle y a révélé six
erreurs, aujourd'hui corrigées et notées dans l'historique de chaque exercice :

- une suite annoncée dans [1 ; 2] qui en sortait ;
- un minimum faux (0,85 au lieu de 1,85) ;
- une solution d'équation différentielle fausse ;
- un triangle annoncé équilatéral qui ne l'était pas ;
- un régime RLC incomplet ;
- des formules affichées « Rightarrow » faute de barre oblique.

## Ajouter un exercice

1. Choisir le fichier de l'examen et de la matière dans `banque/` (un nouveau fichier s'ajoute à `banque/index.js`).
2. Écrire l'objet, sur le modèle des exercices existants :
   - `id` stable en minuscules avec tirets ;
   - `version`, `status` et `changelog`, le circuit éditorial commun (module `content`) ;
   - `subject` (`maths`, `pc`, `svt`), `level` (`6e` … `Tle`) et `series` (obligatoire au lycée : `['S']` en 2nde, `['S1']`, `['S2']` ou les deux en 1ère et Terminale) ;
   - `exam` (`'bfem'`, `'bac'` ou `null`), `difficulty` (1 application, 2 entraînement, 3 type examen) et `duration` (minutes) ;
   - `refs` : les chapitres du référentiel servis, par exemple `'maths-3e:A5'` (voir [`PROGRAMMES_SENEGAL.md`](PROGRAMMES_SENEGAL.md)). Ils doivent exister, correspondre à la matière et au niveau, et couvrir chaque série de l'exercice ;
   - `statement` (énoncé commun, Markdown et formules entre `$…$`) et `questions`.
3. Chaque question a un `id`, un `text`, des `points` (en quarts de point) et une `solution`.
   Si le résultat est un nombre, ajouter `answer: { value, unit, tolerance, label }` :
   - la `tolerance` est absolue (0 par défaut) ;
   - le `label` remplace « Ta réponse » (par exemple `'n'`).

   Pour une question à choix, ajouter `choix: { options: ['…', '…'], correct: 0 }`.
   Une question sans `answer` ni `choix` est notée par l'élève lui-même au corrigé.
4. Écrire les textes avec ``md`…` `` (`String.raw`) : les barres obliques du LaTeX restent
   intactes (`\dfrac`, `\Rightarrow`). Nombres décimaux avec une virgule : `$4{,}8$`.
   Les espaces insécables et les formules chimiques droites sont ajoutées à l'affichage.
5. Dessiner les figures avec `banque/figures.js` : `graphe` (courbes, histogrammes),
   `geometrie`, `schema` (boîtes et flèches), `pedigree` (arbre généalogique) ou `figure`.
   Le premier argument décrit la figure pour les lecteurs d'écran. `figure` va avec
   l'énoncé, `figureCorrige` avec le corrigé. La figure se place à la fin de l'énoncé, ou à la
   ligne `[figure]` (entre deux lignes vides).
6. Ajouter le calcul de vérification de chaque `answer` dans `tests/unit/calculs/`,
   à partir des données de l'énoncé, et non en recopiant la réponse.
7. `npm test`, puis vérifier l'affichage sur `/exams` (téléphone compris).

L'élève peut taper « 4,8 », « 100 000 », « 37/80 », « 5,76×10^6 » ou « 5,76e6 » :
`parseAnswer` comprend ces écritures.

## Sujets blancs

Un sujet blanc (`sujets.js`) assemble des exercices publiés de la banque. Le test vérifie :

- même matière, niveau de l'examen et séries visées ;
- aucun exercice en double, et un total de 20 points ;
- une durée estimée qui tient dans celle de l'épreuve ;
- en mathématiques au BAC, le barème officiel partie par partie : S1 = 5 + 5 + 10, S2 = 6 + 4 + 10 ;
- en SVT, la maîtrise des connaissances, deux exercices de compétences méthodologiques et les
  points d'expression et de présentation : BFEM 5 + 14 + 1, S1 4 + 14 + 2, S2 5 + 13 + 2.

Chaque page porte la mention « Sujet d'entraînement écrit par SymLab. Ce n'est pas un sujet officiel. »

Un même exercice peut servir dans un sujet S1 et dans un sujet S2, jamais deux fois dans la même série.

## Droits d'auteur

Les exercices de la banque sont des contenus originaux SymLab, parfois inspirés de
situations sénégalaises : prix en francs CFA, bissap, bonbonne de gaz, port de Dakar.
Les sujets officiels de l'Office du Bac et les annales de l'IREMPT ne sont **pas recopiés**.
`OFFICIAL_PAPERS` les cite avec un lien vers le site de leur éditeur.

## Retirer un exercice erroné

Passer son `status` à `'retiree'` avec un `statusNote`, puis publier. L'exercice disparaît
de la page. Un sujet blanc qui le contient échoue au test : remplacer l'exercice ou
retirer aussi le sujet. Une fois l'exercice corrigé, augmenter `version`, ajouter une
entrée au `changelog` et remettre `status: 'publiee'`.

## Prochaines étapes

- Exercices pour les autres niveaux (6e à 1ère), rattachés aux mêmes chapitres que les cours.
- Enregistrer les tentatives dans le cahier de l'élève (module `experiments` / `sync`), pour suivre ses progrès hors connexion.
- Relecture des exercices par des professeurs de 3e et de Terminale S (circuit éditorial).
