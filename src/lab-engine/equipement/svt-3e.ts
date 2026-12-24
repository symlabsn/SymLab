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
];

export const EQUIPEMENTS_SVT_3E = equiper('svt', GROUPES);
