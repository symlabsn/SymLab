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
];

export const EQUIPEMENTS_PC_3E = equiper('physique', GROUPES);
