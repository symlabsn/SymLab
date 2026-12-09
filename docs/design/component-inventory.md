# Inventaire des composants

Composants partagés de l'interface. Les composants de simulation (un fichier par
chapitre ou par série de simulations dans `src/components/`) ne sont pas listés un par
un : ils sont recensés dans le catalogue `src/app/simulations/curriculum.js`.

## Structure du site

| Composant | Fichier | Rôle |
|---|---|---|
| En-tête | `src/components/Navbar.js` | logo, rubriques du plan du site, recherche, Mon espace, menu du téléphone |
| Barre du bas | `src/components/MobileBottomNav.js` | cinq rubriques sur téléphone, cachée en descendant |
| Pied de page | `src/components/Footer.js` | plan du site, apprendre, espaces, contact, confidentialité |
| Navigation | `src/components/navigation.js` | liste unique des rubriques ; `navigationPour(profil)`, `navTelephonePour(profil)` |
| Enregistrement hors ligne | `src/components/ServiceWorkerRegister.js` | service worker du laboratoire |

## États

| Composant | Fichier | Rôle |
|---|---|---|
| `Chargement` | `src/components/etats/Etats.jsx` | squelette annoncé aux lecteurs d'écran |
| `EtatVide` | idem | aucun résultat : pourquoi, et quoi faire |
| `EtatErreur` | idem | erreur avec « Réessayer » et retour à l'accueil |
| `BandeauHorsLigne` | `src/components/etats/BandeauHorsLigne.jsx` | statut de connexion, sur toutes les pages |
| Pages d'état | `src/app/loading.js`, `error.js`, `not-found.js`, `global-error.js` | états de l'App Router |

## Pages et rubriques

| Composant | Fichier | Rôle |
|---|---|---|
| Accueil | `src/app/page.js`, `accueil.css` | page de la maquette |
| Bibliothèque | `src/app/bibliotheque/Bibliotheque.jsx` | cycles, classes, matières |
| Lecteur de cours | `src/app/courses/page.js`, `lecon.css` | chapitres, quiz |
| Catalogue des simulations | `src/app/simulations/page.js` | filtres et cartes |
| Simulation | `src/app/simulations/[id]/page.js`, `src/components/Simulation3D.js` | scène 3D et panneaux |
| Laboratoire d'investigation | `src/app/labo/`, `src/components/labo/` | enquêtes guidées, cahier de labo, expérience libre |
| Sujets blancs | `src/app/exams/page.js` | sujets et exercices corrigés |
| Mon espace | `src/app/espace/MonEspace.jsx`, `ChoixClasse.jsx` | progrès sur l'appareil, choix de la classe |
| Espaces (présentation) | `src/app/enseignant`, `etablissements`, `parents`, `admin` | présentation publique et ce qui est prévu |
| Confidentialité | `src/app/confidentialite/page.js`, `EffacerDonnees.jsx` | données gardées sur l'appareil, effacement |

## Laboratoire d'investigation (`src/components/labo/`)

`InvestigationWorkspace` (étapes), `ExperimentStep`, `AnalysisStep`, `ConclusionStep`,
`ReportStep` (compte rendu), `DataTable`, `ScatterPlot`, `Notebook` (cahier de labo),
`FreeLab` (expérience libre), `Tools`, `benches/` (paillasses), `analyses/`,
`useLabStore` (stockage sur l'appareil).
