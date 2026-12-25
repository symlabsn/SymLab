# Matrice de couverture du programme

Fichier généré par `tests/unit/couverture.test.js` à partir du catalogue des chapitres
(`src/modules/courses/chapitres.js`, fiches dans `src/modules/courses/fiches/`, contenus
dans `src/contenus/`). Ne pas le modifier à la main : changer les fiches, puis lancer
`UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`.

Statuts : `not_started` (pas encore commencé), `content_draft` (brouillon de cours, non relu), `interactive_draft` (brouillon avec activités interactives, non relu), `scientific_review` (relu par un scientifique de la matière), `pedagogical_review` (relu par un enseignant de la classe), `ready_for_testing` (prêt à être testé en classe), `tested` (testé avec des élèves), `published` (publié après validation).
Aucun chapitre ne peut dépasser « brouillon interactif » sans relecture humaine
enregistrée (qui, qualité, date) : voir `docs/curriculum/validation-log.md`.

## Vue d’ensemble

| Classe | Mathématiques | Physique-Chimie | SVT |
|---|---|---|---|
| 6e | 19 : 19 brouillons interactifs | non enseignée | 12 : 12 brouillons interactifs |
| 5e | 15 : 15 brouillons interactifs | non enseignée | 12 : 12 brouillons interactifs |
| 4e | 14 : 14 brouillons interactifs | 12 : 12 brouillons interactifs | 13 : 13 brouillons interactifs |
| 3e | 13 : 13 brouillons interactifs | 11 : 11 brouillons interactifs | 15 : 1 à venir, 14 brouillons interactifs |
| 2nde S | 11 : 11 brouillons interactifs | 25 : 25 brouillons interactifs | 10 : 10 brouillons interactifs |
| 1re S1 | 14 : 14 brouillons interactifs | 21 : 21 brouillons interactifs | 28 : 28 brouillons interactifs |
| 1re S2 | 14 : 14 brouillons interactifs | 21 : 21 brouillons interactifs | 28 : 28 brouillons interactifs |
| Tle S1 | 11 : 11 à venir | 24 : 24 à venir | 19 : 19 à venir |
| Tle S2 | 7 : 7 à venir | 24 : 24 à venir | 30 : 30 à venir |

Programmes distincts : 21. Chapitres : 336, dont 92 à venir, 244 brouillons interactifs.
Les classes qui partagent un programme (séries non encore séparées) comptent ce programme une seule fois.
« Non enseignée » : le référentiel n’a pas de programme de cette matière pour cette classe (sciences physiques
de la 4e à la Terminale selon le programme d’août 2008, à confirmer par un enseignant).

## Détail par programme

### Mathématiques, 6e (`maths-6e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| A1 | Nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A2 | Addition de deux nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A3 | Soustraction de deux nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A4 | Rangement des nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A5 | Multiplication de nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A6 | Division des nombres décimaux arithmétiques | Brouillon interactif | oui | oui | - | - |
| A7 | Organisation d’un calcul | Brouillon interactif | oui | oui | - | - |
| A8 | Proportionnalité | Brouillon interactif | oui | oui | - | - |
| A9 | Nombres décimaux relatifs | Brouillon interactif | oui | oui | - | - |
| A10 | Repérage sur la droite et le plan | Brouillon interactif | oui | oui | - | - |
| G1 | Introduction à la géométrie | Brouillon interactif | oui | oui | - | - |
| G2 | Le cercle | Brouillon interactif | oui | oui | - | - |
| G3 | Droites perpendiculaires et droites parallèles | Brouillon interactif | oui | oui | - | - |
| G4 | Symétrie orthogonale par rapport à une droite donnée | Brouillon interactif | oui | oui | - | - |
| G5 | Angles | Brouillon interactif | oui | oui | - | - |
| G6 | Polygones | Brouillon interactif | oui | oui | - | - |
| G7 | Aires | Brouillon interactif | oui | oui | - | - |
| G8 | Géométrie dans l’espace | Brouillon interactif | oui | oui | - | - |
| G9 | Repérage sur la sphère | Brouillon interactif | oui | oui | - | - |

