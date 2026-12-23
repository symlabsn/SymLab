# Modèle « quartier et santé » (`quartier-sante` v2.0.0)

Expériences reliées : `paludisme-quartier-6e` (L9), `ascaridiase-quartier-6e` (L10), `cholera-quartier-6e` (L11),
SVT 6e. Statut : brouillon, **à relire par un professeur de SVT**.

## État
Maladie ; mesures de prévention installées **lieu par lieu** (`poses` : rangs des maisons, des gîtes ou du poste
de santé équipés ; verrouillées une fois le temps lancé) ; jour ; tirage ; chaîne de transmission ; poste
d'observation. Quartier fictif : 12 maisons de 5 habitants (sain, malade, guéri).

## Règles (individu par individu, tirage reproductible)
Les mécanismes suivent le cours ; **tous les nombres sont illustratifs, ce ne sont pas des données de santé**.
- Paludisme (56 jours) : 4 malades au départ ; incubation 10 jours ; maladie 14 jours (3 avec soins rapides) ;
  risque quotidien 0,2 × (gîtes/10) × (malades/60), × 0,3 pour les habitants d'une maison
  équipée de moustiquaires ; 10 gîtes, dont 8 que l'on peut vider (les deux mares restent).
- Ascaridiase (84 jours) : 10 porteurs ; chaque porteur dépose des œufs (×0,1 avec latrines) qui deviennent
  infestants 21 jours plus tard et disparaissent de 2 % par jour ; risque 0,0003 × œufs mûrs, ×0,3 (mains),
  ×0,5 (légumes) ; déparasitage : tous les porteurs guéris au jour 28, mais réinfestation possible.
- Choléra (28 jours) : 2 malades ; incubation 2 jours, maladie 5 jours ; souillure de l'eau
  W ← 0,6 W + malades (×0,35 avec latrines) ; risque 0,004 × W, ×0,05 (eau traitée), ×0,6 (mains).
- Contrôles (tirage 1, cas au dernier jour) : paludisme sans mesure 51, toutes 4 ; ascaridiase sans mesure 58,
  latrines 21, déparasitage seul 67 ; choléra sans mesure 58, eau traitée 2.

Une mesure installée dans une partie des maisons ne protège que leurs habitants (moustiquaires, mains, légumes,
eau traitée) ou ne réduit que leurs rejets (latrines). Installée partout, elle redonne les résultats de la v1.

## Chaîne de transmission (`chaine.ts`)
Cinq étapes en boucle par maladie, quatre barrières, chacune reliée aux étapes qu'elle empêche. « Étape suivante »
s'arrête dès qu'une barrière coupe l'étape où l'on est ou la suivante. Le cycle est ensuite à remettre dans l'ordre.

## Seau d'eau oublié (`atelier.ts`, L9)
24 œufs au jour 0, larves à partir du jour 2, nymphes au jour 8, adultes au jour 10 (cycle d'une dizaine de jours,
comme dans le cours) ; pertes naturelles : 12 adultes. Couvert ou vidé avant le jour 10 : aucun envol. Effectifs
illustratifs.

## Œuf d'ascaris dans le sol (`atelier.ts`, L10)
Trois réglages choisis au départ : humide ou sec, chaud ou frais, ombre ou soleil. Maturation en 21 jours (sol humide,
chaud, ombragé) ou 42 jours (sol frais) ; dans un sol sec ou en plein soleil, l'œuf ne mûrit pas et se flétrit.
Stades montrés : une cellule, divisions, larve enroulée, œuf infestant. Six organes à nommer sur le corps transparent.

## Eau à traiter (`atelier.ts`, L11)
Trois eaux (marigot trouble, puits ouvert presque clair, robinet), trois traitements, dans l'ordre choisi par l'élève :
- filtre : trouble × 0,12, vibrions × 0,6 ;
- javel : tue tous les vibrions si l'eau est assez claire (trouble ≤ 0,4), sinon en laisse 30 % ;
- ébullition : tue tous les vibrions, sans rendre l'eau claire.
« Potable » dans l'atelier : claire (trouble ≤ 0,2) et sans vibrion vivant. Le nombre de vibrions ne s'affiche qu'après
passage au microscope ; l'élève peut donner son avis avant. Coefficients et effectifs illustratifs.

## Stations 3D
- **Quartier** : maisons dont le toit s'ouvre, familles sculptées, point d'eau stagnante à vider, poste de santé,
  nuit avec moustiques agrandis. Repère orange : malade ; vert : guéri. Les malades sont montrés au repos.
- **Chaîne** (L9) : personne malade, anophèle agrandi, personne saine ; loupes sur le sang et le foie.
- **Chaîne** (L10) : coin souillé ou latrines, potager, repas, corps transparent où la larve suit son trajet
  (intestin, sang, foie, cœur, poumons, gorge, intestin). Représentation sobre : aucune scène de défécation.
- **Dans le sol** (L10) : bloc de terre très agrandi avec un œuf ouvert, corps transparent, femelle (25 cm) et mâle
  (17 cm) en vraie grandeur devant une règle.
- **Chaîne** (L11) : malade alité, coin souillé ou latrines, rigole de pluie vers le puits, verre d'eau, corps
  transparent où l'eau descend vers l'intestin ; loupes avec vibrions vivants (bleus, nageurs) ou morts (gris, immobiles).
- **Eau à traiter** (L11) : réserves d'eau, filtre à sable, plaque chauffante, eau de Javel et minuteur, microscope,
  vibrion géant.
- **Eau stagnante** (L9) : seau en coupe agrandi 50 fois et anophèle femelle dont on touche les parties.

## Fichiers
`src/lab-engine/models/quartier/{modele,moteur,chaine,atelier}.ts`, `src/lab-engine/experiences/sante-6e.ts`,
`src/lab-engine/web/quartier/*`, `src/lab-engine/web/kits/quartier.jsx`.
Tests : `tests/unit/labo-quartier.test.ts`, `tests/e2e/labo-sante.spec.js`.
