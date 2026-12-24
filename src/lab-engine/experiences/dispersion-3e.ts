/**
 * Physique-chimie 3e, chapitre P2 « Dispersion de la lumière blanche ». Atelier : décomposer la lumière
 * avec un prisme, la recomposer, éclairer des objets colorés, observer un arc-en-ciel. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { dispersionDepart, type Dispersion, type Poste } from '../models/dispersion/modele';
import { moteurDispersion, type MesureDispersion } from '../models/dispersion/moteur';

type S = { montage: Dispersion; mesures: { n: number; donnees: MesureDispersion }[]; vus: string[] };
const note = (s: S, f: (d: MesureDispersion) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));
const objet = (s: S, o: string, l: string) => note(s, (d) => d.poste === 'objets' && d.objet === o && d.lumiere === l);

export const dispersion3e = atelier3e({
  id: 'prisme-couleurs-3e',
  moteur: moteurDispersion,
  dossier: 'dispersion',
  chapitre: 'pc-3e:P2',
  titre: 'L’arc-en-ciel dans le verre',
  duree: 60,
  problematique: 'Une lampe blanche, un morceau de verre, et sept couleurs apparaissent sur l’écran. Viennent-elles du verre ou de la lumière ?',
  objectifs: ['Réaliser et décrire le spectre de la lumière blanche.', 'Distinguer une lumière monochromatique d’une lumière polychromatique.', 'Montrer que les couleurs réunies redonnent du blanc.', 'Expliquer la couleur d’un objet et la formation de l’arc-en-ciel.'],
  competences: ['Observer et décrire', 'Tester une hypothèse', 'Relier une expérience à un phénomène naturel'],
  prerequis: ['Réfraction de la lumière (4e, P8).', 'Mesurer un angle.'],
  materiel: [
    ['lampe-fente', 'Lampe blanche, laser rouge ou lampe à sodium, derrière une fente fine.'],
    ['prisme-verre', 'Prisme de 60° sur un plateau gradué, à faire tourner.'],
    ['filtres-couleur', 'Ils ne laissent passer qu’une partie de la lumière.'],
    ['ecran-spectre', 'Il reçoit la lumière ; la tablette en montre un agrandissement.'],
    ['disque-newton', 'Sept secteurs colorés, un moteur et un variateur de vitesse.'],
    ['objets-colores', 'Fruits, feuille, tissus et drapeau.'],
    ['lampe-couleur', 'Lampe blanche, rouge, verte ou bleue.'],
    ['pluie-soleil', 'Un paysage, une averse et un Soleil que l’on déplace.'],
  ],
  securite: ['Ne regarde jamais un faisceau laser en face, ni son reflet dans une vitre.', 'Ne regarde jamais le Soleil, même à travers un prisme ou un filtre.', 'Une lampe puissante est brûlante : laisse-la refroidir avant d’y toucher.'],
  hypothese: ['À ton avis, d’où viennent les couleurs qui sortent du prisme ?', ['le verre du prisme colore la lumière', 'elles étaient déjà mélangées dans la lumière blanche', 'l’écran les fabrique']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les huit éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('lampe-fente', 'prisme-verre', 'filtres-couleur', 'ecran-spectre', 'disque-newton', 'objets-colores', 'lampe-couleur', 'pluie-soleil')],
    ['spectre', 'Fais apparaître le spectre', 'Avec la lampe blanche, tourne le prisme jusqu’à voir les sept couleurs sur l’écran, puis enregistre.', 'Fais glisser le plateau, ou utilise le curseur : il faut une incidence proche de 60°.', (s) => note(s, (d) => d.poste === 'prisme' && d.source === 'blanche' && d.couleurs === 7)],
    ['laser', 'Et avec un laser ?', 'Remplace la lampe par le laser rouge et enregistre ce que montre l’écran.', 'Compte les couleurs sur la tablette.', (s) => note(s, (d) => d.poste === 'prisme' && d.source === 'laser' && d.couleurs === 1)],
    ['deviation', 'La plus déviée', 'Avec la lampe blanche, sans changer l’incidence, mesure la déviation du rouge puis celle du violet.', 'Choisis la « couleur mesurée », enregistre, puis recommence.', (s) => s.mesures.some((m) => m.donnees.visee === 'rouge' && m.donnees.D > 0 && m.donnees.source === 'blanche' && s.mesures.some((n) => n.donnees.visee === 'violet' && n.donnees.D > 0 && n.donnees.i === m.donnees.i && n.donnees.source === 'blanche'))],
    ['disque', 'Refaire du blanc', 'Au poste « Disque de Newton », augmente la vitesse jusqu’à voir du blanc, puis enregistre.', 'L’œil doit recevoir les sept couleurs presque en même temps.', (s) => note(s, (d) => d.poste === 'newton' && d.parait === 'blanc')],
    ['tomate', 'La tomate change de couleur', 'Au poste « Objets », éclaire la tomate en blanc, puis en vert. Enregistre les deux.', 'Sous quelle lumière paraît-elle noire ?', (s) => objet(s, 'tomate', 'blanche') && objet(s, 'tomate', 'verte')],
    ['arc', 'Fais naître un arc-en-ciel', 'Au poste « Arc-en-ciel », réunis les trois conditions : pluie, Soleil dans le dos et Soleil assez bas. Enregistre.', 'Baisse le Soleil au-dessous de 42°.', (s) => note(s, (d) => d.poste === 'arc' && d.arc)],
  ],
  questions: [
    qChoix('q1', 'La lumière blanche est…', ['une lumière pure, sans couleur', 'un mélange de lumières colorées', 'une lumière colorée par le prisme'], 1, 'Le prisme sépare des couleurs déjà présentes : la lumière blanche est polychromatique.'),
    qChoix('q2', 'Quelle est la couleur la moins déviée par le prisme ?', ['le rouge', 'le vert', 'le violet'], 0, 'Le rouge est le moins dévié et le violet est le plus dévié.'),
    qChoix('q3', 'La lumière d’un laser rouge traverse un prisme. Sur l’écran, on voit…', ['un spectre complet', 'une tache rouge', 'rien'], 1, 'Elle est monochromatique : le prisme la dévie sans la décomposer.'),
    qChoix('q4', 'Une feuille verte est éclairée par une lumière rouge. Elle paraît…', ['verte', 'jaune', 'noire'], 2, 'Elle absorbe le rouge et ne reçoit pas de vert à renvoyer.'),
    qNombre('q5', 'Le Soleil est à 20° au-dessus de l’horizon. À quelle hauteur se trouve le sommet de l’arc-en-ciel, en degrés ?', 22, '°', 'L’arc est à 42° de la direction opposée au Soleil : 42 − 20 = 22.', 1),
  ],
  conclusion: 'La lumière blanche est polychromatique : elle réunit toutes les couleurs du rouge au violet. Le verre du prisme ne les fabrique pas, il les sépare, car il dévie peu le rouge et davantage le violet : c’est la dispersion, et la bande colorée obtenue est le spectre. Une lumière monochromatique, comme celle d’un laser, est déviée mais pas décomposée. Quand l’œil reçoit toutes les couleurs à la fois, il voit du blanc, comme avec le disque de Newton. Un objet éclairé absorbe une partie de la lumière et renvoie le reste : une tomate renvoie le rouge, elle paraît noire si elle ne reçoit que du vert. Dans l’arc-en-ciel, chaque goutte de pluie joue le rôle du prisme ; il faut avoir le Soleil dans le dos, à moins de 42° de hauteur.',
  defis: [
    defi<S>('bande', 'Une seule bande', 'Avec la lampe blanche, laisse une seule couleur arriver sur l’écran, et que ce soit le vert. Enregistre.', (s) => note(s, (d) => d.poste === 'prisme' && d.source === 'blanche' && d.couleurs === 1 && d.filtre === 'vert'), 'Bravo : le filtre vert absorbe tout le reste, le prisme n’a plus rien à séparer.', 'Un filtre se place entre la lampe et le prisme.'),
    defi<S>('minimum', 'Le minimum de déviation', 'Règle le prisme pour que le jaune soit le moins dévié possible, puis enregistre sa déviation.', (s) => note(s, (d) => d.source === 'blanche' && d.visee === 'jaune' && d.D > 0 && Math.abs(d.i - 63) <= 1), 'Bravo : dans cette position, la lumière traverse le prisme de façon symétrique.', 'Mesure le jaune et tourne le prisme degré par degré : la déviation baisse, puis remonte.'),
    defi<S>('drapeau', 'Le drapeau trompeur', 'Trouve la lampe sous laquelle on ne distingue plus le jaune du rouge sur le drapeau, puis enregistre.', (s) => objet(s, 'drapeau', 'rouge'), 'Bravo : le jaune et le rouge renvoient tous deux la lumière rouge, le vert devient noir.', 'Le jaune renvoie à la fois du rouge et du vert.'),
  ],
  limites: ['Le spectre réel passe d’une couleur à l’autre sans coupure ; les sept noms sont une convention.', 'Le verre choisi est un flint très dispersif : avec un verre ordinaire, le spectre serait trois à quatre fois plus étroit.', 'Un objet est décrit par trois nombres (part de rouge, de vert et de bleu renvoyée) ; les filtres sont parfaits.', 'Le disque de Newton réel donne plutôt un blanc grisâtre. L’arc-en-ciel est dessiné un peu plus large qu’en réalité, et l’angle de 42° vaut pour des gouttes bien rondes.'],
  pistes: ['Pose un verre d’eau au bord d’une fenêtre ensoleillée, une feuille blanche au sol, et cherche un spectre.', 'Dos au Soleil, pulvérise un fin nuage d’eau avec un tuyau : à quelle heure vois-tu le mieux l’arc-en-ciel ?', 'Regarde l’envers d’un CD sous une lampe blanche, puis sous une lampe de rue orangée : compare les couleurs.'],
  exercices: [
    ['La boutique de tissus', 'Aïda choisit un pagne bleu dans une boutique éclairée par des tubes jaune orangé. Dehors, la couleur lui paraît différente. Pourquoi ?', 'La lampe jaune orangé envoie très peu de bleu : le tissu ne peut presque rien renvoyer et paraît sombre. Au soleil, il reçoit du bleu et le renvoie.'],
    ['Marcher la nuit', 'Sur une route sans éclairage, quel vêtement est le plus visible dans les phares : un boubou blanc ou un boubou noir ? Justifie.', 'Le blanc : il renvoie presque toute la lumière des phares, alors que le noir l’absorbe.'],
    ['À quelle heure ?', 'Au Sénégal, une averse tombe à midi, le Soleil est à 75° de hauteur. Peut-on voir un arc-en-ciel ?', 'Non : le Soleil est au-dessus de 42°, l’arc serait sous l’horizon. Il faut attendre la fin de l’après-midi.'],
  ],
  analyse: (s) => {
    const d = (c: string) => s.mesures.find((m) => m.donnees.visee === c && m.donnees.D > 0 && m.donnees.source === 'blanche');
    const [r, v] = [d('rouge'), d('violet')];
    return tableau(['n°', 'Situation', 'Déviation (°)', 'Observation'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.poste === 'prisme' && x.D ? fr(x.D, 1) : '—', x.poste === 'prisme' ? `${x.couleurs} couleur(s)` : x.poste === 'newton' ? x.parait : x.poste === 'objets' ? x.vues.replaceAll(',', ', ') : x.arc ? 'arc-en-ciel' : 'pas d’arc']), r && v && r.donnees.i === v.donnees.i ? [`Pour la même incidence, le violet est dévié de ${fr(v.donnees.D - r.donnees.D, 1)}° de plus que le rouge.`] : []);
  },
  montage: (mode, d) => (d === 'bande' ? dispersionDepart('prisme', { i: 62 }) : d === 'minimum' ? dispersionDepart('prisme', { i: 75, visee: 'jaune' }) : d === 'drapeau' ? dispersionDepart('objets', { objet: 'drapeau' }) : dispersionDepart((['prisme', 'newton', 'objets', 'arc'].includes(mode as string) ? mode : 'prisme') as Poste)),
});
