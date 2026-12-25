# Registre des sources

Ce registre liste les documents qui servent de référence aux programmes et aux contenus
de SymLab. Pour chaque source : titre, éditeur, adresse ou emplacement, date et version,
classes et matières, date de consultation, conditions de réutilisation et état de
validation. Il complète `src/modules/academic/referentiel/sources.js` (les sources citées
par le référentiel) et la section 7 de `docs/PROGRAMMES_SENEGAL.md` (droits d'auteur).

Règles appliquées à toutes les sources :

- SymLab n'invente aucun programme : la liste des chapitres vient d'une source de ce
  registre, avec son niveau de confiance (`officiel` ou `a-verifier`) ;
- SymLab ne recopie ni n'adapte les textes, exercices ou figures d'une source dont les
  droits ne sont pas établis : il s'en sert comme référence et écrit un contenu original ;
- un contenu rédigé avec l'aide d'une IA reste un brouillon tant qu'un enseignant ne
  l'a pas relu (voir `docs/curriculum/validation-log.md`) ;
- aucune conclusion juridique définitive n'est tirée ici : « à vérifier » veut dire
  qu'il faut une réponse écrite de l'éditeur ou l'avis d'un juriste.

## Documents fournis pour SymLab V2

Fichiers transmis par le porteur du projet le 9 décembre 2026. Ils ne sont pas
versionnés dans le dépôt (droits de diffusion non établis).

| Champ | Fascicule Mathématiques 6e | Fascicule SVT 6e |
|---|---|---|
| Titre | Fascicule Mathématiques – 6ème | Fascicule Sciences de la vie et de la Terre – 6ème |
| Éditeur | Projet ADEM Dakar (Projet d’appui au développement de l’enseignement moyen dans la région de Dakar, 2014-2018), ministère de l’Éducation nationale, financement Agence française de développement | Idem |
| Emplacement | Fichier `Maths6.pdf` fourni le 9 décembre 2026 (76 pages, PDF créé le 30 octobre 2017) ; en ligne sur SENPROF (https://senprof.education.sn/ADEM/) | Fichier `SVT6.pdf` fourni le 9 décembre 2026 (62 pages, PDF créé le 30 octobre 2017) ; idem |
| Version | V10.17 | V10.17 |
| Classe, matière | 6e, mathématiques | 6e, SVT |
| Consultation | 9 décembre 2026 (sommaire et premières pages) | 9 décembre 2026 (sommaire et premières pages) |
| Mentions portées par le document | « Fascicule GRATUIT offert par le projet ADEM Dakar, financé par l’AFD », « INTERDIT A LA VENTE » ; aucune licence | Idem |
| Réutilisation | À vérifier. Usage retenu : référence du programme (titres et ordre des chapitres) ; aucune reprise de texte, d’exercice ou de figure | Idem |
| Validation | Sommaire comparé au référentiel le 9 décembre 2026 : 19 chapitres (A1 à A10, G1 à G9) ; le chapitre « Angles » (G5) manquait et a été ajouté | Sommaire comparé : 12 leçons (L1 à L12), conformes au référentiel |

## Pages en ligne consultées pour la 5e (lot 4)

Aucun fascicule de 5e n'a été fourni. Les versions en ligne du projet ADEM Dakar sur SENPROF
ont servi à vérifier le périmètre des chapitres ; elles sont citées par un lien, sans reprise
de texte, d'exercice ou de figure.

| Document | Adresse | Consultation | Mention affichée | Usage retenu |
|---|---|---|---|---|
| Mathématiques 5e, page d'exercices ADEM | https://senprof.education.sn/ADEM/Math%C3%A9matiques%205e/ | 9 décembre 2026 | Licence CC BY-SA 4.0 affichée, à confirmer | Notions au programme ; lien seulement |
| SVT 5e, fascicule ADEM en ligne | https://senprof.education.sn/ADEM/SVT%205e/activities/SVT_5.xhtml (leçons 1 à 8) et `SVT_5_1.xhtml` (leçons 9 à 12) | 9 décembre 2026 | Licence CC BY 4.0 affichée, à confirmer | Objectifs des 12 leçons ; lien seulement |

## Pages en ligne consultées pour la 4e (lot 5)

Aucun fascicule de 4e n'a été fourni. Même usage que pour la 5e : lien seulement, sans
reprise de texte, d'exercice ou de figure.

| Document | Adresse | Consultation | Mention affichée | Usage retenu |
|---|---|---|---|---|
| Mathématiques 4e, pages d'exercices ADEM (A1 à A6, G1 à G8) | https://senprof.education.sn/ADEM/Math%C3%A9matiques%204e/ | 9 décembre 2026 | Licence CC BY-SA 4.0 affichée, à confirmer | Notions au programme ; lien seulement |

## Sources du référentiel des programmes

Les dates de consultation sont celles de la recherche de décembre 2026 (voir
`docs/PROGRAMMES_SENEGAL.md`). Elles n'ont pas pu être reconsultées depuis
l'environnement de développement, qui n'a pas accès à ces sites.

| Identifiant | Titre et éditeur | Adresse | Date, version | Classes, matières | Réutilisation | Validation |
|---|---|---|---|---|---|---|
| `adem` | Fascicules ADEM Dakar (maths, sciences physiques, SVT), projet ADEM Dakar, publiés sur SENPROF | https://senprof.education.sn/ADEM/ | 2014-2018, V10.17 | 6e à 3e ; maths et SVT, sciences physiques en 4e | À vérifier (voir ci-dessus) ; référence seulement | Confiance `officiel` ; 6e vérifiée sur les PDF fournis |
| `irempt` | Manuel de physique et de chimie, classe de 3e, IREMPT (UCAD) | https://irempt.ucad.sn/index.php/fr/manuel-de-physique-chimie-3eme | non daté | 3e, physique-chimie | Droits réservés : citation courte et lien | Confiance `officiel` (reproduit le programme et ses horaires) |
| `programme-pc-2008` | Programmes de sciences physiques des cycles moyen et secondaire général, tome 1, Commission nationale de sciences physiques | https://www.ibe.unesco.org/curricula/senegal/sg_sc_psc_csc_2008_fre.pdf | août 2008 | 4e à Terminale, sciences physiques | Document officiel : citation et lien | Accès automatisé bloqué ; seuls des extraits cités ont été repris |
| `officedubac-maths` | Programmes de mathématiques, Terminales S1-S3, S2-S4 et L, Office du Baccalauréat | https://officedubac.sn/wp-content/uploads/2026/01/Programme_Maths-LS.pdf | 2006, en ligne en janvier 2026 | Tle S1 et S2, maths | Document officiel : citation et lien | Confiance `officiel` |
| `officedubac-pc` | Programme de sciences physiques, Terminales S1-S2 et L2, Office du Baccalauréat | https://officedubac.sn/wp-content/uploads/2026/01/Programme_Sciences-Physiques_Tle_LS.pdf | août 2008, en ligne en janvier 2026 | Tle S1 et S2, physique-chimie | Document officiel : citation et lien | Confiance `officiel` |
| `officedubac-svt` | Programmes de SVT, Terminales L2, S1 et S2, Office du Baccalauréat | https://officedubac.sn/wp-content/uploads/2026/01/Programmes_SVT_Tles_LS.pdf | en ligne en janvier 2026 | Tle S1 et S2, SVT | Document officiel : citation et lien | Confiance `officiel` |
| `cours-symlab` | Cours SymLab existants (seconde et première), SymLab | dépôt SymLab, `src/app/courses/data/` | 2025-2026 | 2nde S, 1re S1 et S2 | Contenu SymLab | Confiance `a-verifier` : à confronter au texte officiel |

## Sources manquantes

Pour passer la 2nde S et la 1re S1-S2 de `a-verifier` à `officiel`, il faut les
programmes officiels de mathématiques, de sciences physiques et de SVT de ces classes
(section 2 de `docs/PROGRAMMES_SENEGAL.md`). Ils peuvent venir de l'IGEF, d'une
inspection d'académie ou d'un professeur ; chaque document reçu sera ajouté à ce
registre avant toute modification du référentiel.

## Contenus produits par SymLab

| Contenu | Auteur | Date | Droits | État |
|---|---|---|---|---|
| Page V2 « Nombres décimaux arithmétiques » (6e, maths, A1) : cours, exemples, exercices, quiz | SymLab, brouillon rédigé avec l’aide d’une IA | 9 décembre 2026 | Contenu original SymLab | Brouillon interactif, non relu |
| Visualisations « droite graduée » et « tableau de numération » | SymLab | 9 décembre 2026 | Code original SymLab | Testées automatiquement (`tests/unit/maths-nombres.test.js`) ; non relues par un enseignant |
| Pages V2 de 6e (lot 3) : 19 chapitres de mathématiques, 12 leçons de SVT avec fiches ; matériel virtuel (microscope, amidon, germination) | SymLab, brouillons rédigés avec l’aide d’une IA | 9 décembre 2026 | Contenu et code originaux SymLab | Brouillons interactifs, non relus ; modèles testés automatiquement |
| Pages V2 de 5e (lot 4) : 15 chapitres de mathématiques, 12 leçons de SVT avec fiches ; visualisations (diviseurs, fractions, prisme et cylindre) et matériel virtuel (dioxyde de carbone, sol, roches, aliments) | SymLab, brouillons rédigés avec l’aide d’une IA | 9 décembre 2026 | Contenu et code originaux SymLab | Brouillons interactifs, non relus ; modèles testés automatiquement |
| Pages V2 de mathématiques 4e (lot 5) : 14 chapitres ; visualisations (identités remarquables, balance, inéquations, statistique) et 8 scènes de la planche de géométrie | SymLab, brouillons rédigés avec l’aide d’une IA | 9 décembre 2026 | Contenu et code originaux SymLab ; séries statistiques fictives | Brouillons interactifs, non relus ; calculs testés automatiquement |
| Pages de Seconde S (lot 7) : 11 chapitres de mathématiques, 25 de physique-chimie, 10 leçons de SVT, avec figures | SymLab, brouillons rédigés avec l’aide d’une IA | 25 décembre 2026 | Contenu original SymLab | Non relues ; calculs testés automatiquement (`tests/unit/lycee.test.js`) |
| Pages de Première S (lots 8 et 9) : 14 chapitres de mathématiques, 21 de physique-chimie, 28 leçons de SVT, avec figures | SymLab, brouillons rédigés avec l’aide d’une IA | 25 décembre 2026 | Contenu original SymLab | Non relues ; calculs testés automatiquement (`tests/unit/lycee.test.js`) |

## Documents du lycée reçus le 25 décembre 2026 (référence seulement, contenu original SymLab)
- « Réussir au Lycée », mathématiques, Dr Ibrahima Diouf : Seconde S, Première S, Terminale S. Droits réservés.
- Collection SAWD, Wahab Diop, 2010 : physique et chimie de Seconde S, Première S et Terminale S. Droits réservés.
- `Programme_complet_SVT_Senegal_Seconde_Premiere_Terminale_S.docx` : synthèse des programmes de SVT de 2015, sans les contenus détaillés.

## Fascicules reçus le 9 et le 10 décembre 2026 (référence seulement, contenu original SymLab)
- Collège, reçus le 9 décembre : `Maths5.pdf`, `PC4.pdf`, `PC3.pdf` (= `PC3e.pdf`, mêmes octets, 42 pages), `SVT3.pdf` à `SVT6.pdf`.
  Les fichiers `Maths4.pdf` et `Maths3.pdf` envoyés ce jour-là sont des copies de `Maths6.pdf` (même empreinte).
- 10 décembre : vrais fascicules ADEM Maths 4e v10.17 (63 pages) et Maths 3e (66 pages).
  Maths 4e : les 14 chapitres du site (A1 à A6, G1 à G8) suivent les 14 chapitres du fascicule, dans le même ordre.
  Maths 3e : 13 chapitres au sommaire (racine carrée … transformations du plan), à suivre au lot 6.