### SVT, 6e (`svt-6e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Les composantes de l’environnement | Brouillon interactif | oui | oui | - | - |
| L2 | Classification et répartition des êtres vivants | Brouillon interactif | oui | oui | - | - |
| L3 | Les relations dans l’environnement | Brouillon interactif | oui | oui | - | - |
| L4 | La production d’aliments par les végétaux chlorophylliens | Brouillon interactif | oui | oui | - | - |
| L5 | Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens | Brouillon interactif | oui | oui | - | - |
| L6 | Déplacement chez les animaux | Brouillon interactif | oui | oui | - | - |
| L7 | Introduction aux notions de cellule et de division cellulaire | Brouillon interactif | oui | oui | - | - |
| L8 | Comment obtenir une nouvelle plante ? | Brouillon interactif | oui | oui | - | - |
| L9 | Le paludisme | Brouillon interactif | oui | oui | - | - |
| L10 | L’ascaridiase | Brouillon interactif | oui | oui | - | - |
| L11 | Le choléra | Brouillon interactif | oui | oui | 1 | - |
| L12 | Les éléments du paysage et la diversité des paysages | Brouillon interactif | oui | oui | - | - |

### Mathématiques, 5e (`maths-5e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| A1 | Puissances dans D | Brouillon interactif | oui | oui | - | - |
| A2 | Multiples et diviseurs | Brouillon interactif | oui | oui | - | - |
| A3 | Fractions | Brouillon interactif | oui | oui | - | - |
| A4 | Proportionnalité | Brouillon interactif | oui | oui | - | - |
| A5 | Nombres décimaux relatifs | Brouillon interactif | oui | oui | - | - |
| A6 | Représentation graphique d’un tableau de correspondance | Brouillon interactif | oui | oui | - | - |
| G1 | Symétrie centrale | Brouillon interactif | oui | oui | - | - |
| G2 | Angles | Brouillon interactif | oui | oui | - | - |
| G3 | Parallélogramme | Brouillon interactif | oui | oui | - | - |
| G4 | Triangles | Brouillon interactif | oui | oui | - | - |
| G5 | Trapèze | Brouillon interactif | oui | oui | - | - |
| G6 | Rectangle | Brouillon interactif | oui | oui | - | - |
| G7 | Losange | Brouillon interactif | oui | oui | - | - |
| G8 | Carré | Brouillon interactif | oui | oui | - | - |
| G9 | Géométrie dans l’espace | Brouillon interactif | oui | oui | - | - |

### SVT, 5e (`svt-5e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Le cadre de vie | Brouillon interactif | oui | oui | - | - |
| L2 | Les pollutions et leurs conséquences | Brouillon interactif | oui | oui | - | - |
| L3 | L’alimentation chez les animaux : adaptation aux différents régimes | Brouillon interactif | oui | oui | - | - |
| L4 | Les besoins de l’organisme et les conséquences d’une mauvaise alimentation | Brouillon interactif | oui | oui | - | - |
| L5 | La respiration chez les animaux : adaptation aux différents milieux | Brouillon interactif | oui | oui | - | - |
| L6 | La reproduction chez les animaux : poule, vache, criquet | Brouillon interactif | oui | oui | - | - |
| L7 | La reproduction chez les plantes à fleurs | Brouillon interactif | oui | oui | - | - |
| L8 | La reproduction chez les plantes sans fleurs | Brouillon interactif | oui | oui | - | - |
| L9 | Les sols, diversité et importance | Brouillon interactif | oui | oui | - | - |
| L10 | La genèse et l’évolution des sols | Brouillon interactif | oui | oui | - | - |
| L11 | Origine des roches sédimentaires | Brouillon interactif | oui | oui | - | - |
| L12 | Importance et gestion des roches sédimentaires | Brouillon interactif | oui | oui | - | - |

### Mathématiques, 4e (`maths-4e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| A1 | Nombres rationnels | Brouillon interactif | oui | oui | - | - |
| A2 | Calcul algébrique | Brouillon interactif | oui | oui | - | - |
| A3 | Équations à une inconnue | Brouillon interactif | oui | oui | - | - |
| A4 | Inéquations et systèmes de deux inéquations à une inconnue | Brouillon interactif | oui | oui | - | - |
| A5 | Applications linéaires | Brouillon interactif | oui | oui | - | - |
| A6 | Statistique | Brouillon interactif | oui | oui | - | - |
| G1 | Distance | Brouillon interactif | oui | oui | - | - |
| G2 | Droites des milieux | Brouillon interactif | oui | oui | - | - |
| G3 | Droites remarquables dans un triangle | Brouillon interactif | oui | oui | - | - |
| G4 | Triangle rectangle | Brouillon interactif | oui | oui | - | - |
| G5 | Translations et vecteurs | Brouillon interactif | oui | oui | - | - |
| G6 | Projection orthogonale dans le plan | Brouillon interactif | oui | oui | - | - |
| G7 | Rotations, polygones réguliers | Brouillon interactif | oui | oui | - | - |
| G8 | Géométrie dans l’espace | Brouillon interactif | oui | oui | - | - |

