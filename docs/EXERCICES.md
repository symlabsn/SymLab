# Exercices et préparation au BFEM et au BAC

La banque d'exercices sert la page [`/exams`](../src/app/exams/page.js) : des **sujets blancs**
au format des épreuves officielles, et des **exercices par chapitre**. Elle couvre la 3e
(BFEM) et les Terminales S1 et S2 (BAC), en mathématiques, sciences physiques et SVT.
Le format accepte déjà tous les niveaux, de la 6e à la Terminale : on l'enrichira au fil
de l'année.

| Fichier | Rôle |
| --- | --- |
| `src/modules/assessments/banque/bfem.js`, `bac.js` | les exercices |
| `src/modules/assessments/epreuves.js` | les sujets blancs, et les liens vers les sujets officiels |
| `src/modules/assessments/exercices.js` | format, contrôles, lecture des réponses, correction |
| `src/modules/assessments/examens.js` | format officiel du BFEM et du BAC S1-S2 (barèmes, durées) |
| `tests/unit/exercices.test.js` | contrôle de la banque et des sujets blancs |
| `tests/unit/exercices-reponses.test.js` | **recalcul indépendant de chaque réponse numérique** |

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

1. Choisir le fichier (`bfem.js`, `bac.js`, ou un nouveau fichier ajouté à `banque/index.js`).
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
4. Écrire les textes avec ``md`…` `` (`String.raw`) : les barres obliques du LaTeX restent
   intactes (`\dfrac`, `\Rightarrow`). Nombres décimaux avec une virgule : `$4{,}8$`.
5. Ajouter le calcul de vérification de chaque `answer` dans `COMPUTED`
   (`tests/unit/exercices-reponses.test.js`), à partir des données de l'énoncé, et non
   en recopiant la réponse.
6. `npm test`, puis vérifier l'affichage sur `/exams` (téléphone compris).

L'élève peut taper « 4,8 », « 100 000 », « 37/80 », « 5,76×10^6 » ou « 5,76e6 » :
`parseAnswer` comprend ces écritures.

## Sujets blancs

Un sujet blanc (`MOCK_EXAMS`) assemble des exercices publiés de la banque. Le test vérifie :

- même matière, niveau de l'examen et séries visées ;
- aucun exercice en double, et un total de 20 points ;
- une durée estimée qui tient dans celle de l'épreuve ;
- en mathématiques au BAC, le barème officiel partie par partie : S1 = 5 + 5 + 10, S2 = 6 + 4 + 10.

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

- Sujets blancs de SVT (il faut d'abord établir le format des épreuves du BFEM et du BAC S1/S2) et des exercices de « maîtrise des connaissances ».
- Exercices pour les autres niveaux (6e à 1ère), rattachés aux mêmes chapitres que les cours.
- Enregistrer les tentatives dans le cahier de l'élève (module `experiments` / `sync`), pour suivre ses progrès hors connexion.
- Relecture des exercices par des professeurs de 3e et de Terminale S (circuit éditorial).
