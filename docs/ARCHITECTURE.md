# Architecture modulaire de SymLab

SymLab est découpé en **20 modules**, un par domaine, plus un noyau partagé. Ils vivent
tous dans `src/modules/` et restent dans une seule application Next.js (un « monolithe
modulaire ») : un seul déploiement, mais des frontières nettes, vérifiées par les tests.
Un module pourra devenir un service séparé le jour où un besoin réel le justifiera.

## 1. Principes

1. **Un module, un domaine.** Chaque module possède ses données et ses règles. Aucun
   autre module ne les modifie directement.
2. **Une API publique.** On entre dans un module par `index.js` (et par les autres
   entrées que son manifeste déclare), jamais par ses fichiers internes.
3. **Des dépendances déclarées et sans cycle.** Un module n'importe que les modules
   listés dans son manifeste (`dependsOn`).
4. **Des événements pour les effets de bord.** Quand un paiement réussit, `payments`
   publie `payments.payment-succeeded`. `billing` active l'abonnement et `invoices`
   émet la facture, sans que `payments` les connaisse.
5. **La logique métier est pure et testée.** Les règles (consentement, paiement,
   période d'abonnement…) sont des fonctions sans React, sans réseau, sans base de
   données. L'interface (`src/app`, `src/components`) appelle les modules, jamais
   l'inverse.
6. **Local d'abord.** L'élève fait ses expériences et ses exercices sans compte, même
   hors connexion. Les services en ligne s'ajoutent sans retirer ce mode.

Le test `tests/unit/architecture.test.js` fait respecter les principes 1 à 4 : il échoue si
une importation franchit une frontière, si une dépendance crée un cycle ou si un
abonnement vise un événement que personne ne publie.

## 2. Les modules

État d'un module :

- **actif** : son code sert déjà le site ;
- **socle** : règles métier codées et testées, pas encore branchées sur un service ;
- **prévu** : contrat défini (responsabilités, données, événements), code à venir.

| Module | Domaine | État | Responsabilités | Existant dans le site |
|---|---|---|---|---|
| `identity` | Identity and Access Management | socle | Comptes, connexion, rôles et permissions | — |
| `users` | Users and Profiles | socle | Profils réduits au nécessaire, passage de classe | Profil local du cahier de labo |
| `guardians` | Guardian and Parental Consent | socle | Lien parent-élève, consentements par finalité | — |
| `institutions` | Institution Management | prévu | Établissements, rattachement IA et IEF, personnels | — |
| `academic` | Academic Management | actif | Niveaux, séries couvertes, années scolaires, programmes officiels | Référentiel (`docs/PROGRAMMES_SENEGAL.md`) |
| `classrooms` | Classroom Management | prévu | Classes d'une année, élèves, enseignants, travaux donnés | — |
| `courses` | Course Management | socle | Catalogue des cours rattaché aux programmes, progression | Pages `/courses` |
| `lab` | Scientific Laboratory Engine | actif | Investigations, modèles des paillasses, statistiques de mesure | Labo `/labo` |
| `simulations` | Simulation Management | actif | Fiches des simulations rattachées aux chapitres, modèles des labos 3D et missions (6e d’abord, voir `docs/LABOS_3D.md`) | Pages `/simulations`, `/college/6e` |
| `experiments` | Experiment Sessions | actif | Cahier de labo, comptes rendus, archives par année | Cahier `/labo/cahier` |
| `assessments` | Assessments and Evaluations | actif | Format du BFEM et du BAC, banque d'exercices vérifiés, épreuves blanches, correction des réponses | Page `/exams` ; guide [`EXERCICES.md`](EXERCICES.md) |
| `billing` | Subscription and Billing | socle | Offres, abonnements calés sur l'année scolaire | — |
| `payments` | Payment Gateway | socle | Paiements indépendants du prestataire, notifications, remboursements | — |
| `licenses` | License Management | socle | Licences d'établissement, places attribuées aux élèves | — |
| `invoices` | Invoice Management | socle | Factures, avoirs, numérotation continue | — |
| `sync` | Offline Synchronization | actif | Hors connexion, file des changements à envoyer | Service worker `public/sw.js` |
| `notifications` | Notification Service | socle | Messages par canal, préférences, pas d'envoi la nuit | — |
| `analytics` | Analytics and Reporting | socle | Progression, tableaux de bord, rapports agrégés | Vercel Analytics, `components/Analytics` |
| `content` | Content Management | actif | Circuit éditorial : versions, statut, retrait, crédits | Versions des investigations |
| `security` | Security and Audit | socle | Journal d'audit, politiques de sécurité, droits des personnes | En-têtes HTTP, audit npm, scan ZAP en CI |
| `shared` | Noyau partagé | socle | Bus d'événements, montants en francs CFA | — |

### Contenu d'un module

```
src/modules/<module>/
  module.js    manifeste : identité, état, données possédées, entrées publiques,
               dépendances, événements publiés et écoutés
  index.js     API publique (ce que les autres modules et l'interface ont le droit d'utiliser)
  *.js         code interne
```

Exemple de manifeste (`src/modules/payments/module.js`) :

```js
const manifest = {
  id: 'payments',
  name: 'Passerelle de paiement',
  domain: 'Payment Gateway',
  status: 'socle',
  summary: 'Paiements (mobile money, carte) indépendants du prestataire…',
  owns: ['paiements et leur état', 'notifications reçues des prestataires', …],
  entries: ['index.js'],
  dependsOn: ['shared'],
  publishes: ['payments.payment-succeeded', …],
  subscribes: [],
};

export default manifest;
```

## 3. Dépendances

Une flèche va du module vers celui dont il dépend (déclarations des manifestes) :

```mermaid
flowchart BT
  shared
  academic
  content
  identity --> shared
  users --> shared & academic & identity
  guardians --> shared & users
  institutions --> shared & academic
  classrooms --> shared & academic & institutions & users
  courses --> shared & academic & content
  lab --> academic & content
  simulations --> shared & academic & content
  experiments --> academic & lab & sync
  assessments --> shared & academic & content
  payments --> shared
  billing --> shared & academic & payments
  licenses --> shared & academic & billing & institutions
  invoices --> shared & billing
  sync --> shared
  notifications --> shared & users
  analytics --> shared & academic & classrooms & institutions
  security --> shared
```

`academic` et `content` sont à la base : presque tout se rattache à un programme
officiel et passe par le circuit éditorial. `security`, `notifications` et `analytics`
ne dépendent de presque rien : ils réagissent aux événements des autres.

## 4. Événements

Nom : `module.fait-au-passe`. Aujourd'hui, `createEventBus()` (module `shared`) les
transmet en mémoire. Avec les services en ligne, chaque événement sera d'abord écrit en
base avec la donnée qui change (outbox), puis transmis par une file de messages durable.
Ainsi, un événement n'est jamais perdu ni publié pour un changement annulé.

| Événement | Écouté par |
|---|---|
| `academic.school-year-started` | users, classrooms, experiments, licenses |
| `academic.programme-updated` | courses, assessments |
| `identity.account-created` | users |
| `identity.role-granted`, `identity.role-revoked` | security |
| `guardians.consent-requested` | notifications |
| `guardians.consent-granted`, `guardians.consent-refused` | security |
| `guardians.consent-withdrawn` | identity, classrooms, security |
| `classrooms.student-enrolled` | analytics |
| `classrooms.assignment-given` | notifications |
| `content.published` | security |
| `content.retracted` | courses, simulations, assessments, security |
| `content.corrected` | courses, experiments, notifications |
| `courses.chapter-completed` | analytics |
| `experiments.session-completed` | analytics |
| `assessments.attempt-graded` | analytics, security |
| `payments.payment-succeeded` | billing |
| `payments.payment-failed` | billing, notifications |
| `payments.payment-expired` | billing |
| `payments.payment-refunded` | billing, invoices, security |
| `payments.anomaly-detected` | security |
| `billing.subscription-activated` | invoices, licenses |
| `billing.subscription-renewed` | invoices |
| `billing.subscription-expired` | notifications |
| `invoices.invoice-issued`, `invoices.credit-note-issued` | notifications |
| `security.incident-opened` | notifications |

Les autres événements déclarés (par exemple `experiments.report-shared` ou
`licenses.seat-assigned`) n'ont pas encore d'abonné. Ils servent au journal et aux
futurs usages.

## 5. Données des élèves mineurs

La plupart des élèves de la 6e à la Terminale sont mineurs. Règles retenues :

- **Sans compte, rien ne sort de l'appareil.** Le cahier de labo et les exercices
  fonctionnent en local (localStorage), sans donnée personnelle envoyée. Aucun
  consentement n'est donc demandé dans ce mode.
- **Un compte en ligne exige un consentement par finalité** (module `guardians`) :
  créer le compte, partager les résultats avec les enseignants de la classe, recevoir
  des messages. Le parent ou tuteur légal consent pour un élève mineur ; l'élève majeur
  consent pour lui-même. Chaque consentement se retire aussi simplement qu'il se donne,
  et le retrait a un effet réel : fermeture du compte, ou arrêt du partage.
- **Minimisation.** Un profil d'élève ne contient ni nom de famille, ni date de
  naissance, ni photo (`STUDENT_PROFILE_FIELDS` dans `users`). L'élève déclare seulement
  s'il est majeur. Les rapports agrégés masquent les groupes de moins de 5 élèves
  (`analytics`).
- **Traçabilité.** Les changements de rôle, de consentement et de note, les publications,
  les retraits et les remboursements sont écrits dans un journal d'audit en ajout seul,
  sans secret ni coordonnée (`security`).

À valider avec un juriste avant d'ouvrir les comptes en ligne :

- le texte en vigueur : loi n° 2008-12 du 25 janvier 2008 sur la protection des données à
  caractère personnel, ou le texte qui l'aura remplacée ;
- les formalités préalables auprès de la Commission de protection des données
  personnelles (CDP) ;
- l'hébergement des données hors du Sénégal (transfert à l'étranger) ;
- l'âge à partir duquel un élève consent seul (le modèle retient la majorité civile,
  18 ans) ;
