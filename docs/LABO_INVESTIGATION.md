# Labo d’investigation SymLab

> Faire des sciences, pas seulement des cours.

Le Labo d’investigation permet à chaque collégien et lycéen du Sénégal de **pratiquer** la démarche
scientifique, même sans salle de TP : l’élève pose une question, écrit son hypothèse **avant** de mesurer,
fait lui-même les mesures (paillasse virtuelle réaliste, ou matériel de la maison avec le téléphone comme
instrument), trace son graphique, conclut à partir de **ses propres données** et produit un compte rendu
imprimable ou partageable par WhatsApp. Sans compte, et hors connexion après une première visite.

## Pages

| Route | Rôle |
| --- | --- |
| `/labo` | Accueil : démarche en 6 étapes, investigations filtrables (cycle, matière, classe de l’élève) |
| `/labo/[id]` | Une investigation, en 6 étapes (question → hypothèse → expérience → analyse → conclusion → compte rendu) |
| `/labo/libre` | Expérience libre : l’élève choisit sa question, ses variables, mesure, trace et conclut |
| `/labo/cahier` | Cahier de labo : profil, compétences, investigations, sauvegarde/transfert (fichier JSON) |

Liens d’entrée : barre de navigation, barre du bas sur mobile, page d’accueil (bouton « Faire une
expérience » et encadré), espace collège (`/labo?niveau=4e`…) et espace lycée (`/labo?cycle=lycee`).

## Principes pédagogiques (à garder pour toute nouvelle investigation)

1. **L’hypothèse est écrite avant la mesure** et verrouillée dès la première mesure.
2. **La paillasse ne donne jamais la réponse** : l’élève déclenche le chronomètre, lit la règle à la loupe,
   choisit le calibre, nomme la couleur… Les instruments ont une imprécision réaliste.
3. **Les lectures étonnantes sont questionnées, pas corrigées** (« As-tu bien compté ? Noter quand même »).
4. **La conclusion est confrontée aux mesures de l’élève**, jamais à une réponse plaquée : une hypothèse
   réfutée est présentée comme normale en science.
5. **Chaque investigation a une version « pour de vrai »** avec du matériel peu coûteux et accessible au
   Sénégal (ficelle, bissap, bouye, lait caillé, eau de cendre…), avec consignes de sécurité.
6. **Un seul paramètre à la fois** : le tableau signale quand deux paramètres changent ensemble.

## Organisation du code

```
src/app/labo/                  routes, métadonnées, labo.css (mobile d’abord, clair/sombre, impression A4)
src/components/labo/
  investigations.js            catalogue : textes, colonnes, prédictions, analyse, résultats, science
  stats.js                     format français, moyenne, régression linéaire, effet d’un facteur
  useLabStore.js               cahier de l’élève dans localStorage (clé symlab-labo-v1), sans compte
  InvestigationWorkspace.jsx   les 6 étapes ; ExperimentStep / AnalysisStep / ConclusionStep / ReportStep
  benches/                     paillasses virtuelles (une par investigation) + loaders.js
  analyses/                    analyses sur mesure (bissap : classement ; réaction : statistiques)
  DataTable, ScatterPlot, Tools (chronomètre, minuteur), report.js (compétences, texte du compte rendu)
  LaboHome, FreeLab, Notebook  accueil, expérience libre, cahier
  offline.js                   préparation du hors-connexion (service worker)
public/sw.js                   service worker ; src/app/manifest.js : application installable
```

## Ajouter une investigation

1. Dans `investigations.js`, créer un objet sur le modèle de `pendule` : `id`, `title`, `subj`, `levels`
   (`'6e'…'3e'`, `'2nde'`, `'1ère'`, `'Tle'`), `duration`, `icon` (voir `LaboIcon.jsx`), `hook`,
   `question`, `minRows`, `modes.virtual` / `modes.real` (matériel, étapes, sécurité), `columns`
   (`kind: 'factor' | 'measure' | 'derived'`), `factors`, `response`, `predictions` (avec `evaluate`),
   `analysis` (`type: 'xy'` ou `'custom'`), `results`, `science`, `errors`, `further` ; l’ajouter à
   `INVESTIGATIONS`.
2. Créer la paillasse `benches/XxxBench.jsx` (props : `rows`, `onRecord(valeurs)`, `bench`, `setBench`),
   puis l’ajouter à `BENCH_LOADERS` dans `benches/loaders.js` **et** à `BENCHES` dans `ExperimentStep.jsx`
   (toujours via `BENCH_LOADERS`, pour que le fichier préchargé soit celui utilisé hors connexion).
3. La route `/labo/xxx` est générée automatiquement (`generateStaticParams`) et enregistrée par le
   service worker depuis les liens de `/labo`.
4. Vérifier sur un écran de téléphone (390 px) : pas de débordement horizontal, parcours complet jusqu’au
   compte rendu, puis hors connexion (serveur coupé).

## Hors connexion

- `public/sw.js` garde les fichiers de l’application (`/_next/static`, noms hachés) et sert les pages en
  « réseau d’abord » avec repli sur la dernière version enregistrée après 4 s.
- À l’installation, il enregistre `/`, `/labo`, `/labo/cahier`, `/labo/libre` et toutes les investigations ;
  l’accueil du labo redemande cet enregistrement (au plus toutes les 12 h) et précharge les paillasses,
  sauf si l’économiseur de données est activé.
- Une page jamais enregistrée affiche un écran « Tu es hors connexion » qui renvoie vers le labo.
- Changer la logique du service worker : incrémenter `VERSION` dans `public/sw.js`.
- Le service worker n’est enregistré qu’en production (`next build && next start`).

## Pistes pour la suite

- **Capteurs du téléphone** : accéléromètre (période du pendule mesurée par le téléphone lui-même),
  microphone (fréquence d’un son, vitesse du son par écho), caméra (couleur du bissap mesurée).
- **Nouvelles investigations** alignées sur le programme : germination du niébé (6e), respiration (5e),
  masse volumique et poussée d’Archimède (4e), lentilles et image (3e), chute libre (2nde), dosage
  acide-base avec indicateur naturel (1ère), charge d’un condensateur (Tle).
- **Espace professeur** (nécessite un serveur) : code de classe, réception des comptes rendus, suivi des
  compétences. Aujourd’hui, le partage passe par WhatsApp, l’impression ou le fichier de sauvegarde.
- **Langues nationales** : consignes audio et glossaire en wolof, pulaar, sérère.

## Point d’attention hors labo

Dans `theme.css`, `--display` et `--body` sont définies sur `:root` à partir des variables de polices
`next/font` (`--font-roboto-slab`, `--font-lato`), qui ne sont posées que sur `<body>`. Elles sont donc
invalides et le site retombe sur la police système. Correctif possible : placer les classes
`${robotoSlab.variable} ${lato.variable}` sur `<html>` dans `src/app/layout.js` (changement visuel global,
à valider avant).
