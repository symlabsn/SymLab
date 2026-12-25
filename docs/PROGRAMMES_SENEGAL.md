# Programmes officiels du Sénégal, BFEM et BAC

Ce document rend compte de la recherche sur les programmes que SymLab doit suivre
(décembre 2026). Il sert de référence aux cours, aux exercices et à la préparation
aux examens. Les données sont dans le code :

- `src/modules/academic/niveaux.js` : niveaux, séries couvertes, années scolaires ;
- `src/modules/academic/referentiel/` : les programmes, chapitre par chapitre ;
- `src/modules/assessments/examens.js` : le format du BFEM et du BAC ;
- `src/modules/assessments/banque/` et `epreuves.js` : exercices et sujets blancs (guide : [`EXERCICES.md`](EXERCICES.md)) ;
- `tests/unit/referentiel.test.js` : les vérifications (couverture, horaires, barèmes).

## 1. Périmètre

| Cycle | Classes | Matières |
|---|---|---|
| Moyen (collège) | 6e, 5e, 4e, 3e | Mathématiques et SVT dès la 6e ; sciences physiques (physique-chimie) dès la 4e |
| Secondaire (lycée) | Seconde S ; Première et Terminale **S1 et S2** | Mathématiques, sciences physiques, SVT |

Décisions produit :

- la série L n'est pas couverte ;
- au lycée, seules la seconde S et les séries S1 et S2 sont couvertes ;
- les séries S3, S4 et S5 (techniques et agricoles) et les variantes arabes S1A et S2A
  (« S1-AR » et « S2-AR ») ne sont pas couvertes, même quand elles passent le même
  sujet que S1 ou S2 ;