- les durées de conservation.

## 6. Paiements, abonnements, licences et factures

- **Indépendance du prestataire.** Le prestataire de paiement n'est pas choisi. Chacun
  sera un adaptateur qui respecte `PROVIDER_CONTRACT` (démarrer un paiement, vérifier la
  signature d'une notification, demander l'état, rembourser). Le choix se fera à la
  phase 4, en consultant la Marketplace Vercel. Les familles doivent pouvoir payer par
  mobile money.
- **Notifications sans danger** (`applyNotification`, `tests/unit/payments.test.js`) :
  - une même notification reçue deux fois ne crédite qu'une fois ;
  - un échec arrivé après un succès ne l'annule pas ;
  - un succès arrivé après un échec ou une expiration est accepté et signalé ;
  - un abandon expire sans rien créditer ;
  - les remboursements partiels s'additionnent jusqu'au total, jamais au-delà ;
  - un remboursement reçu avant le succès est rejoué ;
  - un montant inattendu devient une anomalie, jamais un crédit.
- **Montants** en francs CFA entiers (`formatXOF`).
- **Abonnements.** Un abonnement ne s'active qu'à la réception du paiement. L'offre
  « année scolaire » finit le 31 juillet (`periodEnd`). Les prix sont à décider.
- **Licences d'établissement.** Un nombre de places pour une année scolaire, attribuées
  et libérées élève par élève.
