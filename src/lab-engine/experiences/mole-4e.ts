/**
 * Physique-chimie 4e, chapitre C3 « Mole et grandeurs molaires ». Atelier : compter en pesant, peser une
 * mole, volume molaire et densité des gaz.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { corpsDe, deCorps, ecrire, gazDe, moleDepart, type Mole } from '../models/mole/modele';
import { moteurMole, type MesureMole } from '../models/mole/moteur';

type S = { montage: Mole; mesures: { n: number; donnees: MesureMole }[]; vus: string[] };
const releve = (s: S, f: (d: MesureMole) => boolean) => donnees(s).some(f);
const uneMole = (d: MesureMole) => d.poste === 'balance' && Math.abs(d.n - 1) <= 0.01;
const deuxGaz = (s: S) => {
  const l = donnees(s).filter((d) => d.poste === 'gaz' && d.n > 0);
  return l.some((a) => l.some((b) => a.gaz !== b.gaz && a.n === b.n && a.T === b.T));
};

export const mole4e = atelier4e({
  id: 'mole-4e',
  moteur: moteurMole,
  dossier: 'mole',
  chapitre: 'pc-4e:C3',
  titre: 'Compter l’invisible avec une balance',
  duree: 60,
  problematique: 'Une cuillère d’eau contient bien plus de molécules qu’il n’y a d’étoiles visibles dans le ciel. Comment les compter sans les voir ?',
  objectifs: ['Compter un très grand nombre d’objets en les pesant.', 'Calculer une masse molaire à partir d’une formule.', 'Relier masse et quantité de matière : n = m ÷ M.', 'Utiliser le volume molaire et la densité d’un gaz.'],
  competences: ['Mesurer', 'Calculer', 'Raisonner par proportionnalité', 'Prévoir puis vérifier'],
  prerequis: ['Formules chimiques.', 'Notation scientifique.'],
  materiel: [
    ['grains-riz', 'Des grains à poser par dizaines.'],
    ['sac-riz', 'Un sac de 1 kg à compter sans l’ouvrir.'],
    ['balance-mole', 'Balance au dixième de gramme.'],
    ['bocaux-corps', 'Huit corps purs à peser.'],
    ['spatule-dose', 'Ajoute ou retire de la matière.'],
    ['table-molaire', 'Masses molaires des atomes.'],
    ['casier-paquets', 'Chaque cube vaut 0,1 mol.'],
    ['cylindre-gaz', 'Cylindre à piston, à la pression de l’air.'],
    ['bouteilles-gaz', 'Cinq gaz au choix.'],
    ['ballon-lache', 'Un ballon rempli de gaz, à lâcher.'],
  ],
  securite: ['Le dihydrogène, le méthane et le butane sont inflammables : jamais de flamme à côté.', 'Le dioxyde de carbone étouffe s’il remplace l’air.', 'Ne respire jamais le gaz d’un ballon.'],
  hypothese: ['On prend la même quantité de matière de dihydrogène et de butane, à la même température. Leurs volumes sont…', ['égaux', 'plus grand pour le butane', 'plus grand pour le dihydrogène']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('grains-riz', 'sac-riz', 'balance-mole', 'bocaux-corps', 'spatule-dose', 'table-molaire', 'casier-paquets', 'cylindre-gaz', 'bouteilles-gaz', 'ballon-lache')],
    ['riz', 'Compter un sac de riz', 'Pose des grains sur la balance, déduis-en le nombre de grains du sac de 1 kg et écris-le dans les réglages. Enregistre.', 'Pèse 100 grains, puis utilise la proportionnalité.', (s) => releve(s, (d) => !!d.sac?.juste)],
    ['molaire', 'Trois masses molaires', 'Au poste « Balance », calcule la masse molaire de trois corps, dont l’eau, puis enregistre.', 'La table donne les masses molaires des atomes. Multiplie par les indices.', (s) => releve(s, (d) => d.molaires.length >= 3 && d.molaires.includes('eau'))],
    ['une-mole', 'Une mole sur la balance', 'Pèse une mole d’un corps et enregistre. Recommence avec un autre corps.', 'Une mole a une masse égale à la masse molaire, en grammes.', (s) => new Set(donnees(s).filter(uneMole).map((d) => d.corps)).size >= 2],
    ['quantite', 'De la masse à la quantité', 'Pèse deux échantillons de ton choix et calcule leur quantité de matière. Enregistre.', 'n = m ÷ M.', (s) => releve(s, (d) => d.calculs.length >= 2)],
    ['volume', 'Même nombre, même volume', 'Enregistre deux gaz différents avec la même quantité de matière et la même température.', 'Change de bouteille sans toucher aux autres réglages.', deuxGaz],
    ['ballon', 'Monte ou descend ?', 'Pour trois gaz, dont le dioxyde de carbone, prévois si le ballon monte ou descend, puis enregistre.', 'Compare la masse molaire à 29 g/mol.', (s) => releve(s, (d) => d.previsions.length >= 3 && d.previsions.some((p) => p.gaz === 'dioxyde-carbone' && p.juste))],
  ],
  questions: [
    qNombre('q1', 'Quelle est la masse molaire du méthane CH₄ ? Données : C = 12 g/mol, H = 1 g/mol.', 16, 'g/mol', '12 + 4 × 1 = 16.'),
    qNombre('q2', 'Quelle quantité de matière y a-t-il dans 54 g d’eau ? M = 18 g/mol.', 3, 'mol', '54 : 18 = 3.'),
    qChoix('q3', 'Une mole de fer et une mole de cuivre ont…', ['la même masse', 'le même nombre d’atomes', 'le même volume'], 1, 'Une mole contient toujours 6,02 × 10²³ entités.'),
    qNombre('q4', 'Quel volume occupent 2 mol de dioxygène à 0 °C, sous la pression normale ?', 44.8, 'L', '2 × 22,4 = 44,8.'),
    qChoix('q5', 'Quand on chauffe un gaz sans changer la pression, son volume molaire…', ['augmente', 'diminue', 'ne change pas'], 0, 'Le gaz se dilate.'),
    qChoix('q6', 'Le butane a une densité de 2 par rapport à l’air. Une fuite de butane…', ['monte au plafond', 'reste près du sol', 'disparaît aussitôt'], 1, 'Il est plus dense que l’air : on aère au ras du sol.'),
  ],
  conclusion: 'On compte un très grand nombre d’objets semblables en les pesant. Le paquet des chimistes est la mole : 6,02 × 10²³ entités. La masse d’une mole est la masse molaire M, somme des masses molaires des atomes de la formule. La quantité de matière est n = m ÷ M. Dans les mêmes conditions, une mole de n’importe quel gaz occupe le même volume, 22,4 L à 0 °C sous la pression normale et environ 24 L à 20 °C. La densité d’un gaz par rapport à l’air est d = M ÷ 29 : au-dessous de 1 il monte, au-dessus de 1 il descend.',
  defis: [
    defi<S>('quart', 'Un quart de mole', 'Pèse exactement 0,25 mol de fer, puis enregistre.', (s) => releve(s, (d) => d.poste === 'balance' && d.corps === 'fer' && Math.abs(d.n - 0.25) < 0.0015), 'Bravo : 14 g de fer, soit environ 1,5 × 10²³ atomes.', 'M(Fe) = 56 g/mol. Quelle masse pour un quart de mole ?'),
    defi<S>('moitie', 'Trois cents mille milliards de milliards', 'Pèse un échantillon d’eau qui contient 3,01 × 10²³ molécules, puis enregistre.', (s) => releve(s, (d) => d.poste === 'balance' && d.corps === 'eau' && Math.abs(d.n - 0.5) < 0.003), 'Bravo : 9 g d’eau suffisent.', 'Compare ce nombre à 6,02 × 10²³.'),
    defi<S>('meme-masse', 'Vingt-deux grammes de gaz', 'Avec du dioxyde de carbone, obtiens une masse de gaz de 22 g, puis enregistre.', (s) => releve(s, (d) => d.poste === 'gaz' && d.gaz === 'dioxyde-carbone' && Math.abs(d.mGaz - 22) < 0.05), 'Bravo : 0,5 mol. Avec du butane il faudrait un peu moins de 0,4 mol.', 'M(CO₂) = 44 g/mol.'),
  ],
  limites: ['La masse d’un grain de riz, 25 mg, est une moyenne choisie : les vrais grains ne sont pas tous pareils.', 'Le volume des tas de poudre dépend du tassement ; il est approché.', 'Les gaz sont supposés parfaits ; à 0 °C, le vrai butane commence à se liquéfier.', 'On néglige la masse de l’enveloppe du ballon : un vrai ballon de méthane monterait moins vite.', 'La pression reste la pression atmosphérique normale.'],
  pistes: ['Compare le volume d’une mole d’eau et celui d’une mole de sucre.', 'Chauffe le gaz de 0 à 60 °C : de combien le volume molaire change-t-il ?', 'Quelle masse de dihydrogène remplit le même volume que 22 g de dioxyde de carbone ?', 'Combien de molécules d’eau bois-tu dans un verre de 180 g ?'],
  exercices: [
    ['Boulons', 'Dix boulons pèsent 40 g. Un carton en contient 6 kg. Combien y a-t-il de boulons ?', 'Un boulon pèse 40 ÷ 10 = 4 g. 6 kg, c’est 6 000 g, et 6000 ÷ 4 = 1500. Il y a 1 500 boulons.'],
    ['Comprimé', 'Un comprimé contient 0,5 g de vitamine C, C₆H₈O₆, de masse molaire 176 g/mol. Quelle quantité de matière contient-il ?', 'n = 0,5 ÷ 176, soit environ 0,0028 mol.'],
    ['Fuite de gaz', 'La bouteille de butane fuit dans une cuisine fermée. Où le gaz s’accumule-t-il ? Justifie avec d = 58 ÷ 29.', '58 ÷ 29 = 2. Le butane est deux fois plus dense que l’air : il s’accumule près du sol. On ferme le robinet et on aère, sans allumer ni flamme ni interrupteur.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => (d.poste === 'balance' ? [n, d.texte, fr(d.M, 1), fr(d.n, 3), '—'] : d.poste === 'gaz' ? [n, d.texte, fr(d.mGaz / (d.n || 1), 1), fr(d.n, 2), `${fr(d.V, 1)} L`] : [n, d.texte, '—', '—', '—']));
    const g = donnees(s).filter((d) => d.poste === 'gaz' && d.n > 0);
    const b = donnees(s).filter(uneMole);
    const notes = [];
    if (b.length) notes.push(`Une mole : ${b.slice(0, 4).map((d) => `${fr(d.m, 1)} g ${deCorps(d.corps)} (${ecrire(corpsDe(d.corps).f)})`).join(' ; ')}.`);
    if (g.length) notes.push(`Volume divisé par la quantité de matière : ${g.slice(0, 4).map((d) => `${fr(d.V / d.n, 1)} L/mol pour ${gazDe(d.gaz).nom} à ${fr(d.T, 0)} °C`).join(' ; ')}.`);
    return tableau(['n°', 'Situation', 'M (g/mol)', 'n (mol)', 'Volume'], lignes, notes);
  },
  montage: (_m, d) => (d === 'quart' ? moleDepart({ poste: 'balance', corps: 'fer' }) : d === 'moitie' ? moleDepart({ poste: 'balance' }) : d === 'meme-masse' ? moleDepart({ poste: 'gaz', gaz: 'butane', n: 1 }) : moleDepart()),
});
