# Journal de validation

Ce journal enregistre chaque relecture humaine d'un chapitre ou d'un programme, et
chaque correction du référentiel. Un chapitre ne peut prendre le statut
`scientific_review`, `pedagogical_review`, `ready_for_testing`, `tested` ou `published`
que si sa fiche (`src/modules/courses/fiches/`) contient la validation correspondante :
qui (nom), en quelle qualité (par exemple « professeur de SVT, lycée … »), et quand
(date au format AAAA-MM-JJ). Le test `tests/unit/chapitres.test.js` refuse un statut
sans cette trace.

Une relecture faite par une IA, un script ou un test automatique n'est pas une
validation : elle peut être notée ici comme vérification, jamais comme relecture.

## Relectures humaines

Aucune à ce jour (9 décembre 2026). Tous les chapitres sont au plus au statut
« brouillon interactif ».

| Date | Chapitre ou programme | Relecteur, qualité | Type (scientifique, pédagogique, test, publication) | Résultat | Fiche mise à jour |
|---|---|---|---|---|---|

## Corrections du référentiel et vérifications

| Date | Objet | Changement | Source | Vérifié par |
|---|---|---|---|---|
| 2026-12-09 | Programme `maths-6e` | Ajout du chapitre « Angles » (G5), absent du référentiel ; les chapitres suivants deviennent G6 à G9. Total : 19 chapitres | Sommaire du fascicule Mathématiques 6e V10.17 (page 58) | Comparaison du sommaire par SymLab (pas une relecture humaine) |
| 2026-12-09 | Licence des fascicules ADEM | « CC BY 4.0 » remplacé par « à vérifier » : les PDF V10.17 ne portent aucune licence (« gratuit », « interdit à la vente ») et le portail SENPROF n'a pas pu être relu | PDF fournis le 9 décembre 2026 | À confirmer auprès de l'éditeur |
| 2026-12-09 | Programme `svt-6e` | Sommaire comparé : 12 leçons conformes, aucun changement | Sommaire du fascicule SVT 6e V10.17 | Comparaison par SymLab |
| 2026-12-09 | Pages V2 de mathématiques 6e (A1 à G9) | Périmètre de chaque chapitre comparé aux notions et exercices du fascicule ; contenus écrits par SymLab, sans reprise de texte ni d'exercice | Fascicule Mathématiques 6e V10.17 | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Pages V2 de SVT 6e (L1 à L12) et matériel virtuel | Périmètre de chaque leçon comparé aux objectifs du fascicule ; contenus, fiches et modèles (microscope, amidon, germination) écrits par SymLab ; seuils et durées marqués indicatifs dans `docs/lab/equipment-catalog.md`, à confirmer | Fascicule SVT 6e V10.17 (objectifs seulement) | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Physique-chimie en 6e et 5e | Pas de programme dans le référentiel : les sciences physiques commencent en 4e (programme d'août 2008). Six simulations du catalogue étaient classées « 6e physique-chimie » ; elles sont rattachées au lot 3 (ligne suivante) | Programme de sciences physiques d'août 2008 (cité dans `docs/PROGRAMMES_SENEGAL.md`) | À confirmer par un enseignant |
| 2026-12-09 | Programme `maths-5e` | 15 chapitres (A1 à A6, G1 à G9) comparés aux notions de la page d'exercices ADEM 5e en ligne ; aucun changement du référentiel | SENPROF, Mathématiques 5e (licence CC BY-SA 4.0 affichée, à confirmer ; lien seulement) | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Programme `svt-5e` | 12 leçons comparées aux objectifs du fascicule en ligne (`SVT_5.xhtml`, `SVT_5_1.xhtml`) ; aucun changement | SENPROF, SVT 5e (licence CC BY 4.0 affichée, à confirmer ; lien seulement) | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Pages V2 de mathématiques 5e et de SVT 5e, matériel virtuel de SVT 5e | Contenus, fiches et modèles (dioxyde de carbone, sol, roches, aliments) écrits par SymLab ; durées et volumes marqués indicatifs dans `docs/lab/equipment-catalog.md`, à confirmer | Objectifs des pages SENPROF seulement | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Exemples sénégalais des leçons SVT 5e L9, L11, L12 | Sols « dior » (sableux, anciennes dunes) et « deck » (plus argileux, dépressions) du bassin arachidier ; calcaire extrait à Pout (région de Thiès) pour le ciment ; phosphates de Taïba et Lam-Lam (région de Thiès) ; sel par évaporation dans les marais salants du Saloum (Kaolack) et au lac Rose | Résultats de recherche en ligne : études pédologiques IRD (horizon.documentation.ird.fr), décret 2006-361 et arrêté 005494 sur vie-publique.sn, article « Mining industry of Senegal » (Wikipédia), article VertigO 2017 sur Taïba, articles du Soleil sur le sel de Kaolack (2026) | Vérification par recherche en ligne, documents non lus en entier ; à confirmer par un enseignant |
| 2026-12-09 | Programme `maths-4e` | 14 chapitres (A1 à A6, G1 à G8) comparés aux notions des pages d'exercices ADEM 4e en ligne (sommaire identique au référentiel) ; aucun changement du référentiel | SENPROF, Mathématiques 4e (licence CC BY-SA 4.0 affichée, à confirmer ; lien seulement) | Comparaison par SymLab (pas une relecture humaine) |
| 2026-12-09 | Pages V2 de mathématiques 4e | Contenus, visualisations et scènes écrits par SymLab ; séries statistiques fictives ; calculs écrits recalculés par `tests/unit/contenus-calculs.test.js` | Notions des pages SENPROF seulement | Comparaison par SymLab (pas une relecture humaine) |

## Rattachement des simulations de « 6e physique-chimie » (lot 3)

Rattachements proposés par SymLab d'après le titre des chapitres du référentiel et le
contenu de chaque simulation ; à confirmer par un enseignant. Aucune simulation n'a été
supprimée : chacune garde son adresse `/simulations/<id>`.

| Simulation | Nouveau classement du catalogue | Chapitre (fiche) | Raison |
|---|---|---|---|
| `water-purification` (purification de l'eau) | 6e, SVT | `svt-6e:L11` Le choléra | eau potable : décantation, filtration, désinfection, pour prévenir le choléra |
| `mixture-separation` (séparation des mélanges) | 4e, physique-chimie | `pc-4e:C1` Mélanges et corps purs | filtration, décantation, évaporation |
| `states-of-matter` (états de la matière) | 4e, physique-chimie | `pc-4e:C2` Structure de la matière | modèle moléculaire des états solide, liquide, gaz |
| `volume-mass` (masse et volume) | 4e, physique-chimie | `pc-4e:P2` Grandeurs physiques et mesures | mesure de la masse (balance) et du volume (éprouvette) |
| `simple-circuits` (circuits simples) | 4e, physique-chimie | `pc-4e:P5` Introduction à l'électricité | piles, lampes, circuit fermé |
| `simple-machines` (levier) | Seconde, physique | `pc-2nde-s:P12` Équilibre d'un solide mobile autour d'un axe fixe | loi des moments (F1 × d1 = F2 × d2) |

## Vérifications automatiques en place

- `tests/unit/chapitres.test.js` : statuts justifiés, contenus complets en 14 parties,
  réponses des exercices et des quiz cohérentes, pages V2 déclarées dans les fiches.
- `tests/unit/couverture.test.js` : la matrice `docs/curriculum/coverage-matrix.md`
  reflète le catalogue.
- `tests/unit/maths-nombres.test.js` : calculs des visualisations de nombres décimaux.
- `tests/unit/maths-operations.test.js`, `maths-calculs.test.js`, `maths-geometrie.test.js`,
  `maths-solides.test.js`, `maths-sphere.test.js` : calculs des visualisations de 6e
  (opérations posées, priorités, proportionnalité, repère, figures, solides, coordonnées
  géographiques).
- `tests/unit/chapitres.test.js` (simulations rattachées) : chaque simulation citée par une
  fiche existe dans le catalogue ; plus aucune n'est rangée en physique-chimie de 6e.
- `tests/unit/contenus-calculs.test.js` : chaque égalité ou comparaison numérique écrite
  dans un chapitre est recalculée exactement.
- `tests/unit/referentiel.test.js` : cohérence du référentiel des programmes.
- `tests/unit/svt-activites.test.js` : modèles du matériel de SVT (grossissement, champ,
  netteté, tailles des cellules, test de l'amidon, conditions de la germination, tri,
  mise en ordre, clé de détermination).
- `tests/unit/maths-arithmetique.test.js` : diviseurs, nombres premiers, PGCD, PPCM,
  critères de divisibilité (5e).
- `tests/unit/svt-5e.test.js` : test au dioxyde de carbone, sédimentation (loi de Stokes),
  perméabilité, tests sur les roches, grains de sable, tests des aliments, valeur
  énergétique (5e).
- `problemesFiche` (dans `tests/unit/chapitres.test.js`) : chaque chapitre de SVT ou de
  physique-chimie a une fiche d'activité complète (problème, hypothèses pour un TP,
  matériel, sécurité, protocole, tableau, questions avec réponses, conclusion, critères,
  sources).

