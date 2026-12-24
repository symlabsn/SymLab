/**
 * Physique-chimie 3e, chapitre C3 « Propriétés chimiques des métaux usuels ». Atelier : cinq métaux à l'air, dans la
 * flamme et dans un acide dilué. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { MYSTERE, metauxDepart, type Metaux, type Poste } from '../models/metaux/modele';
import { moteurMetaux, type MesureMetaux } from '../models/metaux/moteur';

type S = { montage: Metaux; mesures: { n: number; donnees: MesureMetaux }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter(Boolean);
const note = (s: S, f: (d: MesureMetaux) => boolean) => faits(s).some(f);

export const metaux3e = atelier3e({
  id: 'metaux-usuels-3e',
  moteur: moteurMetaux,
  dossier: 'metaux',
  chapitre: 'pc-3e:C3',
  titre: 'Cinq métaux à l’épreuve',
  duree: 60,
  problematique: 'Pourquoi fait-on des toits en zinc, des fils en cuivre et pas de marmite en zinc pour les plats acides ?',
  objectifs: ['Distinguer l’aluminium, le zinc, le fer, le plomb et le cuivre.', 'Observer l’action de l’air humide sur les métaux et le rôle de la couche formée.', 'Réaliser l’oxydation à chaud d’un métal et écrire son équation-bilan.', 'Observer l’action d’un acide dilué, identifier le dihydrogène et calculer son volume.'],
  competences: ['Comparer des métaux avec plusieurs essais', 'Suivre une masse pendant une réaction', 'Identifier un gaz par un test'],
  prerequis: ['Équation-bilan, ions (4e, C5).', 'Acides et ions H⁺ (C2).', 'Quantité de matière, n = m ÷ M.'],
  materiel: [
    ['lames-metaux', 'Lames de 20 cm³ en aluminium, zinc, fer, plomb et cuivre.'],
    ['presentoir-air', 'Il tient les lames inclinées à l’air libre, sur la côte ou à l’intérieur du pays.'],
    ['aimant-metaux', 'Parmi ces cinq métaux, il n’attire que le fer.'],
    ['balance-metaux', 'Elle compare les masses pour un même volume et suit une oxydation.'],
    ['chalumeau-metaux', 'Sa flamme démarre l’oxydation du métal.'],
    ['dioxygene-metaux', 'Dans le dioxygène pur, la réaction est beaucoup plus vive que dans l’air.'],
    ['tubes-metaux', 'Un ruban de 0,1 g de chaque métal, recouvert d’acide dilué.'],
    ['allumette-metaux', 'Elle fait détoner le dihydrogène à l’entrée d’un tube.'],
    ['cuve-gaz', 'Le gaz chasse l’eau de l’éprouvette retournée : on lit son volume.'],
  ],
  securite: ['Le dihydrogène explose avec l’air : pas de flamme près d’un grand volume de gaz, aère la salle.', 'Le professeur seul brûle les métaux : lunettes foncées pour l’aluminium, plaque réfractaire sous la coupelle.', 'Le plomb et son oxyde sont toxiques : gants, hotte, lavage des mains, jamais dans la cuisine.', 'Lunettes et gants pour verser un acide.'],
  hypothese: ['On laisse dehors, près de la mer, une lame de fer et une lame d’aluminium. À ton avis, laquelle sera la plus abîmée après dix ans ?', ['la lame de fer', 'la lame d’aluminium', 'les deux de la même façon']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('lames-metaux', 'presentoir-air', 'aimant-metaux', 'balance-metaux', 'chalumeau-metaux', 'dioxygene-metaux', 'tubes-metaux', 'allumette-metaux', 'cuve-gaz')],
    ['cartes', 'La carte d’identité', 'Essaie l’aimant et la balance sur le fer et sur le cuivre, et enregistre chaque lame.', 'Clique sur une lame, puis sur « Approcher l’aimant » et « Peser la lame ».', (s) => (['fer', 'cuivre'] as const).every((x) => note(s, (d) => d.poste === 'lames' && d.metal === x && d.aimant !== null && d.masse !== null))],
    ['air', 'Cinq ans dehors', 'Laisse les lames cinq ans ou plus à l’air de la côte. Enregistre le fer, puis l’aluminium.', '« Laisser passer du temps » avance d’une durée à la suivante.', (s) => (['fer', 'aluminium'] as const).every((x) => note(s, (d) => d.poste === 'lames' && d.metal === x && d.climat === 'mer' && d.ans >= 5))],
    ['flamme', 'Le fer qui brûle', 'Au poste « Dans la flamme », brûle de la paille de fer dans le dioxygène pur et enregistre la masse à la fin.', 'Ouvre le dioxygène, puis chauffe jusqu’à la fin de la réaction.', (s) => note(s, (d) => d.poste === 'chauffer' && d.metal === 'fer' && d.gaz === 'o2' && d.fini)],
    ['acide', 'Cinq tubes, un acide', 'Verse l’acide chlorhydrique et attends. Enregistre un métal qui fait des bulles et le tube du cuivre.', 'Clique sur un tube pour le choisir ; la loupe montre sa surface.', (s) => note(s, (d) => d.poste === 'tubes' && d.acide === 'chlorhydrique' && d.reagit) && note(s, (d) => d.poste === 'tubes' && d.acide === 'chlorhydrique' && d.metal === 'cuivre')],
    ['pop', 'Quel est ce gaz ?', 'Présente l’allumette à l’entrée d’un tube où le gaz se dégage et enregistre quand il « aboie ».', 'Il faut assez de gaz : attends quelques minutes.', (s) => note(s, (d) => d.poste === 'tubes' && d.pop === true)],
    ['volume', 'Mesurer le gaz', 'Au dernier poste, fais réagir 0,65 g de zinc jusqu’au bout et enregistre le volume de gaz.', 'Lis l’éprouvette retournée : le zéro est en haut.', (s) => note(s, (d) => d.poste === 'volume' && d.metal === 'zinc' && d.fini && Math.abs((d.masse as number) - 0.65) < 0.001)],
  ],
  questions: [
    qChoix('q1', 'Pourquoi la rouille ne protège-t-elle pas le fer ?', ['Elle est poreuse : l’air et l’eau la traversent.', 'Elle est trop dure.', 'Elle est attirée par l’aimant.'], 0, 'L’air humide continue d’atteindre le fer sous la rouille. L’alumine, elle, est compacte.'),
    qChoix('q2', 'Quels sont les métaux attaqués par l’acide chlorhydrique dilué ?', ['Aluminium, zinc et fer', 'Cuivre et plomb', 'Tous les cinq'], 0, 'Dans les tubes du cuivre et du plomb, on ne voit aucune bulle.'),
    qChoix('q3', 'Quel est le gaz qui « aboie » à la flamme ?', ['le dioxygène', 'le dioxyde de carbone', 'le dihydrogène'], 2, 'Le dihydrogène brûle avec une petite détonation : 2 H₂ + O₂ → 2 H₂O.'),
    qNombre('q4', 'On brûle complètement 5,6 g de fer. On obtient 7,73 g d’oxyde magnétique. Quelle masse de dioxygène a réagi, en g ?', 2.13, 'g', '7,73 - 5,6 = 2,13 : la masse se conserve.', 0.02),
    qNombre('q5', 'On attaque 0,65 g de zinc (M = 65 g/mol) par un excès d’acide. Quel volume de dihydrogène obtient-on, en mL (24 L/mol) ?', 240, 'mL', 'n = 0,65 ÷ 65 = 0,01 mol ; V = 0,01 × 24 = 0,24 L, soit 240 mL.', 3),
  ],
  conclusion: 'À l’air humide, les métaux usuels se couvrent d’une couche. Celle de l’aluminium (alumine), du zinc, du plomb et du cuivre est compacte et protège le métal ; la rouille du fer est poreuse et le laisse se détruire. À chaud, un métal fixe du dioxygène et donne un oxyde : 3 Fe + 2 O₂ → Fe₃O₄, 4 Al + 3 O₂ → 2 Al₂O₃, 2 Zn + O₂ → 2 ZnO, 2 Cu + O₂ → 2 CuO ; la masse solide augmente de la masse du dioxygène fixé. Les acides chlorhydrique et sulfurique dilués attaquent l’aluminium, le zinc et le fer : le métal passe en solution sous forme d’ions et il se dégage du dihydrogène, par exemple Zn + 2 H⁺ → Zn²⁺ + H₂. Ils n’attaquent pas le cuivre, et pratiquement pas le plomb.',
  defis: [
    defi<S>('mystere', 'La lame peinte', 'Une lame X est peinte en blanc. Trouve son métal avec tes essais, règle « Ma réponse », pèse-la puis enregistre.', (s) => note(s, (d) => d.poste === 'lames' && d.metal === 'X' && d.masse !== null && d.reponse === MYSTERE), 'Bravo : 142 g pour 20 cm³, soit 7,1 g/cm³, et l’aimant ne l’attire pas : c’est du zinc.', 'Calcule la masse volumique : masse ÷ 20 cm³, et vérifie avec l’aimant.'),
    defi<S>('oxyde', 'Du noir au gramme près', 'Prépare 2,9 g d’oxyde magnétique de fer Fe₃O₄ : choisis la masse de fer, brûle-la entièrement et enregistre.', (s) => note(s, (d) => d.poste === 'chauffer' && d.metal === 'fer' && d.fini && Math.abs(d.oxyde - 2.9) < 0.03), 'Bravo : 168 g de fer donnent 232 g d’oxyde, donc 2,1 g de fer en donnent 2,9 g.', '3 moles de fer (168 g) donnent 1 mole de Fe₃O₄ (232 g) : fais un tableau de proportionnalité.'),
    defi<S>('gaz', 'Autant avec l’aluminium', 'Obtiens 240 mL de dihydrogène, à 5 mL près, avec de l’aluminium entièrement consommé, puis enregistre.', (s) => note(s, (d) => d.poste === 'volume' && d.metal === 'aluminium' && d.fini && Math.abs(d.h2 - 240) <= 5), 'Bravo : 0,18 g d’aluminium suffisent, là où il faut 0,65 g de zinc.', '2 Al donnent 3 H₂. Pour 0,01 mol de H₂, il faut 0,01 × 2 ÷ 3 mole d’aluminium, et assez d’acide.'),
  ],
  limites: ['Les vitesses d’usure à l’air sont des ordres de grandeur pour un climat sec et pour une côte très salée ; un métal réel s’use aussi par piqûres.', 'Les durées dans la flamme et dans l’acide dépendent de la taille des morceaux, de la température et de la pureté du métal.', 'La fumée d’oxyde de zinc ou d’aluminium emporte un peu de matière ; ici toute la matière reste dans la coupelle.', 'Le plomb est en réalité très lentement attaqué par l’acide chlorhydrique : on ne voit rien à l’échelle d’une séance.', 'Le volume molaire est pris égal à 24 L/mol, à la température de la salle.'],
  pistes: ['Observe chez toi trois objets en métal placés dehors : lequel a changé, et de quelle couleur ?', 'Pose un clou dans de l’eau du robinet, un autre dans de l’eau salée et un troisième dans de l’huile, puis compare après une semaine.', 'Cherche pourquoi on ne garde pas une sauce au citron ou au tamarin dans une casserole en aluminium.'],
  exercices: [
    ['Deux lames', 'Comment distinguer une lame de zinc d’une lame de cuivre, de deux façons ?', 'Par la couleur : le zinc est gris, le cuivre est rouge orangé. Par l’acide chlorhydrique dilué : le zinc fait des bulles de dihydrogène, le cuivre ne réagit pas.'],
    ['L’alumine', 'On brûle 5,4 g d’aluminium. Quelle masse de dioxygène réagit (4 Al + 3 O₂ → 2 Al₂O₃) ?', '108 g d’aluminium fixent 96 g de dioxygène : 5,4 × 96 ÷ 108 = 4,8 g.'],
    ['Le bon pot', 'On veut conserver de l’acide sulfurique dilué. On a un pot en fer, un pot en cuivre et un pot en zinc. Lequel choisir ?', 'Le pot en cuivre : l’acide sulfurique dilué attaque le fer et le zinc en donnant du dihydrogène, mais pas le cuivre.'],
  ],
  analyse: (s) => {
    const f = faits(s);
    const ligne = ({ n, donnees: d }: S['mesures'][number]) =>
      d.poste === 'lames'
        ? [n, d.texte.split(',')[0], 'à l’air', d.couche === 'aucune' ? 'lame neuve' : d.couche, d.masse === null ? '-' : `${fr(d.masse, 0)} g`]
        : d.poste === 'chauffer'
          ? [n, d.texte.split(' chauffé')[0], d.gaz === 'air' ? 'flamme, air' : 'flamme, dioxygène', `${fr(d.oxyde, 2)} g d’oxyde`, `${fr(d.masse as number, 2)} g`]
          : [n, d.texte.split(',')[0].replace(/^.* g de /, ''), d.poste === 'tubes' ? 'tube d’acide' : 'flacon', d.h2 > 0 ? `${fr(d.h2, d.poste === 'tubes' ? 1 : 0)} mL de gaz${d.pop ? ', « pop »' : ''}` : 'aucune bulle', d.masse === null ? '0,1 g' : `${fr(d.masse, 2)} g`];
    const conclusions: string[] = [];
    if (note(s, (d) => d.couche === 'rouille') && note(s, (d) => d.couche === 'alumine')) conclusions.push('La rouille laisse passer l’air : le fer s’abîme. L’alumine est compacte : l’aluminium est protégé.');
    if (note(s, (d) => d.poste === 'tubes' && d.reagit) && note(s, (d) => d.poste === 'tubes' && d.metal === 'cuivre' && !d.reagit)) conclusions.push('L’acide dilué attaque certains métaux en donnant du dihydrogène ; il n’attaque pas le cuivre.');
    return tableau(['n°', 'Métal', 'Où', 'Observation', 'Masse'], f.length ? s.mesures.map(ligne) : [], conclusions);
  },
  montage: (mode, d) => (d === 'mystere' ? metauxDepart('lames', { mystere: true, lame: 'X' }) : d === 'oxyde' ? metauxDepart('chauffer', { metal: 'fer' }) : d === 'gaz' ? metauxDepart('volume', { metal: 'aluminium' }) : metauxDepart((['lames', 'chauffer', 'tubes', 'volume'].includes(mode as string) ? mode : 'lames') as Poste)),
});
