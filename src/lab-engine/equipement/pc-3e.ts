/** Matériel des ateliers de physique-chimie de 3e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
  {
    dossier: 'lentilles',
    modele: 'lentilles-minces',
    categorie: 'Optique',
    lignes: [
      ['banc-optique', 'Banc d’optique', 'Banc', 'Rail métallique de 120 cm, gradué en centimètres, sur lequel glissent des supports.', 'Aligner l’objet, la lentille et l’écran et mesurer les distances entre eux.', 'Les supports se déplacent de demi-centimètre en demi-centimètre.', ['Fais glisser un support dans la scène ou utilise les curseurs.', 'Lis les positions sur le rail puis calcule la distance.'], ['Vérifie que le rail est stable avant de déplacer un élément.']],
      ['lampe-faisceau', 'Lampe à faisceau parallèle', 'Lampe', 'Boîte noire avec une lampe et une lentille interne ; elle envoie un faisceau cylindrique de 8 cm.', 'Imiter la lumière du Soleil, dont les rayons arrivent presque parallèles.', 'Une vraie lampe donne un faisceau un peu moins régulier.', ['Choisis le poste « Foyer ».', 'Observe la tache sur l’écran quand tu le déplaces.'], ['Ne regarde pas dans le faisceau.']],
      ['objet-lumineux', 'Objet lumineux', 'Objet', 'Lettre F de 6 cm découpée dans un cache noir et éclairée par l’arrière, ou flamme de bougie.', 'Servir d’objet : chaque point envoie de la lumière vers la lentille.', 'La flamme bouge : préfère la lettre pour mesurer.', ['Choisis l’objet dans les réglages.', 'Fais-le glisser pour changer la distance OA.'], ['Avec une vraie bougie, écarte tout ce qui brûle.']],
      ['jeu-lentilles', 'Jeu de lentilles', 'Lentilles', 'Quatre lentilles de verre à monter sur le même support : L₁, L₂, L₃ et une lentille mystère.', 'Dévier la lumière : les bords minces rassemblent, les bords épais écartent.', 'Modèle de lentille mince ; les couleurs parasites ne sont pas montrées.', ['Touche la lentille pour passer à la suivante.', 'Compare l’épaisseur au centre et au bord.'], ['Tiens une lentille par le bord ', ' ne la laisse jamais au soleil.']],
      ['ecran-depoli', 'Écran dépoli filmé', 'Écran', 'Plaque translucide quadrillée en centimètres, filmée par derrière et affichée sur la tablette.', 'Recevoir l’image et mesurer sa taille.', 'L’image se lit à 1 mm près.', ['Déplace l’écran jusqu’à l’image la plus nette.', 'Compte les carreaux sur la tablette.']],
      ['maquette-oeil', 'Maquette de l’œil', 'Œil', 'Œil humain agrandi, ouvert par le côté : cornée, iris, cristallin, rétine, nerf optique.', 'Montrer où se forme l’image dans un œil normal, myope, hypermétrope ou presbyte.', 'Le décalage de l’image est exagéré pour être visible.', ['Choisis une personne et ce qu’elle regarde.', 'Observe le point où les rayons se rejoignent.']],
      ['verres-essai', 'Verres d’essai', 'Verres', 'Lunette d’essai et verres de −4 δ à +4 δ.', 'Chercher le verre qui ramène l’image sur la rétine.', 'Les verres vont de dioptrie en dioptrie.', ['Place un verre avec le curseur.', 'Teste la vue de loin et de près.', 'Valide avec le bouton « Prescrire ».'], ['Ne porte jamais les lunettes d’une autre personne.']],
    ],
  },
  {
    dossier: 'dispersion',
    modele: 'dispersion-lumiere',
    categorie: 'Optique',
    lignes: [
      ['lampe-fente', 'Lampe et fente', 'Lampe', 'Lampe blanche, laser rouge ou lampe à sodium placée derrière une fente fine.', 'Envoie un faisceau fin et parallèle vers le prisme.', 'Le laser et la lampe à sodium n’émettent ici qu’une seule longueur d’onde.', ['prisme'], ['Ne regarde jamais le faisceau d’un laser en face ni son reflet.']],
      ['prisme-verre', 'Prisme de verre', 'Prisme', 'Bloc de verre à base triangulaire dont les faces font un angle de 60°, posé sur un plateau tournant gradué.', 'Dévie la lumière et sépare ses couleurs.', 'Verre flint très dispersif : le spectre est plus large qu’avec un verre ordinaire.', ['prisme'], ['Tiens le prisme par ses bases : les traces de doigts brouillent le spectre.']],
      ['filtres-couleur', 'Filtres colorés', 'Filtres', 'Lames transparentes rouge, verte et bleue.', 'Laissent passer une partie des couleurs et absorbent les autres.', 'Filtres parfaits : une couleur passe entièrement ou pas du tout.', ['prisme'], ['Ne pose pas un filtre en plastique sur une lampe chaude.']],
      ['ecran-spectre', 'Écran blanc et tablette', 'Écran', 'Écran blanc filmé par une tablette qui en montre un agrandissement.', 'Reçoit le spectre et permet de repérer chaque couleur.', 'Les couleurs d’un téléphone ou d’un ordinateur sont fabriquées avec trois lumières seulement.', ['prisme']],
      ['disque-newton', 'Disque de Newton', 'Disque', 'Disque portant les sept couleurs du spectre, entraîné par un moteur à vitesse réglable.', 'Superpose les couleurs dans l’œil quand il tourne vite.', 'Le disque réel paraît plutôt gris clair que blanc.', ['newton'], ['Garde les doigts et les cheveux loin d’un disque qui tourne.']],
      ['objets-colores', 'Objets colorés', 'Objets', 'Tomate, citron, feuilles de manguier, tissus bleu, blanc et noir, drapeau du Sénégal.', 'Renvoient une partie de la lumière reçue et absorbent le reste.', 'Chaque objet est décrit par sa part de rouge, de vert et de bleu renvoyée.', ['objets']],
      ['lampe-couleur', 'Lampe de couleur', 'Projecteur', 'Projecteur blanc équipé de filtres rouge, vert et bleu.', 'Éclaire les objets avec une seule partie du spectre.', 'Les lumières rouge, verte et bleue sont supposées pures.', ['objets'], ['Un projecteur chauffe : ne le touche pas après usage.']],
      ['pluie-soleil', 'Pluie et Soleil', 'Averse', 'Paysage où l’on règle la hauteur du Soleil et la pluie.', 'Reproduit les conditions d’apparition d’un arc-en-ciel.', 'Gouttes parfaitement rondes ; l’arc est dessiné un peu plus large qu’en réalité.', ['arc'], ['Ne regarde jamais le Soleil en face. Abrite-toi en cas d’orage.']],
    ],
  },
  {
    dossier: 'forces',
    modele: 'forces-equilibre',
    categorie: 'Mécanique',
    lignes: [
      ['dynamometre-50', 'Dynamomètre de 50 N', 'Dynamo 50 N', 'Dynamomètre à ressort gradué de 0 à 50 N, accroché à un support réglable en hauteur.', 'Mesure la valeur de la force exercée par le fil.', 'Le ressort s’arrête après une petite oscillation ; frottements négligés.', ['suspendre'], ['N’accroche jamais plus de 50 N : le ressort resterait déformé.']],
      ['balance-newtons', 'Balance graduée en newtons', 'Balance (N)', 'Balance dont l’affichage est converti en newtons.', 'Indique la force que le plateau exerce sur l’objet.', 'Une vraie balance affiche des kilogrammes : elle divise cette force par g.', ['suspendre']],
      ['objets-peser', 'Objets à suspendre', 'Objets', 'Pastèque de 3 kg, sac de riz de 4 kg, marmite de 2 kg et pierre mystère.', 'Subissent leur poids, la force du fil et celle du plateau.', 'Masses arrondies ; g = 10 N/kg.', ['suspendre'], ['Ne laisse ni la main ni le pied sous un objet suspendu.']],
      ['plaque-polystyrene', 'Plaque de polystyrène', 'Plaque', 'Plaque très légère percée de six trous.', 'Solide soumis à deux forces, celles des deux fils.', 'Son poids est négligé devant la force des fils.', ['plaque']],
      ['poulies-masses', 'Poulies, fils et masses', 'Poulies', 'Deux poulies, deux fils et des masses marquées de 50 à 300 g.', 'Chaque fil tire la plaque avec une force égale au poids de sa masse.', 'Poulies sans frottement, fils sans masse.', ['plaque']],
      ['armoire-livres', 'Armoire et livres', 'Armoire', 'Armoire de classe de 40 kg, haute de 190 cm et large de 90 cm, à charger de livres.', 'Glisse ou bascule selon la poussée.', 'Charge répartie de façon régulière.', ['pousser'], ['Une armoire se déplace vide, à deux, en poussant assez bas.']],
      ['sols-essai', 'Sols d’essai', 'Sols', 'Carrelage, ciment et sable.', 'Exercent une force de frottement qui s’oppose au glissement.', 'Un seul coefficient de frottement par sol : 0,3 ; 0,5 et 0,7.', ['pousser']],
      ['aimants-bille', 'Aimants, bille et ressort', 'Aimants', 'Deux aimants droits, une bille d’acier et un ressort de 8 cm.', 'Exercent une action l’un sur l’autre, à distance ou au contact.', 'Force qui diminue avec la distance selon une loi simplifiée.', ['aimants'], ['Tiens les aimants loin des téléphones et des cartes bancaires.']],
      ['capteurs-force', 'Chariots à capteur de force', 'Capteurs', 'Deux chariots calés sur un rail, chacun relié à un afficheur en newtons.', 'Mesurent la force subie par chaque objet.', 'Affichage au centième de newton, sans erreur de mesure.', ['aimants']],
    ],
  },
  {
    dossier: 'travail',
    modele: 'travail-puissance',
    categorie: 'Mécanique',
    lignes: [
      ['wagonnet-sel', 'Wagonnet de sel', 'Wagonnet', 'Benne d’acier pleine de sel, 200 kg en tout, montée sur quatre roues à boudin.', 'Garder la même masse et presque sans frottement pour voir l’effet d’une seule force.', 'Dans la réalité, les rails et les roulements freinent un peu.', ['Choisis la direction et la valeur de la force', 'Lance l’essai', 'Compare la vitesse au départ et à l’arrivée'], ['Ne te place jamais devant un wagonnet qui roule']],
      ['ouvrier-pousseur', 'Ouvrier', 'Ouvrier', 'Ouvrier d’un chantier de sel, au bord du lac Rose.', 'Exercer une force constante, dans la direction choisie.', 'Une personne ne pousse jamais avec une force parfaitement constante.', ['Change la direction de la force', 'Observe la flèche orange, puis la flèche du déplacement'], ['Il porte des chaussures fermées et reste à côté des rails']],
      ['bornes-distance', 'Bornes de distance', 'Bornes', 'Une borne tous les mètres, à partir du début de l’essai.', 'Lire la longueur du déplacement.', 'Le repère rouge du wagonnet se lit au centimètre près sur le tableau.', ['Règle la longueur de l’essai', 'Repère la borne d’arrivée, marquée par un trait rouge']],
      ['charrette-cheval', 'Cheval et charrette', 'Charrette', 'Charrette de 200 kg à deux pneus, tirée par un cheval.', 'Mesurer la force de traction et le travail sur un trajet.', 'Limites retenues : 900 N et 1 500 W pour un effort court.', ['Charge les sacs et choisis la piste', 'Choisis la distance et l’allure', 'Lance l’essai'], ['Ne passe pas derrière le cheval', 'Laisse-le boire et se reposer']],
      ['sacs-mil', 'Sacs de mil', 'Sacs de mil', 'Sacs de 50 kg.', 'Augmenter le poids total, donc la force de traction.', 'Vingt sacs au plus.', ['Touche les sacs pour en ajouter deux'], ['Soulève un sac à deux, dos droit']],
      ['pistes-roulage', 'Pistes d’essai', 'Pistes', 'Goudron, latérite tassée ou sable mou.', 'Changer la force nécessaire pour avancer.', 'Force de traction : 2 %, 4 % ou 15 % du poids total, ordres de grandeur.', ['Touche la piste pour en changer', 'Compare la force de traction'], ['Sur le goudron, garde ta droite']],
      ['puits-coupe', 'Puits en coupe', 'Puits', 'Puits dessiné en coupe, avec sa corde, sa poulie, son seau et une échelle de profondeur.', 'Soulever une masse d’eau connue d’une hauteur connue.', 'La profondeur est dessinée plus petite que la réalité.', ['Règle la profondeur et la masse d’eau', 'Choisis le moyen et la vitesse', 'Lance l’essai'], ['Ne te penche pas au-dessus de la margelle', 'Referme le puits après usage']],
      ['pompe-solaire', 'Pompe solaire', 'Pompe solaire', 'Pompe immergée reliée à des panneaux solaires.', 'Remonter l’eau sans effort humain, avec une grande puissance.', 'Le cylindre bleu foncé suit la masse d’eau choisie ; les pertes sont négligées.', ['Choisis « Pompe solaire »', 'Augmente la vitesse de l’eau', 'Compare la puissance'], ['L’installation électrique est réservée au technicien']],
      ['tableau-mesures', 'Tableau de mesures', 'Mesures', 'Afficheur relié aux capteurs de l’essai.', 'Lire la distance, la durée et la force pendant le mouvement.', 'Le film des longs trajets est accéléré ; l’afficheur donne les vraies valeurs.', ['Lis les valeurs à la fin de l’essai', 'Enregistre la mesure']],
    ],
  },
  {
    dossier: 'electrisation',
    modele: 'electrisation-courant',
    categorie: 'Électricité',
    lignes: [
      ['baguettes-essai', 'Baguettes d’essai', 'Baguettes', 'Baguettes d’ébonite, de PVC, de verre et barre d’acier.', 'S’électriser par frottement : gagner ou perdre des électrons.', 'Une barre de métal tenue à la main ne garde pas sa charge.', ['Choisis une baguette', 'Frotte-la avec un chiffon', 'Approche-la des confettis'], ['Le verre peut se briser : ne le serre pas trop']],
      ['chiffons-essai', 'Chiffons de laine et de soie', 'Chiffons', 'Deux carrés de tissu, propres et bien secs.', 'Échanger des électrons avec la baguette frottée.', 'Un chiffon humide ne permet presque pas de garder la charge.', ['Choisis le tissu', 'Fais plusieurs allers-retours, toujours sur la même moitié']],
      ['confettis-papier', 'Confettis de papier', 'Confettis', 'Quarante bouts de papier fin.', 'Montrer qu’un objet chargé attire à distance des objets légers.', 'Au-delà de quarante, on ne compte plus.', ['Charge la baguette', 'Approche-la : compte les confettis collés'], ['Ramasse-les après l’expérience']],
      ['etrier-fil', 'Étrier suspendu à un fil', 'Étrier', 'Fil fin et étrier métallique portant une baguette.', 'Laisser la baguette tourner sous l’effet d’une petite force.', 'Le moindre courant d’air la fait bouger.', ['Choisis la baguette suspendue et la baguette approchée', 'Fais glisser le support pour changer la distance']],
      ['electroscopes-paire', 'Deux électroscopes', 'Électroscopes', 'Tige métallique, plateau et deux feuilles d’or, dans une cage vitrée.', 'Détecter une charge : les feuilles, de même signe, s’écartent.', 'Il ne donne pas le signe de la charge.', ['Touche le plateau de gauche avec une baguette chargée', 'Observe les feuilles', 'Décharge avec le doigt'], ['Ne touche pas les feuilles, très fragiles']],
      ['barreaux-essai', 'Barreaux d’essai', 'Barreaux', 'Cuivre, acier, verre, bois sec et PVC, de même longueur.', 'Comparer des matériaux : laissent-ils passer les charges ?', 'Le bois humide conduit un peu.', ['Pose un barreau sur les deux plateaux', 'Regarde les feuilles de droite']],
      ['cuve-electrodes', 'Circuit et électrodes', 'Circuit', 'Pile plate, interrupteur, ampèremètre, DEL et deux électrodes de graphite.', 'Faire passer un courant dans une solution et mesurer son intensité.', 'L’intensité dépend aussi de la distance entre les électrodes, gardée fixe.', ['Ferme l’interrupteur', 'Lis l’ampèremètre', 'Règle la durée'], ['N’utilise jamais la prise du secteur', 'Rince les électrodes entre deux solutions']],
      ['solutions-essai', 'Solutions à tester', 'Solutions', 'Eau distillée, sucrée ou salée, eau du robinet, jus de citron, huile d’arachide.', 'Comparer les liquides conducteurs et isolants.', 'L’eau distillée conduit en réalité un tout petit peu, mais la DEL ne s’allume pas.', ['Touche le bécher pour changer de solution', 'Relève l’intensité'], ['Ne goûte pas les solutions du laboratoire']],
      ['loupe-charges', 'Vue des charges', 'Charges', 'Vue agrandie : charges positives en rouge, négatives en bleu, ions nommés.', 'Montrer ce qui se déplace.', 'Dessin symbolique : le nombre et la taille des charges ne sont pas à l’échelle.', ['Affiche ou masque la vue avec le bouton « Vue des charges »']],
    ],
  },
];

export const EQUIPEMENTS_PC_3E = equiper('physique', GROUPES);