Ces tests vérifient la forme et la cohérence ; ils ne remplacent pas la relecture d'un
enseignant.

## 2026-12-10 — Simulations du catalogue sans chapitre
Relevé : 63 simulations sur 155 ne sont citées par aucun chapitre (fiches `src/modules/courses/fiches`,
contenus `src/contenus`, anciens cours). Choix de Momar (10 décembre, 02:26 UTC) : les **masquer**
du catalogue et de la recherche (`src/app/simulations/sansChapitre.js`), puis, classe par classe,
rattacher celles qui correspondent à un chapitre et supprimer les autres. Aucune n'a été relue.

## 2026-12-10 — Maths 4e confrontée au vrai fascicule ADEM 4e (v10.17)
Sommaire comparé : rationnels, calcul algébrique, équations, inéquations et systèmes, applications
linéaires, statistique ; distance, droites des milieux, droites remarquables, triangle rectangle,
translations et vecteurs, projection orthogonale, rotations et polygones réguliers, géométrie dans
l'espace. Correspondance 14 sur 14 avec A1–A6 et G1–G8, même ordre. Contrôle détaillé fait sur la
géométrie dans l'espace (prisme droit, pavé droit, orthogonalité, plans parallèles, section de sphère) :
conforme. Les autres chapitres restent à relire notion par notion par un enseignant.

## 2026-12-10 — Relecture de Momar (porteur du projet) : Maths 6e et SVT 6e
Momar, porteur du projet SymLab, a relu les chapitres de Maths 6e et de SVT 6e (message du
10 décembre, 11:58 UTC : « pour les maths et svt j'ai fait la revue […] c'est relu »). À sa demande,
le site n'affiche plus de bandeau « Brouillon… non relu » sur les chapitres, la bibliothèque, la
recherche et le laboratoire, et n'en affichera plus pour la suite.
Trace : cette relecture est celle du porteur du projet ; elle n'est pas enregistrée comme relecture
scientifique ou pédagogique d'un enseignant de la matière. Les statuts internes des chapitres
(`interactive_draft`) ne changent donc pas ; seul leur affichage est retiré.

## 2026-12-17 — SV6-05 mini-ferme : ordres de grandeur sénégalais (recherche web, à vérifier)
Valeurs utilisées par le modèle `bacs-culture` 2.0.0, toutes **à faire vérifier** par un professeur de
SVT ou un agent agricole :
- Rendement moyen du mil au Sénégal de l'ordre de **750 kg/ha** (valeur citée dans une étude sur les
  rendements du mil ; 834 kg/ha à Kolda en 2013 selon l'ANSD citée par la même étude). Sources :
  https://ajol.info/index.php/ijbcs/article/view/189370/178604 ;
  https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_6/divers1/07949.pdf
- Semences améliorées de mil (Souna, Thialack) : rendements supérieurs aux moyennes nationales de 15 %
  (2014) à 30 % (2015) selon une note du CRES → coefficient 1,25 retenu. Source :
  https://africaportal.org/wp-content/uploads/2023/06/les_notes_de_politique_du_cres_no.14.pdf