### Physique-Chimie, 4e (`pc-4e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| P1 | Introduction aux sciences physiques | Brouillon interactif | oui | oui | 2 | - |
| P2 | Grandeurs physiques et mesures | Brouillon interactif | oui | oui | 2 | - |
| P3 | Masse, masse volumique et densité | Brouillon interactif | oui | oui | 1 | - |
| P4 | Poids, relation entre poids et masse | Brouillon interactif | oui | oui | 1 | - |
| P5 | Introduction à l’électricité : courant, intensité et tension | Brouillon interactif | oui | oui | 3 | - |
| P6 | Sources et récepteurs de lumière | Brouillon interactif | oui | oui | 1 | - |
| P7 | Propagation rectiligne de la lumière | Brouillon interactif | oui | oui | 2 | - |
| P8 | Réflexion et réfraction de la lumière | Brouillon interactif | oui | oui | 1 | - |
| C1 | Mélanges et corps purs | Brouillon interactif | oui | oui | 2 | - |
| C2 | Structure de la matière | Brouillon interactif | oui | oui | 3 | - |
| C3 | Mole et grandeurs molaires | Brouillon interactif | oui | oui | 1 | - |
| C4 | Réaction chimique | Brouillon interactif | oui | oui | 3 | - |

### SVT, 4e (`svt-4e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Les ressources naturelles et leur gestion durable | Brouillon interactif | oui | oui | - | - |
| L2 | Digestion et absorption intestinale chez l’espèce humaine | Brouillon interactif | oui | oui | - | - |
| L3 | Le sang : composition et maladies | Brouillon interactif | oui | oui | - | - |
| L4 | La circulation et le rôle du sang | Brouillon interactif | oui | oui | - | - |
| L5 | Pression artérielle et maladies cardiovasculaires | Brouillon interactif | oui | oui | - | - |
| L6 | La puberté et le rôle des organes génitaux | Brouillon interactif | oui | oui | - | - |
| L7 | De la fécondation à la naissance | Brouillon interactif | oui | oui | - | - |
| L8 | Comment éviter la grossesse ? | Brouillon interactif | oui | oui | - | - |
| L9 | La transmission des caractères héréditaires | Brouillon interactif | oui | oui | - | - |
| L10 | La contamination par les micro-organismes | Brouillon interactif | oui | oui | - | - |
| L11 | Le volcanisme | Brouillon interactif | oui | oui | - | - |
| L12 | La formation des roches magmatiques | Brouillon interactif | oui | oui | - | - |
| L13 | Les séismes et la structure du globe terrestre | Brouillon interactif | oui | oui | - | - |

### Mathématiques, 3e (`maths-3e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| A1 | Racine carrée | Brouillon interactif | oui | non | - | - |
| A2 | Équations et inéquations à une inconnue | Brouillon interactif | oui | non | - | - |
| A3 | Équations et systèmes d’équations à deux inconnues | Brouillon interactif | oui | non | - | - |
| A4 | Inéquations et systèmes d’inéquations à deux inconnues | Brouillon interactif | oui | non | - | - |
| A5 | Statistique | Brouillon interactif | oui | non | - | - |
| A6 | Applications affines et applications affines par intervalles | Brouillon interactif | oui | non | - | - |
| G1 | Théorème de Thalès | Brouillon interactif | oui | non | - | - |
| G2 | Angles inscrits | Brouillon interactif | oui | non | - | - |
| G3 | Relations trigonométriques dans un triangle rectangle | Brouillon interactif | oui | non | - | - |
| G4 | Géométrie dans l’espace | Brouillon interactif | oui | non | - | - |
| G5 | Vecteurs | Brouillon interactif | oui | non | - | - |
| G6 | Repérage dans le plan | Brouillon interactif | oui | non | - | - |
| G7 | Transformations du plan | Brouillon interactif | oui | non | - | - |

