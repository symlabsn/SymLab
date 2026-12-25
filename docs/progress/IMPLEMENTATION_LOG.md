# Journal d'implémentation de SymLab V2

Chaque entrée dit ce qui a changé, dans quels fichiers, et quels tests ont été lancés.
Les heures sont celles de Dakar (UTC).

## 9 décembre 2026

### Lot 0 : reprise et lancement local

- Branche locale `claude/project-thread-au10cc` replacée sur `origin/main` (`8b6a998`) ;
  contenu identique à son ancien sommet `befac82`, déjà fusionné par la PR #6.
- Références visuelles copiées : `docs/design/reference/symlab-homepage-concept.png`,
  `docs/design/reference/symlab-site-map.png`.
- Serveur de développement lancé : `next dev -p 3000`, prêt en 3,2 s. Les 16 routes
  principales répondent 200 (`/`, `/bibliotheque`, `/laboratoire`, `/maths`, `/espace`,
  `/enseignant`, `/etablissements`, `/tarifs`, `/aide`, `/courses`, `/simulations`,
  `/programming`, `/exams`, `/labo`, `/about`, `/recherche`).
- Documents de suivi créés : `docs/progress/STARTING-STATE.md`, `LOCAL-DEV.md`,
  `BOARD.md`, `IMPLEMENTATION_LOG.md`, `NEXT-STEP.md`.
- Tests : `npx vitest run` : 381 sur 381 verts.

### Lot 1 : cadre global du site

- **États communs** : `src/components/etats/Etats.jsx` (`Chargement`, `EtatVide`,
  `EtatErreur`), `BandeauHorsLigne.jsx` (statut de connexion sur toutes les pages) ;
  `src/app/loading.js`, `error.js`, `not-found.js` (page 404 avec les rubriques),
  `global-error.js`.
- **Accès et espaces** : `src/modules/identity/acces.js` (espaces par rôle, pages réservées
  pour le jour où les comptes existeront, `peutOuvrir`, `espacesDu`), réexporté par le
  module identity.
- **Menu selon la classe** : `navigationPour` et `navTelephonePour`
  (`src/components/navigation.js`) ; l'en-tête et la barre du bas lisent la classe gardée
  sur l'appareil. Au collège, « Python & SymPy » sort du menu et la barre du bas montre
  « Mon espace ». Choix de la classe dans Mon espace (`src/app/espace/ChoixClasse.jsx`).
