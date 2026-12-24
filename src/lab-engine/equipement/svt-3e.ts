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
];

export const EQUIPEMENTS_SVT_3E = equiper('svt', GROUPES);