### Physique-Chimie, 3e (`pc-3e`)

Source : Manuel de physique et de chimie, classe de 3e. Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| P1 | Lentilles minces | Brouillon interactif | oui | non | - | - |
| P2 | Dispersion de la lumière blanche | Brouillon interactif | oui | non | - | - |
| P3 | Forces | Brouillon interactif | oui | non | - | - |
| P4 | Travail et puissance mécaniques | Brouillon interactif | oui | non | - | - |
| P5 | Électrisation par frottement, le courant électrique | Brouillon interactif | oui | non | - | - |
| P6 | Résistance électrique | Brouillon interactif | oui | oui | 1 | - |
| P7 | Énergie et rendement (transformations d’énergie) | Brouillon interactif | oui | non | - | - |
| C1 | Solutions aqueuses | Brouillon interactif | oui | non | - | - |
| C2 | Acides et bases | Brouillon interactif | oui | non | - | - |
| C3 | Propriétés chimiques des métaux usuels | Brouillon interactif | oui | non | - | - |
| C4 | Les hydrocarbures | Brouillon interactif | oui | non | - | - |

### SVT, 3e (`svt-3e`)

Source : Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Le fonctionnement du système nerveux | Brouillon interactif | oui | non | - | - |
| L2 | Étude de la vision | Brouillon interactif | oui | non | - | - |
| L3 | La respiration chez l’espèce humaine | À venir | non | oui | - | - |
| L4 | Phénomènes énergétiques accompagnant la respiration | Brouillon interactif | oui | non | - | - |
| L5 | La fermentation, un autre moyen de se procurer de l’énergie | Brouillon interactif | oui | non | - | - |
| L6 | Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur | Brouillon interactif | oui | non | - | - |
| L7 | L’immunité et la réponse immunitaire | Brouillon interactif | oui | non | - | - |
| L8 | Le système immunitaire | Brouillon interactif | oui | non | - | - |
| L9 | Un autre exemple de spécificité immunologique : les groupes sanguins | Brouillon interactif | oui | non | - | - |
| L10 | Aide à l’immunité | Brouillon interactif | oui | non | - | - |
| L11 | Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida | Brouillon interactif | oui | non | - | - |
| L12 | La tectonique des plaques | Brouillon interactif | oui | non | - | - |
| L13 | La formation des roches métamorphiques | Brouillon interactif | oui | non | - | - |
| L14 | Le cycle des roches | Brouillon interactif | oui | non | - | - |
| L15 | La chronologie en géologie | Brouillon interactif | oui | non | - | - |

### Mathématiques, 2nde S (`maths-2nde-s`)

Source : Réussir au Lycée, mathématiques Seconde S, Première S et Terminale S. Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| M1 | Calcul vectoriel et barycentre | Brouillon interactif | oui | non | - | - |
| M2 | Repérage cartésien et équations de droites | Brouillon interactif | oui | non | - | - |
| M3 | Angles et trigonométrie | Brouillon interactif | oui | non | - | - |
| M4 | Produit scalaire | Brouillon interactif | oui | non | - | - |
| M5 | Transformations du plan | Brouillon interactif | oui | non | - | - |
| M6 | Géométrie dans l’espace | Brouillon interactif | oui | non | - | - |
| M7 | Calcul dans ℝ, intervalles et calcul approché | Brouillon interactif | oui | non | - | - |
| M8 | Fonctions numériques d’une variable réelle | Brouillon interactif | oui | non | - | - |
| M9 | Équations, inéquations et systèmes | Brouillon interactif | oui | non | - | - |
| M10 | Polynômes et fractions rationnelles | Brouillon interactif | oui | non | - | - |
| M11 | Statistique | Brouillon interactif | oui | non | - | - |

### Physique-Chimie, 2nde S (`pc-2nde-s`)