- **Factures.** Numérotation continue (`FA-2026-000042`), avoir pour chaque
  remboursement. Le taux de TVA est un paramètre : son application aux services
  éducatifs est à confirmer avec l'expert-comptable.

## 7. Hors connexion et synchronisation

Aujourd'hui, le service worker (`public/sw.js`, préparé par `sync`) met le site en cache
après une première visite, et le cahier de labo vit sur l'appareil. Demain, chaque
changement fait hors connexion entrera dans une file (`enqueue`) avec un identifiant
créé sur l'appareil. La file part dès que le réseau revient (`nextBatch`), avec des
essais espacés (`retryDelayMs`), et les changements confirmés en sortent
(`acknowledge`). Le serveur ignore un identifiant déjà reçu. Les conflits se règlent par
type de donnée : pour le cahier, `mergeNotebooks` (module `experiments`) garde le travail
le plus récent de chaque investigation et ne perd jamais une archive.

## 8. Feuille de route

| Phase | Contenu | Modules |
|---|---|---|
| 0, fait | Labo d'investigation, référentiel des programmes, format du BFEM et du BAC, architecture | `lab`, `experiments`, `academic`, `assessments`, `content`, `sync` |
| 1, en cours | Exercices et épreuves blanches BFEM (3e) et BAC (S1, S2) en local (socle fait : 33 exercices, 8 sujets blancs) ; cours de Terminale scindés par série | `assessments`, `courses`, `content` |
| 2 | Comptes, consentement parental, synchronisation du cahier, journal d'audit ; choix de la base de données et de l'envoi de codes de connexion | `identity`, `users`, `guardians`, `sync`, `security` |
| 3 | Établissements, classes, travaux donnés, tableaux de bord des enseignants | `institutions`, `classrooms`, `analytics` |
| 4 | Abonnements, paiement par mobile money, factures, licences d'établissement | `billing`, `payments`, `invoices`, `licenses` |
| 5 | Messages SMS et WhatsApp, rapports pour les établissements et les académies | `notifications`, `analytics` |

Chaque phase ajoute ses tests d'intégration, par exemple une base de test jetable ou des
paiements en bac à sable. Voir `docs/QUALITE_ET_DEPLOIEMENT.md`, section 6.

## 9. Règles de contribution

- **Nouvelle règle métier** : dans le module concerné, en fonction pure, avec son test.
- **Utiliser un autre module** : l'ajouter à `dependsOn`, puis importer son `index.js`.
  Si le test signale un cycle, c'est souvent qu'un événement convient mieux qu'un appel
  direct.
- **Nouvel événement** : le déclarer dans `publishes` de son module (nom
  `module.fait-au-passe`), puis dans `subscribes` des modules qui l'écoutent.
- **Interface** : les pages et composants importent `@/modules/<module>`, jamais un
  fichier interne. Le cahier de labo a une entrée légère, `@/modules/academic/niveaux`,
  pour ne pas charger tout le référentiel.

## 10. Points d'attention

- `components/Analytics` contient un mot de passe « administrateur » écrit dans le code
  envoyé au navigateur. Ce n'est pas une protection : n'importe qui peut le lire, et les
  données affichées restent celles de l'appareil. Il faudra le remplacer par le rôle
  `admin` du module `identity` dès que les comptes existeront.
- Les liens PDF du catalogue des cours pointent vers des fichiers absents. Les cours de
  mathématiques et de SVT de Terminale sont à scinder par série. Voir
  `docs/PROGRAMMES_SENEGAL.md`, section 6.