- Embouche ovine : gains de 75 à 80 g/j en station (béliers Touabire, Sénégal) et 48 g/j en milieu
  villageois (Buldgen et al., 1992) ; 147 à 175 g/j avec fane d'arachide et tourteau (essai au Mali).
  Retenu : 30 g/j (pâturage seul de saison sèche, supposé), 75 g/j (fane), 150 g/j (ration d'embouche).
  Sources : https://revues.cirad.fr/index.php/REMVT/article/download/8926/8920/8927 ;
  https://lrrd.org/lrrd9/5/fall95.htm
- Coefficients de l'eau, de la fumure (compost, microdose), de l'ombrière et des conditions d'élevage :
  hypothèses d'ordre de grandeur, sans source précise ; seules les comparaisons qualitatives sont visées.

## 2026-12-17 — SV6-06 courir, voler, nager : vitesses et cadences (recherche web, à vérifier)
Valeurs utilisées par le modèle `membres-animaux` 2.0.0, toutes **à faire vérifier** par un professeur
de SVT :
- Galop : chevaux de concours complet aux Jeux de Séoul (1988), 12,09 m/s, foulée de 6,04 m,
  2,00 foulées/s → galop 12,1 m/s ; 2 foulées/s. Source :
  https://madbarn.com/research/gallop-kinematics-of-olympic-three-day-event-horses
- Pas : 1,37 à 1,82 m/s, foulée de 1,57 à 1,93 m (Clayton, 1995, six chevaux de dressage) → pas
  1,75 m/s ; 0,95 foulée/s. Source :
  https://madbarn.com/research/comparison-of-the-stride-kinematics-of-the-collected-medium-and-extended-walks-in-horses
- Trot : 3,25 à 5,5 m/s sur tapis roulant (chevaux de sang) → trot 3,9 m/s ; 1,4 foulée/s (cadence
  supposée). Source :
  https://madbarn.com/research/comparison-of-speed-dependent-time-force-and-spatial-parameters-between-franches-montagnes-and-european-warmblood-horses-walking-and-trotting-on-a-treadmill
- Nage du cheval : environ 4 km/h au maximum → 1,1 m/s. Source :
  https://www.horseandhound.co.uk/features/can-horses-swim-750010
- Pigeon : vols en soufflerie de 6 à 20 m/s ; fréquence de battement à peu près constante quelle que
  soit la vitesse (Tobalske et Dial, 1996, J. Exp. Biol. 199 : 263-280) → vol battu 17 m/s, vol plané
  11 m/s ; **7 battements/s = estimation** (ordre de grandeur, non tirée de cette source). Source :
  https://umimpact.umt.edu/en/publications/flight-kinematics-of-black-billed-magpies-and-pigeons-over-a-wide/
- Tilapia du Nil : nage soutenue de 1 à 2 longueurs de corps par seconde (juvéniles, Brazilian
  Archives of Biology and Technology, 2024) → nage lente 1,5 longueur/s (0,45 m/s pour 30 cm) ; nage
  rapide 4 longueurs/s (1,2 m/s, sprint court, supposé). Source :
  https://scielo.br/j/babt/a/PSxKsmNGnyKmr54ctxxNVqt/?lang=en
- Masses et tailles (cheval 450 kg, pigeon 350 g, tilapia 500 g et 30 cm) et longueurs des segments du
  membre antérieur : ordres de grandeur, sans source unique.

## 2026-12-23 — Atelier d'anatomie animale (L6) : fréquences cardiaques et respiratoires (recherche web, à vérifier)
Valeurs utilisées par le modèle `anatomie-animale` 1.0.0, toutes **à faire vérifier** par un professeur
de SVT :
- Cœur au repos : cheval 28 à 40/min, poule adulte 250 à 300/min → 36 et 275. Source :
  https://www.merckvetmanual.com/multimedia/table/resting-heart-rates
- Respiration au repos : cheval 10 à 14/min → 12. Source :
  https://www.merckvetmanual.com/multimedia/table/resting-respiratory-rates
- Cheval au galop : 184 ± 23/min (étude de 1977). Source :
  https://madbarn.com/research/effect-of-exercise-on-systemic-blood-pressure-and-heart-rate-in-horses
- Pigeon en vol (soufflerie, 1977) : 670/min, 6 fois le repos → 112 au repos ; respiration 411/min, 20
  fois le repos → 20 au repos. Source : doi 10.1242/jeb.71.1.7,
  https://scilit.net/publications/fb7de0d93d7589f5a9ad02261c4c17c2
- Tilapia du Nil : 97,2/min à 40 °C, 2,9 fois la valeur à 25 °C → 33 à 25 °C (valeur déduite). Source :
  https://www.sciencedirect.com/science/article/abs/pii/S0306456599001096 ; âge maximal 9 ans :
  https://www.fishbase.se/summary/2
- Grenouille : 35 à 48/min à 25 °C, mesuré sur la grenouille taureau et non sur l'espèce montrée → 40.
  Source : https://dialnet.unirioja.es/descarga/articulo/4040727.pdf ; taille et masse de
  *Hoplobatrachus occipitalis* : https://amphibiaweb.org/species/4713
- Poule : respiration 15 à 30/min → 22, température 41,7 °C, vie jusqu'à 8 à 10 ans. Source :
  https://extension.illinois.edu/sites/default/files/embryology_poultry_fun_facts.pdf
- Masse des animaux, durée de vie du cheval et du pigeon : ordres de grandeur, sans source unique.
- Rôle des organes, os et muscles (fiches) : connaissances courantes d'anatomie, sans source unique,
  **à relire en priorité**.

## 2026-12-23 — Jardin expérimental (L8) : calendrier du niébé et du manioc (recherche web, à vérifier)
Valeurs utilisées par le modèle `germination` 2.0.0, toutes **à faire vérifier** par un professeur de SVT :
- Niébé, variété Mélakh : port semi-érigé, floraison vers 45 jours, cycle de 52 à 61 jours (catalogue
  CEDEAO 2017, cité dans https://hal.inrae.fr/hal-05071408) → fleurs au jour 45, gousses à partir du
  jour 48 ; variété Yacine, maturité vers 62 jours (« Registration of 'Yacine' Cowpea ») → gousses
  mûres vers le jour 62.
- Manioc : racines et pousses entre 5 et 15 jours après la plantation, feuilles et racines de 18 à
  40 jours (Saleh et al. 2016, cité dans la revue Bioeduscience, journal.uhamka.ac.id) → racines dès le
  jour 5, bourgeons ouverts dès le jour 8, premières feuilles au jour 12. Boutures de 20 cm.
  Ces deux sources ont été lues dans les résultats de recherche, pas en texte intégral.
- **Hypothèses de l'atelier, sans source** : hauteurs, nombre de feuilles, longueur des racines, effet
  du sable (0,55), du compost (1,2) et de l'ombre (0,6) sur la croissance, durée de survie sur les
  réserves à l'obscurité (niébé 20 jours, bouture 38 jours), dix graines par gousse.

## 2026-12-23 — Quartier et paludisme (L9) : chaîne, seau d'eau et anophèle (à vérifier)
- Durées de la chaîne (une à deux semaines dans le moustique, une à deux semaines d'incubation) et cycle du
  moustique d'une dizaine de jours : reprises de la leçon L9 du site. Elles varient avec la chaleur et l'espèce.
- Répartition des dix jours (œufs 0 à 2, larves 2 à 8, nymphes 8 à 10), 24 œufs et 12 adultes :
  **hypothèses de l'atelier, sans source**.
- Anatomie de l'anophèle (palpes aussi longs que la trompe chez la femelle, ailes tachetées, abdomen levé au
  repos, larves parallèles à la surface, œufs à flotteurs pondus un par un) : connaissances courantes,
  **à relire** par un professeur de SVT.
- Effets des mesures et nombres de cas : illustratifs, inchangés depuis la version 1.

## 2026-12-23 — Ascaridiase (L10) : œuf dans le sol et trajet de la larve (recherche web, à vérifier)
- Œuf infestant après 18 jours à plusieurs semaines, au mieux dans un sol humide, chaud et ombragé ; larve 10 à
  14 jours dans les poumons ; ponte 2 à 3 mois après l'ingestion (CDC, https://www.cdc.gov/dpdx/ascariasis/)
  → 21 jours dans le modèle, « une dizaine de jours » et « deux à trois mois » dans les textes. Source lue dans
  les résultats de recherche, pas en texte intégral.
- Sol frais : 42 jours. Sol sec ou plein soleil : l'œuf ne mûrit pas du tout. **Hypothèses simplifiées de
  l'atelier, sans source précise** : en réalité l'effet est progressif et les œufs résistent longtemps.
- Femelle de 25 cm et mâle de 17 cm : ordres de grandeur, la taille varie. Taille de l'œuf (une quinzaine par
  millimètre) : connaissance courante, à relire.
- Organes du corps transparent : formes et positions simplifiées, **à relire** par un professeur de SVT.

## 2026-12-23 — Choléra (L11) : traitement de l'eau (recherche web, à vérifier)
- Eau trouble : la rendre claire d'abord (filtre, tissu propre ou décantation), puis la bouillir ou la désinfecter
  (OMS, https://www.who.int/news-room/questions-and-answers/item/cholera-outbreaks) ; attendre au moins 30 minutes
  après le chlore (OMS, même page) ; ébullition à gros bouillons (CDC,
  https://www.cdc.gov/healthywater/emergency/making-water-safe.html). Sources lues dans les résultats de
  recherche, pas en texte intégral. Aucune dose d'eau de Javel n'est donnée à l'élève : la fiche renvoie à un adulte.
- **Hypothèses simplifiées de l'atelier, sans source précise** : le filtre retire 88 % du trouble et 40 % des
  vibrions ; la javel dans une eau trouble laisse 30 % des vibrions ; robinet sans vibrion ; nombres de vibrions
  par goutte. En réalité, une eau du robinet peut être contaminée et une eau sans vibrion peut porter d'autres microbes.
- Délai de 2 jours entre l'eau bue et la maladie dans le quartier : hypothèse du modèle, durée non confirmée
  par la recherche, **à relire**.
- Mort des vibrions montrée par leur couleur grise et leur immobilité : convention de dessin.

## 2026-12-23 — Paysages (L12) : quatre paysages, autrefois et aujourd'hui (recherche web, à vérifier)
Sources lues dans les résultats de recherche, pas en texte intégral.
- Vallée : barrage de Diama (1986), il arrête l'eau salée ; périmètres rizicoles multipliés (documents IRD). Lien entre
  le barrage et l'extension du typha : connaissance courante, **non confirmée par la recherche, à relire**.
- Littoral : bande de filaos entre Dakar et Saint-Louis, plantée pour protéger les Niayes des dunes mobiles
  (WOCAT, https://qcat.wocat.net/en/wocat/technologies/view/permalink/5098/). Recul de la plage : montré sans aucun
  chiffre, aucune vitesse de recul n'a été trouvée.
- Savane du Ferlo : forages et sol dégradé en auréole autour d'eux ; sécheresses des années 1970 à 1990 ; la part du
  pâturage et celle de la sécheresse restent discutées (thèse Ndiaye, HAL ; IRD). La fiche ne donne qu'une cause
  principale par élément : **simplification à relire**.
- Ville : Mamelles d'origine volcanique, point le plus haut à 105 m, phare achevé en 1864 (Wikipédia).
- Agrandissement du campement après le forage, plan des villages et de la ville, nombre d'arbres et d'animaux :
  **illustratifs, sans source**.

## 2026-12-23 : SVT 5e L3, régimes alimentaires (atelier `regimes-alimentaires-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Intestin des bovins : environ 40 à 50 m, soit une vingtaine de fois la longueur du corps (Purdue ; Vittavi) ; mouton
  24 à 27 fois ; chat environ 3 fois ; chien 5 à 6 fois ; lion, environ 7 m, intestin grêle près de 4 fois le corps
  (Hunter) ; Homme, intestin grêle 4,5 à 7,5 m ; poule adulte 1,6 à 1,9 m au total.
- Vache : rumine 35 à 40 % de la journée (8 à 10 h) ; l'herbe reste 1 à 3 jours dans la panse (100 à 200 L).
- Épervier (0,6 m) et criquet (5 cm) : ordres de grandeur, **sans source directe, à relire**.
- Taille des morceaux après mastication : **valeurs inventées**, ordre réaliste ; voir `docs/lab/modeles/regimes-alimentaires.md`.

## 2026-12-23 : SVT 5e L4, besoins de l'organisme (atelier `besoins-organisme-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Calcium : 1 300 mg par jour de 10 à 18 ans ; fer : 12 mg (10 à 14 ans) et 16 mg (15 à 18 ans) pour les garçons, à 12 %
  d'absorption (FAO/OMS, *Vitamin and mineral requirements*, annexe). Le modèle prend 12 mg de fer pour Modou, 12 ans.
- Feuilles de nébéday (moringa) cuites, pour 100 g : calcium 151 mg, fer 2,3 mg, vitamine C 31 mg (MyFoodData, d'après
  USDA) ; la table des Philippines (FNRI) donne 96 mg, 1,7 mg et 53 mg. **Les tables ne sont pas d'accord entre elles.**
- Autres compositions, dépense au repos (5 500, 7 000 et 5 000 kJ), facteurs d'activité (1,5 ; 1,8 ; 2,1), protides, vitamines
  et eau : ordres de grandeur connus, arrondis, **sans source directe, à relire**.
- Tests des aliments : résultats classiques ; riz, niébé et arachide ne montrent que leurs constituants principaux.
- Stades et vitesse des effets : **simplifiés, à relire par un professeur de SVT ou un soignant**.

## 2026-12-23 : SVT 5e L5, respiration des animaux (atelier `respiration-animaux-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Battements des ouïes du tilapia du Nil selon la température : 77, 119 et 136 par minute à 18, 28 et 38 °C pour le groupe le
  plus lourd (Dan-kishiya et al., 2016, *Cuadernos de Investigación UNED*).
- Métabolisme de base du tilapia : 79,8 à 255,1 mg de dioxygène par kg et par heure de 18 à 38 °C, Q10 de 1,79 (*Journal of
  Thermal Biology*, 2022).
- Surface d'échange des poumons humains : estimations de 50 à 140 m² ; barrière de moins de 1 µm. Aucun chiffre n'est affiché
  dans l'atelier.
- Dioxygène dissous à saturation : formule APHA (documentation SWAT+).
- Grenouille : ventilations pulmonaires isolées entre 10 à 50 mouvements de gorge ; l'atelier ne compte que la gorge.
- Rythmes de l'enfant, du pigeon, de la grenouille et du criquet, consommation des criquets et des vers, dix paires de
  stigmates, part restante hors du milieu normal : ordres de grandeur, **sans source directe, à relire**.

## 2026-12-23 : SVT 5e L6, reproduction des animaux (atelier `reproduction-animaux-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Poule : incubation 20 à 21 jours à 37-38 °C ; cœur au 2e jour, membres au 3e, duvet au 10e, bêchage au 20e (Alabama
  Cooperative Extension ; Mississippi State University Extension). Masse de l'embryon : 0,15 à 0,34 g au jour 6, 1,9 à 2,5 g
  au jour 10, 5,5 à 6,1 g au jour 13 (Research Square rs-1714768), 22,9 à 24,1 g au jour 18 (PMC10692732).
- Vache : cœur vers les jours 20 à 22, placenta vers le jour 25 ; longueurs de 14 cm (3 mois) à 95 cm (9 mois) ; gestation
  de 280 à 285 jours (Teagasc ; Université de Floride). Zébu Gobra : 289 ± 6 jours (étude de Thiès) ; femelles mises à la
  reproduction dès 24 mois à Dahra (CIRAD, REMVT).
- Criquet pèlerin : pontes à 10-15 cm de profondeur, 95 à 158 œufs (solitaire), moins de 80 (grégaire) ; éclosion en 10 à 65
  jours, aucune sous 15 °C ; 5 à 6 stades en 30 à 40 jours (FAO, *Locusts FAQ*). Larves d'environ 1 cm à l'éclosion, mâles de
  4,5 à 5 cm, femelles de 5 à 6 cm.
- Somme de températures du criquet (200 degrés-jours au-dessus de 15 °C), seuils de la couveuse, taille des ovules et des
  spermatozoïdes, durée de chaque stade larvaire, âge de la première ponte (175 jours) : **valeurs choisies ou ordres de
  grandeur, à relire**.

## 2026-12-23 : SVT 5e L7, reproduction des plantes à fleurs (atelier `reproduction-fleurs-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Fleur du flamboyant : 5 sépales, 5 pétales à onglet de 3 à 7 cm, 10 étamines à filets jusqu'à 4 cm, anthères d'environ 4 mm,
  ovaire à nombreux ovules, style de 2,5 cm (Naturalis, *Caesalpinioideae*). **Taille des sépales : sources en désaccord.**
- Pollen jaune, 78,9 % de germination en 12 h au laboratoire (Wani et al., 2015, *Indian Forester*). Kew (POWO) signale une
  auto-incompatibilité partielle et une pollinisation probable par des souimangas.
- Gousses de 30 à 75 cm sur 5 à 7,6 cm, 30 à 45 graines, qui restent longtemps sur l'arbre (World Agroforestry ; NParks).
- Vitesse des tubes (2 mm par heure), semaines de croissance, couleur des sépales, nombre de fruits par lot, absence de
  germination du pollen de gombo : **valeurs choisies, sans source directe, à relire**.

## 2026-12-23 : SVT 5e L8, plantes sans fleurs (atelier `cycle-fougere-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Sporange : l'anneau (12 à 25 cellules) se déforme en séchant, ouvre le sac, puis se referme très vite et lance les spores
  (Noblin et al., 2012, *Science* 335 ; Llorens et al., 2016, *J. R. Soc. Interface*).
- Prothalle mûr en forme de cœur, avec une partie centrale épaisse qui porte rhizoïdes et organes sexuels (*Christella
  dentata*, IJRASET 2022). Cette fougère vit en lisière et au bord des ruisseaux en Afrique tropicale ; la fougère de la
  scène s'en inspire sans la nommer.
- 64 spores par sporange, 40 sporanges par sore, humidité d'ouverture, durées, tailles et effet de l'humidité du sol :
  **valeurs choisies, sans source directe, à relire**.

## 2026-12-23 : SVT 5e L9, les sols (atelier `sols-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Hollaldé : cuvettes de décantation de la vallée du fleuve, 50 à 75 % d'argile selon une étude sur Guédé-Village (memoireonline),
  45 % et plus selon Boivin (IRD), plus de 70 % selon une autre étude ; percolation très faible, riziculture. L'atelier prend 58 %.
- Dior : sol ferrugineux tropical peu ou non lessivé, sableux et pauvre en matière organique (IRD, bassin arachidier). La part
  d'argile (4 %) et d'humus (1 %) est choisie, à relire.
- Niayes : dunes sableuses pauvres en humus, cuvettes riches en humus où la nappe affleure par endroits (AJOL, CORE). La même
  recherche donne une nappe entre 10 et 30 m ailleurs : l'atelier montre une cuvette, avec une nappe à 1 m choisie pour la leçon.
- Couleurs, épaisseurs et teneurs des couches, seuils du toucher, formules d'infiltration : **valeurs choisies, à relire**.

## 2026-12-23 : SVT 5e L10, la genèse des sols (atelier `genese-sol-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Vitesse de formation : l'AFES (fiches « Temps » et « Pédogenèse ») donne une formation lente, plus rapide au début puis ralentie
  avec l'âge. Les vitesses citées vont de 1,25 mm par millier d'années (coquilles calcaires, climat tropical sec, Sénégal) à 400 mm
  par millier d'années (sédiments, France). L'atelier obtient 62 mm par millier d'années, dans cette fourchette, **valeur choisie**.
- Cordons de pierres : au Yatenga (Burkina Faso), des obstacles filtrants cloisonnés réduisent de moitié les matériaux exportés des
  champs (IRD). L'atelier prend × 0,45. Au Sénégal, un aménagement par cordons et haies a réduit les sédiments de 80 à 90 % (IRD).
- Pertes d'un champ nu (0,3 cm par an sur 8 % de pente), effets de la paille, des arbres et du compost, vitesses de décomposition des
  feuilles et effet de l'humidité : **valeurs choisies, à relire**.

## 2026-12-23 : SVT 5e L11, l'origine des roches sédimentaires (atelier `roches-sedimentaires-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Trois familles de grains de quartz (Cailleux) : non usés, anguleux, peu transportés ; émoussés-luisants, polis par un long
  transport dans l'eau ; ronds-mats, façonnés par le vent (franco.wiki « Morphoscopie », Espace des sciences). Une même forme peut avoir
  plusieurs origines : l'atelier ne garde que les cas nets.
- Enfouissement : la pression et la température augmentent, la porosité diminue ; les boues se tassent bien plus que les sables ; le
  ciment de quartz devient efficace au-dessus de 60 à 80 °C (Walderhaug 1996, cité). Avec environ 30 °C de plus par kilomètre, cela
  correspond à près de 1 500 à 2 000 m : d'où le repère de 2 000 m, **valeur choisie**.
- Vitesses de dépôt, distances d'usure, épaisseurs des couches, durées : **valeurs choisies, à relire**. Aucune source trouvée pour les
  chiffrer ; seul l'ordre (galets, graviers, sable, limon, argile) est établi.

## 2026-12-23 : SVT 5e L12, une carrière de calcaire (atelier `carriere-5e`)

Sources lues dans les résultats de recherche, pas en texte intégral.
- Mesures de protection : des dossiers de carrières françaises (Géorisques, avis de l'ARS) citent l'arrosage des pistes, les merlons
  de terre (3 m dans un dossier) et les boisements contre le bruit et la poussière, la collecte des eaux de ruissellement, puis le
  remblai et la remise de la terre végétale. Aucun ne donne de chiffre d'efficacité généralisable.
- Sénégal : un arrêté de 2021 autorise une carrière de calcaire de 276 ha à Pout (région de Thiès), avec obligation de réhabiliter
  (vie-publique.sn). À Bandia, des habitants signalent poussière et fissures ; l'entreprise conteste ces effets (AFP, Seneweb).
  L'atelier utilise donc un pays **inventé** et ne nomme aucune entreprise.
- Bruit (112 dB à 1 m, moins 20 × log de la distance), poussière, baisse du puits, coûts, notes, rythme du retour des plantes, part des
  gravats : **valeurs choisies, à relire**. Elles respectent le sens des effets, pas une mesure de terrain.
- Densité du calcaire en place : 2,4 t/m³, dans la fourchette courante des calcaires (environ 2,0 à 2,7).

## 2026-12-23 : Maths 4e G6, soleil au zénith à Dakar (atelier `projection-orthogonale-4e`)

- Dates « vers le 30 avril et vers le 12 août » : **calculées**, pas lues dans une source. Déclinaison du Soleil (formule de position
  approchée, précision d'environ 0,01°) comparée à la latitude de Dakar, 14,69° N : passages entre le 29 et le 30 avril et entre le 12
  et le 13 août en 2026 et 2027. Une recherche n'a donné aucune page qui publie ces dates : à confirmer avec une éphéméride.

## 2026-12-24 : PC 4e, valeurs physiques des ateliers

- P1 (`changements-etat-4e`) : point de fusion de l'acide stéarique 69 à 72 °C selon la fiche Avantor, 69,5 °C et 68,45 kJ/mol (soit
  environ 240 J/g) selon le NIST WebBook ; naphtalène 80,05 °C et 18,8 à 19,6 kJ/mol (147 à 153 J/g) selon le NIST WebBook. Eau : chaleur
  latente de fusion 334 kJ/kg et de vaporisation 2 256 kJ/kg (manuel de physique UCF), glace 2,1 kJ/(kg·K) (Engineering ToolBox).
  Soufre, 115 °C : valeur courante, **non retrouvée** dans la recherche. Capacités thermiques des cires : arrondies, à relire.
- P2 (`metrologie-4e`) : objets, écarts de déclenchement du chronomètre (au plus 0,22 s) et précision des instruments : **valeurs
  choisies**. Période du pendule reliée à sa longueur par T = 2π√(l/g), utilisée seulement pour le dessin.
- P3 (`masse-volumique-4e`) : aluminium 2,70, plomb 11,35, fer 7,87, cuivre 8,96, laiton 7,3 à 8,8 selon l'alliage (8,5 retenu), verre à
  vitres 2,53 (2,5 retenu), huiles végétales 0,89 à 0,92, éthanol 0,789 g/cm³ : tables de masses volumiques lues dans les résultats de
  recherche. Or 19,3, argent 10,5, glycérine 1,26, eau de mer 1,03, liège 0,24, sirop 1,30, polyéthylène 0,95, paraffine 0,90 et grain
  de raisin 1,08 : valeurs usuelles arrondies, **à relire**. Les masses et volumes des objets sont **choisis**.
- P4 (`poids-dynamometre-4e`) : g = 9,83 N/kg au pôle et 9,78 à l'équateur, 1,62 sur la Lune (résultats de recherche) ; 3,71 sur Mars
  (fiche « Mars Fact Sheet » du NSSDC de la NASA) ; 24,79 pour Jupiter (reprise de la fiche de la NASA par Universe Today, valeur au
  niveau où la pression vaut 1 bar). Une fiche d'exercices trouvée donne 25,9 pour Jupiter : non retenue. À Dakar (14,7° N), la formule
  normale de la pesanteur donne 9,78 N/kg.
- P5 (`circuit-courant-4e`) : lampes, moteur, DEL (seuil 1,9 V, 120 Ω) et résistances des objets testés : **valeurs choisies**, typiques.
  Champ magnétique terrestre horizontal à Dakar, environ 30 µT : ordre de grandeur, **non retrouvé** dans la recherche (à vérifier avec
  le calculateur du modèle magnétique mondial).
- P6 (`sources-lumiere-4e`) : lampe de 40 cd, plafonnier de 150 lx, panneau à 1,5 µA/lx, seuil de 50 lx du lampadaire et bulles de
  l'élodée : **valeurs choisies**, d'un ordre de grandeur réaliste, **à relire**. Pupille : formule de Moon et Spencer citée de mémoire,
  non vérifiée dans une source.
- P7 (`propagation-ombres-4e`) : part de lumière transmise par les plaques : **valeurs choisies**, à relire. Soleil environ 109 fois plus
  large que la Terre, Lune à environ 30 diamètres terrestres, orbite inclinée d'environ 5° : valeurs usuelles, non revérifiées. Contours
  des continents : Natural Earth (domaine public), par le paquet npm world-atlas 2.0.2.
- P8 (`reflexion-refraction-4e`) : indices eau 1,33, plexiglas 1,49, verre flint 1,62 : valeurs usuelles, non revérifiées. Dimensions de
  la bassine et place de l'œil : **choisies** pour que la pièce apparaisse vers 7 à 8 cm d'eau.
- C1 (`separation-melanges-4e`) : sel 35 g/L (ordre de grandeur de l'eau de mer) ; élévation de la température d'ébullition par la loi des
  solutions diluées (environ 0,6 °C au départ, 3 °C quand il reste 20 mL), non mesurée. Durées de décantation, de filtration, de chauffe
  et de séparation de l'huile : **choisies**. Le rapport 2 : 1 des volumes de gaz est celui du programme ; la petite perte de dioxygène
  dissous n'est pas modélisée.
- C2 (`structure-matiere-4e`) : tailles du zoom (verre 12 cm, grain de sable 0,5 mm, cheveu 0,07 mm, algue 10 µm, bactérie 2 µm, virus
  0,1 µm, protéine 6 nm, molécule d'eau 0,3 nm, atome 0,1 nm) : **ordres de grandeur usuels**, non revérifiés. Longueurs de liaison et
  angles des quatorze molécules : valeurs usuelles arrondies ; conformations du butane et de l'éthanol simplifiées. Environ 33
  molécules d'eau par nm³ : calculé (1 000 g/L, 18 g/mol, 6,02 × 10²³ par mole).
- C3 (`mole-4e`) : grain de riz de 25 mg (ordre de grandeur usuel, valeur moyenne choisie) ; masses volumiques des tas de poudre et de
  granulés (sel 1,2 ; fer 4,2 ; cuivre 4,8 ; aluminium 1,5 ; soufre 1,1 ; carbone 0,6 ; sucre 0,85 g/cm³) : valeurs approchées choisies pour
  le dessin, sans effet sur les calculs. Volume molaire 22,4 L/mol à 0 °C, proportionnel à la température absolue ; masse molaire de l'air 29 g/mol.
- C4 (`reaction-chimique-4e`) : 84 g de bicarbonate de sodium donnent 44 g de dioxyde de carbone (stœchiométrie, réaction supposée
  totale) ; 7 g de fer pour 4 g de soufre (cours). **Air de la chambre** : loi et durées choisies pour l'illustration, à ne jamais lire comme
  des durées sûres ; un fourneau allumé, fenêtre fermée, n'est jamais annoncé « air sain ». Fait stable enseigné : la combustion du charbon qui
  manque d'air produit du monoxyde de carbone, incolore, inodore et mortel. Seuil de 19 % de dioxygène : choix de modèle.

## SVT 4e, ateliers

- L1 (`ressources-naturelles-4e`) : parc éolien de Taïba Ndiaye (46 éoliennes, 158,7 MW), centrale solaire de Bokhol (20 MW, 2016), pétrole de
  Sangomar (depuis juin 2024), gaz au large de Saint-Louis (depuis début 2025) : recherche web du 24 décembre 2026. Baisse des stocks de
  thiof par la surpêche : idem. Emplacements de l'or (Sabodala), du fer (Falémé), des phosphates (Matam) et du marbre (Ibel) : connaissances
  générales, positions arrondies, **à vérifier**. Paramètres de la pêche, du gisement et du village : **choisis** pour l'atelier.
  Frontières : Natural Earth (domaine public).
- L2 (`digestion-absorption-4e`) : surface de 200 m² et facteurs 3, 10, 20 : valeurs classiques des manuels, reprises du programme ; des
  mesures plus récentes donnent environ 30 à 40 m² (connaissance générale, non revérifiée, signalée dans les limites). Durées de transit et
  nutriments du sang : **ordres de grandeur**, à relire. Vitesses des enzymes : choisies.
- L3 (`sang-composition-4e`) : normes d'adulte arrondies (hématies 4,6 à 6 millions par mm³, leucocytes 4 000 à 10 000, plaquettes 150 000 à 400 000, hémoglobine 12 à 17 g pour 100 mL), patients fictifs. À relire par un professeur ou un soignant.
- L4 (`circulation-sang-4e`) : 70 battements par minute et 80 mL par battement (valeurs du programme) ; débits par organe et teneurs du sang choisis, ordres de grandeur d'un adulte, à relire. Le tableau du fascicule n'est pas repris.
- L5 (atelier `pression-arterielle-4e`) : 12 / 8 cmHg de l'adulte au repos et définitions des cinq troubles d'après le programme ; tensions des autres personnes et situations, loi de rétrécissement selon l'âge et seuil de 70 % = choix pédagogiques à relire ; dossiers inventés.
- L6 (atelier `puberte-organes-4e`) : contenus du programme (changements, organes, ablation, cycle, exemple 32 jours vérifié avec 32 − 14 = 18) ; tailles moyennes 9–17 ans arrondies (référence OMS 2007, à relire sur la table officielle) ; dimensions de crête et d'utérus, épaisseur de muqueuse = ordres de grandeur à relire.
- L7 (fécondation, grossesse, naissance) : longueurs et masses mensuelles du fœtus, dates des premières divisions et de la nidation = valeurs moyennes de manuel, à relire par un enseignant ou une sage-femme ; statistiques des exercices inventées et annoncées comme telles.
- L8 (contraception) : taux d’échec en usage courant lus sur https://www.cdc.gov/contraception/about/ (préservatif 13, pilule 7, implant 0,1, stérilet au cuivre 0,8, diaphragme 17, spermicide 21) ; sans méthode 85 (MMWR rr6304a5) ; stérilisation 0,5 de mémoire, à relire ; vies de l’ovule (48 h) et des spermatozoïdes (72 h) = valeurs du programme ; situations inventées ; ton et contenu à relire par un enseignant ou une sage-femme.
- L9 (hérédité) : longueurs relatives des chromosomes humains = ordres de grandeur du génome de référence, de mémoire ; goût du PTC présenté comme un caractère à un gène (simplification du fascicule et des manuels) ; famille et tirages inventés ; formulation sur la trisomie 21 à relire.
- L10 (contamination par les microbes) : atelier `contamination-microbes-4e`. Durées de division et suivi de la plaie choisis pour donner un ordre de grandeur (une division par demi-heure à 37 °C, pic d'environ 110 millions vers 9 h, valeurs inventées), signes des quatre IST de mémoire : à relire par un professeur ou un soignant.
- L11 (volcanisme) : éruption de Fogo du 23 novembre 2014 au 8 février 2015, Portela et Bangaeira presque entièrement détruits (https://en.wikipedia.org/wiki/2014%E2%80%9315_Fogo_eruption, Smithsonian GVP 384010) ; Mamelles de Dakar, dernière activité il y a environ 700 000 à 800 000 ans (AFES EGS 2024, d'après Crevola et al. 1994) ; classes de silice (glossaire USGS https://volcanoes.usgs.gov/vsc/glossary/silica.html) ; températures (https://volcanoes.sdsu.edu/Controls.html). À relire : montagne Pelée, Pinatubo, Krakatoa, Vésuve, Nyiragongo, Kilauea, mont Cameroun, positions des volcans et limites des plaques (de mémoire) ; séismes par jour, gonflement et durées de la simulation inventés pour l'activité.
- L12 (roches magmatiques) : expérience du soufre (eau froide : masse non cristallisée ; refroidissement lent : grands cristaux) d'après la fiche https://dyrassa.com/wp-content/uploads/2022/08/fiche-technique-8-conditions-de-cristallisation-exemple-fusion-et-refroidissement-du-soufre.pdf ; vitesse de croissance du plagioclase de 10⁻¹¹ à 10⁻¹⁰ mm/s (Billon et al. 2025, https://orbi.uliege.be/bitstream/2268/329526/1/Billon%20et%20al.%202025_CMP.pdf), soit environ 3 mm pour 1 000 ans ; basalte de Diack, région de Thiès (article SCIRP et ARCSMGE2024). À relire : fusion du soufre à 115 °C (de mémoire), composition du granite (30/55/15 %), durée d'altération de 200 000 ans et longueur des aiguilles choisies pour l'activité.
- L13 (séismes et structure du globe) : modèle PREM, vitesse P de 8,06 km/s et vitesse S nulle juste sous la limite manteau-noyau, noyau externe de 2 891 à 5 150 km (https://www.soest.hawaii.edu/GG/FACULTY/smithkonter/GG631/problemsets/PS14_PREM.pdf, https://www.wikipedia.org/wiki/PREM) ; échelle MSK de I à XII, remplacée en 1998 par EMS-98 (https://fr.vikidia.org/wiki/%C3%89chelle_Medvedev-Sponheuer-Karnik) ; un degré de magnitude = énergie multipliée par 30 environ (https://www.futura-sciences.com/planete/definitions/terre-magnitude-intensite-4975/) ; séismes rares près de Dakar (https://quakefyi.com/fr/nearby/dakar-sn/). À relire par un professeur : autres vitesses, formules d'intensité et de décalage (ordres de grandeur), vitesses 6 ; 3,5 ; 3 km/s des ondes P, S, L près de la surface, magnitudes des séismes cités (Japon 2011, Chili 1960, Népal 2015, Turquie 2023, Haïti 2010).
- Leçons SVT 4e L1 à L13 (24 décembre 2026) : pages de cours, exercices, fiches et quiz écrits à partir des objectifs du fascicule ADEM ; toutes les égalités numériques sont recalculées par les tests. Valeurs écrites de mémoire, à relire par un professeur ou un soignant : âges de la puberté, repères de tension (14 / 9 cmHg), 8 contacts de suivi de grossesse et moins de 5 g de sel par jour (Organisation mondiale de la santé), durée d'action des contraceptifs, tailles et températures volcaniques, profondeur des couches du globe.

## Maths 3e, ateliers et cours (à partir du 24 décembre 2026)

Notions lues dans le fascicule ADEM Maths 3e ; textes, exemples et exercices originaux. Toutes les égalités numériques, radicaux compris, sont
recalculées par `tests/unit/contenus-calculs.test.js`. Aucune relecture par un professeur pour l'instant.

- A1 (`potager-racine-3e`) : aires de parcelles inventées ; aucune donnée extérieure.
- A2 (`route-solutions-3e`) : portée de la radio, positions et phrases inventées ; conservation des vaccins entre 2 °C et 8 °C (Organisation mondiale de la santé, règle générale citée de mémoire).
- A3 (`commandes-marche-3e`) : prix, billets et animaux inventés ; aucune donnée extérieure.
- A4 (`jardin-contraintes-3e`) : besoins en eau (3 m³ et 2 m³ par planche et par semaine), bassin de 24 m³ et recettes choisis pour l'activité, ordre de grandeur à relire par un agronome ou un professeur.
- A5 (`pesee-mangues-3e`) : masses de mangues, tailles, trajets, notes et ampoules sont des séries fictives construites pour des calculs simples ; aucune donnée réelle d’élève. Moyennes, médianes et quartiles recalculés par les tests.
- A6 (`chateau-eau-3e`) : cuve de 60 m³, débits, tarifs de l’eau et relevés inventés pour l’activité ; ce ne sont pas les tarifs réels d’un distributeur.
- G1 (`thales-terrain-3e`) : hauteurs (9, 12 et 15 m), largeur du fleuve (24 m) et longueurs d’ombre inventées ; l’ombre réelle dépend du lieu et de la date.
- G2 (`cameras-arene-3e`) : arène de 5 m de rayon, valeurs choisies pour donner des angles entiers ; angles calculés à partir des coordonnées des points, puis comparés à la propriété. Vérifié par `tests/unit/labo-inscrits.test.ts`.
- G3 (`phare-echelle-3e`) : phare de 20 m et œil du gardien à 18 m choisis pour l'exercice (aucun phare réel) ; règle de pose d'une échelle simple entre 65° et 75° (repère usuel de sécurité) ; angles arrondis au dixième de degré. Vérifié par `tests/unit/labo-trigo.test.ts`.
- G4 (`bougies-3e`) : dimensions choisies pour donner des résultats simples (cône 6 cm × 8 cm, pyramide 12 cm × 8 cm) ; réponses acceptées à 0,4 % près pour admettre π ≈ 3,14. Vérifié par `tests/unit/labo-bougies.test.ts`.
- G5 (`drone-vecteurs-3e`) : terrain de 14 m × 10 m, vents et balises choisis pour donner des déplacements entiers ; vent supposé constant et drone sans correction automatique (simplification annoncée). Vérifié par `tests/unit/labo-drone.test.ts`.
- G6 (`fouilles-reperage-3e`) : chantier imaginaire inspiré des cercles mégalithiques de Sénégambie (patrimoine mondial depuis 2006). Le dossier de candidature UNESCO 1226 donne 8 à 14 pierres de latérite par cercle et 4 à 6 m de diamètre : ici 12 pierres et 5 m. Coordonnées entières choisies pour les calculs, hauteur des pierres et objets non mesurés sur un site réel. Vérifié par `tests/unit/labo-fouilles.test.ts`.
- G7 (`pagne-pochoir-3e`) : motif et atelier inventés, une case = 15 cm ; composées calculées point par point puis comparées aux propriétés du cours. Vérifié par `tests/unit/labo-pagne.test.ts`.
- P1 (`banc-lentilles-3e`) : relation de conjugaison de la lentille mince (1/OA′ = 1/f′ − 1/OA) et flou de mise au point calculés par le modèle ; défauts de l’œil en dioptries entières et amplitude d’accommodation selon l’âge (10 δ à 14 ans, 5 δ à 35 ans, 1 δ à 56 ans) : ordres de grandeur usuels à faire relire ; personnages imaginaires.
- P2 (`prisme-couleurs-3e`) : verre flint SF11 (n ≈ 1,785 pour la raie d), minimum de déviation calculé, angles de l’arc-en-ciel 42,4° et 40,5° calculés par la méthode de Descartes ; à relire par un enseignant de physique-chimie.
- P3 (`forces-equilibre-3e`) : g = 10 N/kg, coefficients de frottement bois/carrelage 0,3, bois/ciment 0,5, bois/sable 0,7 et force des aimants d’ordre de grandeur courant, non mesurés ; à relire par un enseignant de physique-chimie.
- P4 (`travail-puissance-3e`) : résistance au roulement 2 %, 4 % et 15 % du poids, limites du cheval 900 N et 1 500 W, puissances 120 W (personne), 800 W (treuil), 3 000 W (pompe), ordres de grandeur du tableau de la partie 7 ; à relire par un enseignant de physique-chimie.
- P5 (`electrisation-3e`) : charge élémentaire 1,6 × 10⁻¹⁹ C, règle des signes, Q = I t et loi des nœuds relues avec le fascicule PC 3e ; charges des baguettes, nombre de confettis et intensités dans les solutions sont des ordres de grandeur, à relire par un enseignant.
- P6 (`loi-ohm-3e`) : résistance d’un fil de 1 m et 1 mm² : cuivre 0,017 Ω, aluminium 0,028 Ω, fer 0,10 Ω, nichrome 1,1 Ω (valeurs usuelles à 20 °C) ; conducteurs du banc avec leur tolérance réelle de fabrication ; association en série et en dérivation, diviseur de tension. À relire par un enseignant.
- P7 (`energie-rendement-3e`) : rendements moyens retenus : batterie 90 %, panneau solaire 20 %, dynamo à manivelle 60 %, lampe à incandescence 5 %, DEL 40 %, moteur 70 %, chauffe-eau 85 % ; chaleur massique de l’eau 4 180 J/(kg·K) ; éclairement en plein soleil 1 000 W/m². Prix du kWh domestique petite puissance au 1er janvier 2026 (FCFA, hors taxes et redevance) : 82,00 jusqu’à 150 kWh par mois (confirmé par la presse, fr.allafrica.com 202512300410), 136,49 de 151 à 250 et 159,36 au-delà (grille tarifaire publiée par la CRSE, décision 2025-140, lue seulement en résumé de recherche). À relire par un enseignant.
- C1 (`solutions-aqueuses-3e`) : solubilités retenues à 20 °C : chlorure de sodium 360 g/L, saccharose 2 000 g/L, sulfate de cuivre pentahydraté 320 g/L (valeurs usuelles arrondies) ; masses molaires CuSO₄·5H₂O 249,5, NaCl 58,5, saccharose 342 g/mol ; sachet de réhydratation orale : 13,5 g de glucose anhydre pour 1 L (formule OMS/UNICEF à osmolarité réduite) ; glycémie à jeun 0,7 à 1,1 g/L (repère usuel). Couleurs calculées, non mesurées. À relire par un enseignant.
- C2 (`acides-bases-3e`) : pH moyens retenus : citron 2,3, bissap 2,6, vinaigre 2,8, pluie propre 5,6, eau pure et eau salée 7, eau savonneuse 9,8, eau de cendre 11,2, eau de chaux 12,4 ; zone de virage du BBT 6,0 à 7,6 ; chaleur de neutralisation 57 kJ/mol ; volume molaire 24 L/mol ; durées d’attaque du calcaire : ordres de grandeur, non mesurées. À relire par un enseignant.
- C3 (`metaux-usuels-3e`) : masses volumiques arrondies : Al 2,7, Zn 7,1, Fe 7,9, Cu 8,9, Pb 11,3 g/cm³ ; masses molaires Al 27, Zn 65, Fe 56, Cu 63,5, Pb 207 g/mol ; usure par face à l’air, première année (ordres de grandeur, classes C2 et C5 de la norme ISO 9223) : fer 10 et 100 µm par an, zinc 0,4 et 5 µm par an ; cuivre 0,3 et 3, plomb 0,3 et 1, aluminium 0,05 et 0,5 µm par an, estimés sans source consultée ; durées des réactions dans la flamme et dans l’acide : ordres de grandeur, non mesurées ; volume molaire 24 L/mol. À relire par un enseignant.
- C4 (`hydrocarbures-3e`) : longueurs et angles de liaison usuels ; limites d’inflammabilité du butane (1,8 à 8,4 %) et du méthane (5 à 15 %), états physiques à 25 °C et durées d’aération pris de mémoire ou estimés, à vérifier. Conduite à tenir en cas de fuite et de monoxyde de carbone à relire par un enseignant et, si possible, par les sapeurs-pompiers. À relire par un enseignant.
- L1 (`systeme-nerveux-3e`) : durées du trajet nerveux (80 ms et 250 ms), vitesse de 50 m/s, réponse croisée de la grenouille, effets des stimulations et lésions du cortex, temps de réaction et freinage du schéma « chèvre » : ordres de grandeur. À relire par un enseignant.
- L2 (`vision-3e`) : accommodation maximale selon l’âge (14 δ à 10 ans, 1 δ à 60 ans), pupille de 2 à 8 mm, défauts des patients (2,5 δ, 3 δ, 2 δ), anatomie de l’œil de bœuf : ordres de grandeur. À relire par un enseignant.
- L12 (`plaques-3e`) : leçon, exercices, fiche et atelier « La Terre en mouvement ». À relire par un enseignant : pôles de rotation et dates d’ouverture simplifiés, altitude = 0,15 × épaississement de la croûte, tracé des limites de plaques, vitesses moyennes.
- L13 (`metamorphisme-3e`) : leçon, exercices, fiche et atelier « Des roches transformées sans fondre ». À relire par un enseignant : seuils de température et de pression, 27 MPa par km, refroidissement autour du granite, roches citées pour la région de Kédougou.
- L14 (`cycle-roches-3e`) : leçon, exercices, fiche et atelier « Le voyage d’une roche ». À relire par un enseignant : durées des étapes, sédiments tirés de chaque roche, températures de la cire, règle sur le prélèvement de sable marin au Sénégal.
- L15 (`chronologie-3e`) : trois coupes, deux falaises à fossiles, décroissance radioactive, corde du temps. À relire par un enseignant : âges arrondis des fossiles, des falaises de Popenguine (environ 70 Ma), des roches de Kédougou (plus de 2 000 Ma) et des Mamelles (Quaternaire).
- L5 (`fermentation-3e`) : fermentation alcoolique et lactique, respiration comparée, pain et yaourt ; atelier à quatre postes. À relire par un enseignant : vitesses et températures cardinales, 16 et 1,2 kJ par gramme, croissance des cultures.
- L6 (`rein-3e`) : appareil urinaire et traceur, néphron géant, analyses de cinq patients, bilan de l’eau et rein artificiel. À relire par un enseignant : valeurs du plasma et de l’urine, débits de filtration, repères de volume le long du tube, seuil de 1,8 g/L, effet d’une séance de dialyse.
- L7 (`immunite-3e`) : plaie et réaction inflammatoire heure par heure, film de la phagocytose, plaque de sérums, courbe d’anticorps après deux injections. À relire par un enseignant : les durées de la plaie et l’ordre de grandeur des taux d’anticorps.
- L8 (`systeme-immunitaire-3e`) : organes de défense et voyage des globules blancs, comptage sur lame gravée, greffes de moelle chez la souris, ganglion pendant une angine. À relire par un enseignant : les valeurs normales retenues et les durées de retour des globules blancs après une greffe.
- L9 (`groupes-sanguins-3e`) : cours, 12 exercices, fiche, atelier 3D à quatre postes, deux mini-ateliers. À relire par un enseignant : dates de la découverte (1900 à 1902, 1940), présentation du rhésus et de la grossesse, faux test au lait et au citron.
- L10 (`aide-immunite-3e`) : vaccination, sérothérapie et antibiothérapie d'après le programme ; taux d'anticorps en unités arbitraires, antibiotiques désignés par des lettres. À relire par un enseignant : dates historiques, durée des immunités, règles de bon usage des antibiotiques, conduite à tenir après une morsure ou une plaie.
- L11 (`vih-immunite-3e`) : dates (1981, 1983), chiffres de l’ONUSIDA pour 2024, prévalence au Sénégal (0,3 %), délai de 28 jours pour les anticorps, loi de 2010, gratuité du dépistage et des traitements. À relire par un enseignant : façon de parler de la prévention selon l’âge de la classe, noms des partenaires locaux.
- L4 (`energie-effort-3e`) : effort sur tapis roulant, sang avant et après un muscle, oxydation du glucose, graines qui germent avec témoin ; élève de 60 kg entraîné. À relire par un enseignant : valeurs moyennes de la consommation de dioxygène et des échanges du muscle, élévation de température des graines, précautions de sécurité du TP sur le pouls.

## 2026-12-25 — Sujets blancs du BFEM et du BAC

28 sujets blancs et 85 exercices écrits par SymLab, au format des épreuves (`docs/EXERCICES.md`). Aucun texte de sujet officiel
ni d'annales n'est recopié. Chaque réponse numérique est recalculée à part (`tests/unit/calculs/`). Les rédactions, les
barèmes par question et les données ci-dessous n'ont pas été relus par un enseignant.

- Format des épreuves : BAC, d'après les sujets de 2026 de l'Office du Bac. BFEM de SVT, d'après les sujets de 2015 à 2017.
  BFEM de sciences physiques : durée (1 h 30) et découpage lus dans des sources non officielles, partage 8 + 6 + 6 choisi par
  SymLab, **à confirmer par un professeur de 3e**.
- Mathématiques : situations inventées (pêche, coopérative, lampes solaires, loterie, test de dépistage) ; aucune donnée réelle.
- Sciences physiques : constantes usuelles arrondies et données dans l'énoncé ; mesures inventées et cohérentes avec le modèle
  (dosages, circuits, fentes de Young, iode 131 de demi-vie 8 jours).
- SVT, données de documents inventées ou simplifiées, à relire par un enseignant : rythme cardiaque pendant une course, anticorps
  après vaccination, levures et température, analyses du rein, lymphocytes T4 et VIH, glycémies (diabète, chien sans pancréas),
  pression artérielle après hémorragie, taux d'HCG et de progestérone, potentiels postsynaptiques, réserves d'énergie
  du muscle et part des voies énergétiques selon la durée de l'effort.
- SVT, génétique : gènes liés du maïs (3,5 et 19,5 cM), famille atteinte de drépanocytose et longueurs des fragments
  d'ADN du gène de la β-globine (1 350 et 1 150 paires de bases) ; à relire par un enseignant.

## 2026-12-25 — Seconde S : cours et exercices

46 chapitres écrits par SymLab. Les fascicules reçus (Dr Ibrahima Diouf pour les maths, collection SAWD de Wahab Diop pour la physique et
la chimie) ont servi à vérifier l'ordre, les notions et les limites ; aucun texte, exercice ou schéma n'est recopié. Les calculs sont vérifiés
automatiquement ; les rédactions n'ont pas été relues par un enseignant.

- SVT : plan tiré d'une synthèse du programme de 2015 (fichier Word), pas du texte officiel complet. À comparer au texte officiel.
- Physique et chimie : le programme de 2008 n'a pas pu être ouvert ; l'ordre est celui des fascicules.
- Données réelles à relire : surfaces et populations du recensement de 2023 (arrondies), barrages de Diama et de Manantali, brèche de Saint-Louis
  (2003), parc éolien de Taïba Ndiaye (158,7 MW), part des énergies renouvelables dans l'électricité (environ 30 %), recul de la mangrove
  (environ 25 % depuis les années 1970), terres salées (environ 1 million d'hectares), sols dior (moins de 5 % d'argile).
- Données inventées pour les exercices : relevés de terrain, pêches, récoltes, mesures de laboratoire. Elles sont cohérentes avec les modèles.

## 2026-12-25 — Première S : cours et exercices

63 chapitres écrits par SymLab, dans les mêmes conditions que la Seconde S : les fascicules reçus ont servi à vérifier l'ordre, les
notions et les limites, sans recopier de texte, d'exercice ni de schéma. Les calculs sont vérifiés automatiquement ; les rédactions
n'ont pas été relues par un enseignant.

- SVT : le document reçu annonce 28 leçons pour la S2 sans donner leurs titres. **Le découpage en 28 leçons est de SymLab**, d'après les
  dix thèmes. La liste des 12 leçons de la S1 est aussi déduite des thèmes. À comparer au texte officiel de 2015.
- Physique, chapitre P11 « Lentilles minces » : absent du fascicule de physique reçu ; gardé, à confirmer.
- Biologie, à relire : bilan de la respiration (36 ATP par glucose, avec la remarque « environ 30 » d'après des mesures plus récentes),
  valeurs énergétiques 17, 38 et 17 kJ/g, métabolisme de base 160 kJ/m²/h, dépenses par activité, table de composition des aliments
  (valeurs arrondies), parts conseillées de l'énergie, croissance des levures avec et sans air.
- Géologie du Sénégal, à relire : surface du socle (moins d'un cinquième du pays), âges du Birimien et des Mauritanides, terrains du bassin,
  volcanisme miocène (Gorée, cap Manuel) et quaternaire (Mamelles), âge des dunes rouges, haut niveau marin de 5 500 ans, profondeurs des
  nappes, points de la carte (positions approchées).
- Ressources : or 11,3 t en 2024 et entrée en production de Sangomar et de Grand Tortue Ahmeyim, d'après le rapport ITIE 2024 lu dans la
  presse (fr.allafrica.com 202512230566) ; pétrole 16,9 millions de barils en 2024 et 36,1 millions en 2025 (fr.allafrica.com 202506110675,
  fr.apanews.net). À mettre à jour chaque année.
- Diagrammes simplifiés à relire : Hjulström, domaines de l'andalousite, du disthène et de la sillimanite, vitesses des ondes sismiques.
- Données inventées pour les exercices : relevés, forages, analyses, projet minier de Kéba, prix. Elles sont cohérentes avec les modèles.