Source : Collection SAWD, physique et chimie, Seconde S, Première S et Terminale S. Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| P1 | Phénomènes d’électrisation | Brouillon interactif | oui | non | - | - |
| P2 | Généralités sur le courant électrique | Brouillon interactif | oui | non | - | - |
| P3 | Intensité du courant électrique | Brouillon interactif | oui | non | - | - |
| P4 | Tension électrique | Brouillon interactif | oui | non | - | - |
| P5 | Dipôles passifs | Brouillon interactif | oui | non | - | - |
| P6 | Dipôles actifs | Brouillon interactif | oui | non | - | - |
| P7 | Amplificateur opérationnel | Brouillon interactif | oui | non | - | - |
| P8 | Généralités sur le mouvement | Brouillon interactif | oui | non | - | - |
| P9 | Généralités sur les forces | Brouillon interactif | oui | non | - | - |
| P10 | Poids et masse | Brouillon interactif | oui | non | - | - |
| P11 | Équilibre d’un solide soumis à trois forces non parallèles | Brouillon interactif | oui | non | - | - |
| P12 | Équilibre d’un solide mobile autour d’un axe fixe | Brouillon interactif | oui | non | 1 | - |
| P13 | Propagation rectiligne de la lumière | Brouillon interactif | oui | non | - | - |
| P14 | Réflexion de la lumière | Brouillon interactif | oui | non | - | - |
| P15 | Réfraction et dispersion de la lumière | Brouillon interactif | oui | non | - | - |
| C1 | Mélanges et corps purs | Brouillon interactif | oui | non | - | - |
| C2 | Éléments, atomes et classification périodique | Brouillon interactif | oui | non | - | - |
| C3 | Liaisons chimiques | Brouillon interactif | oui | non | - | - |
| C4 | Mole et grandeurs molaires | Brouillon interactif | oui | non | - | - |
| C5 | Réactions chimiques, équation-bilan | Brouillon interactif | oui | non | - | - |
| C6 | Généralités sur les solutions aqueuses | Brouillon interactif | oui | non | - | - |
| C7 | Solution aqueuse acide | Brouillon interactif | oui | non | - | - |
| C8 | Solution aqueuse basique | Brouillon interactif | oui | non | - | - |
| C9 | Notion de pH, indicateurs colorés | Brouillon interactif | oui | non | - | - |
| C10 | Caractérisation de quelques ions | Brouillon interactif | oui | non | - | - |

### SVT, 2nde S (`svt-2nde-s`)

Source : Programmes de SVT de l’enseignement secondaire général (Seconde, Première, Terminale). Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Structure d’un écosystème | Brouillon interactif | oui | non | - | - |
| L2 | Fonctionnement et évolution de l’écosystème | Brouillon interactif | oui | non | - | - |
| L3 | Les sols | Brouillon interactif | oui | non | - | - |
| L4 | L’eau | Brouillon interactif | oui | non | - | - |
| L5 | L’énergie | Brouillon interactif | oui | non | - | - |
| L6 | Aménagement et gestion de l’espace | Brouillon interactif | oui | non | - | - |
| L7 | Protection et gestion de l’environnement | Brouillon interactif | oui | non | - | - |
| L8 | L’espèce et sa diversité | Brouillon interactif | oui | non | - | - |
| L9 | Variation au sein des espèces | Brouillon interactif | oui | non | - | - |
| L10 | Évolution des êtres vivants | Brouillon interactif | oui | non | - | - |

### Mathématiques, 1re S1 et 1re S2 (`maths-1ere-s`)

Source : Réussir au Lycée, mathématiques Seconde S, Première S et Terminale S. Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| M1 | Équations, inéquations et systèmes | Brouillon interactif | oui | non | - | - |
| M2 | Applications | Brouillon interactif | oui | non | - | - |
| M3 | Généralités sur les fonctions | Brouillon interactif | oui | non | - | - |
| M4 | Limites et continuité | Brouillon interactif | oui | non | - | - |
| M5 | Dérivation | Brouillon interactif | oui | non | - | - |
| M6 | Étude et représentation graphique de fonctions | Brouillon interactif | oui | non | - | - |
| M7 | Suites numériques | Brouillon interactif | oui | non | - | - |
| M8 | Dénombrement | Brouillon interactif | oui | non | - | - |
| M9 | Statistique | Brouillon interactif | oui | non | - | - |
| M10 | Vecteurs et barycentre | Brouillon interactif | oui | non | - | - |
| M11 | Produit scalaire | Brouillon interactif | oui | non | - | - |
| M12 | Angles orientés et trigonométrie | Brouillon interactif | oui | non | - | - |
| M13 | Transformations du plan | Brouillon interactif | oui | non | - | - |
| M14 | Géométrie dans l’espace | Brouillon interactif | oui | non | - | - |

