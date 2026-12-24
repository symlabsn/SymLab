/**
 * Physique-chimie 4e, chapitre P8 « Réflexion et réfraction de la lumière ». Atelier : disque gradué,
 * image dans une vitre, blocs transparents et pièce cachée dans l'eau.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { reflexionDepart, type Reflexion } from '../models/reflexion/modele';
import { moteurReflexion, texteR, type MesureReflexion } from '../models/reflexion/moteur';

type S = { montage: Reflexion; mesures: { n: number; donnees: MesureReflexion }[]; vus: string[] };
const releve = (s: S, f: (d: MesureReflexion) => boolean) => donnees(s).some(f);

export const reflexion4e = atelier4e({
  id: 'reflexion-refraction-4e',
  moteur: moteurReflexion,
  dossier: 'reflexion',
  chapitre: 'pc-4e:P8',
  titre: 'La lumière rebondit, la lumière plie',
  duree: 60,
  problematique: 'Dans un miroir, une bougie semble brûler derrière le mur. Au fond d’une bassine, une pièce cachée réapparaît quand on verse de l’eau. Que fait la lumière dans ces deux cas ?',
  objectifs: ['Mesurer un angle d’incidence, de réflexion et de réfraction depuis la normale.', 'Vérifier la loi de la réflexion.', 'Situer l’image donnée par un miroir plan.', 'Décrire la réfraction entre l’air, l’eau et le verre.'],
  competences: ['Mesurer un angle', 'Établir une loi', 'Expliquer une observation'],
  prerequis: ['Propagation rectiligne de la lumière.', 'Mesurer un angle.', 'Symétrie orthogonale.'],
  materiel: [
    ['disque-gradue', 'Disque gradué en degrés, le zéro est sur la normale.'],
    ['lanterne-fente', 'Elle envoie un rayon fin et tourne autour du disque.'],
    ['miroir-plan', 'Miroir posé au centre du disque.'],
    ['demi-cylindres', 'Blocs d’eau, de plexiglas, de verre, et un bloc mystère.'],
    ['vitre-bougies', 'Vitre verticale : elle reflète et laisse voir derrière.'],
    ['bougie-objet', 'Bougie allumée devant la vitre.'],
    ['bougie-temoin', 'Bougie éteinte derrière la vitre.'],
    ['bassine-piece', 'Une pièce et un bâton dans une bassine.'],
    ['broc-eau', 'Pour verser l’eau, de 0 à 10 cm.'],
    ['oeil-observateur', 'Il ne bouge pas pendant l’expérience.'],
  ],
  securite: ['Ne dirige jamais un faisceau laser ou un reflet du Soleil vers des yeux.', 'Le bord d’une vitre ou d’un miroir coupe.', 'Éloigne tout ce qui brûle de la bougie.'],
  hypothese: ['La lumière arrive sur un miroir à 30° de la normale. Elle repart…', ['à 30° de l’autre côté', 'à 60°', 'le long de la normale']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('disque-gradue', 'lanterne-fente', 'miroir-plan', 'demi-cylindres', 'vitre-bougies', 'bougie-objet', 'bougie-temoin', 'bassine-piece', 'broc-eau', 'oeil-observateur')],
    ['reflexion', 'Trois angles', 'Au poste « Miroir et disque », note l’angle de réflexion pour trois angles d’incidence différents, puis enregistre.', 'Touche la lanterne ou utilise les flèches.', (s) => releve(s, (d) => d.notesM.length >= 3)],
    ['loi', 'La loi', 'Choisis dans les réglages la phrase qui correspond à toutes tes notes, puis enregistre.', 'Compare les deux nombres de chaque ligne.', (s) => releve(s, (d) => d.loi === 'egal' && d.notesM.length >= 3)],
    ['image', 'Où est l’image ?', 'Avec les bougies, déplace le témoin jusqu’à ce qu’il semble allumé. Note deux positions différentes, puis enregistre.', 'Le témoin doit être aussi loin de la vitre que la bougie allumée.', (s) => releve(s, (d) => d.notesI.filter((n) => n.juste).length >= 2)],
    ['eau', 'Entrer dans l’eau', 'Avec le bloc d’eau, note l’angle de réfraction pour trois angles d’incidence, puis enregistre.', 'Lis l’angle vert, sous la surface.', (s) => releve(s, (d) => d.notesR.filter((n) => n.bloc === 'eau' && n.sens === 'entre').length >= 3)],
    ['verre', 'Eau ou verre ?', 'Note, pour le même angle d’incidence d’au moins 30°, l’angle de réfraction dans l’eau et dans le verre, puis enregistre.', 'Change de bloc sans toucher à la lanterne.', (s) => releve(s, (d) => d.notesR.some((n) => n.sens === 'entre' && n.bloc === 'eau' && n.i >= 30 && d.notesR.some((x) => x.sens === 'entre' && x.bloc === 'verre' && x.i === n.i)))],
    ['sortie', 'Sortir du bloc', 'Retourne le bloc : la lumière va vers l’air. Note un angle où elle sort et un angle où elle ne sort plus, puis enregistre.', 'Augmente l’angle jusqu’à la réflexion totale.', (s) => releve(s, (d) => d.notesR.some((n) => n.sens === 'sort' && n.r === null) && d.notesR.some((n) => n.sens === 'sort' && n.r !== null && n.i > 0))],
    ['piece', 'La pièce revient', 'Note la bassine sans eau, puis avec assez d’eau pour voir la pièce. Enregistre.', 'Regarde à la place de l’œil et verse.', (s) => releve(s, (d) => d.notesP.some((n) => n.eau === 0) && d.notesP.some((n) => n.visible))],
  ],
  questions: [
    qChoix('q1', 'L’angle d’incidence se mesure entre le rayon incident et…', ['la surface du miroir', 'la normale', 'le rayon réfléchi'], 1, 'La normale est perpendiculaire au miroir au point d’incidence.'),
    qNombre('q2', 'Un rayon arrive sur un miroir avec un angle d’incidence de 40°. Quel est l’angle, en degrés, entre le rayon incident et le rayon réfléchi ?', 80, '°', '40 + 40 = 80.'),
    qChoix('q3', 'Une bougie est à 20 cm devant un miroir plan. Son image est…', ['à la surface du miroir', 'à 20 cm derrière le miroir', 'à 40 cm derrière le miroir'], 1, 'L’image est le symétrique de l’objet par rapport au miroir.'),
    qChoix('q4', 'En passant de l’air dans l’eau, le rayon…', ['se rapproche de la normale', 's’écarte de la normale', 'n’est jamais dévié'], 0, 'L’angle de réfraction est plus petit que l’angle d’incidence.'),
    qChoix('q5', 'Le rayon arrive exactement le long de la normale. Dans l’eau, il…', ['est dévié de 45°', 'continue tout droit', 'est entièrement réfléchi'], 1, 'Pour 0° d’incidence, l’angle de réfraction est 0°.'),
    qChoix('q6', 'La pièce au fond de l’eau paraît…', ['plus haute que sa vraie place', 'plus basse que sa vraie place', 'à sa vraie place'], 0, 'La lumière est déviée en sortant de l’eau ; l’œil la croit venue tout droit.'),
  ],
  conclusion: 'Sur un miroir plan, la lumière est réfléchie et l’angle de réflexion est égal à l’angle d’incidence, les deux étant mesurés depuis la normale. L’image d’un objet est derrière le miroir, à la même distance que l’objet : c’est son symétrique. En passant de l’air dans l’eau ou dans le verre, la lumière est réfractée : le rayon se rapproche de la normale, davantage dans le verre que dans l’eau. En sortant vers l’air, il s’en écarte, et au-delà d’un certain angle la lumière ne sort plus. C’est la réfraction qui fait paraître le fond de l’eau plus haut et le bâton brisé.',
  defis: [
    defi<S>('angle-droit', 'Tourner à angle droit', 'Règle le miroir pour que le rayon réfléchi soit perpendiculaire au rayon incident, puis enregistre.', (s) => releve(s, (d) => d.poste === 'miroir' && d.i === 45), 'Bravo : 45° et 45° font 90°. C’est le principe du périscope.', 'Les deux angles sont égaux et leur somme doit faire 90°.'),
    defi<S>('mystere', 'Le bloc mystère', 'Trouve la matière du bloc mystère en le comparant aux autres, indique-la dans les réglages, puis enregistre.', (s) => releve(s, (d) => d.mystere === 'verre' && d.notesR.some((n) => n.bloc === 'mystere' && n.i >= 30)), 'Bravo : il dévie la lumière exactement comme le verre flint.', 'Note le bloc mystère à 60° d’incidence, puis chaque bloc connu au même angle.'),
    defi<S>('limite', 'Au degré près', 'La lumière sort de l’eau vers l’air. Trouve le plus petit angle, en degrés entiers, pour lequel elle ne sort plus, puis enregistre.', (s) => releve(s, (d) => d.poste === 'bloc' && d.bloc === 'eau' && d.sens === 'sort' && d.i === 49), 'Bravo : à 48° un peu de lumière sort encore, à 49° plus rien.', 'Utilise le curseur de l’angle, qui avance de 1° en 1°.'),
  ],
  limites: ['La lumière de la lanterne est d’une seule couleur : la séparation des couleurs n’est pas montrée.', 'Les indices utilisés (eau 1,33 ; plexiglas 1,49 ; verre flint 1,62) sont des valeurs typiques.', 'Une vraie vitre donne deux reflets presque confondus, un par face.', 'Le reflet affaibli sur les blocs suit les lois de Fresnel, étudiées après le lycée.', 'L’air chaud autour de la flamme dévie un peu la lumière : ce n’est pas représenté.'],
  pistes: ['Remplace la vitre par le miroir : que devient la bougie témoin ?', 'Affiche la bassine entière, verse de l’eau et tourne autour du bâton.', 'Compare plexiglas et verre à 60° : lequel dévie le plus ?', 'Chez toi, refais la pièce cachée avec un bol opaque et un ami qui verse l’eau.'],
  exercices: [
    ['Depuis la surface', 'Un rayon fait un angle de 25° avec la surface d’un miroir. Que vaut l’angle de réflexion ?', 'L’angle d’incidence vaut 90 − 25 = 65°. L’angle de réflexion vaut donc 65° aussi.'],
    ['Reculer', 'Moussa est à 80 cm d’un miroir et recule de 50 cm. De combien s’éloigne-t-il de son image ?', 'Avant : 80 + 80 = 160 cm. Après : 130 + 130 = 260 cm. Il s’éloigne de 260 − 160 = 100 cm.'],
    ['Le pêcheur', 'Un pêcheur au harpon voit un poisson dans l’eau. Doit-il viser plus haut ou plus bas que ce qu’il voit ? Pourquoi ?', 'Plus bas : la réfraction fait paraître le poisson plus près de la surface qu’il ne l’est.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.notesM.length, d.notesI.length, d.notesR.length, d.notesP.length]);
    const eau = donnees(s).at(-1)?.notesR.filter((x) => x.sens === 'entre' && x.bloc === 'eau') ?? [];
    return tableau(['n°', 'Situation', 'Miroir', 'Bougies', 'Blocs', 'Pièce'], lignes, eau.length ? [`De l’air vers l’eau, l’angle de réfraction est toujours plus petit : ${eau.slice(0, 4).map((x) => `${x.i}° donne ${texteR(x.r)}`).join(' ; ')}.`] : []);
  },
  montage: (_m, d) => (d === 'mystere' ? reflexionDepart({ poste: 'bloc', bloc: 'mystere', i: 30 }) : d === 'limite' ? reflexionDepart({ poste: 'bloc', sens: 'sort', i: 20 }) : reflexionDepart()),
});
