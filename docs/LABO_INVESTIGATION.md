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

La logique, sans React, est dans les modules (voir [`ARCHITECTURE.md`](ARCHITECTURE.md)) ;
l’interface est dans `src/components/labo` et `src/app/labo`.

```
src/modules/lab/               moteur du labo (@/modules/lab)
  investigations.js            catalogue : textes, colonnes, prédictions, analyse, résultats, science,
                               chapitres du programme (refs), version, statut et historique
  models.js                    modèles scientifiques des paillasses (constantes commentées, à faire relire)
  stats.js                     format français, moyenne, régression linéaire, effet d’un facteur
  table.js                     en-têtes et valeurs du tableau de mesures
src/modules/experiments/       travail de l’élève (@/modules/experiments)
  cahier.js                    années scolaires, passage de classe, archives, fusion de deux cahiers
  report.js                    compétences, texte du compte rendu
src/modules/content/           circuit éditorial commun (version, statut, historique, crédits)
src/modules/sync/offline.js    préparation du hors-connexion (service worker)
src/app/labo/                  routes, métadonnées, labo.css (mobile d’abord, clair/sombre, impression A4)
src/components/labo/
  useLabStore.js               cahier de l’élève dans localStorage (clé symlab-labo-v1), sans compte
  Rentree.jsx                  bannière de rentrée (« Cette année, tu es en… »)
  InvestigationWorkspace.jsx   les 6 étapes ; ExperimentStep / AnalysisStep / ConclusionStep / ReportStep
  benches/                     paillasses virtuelles (une par investigation) + loaders.js
  analyses/                    analyses sur mesure (bissap : classement ; réaction : statistiques)
  DataTable, ScatterPlot, Tools (chronomètre, minuteur)
  LaboHome, FreeLab, Notebook  accueil, expérience libre, cahier
public/sw.js                   service worker ; src/app/manifest.js : application installable
```

## Ajouter une investigation

1. Dans `src/modules/lab/investigations.js`, créer un objet sur le modèle de `pendule` : `id`, `version`,
   `status`, `changelog`, `title`, `subj`, `levels` (`'6e'…'3e'`, `'2nde'`, `'1ère'`, `'Tle'` ; la
   physique-chimie commence en 4e dans le programme sénégalais), `refs` (chapitres du programme servis,
   par exemple `'pc-3e:P6'` : voir [`PROGRAMMES_SENEGAL.md`](PROGRAMMES_SENEGAL.md)), `duration`, `icon`
   (voir `LaboIcon.jsx`), `hook`,
   `question`, `minRows`, `modes.virtual` / `modes.real` (matériel, étapes, sécurité), `columns`
   (`kind: 'factor' | 'measure' | 'derived'`), `factors`, `response`, `predictions` (avec `evaluate`),
   `analysis` (`type: 'xy'` ou `'custom'`), `results`, `science`, `errors`, `further` ; l’ajouter à
   `INVESTIGATIONS`.
2. Mettre les lois et constantes physiques de la paillasse dans `src/modules/lab/models.js`, et ajouter dans
   `tests/science/` un test où des élèves virtuels retrouvent la bonne loi à partir de mesures bruitées.
3. Créer la paillasse `benches/XxxBench.jsx` (props : `rows`, `onRecord(valeurs)`, `bench`, `setBench`),
   puis l’ajouter à `BENCH_LOADERS` dans `benches/loaders.js` **et** à `BENCHES` dans `ExperimentStep.jsx`
   (toujours via `BENCH_LOADERS`, pour que le fichier préchargé soit celui utilisé hors connexion).
4. La route `/labo/xxx` est générée automatiquement (`generateStaticParams`) et enregistrée par le
   service worker depuis les liens de `/labo`.
5. Ajouter l’identifiant à `INVESTIGATION_IDS` dans `tests/e2e/fixtures.js` (un test le rappelle), puis
   `npm test`, `npm run build` et `npm run test:e2e` : cohérence du catalogue, accessibilité, absence de
   débordement jusqu’à 360 px, hors connexion. Détails : [`QUALITE_ET_DEPLOIEMENT.md`](QUALITE_ET_DEPLOIEMENT.md).

## Années scolaires

- L’année scolaire du cahier change le 1er août (`schoolYearOf`, module `academic`). Les travaux de
  l’année écoulée passent dans `archives[année]`, avec la classe de l’époque : rien n’est effacé.
- À la rentrée, une bannière propose la classe suivante (« 4e B » → « 3e », « Tle » → « Études
  supérieures ») ou de garder la même. Le cahier montre « Mes années précédentes » : comptes rendus
  relisibles et copiables, expériences libres reprenables.
- Le fichier de sauvegarde contient aussi les archives ; l’import fusionne les deux cahiers.

## Circuit éditorial

- Chaque investigation a une `version`, un `status` (`'publiee'` ou `'retiree'`) et un `changelog`
  daté. Le compte rendu de l’élève indique la version du protocole suivi.
- **Dépublication immédiate** : `status: 'retiree'` et un `statusNote`. L’investigation disparaît des
  listes ; sa page explique qu’elle est en correction ; le travail des élèves est gardé.
- Après une correction : nouvelle `version` et entrée dans le `changelog` ; les élèves qui l’avaient
  commencée voient la liste des corrections.
- Crédits (`credits`) et mention de droits d’auteur en bas de chaque investigation et compte rendu.
- Étapes de relecture et de validation : voir le modèle de pull request et
  [`QUALITE_ET_DEPLOIEMENT.md`](QUALITE_ET_DEPLOIEMENT.md).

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
