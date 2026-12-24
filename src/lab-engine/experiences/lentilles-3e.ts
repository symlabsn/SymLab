/**
 * Physique-chimie 3e, chapitre P1 « Lentilles minces ». Atelier : trouver le foyer, projeter une image,
 * regarder à la loupe, corriger la vue. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { lentillesDepart, type Lentilles, type Poste } from '../models/lentilles/modele';
import { moteurLentilles, type MesureLentilles } from '../models/lentilles/moteur';

type S = { montage: Lentilles; mesures: { n: number; donnees: MesureLentilles }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureLentilles) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const lentilles3e = atelier3e({
  id: 'banc-lentilles-3e',
  moteur: moteurLentilles,
  dossier: 'lentilles',
  chapitre: 'pc-3e:P1',
  titre: 'De la loupe aux lunettes',
  duree: 60,
  problematique: 'Une même lentille peut projeter une image à l’envers sur un écran, grossir un timbre ou corriger la vue. Qu’est-ce qui décide de l’image obtenue ?',
  objectifs: ['Distinguer une lentille convergente d’une lentille divergente.', 'Mesurer une distance focale et calculer une vergence.', 'Obtenir une image nette sur un écran et mesurer sa taille.', 'Choisir le verre qui corrige un défaut de l’œil.'],
  competences: ['Réaliser un réglage précis', 'Mesurer et comparer', 'Relier un modèle à la vie courante'],
  prerequis: ['Propagation rectiligne de la lumière et réfraction (4e, P6 et P8).', 'Mesurer une longueur, inverse d’un nombre.'],
  materiel: [
    ['banc-optique', 'Rail gradué en centimètres : les éléments y glissent.'],
    ['lampe-faisceau', 'Elle envoie un faisceau de rayons parallèles, comme ceux du Soleil.'],
    ['objet-lumineux', 'Lettre F de 6 cm éclairée par l’arrière, ou bougie.'],
    ['jeu-lentilles', 'L₁, L₂, L₃ et une lentille mystère, à monter sur le support.'],
    ['ecran-depoli', 'Il reçoit l’image ; une caméra le filme par derrière.'],
    ['maquette-oeil', 'Œil agrandi et ouvert : cristallin, rétine, nerf optique.'],
    ['verres-essai', 'Verres de −4 δ à +4 δ, comme chez l’opticien.'],
  ],
  securite: ['Ne regarde jamais le Soleil, surtout pas à travers une lentille : la rétine brûle en un instant.', 'Une lentille convergente au soleil peut mettre le feu : range-la dans son étui.', 'Seul un professionnel de santé prescrit de vraies lunettes.'],
  hypothese: ['On rapproche l’objet de la lentille. Pour garder une image nette sur l’écran, il faut…', ['rapprocher l’écran', 'éloigner l’écran', 'laisser l’écran à sa place']],
  protocole: [
    ['materiel', 'Découvre le banc', 'Touche les sept éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour l’œil.', vuTout('banc-optique', 'lampe-faisceau', 'objet-lumineux', 'jeu-lentilles', 'ecran-depoli', 'maquette-oeil', 'verres-essai')],
    ['foyer', 'Le foyer de L₁', 'Au poste « Foyer », déplace l’écran jusqu’à ce que la tache soit la plus petite possible, puis enregistre.', 'La distance lentille-écran est alors la distance focale.', (s) => note(s, (d) => d.poste === 'foyer' && d.lentille === 'l1' && d.nette)],
    ['divergente', 'Une autre famille', 'Monte la lentille L₃ et observe la tache pour un écran à 30 cm ou plus. Enregistre.', 'Le faisceau se resserre-t-il ou s’ouvre-t-il ?', (s) => note(s, (d) => d.poste === 'foyer' && d.lentille === 'l3' && d.ecran >= 30)],
    ['petite', 'Une image réduite', 'Au poste « Image » avec L₁, place la lettre à plus de 40 cm de la lentille et cherche l’image nette. Enregistre.', 'Déplace l’écran, puis affine avec les boutons du curseur.', (s) => note(s, (d) => d.poste === 'image' && d.lentille === 'l1' && d.nette && d.OA > 40)],
    ['grande', 'Une image agrandie', 'Rapproche la lettre, entre 20 et 40 cm, et retrouve une image nette. Enregistre.', 'L’écran doit s’éloigner de la lentille.', (s) => note(s, (d) => d.poste === 'image' && d.lentille === 'l1' && d.nette && d.OA < 40)],
    ['loupe', 'La loupe', 'Place la lettre à moins de 20 cm de L₁, regarde dans la lentille, puis enregistre.', 'Bouton « Regarder dans la lentille ».', (s) => a(s, 'loupe') && note(s, (d) => d.virtuelle)],
    ['oeil', 'Les lunettes d’Awa et de tante Marie', 'Au poste « Œil », trouve le défaut et le verre qui conviennent à chacune, puis valide.', 'Teste toujours le tableau et le livre.', (s) => a(s, 'awa', 'marie')],
  ],
  questions: [
    qNombre('q1', 'Une lentille convergente a une distance focale de 20 cm. Quelle est sa vergence, en dioptries ?', 5, 'δ', 'C = 1 ÷ f′ avec f′ en mètres : 1 ÷ 0,20 = 5.'),
    qChoix('q2', 'Une lentille à bords minces est…', ['convergente', 'divergente', 'sans effet'], 0, 'Bords minces : convergente. Bords épais : divergente.'),
    qChoix('q3', 'L’image nette reçue sur l’écran est…', ['droite', 'renversée', 'toujours plus grande que l’objet'], 1, 'Une image réelle donnée par une lentille convergente est renversée.'),
    qNombre('q4', 'La lettre mesure 6 cm et son image 3 cm. Quelle est la valeur du grandissement, sans tenir compte du signe ?', 0.5, '', '3 ÷ 6 = 0,5 : l’image est deux fois plus petite.'),
    qChoix('q5', 'Un œil myope se corrige avec…', ['un verre convergent', 'un verre divergent', 'une loupe'], 1, 'L’œil myope converge trop : l’image se forme avant la rétine. Le verre divergent compense.'),
  ],
  conclusion: 'Une lentille à bords minces est convergente : elle rassemble un faisceau parallèle en un point, le foyer image F′. Une lentille à bords épais est divergente : elle ouvre le faisceau. La distance focale f′ sépare le centre optique de F′ ; la vergence est C = 1 ÷ f′, en dioptries si f′ est en mètres. Pour un objet plus loin que le foyer, une lentille convergente donne sur l’écran une image renversée, d’autant plus grande et plus éloignée que l’objet est proche du foyer. Entre la lentille et le foyer, il n’y a plus d’image sur l’écran : on voit à travers la lentille une image droite et agrandie, c’est la loupe. Dans l’œil, le cristallin joue le rôle de la lentille et la rétine celui de l’écran : un verre divergent corrige la myopie, un verre convergent corrige l’hypermétropie et la presbytie.',
  defis: [
    defi<S>('egale', 'Grandeur nature', 'Avec L₂, obtiens une image nette exactement de la taille de l’objet, puis enregistre.', (s) => note(s, (d) => d.poste === 'image' && d.lentille === 'l2' && d.nette && d.OA === 20), 'Bravo : objet et image sont chacun à deux distances focales de la lentille.', 'La distance focale de L₂ est la moitié de celle de L₁.'),
    defi<S>('mystere', 'La lentille mystère', 'Trouve la vergence de la lentille mystère et écris-la dans les réglages.', (s) => a(s, 'mystere'), 'Bravo : f′ = 12,5 cm, donc C = 8 δ.', 'Mesure sa distance focale avec le faisceau parallèle, puis convertis-la en mètres.'),
    defi<S>('lamine', 'Les maux de tête de Lamine', 'Trouve le défaut de Lamine et le verre qui lui permet de voir de loin sans aucun effort.', (s) => a(s, 'lamine'), 'Bravo : son œil devait accommoder tout le temps, même pour voir au loin.', 'Lis l’effort d’accommodation affiché quand il regarde le tableau.'),
  ],
  limites: ['La lentille est « mince » : son épaisseur et ses défauts (couleurs sur les bords, déformations) sont négligés.', 'La maquette d’œil est agrandie, et le décalage de l’image par rapport à la rétine est exagéré pour être visible.', 'Les défauts sont en dioptries entières et l’accommodation dépend seulement de l’âge ; une vraie vue se mesure par quarts de dioptrie, chaque œil à part.', 'Les personnages sont imaginaires.'],
  pistes: ['Cache la moitié d’une lentille avec du carton : que devient l’image ? Essaie avec une vraie loupe et une fenêtre.', 'Projette sur une feuille l’image d’une fenêtre avec une loupe et mesure sa distance focale.', 'Regarde un texte à travers des lunettes tenues à bout de bras : grossissent-elles ou réduisent-elles ?'],
  exercices: [
    ['Deux loupes', 'La loupe A a une distance focale de 5 cm, la loupe B de 25 cm. Laquelle est la plus convergente ?', 'C(A) = 1 ÷ 0,05 = 20 δ et C(B) = 1 ÷ 0,25 = 4 δ : la loupe A est la plus convergente.'],
    ['Lire une ordonnance', 'Sur une ordonnance, on lit « −1,5 δ ». Quel est le défaut corrigé et la distance focale du verre ?', 'Vergence négative : verre divergent, donc myopie. f′ = 1 ÷ (−1,5) ≈ −0,67 m.'],
    ['Le vidéoprojecteur', 'Dans un vidéoprojecteur, la petite image lumineuse est placée à l’envers. Pourquoi ?', 'La lentille convergente renverse l’image : on place l’objet à l’envers pour que l’image de l’écran soit à l’endroit.'],
  ],
  analyse: (s) => {
    const nettes = s.mesures.filter((m) => m.donnees.poste === 'image' && m.donnees.nette);
    return tableau(['n°', 'Situation', 'OA (cm)', 'Écran (cm)', 'Image (cm)'], s.mesures.map(({ n, donnees: d }) => (d.poste === 'image' ? [n, d.texte, d.OA, d.ecran, d.nette ? fr(d.taille, 1) : '—'] : [n, d.texte, '—', d.poste === 'foyer' ? d.ecran : '—', '—'])), nettes.length > 1 ? ['Plus l’objet est proche du foyer, plus l’image nette est loin de la lentille et plus elle est grande.'] : []);
  },
  montage: (mode, d) => (d === 'egale' ? lentillesDepart('image', { lentille: 'l2' }) : d === 'mystere' ? lentillesDepart('foyer', { lentille: 'x' }) : d === 'lamine' ? lentillesDepart('oeil', { patient: 'lamine' }) : lentillesDepart((['foyer', 'image', 'oeil'].includes(mode as string) ? mode : 'foyer') as Poste)),
});
