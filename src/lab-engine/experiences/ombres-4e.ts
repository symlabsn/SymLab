/**
 * Physique-chimie 4e, chapitre P7 « Propagation rectiligne de la lumière ». Atelier : plaques, cartons
 * percés, banc des ombres et maquette des éclipses.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { ombresDepart, type Ombres } from '../models/ombres/modele';
import { moteurOmbres, type MesureOmbres } from '../models/ombres/moteur';

type S = { montage: Ombres; mesures: { n: number; donnees: MesureOmbres }[]; vus: string[] };
const releve = (s: S, f: (d: MesureOmbres) => boolean) => donnees(s).some(f);
const serie = (d: MesureOmbres) => d.notes.filter((n) => n.source === 'ponctuelle' && d.notes.filter((x) => x.source === 'ponctuelle' && x.d === n.d && x.D2 === n.D2).length >= 3);

export const ombres4e = atelier4e({
  id: 'propagation-ombres-4e',
  moteur: moteurOmbres,
  dossier: 'ombres',
  chapitre: 'pc-4e:P7',
  titre: 'De l’ombre de la main à l’éclipse',
  duree: 60,
  problematique: 'Une petite lampe donne une ombre géante aux bords nets, le Soleil une ombre aux bords flous, et parfois la Lune cache le Soleil. Une seule propriété de la lumière explique-t-elle tout cela ?',
  objectifs: ['Classer des plaques en transparentes, translucides et opaques.', 'Montrer que la lumière se propage en ligne droite.', 'Mesurer une ombre et une pénombre et expliquer leur taille.', 'Reconnaître une éclipse de Soleil et une éclipse de Lune.'],
  competences: ['Manipuler', 'Mesurer', 'Raisonner par la géométrie', 'Modéliser'],
  prerequis: ['Sources et récepteurs de lumière.', 'Proportionnalité.'],
  materiel: [
    ['echantillons-plaques', 'Huit plaques à placer dans le cadre.'],
    ['support-plaque', 'Cadre devant une lettre et une torche allumée, avec un luxmètre.'],
    ['cartons-perces', 'Trois cartons dont le trou monte ou descend.'],
    ['fil-tendu', 'Un fil pour vérifier si les trous sont alignés.'],
    ['lampe-banc', 'Source ponctuelle ou étendue de 6 cm.'],
    ['disque-opaque', 'Disques de 4, 6 et 8 cm.'],
    ['ecran-ombre', 'Écran gradué en centimètres, filmé de face.'],
    ['soleil-maquette', 'Le Soleil de la maquette, source étendue.'],
    ['terre-maquette', 'La Terre, objet opaque.'],
    ['lune-maquette', 'La Lune, objet opaque qui tourne autour de la Terre.'],
  ],
  securite: ['Ne regarde jamais le Soleil, même pendant une éclipse, sans lunettes spéciales adaptées.', 'Une lampe allumée chauffe : ne la touche pas.', 'N’utilise pas de laser pour ce montage.'],
  hypothese: ['On rapproche un disque de la lampe, sans bouger l’écran. Son ombre…', ['grandit', 'rétrécit', 'ne change pas']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('echantillons-plaques', 'support-plaque', 'cartons-perces', 'fil-tendu', 'lampe-banc', 'disque-opaque', 'ecran-ombre', 'soleil-maquette', 'terre-maquette', 'lune-maquette')],
    ['plaques', 'À travers les plaques', 'Au poste « Plaques », classe au moins six échantillons, puis enregistre.', 'La lettre est-elle nette, floue ou invisible ? Lis aussi le luxmètre.', (s) => releve(s, (d) => d.justes.length >= 6)],
    ['trous', 'Trois trous', 'Note un essai où la lumière arrive sur l’écran et un où elle n’arrive pas. Tends le fil, puis indique dans les réglages le trajet de la lumière. Enregistre.', 'Mets les trois trous à la hauteur de la lampe : 0 cm.', (s) => releve(s, (d) => d.trajet === 'droite' && d.notesTrous.some((n) => n.atteint === 4) && d.notesTrous.some((n) => n.atteint < 4))],
    ['serie', 'L’ombre grandit', 'Avec la petite source, garde le même disque et le même écran. Note l’ombre pour trois distances lampe-disque, puis enregistre.', 'Change seulement la distance lampe-disque.', (s) => releve(s, (d) => serie(d).length >= 3)],
    ['triple', 'Trois fois plus grande', 'Obtiens, avec la petite source, une ombre exactement trois fois plus grande que le disque, puis enregistre.', 'La distance lampe-écran doit être le triple de la distance lampe-disque.', (s) => releve(s, (d) => d.poste === 'ombre' && d.source === 'ponctuelle' && Math.abs(d.ombre - 3 * d.d) < 1e-6)],
    ['penombre', 'Des bords flous', 'Passe à la source étendue, note l’ombre et la pénombre, puis enregistre.', 'L’écran filmé de face montre les deux diamètres.', (s) => releve(s, (d) => d.notes.some((n) => n.source === 'etendue'))],
    ['soleil', 'Le Soleil disparaît', 'Place la Lune pour obtenir une éclipse de Soleil, nomme la situation, puis enregistre.', 'L’ombre de la Lune doit tomber sur la Terre.', (s) => releve(s, (d) => d.verdicts.some((v) => v.juste && v.type === 'soleil'))],
    ['lune', 'La Lune rougit', 'Fais entrer la Lune dans l’ombre de la Terre, nomme la situation, puis enregistre.', 'La Lune doit être du côté opposé au Soleil.', (s) => releve(s, (d) => d.verdicts.some((v) => v.juste && v.type === 'lune'))],
  ],
  questions: [
    qChoix('q1', 'À travers du verre dépoli, la lumière passe mais on ne distingue pas les objets. Ce milieu est…', ['transparent', 'translucide', 'opaque'], 1, 'La lumière passe, mais elle est renvoyée dans toutes les directions.'),
    qChoix('q2', 'Dans l’air, la lumière se propage…', ['en ligne droite', 'en contournant les obstacles', 'en zigzag'], 0, 'C’est la propagation rectiligne.'),
    qNombre('q3', 'Un disque de 6 cm est à 30 cm d’une source ponctuelle, l’écran à 90 cm de la source. Quel est le diamètre de l’ombre ?', 18, 'cm', '90 : 30 = 3, donc 6 × 3 = 18.'),
    qChoix('q4', 'Une pénombre apparaît autour de l’ombre quand la source est…', ['ponctuelle', 'étendue', 'éteinte'], 1, 'Dans la pénombre, on voit encore une partie de la source.'),
    qChoix('q5', 'Pendant une éclipse de Soleil, l’ordre des astres est…', ['Soleil, Lune, Terre', 'Soleil, Terre, Lune', 'Lune, Soleil, Terre'], 0, 'La Lune est entre le Soleil et la Terre.'),
    qChoix('q6', 'Une éclipse de Lune a lieu…', ['à la nouvelle lune', 'à la pleine lune', 'au premier quartier'], 1, 'La Lune est alors du côté opposé au Soleil.'),
  ],
  conclusion: 'Un milieu transparent laisse voir nettement à travers lui, un milieu translucide laisse passer la lumière sans laisser voir nettement, un milieu opaque l’arrête. Dans un milieu transparent et homogène comme l’air, la lumière se propage en ligne droite. C’est pourquoi un objet opaque a une ombre. Une source ponctuelle donne une ombre aux bords nets, d’autant plus grande que l’objet est proche de la source. Une source étendue ajoute une pénombre. Une éclipse de Soleil se produit quand l’ombre de la Lune tombe sur la Terre, une éclipse de Lune quand la Lune entre dans l’ombre de la Terre.',
  defis: [
    defi<S>('oblique', 'Aligné mais pas à plat', 'Fais arriver la lumière sur l’écran avec le trou du carton 1 à 1 cm au-dessus de la lampe, puis enregistre.', (s) => releve(s, (d) => d.poste === 'trous' && d.atteint === 4 && d.trous[0] === 1), 'Bravo : 1 cm, 2 cm et 3 cm, les trous sont sur une droite qui monte.', 'Les cartons sont à 10, 20 et 30 cm de la lampe. De combien la lumière monte-t-elle tous les 10 cm ?'),
    defi<S>('annulaire', 'Plus d’ombre du tout', 'Avec la source étendue, fais disparaître l’ombre : il ne doit rester qu’une pénombre. Enregistre.', (s) => releve(s, (d) => d.poste === 'ombre' && d.source === 'etendue' && d.ombre === 0), 'Bravo : le disque est trop petit et trop loin de l’écran pour cacher toute la source. Une éclipse annulaire de Soleil fait la même chose.', 'Prends un disque plus petit que la source et éloigne l’écran.'),
    defi<S>('sans-eclipse', 'Une pleine lune ordinaire', 'Trouve une pleine lune sans éclipse, nomme la situation, puis enregistre.', (s) => releve(s, (d) => d.verdicts.some((v) => v.juste && v.type === 'aucune' && Math.abs(v.phase - 180) <= 5)), 'Bravo : l’orbite de la Lune est inclinée, elle passe le plus souvent au-dessus ou au-dessous de l’ombre de la Terre.', 'Change le moment de l’année.'),
  ],
  limites: ['La maquette des éclipses n’est pas à l’échelle : le vrai Soleil est environ 109 fois plus large que la Terre, et la Lune est à environ 30 diamètres terrestres.', 'L’inclinaison de l’orbite de la Lune est exagérée : 36° ici, environ 5° en réalité.', 'La source ponctuelle est idéale ; une vraie petite lampe donne toujours une pénombre très fine.', 'La part de lumière qui traverse chaque plaque est une valeur choisie.', 'L’air de la salle est poussiéreux : sans poussière, on ne verrait pas le faisceau de côté.'],
  pistes: ['Avec la source étendue, éloigne l’écran : que devient la pénombre ?', 'Regarde l’éclipse de Soleil depuis la Terre, puis avance la Lune de 5° en 5°.', 'Chez toi, fais l’ombre de ta main avec une seule lampe et change les distances.', 'Observe l’ombre d’un poteau au soleil : le bord est-il net près du pied et loin du pied ?'],
  exercices: [
    ['Ombre chinoise', 'Une main de 9 cm est à 25 cm d’une petite lampe. Le mur est à 1 m de la lampe. Quelle est la hauteur de l’ombre ?', '1 m, c’est 100 cm, et 100 : 25 = 4. L’ombre mesure 9 × 4 = 36 cm.'],
    ['Viser', 'Un maçon ferme un œil et regarde trois piquets. Il ne voit que le premier. Que peut-il conclure, et pourquoi ?', 'Les piquets sont alignés avec son œil : la lumière des deux autres, qui se propage en ligne droite, est arrêtée par le premier.'],
    ['Éclipse à Dakar', 'Pendant une éclipse, une ville voit le Soleil entièrement caché et une autre le voit à moitié caché. Où se trouvent-elles ?', 'La première est dans l’ombre de la Lune, la seconde dans la pénombre.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.justes.length, d.notesTrous.length, d.notes.length, d.verdicts.filter((v) => v.juste).length]);
    const p = donnees(s).at(-1)?.notes.filter((x) => x.source === 'ponctuelle') ?? [];
    return tableau(['n°', 'Situation', 'Plaques classées', 'Essais des trous', 'Ombres notées', 'Situations nommées'], lignes, p.length ? [`Pour chaque ombre, le rapport ombre : disque est égal au rapport des distances : ${p.slice(0, 3).map((x) => `${fr(x.ombre / x.d, 2)} et ${fr(x.D2 / x.D1, 2)}`).join(' ; ')}.`] : []);
  },
  montage: (_m, d) => (d === 'oblique' ? ombresDepart({ poste: 'trous', trous: [1, 0, 0], carton: 1 }) : d === 'annulaire' ? ombresDepart({ poste: 'ombre', source: 'etendue', d: 8, D1: 40, D2: 60 }) : d === 'sans-eclipse' ? ombresDepart({ poste: 'eclipse', phase: 90 }) : ombresDepart()),
});
