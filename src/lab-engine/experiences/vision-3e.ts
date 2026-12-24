/**
 * SVT 3e, leçon L2 « Étude de la vision ». Atelier : disséquer un œil de bœuf, faire la mise au point, corriger la vue
 * de six patients. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { visionDepart, type Partie, type Poste, type Vision } from '../models/vision/modele';
import { moteurVision, type MesureVision } from '../models/vision/moteur';

type S = { montage: Vision; mesures: { n: number; donnees: MesureVision }[]; vus: string[] };
const notes = (s: S, poste: Poste) => s.mesures.map((m) => m.donnees).filter((d) => d && d.poste === poste);
const parties = (s: S) => new Set(notes(s, 'dissection').map((d) => d.partie).filter(Boolean) as Partie[]);
const gueris = (s: S) => new Set(notes(s, 'consultation').filter((d) => d.corrige && d.juste).map((d) => d.patient));

export const vision3e = atelier3e({
  id: 'vision-3e',
  moteur: moteurVision,
  dossier: 'vision',
  chapitre: 'svt-3e:L2',
  titre: 'Voir net, de loin et de près',
  duree: 60,
  problematique: 'Comment l’œil forme-t-il une image nette d’un baobab lointain, puis d’un message tenu dans la main ? Et pourquoi certaines personnes ont-elles besoin de lunettes ?',
  objectifs: ['Reconnaître les parties de l’œil et leur rôle.', 'Expliquer l’accommodation et le rôle de la pupille.', 'Dire où se forme l’image dans un œil myope, hypermétrope, presbyte ou astigmate.', 'Choisir le verre qui corrige chaque défaut.'],
  competences: ['Suivre un protocole de dissection', 'Régler un seul paramètre à la fois', 'Poser un diagnostic à partir de tests'],
  prerequis: ['Récepteur, nerf, centre nerveux (L1).', 'Lentille convergente et lentille divergente (physique, P1).'],
  materiel: [
    ['oeil-boeuf', 'Un œil de bœuf : il ressemble beaucoup au nôtre.'],
    ['trousse-dissection', 'Des ciseaux fins et des pinces, un geste à la fois.'],
    ['loupe-journal', 'On pose le cristallin sur une page : que deviennent les lettres ?'],
    ['oeil-coupe', 'Un œil agrandi et ouvert : le cristallin se bombe devant toi.'],
    ['livre-rail', 'Un téléphone qui glisse sur un rail, de 7 cm à 5 m.'],
    ['oeil-vivant', 'Un œil vu de face : la pupille réagit à la lumière.'],
    ['patient-vue', 'Six personnes viennent en consultation.'],
    ['verres-correcteurs', 'Convergent, divergent ou cylindrique, de 0,5 à 4 dioptries.'],
    ['vue-patient', 'L’écran montre ce que le patient voit vraiment.'],
  ],
  securite: ['Dissection réelle : gants, lunettes de protection, ciseaux à bouts ronds, et lavage des mains au savon.', 'Ne regarde jamais le Soleil, même avec des lunettes de soleil : il brûle la rétine sans douleur.', 'Seul un ophtalmologiste ou un opticien formé peut prescrire des lunettes.'],
  hypothese: ['Quand tu passes du baobab lointain à ton téléphone, qu’est-ce qui change dans ton œil ?', ['la rétine avance', 'le cristallin se bombe', 'la cornée se ferme']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('oeil-boeuf', 'trousse-dissection', 'loupe-journal', 'oeil-coupe', 'livre-rail', 'oeil-vivant', 'patient-vue', 'verres-correcteurs', 'vue-patient')],
    ['dissection', 'Ouvre l’œil', 'Fais les sept gestes dans l’ordre et enregistre à la fin.', 'Va de l’avant vers l’arrière, comme la lumière.', (s) => notes(s, 'dissection').some((d) => d.etape === 7)],
    ['roles', 'À quoi sert chaque partie ?', 'Touche le cristallin, l’iris, la rétine et le nerf optique ; enregistre chacun.', 'Le rôle s’affiche dans la frise, sous la scène.', (s) => (['cristallin', 'iris', 'retine', 'nerf'] as Partie[]).every((p) => parties(s).has(p))],
    ['mise-au-point', 'De loin, puis de près', 'Au poste « Mise au point », enregistre une image nette de loin, puis une image nette à 25 cm.', 'De près, règle le cristallin jusqu’à ce que le point rouge devienne vert.', (s) => notes(s, 'accommodation').some((d) => d.net && d.distance >= 1000) && notes(s, 'accommodation').some((d) => d.net && d.distance <= 25)],
    ['age', 'Le point le plus proche', 'Pour deux âges qui diffèrent d’au moins 20 ans, enregistre l’image nette la plus proche possible.', 'Bombe le cristallin au maximum, puis cherche la plus petite distance nette.', (s) => {
      const l = notes(s, 'accommodation').filter((d) => d.net && d.distance < 1000 && d.distance <= 160 / Math.max(0.5, d.effort) && d.effort >= 1);
      return l.some((a) => l.some((b) => Math.abs(a.age - b.age) >= 20 && (a.age - b.age) * (a.distance - b.distance) > 0));
    }],
    ['pupille', 'La pupille', 'Enregistre la pupille dans la nuit, puis en plein soleil.', 'Change seulement la lumière.', (s) => notes(s, 'accommodation').some((d) => d.pupille >= 7.4) && notes(s, 'accommodation').some((d) => d.pupille <= 2.6)],
    ['consultation', 'Trois patients', 'Reçois Awa, Ibou et Modou : teste, propose un diagnostic, trouve le verre et enregistre quand la vue est corrigée.', 'Compare la vision de loin et de près avant de choisir un verre.', (s) => ['awa', 'ibou', 'modou'].every((p) => gueris(s).has(p))],
  ],
  questions: [
    qChoix('q1', 'Dans quel ordre la lumière traverse-t-elle l’œil ?', ['cornée, humeur aqueuse, cristallin, humeur vitrée, rétine', 'cornée, cristallin, humeur aqueuse, humeur vitrée, rétine', 'iris, rétine, cristallin, humeur vitrée'], 0, 'C’est l’ordre de la dissection, de l’avant vers l’arrière.'),
    qChoix('q2', 'Pendant l’accommodation, le cristallin :', ['se bombe et devient plus convergent', 's’aplatit et devient moins convergent', 'recule vers la rétine'], 0, 'De près, la lumière arrive plus écartée : il faut une lentille plus convergente pour ramener l’image sur la rétine.'),
    qNombre('q3', 'À 50 ans, l’accommodation maximale est d’environ 2 δ. À quelle distance minimale, en centimètres, cette personne voit-elle net ?', 50, 'cm', '100 ÷ 2 = 50 cm : elle éloigne son livre.', 1),
    qChoix('q4', 'Un élève lit bien son cahier, mais pas le tableau. Quel est son défaut, et quel verre lui faut-il ?', ['myopie, verre divergent', 'hypermétropie, verre convergent', 'presbytie, verre convergent'], 0, 'L’image des objets lointains se forme avant la rétine : le verre divergent la repousse vers l’arrière.'),
    qNombre('q5', 'La pupille passe de 2 mm à 8 mm de diamètre. Par combien la surface qui laisse entrer la lumière est-elle multipliée ?', 16, '', '8 ÷ 2 = 4 ; la surface est multipliée par 4 × 4 = 16.', 0.1),
  ],
  conclusion: 'La lumière traverse les milieux transparents de l’œil (cornée, humeur aqueuse, cristallin, humeur vitrée) et forme une image sur la rétine. Les cellules de la rétine changent la lumière en message nerveux, que le nerf optique conduit au cerveau. L’iris règle la quantité de lumière. Pour voir de près, le cristallin se bombe : c’est l’accommodation. Elle diminue avec l’âge, c’est la presbytie. Dans un œil myope, trop long, l’image se forme avant la rétine : un verre divergent la recule. Dans un œil hypermétrope, trop court, elle se forme derrière : un verre convergent l’avance. Un verre cylindrique corrige l’astigmatisme.',
  defis: [
    defi<S>('grand-mere', 'Sans lunettes', 'Une grand-mère de 60 ans a oublié ses lunettes. Trouve la plus petite distance où elle lit encore net, et enregistre.', (s) => notes(s, 'accommodation').some((d) => d.age === 60 && d.net && d.distance <= 100), 'Bravo : il lui faut environ un mètre. Ses bras sont trop courts, d’où les lunettes !', 'Bombe le cristallin au maximum, puis rapproche le téléphone peu à peu.'),
    defi<S>('mystere', 'La nouvelle patiente', 'Khady arrive. Trouve son défaut et le verre qui lui convient, puis enregistre.', (s) => gueris(s).has('mystere'), 'Bravo : myopie légère, corrigée par un verre divergent de 1,5 δ. Un verre trop fort la fatiguerait.', 'Teste de loin puis de près. Cherche ensuite la force : pas trop faible, pas trop forte.'),
    defi<S>('cadran', 'Le H et le N', 'Fatou confond certaines lettres. Trouve pourquoi et corrige sa vue, puis enregistre.', (s) => gueris(s).has('fatou'), 'Bravo : astigmatisme. Un verre cylindrique agit dans un seul sens.', 'Montre-lui le cadran rayé : quels traits sont flous ?'),
  ],
  limites: ['L’accommodation maximale selon l’âge est un ordre de grandeur : elle varie d’une personne à l’autre.', 'Le bœuf a une pupille ovale et un fond d’œil bleu-vert brillant ; l’Homme a une pupille ronde et un fond orangé.', 'Le décalage de l’image et la longueur des yeux myopes ou hypermétropes sont exagérés pour être visibles.', 'La pupille dépend aussi de l’âge et des émotions, pas seulement de la lumière.', 'Un vrai examen de la vue se fait œil par œil, avec d’autres instruments.'],
  pistes: ['Ferme un œil, regarde un doigt à 30 cm puis le mur : tu sens ton œil « changer de réglage ».', 'Trouve ton point aveugle : dessine une croix et un point à 8 cm l’un de l’autre, fixe la croix d’un œil et approche la feuille.', 'Demande autour de toi à quel âge les gens ont commencé à porter des lunettes pour lire.'],
  exercices: [
    ['Légende', 'Cite les trois membranes de la paroi de l’œil, de l’extérieur vers l’intérieur.', 'La sclérotique, la choroïde, la rétine.'],
    ['Placer les élèves', 'Dans une classe, certains élèves sont myopes et n’ont pas encore de lunettes. Où les placer ?', 'Devant, près du tableau : un œil myope voit net de près. Il faut aussi prévenir la famille pour une consultation.'],
    ['Lunettes de grand-père', 'Grand-père retire ses lunettes de lecture pour regarder au loin. Explique.', 'Le verre convergent remplace l’accommodation perdue pour voir de près. De loin, il ferait converger la lumière trop tôt : l’image serait floue.'],
  ],
  analyse: (s) => {
    const nom = { dissection: 'dissection', accommodation: 'mise au point', consultation: 'consultation' } as Record<string, string>;
    const lignes = s.mesures.filter((x) => x.donnees).map(({ n, donnees: d }) => { const [a, ...b] = d.texte.split(' : '); return [n, nom[d.poste], a, b.join(' : ')]; });
    const c: string[] = [];
    const a = notes(s, 'accommodation').filter((d) => d.net);
    if (a.some((d) => d.distance >= 1000 && d.effort < 0.4) && a.some((d) => d.distance <= 30 && d.effort > 2)) c.push('De loin, le cristallin est au repos ; de près, il se bombe : c’est l’accommodation.');
    if (notes(s, 'accommodation').some((d) => d.pupille >= 7) && notes(s, 'accommodation').some((d) => d.pupille <= 3)) c.push('La pupille se ferme à la lumière et s’ouvre dans l’obscurité.');
    if (gueris(s).has('awa')) c.push('Le verre divergent ramène sur la rétine l’image d’un œil myope.');
    if (gueris(s).has('ibou') || gueris(s).has('modou')) c.push('Le verre convergent aide l’œil hypermétrope et l’œil presbyte.');
    return tableau(['n°', 'Poste', 'Essai', 'Résultat'], lignes, c);
  },
  montage: (mode, d) => (d === 'grand-mere' ? visionDepart('accommodation', { age: 60, distance: 25 }) : d === 'mystere' ? visionDepart('consultation', { patient: 'mystere' }) : d === 'cadran' ? visionDepart('consultation', { patient: 'fatou' }) : visionDepart((['dissection', 'accommodation', 'consultation'].includes(mode as string) ? mode : 'dissection') as Poste)),
});