- **Nouvelles pages** : `/parents` (espace parent, en préparation), `/admin` (back-office
  en lecture seule : programmes du référentiel), `/confidentialite` (données gardées sur
  l'appareil, mesure d'audience, bouton d'effacement en deux temps).
- **Thème clair** : catalogue `/simulations` réécrit avec les composants du design system
  (puces de filtre, champs, cartes, état vide) ; `/exams` passé sur les jetons du thème.
  Retirés du catalogue : le drapeau et l'affirmation « alignées sur le curriculum
  sénégalais » (les simulations ne sont pas relues) ; ajout d'un avertissement honnête.
- **À propos** (`/about`) : l'ancienne page de présentation aux investisseurs affichait des
  chiffres sans source (taux d'échec, part de marché, objectifs). Elle est remplacée par
  une page sobre dont les chiffres sont comptés dans le code (cours, simulations, enquêtes,
  exercices). L'ancienne version reste dans l'historique git (commit `8b6a998`).
- **Design system** : champ `.input-sym` global (`theme.css`) ; styles des états, du
  catalogue et des tableaux (`site.css`).
- **Documents** : `docs/design/design-system.md`, `component-inventory.md`,
  `docs/product/site-map.md`, `role-matrices.md`, `docs/security/privacy-data-map.md`.
- **Tests** : `tests/unit/acces.test.js` (8 tests). `npx vitest run` : 389 sur 389 verts.
  Lint des fichiers `.js` modifiés : propre. Vérification dans Chromium (Playwright) :
  9 pages × 3 vues (ordinateur 1440, tablette 820, téléphone 390), toutes en 200, aucune
  erreur de console, aucun débordement horizontal ; choix de la classe 6e puis Tle S2
  (barre du bas adaptée, choix gardé après rechargement), bandeau hors ligne (apparaît
  et disparaît), effacement des données (aucune clé restante), page 404.
- **Constat pour le lot 3** : le catalogue des simulations range trois simulations en
  « 6e Physique-Chimie » (états de la matière, circuits électriques simples, séparation
  des mélanges) alors que la physique-chimie commence en 4e selon le référentiel. À
  rattacher aux bons chapitres sans rien supprimer.

### Lot 2 : bibliothèque et modèle de contenu

- **Référentiel** : `maths-6e` compte 19 chapitres comme le fascicule V10.17 (« Angles »,
  G5, ajouté) ; licence des fascicules ADEM passée à « à vérifier » (aucune licence dans
  les PDF fournis). Détails : `docs/curriculum/validation-log.md`.
- **Statuts de chapitre** : `src/modules/content/statuts.js` (les huit statuts, validations
  exigées par statut : qui, qualité, date). **Gabarit de chapitre** :
  `src/modules/content/chapitre.js` (14 parties, `problemesContenu`).
- **Catalogue** : `src/modules/courses/chapitres.js` (classes et matières de la
  bibliothèque, chapitres par partie, adresse lisible, précédent et suivant, couverture),
  fiches de suivi dans `src/modules/courses/fiches/` (maths 6e, SVT 6e).
- **Pages** : `/bibliotheque/[classe]/[matiere]` (chapitres du programme, avancement,
  ancien cours ; état vide expliqué quand la matière n'est pas enseignée) et
  `/bibliotheque/[classe]/[matiere]/[chapitre]` (14 parties numérotées, sommaire, statut
  et avertissement « brouillon », exercices à trois niveaux avec indice et corrigé après un
  essai, quiz, progression sur l'appareil). Les cartes de la Bibliothèque mènent à la liste
  des chapitres.
- **Premier contenu** : `src/contenus/maths-6e/A1.js` (6e, « Nombres décimaux
  arithmétiques ») : contenu original, brouillon interactif, à relire par un enseignant.
- **Visualisations** : `src/lib/maths/nombres.js` (calculs) et `src/components/maths/`
  (droite graduée avec zoom ×10, tableau de numération, fraction) ; la droite graduée
  prend la largeur réelle de son cadre pour rester lisible sur téléphone.
- **Recherche** : chapitres dans l'index, filtres par classe, matière, type et statut,
  adresse partageable ; un chapitre sans page V2 ouvre la liste à sa ligne.
- **Documents** : `docs/curriculum/source-register.md`, `coverage-matrix.md` (générée par
  `tests/unit/couverture.test.js`), `validation-log.md` ; nouvelle clé
  `symlab-bibliotheque-v1` déclarée dans `/confidentialite` et
  `docs/security/privacy-data-map.md`.
- **Tests** : `tests/unit/chapitres.test.js` (19 tests), `couverture.test.js` (2) ;
  `npx vitest run` : 419 sur 419 verts ; lint CI propre. Version de production
  (`next build`) : bout en bout Android 235 tests (234 verts au premier passage ; le test
  de la droite graduée tapait avant l'hydratation : les composants exposent maintenant
  `data-pret`, le test l'attend) ; `tests/e2e/chapitre.spec.js` : 8 sur 8 (Android et
  ordinateur). Captures en 3 vues : 5 pages en 200, aucun débordement ; seule erreur de
  console : le script de mesure d'audience de Vercel, absent hors de Vercel.

### Lot 3 : collège 6e, mathématiques

- **Pages de chapitre** : les 19 chapitres du programme `maths-6e` ont leur page V2
  (`src/contenus/maths-6e/A1.js` à `A10.js`, `G1.js` à `G9.js`, enregistrés par
  `numeriques.js` et `geometriques.js`) : contenu original (aucun texte ni exercice du
  fascicule repris), 14 parties, 6 exercices sur trois niveaux, 4 questions de quiz,
  activité guidée sur une visualisation. Statut `interactive_draft` : brouillons à relire
  par un enseignant. Le fascicule n'a servi qu'à vérifier le périmètre de chaque chapitre.
- **Visualisations** (plan : `docs/math/math-visualization-plan.md`) : opérations posées
  pas à pas (addition, soustraction, multiplication), division posée (potence, quotient
  décimal), aire de la multiplication, arbre de calcul et priorités, proportionnalité
  (tableau et graphique), repère du plan, planche de géométrie (droites, cercle,
  perpendiculaires et parallèles, médiatrice, symétrie, angles, triangles, quadrilatères,
  aires), cube et pavé droit (rotation, patron, volume), repérage sur la sphère (globe et
  planisphère). Calculs purs et testés dans `src/lib/maths/` (expression.js : calcul
  exact en fractions ; operations.js, proportionnalite.js, repere.js, geometrie.js,
  solides.js, sphere.js). Démonstration de chacune sur `/maths/visualisations/[id]`, liste
  sur `/maths`. Toutes se manipulent au doigt et au clavier, gardent un texte lisible sur
  téléphone et exposent `data-pret` une fois actives.
- **Chargement** : une visualisation de chapitre ne s'affiche qu'après hydratation (évite
  les écarts d'arrondi entre serveur et navigateur) ; le menu, la barre du bas et le pied de
  page ne préchargent plus le code de toutes les rubriques (`prefetch={false}`) : plus de
  100 Ko de JavaScript en moins par page sur téléphone, mesuré par
  `tests/e2e/performance.spec.js`.
- **Contrôle des calculs écrits** : `tests/unit/contenus-calculs.test.js` recalcule
  exactement chaque égalité ou comparaison numérique des chapitres (cours, exemples,
  corrigés, bonne réponse des quiz), degrés compris.
- **Tests** : `npx vitest run` : 515 sur 515 ; lint CI propre ; version de production :
  bout en bout Android 251 sur 251 (dont les 11 démonstrations et 4 chapitres dans le test
  de fumée, et un test clavier de la planche de géométrie) ; `chapitre.spec.js` sur
  ordinateur : 5 sur 5. Les 19 pages vérifiées à 390 px et 1440 px : visualisations
  actives, aucun débordement, aucune erreur de console.

### Lot 3 : collège 6e, physique-chimie

- Pas de physique-chimie en 6e (programme d'août 2008, à confirmer) : la page
  `/bibliotheque/6e/physique-chimie` l'explique et dit où sont passées les simulations.
- Les six simulations rangées en « 6e physique-chimie » sont reclassées dans le catalogue
  (`src/app/simulations/curriculum.js`) et rattachées à un chapitre par sa fiche
  (`simulations: [...]` dans `src/modules/courses/fiches/svt-6e.js`, `pc-4e.js`,
  `pc-2nde-s.js`) : tableau dans `docs/curriculum/validation-log.md`. Rien n'est supprimé.
- La liste des chapitres d'une matière affiche les simulations liées à chaque chapitre,
  avec la mention « version précédente, non relue ». La matrice de couverture compte ces
  simulations.

### Lot 3 : collège 6e, SVT

- **Moteur de laboratoire** (`docs/lab/lab-engine-architecture.md`) : modèles sans affichage
  dans `src/lib/svt` (microscope, expériences, activités), testés par
  `tests/unit/svt-activites.test.js` ; composants dans `src/components/svt` ; registre
  `registre-svt.js` fusionné dans le registre des visualisations ; démonstrations sur
  `/laboratoire/activites/[id]` et section « Matériel et activités de SVT » du Laboratoire.
- **Matériel** (`docs/lab/equipment-catalog.md`, seuils marqués indicatifs) : microscope
  optique (objectifs ×4, ×10, ×40, mise au point avec profondeur de champ, déplacement de la
  lame au doigt et au clavier, bleu de méthylène, barre d'échelle ; lames d'oignon,
  d'infusoires, de levures), test de l'amidon (obscurité préalable, cache, feuille panachée,
  durée d'éclairage, eau iodée), germination (cinq pots, quatre facteurs, jours 0 à 8, alerte
  quand plus d'un facteur change). Activités : tri, mise en ordre (cycles), clé de
  détermination.
- **Fiche d'activité** (`docs/lab/tp-template.md`) : obligatoire en SVT et PC
  (`problemesFiche`) ; résumé dans la partie « Activité » du chapitre ; page `/fiche` à
  remplir (réponses gardées sur l'appareil, réponse attendue seulement après un essai,
  indices un par un, auto-évaluation), imprimable en A4 ou enregistrable en PDF (ligne
  « Nom, classe, date » à remplir à la main, jamais enregistrée).
- **Leçons L1 à L12** : contenus originaux, au statut `interactive_draft`, chacun avec une
  fiche (TP pour L4, L7, L8 ; investigation pour L5, L11 ; observation ou analyse ailleurs).
  Santé (L9 à L11) : informations générales, renvoi vers un agent de santé.
- **Confidentialité** : réponses des fiches déclarées sur `/confidentialite` et dans
  `docs/security/privacy-data-map.md`.
- **Tests** : `npx vitest run` : 538 sur 538 ; lint propre ; bout en bout Android 273 sur
  273 (12 pages SVT et 6 démonstrations dans le test de fumée ; microscope, test de l'amidon
  et fiche testés en interaction), mêmes tests verts sur ordinateur.
- **Aperçu** : à la demande du porteur du projet (9 décembre, 11 h 15), la branche
  `claude/symlab-v2-apercu-17968149847003` a été poussée pour un aperçu Vercel ; la
  production n'a pas changé.

### Lot 4 : collège 5e, mathématiques

- **Pages de chapitre** : les 15 chapitres du programme `maths-5e` (A1 à A6, G1 à G9) ont
  leur page V2 dans `src/contenus/maths-5e/`, au statut `interactive_draft`. Contenus
  originaux ; la page d'exercices ADEM 5e en ligne (SENPROF) n'a servi qu'à vérifier les
  notions au programme (lien seulement).
- **Calculs testés** (`src/lib/maths/arithmetique.js`, `expression.js`, `geometrie.js`,
  `solides.js`) : diviseurs, nombres premiers, critères de divisibilité, PGCD, PPCM,
  fractions (simplifier, comparer, opérations), puissances dans les expressions, symétrie
  centrale, angles, prisme droit et cylindre.
- **Visualisations** : diviseurs et crible d'Ératosthène, fractions (barres et carré
  unité), prisme droit et cylindre (vue, patron qui se replie, aire et volume), boutons
  d'exposant dans l'arbre de calcul ; scènes de la planche : symétrie centrale, angles et
  parallèles, parallélogramme et formes particulières, trapèze isocèle ou rectangle.
- **Design system** : règle commune des curseurs (piste et poignée visibles sur téléphone),
  boutons inactifs grisés ; longueurs des côtés gardées dans la planche.

### Lot 4 : collège 5e, physique-chimie

- Pas de physique-chimie en 5e (programme d'août 2008, à confirmer) : la page
  `/bibliotheque/5e/physique-chimie` l'explique ; la phrase sur les anciennes simulations
  ne s'affiche plus qu'en 6e, seule classe concernée.

### Lot 4 : collège 5e, SVT

- **Matériel** (`docs/lab/equipment-catalog.md`, valeurs indicatives marquées) : test au
  dioxyde de carbone (eau de chaux et BBT, air inspiré et expiré, bocaux avec animaux et
  témoins), sol (sédimentation par la loi de Stokes, perméabilité de trois sols), roches
  (acide, acier, goutte d'eau, loupe sur six roches ; grains de sable et transport),
  aliments (eau iodée, Fehling, papier, biuret, nitrate d'argent ; valeur énergétique d'un
  repas). Modèles dans `src/lib/svt/` (`respiration.js`, `sol.js`, `roches.js`,
  `aliments.js`), testés par `tests/unit/svt-5e.test.js`.
- **Leçons L1 à L12** : contenus originaux au statut `interactive_draft`, chacun avec sa
  fiche (TP pour L4, L5, L9, L10, L11, L12 ; investigation pour L2 ; observation ou analyse
  ailleurs). Objectifs vérifiés sur le fascicule SVT 5e en ligne (lien seulement). Exemples
  sénégalais vérifiés par recherche en ligne (`docs/curriculum/validation-log.md`).
- **Retouches après relecture des captures** : sur téléphone, le tri place la liste des
  catégories sous chaque élément ; « BBT » et « Fehling » gardent leurs majuscules dans les
  textes générés.
- **Contrôle des calculs écrits** : le signe « ÷ » est recalculé comme « : ».
- **Tests** : `npx vitest run` : 599 sur 599 ; lint propre ; bout en bout Android 311 sur
  311 (pages 5e, fiches et 4 démonstrations dans le test de fumée ; dioxyde de carbone,
  sédimentation, perméabilité, roches et sables, aliments testés en interaction). Pages
  vérifiées à 390 px et 1440 px, aucune erreur de console.


### Lot 5 : collège 4e, mathématiques

- **Calculs** (`src/lib/maths/`) : `algebre.js` (identités remarquables et double
  distributivité, modèle des aires), `equations.js` (balance, résolution de ax + b = cx + d),
  `inequations.js` (sens de l'inégalité, intervalles, systèmes), `statistique.js`
  (dépouillement, fréquences, effectifs cumulés, moyenne, mode, secteurs),
  `geometrie-4e.js` (droite et cercle, centres du triangle, Pythagore, translation,
  rotation, polygones réguliers, arcs, section d'une sphère). Testés par
  `tests/unit/maths-4e.test.js` (19 tests).
- **Visualisations** : `Identites.jsx` (carrés et rectangles des identités, bande déplacée
  pour (a + b)(a − b)), `Balance.jsx` (opérations faites sur les deux plateaux, essai d'une
  valeur), `Intervalles.jsx` (étapes de résolution, changement de sens en rouge, droite des
  solutions, systèmes), `Statistique.jsx` (tableau modifiable, bâtons, diagramme
  circulaire, moyenne et mode ; séries fictives). Démonstrations dans `/maths/visualisations`.
- **Planche de géométrie** : 8 scènes 4e (`src/components/maths/planche/scenes-4e.jsx`) :
  droite et cercle, droites des milieux, droites remarquables, Pythagore et sa réciproque,
  translation, projection orthogonale, rotation, polygones réguliers.
- **Chapitres A1 à A6 et G1 à G8** (`src/contenus/maths-4e/`) : contenus originaux au
  statut `interactive_draft`, notions vérifiées sur les pages ADEM 4e en ligne (lien
  seulement), sans reprise de texte ni d'exercice. Fiches dans
  `src/modules/courses/fiches/maths-4e.js` (ancien cours `math-4e` relié).
- **Contrôle des calculs écrits** : fractions écrites en ligne (« 3/4 »), valeurs de
  fonctions (« f(3) ») et premiers membres littéraux reconnus.
- **Retouches après relecture des captures** : plus de « = ≈ » dans les phrases des
  scènes ; noms des centres du triangle (O, H, G, I) placés dans l'angle libre ; points de
  départ déplacés pour que les noms ne se chevauchent pas (distance, droites
  remarquables, projection, rotation) ; tableau statistique sans défilement à 390 px.
- **Tests** : `npx vitest run` : 632 sur 632 ; lint propre ; 3 tests de bout en bout
  ajoutés (balance, inéquation, statistique) et 19 pages 4e dans le test de fumée.


## 2026-12-10 — Laboratoire virtuel : moteur et expérience de référence (loi d'Ohm, 3e)
- **Moteur** `src/lab-engine` : cœur (sessions Zustand, modes guidé / libre / défi, protocole,
  mesures, graphes, évaluation, rapport en 20 rubriques, stockage hors ligne), catalogue du
  matériel, modèle « circuit électrique » 1.0.0 (analyse nodale, multimètre 2 000 points,
  diagnostics), interface 3D (React Three Fiber) et 2D (SVG), fiche de TP imprimable,
  « Mes expériences et rapports ». Docs : `docs/lab/virtual-lab-engine.md`,
  `docs/lab/modeles/circuit-electrique.md`.
- **Chapitre** PC 3e P6 « Résistance électrique » (brouillon) avec le widget
  « caractéristique d'un dipôle », relié à l'expérience dans les deux sens.
- **Corrections d'interface** : messages de la scène en bas à droite et transparents au toucher,
  levier de K1 qui bascule sans ouvrir les réglages, aucune largeur qui déborde sur téléphone,
  barre du bas masquée sur la paillasse, fiche sous l'en-tête fixe.
- **Tests** : `npx vitest run` 687 sur 687 ; `tsc` propre ; `labo-virtuel.spec.js` 8 sur 8
  (téléphone et ordinateur) ; `chapitre.spec.js` vert ; 7 nouvelles pages dans le test de fumée.

## 2026-12-10 — Laboratoire : atelier de constructions, maths 6e (G3)
- Moteur « constructions géométriques » 1.0.0 (`src/lab-engine/models/geometrie`, 7 tests) : règle,
  équerre, parallèle, compas (ouverture gardée), règle graduée, rapporteur, distance point-droite.
- Expérience `perpendiculaires-6e` reliée au chapitre G3 (8 étapes guidées, mode libre, défis
  « parallèle à l'équerre seule » et « médiatrice au compas »), fiche de TP.
- Cadre du labo découpé en kits par moteur (`web/kits/`) ; texte du tableau vide rendu générique.
- Tests : 694 unitaires ; e2e `labo-geometrie` + `labo-virtuel` 14 sur 14 (téléphone et ordinateur).

## 2026-12-10 — 6e complète (demande du porteur du projet, 11 h 58)
- Bandeaux « Brouillon / non relu » retirés partout (relecture de Momar, porteur du projet, notée
  dans `docs/curriculum/validation-log.md` ; les statuts internes ne changent pas).
- Cours et exercices détaillés pour les 31 chapitres de 6e (19 de maths, 12 de SVT) :
  `src/contenus/complements/` ajoute à chaque chapitre une section « Méthode et erreurs
  fréquentes », un exemple rédigé pas à pas, 3 ou 4 exercices corrigés en plusieurs étapes (dont
  un problème en contexte), 2 questions et 2 questions de quiz. Données chiffrées des exercices de
  SVT fictives et présentées comme telles. Test `tests/unit/complements.test.js`.
- TP guidés du collège reliés à leur chapitre (`TP_COLLEGE[].chapitre`), dans les deux sens ;
  test `tests/unit/tp-college.test.js` et e2e dans `chapitre.spec.js`.
- Pages de chapitre plus vivantes (fiche labo de référence) : bandeaux colorés avec icône et
  numéro, sommaire illustré, encadré « Méthode », étapes en pastilles, « À retenir », boutons
  « Fiche TP » et « Continuer vers le quiz ».
- Ateliers de Maths 5e déjà faits gardés sur la branche locale `maths-5e-ateliers` (non poussée).

## 2026-12-23 — 5e complète (mathématiques et SVT)
- SVT de 6e refaite : animaux sculptés, anatomie, microscope virtuel, commandes communes à toutes les scènes, version allégée pour
  les téléphones modestes.
- Un atelier 3D pour chacun des 15 chapitres de mathématiques et des 12 leçons de SVT de 5e, avec vue 2D, fiche de TP, défis,
  questions et limites écrites. Modèles documentés dans `docs/lab/modeles/`, valeurs et sources dans
  `docs/curriculum/validation-log.md`.
- Compléments de cours et d'exercices pour les 27 chapitres (`src/contenus/complements/maths-5e-*.js`, `svt-5e-*.js`).
- Ancien module de cours, TP guidé et activités de 5e redirigés vers les nouvelles pages (`NIVEAUX_COMPLETS`,
  `ACTIVITES_REMPLACEES`).

## 2026-12-24 — 4e complète (mathématiques, physique-chimie et SVT)
- Un atelier 3D pour chacun des 39 chapitres de 4e (14 de mathématiques, 12 de physique-chimie, 13 de SVT), avec vue 2D, fiche
  de TP, défis, questions et limites écrites. Modèles documentés dans `docs/lab/modeles/`, valeurs et sources dans
  `docs/curriculum/validation-log.md` (valeurs à relire par un enseignant).
- SVT 4e : cours, exercices corrigés, fiches et quiz des 13 leçons (`src/contenus/svt-4e/`) ; compléments de cours et
  d'exercices pour les 39 chapitres.
- Ancien module de cours, TP guidés et activités de physique-chimie de 4e redirigés vers les nouvelles pages
  (`NIVEAUX_COMPLETS`, `ACTIVITES_REMPLACEES`). `REMPLACANTS_CLASSE` choisit l'atelier selon la classe, car une même ancienne
  simulation servait dans plusieurs classes.

## 2026-12-24 — 3e (mathématiques, physique-chimie et SVT, 38 chapitres sur 39)
- Un atelier 3D pour 38 chapitres de 3e (13 de mathématiques, 11 de physique-chimie, 14 leçons de SVT), avec vue 2D, fiche de
  TP, défis, questions et limites écrites. Modèles documentés dans `docs/lab/modeles/`, points à relire par un enseignant dans
  `docs/curriculum/validation-log.md`.
- Cours, exercices corrigés, fiches, quiz et schémas interactifs de chaque chapitre (`src/contenus/{maths,pc,svt}-3e/`).
- Leçon L3 de SVT (la respiration chez l'espèce humaine) : pas encore écrite. L'ancien cours de SVT 3e reste lisible en
  attendant (`ANCIEN_COURS_GARDE` dans `src/app/bibliotheque/classes.js`) et le chapitre l'indique dans la liste.
- Ancien module de cours, TP guidés et dernières activités de physique-chimie (caractéristique d'un dipôle, lentille) redirigés
  vers les nouveaux ateliers (`NIVEAUX_COMPLETS`, `REMPLACANTS_CLASSE['3e']`, `ACTIVITES_REMPLACEES`).
- Page Laboratoire : ateliers rangés dans l'ordre du programme (classe, matière, chapitre) ; section « Matériel de
  physique-chimie » retirée, tout est dans les ateliers.

## 2026-12-25 — Préparation au BFEM et au BAC renforcée
- 28 sujets blancs et 85 exercices corrigés de plus : la banque compte 36 sujets blancs (14 BFEM, 22 BAC S1 et S2) et
  118 exercices. Chaque chapitre de 3e et de Terminale S1 et S2 a au moins un exercice.
- Page Examens refaite : catalogue avec filtres dans l'adresse, une page par sujet (`/exams/<identifiant>`) avec figures, questions
  à choix, vérification des réponses, corrigé, note et impression.
- Contrôles : barème officiel partie par partie en mathématiques et en SVT, recalcul de chaque réponse numérique
  (`tests/unit/calculs/`), couverture des chapitres. Points à relire dans `docs/curriculum/validation-log.md`.

## 2026-12-25 — Lycée, Seconde S : cours et exercices
- 46 chapitres (maths 11, physique 15, chimie 10, SVT 10) : cours illustré, essentiel, exemples résolus, exercices corrigés de
  trois niveaux, questions de compréhension et quiz. Pas de simulation : elles viendront plus tard.
- Figures fixes en SVG décrites dans le contenu (`src/components/chapitre/Figure.jsx`) : courbes, géométrie, forces, circuits, molécules,
  schémas de SVT. Sur téléphone, une figure large se fait glisser.
- La ponctuation et les unités restent collées aux formules (`src/components/chapitre/ponctuation.js`).
- Liste des chapitres de maths et de SVT de Seconde refaite d'après les documents reçus ; quand toute une matière a sa page, l'ancien
  cours n'est plus proposé dans la Bibliothèque.
- Contrôle : `tests/unit/lycee.test.js` recalcule chaque égalité écrite en LaTeX et chaque réponse d'exercice.

## 2026-12-25 — Lycée, Première S : cours et exercices
- 63 chapitres (maths 14, physique 11, chimie 10, SVT 28) sur le modèle de la Seconde S : cours illustré, essentiel, exemples résolus,
  exercices corrigés de trois niveaux, questions de compréhension et quiz. Pas de simulation.
- Dessins de molécules (`src/contenus/lycee/molecules.js`), légendes de schémas et contour simplifié du Sénégal
  (`src/contenus/lycee/svt.js`).
- SVT : la S2 suit les 28 leçons, la S1 en suit 12. La liste des chapitres et la Bibliothèque l'indiquent (`seriesNote`).
