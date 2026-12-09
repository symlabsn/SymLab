# Plan du site

Rubriques du plan du site de décembre 2026 (`docs/design/reference/symlab-site-map.png`)
et état de chaque page dans le code. Liste des rubriques : `src/components/navigation.js`.

## Navigation principale

| Ordre | Rubrique | Adresse | État |
|---|---|---|---|
| 1 | Accueil | `/` | en service |
| 2 | Bibliothèque | `/bibliotheque` | en service ; pages de chapitre au lot 2 |
| 3 | Laboratoire | `/laboratoire` (aussi `/labo`, `/simulations`) | en service |
| 4 | Maths 2D/3D | `/maths` | en service ; moteur de visualisation au lot 3 |
| 5 | Python & SymPy | `/programming` | ancien parcours ; atelier au lot 12. Masqué du menu pour une classe du collège |
| 6 | Espace enseignant | `/enseignant` | présentation, « En préparation » |
| 7 | Établissements | `/etablissements` | présentation, « En préparation » |
| 8 | Tarifs | `/tarifs` | « En préparation » (aucune offre validée) |
| 9 | Aide | `/aide` | en service |
| — | Rechercher | `/recherche` | en service |
| — | Mon espace | `/espace` | en service (données de l'appareil, choix de la classe) |

## Autres pages

| Adresse | Contenu |
|---|---|
| `/courses?id=…` | lecture d'un cours (chapitres, résumé, quiz) |
| `/simulations/[id]` | une simulation 3D |
| `/labo`, `/labo/[id]`, `/labo/cahier`, `/labo/libre` | enquêtes guidées, cahier de labo, expérience libre |
| `/exams` | sujets blancs et exercices du BFEM et du BAC |
| `/parents` | espace parent ou tuteur (présentation, « En préparation ») |
| `/admin` | back-office (aperçu en lecture seule des programmes, sans compte) |
| `/confidentialite` | données gardées sur l'appareil, mesure d'audience, effacement |
| `/about` | à propos (chiffres comptés dans le code, aucun chiffre d'impact) |

Redirections (`next.config.mjs`) : `/engineering` et `/challenges` vers `/`, `/code` vers
`/programming`.

## Parcours principaux

1. **Élève** : Accueil → Bibliothèque → classe → matière → chapitre → exercice ou
   simulation ; Mon espace pour la classe et les progrès.
2. **Enseignant** : Espace enseignant (présentation) → pages publiques projetables
   (bibliothèque, laboratoire, sujets blancs).
3. **Établissement** : Établissements (présentation) → contact.
4. **Parent** : Espace parent → Confidentialité (ce qui est gardé, effacement).
5. **Équipe SymLab** : Back-office (programmes du référentiel, couverture).