- le cours « SVT 1ère L » a été retiré du catalogue (il reste dans l'historique git).

`isCovered(niveau, série)` applique cette règle partout. `seriesFromClasse` reconnaît
les saisies courantes (« Tle S2 », « TS2 », « 1S1 », « Seconde S ») et renvoie `null`
pour une série non couverte.

## 2. Sources et niveau de confiance

Chaque programme du référentiel a une source et un niveau de confiance :

- **`officiel`** : recopié d'un document officiel, ou d'un manuel publié « en parfaite
  conformité avec le programme en vigueur » ;
- **`a-verifier`** : structure des cours SymLab existants, à confronter au texte officiel.

| Classes | Matières | Source | Confiance |
|---|---|---|---|
| 6e à 3e | Maths, SVT | [Fascicules ADEM Dakar sur SENPROF](https://senprof.education.sn/ADEM/) (portail du ministère, 2014-2018, version 10.17) | officiel |
| 4e | Sciences physiques | Fascicule ADEM ; horaires de P1, P5 et P7 tirés du programme d'août 2008 | officiel (horaires partiels) |
| 3e | Sciences physiques | [Manuel de physique-chimie 3e de l'IREMPT (UCAD)](https://irempt.ucad.sn/index.php/fr/manuel-de-physique-chimie-3eme), qui reproduit le programme et ses horaires | officiel |
| 2nde S, 1ère S1-S2 | Les trois | Cours SymLab existants | **a-verifier** |
| Tle S1 et S2 | Maths | [Programmes de mathématiques de Terminale (2006)](https://officedubac.sn/wp-content/uploads/2026/01/Programme_Maths-LS.pdf), Office du Bac | officiel |
| Tle S1 et S2 | Sciences physiques | [Programme de Terminales S1 et S2 (août 2008)](https://officedubac.sn/wp-content/uploads/2026/01/Programme_Sciences-Physiques_Tle_LS.pdf), Office du Bac | officiel |
| Tle S1 et S2 | SVT | [Programmes de SVT de Terminale](https://officedubac.sn/wp-content/uploads/2026/01/Programmes_SVT_Tles_LS.pdf), Office du Bac | officiel |

### Sources inaccessibles

Ces sources n'ont pas été contournées :

| Source | Contenu utile | Obstacle |
|---|---|---|
| UNESCO BIE, [tome 1 des programmes de sciences physiques (2008)](https://www.ibe.unesco.org/curricula/senegal/sg_sc_psc_csc_2008_fre.pdf) | Programmes de 2nde et de 1ère (p. 57 à 134 environ) | Protection anti-robot du serveur |
| UNESDOC, archives web de l'UNESCO | Copies des programmes | Protection Cloudflare, limitation de débit |
| svtdakar.e-monsite.com | Programmes de SVT du lycée | Refus 403 |
| APAMS (apams.gouv.sn) | Textes et programmes | Certificat TLS expiré (la vérification TLS n'a pas été désactivée) |
| SENPROF 2 | Ressources par classe | Application JavaScript, sans contenu lisible par un robot |

**Pour faire passer la 2nde et la 1ère de `a-verifier` à `officiel`**, il faut les
textes suivants :

- programmes de mathématiques de 2nde S et de 1ère S1-S2 (2006) ;
- programmes de SVT de 2nde S et de 1ère S1-S2 ;
- tome 1 des programmes de sciences physiques (août 2008), pages de 2nde et de 1ère.

On peut les obtenir auprès de l'IGEF, d'une inspection d'académie, de l'ANEF ou d'un
professeur, ou en téléchargeant à la main le PDF de l'UNESCO. Une fois le texte en
main, on corrige le référentiel et on fait valider le changement par le circuit
éditorial (relecture scientifique).

## 3. Contenu du référentiel

Codes : A (activités numériques), G (géométriques), P (physique), C (chimie),
L (leçon de SVT), M (chapitre de maths du lycée). Une référence stable a la forme
`programme:code`, par exemple `pc-3e:P6` (Résistance électrique).

| Programme | Chapitres | Horaires connus | Source |
|---|---|---|---|
| maths-6e, -5e, -4e, -3e | 19, 15, 14, 13 | non | ADEM (6e : chapitre « Angles » ajouté le 9 décembre 2026) |
| svt-6e, -5e, -4e, -3e | 12, 12, 13, 15 | non | ADEM |
| pc-4e | 8 P + 4 C | P1, P5 et P7 seulement | ADEM, programme 2008 |
| pc-3e | 7 P + 4 C | 24 h de physique + 18 h de chimie | IREMPT |
| maths-2nde-s, pc-2nde-s, svt-2nde-s | 11 ; 15 P + 10 C ; 10 | SVT : 58 h | fascicules reçus le 25 décembre 2026, synthèse du programme de SVT de 2015 (à vérifier) |
| maths-1ere-s, pc-1ere-s, svt-1ere-s | 14 ; 11 P + 10 C ; 28 (S1 : 12) | SVT S2 : 71 h | fascicules reçus le 25 décembre 2026, synthèse du programme de SVT de 2015 ; les 28 titres de SVT sont un découpage de SymLab (à vérifier) |
| maths-tle-s1 | 11 (nombres complexes, systèmes, arithmétique, suites, fonctions, intégrales, équations différentielles, géométrie plane, géométrie dans l'espace, courbes paramétrées, probabilités) | 9 h par semaine | Office du Bac |
| maths-tle-s2 | 7 (fonctions, suites, intégrales, équations différentielles, statistiques, probabilités, nombres complexes) | 5 h par semaine | Office du Bac |
| pc-tle-s (S1 et S2) | 15 P + 9 C | 90 h + 53 h, 7 h par semaine | Office du Bac |
| svt-tle-s1 | 19 leçons, 9 thèmes | 64 h | Office du Bac |
| svt-tle-s2 | 30 leçons, 13 thèmes | 122 h | Office du Bac |

Remarques :

- le texte officiel de SVT S1 annonce 74 h et 23 h pour sa troisième partie, mais ses
  leçons totalisent 64 h (13 h pour cette partie). L'écart est noté dans le référentiel ;
- le programme de mathématiques de Terminale S1 vaut aussi pour S3, et celui de S2
  pour S4. SymLab ne couvre que S1 et S2.

## 4. Les examens

### BFEM (fin de 3e)

Textes : décret n° 2018-1102 du 11 juin 2018 et arrêté n° 018359 du 5 mai 2021, qui
fixe le « format rénové » appliqué depuis la session 2021. L'examen est organisé par la
DEXCO avec les inspections d'académie
([synthèse SenCampus](https://www.sencampus.com/dossiers/le-bfem-et-apres/le-bfem-comment-ca-marche)).

- Coefficients des épreuves scientifiques (option Français) : mathématiques 3,
  SVT 2, sciences physiques 2.
- Admission au premier groupe à 10/20, ou à 9,5/20 par délibération spéciale fondée
  sur le livret scolaire. Le second groupe est ouvert à partir de 8/20.
- Le second groupe compte trois épreuves écrites : texte suivi de questions,
  mathématiques, et une épreuve au choix selon la section.
- En 2026, 57 237 des 160 180 admis l'ont été au second groupe, soit un sur trois.
  Les mathématiques y sont obligatoires : c'est une cible prioritaire de la préparation.
- Épreuve de mathématiques en 2 h. Le nombre d'exercices varie selon les sessions,
  par exemple 4 exercices de 5 points en 2018 ([annales IREMPT](https://irempt.ucad.sn/fr/bfem-1er-et-2-ieme-groupe-maths)).

### BAC S1 et S2 (session 2026, premier groupe)

Sujets publiés par l'[Office du Bac](https://officedubac.sn/), qui publie aussi les
corrigés officiels de nombreuses épreuves.

| Série | Épreuve | Coefficient | Durée | Structure (points) |
|---|---|---|---|---|
| S1 | Mathématiques | 8 | 4 h | 2 exercices (5 + 5) et un problème (10) |
| S1 | Sciences physiques | 8 | 4 h | 5 exercices : acides α-aminés (3), dosage (3), oscillations mécaniques (4,75), circuit R, L, C (4,75), niveaux d'énergie (4,5) |
| S1 | SVT | 2 | 2 h | Connaissances (4), méthodes (14), communication (2) |
| S2 | Mathématiques | 5 | 4 h | 2 exercices (6 + 4) et un problème (10) |
| S2 | Sciences physiques | 6 | 4 h | 5 exercices de 4 points (chimie organique, dosage de l'aspirine, gravitation, circuit R, L, C, niveaux d'énergie et interférences) |
| S2 | SVT | 6 | 4 h | Connaissances (5), méthodes (13), communication (2) |

Chaque exercice est relié aux chapitres qu'il évalue (par exemple `pc-tle-s:P11`).
On peut ainsi mesurer ce que les sujets réels demandent, et orienter les révisions.

## 5. Réformes en cours : versionner le référentiel

- **Refondation curriculaire.** La presse rapporte des travaux à finaliser au plus tard
  le 30 janvier 2027, avec plus de place pour les sciences, les mathématiques et le
  numérique ([Teranga Times](https://www.terangatimesn.com/Refondation-curriculaire-reforme-du-Bac-et-politique-linguistique-le-Senegal-accelere-la-transformation-de-son-systeme_a8970.html)).
  Un programme d'amélioration des apprentissages en mathématiques au moyen général
  (PAME-MG) est aussi annoncé. Aucun nouveau programme n'était publié à la date de ce
  document, et les calendriers ont déjà glissé.
- **Réforme du BAC.** Une commission technique propose de passer de 18 séries à
  4 parcours ([Le Soleil via AllAfrica, 6 février 2026](https://fr.allafrica.com/stories/202602060374.html)).
  Le parcours « Sciences, numérique et innovation » regrouperait S1, S2, S1A, S2A et F6.

Conséquence : chaque programme du référentiel a une source datée. Un nouveau programme
s'ajoutera à côté de l'ancien, sans l'écraser, et passera par le circuit éditorial
(versions, relecture, dépublication). Les élèves d'une même année scolaire gardent un
programme stable.

## 6. Écarts entre les cours SymLab et les programmes

| Cours | Constat | Action |
|---|---|---|
| Collège (maths, PC, SVT) | Structure alignée sur les fascicules ADEM | Rattacher chaque chapitre à sa référence |
| Physique Tle S | Chapitres P1 à P15 conformes | Rattacher |
| Chimie Tle S | C1 à C9 présents ; C9 (acides α-aminés) placé après la chimie organique | Choix pédagogique, à garder |
| Mathématiques Tle S | Un seul cours pour S1 et S2 ; il manque pour S1 l'arithmétique, les systèmes linéaires, la géométrie plane et dans l'espace, et les courbes paramétrées | Créer deux parcours S1 et S2 |
| SVT Tle S | 45 chapitres mêlant S1, S2 et méthodologie, avec des doublons ; il manque pour S2 les méthodes contraceptives (L26) et les biotechnologies (L30) | Reconstruire deux parcours S1 (19 leçons) et S2 (30 leçons) |
| 2nde et 1ère | Pas de texte officiel pour comparer | Voir la section 2 |
| Liens PDF du catalogue (`/courses/*.pdf`) | Les fichiers n'existent pas dans `public/`. Ces liens ne s'affichent que pour un cours sans contenu interactif, ce qui n'arrive pas aujourd'hui | Les remplacer par les liens SENPROF (fascicules ADEM) ou les retirer |

## 7. Droits d'auteur

- **Fascicules ADEM** : licence **à vérifier**. La recherche de décembre 2026 avait noté
  une licence CC BY 4.0 sur SENPROF, mais les PDF v10.17 fournis le 9 décembre 2026 ne
  portent aucune licence (« Fascicule GRATUIT offert par le projet ADEM Dakar, financé
  par l'AFD », « INTERDIT A LA VENTE ») et le portail n'a pas pu être relu. En attendant :
  SymLab ne recopie ni n'adapte leurs textes, exercices ou figures ; il s'en sert comme
  référence du programme et écrit des contenus originaux (voir
  `docs/curriculum/source-register.md`).
- **Sujets et corrigés de l'Office du Bac, manuel IREMPT, programmes officiels** :
  citation courte et lien uniquement. SymLab ne recopie pas les sujets.
- **Exercices SymLab** : écrits par SymLab au format du BFEM ou du BAC, rattachés aux
  programmes, avec une solution vérifiée. Ils passent par le circuit éditorial avant
  publication.
