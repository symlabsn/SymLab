/**
 * Matériel des ateliers de SVT 5e, une ligne par objet, regroupé par atelier (dossier de la vue).
 * Ajouté au catalogue général dans catalogue.ts.
 */
import type { Equipement } from './catalogue';

/** id, nom, nom court, description, fonction, limites, mode d'emploi. */
type Ligne = [string, string, string, string, string, string, string[]];
const GROUPES: { dossier: string; modele: string; categorie: string; lignes: Ligne[] }[] = [
  {
    dossier: 'cadre',
    modele: 'cadre-de-vie',
    categorie: 'SVT · cadre de vie',
    lignes: [
      ['maquettes-cadre', 'Maquettes des trois milieux', 'Maquettes', 'Un quartier de ville avec une zone basse, un village avec ses champs, une forêt autour d’une mare.', 'Observer et comparer un milieu urbain, un milieu rural et un milieu naturel.', 'Lieux inventés ; une unité de la maquette vaut environ 8 m.', ['Change de lieu avec les boutons Ville, Village et Forêt.', '« Au sol » te place à hauteur des habitants, « Vu du ciel » donne le plan.']],
      ['grille-cadre', 'Grille d’observation', 'Grille', 'Huit critères : propreté, eau potable, évacuation des eaux, végétation, air, calme, école et santé, vie sauvage.', 'Juger un cadre de vie avec les mêmes règles partout.', 'Trois niveaux : bon, moyen, mauvais ; les limites sont écrites sous chaque critère.', ['Touche une épingle, lis la valeur et la règle, puis choisis le niveau.', 'La flèche passe au critère suivant.']],
      ['boite-amenagements', 'Boîte d’aménagements', 'Aménager', 'Collecte des ordures, borne-fontaine, canal, école et poste de santé, route, plantations ; et deux dégradations : dépôt d’ordures, coupe de bois.', 'Changer un lieu et observer les conséquences.', 'Chaque élément se pose ou se retire ; trois plantations de six arbres au plus par lieu.', ['Pose un seul élément à la fois pour voir son effet.', 'Les effets se voient surtout quand les mois passent.']],
      ['calendrier-cadre', 'Calendrier et pluviomètre', 'Calendrier', 'Calendrier qui commence en mai, avec la hauteur de pluie de chaque mois.', 'Suivre un lieu pendant la saison sèche et l’hivernage.', 'Trois ans au plus ; pluies d’exemple, de juin à octobre.', ['« Un mois passe » avance d’un mois.', '« Aller en août » mène au cœur de l’hivernage.']],
    ],
  },
  {
    dossier: 'bassin',
    modele: 'bassin-versant',
    categorie: 'SVT · pollutions',
    lignes: [
      ['maquette-bassin', 'Bassin versant virtuel', 'Bassin versant', 'Une rivière de 20 km, des collines à la lagune : champ, village, quartier, atelier de batteries, dépôt sauvage, école.', 'Suivre un polluant de sa source jusqu’aux milieux qui le reçoivent.', 'Lieu inventé ; les points colorés sont des traceurs ajoutés pour rendre visibles des polluants invisibles.', ['Touche une source pour ouvrir ou fermer son rejet.', 'Laisse passer les heures : la pollution descend avec l’eau.']],
      ['flacons-prelevement', 'Flacons de prélèvement', 'Flacons', 'Flacons propres et étiquetés, un par station.', 'Prélever l’eau à un endroit et à une heure notés.', 'Un seul échantillon à la fois sur la table.', ['Choisis une station numérotée.', '« Prélever ici » remplit le flacon et ouvre la table d’analyse.']],
      ['mallette-analyse', 'Mallette d’analyse de l’eau', 'Analyses', 'Bandelettes à nitrates, boîte de Petri, sonde à dioxygène, réactif du plomb, tamis à plastiques.', 'Mesurer cinq polluants ou signes de pollution et les comparer à des limites.', 'La boîte de Petri demande en réalité 24 heures à l’étuve.', ['Touche un matériel entouré de jaune.', 'Lis la valeur et la règle, puis dis si la limite est respectée.']],
      ['barrieres-pollution', 'Protections de la rivière', 'Protections', 'Bande de roseaux, station d’épuration, bassin et filtre, collecte et tri des ordures.', 'Retenir ou traiter un polluant avant qu’il n’atteigne l’eau ou l’air.', 'Une protection n’agit que sur sa source, et ne retient pas toujours tout.', ['Associe chaque protection à sa source.', 'Attends que l’eau propre arrive avant de prélever.']],
    ],
  },
  {
    dossier: 'regimes',
    modele: 'regimes-alimentaires',
    categorie: 'SVT · alimentation des animaux',
    lignes: [
      ['cranes-animaux', 'Bouches et crânes d’animaux', 'Bouches', 'Vache zébu, lion, Homme, poule, épervier, criquet et moustique, sculptés d’après leur anatomie. La mâchoire s’ouvre et se déplace.', 'Observer les outils de la bouche et leur mouvement.', 'Les petits animaux sont agrandis. Avec la peau transparente, on voit les dents en entier.', ['« Ouvrir la bouche », ou les curseurs de la mâchoire dans les réglages.', '« Voir le crâne » rend la peau transparente.', 'Touche un « ? » pour identifier un outil.']],
      ['aliments-varies', 'Plateau d’aliments', 'Aliments', 'Touffe d’herbe, morceau de viande, graines de mil, criquet, sang.', 'Tester ce qu’une bouche peut couper, broyer ou aspirer.', 'La taille des morceaux est calculée par une règle simple.', ['Choisis un aliment : il est présenté devant la bouche.', 'Un appui sur « Mâcher » vaut dix coups ; lis la taille des morceaux.']],
      ['maquettes-digestives', 'Maquettes du tube digestif', 'Digestion', 'Corps transparents avec œsophage, estomac ou poches, gésier, intestins.', 'Suivre une bouchée de la bouche à la sortie.', 'Les organes voisins (foie, reins) ne sont pas montrés.', ['« Avancer la bouchée » passe à l’organe suivant.', 'Touche un organe pour lire son rôle.']],
      ['piste-graduee', 'Piste graduée', 'Piste', 'Une piste de 50 m, un couloir par animal.', 'Mesurer et comparer la longueur des intestins.', 'Intestin grêle et gros intestin sont mis bout à bout.', ['Touche un animal pour dérouler son intestin.', '« Corps égaux » donne à tous les animaux la même longueur de corps.']],
      ['tableau-adaptation', 'Tableau d’adaptation', 'Tableau', 'Six animaux à relier à un régime, un outil et un mouvement.', 'Résumer les observations.', 'La couleur d’une case dit si elle est juste.', ['Ouvre les réglages et choisis dans chaque liste.', 'Une ligne juste devient verte.']],
    ],
  },
  {
    dossier: 'nutrition',
    modele: 'nutrition',
    categorie: 'SVT · besoins de l’organisme',
    lignes: [
      ['coffret-reactifs', 'Coffret de réactifs', 'Réactifs', 'Eau iodée, liqueur de Fehling, réactif du biuret, nitrate d’argent, papier filtre, plaque chauffante et neuf échantillons.', 'Reconnaître l’amidon, les sucres réducteurs, les protides, les chlorures et les lipides.', 'Un test dit si un constituant est présent, pas combien il y en a.', ['Choisis un échantillon, puis touche un flacon ou le papier.', 'Observe, compare avec l’eau distillée, puis note + ou −.']],
      ['repas-du-jour', 'Natte du repas', 'Repas', 'Dix-huit aliments courants rangés par famille, à servir dans un plat commun, pour quatre repas.', 'Composer une ration et lire ses apports.', 'Portions et compositions arrondies ; quatre portions au plus du même aliment par repas.', ['Touche un aliment pour ajouter une portion.', 'Touche ce qui est servi pour retirer une portion.']],
      ['personnages-fictifs', 'Personnages fictifs', 'Personnages', 'Modou, 12 ans ; Ibra, maçon de 32 ans ; Mame Coumba, 70 ans. Chacun a trois niveaux d’activité.', 'Comparer les besoins selon l’âge et l’activité.', 'Personnages inventés ; leurs besoins ne servent pas à juger une vraie personne.', ['Choisis un personnage et son activité.', 'Regarde les jauges changer pour le même menu.']],
      ['tableau-nutrition', 'Tableau nutritionnel', 'Tableau', 'Glucides, lipides, protides, calcium, fer, vitamines A et C pour 100 g de chaque aliment.', 'Chercher l’aliment riche en un nutriment qui manque.', 'Valeurs moyennes arrondies : elles changent avec la variété et la cuisson.', ['Ouvre les réglages du poste « Repas », puis « Tableau nutritionnel ».', 'Cherche la plus grande valeur dans la colonne du nutriment qui manque.']],
      ['loupe-organes', 'Corps transparent et loupe', 'Loupe', 'Un corps transparent et une grande loupe sur le sang, un os, la thyroïde, l’œil, les gencives, un muscle, une dent, une artère.', 'Voir ce qu’un manque ou un excès durable change dans un organe.', 'Effets accélérés et simplifiés ; ces maladies ont aussi d’autres causes.', ['Choisis un manque ou un excès, puis « Le temps passe ».', 'Choisis ensuite ce qu’il faut changer dans les repas.']],
    ],
  },
  {
    dossier: 'respiration',
    modele: 'respiration-animale',
    categorie: 'SVT · respiration des animaux',
    lignes: [
      ['animaux-transparents', 'Animaux transparents', 'Animaux', 'Enfant, pigeon, grenouille, tilapia, criquet et ver de terre, sculptés d’après leur anatomie. La peau devient transparente.', 'Suivre le dioxygène du milieu jusqu’aux organes.', 'Tous sont mis à peu près à la même taille ; les gaz, invisibles en vrai, sont dessinés par des billes.', ['Choisis un animal, puis touche les lieux du trajet dans l’ordre.', '« Peau transparente » montre l’intérieur du corps.']],
      ['fiche-respiration', 'Fiche respiration', 'Fiche', 'Une ligne par animal : milieu et organe respiratoire.', 'Noter ce que tu as observé et comparer les six animaux.', 'La grenouille respire aussi par la peau : note son organe principal, les poumons.', ['Quand le trajet est complet, choisis l’organe.', 'Le tableau des six animaux est dans l’onglet Mesures.']],
      ['compteur-souffle', 'Compteur de mouvements', 'Compteur', 'Un chronomètre de 15 secondes et une touche « + 1 ».', 'Mesurer le rythme des mouvements respiratoires.', 'Le ver de terre ne fait aucun mouvement visible pour respirer.', ['Lance le chronomètre, puis touche « + 1 » à chaque mouvement.', 'Le nombre compté, multiplié par 4, donne le rythme par minute.', 'Un mouvement trop rapide se compte mieux au ralenti : la vitesse ralentit aussi le chronomètre.']],
      ['surfaces-geantes', 'Surfaces d’échange géantes', 'Surfaces', 'Maquettes très agrandies : filaments d’une branchie, alvéoles d’un poumon, trachées d’un criquet, peau d’un ver.', 'Comprendre ce qui aide ou gêne le passage du dioxygène.', 'Le pourcentage compare des réglages ; il ne vient pas d’un vrai organe.', ['Change un seul réglage à la fois.', '« Tout remettre » redonne l’état normal.']],
      ['enceinte-respiration', 'Enceinte de mesure', 'Enceinte', 'Bocal ou aquarium fermé avec une sonde à dioxygène et une sonde à dioxyde de carbone ; à côté, un témoin sans animal.', 'Prouver que les animaux prennent du dioxygène et rejettent du dioxyde de carbone.', 'L’aquarium est aéré avant que le dioxygène ne manque au poisson.', ['Choisis les animaux, puis laisse passer le temps.', 'Compare toujours avec le témoin.']],
    ],
  },
  {
    dossier: 'reproduction',
    modele: 'reproduction-animale',
    categorie: 'SVT · reproduction des animaux',
    lignes: [
      ['couples-animaux', 'Couples d’animaux adultes', 'Couples', 'Coq et poule, taureau et vache zébu gobra, criquets pèlerins mâle et femelle, sculptés d’après leur anatomie.', 'Reconnaître le mâle et la femelle à leurs caractères sexuels.', 'Le criquet est très agrandi. Le plumage et la robe changent selon les races.', ['Touche un caractère pour lire à quoi il sert.', 'Choisis le sexe des deux animaux quand tu as assez d’indices.']],
      ['gametes-geants', 'Gamètes géants', 'Gamètes', 'Ovule et spermatozoïdes de chaque espèce, dans le corps de la femelle.', 'Voir la fécondation, la cellule-œuf et ses premières divisions.', 'Très agrandi, et l’ovule n’est pas à la même échelle que les spermatozoïdes : le jaune de la poule est des centaines de fois plus grand.', ['Reconnais d’abord les deux sortes de cellules.', '« Laisser nager » : un seul spermatozoïde entre.', '« La cellule se divise » : 2, 4, puis 8 cellules.']],
      ['couveuse-mirage', 'Couveuse et lampes à mirer', 'Couveuse', 'Couveuse réglable de 20 à 42 °C, deux œufs et deux lampes à mirer.', 'Suivre l’embryon de poulet et repérer un œuf non fécondé.', 'La fenêtre ouverte dans la coquille est une coupe : on n’ouvre pas un œuf couvé pour regarder.', ['Avance jour par jour, ou avec le curseur.', '« Mirer » éclaire l’œuf par-dessous : les vaisseaux apparaissent vers le 4e jour.', 'La température doit rester vers 37,5 °C.']],
      ['vache-gestante', 'Vache gestante transparente', 'Vache', 'Vache zébu dont la peau devient transparente : utérus, boutons du placenta, cordon, poche de liquide et fœtus.', 'Suivre le développement du veau dans l’utérus.', 'Le fœtus est à l’échelle de la vache à partir du 2e mois environ ; avant, il est agrandi.', ['« Voir l’utérus » rend la peau transparente.', 'Touche une légende pour lire le rôle de la structure.']],
      ['terrarium-criquets', 'Terrarium à criquets', 'Terrarium', 'Grand terrarium dont la vitre montre le sol en coupe, avec une lampe chauffante et une sonde.', 'Observer la ponte, les œufs, les mues et l’adulte.', 'Un criquet à la fois est suivi de près ; en réalité, une ponte donne des dizaines de larves.', ['Règle la température du sol et avance dans les jours.', 'Les anciennes cuticules restent accrochées à la branche.']],
      ['cycles-maquettes', 'Roue des cycles', 'Cycles', 'Six maquettes par animal, une roue à six places, puis trois bandes de temps.', 'Ordonner les étapes et comparer les durées.', 'La roue ne montre pas les durées ; « Même échelle » le fait.', ['Touche les maquettes dans l’ordre du cycle.', 'La roue tourne quand le cycle est complet.']],
    ],
  },
  {
    dossier: 'fleur',
    modele: 'reproduction-fleur',
    categorie: 'SVT · reproduction des plantes à fleurs',
    lignes: [
      ['fleur-demontable', 'Fleur de flamboyant démontable', 'Fleur', 'Fleur de flamboyant modelée : 5 sépales, 5 pétales dont un blanc taché de rouge, 10 étamines, 1 pistil.', 'Reconnaître les organes, les compter et trouver leur rôle.', 'Une vraie fleur est plus fragile, et ses pièces varient un peu d’un arbre à l’autre.', ['Touche une pièce pour la détacher : commence par l’extérieur.', '« Éclater la fleur » écarte les pièces sans les détacher.', 'Quand le pistil est seul, ouvre l’ovaire.']],
      ['pinceau-pollen', 'Pinceau, fleurs et souimanga', 'Pinceau', 'Deux fleurs de flamboyant, une fleur de gombo, un pinceau fin et un souimanga, petit oiseau qui boit le nectar.', 'Transporter le pollen et reconnaître la pollinisation directe ou croisée.', 'Le souimanga fait toujours le même trajet, de A vers B.', ['Touche les étamines : le pinceau se charge.', 'Touche un stigmate : le pinceau dépose le pollen.', 'Nettoie le pinceau avant de changer de fleur.']],
      ['pistil-geant', 'Pistil géant ouvert', 'Pistil', 'Pistil très agrandi, coupé en long : stigmate, style de 25 mm, ovaire de 15 mm et 40 ovules.', 'Voir les grains germer et les tubes polliniques atteindre les ovules.', 'La vitesse des tubes est choisie ; les ovules sont fécondés l’un après l’autre pour la clarté.', ['Règle le nombre de grains et leur origine.', 'Avance heure par heure.', '« Un ovule de près » montre la rencontre des gamètes.']],
      ['gousse-regle', 'Fleur et gousse contre une règle', 'Fruit', 'La même fleur suivie pendant 40 semaines, posée contre une règle de 60 cm.', 'Mesurer la croissance du fruit et compter les graines.', 'En réalité, la fleur reste sur l’arbre ; ici, on la pose chaque semaine sur la table pour la mesurer.', ['Le fruit vient de la fleur pollinisée au poste « Tube pollinique ».', 'Lis la longueur sur la règle, à partir du zéro.', '« Ouvrir le fruit » montre les graines.']],
      ['lots-fleurs', 'Deux lots de dix fleurs', 'Lots', 'Deux branches de dix fleurs, des sachets de gaze, des étiquettes et du pollen à apporter au pinceau.', 'Prouver ce qui est nécessaire pour obtenir un fruit.', 'Le nombre de fruits est fixé par le modèle ; dans un vrai essai, il change d’un arbre à l’autre.', ['Règle chaque lot, puis attends 5 semaines.', 'Ne change qu’un réglage entre les deux lots.', 'Une étiquette jaune : pollen de flamboyant ; crème : pollen de gombo.']],
    ],
  },
  {
    dossier: 'fougere',
    modele: 'cycle-fougere',
    categorie: 'SVT · reproduction des plantes sans fleurs',
    lignes: [
      ['fougere-bloc', 'Fougère et mousse au bord de l’eau', 'Fougère', 'Bloc de terre coupé : une fougère avec ses frondes, ses crosses, son rhizome et ses racines, une pierre moussue et une fronde cueillie.', 'Reconnaître les organes et trouver les sores.', 'Fougère modèle : elle ne représente pas une espèce précise. Une vraie touffe est souvent plus serrée.', ['Touche un nom pour lire le rôle de la structure.', '« Retourner la fronde » montre les sores.']],
      ['sore-geant', 'Sore géant', 'Sore', 'Un sore très grossi : 40 sporanges, chacun avec son anneau et 64 spores.', 'Voir les sporanges s’ouvrir quand l’air sèche.', 'Dans la nature, chaque sporange s’ouvre à son moment ; ici, il s’en ouvre un par point d’humidité perdu.', ['Baisse l’humidité de l’air avec le curseur.', 'Un sporange ouvert ne se referme pas : prends un autre sore pour recommencer.']],
      ['boite-semis', 'Boîte de semis', 'Semis', 'Une spore posée sur un sol dont on règle l’humidité, avec une petite règle. La vue change d’échelle quand l’être vivant grandit.', 'Suivre la spore, le filament, le prothalle, puis la jeune fougère.', 'Une seule spore est suivie ; en réalité, presque toutes meurent.', ['Avance avec « Étape suivante » ou avec le curseur des jours.', 'Lis toujours la longueur écrite sur la règle : elle change.', 'Modifier l’humidité du sol, c’est faire un nouveau semis.']],
      ['prothalle-geant', 'Prothalle géant et compte-gouttes', 'Eau', 'Face inférieure du prothalle très grossie : un organe mâle, un organe femelle coupé en long et de l’eau à ajouter goutte à goutte.', 'Montrer comment les gamètes mâles rejoignent le gamète femelle.', 'Le prothalle est montré retourné, organes vers le haut.', ['Le prothalle doit être mûr : 60 jours en sol humide.', 'Ajoute les gouttes une par une et observe les gamètes.']],
      ['roue-fougere', 'Roue du cycle', 'Cycle', 'Six maquettes et une roue à six places.', 'Ranger les étapes, puis comparer une spore et une graine.', 'La roue ne montre pas la durée des étapes.', ['Touche les maquettes dans l’ordre du cycle.', 'La comparaison s’affiche quand la roue est complète.']],
    ],
  },
  {
    dossier: 'sols',
    modele: 'diversite-sols',
    categorie: 'Sols',
    lignes: [
      ['bloc-sol', 'Blocs de sol coupés', 'Profils', 'Trois blocs de terre de 1,50 m de profondeur, avec leurs plantes et un ruban gradué.', 'Observer les couches d’un sol, du haut vers le bas.', 'Les couleurs et les épaisseurs sont des exemples.', ['Choisis un sol, puis touche ses trois couches.', '« Voir l’eau » et « Voir l’humus » colorent les couches selon leur contenu.']],
      ['bocaux-sols', 'Bocaux de sédimentation', 'Bocaux', 'Quatre bocaux d’eau et de terre, avec une règle en millimètres.', 'Séparer les sables, les limons et les argiles.', 'Chaque famille de grains tombe à une seule vitesse.', ['Agite, puis laisse reposer.', 'Lis l’épaisseur de chaque couche après 2 jours.']],
      ['cube-terre', 'Terre grossie et planche', 'Texture', 'Un petit cube de terre très grossi et la même terre, mouillée et roulée sur une planche.', 'Relier la composition d’une terre à son toucher.', 'Les argiles et les limons sont dessinés plus gros qu’en réalité.', ['Règle le sable, l’argile et l’humus : le limon complète.', 'Regarde ce que devient la terre roulée.']],
      ['colonnes-sols', 'Colonnes d’infiltration', 'Eau', 'Quatre tubes de 500 g de terre sèche au-dessus de béchers de 250 mL.', 'Comparer la vitesse de l’eau et l’eau gardée par la terre.', 'Les vitesses sont calculées par une formule simple.', ['Verse 250 mL sur chaque colonne.', 'Avance dans le temps et lis les béchers.']],
    ],
  },
  {
    dossier: 'genese',
    modele: 'genese-sol',
    categorie: 'Sols',
    lignes: [
      ['bloc-granite', 'Bloc de granite', 'Roche', 'Un bloc de roche, un bac pour le sable et un bac pour l’argile.', 'Voir la roche se fissurer et se transformer.', 'Le temps est très accéléré.', ['Choisis le chaud et le froid, l’eau ou les racines.', 'Avance dans le temps et lis les deux bacs.']],
      ['sacs-litiere', 'Sacs de feuilles', 'Feuilles', 'Trois sacs de 20 g de feuilles mortes posés sur la terre, chacun sur sa balance.', 'Montrer le rôle des êtres vivants dans la formation de l’humus.', 'On pèse seulement les feuilles encore reconnaissables.', ['Règle l’eau de la terre, puis avance de semaine en semaine.', 'Compare les trois balances.']],
      ['bloc-genese', 'Bloc de sol dans le temps', 'Temps', 'Un bloc de roche de 1,50 m de profondeur, suivi pendant 20 000 ans.', 'Observer l’apparition des horizons.', 'Le climat reste le même pendant toute la durée.', ['Lance le film accéléré.', 'Touche chaque couche pour lire son nom et son origine.']],
      ['blocs-compares', 'Témoin et essai', 'Milieu', 'Deux blocs identiques au départ : le témoin ne change pas, l’essai suit tes réglages.', 'Trouver l’effet de la pluie, des plantes et de la pente.', 'Les épaisseurs sont calculées par des formules simples.', ['Change un seul facteur à la fois.', 'Compare les deux rubans gradués.']],
      ['champ-pente', 'Champ de mil en pente', 'Champ', 'Un champ sur une pente de 8 %, coupé pour montrer la terre, avec un piquet gradué.', 'Mesurer la terre perdue et choisir des protections.', 'La profondeur est agrandie par rapport au champ.', ['Le trait rouge marque la surface de départ.', 'Ajoute de la paille, des cordons, des arbres ou du compost, puis avance dans le temps.']],
    ],
  },
  {
    dossier: 'sediments',
    modele: 'roches-sedimentaires',
    categorie: 'Roches sédimentaires',
    lignes: [
      ['riviere-coupee', 'Rivière coupée, de la montagne à la mer', 'Rivière', 'Un paysage coupé en long : torrent, rivière, embouchure et large, avec la vitesse de l’eau dans chaque zone.', 'Voir où se déposent les galets, le sable et l’argile.', 'Les distances sont très raccourcies et les grains très agrandis.', ['Règle le débit et la pente.', 'Lâche les grains, puis touche un dépôt pour lire sa taille.']],
      ['vitrine-grains', 'Vitrine du grain et trois loupes', 'Grains', 'Un grain de quartz très agrandi, usé par l’eau ou par le vent, et trois sables à reconnaître.', 'Relier la forme et l’éclat d’un grain à son voyage.', 'La distance nécessaire change selon la taille du grain et la rivière.', ['Choisis l’eau ou le vent, puis avance le trajet.', 'Touche une loupe et nomme ses grains.']],
      ['bassin-coupe', 'Bassin en coupe', 'Bassin', 'Un bassin dont on voit la tranche : jusqu’à 7 couches, puis un enfouissement de 0 à 3 000 m.', 'Superposer des couches et les transformer en roches.', 'Les épaisseurs et la profondeur de 2 000 m sont des repères choisis.', ['Chaque bouton est une situation qui produit un dépôt.', 'Touche une couche pour lire son nom et son origine.', 'Augmente la profondeur : l’eau est chassée et les couches se tassent.']],
      ['cinq-roches', 'Cinq roches et leurs tests', 'Roches', 'Grès, argile, calcaire coquillier, craie et sel gemme, avec une loupe, de l’acide dilué, une pointe en acier et de l’eau.', 'Reconnaître une roche sédimentaire et trouver son origine.', 'En classe, seul le professeur utilise l’acide.', ['Touche une roche du fond pour la poser sur l’assiette.', 'Fais les quatre tests, puis cherche l’origine.']],
    ],
  },
  {
    dossier: 'carriere',
    modele: 'carriere-calcaire',
    categorie: 'Roches sédimentaires',
    lignes: [
      ['roches-usages', 'Cinq roches et cinq objets', 'Usages', 'Calcaire, argile, phosphate, sable et sel, devant un sac de ciment, des briques, un sac d’engrais, un poteau en béton et du poisson séché.', 'Relier chaque roche à ce qu’elle sert à fabriquer.', 'Chaque roche a d’autres usages : un seul est montré.', ['Touche une roche, puis un objet.', 'Un ruban apparaît quand la réponse est juste.']],
      ['carte-sites', 'Maquette du pays et trois sites', 'Carte', 'Un village, son puits, des champs de mil, un marigot et un plateau, avec trois sites possibles pour la carrière.', 'Comparer trois emplacements pour un même plan.', 'Le pays est inventé. Les maisons et les arbres sont dessinés plus grands que l’échelle.', ['Touche une épingle A, B ou C.', 'Le cadre rouge montre la surface creusée en 20 ans.']],
      ['carriere-coupe', 'Carrière en coupe', 'Carrière', 'La même maquette, coupée au milieu de la carrière : terre fertile, couche stérile, calcaire et nappe d’eau.', 'Suivre 20 ans d’exploitation et leurs effets.', 'Les hauteurs sont agrandies quatre fois. Les effets viennent de formules simples.', ['Règle la quantité et la profondeur, puis avance dans le temps.', 'Ajoute des précautions et compare.', 'Touche une couche pour lire son nom.']],
      ['carriere-apres', 'Ancienne carrière', 'Après', 'Le terrain pendant les 20 ans qui suivent la fermeture : trou abandonné, forêt, bassin d’eau ou champs.', 'Choisir une remise en état et noter le plan.', 'Le retour des plantes dépend aussi des pluies et des soins, qui ne sont pas réglables ici.', ['Choisis un avenir, puis avance dans le temps.', 'Ouvre « Noter mon plan » pour lire les six critères.']],
    ],
  },
];

export const EQUIPEMENTS_SVT_5E: Equipement[] = GROUPES.flatMap(({ dossier, modele, categorie, lignes }) =>
  lignes.map(([id, nom, nomCourt, description, fonction, limites, utilisation]) => ({
    id,
    nom,
    nomCourt,
    domaine: 'svt' as const,
    categorie,
    description,
    fonction,
    proprietes: [],
    unites: [],
    limites,
    interactions: ['régler', 'observer'],
    etats: [],
    comportement: `Calculé par le modèle « ${modele} » (src/lab-engine/models/${dossier}).`,
    utilisation,
    securite: [],
    visuel: { vue3d: `src/lab-engine/web/${dossier}/Scene3D.jsx`, vue2d: `src/lab-engine/web/${dossier}/Vue2D.jsx` },
    modele,
  })),
);
