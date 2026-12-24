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
];

export const EQUIPEMENTS_PC_3E = equiper('physique', GROUPES);