### Physique-Chimie, 1re S1 et 1re S2 (`pc-1ere-s`)

Source : Collection SAWD, physique et chimie, Seconde S, Première S et Terminale S. Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| P1 | Travail et puissance | Brouillon interactif | oui | non | - | - |
| P2 | Énergie cinétique | Brouillon interactif | oui | non | - | - |
| P3 | Énergie potentielle, énergie mécanique | Brouillon interactif | oui | non | - | - |
| P4 | Calorimétrie | Brouillon interactif | oui | non | - | - |
| P5 | Force et champ électrostatiques | Brouillon interactif | oui | non | - | - |
| P6 | Travail et énergie électrostatiques | Brouillon interactif | oui | non | - | - |
| P7 | Énergie dans un circuit électrique | Brouillon interactif | oui | non | - | - |
| P8 | Condensateurs | Brouillon interactif | oui | non | - | - |
| P9 | Amplificateur opérationnel | Brouillon interactif | oui | non | - | - |
| P10 | Signaux et ondes | Brouillon interactif | oui | non | - | - |
| P11 | Lentilles minces | Brouillon interactif | oui | non | - | - |
| C1 | Généralités sur la chimie organique | Brouillon interactif | oui | non | - | - |
| C2 | Les alcanes | Brouillon interactif | oui | non | - | - |
| C3 | Alcènes et alcynes | Brouillon interactif | oui | non | - | - |
| C4 | Le benzène | Brouillon interactif | oui | non | - | - |
| C5 | Les composés oxygénés | Brouillon interactif | oui | non | - | - |
| C6 | Notion de couple oxydant-réducteur | Brouillon interactif | oui | non | - | - |
| C7-C8 | Classification des couples ion métallique / métal | Brouillon interactif | oui | non | - | - |
| C9 | Généralisation de l’oxydoréduction en solution aqueuse | Brouillon interactif | oui | non | - | - |
| C10 | Électrolyse | Brouillon interactif | oui | non | - | - |
| C11 | Oxydoréduction par voie sèche | Brouillon interactif | oui | non | - | - |

### SVT, 1re S1 et 1re S2 (`svt-1ere-s`)

Source : Programmes de SVT de l’enseignement secondaire général (Seconde, Première, Terminale). Confiance : à vérifier.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Techniques d’étude de la cellule | Brouillon interactif | oui | non | - | - |
| L2 | Organisation et ultrastructure de la cellule | Brouillon interactif | oui | non | - | - |
| L3 | Bactéries et virus | Brouillon interactif | oui | non | - | - |
| L4 | Les échanges cellulaires | Brouillon interactif | oui | non | - | - |
| L5 | La synthèse des protéines | Brouillon interactif | oui | non | - | - |
| L6 | Les chromosomes | Brouillon interactif | oui | non | - | - |
| L7 | La division cellulaire : la mitose | Brouillon interactif | oui | non | - | - |
| L8 | Les aliments et les groupes d’aliments | Brouillon interactif | oui | non | - | - |
| L9 | La digestion | Brouillon interactif | oui | non | - | - |
| L10 | Absorption et devenir des nutriments | Brouillon interactif | oui | non | - | - |
| L11 | La respiration cellulaire | Brouillon interactif | oui | non | - | - |
| L12 | La fermentation | Brouillon interactif | oui | non | - | - |
| L13 | Dépenses et besoins de l’organisme | Brouillon interactif | oui | non | - | - |
| L14 | La ration alimentaire | Brouillon interactif | oui | non | - | - |
| L15 | Introduction à la géologie | Brouillon interactif | oui | non | - | - |
| L16 | La carte géologique | Brouillon interactif | oui | non | - | - |
| L17 | Géologie du Sénégal | Brouillon interactif | oui | non | - | - |
| L18 | Les grands types de roches et leur cycle | Brouillon interactif | oui | non | - | - |
| L19 | Roches magmatiques : granite et basalte | Brouillon interactif | oui | non | - | - |
| L20 | Roches sédimentaires et résiduelles | Brouillon interactif | oui | non | - | - |
| L21 | Roches métamorphiques | Brouillon interactif | oui | non | - | - |
| L22 | Principes et méthodes de datation | Brouillon interactif | oui | non | - | - |
| L23 | Reconstitution des milieux anciens | Brouillon interactif | oui | non | - | - |
| L24 | Structure interne du globe | Brouillon interactif | oui | non | - | - |
| L25 | La tectonique des plaques | Brouillon interactif | oui | non | - | - |
| L26 | Séismes, volcans et montagnes | Brouillon interactif | oui | non | - | - |
| L27 | Ressources minérales et énergétiques | Brouillon interactif | oui | non | - | - |
| L28 | Exploitation et gestion des ressources | Brouillon interactif | oui | non | - | - |

