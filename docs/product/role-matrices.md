# Rôles, espaces et droits

Code de référence : `src/modules/identity/index.js` (rôles et permissions) et
`src/modules/identity/acces.js` (espaces, pages réservées). Tests :
`tests/unit/acces.test.js`.

**Aujourd'hui, il n'y a ni compte ni serveur.** Toutes les pages sont publiques et les
travaux de l'élève restent dans son navigateur. Les règles ci-dessous seront appliquées
**côté serveur** quand les comptes existeront : une règle vérifiée seulement dans le
navigateur ne protège rien.

## Rôles

| Rôle | Code | Périmètre |
|---|---|---|
| Élève | `eleve` | ses travaux |
| Parent ou tuteur légal | `parent` | les enfants qui lui sont rattachés |
| Enseignant | `enseignant` | ses classes |
| Chef d'établissement | `direction` | son établissement |
| Auteur de contenus | `editeur` | les contenus qu'il rédige |
| Relecteur scientifique ou pédagogique | `relecteur` | les contenus qu'il relit |
| Administrateur SymLab | `admin` | toute la plateforme, actions journalisées |

## Espaces

| Espace | Adresse | Élève | Parent | Enseignant | Direction | Éditeur | Relecteur | Admin |
|---|---|---|---|---|---|---|---|---|
| Espace élève | `/espace` | ✅ | | | | | | |
| Espace enseignant | `/enseignant` | | | ✅ | ✅ | | | |
| Espace établissement | `/etablissements` | | | | ✅ | | | |
| Espace parent | `/parents` | | ✅ | | | | | |
| Back-office | `/admin` | | | | | ✅ | ✅ | ✅ |

La page de présentation de chaque espace reste publique ; seules ses sous-pages de
travail seront réservées :

| Pages réservées | Rôles |
|---|---|
| `/espace/compte` | élève |
| `/enseignant/classes` | enseignant, direction |
| `/etablissements/gestion` | direction |
| `/parents/enfants` | parent |
| `/admin/contenus` | éditeur, relecteur, admin |
| `/admin/utilisateurs` | admin |

## Permissions sensibles

| Permission | Rôles | Remarque |
|---|---|---|
| `contenu.modifier` | éditeur, admin | |
| `contenu.relire` | relecteur, admin | |
| `contenu.publier` | admin | publication après relectures scientifique et pédagogique |
| `contenu.retirer` | relecteur, admin | retrait immédiat d'un contenu erroné |
| `classe.gerer`, `classe.voir-resultats` | enseignant, direction | limité à ses classes ou à son établissement |
| `eleve.voir-travaux` | parent, enseignant | limité à ses enfants ou à ses classes |
| `consentement.donner` | parent, élève | selon l'âge et le cadre légal, à faire valider par un juriste |
| `licence.gerer` | direction, admin | |
| `paiement.rembourser` | admin | |
| `audit.consulter` | admin | |

## Menu selon la classe

La classe choisie dans Mon espace (ou dans le cahier de labo) reste sur l'appareil et
adapte le menu (`navigationPour`, `navTelephonePour`) :

| Classe | Menu | Barre du bas du téléphone |
|---|---|---|
| aucune | toutes les rubriques | Accueil, Bibliothèque, Laboratoire, Maths, Python |
| 6e à 3e | sans « Python & SymPy » (programme du lycée) | Accueil, Bibliothèque, Laboratoire, Maths, Mon espace |
| Seconde S à Terminale S2 | toutes les rubriques | Accueil, Bibliothèque, Laboratoire, Maths, Python |

La page `/programming` reste ouverte à tous : elle sort seulement du menu.
