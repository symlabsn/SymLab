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