### Mathématiques, Tle S1 (`maths-tle-s1`)

Source : Programmes de mathématiques, Terminales S1-S3, S2-S4 et L (2006). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| NC | Nombres complexes | À venir | non | non | - | - |
| SYS | Systèmes d’équations linéaires | À venir | non | non | - | - |
| ARI | Arithmétique : entiers, congruences, systèmes de numération | À venir | non | non | - | - |
| SUI | Suites numériques | À venir | non | non | - | - |
| FON | Fonctions numériques | À venir | non | non | - | - |
| INT | Calcul intégral | À venir | non | non | - | - |
| EQD | Équations différentielles | À venir | non | non | - | - |
| GP | Géométrie plane | À venir | non | non | - | - |
| GE | Géométrie dans l’espace (produit mixte) | À venir | non | non | - | - |
| CP | Courbes planes, courbes paramétrées | À venir | non | non | - | - |
| PRO | Probabilités | À venir | non | non | - | - |

### Physique-Chimie, Tle S1 et Tle S2 (`pc-tle-s`)

Source : Programme de sciences physiques, Terminales S1-S2 et L2. Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| P1 | Cinématique du point | À venir | non | non | - | - |
| P2 | Bases de la dynamique | À venir | non | non | - | - |
| P3 | Applications des bases de la dynamique | À venir | non | non | - | - |
| P4 | Gravitation universelle | À venir | non | non | - | - |
| P5 | Généralités sur les champs magnétiques, champs magnétiques des courants | À venir | non | non | - | - |
| P6 | Mouvement d’une particule chargée dans un champ magnétique uniforme | À venir | non | non | - | - |
| P7 | Loi de Laplace | À venir | non | non | - | - |
| P8 | Induction magnétique, étude d’un dipôle (R, L) | À venir | non | non | - | - |
| P9 | Étude du dipôle (R, C) | À venir | non | non | - | - |
| P10 | Oscillations électriques libres et oscillations électriques forcées | À venir | non | non | - | - |
| P11 | Oscillations mécaniques libres | À venir | non | non | - | - |
| P12 | Interférences lumineuses | À venir | non | non | - | - |
| P13 | Effet photoélectrique : mise en évidence et interprétation | À venir | non | non | - | - |
| P14 | Niveaux d’énergie de l’atome | À venir | non | non | - | - |
| P15 | Réactions nucléaires | À venir | non | non | - | - |
| C1 | Alcools | À venir | non | non | - | - |
| C2 | Amines | À venir | non | non | - | - |
| C3 | Acides carboxyliques et dérivés | À venir | non | non | - | - |
| C4 | Cinétique chimique | À venir | non | non | - | - |
| C5 | Autoprotolyse de l’eau, pH d’une solution aqueuse, indicateurs colorés | À venir | non | non | - | - |
| C6 | Acide fort, base forte, réaction entre acide fort et base forte, dosage | À venir | non | non | - | - |
| C7 | Acides et bases faibles, couples acide-base, constante d’acidité, classification | À venir | non | non | - | - |
| C8 | Réaction acide faible / base forte (et inversement), effet tampon, dosage | À venir | non | non | - | - |
| C9 | Acides α-aminés (éléments de stéréochimie) | À venir | non | non | - | - |

### SVT, Tle S1 (`svt-tle-s1`)

