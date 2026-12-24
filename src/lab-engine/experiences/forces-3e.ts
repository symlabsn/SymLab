/**
 * Physique-chimie 3e, chapitre P3 « Forces ». Atelier : mesurer des forces, chercher les conditions
 * d'équilibre, changer le point d'application, comparer deux forces réciproques. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { forcesDepart, type Forces, type Poste } from '../models/forces/modele';
import { ETATS, moteurForces, type MesureForces } from '../models/forces/moteur';

type S = { montage: Forces; mesures: { n: number; donnees: MesureForces }[]; vus: string[] };
const note = (s: S, f: (d: MesureForces) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const forces3e = atelier3e({
  id: 'forces-equilibre-3e',
  moteur: moteurForces,
  dossier: 'forces',
  chapitre: 'pc-3e:P3',
  titre: 'Tirer, pousser, équilibrer',
  duree: 60,
  problematique: 'Une pastèque posée sur une table ne bouge pas, et pourtant son poids la tire vers le bas. Quelles forces agissent sur un objet au repos ?',
  objectifs: ['Mesurer la valeur d’une force et la représenter par un vecteur.', 'Trouver les conditions d’équilibre d’un solide soumis à deux forces.', 'Montrer que l’effet d’une force dépend de son point d’application, de sa direction et de sa valeur.', 'Comparer les deux forces d’une interaction.'],
  competences: ['Mesurer avec un dynamomètre', 'Faire varier un seul paramètre', 'Schématiser des forces à l’échelle'],
  prerequis: ['Poids et masse, dynamomètre (4e, P2).', 'Vecteurs : direction, sens, longueur (Maths 3e, G5).'],
  materiel: [
    ['dynamometre-50', 'Il mesure de 0 à 50 N ; son support monte et descend.'],
    ['balance-newtons', 'Son plateau indique, en newtons, la force qu’il exerce sur l’objet.'],
    ['objets-peser', 'Pastèque, sac de riz, marmite et pierre mystère.'],
    ['plaque-polystyrene', 'Très légère : on néglige son poids. Six trous pour attacher les fils.'],
    ['poulies-masses', 'Les poulies guident les fils, les masses les tendent.'],
    ['armoire-livres', 'Armoire de 40 kg, à charger de livres.'],
    ['sols-essai', 'Carrelage, ciment ou sable sous l’armoire.'],
    ['aimants-bille', 'Aimants, bille d’acier et ressort à placer face à face.'],
    ['capteurs-force', 'Chacun mesure la force subie par l’objet qu’il porte.'],
  ],
  securite: ['Ne pousse jamais une armoire par le haut : elle peut se renverser sur quelqu’un.', 'Garde les aimants puissants loin des téléphones, des cartes et des appareils médicaux.', 'Ne passe pas le pied sous un objet suspendu.'],
  hypothese: ['La pastèque est posée sur la table et ne bouge pas. À ton avis…', ['aucune force n’agit sur elle', 'seul son poids agit', 'son poids et une force de la table se compensent']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('dynamometre-50', 'balance-newtons', 'objets-peser', 'plaque-polystyrene', 'poulies-masses', 'armoire-livres', 'sols-essai', 'aimants-bille', 'capteurs-force')],
    ['poids', 'Suspends la pastèque', 'Monte le dynamomètre jusqu’à ce que le plateau n’indique plus rien, puis enregistre.', 'La force du fil est alors égale au poids.', (s) => note(s, (d) => d.poste === 'suspendre' && d.objet === 'pasteque' && d.R === 0)],
    ['table', 'Pose-la peu à peu', 'Descends le dynamomètre et enregistre deux situations où la balance porte une partie du poids.', 'Additionne chaque fois les deux forces dirigées vers le haut.', (s) => new Set(s.mesures.filter((m) => m.donnees.poste === 'suspendre' && m.donnees.objet === 'pasteque' && m.donnees.R > 0).map((m) => m.donnees.R)).size >= 2],
    ['equilibre', 'La plaque et les deux fils', 'Avec deux masses égales, lâche la plaque et enregistre quand elle s’est arrêtée.', 'Bouton « Lâcher la plaque ». Regarde la direction des deux fils.', (s) => note(s, (d) => d.poste === 'plaque' && d.equilibre)],
    ['inegales', 'Deux masses différentes', 'Change une seule des deux masses, plaque lâchée, et enregistre ce qui arrive.', 'De quel côté part la plaque ?', (s) => note(s, (d) => d.poste === 'plaque' && d.lachee && !d.equilibre)],
    ['armoire', 'Où pousser ?', 'Avec la même poussée, fais glisser l’armoire, puis fais-la basculer en changeant seulement la hauteur de tes mains. Enregistre les deux.', 'Sur le ciment, essaie 220 N à 40 cm, puis plus haut.', (s) => s.mesures.some((m) => m.donnees.poste === 'pousser' && m.donnees.etat === 'glisse' && s.mesures.some((n) => n.donnees.poste === 'pousser' && n.donnees.etat === 'bascule' && n.donnees.force === m.donnees.force))],
    ['interaction', 'Action et réaction', 'Au poste « Deux objets », enregistre la force lue par les deux capteurs pour deux distances.', 'Compare toujours les deux capteurs.', (s) => new Set(s.mesures.filter((m) => m.donnees.poste === 'aimants' && m.donnees.F > 0).map((m) => m.donnees.distance)).size >= 2],
  ],
  questions: [
    qNombre('q1', 'Une marmite de 2 kg est suspendue à un dynamomètre. Quelle valeur lit-on, en newtons (g = 10 N/kg) ?', 20, 'N', 'P = m × g = 2 × 10 = 20.', 0.5),
    qNombre('q2', 'Un sac de 40 N posé sur la balance est tiré vers le haut avec 25 N. Quelle force le plateau exerce-t-il, en newtons ?', 15, 'N', 'Les deux forces vers le haut compensent le poids : 40 − 25 = 15.', 0.5),
    qChoix('q3', 'Un solide soumis à deux forces est en équilibre si ces forces ont…', ['la même valeur et le même sens', 'la même droite d’action, des sens contraires et la même valeur', 'la même droite d’action et des valeurs différentes'], 1, 'Il faut les trois conditions à la fois.'),
    qChoix('q4', 'Pour déplacer une armoire sans la renverser, on pousse…', ['tout en haut', 'assez bas', 'peu importe la hauteur'], 1, 'Plus le point d’application est haut, plus la force tend à faire basculer l’armoire.'),
    qChoix('q5', 'Un aimant attire une bille d’acier avec une force de 1 N. La bille…', ['n’exerce aucune force sur l’aimant', 'attire l’aimant avec une force de 1 N', 'repousse l’aimant avec une force de 1 N'], 1, 'Les deux forces d’une interaction ont la même valeur et des sens contraires.'),
  ],
  conclusion: 'Une force est décrite par quatre caractéristiques : son point d’application, sa direction, son sens et sa valeur en newtons, mesurée avec un dynamomètre. Un objet au repos peut subir plusieurs forces : la pastèque suspendue est soumise à son poids et à la force du fil, de même valeur ; posée, elle est soumise à son poids et à la réaction du plateau. Un solide soumis à deux forces est en équilibre quand elles ont la même droite d’action, des sens contraires et la même valeur. L’effet d’une force dépend de son point d’application : la même poussée fait glisser l’armoire quand elle est basse et la renverse quand elle est haute. Enfin, quand un objet A agit sur un objet B, B agit sur A : les deux forces ont la même droite d’action, la même valeur et des sens contraires, mais elles ne s’exercent pas sur le même objet.',
  defis: [
    defi<S>('soulager', 'Soulager la table', 'Avec le sac de riz, règle le dynamomètre pour que le plateau n’exerce plus que 12 N, puis enregistre.', (s) => note(s, (d) => d.poste === 'suspendre' && d.objet === 'riz' && d.R === 12), 'Bravo : le fil fournit les 28 N qui manquent.', 'Le poids du sac est de 40 N.'),
    defi<S>('oblique', 'Un équilibre en pente', 'Obtiens l’équilibre de la plaque avec une poulie au moins 20 cm plus haute que l’autre, puis enregistre.', (s) => note(s, (d) => d.poste === 'plaque' && d.equilibre && Math.abs(d.poulie) >= 20), 'Bravo : la droite d’action peut être inclinée ; ce qui compte, c’est qu’elle soit la même pour les deux forces.', 'Déplace une poulie, garde deux masses égales, puis lâche la plaque.'),
    defi<S>('sable', 'Déménagement sur le sable', 'Fais glisser l’armoire chargée d’au moins 20 kg de livres sur le sable, sans la renverser. Enregistre.', (s) => note(s, (d) => d.poste === 'pousser' && d.surface === 'sable' && d.charge >= 20 && d.etat === 'glisse'), 'Bravo : une poussée forte et basse. Vider l’armoire aurait été encore plus malin !', 'Le frottement est grand : il faut plus de 400 N, et des mains très basses.'),
  ],
  limites: ['On prend g = 10 N/kg pour simplifier les calculs ; à Dakar, la valeur mesurée est proche de 9,8 N/kg.', 'Le poids de la plaque, la masse des fils et le frottement des poulies sont négligés.', 'Le frottement de l’armoire est le même au départ et pendant le glissement ; dans la réalité, il faut un effort un peu plus grand pour démarrer.', 'La variation de la force des aimants avec la distance suit une loi simplifiée ; l’égalité des deux forces, elle, est exacte.'],
  pistes: ['Avec deux dynamomètres accrochés l’un à l’autre, tirez à deux : lisez-vous toujours la même valeur ?', 'Pousse un livre posé debout avec un doigt, en bas puis en haut.', 'Cherche autour de toi un objet au repos et fais la liste des forces qu’il subit.'],
  exercices: [
    ['Le seau du puits', 'Un seau plein de 12 kg est immobile au bout de sa corde. Quelles forces subit-il et quelles sont leurs valeurs (g = 10 N/kg) ?', 'Son poids, vertical vers le bas, 120 N ; la force de la corde, verticale vers le haut, 120 N. Le seau est en équilibre.'],
    ['La lutte à la corde', 'Deux équipes tirent sur une corde, chacune avec 800 N, et rien ne bouge. Peut-on dire qu’il n’y a pas de force ?', 'Non : la corde subit deux forces de 800 N, de même droite d’action et de sens contraires. Elles se compensent.'],
    ['Le clou et l’aimant', 'Un aimant posé sur la table fait glisser un clou vers lui, mais ne bouge pas. Le clou l’attire-t-il aussi ?', 'Oui, avec la même force. L’aimant, plus lourd, est retenu par le frottement de la table ; le clou, très léger, se déplace.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'Force 1 (N)', 'Force 2 (N)', 'Observation'],
      s.mesures.map(({ n, donnees: d }) =>
        d.poste === 'suspendre' ? [n, d.texte, `fil ${fr(d.T)}`, `plateau ${fr(d.R)}`, `somme ${fr(d.T + d.R)} N`] : d.poste === 'plaque' ? [n, d.texte, fr(d.F1, 1), fr(d.F2, 1), d.lachee ? (d.equilibre ? 'équilibre' : 'pas d’équilibre') : 'plaque tenue'] : d.poste === 'pousser' ? [n, d.texte, `poussée ${fr(d.force)}`, `frottement ${fr(d.frottement)}`, ETATS[d.etat as keyof typeof ETATS]] : [n, d.texte, fr(d.F, 2), fr(d.F, 2), 'valeurs égales'],
      ),
      s.mesures.some((m) => m.donnees.poste === 'suspendre' && m.donnees.R > 0) ? ['La force du fil et celle du plateau ont toujours la même somme : le poids de l’objet.'] : [],
    ),
  montage: (mode, d) => (d === 'soulager' ? forcesDepart('suspendre', { objet: 'riz' }) : d === 'oblique' ? forcesDepart('plaque') : d === 'sable' ? forcesDepart('pousser', { surface: 'sable', charge: 20, hauteur: 100 }) : forcesDepart((['suspendre', 'plaque', 'pousser', 'aimants'].includes(mode as string) ? mode : 'suspendre') as Poste)),
});
