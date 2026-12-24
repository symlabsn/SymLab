/** Matériel des ateliers de SVT de 3e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'nerveux',
    modele: 'corps humain virtuel',
    categorie: 'Système nerveux',
    lignes: [
      ['eleve-nerveux', 'Élève transparent', 'Élève', 'Corps d’un élève dont on voit le cerveau, la moelle épinière, les nerfs et les muscles de la cuisse.', 'Suivre un message nerveux du récepteur à l’effecteur.', 'Un vrai nerf contient des milliers de fibres ; on en montre deux.', ['Lance le stimulus.', 'Touche les organes dans l’ordre du trajet.']],
      ['stimuli-nerveux', 'Épine et ballon', 'Stimuli', 'Une épine d’acacia sur le sable, ou un ballon qui arrive.', 'Exciter un récepteur : la peau ou la rétine.', 'Une seule intensité de stimulus.', ['Choisis la situation dans les réglages.', 'Lance la scène au ralenti.'], ['Porte des chaussures là où il y a des épines ou des clous.']],
      ['coupe-moelle', 'Coupe de la moelle épinière', 'Moelle', 'Tranche agrandie de la moelle : matière grise en papillon, matière blanche, racines des nerfs.', 'Voir où le message sensitif devient un ordre moteur.', 'Un neurone de chaque sorte est dessiné ; il y en a des milliers.', ['Suis les billes bleues, puis jaunes, puis rouges.']],
      ['grenouille-spinale', 'Grenouille sans cerveau actif', 'Grenouille', 'Reconstitution d’expériences anciennes : le cerveau est hors service, la moelle est intacte.', 'Trouver les organes nécessaires à un réflexe.', 'Modèle : aucune grenouille réelle n’est utilisée.', ['Pince une patte.', 'Change une seule chose, puis pince à nouveau.']],
      ['pince-ether', 'Pince et éther', 'Pince, éther', 'Pince fine et coton imbibé d’éther.', 'Exciter la peau, ou endormir ses récepteurs.', 'L’effet de l’éther est ici total et immédiat.', ['Pince la patte.', 'Pose le coton sur le pied gauche.'], ['L’éther est inflammable et endort : jamais près d’une flamme, jamais respiré.']],
      ['stimulateur-nerf', 'Stimulateur électrique', 'Stimulateur', 'Boîtier qui envoie de petites décharges par deux fils fins.', 'Exciter un bout du nerf coupé.', 'Une seule intensité.', ['Coupe d’abord le nerf.', 'Choisis le bout à exciter.'], ['On n’applique jamais un courant sur soi ou sur un camarade.']],
      ['maquette-cerveau', 'Cerveau, hémisphère gauche', 'Cerveau', 'Cerveau agrandi : circonvolutions, sillons, cervelet et tronc.', 'Localiser des aires à la surface du cerveau.', 'Les bords des aires varient d’une personne à l’autre.', ['Touche une zone.', 'Compare l’avant et l’arrière du long sillon central.']],
      ['electrode-cortex', 'Électrode fine', 'Électrode', 'Tige isolée dont la pointe excite une petite zone du cerveau.', 'Provoquer un mouvement ou une sensation.', 'En vrai, seul un chirurgien l’utilise, pendant une opération.', ['Touche une zone du cerveau.', 'Lis la réaction de l’élève.']],
      ['imageur-cerveau', 'Écran d’imagerie', 'Imagerie', 'Écran qui colore les zones du cerveau au travail.', 'Voir quelles aires travaillent pendant une activité.', 'Image simplifiée : en vrai, les couleurs viennent d’un calcul statistique.', ['Allume l’imagerie.', 'Choisis une activité et compare les taches.']],
    ],
  },
  {
    dossier: 'vision',
    modele: 'œil virtuel',
    categorie: 'Vision',
    lignes: [
      ['oeil-boeuf', 'Œil de bœuf', 'Œil de bœuf', 'Œil frais avec sa graisse, ses muscles et le départ du nerf optique.', 'Découvrir les parties de l’œil, de l’avant vers l’arrière.', 'Le bœuf a une pupille ovale et un fond d’œil brillant ; pas nous.', ['Fais les gestes dans l’ordre.', 'Touche une pièce pour lire son rôle.'], ['Gants obligatoires et mains lavées en dissection réelle.']],
      ['trousse-dissection', 'Ciseaux et pinces fines', 'Ciseaux', 'Instruments en acier pour couper et soulever les tissus.', 'Séparer les parties de l’œil sans les abîmer.', 'Les gestes sont faits par l’atelier.', ['Choisis le geste dans la barre d’outils.'], ['Ciseaux à bouts ronds, jamais tournés vers un camarade.']],
      ['loupe-journal', 'Cristallin posé sur un journal', 'Journal', 'Page de journal sur laquelle on pose le cristallin.', 'Montrer que le cristallin est une lentille convergente.', 'Le grossissement réel dépend de la hauteur du cristallin.', ['Sors le cristallin.', 'Compare les lettres dessous et à côté.']],
      ['oeil-coupe', 'Œil agrandi, ouvert', 'Œil ouvert', 'Maquette coupée en long : cornée, iris, cristallin, rétine, nerf optique.', 'Voir où se forme l’image et comment le cristallin change de forme.', 'Les décalages de l’image sont exagérés.', ['Change la distance de l’objet.', 'Règle le cristallin jusqu’au point vert.']],
      ['livre-rail', 'Téléphone sur un rail', 'Téléphone', 'Écran qui affiche un message et glisse de 7 cm à 5 m de l’œil.', 'Changer la distance de l’objet regardé.', 'Un seul œil regarde.', ['Choisis la distance dans les réglages.'], ['Repose tes yeux : toutes les 20 minutes, regarde au loin.']],
      ['oeil-vivant', 'Œil vu de face', 'Pupille', 'Œil vivant sous une lampe : iris brun, pupille, paupières.', 'Voir la pupille s’ouvrir et se fermer.', 'Seule la lumière agit ici sur la pupille.', ['Change la lumière.', 'Lis le diamètre de la pupille.'], ['Jamais de laser ni de Soleil dans les yeux.']],
      ['patient-vue', 'Patient en consultation', 'Patient', 'Six personnes, de 14 à 60 ans, avec leur plainte.', 'Relier une gêne à un défaut de l’œil.', 'Personnages inventés ; un seul défaut par personne.', ['Lis la plainte.', 'Fais les trois tests avant de conclure.']],
      ['verres-correcteurs', 'Verres correcteurs', 'Verres', 'Coffret : verre convergent (bord mince), divergent (bord épais), cylindrique.', 'Ramener l’image sur la rétine.', 'Forces de 0,5 à 4 dioptries seulement.', ['Choisis le type de verre.', 'Règle sa force.'], ['Ne porte jamais les lunettes d’une autre personne.']],
      ['vue-patient', 'Écran « ce que voit le patient »', 'Vue', 'Image telle que la personne la voit, nette ou floue.', 'Vérifier l’effet d’un verre.', 'Le cerveau du patient n’est pas simulé.', ['Compare le tableau, le message et le cadran rayé.']],
    ],
  },
  {
    dossier: 'plaques',
    modele: 'plaques',
    categorie: 'Tectonique des plaques',
    lignes: [
      ['globe-actif', 'Globe terrestre animé', 'Globe', 'Une Terre vue de l’espace, avec ses continents et ses océans.', 'Il montre la place des continents, aujourd’hui et jusqu’à 200 millions d’années en arrière.', 'Sept blocs rigides seulement ; les côtes d’autrefois étaient différentes.', ['Fais tourner le globe avec le doigt ou la souris.', 'Touche une région pour lire le nom de sa plaque.']],
      ['calques-globe', 'Calques du globe', 'Calques', 'Trois feuilles transparentes à poser sur le globe : séismes, volcans, limites.', 'Superposer deux informations pour voir si elles coïncident.', 'Les points des séismes sont tirés au hasard le long des limites réelles.', ['Pose un calque à la fois, puis superpose-les.', 'Compare le tour du Pacifique et le centre de l’Afrique.']],
      ['curseur-temps', 'Curseur du temps', 'Temps', 'Une frise de 200 millions d’années.', 'Remonter le temps jusqu’à la Pangée, puis revenir à aujourd’hui.', 'Les dates d’ouverture des océans sont arrondies.', ['Déplace le curseur ou lance le film.', 'Arrête-toi quand deux côtes se touchent.']],
      ['indices-wegener', 'Fossiles et roches de Wegener', 'Indices', 'Trois médaillons : un reptile, une plante et de vieilles montagnes.', 'Montrer que des continents séparés ont eu une histoire commune.', 'Seuls quelques lieux de découverte sont placés.', ['Touche un médaillon pour lire son histoire.', 'Remonte le temps et regarde les médaillons se rapprocher.']],
      ['bloc-plaques', 'Tranche de Terre', 'Tranche', 'Une coupe de la surface jusque dans l’asthénosphère.', 'Voir ce qui se passe au bord de deux plaques.', 'Relief exagéré ; temps accéléré des milliards de fois.', ['Choisis écartement, subduction ou collision.', 'Lance le temps, puis touche une partie pour lire son nom.']],
      ['tableau-plaques', 'Écran de mesure des plaques', 'Écran', 'Un écran relié à la tranche de Terre.', 'Il donne le temps écoulé, le déplacement et l’altitude ou la profondeur des séismes.', 'Valeurs calculées par un modèle simple.', ['Règle la vitesse des plaques.', 'Lis les trois nombres avant d’enregistrer.']],
      ['cuve-convection', 'Cuve chauffée', 'Cuve', 'Une cuve de verre remplie d’un liquide qui contient des grains colorés.', 'Montrer un courant de convection : le chaud monte, le froid descend.', 'Le manteau de la Terre est solide et mille fois plus lent.', ['Place le chauffage au centre ou sur les bords.', 'Règle la puissance, puis lance le chronomètre.'], ['Plaque chaude : ne pas toucher.', 'Montage réel tenu par un adulte.']],
      ['plaquettes-liege', 'Plaquettes de liège', 'Plaquettes', 'Deux morceaux de liège qui flottent sur le liquide.', 'Ils représentent deux plaques portées par le mouvement.', 'Elles ne plongent pas : on ne voit pas de subduction.', ['Mesure leur écart en millimètres sur la réglette.', 'Compare le chauffage au centre et sur les bords.']],
      ['boite-couches', 'Boîte à couches', 'Boîte', 'Une boîte transparente de 40 cm avec un bord mobile et trois couches de couleur.', 'Fabriquer des plis et des failles en poussant ou en tirant.', 'Quelques secondes au lieu de millions d’années.', ['Choisis la pâte ou le sable.', 'Pousse ou tire le bord de 2 cm en 2 cm.']],
    ],
  },
  {
    dossier: 'metamorphisme',
    modele: 'metamorphisme',
    categorie: 'Roches métamorphiques',
    lignes: [
      ['coffret-roches', 'Coffret de roches', 'Coffret', 'Neuf échantillons rangés : la série de l’argile, puis le granite, le grès, le quartzite, le calcaire et le marbre.', 'Comparer des roches de départ et des roches transformées.', 'Les échantillons sont calculés, pas photographiés ; une vraie roche varie beaucoup d’un lieu à l’autre.', ['Touche une roche pour la poser sur le plateau.', 'Compare-la avec la précédente de la série.']],
      ['marteau-geologue', 'Marteau de géologue', 'Marteau', 'Marteau en acier à pointe pyramidale.', 'Voir comment une roche casse : en feuillets ou en blocs.', 'Un seul coup, toujours réussi.', ['Choisis le marteau dans la barre d’outils.', 'Regarde la surface de cassure.'], ['Lunettes de protection obligatoires.', 'Ne jamais frapper une roche tenue à la main.']],
      ['lames-minces-roches', 'Microscope et lames minces', 'Lames minces', 'Tranche de roche de 0,03 mm d’épaisseur, traversée par la lumière.', 'Voir la forme et la disposition des cristaux.', 'Couleurs et formes simplifiées.', ['Choisis le microscope.', 'Passe en lumière polarisée : chaque minéral prend ses couleurs.']],
      ['acide-roches', 'Acide dilué', 'Acide', 'Flacon compte-gouttes d’acide chlorhydrique très dilué.', 'Reconnaître la calcite : elle mousse.', 'Le dégagement de gaz est montré, pas mesuré.', ['Pose une goutte sur la roche.', 'Cherche des bulles.'], ['Lunettes et gants. Rincer ensuite la roche et les mains.']],
      ['plaque-verre-roches', 'Plaque de verre', 'Verre', 'Petite plaque de verre épais.', 'Tester la dureté : seule une roche plus dure que le verre le raye.', 'Résultat oui ou non, sans mesure de dureté.', ['Frotte l’échantillon sur la plaque.', 'Passe le doigt : est-ce une rayure ou de la poudre ?'], ['Attention aux bords coupants.']],
      ['presse-chauffante', 'Presse chauffante', 'Presse', 'Four entre deux plateaux d’acier : jusqu’à 800 °C et 700 MPa.', 'Refaire les conditions des profondeurs de la Terre.', 'Une seconde vaut deux millions d’années : aucune machine réelle ne le fait.', ['Choisis le bloc, la température et la pression.', 'Laisse agir et regarde le hublot.'], ['Machine réservée aux laboratoires : chaleur et pression dangereuses.']],
      ['diagramme-pression-temperature', 'Écran température et pression', 'Écran', 'Graphique où chaque roche a son domaine. Le point rouge est le bloc.', 'Prévoir la roche obtenue.', 'Les limites sont nettes ; dans la nature, elles sont progressives.', ['Lis la température en bas et la pression à gauche.', 'Suis le trajet du point rouge.']],
      ['coupe-terrain-roches', 'Tranche de croûte', 'Tranche', 'Morceau de croûte terrestre coupé net : montagne plissée, ou granite brûlant dans une roche froide.', 'Relier chaque roche à son lieu de formation.', 'Couches et températures simplifiées.', ['Choisis le terrain.', 'Laisse agir l’érosion.']],
      ['carotteuse', 'Carotteuse', 'Carotte', 'Tour de forage et tube qui remonte un cylindre de roche.', 'Prendre une roche à une profondeur connue.', 'Les forages réels dépassent à peine 12 km.', ['Règle la profondeur ou la distance.', 'Regarde la carotte à droite.'], ['Chantier interdit au public, casque obligatoire.']],
    ],
  },
  {
    dossier: 'cycle',
    modele: 'cycle-roches',
    categorie: 'Cycle des roches',
    lignes: [
      ['temoin-roche', 'La matière suivie', 'Matière', 'Un morceau de matière entouré d’un anneau jaune : magma, roche ou grains.', 'Suivre la même matière pendant tout le voyage.', 'Une seule matière à la fois ; dans la nature, une montagne en mélange beaucoup.', ['Choisis une transformation dans la barre d’outils.', 'Regarde le gros plan sur le socle, à droite.']],
      ['paysage-cycle', 'Tranche de croûte', 'Paysage', 'Un morceau de croûte avec un volcan, une montagne, une rivière et une mer.', 'Relier chaque transformation à un lieu.', 'Profondeurs resserrées ; reliefs exagérés.', ['Repère les profondeurs, la surface et la mer.', 'Tourne la scène pour voir la rivière.']],
      ['horloge-millions', 'Horloge des millions d’années', 'Horloge', 'Écran qui additionne la durée de chaque étape et montre les familles déjà traversées.', 'Se rendre compte de la lenteur du cycle.', 'Durées arrondies : la vraie durée change d’un lieu à l’autre.', ['Lis le temps écoulé.', 'Compte les ronds allumés.']],
      ['crayons-cire', 'Crayons de cire', 'Cire', 'Cinq crayons de couleur en cire.', 'Jouer le rôle des roches : on peut les râper, les tasser, les étirer et les fondre.', 'La cire fond à 60 °C, une roche bien au-dessus de 700 °C.', ['Observe les couleurs après chaque geste.', 'Compare avec la vraie roche posée à côté.'], ['Ne pas mettre la cire à la bouche.']],
      ['rape-cire', 'Râpe', 'Râpe', 'Râpe de cuisine en acier.', 'Réduire la cire en copeaux, comme l’érosion réduit une roche en grains.', 'L’érosion réelle est très lente et transporte aussi les grains.', ['Râpe une cire froide et dure.'], ['Doigts en retrait des dents.', 'Râper vers la table.']],
      ['presse-vis', 'Presse à vis', 'Presse', 'Deux plateaux d’acier serrés par une vis.', 'Tasser les copeaux, ou écraser un bloc tiède.', 'Quelques secondes au lieu de millions d’années.', ['Règle le serrage.', 'Presse à froid, puis à 45 °C, et compare.'], ['Garder les mains loin des plateaux.']],
      ['bain-marie-cire', 'Bain-marie', 'Bain-marie', 'Bol posé dans une casserole d’eau chaude, avec un thermomètre.', 'Tiédir ou fondre la cire sans flamme.', 'La température monte plus vite que dans une vraie casserole.', ['Règle la température de 25 à 80 °C.', 'Attends que l’écran affiche la valeur voulue.'], ['Avec un adulte. Eau et cire brûlantes.', 'Jamais de cire sur une flamme.']],
      ['table-cycle', 'Boîtes du cycle', 'Boîtes', 'Cinq boîtes : magma, roche magmatique, sédiments, roche sédimentaire, roche métamorphique.', 'Placer les étapes du cycle.', 'Le schéma ne montre ni les lieux ni les durées.', ['Touche une flèche pour la choisir.']],
      ['cartes-cycle', 'Cartes de transformation', 'Cartes', 'Cinq cartes : refroidissement, érosion, cimentation, pression et chaleur, fusion.', 'Nommer ce qui se passe sur chaque flèche.', 'Le soulèvement, qui ramène les roches à la surface, n’a pas de carte.', ['Choisis une flèche, puis une carte.', 'Vérifie quand tout est posé.']],
    ],
  },
];

export const EQUIPEMENTS_SVT_3E = equiper('svt', GROUPES);