Source : Programmes de SVT, Terminales L2, S1 et S2. Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Organisation de l’encéphale | À venir | non | non | - | - |
| L2 | Organisation de la moelle épinière | À venir | non | non | - | - |
| L3 | Structure du tissu nerveux vu au microscope | À venir | non | non | - | - |
| L4 | Propriétés du tissu nerveux | À venir | non | non | - | - |
| L5 | Phénomènes électriques en rapport avec l’influx nerveux | À venir | non | non | - | - |
| L6 | Conduction de l’influx nerveux | À venir | non | non | - | - |
| L7 | Transmission de l’influx nerveux | À venir | non | non | - | - |
| L8 | Structure du muscle strié squelettique | À venir | non | non | - | - |
| L9 | Différents aspects du fonctionnement du muscle squelettique | À venir | non | non | - | - |
| L10 | Régulation de la pression artérielle | À venir | non | non | - | - |
| L11 | Régulation de la glycémie | À venir | non | non | - | - |
| L12 | Système immunitaire | À venir | non | non | - | - |
| L13 | Réponse immunitaire | À venir | non | non | - | - |
| L14 | Exemple de dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida | À venir | non | non | - | - |
| L15 | Gamétogenèse | À venir | non | non | - | - |
| L16 | Fécondation | À venir | non | non | - | - |
| L17 | Régulation du fonctionnement des appareils reproducteurs | À venir | non | non | - | - |
| L18 | Lois statistiques de la transmission des caractères héréditaires | À venir | non | non | - | - |
| L19 | Hérédité chez l’espèce humaine | À venir | non | non | - | - |

### Mathématiques, Tle S2 (`maths-tle-s2`)

Source : Programmes de mathématiques, Terminales S1-S3, S2-S4 et L (2006). Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| FON | Fonctions : rappels et compléments, dérivées et primitives, fonctions usuelles | À venir | non | non | - | - |
| SUI | Suites numériques | À venir | non | non | - | - |
| INT | Calcul intégral | À venir | non | non | - | - |
| EQD | Équations différentielles linéaires | À venir | non | non | - | - |
| STA | Statistiques | À venir | non | non | - | - |
| PRO | Probabilités | À venir | non | non | - | - |
| NC | Nombres complexes | À venir | non | non | - | - |

### SVT, Tle S2 (`svt-tle-s2`)

Source : Programmes de SVT, Terminales L2, S1 et S2. Confiance : officiel.

| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |
|---|---|---|---|---|---|---|
| L1 | Organisation de l’encéphale | À venir | non | non | - | - |
| L2 | Organisation de la moelle épinière | À venir | non | non | - | - |
| L3 | Structure du tissu nerveux vu au microscope | À venir | non | non | - | - |
| L4 | Propriétés du tissu nerveux | À venir | non | non | - | - |
| L5 | Phénomènes électriques en rapport avec l’influx nerveux | À venir | non | non | - | - |
| L6 | Conduction de l’influx nerveux | À venir | non | non | - | - |
| L7 | Notion de synapse | À venir | non | non | - | - |
| L8 | Mouvements involontaires ou réflexes | À venir | non | non | - | - |
| L9 | Mouvements volontaires ou spontanés | À venir | non | non | - | - |
| L10 | Structure du muscle strié squelettique | À venir | non | non | - | - |
| L11 | Différents aspects du fonctionnement du muscle squelettique | À venir | non | non | - | - |
| L12 | Automatisme cardiaque | À venir | non | non | - | - |
| L13 | Activité cardiaque et pression artérielle | À venir | non | non | - | - |
| L14 | Composition et rôles du milieu intérieur | À venir | non | non | - | - |
| L15 | Régulation de la constance du milieu intérieur ou homéostasie | À venir | non | non | - | - |
| L16 | Régulation de la glycémie | À venir | non | non | - | - |
| L17 | Système immunitaire | À venir | non | non | - | - |
| L18 | Réponse immunitaire | À venir | non | non | - | - |
| L19 | Exemple de dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida | À venir | non | non | - | - |
| L20 | Aides à la réponse immunitaire | À venir | non | non | - | - |
| L21 | Organes reproducteurs, gamètes et gamétogenèse | À venir | non | non | - | - |
| L22 | Fécondation et problèmes liés à la fécondation | À venir | non | non | - | - |
| L23 | Régulation du fonctionnement des appareils reproducteurs | À venir | non | non | - | - |
| L24 | Gestation et accouchement | À venir | non | non | - | - |
| L25 | Lactation | À venir | non | non | - | - |
| L26 | Quelques méthodes contraceptives | À venir | non | non | - | - |
| L27 | Reproduction des spermaphytes | À venir | non | non | - | - |
| L28 | Lois statistiques de la transmission des caractères héréditaires | À venir | non | non | - | - |
| L29 | Hérédité chez l’espèce humaine | À venir | non | non | - | - |
| L30 | Biotechnologies | À venir | non | non | - | - |
