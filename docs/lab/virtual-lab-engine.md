# SymLab Virtual Lab Engine

Moteur générique du laboratoire virtuel (directive du 2026-12-09). Une **expérience** = un modèle
scientifique + un protocole + un matériel + une fiche de TP, toujours **rattachée à un chapitre du cours**.

## Organisation (`src/lab-engine/`)
- `core/` : types, sessions (état Zustand, modes GUIDÉ / LIBRE / DÉFI), protocole et progression,
  tableau de mesures, graphes et modélisation, évaluation, rapport de TP en 20 rubriques,
  stockage hors ligne (localStorage, préfixe `symlab.labo.v1`), versions.
- `equipement/catalogue.ts` : fiches du matériel (rôle, mode d'emploi, précautions, sources).
- `models/<modèle>/` : modèle scientifique pur (sans React ni Three.js), testé en unitaire.
- `experiences/<id>.ts` : protocole, défis, questions, matériel autorisé, lien vers le chapitre.
- `web/kits/` : un kit d'interface par moteur (paillasse, boîte à matériel, réglages, mesures, schéma) ;
  le cadre commun `web/LaboExperience.jsx` ne connaît que l'interface du kit.
- `web/` : interface (paillasse 3D React Three Fiber, vue 2D SVG, panneaux mesures, réglages,
  graphique ECharts, guide, analyse), fiche de TP imprimable, « Mes expériences et rapports ».

## Pages
- `/laboratoire/experiences/<id>` : la paillasse ; `/laboratoire/experiences/<id>/fiche` : la fiche de TP ;
  `/laboratoire/mes-experiences` : sessions et rapports enregistrés sur l'appareil.
- Le chapitre lié (ex. `/bibliotheque/3e/physique-chimie/p6-resistance-electrique`) mène à l'expérience
  et l'expérience revient au chapitre.

## Règles
- Aucune mesure pré-programmée : tout vient du modèle et du montage de l'élève.
- Statut affiché : « Brouillon · à vérifier scientifiquement » tant qu'aucun enseignant n'a validé.
- Sans WebGL ou en mode économie de données : vue 2D d'office.
- Tests : `tests/unit/labo-circuit.test.ts` (modèle), `tests/e2e/labo-virtuel.spec.js` (manipulations
  sur téléphone et ordinateur).

## Expériences
| id | Classe | Chapitre | Modèle | Statut |
|---|---|---|---|---|
| `loi-ohm-3e` | 3e | PC P6 Résistance électrique | circuit-electrique 1.0.0 | brouillon |
| `perpendiculaires-6e` | 6e | Maths G3 Droites perpendiculaires et parallèles | constructions-geometriques 1.0.0 | brouillon |
| `inventaire-milieu-6e` | 6e | SVT L1 Les composantes de l’environnement | inventaire-milieu 1.0.0 | brouillon |
| `boite-choix-6e` | 6e | SVT L2 Classification et répartition des êtres vivants | boite-choix 1.0.0 | brouillon |
| `reseau-alimentaire-6e` | 6e | SVT L3 Les relations dans l’environnement | reseau-alimentaire 1.0.0 | brouillon |
| `bacs-culture-6e` | 6e | SVT L5 Amélioration de la production d’aliments | bacs-culture 2.0.0 (mini-ferme) | brouillon |
| `membres-deplacement-6e` | 6e | SVT L6 Déplacement chez les animaux | membres-animaux 2.0.0 (cheval, pigeon, tilapia) | brouillon |
| `anatomie-animale-6e` | 6e | SVT L6 Déplacement chez les animaux | anatomie-animale 1.0.0 (cheval, poule, pigeon, tilapia, grenouille) | brouillon |
| `cellules-microscope-6e` | 6e | SVT L7 Cellule et division cellulaire | microscope-optique 1.0.0 | brouillon |
| `germination-6e` | 6e | SVT L8 Comment obtenir une nouvelle plante | germination 2.0.0 | brouillon |
| `paludisme-quartier-6e` | 6e | SVT L9 Le paludisme | quartier-sante 2.0.0 | brouillon |
| `ascaridiase-quartier-6e` | 6e | SVT L10 L’ascaridiase | quartier-sante 2.0.0 | brouillon |
| `cholera-quartier-6e` | 6e | SVT L11 Le choléra | quartier-sante 2.0.0 | brouillon |
| `erosion-paysage-6e` | 6e | SVT L12 Éléments et diversité des paysages | maquette-erosion 2.0.0 | brouillon |
| `amidon-feuille-6e` | 6e | SVT L4 Production d’aliments par les végétaux chlorophylliens | amidon-feuille 1.0.0 | brouillon |
| `cercle-6e` | 6e | Maths G2 Le cercle | constructions-geometriques 1.1.0 | brouillon |
| `symetrie-6e` | 6e | Maths G4 Symétrie orthogonale | constructions-geometriques 1.1.0 | brouillon |
| `angles-6e` | 6e | Maths G5 Angles | constructions-geometriques 1.1.0 | brouillon |
| `polygones-6e` | 6e | Maths G6 Polygones | constructions-geometriques 1.1.0 | brouillon |
| `alignement-6e` | 6e | Maths G1 Introduction à la géométrie | constructions-geometriques 1.1.0 | brouillon |
| `pave-droit-6e` | 6e | Maths G8 Géométrie dans l’espace | pave-droit 1.0.0 | brouillon |
| `aires-6e` | 6e | Maths G7 Aires | aires-quadrillage 1.0.0 | brouillon |
| `symetrie-centrale-5e` | 5e | Maths G1 Symétrie centrale | figures-mobiles 1.0.0 | brouillon |
| `parallelogramme-5e` | 5e | Maths G3 Parallélogramme | figures-mobiles 1.0.0 | brouillon |
| `triangles-5e` | 5e | Maths G4 Triangles | figures-mobiles 1.0.0 | brouillon |
| `trapeze-5e` | 5e | Maths G5 Trapèze | figures-mobiles 1.0.0 | brouillon |
| `rectangle-5e` | 5e | Maths G6 Rectangle | figures-mobiles 1.0.0 | brouillon |
| `losange-5e` | 5e | Maths G7 Losange | figures-mobiles 1.0.0 | brouillon |
| `carre-5e` | 5e | Maths G8 Carré | figures-mobiles 1.0.0 | brouillon |
| `angles-5e` | 5e | Maths G2 Angles | angles-droites 1.0.0 | brouillon |
| `prisme-droit-5e` | 5e | Maths G9 Géométrie dans l’espace | prisme-droit 1.0.0 | brouillon |
| `puissances-grandeurs-5e` | 5e | Maths A1 Puissances dans D | puissances-grandeurs 1.0.0 | brouillon |
| `globe-6e` | 6e | Maths G9 Repérage sur la sphère | globe-terrestre 1.0.0 | brouillon |
| `decimaux-6e` | 6e | Maths A1 Nombres décimaux | blocs-decimaux 1.0.0 | brouillon |
| `addition-decimaux-6e` | 6e | Maths A2 Addition | blocs-decimaux 1.0.0 | brouillon |
| `soustraction-decimaux-6e` | 6e | Maths A3 Soustraction | blocs-decimaux 1.0.0 | brouillon |
| `rangement-decimaux-6e` | 6e | Maths A4 Rangement des décimaux | droite-graduee 1.0.0 | brouillon |
| `multiplication-decimaux-6e` | 6e | Maths A5 Multiplication | rectangle-produit 1.0.0 | brouillon |
| `division-decimaux-6e` | 6e | Maths A6 Division | partage-decimal 1.0.0 | brouillon |
| `organisation-calcul-6e` | 6e | Maths A7 Organisation d’un calcul | arbre-calcul 1.0.0 | brouillon |
| `proportionnalite-6e` | 6e | Maths A8 Proportionnalité | remplissage-bidon 1.0.0 | brouillon |
| `relatifs-6e` | 6e | Maths A9 Nombres décimaux relatifs | droite-graduee 1.0.0 | brouillon |
| `repere-plan-6e` | 6e | Maths A10 Repérage sur la droite et le plan | repere-plan 1.0.0 | brouillon |
| `puissances-5e` | 5e | Maths A1 Puissances dans D | arbre-calcul 1.1.0 | brouillon |
| `diviseurs-5e` | 5e | Maths A2 Multiples et diviseurs | jetons-diviseurs 2.0.0 | brouillon |
| `fractions-5e` | 5e | Maths A3 Fractions | bandes-fractions 2.0.0 | brouillon |
| `trajet-echelle-5e` | 5e | Maths A4 Proportionnalité | trajet-echelle 2.0.0 | brouillon |
| `sauts-relatifs-5e` | 5e | Maths A5 Nombres décimaux relatifs | sauts-relatifs 2.0.0 | brouillon |
| `graphique-carre-5e` | 5e | Maths A6 Représentation graphique | tableau-graphique 2.0.0 | brouillon |
| `cadre-de-vie-5e` | 5e | SVT L1 Le cadre de vie | cadre-de-vie 1.0.0 | brouillon |
| `bassin-versant-5e` | 5e | SVT L2 | bassin-versant 1.0.0 | brouillon |
| `regimes-alimentaires-5e` | 5e | SVT L3 | regimes-alimentaires 1.0.0 | brouillon |
| `besoins-organisme-5e` | 5e | SVT L4 | nutrition 1.0.0 | brouillon |
| `respiration-animaux-5e` | 5e | L5 Respiration chez les animaux | respiration-animale 1.0.0 | brouillon |
| `reproduction-animaux-5e` | 5e | SVT 5e L6 La reproduction chez les animaux | reproduction-animale 1.0.0 | brouillon |
| `reproduction-fleurs-5e` | 5e | SVT, leçon 7 (plantes à fleurs) | reproduction-fleur 1.0.0 | brouillon |
| `cycle-fougere-5e` | 5e | Leçon 8 · Plantes sans fleurs | cycle-fougere 1.0.0 | brouillon |
| `sols-5e` | 5e | L9 Les sols | diversite-sols 1.0.0 | brouillon |
| `genese-sol-5e` | 5e | SVT 5e, L10 | genese-sol 1.0.0 | brouillon |
| `roches-sedimentaires-5e` | 5e | SVT L11 Origine des roches sédimentaires | roches-sedimentaires 1.0.0 | brouillon |
| `carriere-5e` | 5e | SVT 5e L12 | carriere-calcaire 1.0.0 | brouillon |
| `rationnels-fleuve-4e` | 4e | Maths A1 Nombres rationnels | echelle-rationnels 1.0.0 | brouillon |
| `carreleur-algebre-4e` | 4e | Maths A2 Calcul algébrique | carreaux-algebriques 1.0.0 | brouillon |
| `balance-equations-4e` | 4e | Maths A3 Équations à une inconnue | balance-equations 1.0.0 | brouillon |
| `pirogue-inequations-4e` | 4e | Maths A4 Inéquations et systèmes | inequations-chargement 1.0.0 | brouillon |
| `pompe-lineaire-4e` | 4e | Maths A5 Applications linéaires | application-lineaire 1.0.0 | brouillon |
| `enquete-statistique-4e` | 4e | Maths A6 Statistique | enquete-statistique 1.0.0 | brouillon |
| `terrain-distances-4e` | 4e | Maths G1 Distance | distances-terrain 1.0.0 | brouillon |
| `droites-milieux-4e` | 4e | Maths G2 Droites des milieux | droites-milieux 1.0.0 | brouillon |
| `droites-remarquables-4e` | 4e | Maths G3 Droites remarquables | droites-remarquables 1.0.0 | brouillon |
| `triangle-rectangle-4e` | 4e | Maths G4 Triangle rectangle | triangle-rectangle 1.0.0 | brouillon |
| `translations-vecteurs-4e` | 4e | Maths G5 Translations et vecteurs | translations-vecteurs 1.0.0 | brouillon |
| `projection-orthogonale-4e` | 4e | Maths G6 Projection orthogonale | projection-orthogonale 1.0.0 | brouillon |
| `rotations-polygones-4e` | 4e | Maths G7 Rotations et polygones réguliers | rotations-polygones 1.0.0 | brouillon |
| `geometrie-espace-4e` | 4e | Maths G8 Géométrie dans l'espace | geometrie-espace 1.0.0 | brouillon |
| `changements-etat-4e` | 4e | PC P1 · Introduction aux sciences physiques | changements-etat 1.0.0 | brouillon |
| `metrologie-4e` | 4e | P2 · Grandeurs physiques et mesures | metrologie 1.0.0 | brouillon |
| `masse-volumique-4e` | 4e | P3 · Masse, masse volumique et densité | masse-volumique 1.0.0 | brouillon |
| `poids-dynamometre-4e` | 4e | P4 · Poids, relation entre poids et masse | poids-masse 1.0.0 | brouillon |
| `circuit-courant-4e` | 4e | P5 Introduction à l’électricité | circuit-simple 1.0.0 | brouillon |
| `sources-lumiere-4e` | 4e | PC 4e, P6 | sources-lumiere 1.0.0 | brouillon |
| `propagation-ombres-4e` | 4e | PC 4e, P7 | propagation-ombres 1.0.0 | brouillon |
| `reflexion-refraction-4e` | 4e | PC 4e, P8 | reflexion-refraction 1.0.0 | brouillon |
| `separation-melanges-4e` | 4e | PC 4e, C1 | separation-melanges 1.0.0 | brouillon |
| `structure-matiere-4e` | 4e | PC 4e, C2 | structure-matiere 1.0.0 | brouillon |
| `mole-4e` | 4e | PC 4e, C3 | mole 1.0.0 | brouillon |
| `reaction-chimique-4e` | 4e | PC 4e, C4 | reaction-chimique 1.0.0 | brouillon |
| `ressources-naturelles-4e` | 4e | SVT 4e, L1 | ressources-naturelles 1.0.0 | brouillon |
| `digestion-absorption-4e` | 4e | SVT 4e, L2 | digestion-absorption 1.0.0 | brouillon |
| `sang-composition-4e` | 4e | SVT 4e, L3 | sang-composition 1.0.0 | brouillon |
| `circulation-sang-4e` | 4e | SVT 4e, L4 | circulation-sang 1.0.0 | brouillon |
| `pression-arterielle-4e` | 4e | SVT 4e, L5 | pression-arterielle 1.0.0 | brouillon |
| `puberte-organes-4e` | 4e | SVT 4e, L6 | puberte 1.0.0 | brouillon |
| `fecondation-naissance-4e` | 4e | SVT 4e, L7 | grossesse 1.0.0 | brouillon |
| `eviter-grossesse-4e` | 4e | SVT 4e, L8 | contraception 1.0.0 | brouillon |
| `heredite-4e` | 4e | SVT 4e, L9 | heredite 1.0.0 | brouillon |
| `contamination-microbes-4e` | 4e | SVT 4e, L10 | microbes 1.0.0 | brouillon |
| `volcanisme-4e` | 4e | SVT 4e, L11 | volcan 1.0.0 | brouillon |
| `roches-magmatiques-4e` | 4e | SVT 4e, L12 | magma 1.0.0 | brouillon |
| `seismes-globe-4e` | 4e | SVT 4e, L13 | seisme 1.0.0 | brouillon |
| `potager-racine-3e` | 3e | A1 Racine carrée | racine-carree 1.0.0 | brouillon |
| `route-solutions-3e` | 3e | Maths A2, équations et inéquations | route-solutions 1.0.0 | brouillon |
| `commandes-marche-3e` | 3e | Maths A3, systèmes d’équations | commandes-marche 1.0.0 | brouillon |
| `jardin-contraintes-3e` | 3e | Maths A4, inéquations à deux inconnues | jardin-contraintes 1.0.0 | brouillon |
| `pesee-mangues-3e` | 3e | maths-3e:A5 | mangues-calibre 1.0.0 | brouillon |
| `chateau-eau-3e` | 3e | maths-3e:A6 | chateau-eau 1.0.0 | brouillon |
| `thales-terrain-3e` | 3e | maths-3e:G1 | thales-terrain 1.0.0 | brouillon |
| `angle-inscrit` | 3e | maths-3e:G2 | angle-inscrit 1.0.0 | brouillon |
| `trigonometrie-terrain` | 3e | maths-3e:G3 | trigonometrie-terrain 1.0.0 | brouillon |
| `cone-pyramide` | 3e | maths-3e:G4 | cone-pyramide 1.0.0 | brouillon |
| `drone-vecteurs-3e` | 3e | maths-3e:G5 | vecteurs-deplacements 1.0.0 | brouillon |
| `fouilles-reperage-3e` | 3e | maths-3e:G6 | reperage-plan 1.0.0 | brouillon |
| `pagne-pochoir-3e` | 3e | maths-3e:G7 | transformations-plan 1.0.0 | brouillon |
| `banc-lentilles-3e` | 3e | pc-3e:P1 | lentilles-minces 1.0.0 | brouillon |
| `prisme-couleurs-3e` | 3e | pc-3e:P2 | dispersion-lumiere 1.0.0 | brouillon |
| `forces-equilibre-3e` | 3e | pc-3e:P3 | forces-equilibre 1.0.0 | brouillon |
| `travail-puissance-3e` | 3e | pc-3e:P4 | travail-puissance 1.0.0 | brouillon |
| `electrisation-3e` | 3e | pc-3e:P5 | electrisation-courant 1.0.0 | brouillon |
| `energie-rendement-3e` | 3e | pc-3e:P7 | energie-rendement 1.0.0 | brouillon |
| `solutions-aqueuses-3e` | 3e | pc-3e:C1 | solutions-aqueuses 1.0.0 | brouillon |
| `acides-bases-3e` | 3e | pc-3e:C2 | acides-bases 1.0.0 | brouillon |
| `metaux-usuels-3e` | 3e | pc-3e:C3 | metaux-usuels 1.0.0 | brouillon |
| `hydrocarbures-3e` | 3e | pc-3e:C4 | hydrocarbures 1.0.0 | brouillon |
| `systeme-nerveux-3e` | 3e | svt-3e:L1 | nerveux 1.0.0 | brouillon |
| `vision-3e` | 3e | svt-3e:L2 | vision 1.0.0 | brouillon |
| `plaques-3e` | 3e | svt-3e:L12 | plaques 1.0.0 | brouillon |
| `metamorphisme-3e` | 3e | svt-3e:L13 | metamorphisme 1.0.0 | brouillon |
| `cycle-roches-3e` | 3e | svt-3e:L14 | cycle-roches 1.0.0 | brouillon |
| `chronologie-3e` | 3e | svt-3e:L15 | chronologie-roches 1.0.0 | brouillon |
| `fermentation-3e` | 3e | svt-3e:L5 | fermentation-levures 1.0.0 | brouillon |
| `rein-3e` | 3e | svt-3e:L6 | epuration-rein 1.0.0 | brouillon |
| `immunite-3e` | 3e | svt-3e:L7 | reponse-immunitaire 1.0.0 | brouillon |
| `systeme-immunitaire-3e` | 3e | svt-3e:L8 | systeme-immunitaire 1.0.0 | brouillon |
| `groupes-sanguins-3e` | 3e | svt-3e:L9 | groupes-sanguins 1.0.0 | brouillon |
| `aide-immunite-3e` | 3e | svt-3e:L10 | aide-immunite 1.0.0 | brouillon |
| `vih-immunite-3e` | 3e | svt-3e:L11 | vih-immunite 1.0.0 | brouillon |
| `energie-effort-3e` | 3e | svt-3e:L4 | energie-effort 1.0.0 | brouillon |

Ajouter une expérience : écrire le modèle (ou réutiliser un modèle existant) et ses tests, le fichier
`experiences/<id>.ts`, l'enregistrer dans `experiences/index.ts`, puis citer l'id dans le contenu du chapitre.

## Performances sur téléphones modestes (2026-12-23)
- **Kits à la demande** : `web/kits/index.js` donne `chargerKit(moteur)` ; un atelier ne télécharge plus le code des autres.
- **Trois paliers** dans `svt3d/Ambiance.jsx` : `haute` (ordinateur), `basse` (téléphone, processeur ou mémoire
  modestes, ou images trop lentes), puis économie si la qualité basse passe sous 26 images par seconde (moins de pixels,
  ombres redessinées une image sur huit). En `basse`, les ombres sont redessinées une image sur trois.
- **Qualité imposée** pour les essais et captures : `localStorage['symlab:qualite'] = 'haute' | 'basse'`.
- **Feuillage et animaux** : folioles simplifiées et maillages `-leger` en `basse` (voir `sculpture-animaux.md`).
- Triangles dessinés par image, ombres comprises, format téléphone (avant → après, image la plus lourde) :
  milieu 2,45 M → 0,54 M ; collection 1,22 M → 0,31 M ; réseau 2,80 M → 0,88 M ; mini-ferme 2,04 M → 0,49 M ;
  déplacements 1,90 M → 0,37 M ; paludisme 2,74 M → 0,80 M ; choléra 2,73 M → 0,79 M ; boîte à choix 0,56 M → 0,09 M.
- Mesures faites sur un navigateur sans carte graphique, processeur ralenti quatre fois : **reste à essayer sur de vrais
  téléphones modestes**.
