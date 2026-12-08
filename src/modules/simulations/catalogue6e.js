// Catalogue des simulations de 6e, rangé par chapitre du programme officiel.
// `kind: 'labo3d'` : nouvelles simulations 3D en temps réel (src/components/sim3d),
// avec missions vérifiées pendant la manipulation.
// `kind: 'classique'` : simulations déjà présentes (/simulations/<slug>).

import { tauxPhotosynthese } from './modeles/photosynthese.js';
import { mesurerSolide } from './modeles/solides.js';
import { distanceKm, LIEUX } from './modeles/sphere.js';
import { differences, etapeDivision } from './modeles/cellule.js';

const dakar = LIEUX.find((l) => l.id === 'dakar');

export const SIMULATIONS_6E = [
  {
    id: 'solides-espace',
    kind: 'labo3d',
    title: 'Solides de l’espace',
    summary: 'Cube, pavé droit et cylindre : règle les dimensions, déplie le patron, et vois volume et aires changer en direct.',
    level: '6e',
    subject: 'maths',
    refs: ['maths-6e:G7', 'maths-6e:G6'],
    version: '1.0',
    status: 'publiee',
    offline: true,
    minutes: 20,
    missions: [
      {
        id: 'pave-24',
        texte: 'Construis un pavé droit (pas un cube) de volume 24 cm³.',
        reussie: (s) => s.type === 'pave' && Math.abs(mesurerSolide('pave', s.dims)?.volume - 24) < 1e-9
          && !(s.dims.L === s.dims.l && s.dims.l === s.dims.h),
      },
      {
        id: 'cube-54',
        texte: 'Trouve le cube dont l’aire totale vaut 54 cm².',
        reussie: (s) => s.type === 'cube' && Math.abs(mesurerSolide('cube', s.dims)?.aireTotale - 54) < 1e-9,
      },
      {
        id: 'patron',
        texte: 'Déplie complètement le patron d’un pavé droit.',
        reussie: (s) => (s.type === 'pave' || s.type === 'cube') && s.patron >= 1,
      },
      {
        id: 'cylindre-100',
        texte: 'Un cylindre de rayon 2 cm doit contenir plus de 100 cm³ : trouve la plus petite hauteur possible au demi-centimètre.',
        reussie: (s) => s.type === 'cylindre' && s.dims.r === 2 && s.dims.h === 8,
      },
    ],
  },
  {
    id: 'reperage-sphere',
    kind: 'labo3d',
    title: 'Repérage sur la sphère',
    summary: 'Un globe à faire tourner : règle latitude et longitude, suis parallèles et méridiens, trouve Dakar.',
    level: '6e',
    subject: 'maths',
    refs: ['maths-6e:G8'],
    version: '1.0',
    status: 'publiee',
    offline: true,
    minutes: 15,
    missions: [
      { id: 'dakar', texte: 'Place le point sur Dakar (à moins de 150 km près).', reussie: (s) => distanceKm(s, dakar) <= 150 },
      { id: 'equateur-est', texte: 'Place le point sur l’équateur, dans l’hémisphère Est.', reussie: (s) => s.lat === 0 && s.lon > 0 && s.lon < 180 },
      { id: 'sud-ouest', texte: 'Trouve un point à la fois dans l’hémisphère Sud et dans l’hémisphère Ouest.', reussie: (s) => s.lat < 0 && s.lon < 0 },
      { id: 'pole-nord', texte: 'Rejoins le pôle Nord. Que vaut alors la longitude ?', reussie: (s) => s.lat === 90 },
    ],
  },
  {
    id: 'cellule-3d',
    kind: 'labo3d',
    title: 'La cellule en 3D',
    summary: 'Cellule animale ou végétale en coupe : touche chaque élément pour le nommer, puis lance la division cellulaire.',
    level: '6e',
    subject: 'svt',
    refs: ['svt-6e:L7'],
    version: '1.0',
    status: 'publiee',
    offline: true,
    minutes: 20,
    missions: [
      { id: 'noyau', texte: 'Touche le noyau de la cellule.', reussie: (s) => s.selection === 'noyau' },
      { id: 'vegetale', texte: 'Trouve un élément présent seulement dans la cellule végétale.', reussie: (s) => s.type === 'vegetale' && differences().includes(s.selection) },
      { id: 'division', texte: 'Mène une division jusqu’aux deux cellules filles.', reussie: (s) => etapeDivision(s.division).index === 3 },
      { id: 'mille', texte: 'Combien de divisions faut-il pour obtenir au moins 1 000 cellules ? Règle le compteur.', reussie: (s) => s.divisions === 10 },
    ],
  },
  {
    id: 'photosynthese-3d',
    kind: 'labo3d',
    title: 'La plante fabrique sa matière',
    summary: 'Lumière, CO₂, eau, chlorophylle : change les conditions et regarde en direct les bulles d’O₂ et l’amidon de la feuille.',
    level: '6e',
    subject: 'svt',
    refs: ['svt-6e:L4'],
    version: '1.0',
    status: 'publiee',
    offline: true,
    minutes: 20,
    missions: [
      { id: 'max', texte: 'Obtiens la production maximale.', reussie: (s) => tauxPhotosynthese(s).taux === 1 },
      { id: 'co2', texte: 'Lumière au maximum, mais fais du CO₂ le facteur limitant.', reussie: (s) => s.lumiere === 100 && tauxPhotosynthese(s).facteurLimitant === 'co2' },
      { id: 'panachee', texte: 'Étudie la partie blanche d’une feuille panachée (sans chlorophylle).', reussie: (s) => !s.chlorophylle },
      { id: 'iode', texte: 'Accumule assez d’amidon pour que l’eau iodée devienne bleu-noir.', reussie: (s) => s.amidon >= 40 },
    ],
  },
  // Simulations déjà présentes sur la plateforme, rattachées à leur chapitre.
  ...[
    ['EnvironmentExplorer', 'Explorateur d’environnement', 'svt-6e:L1'],
    ['VertebrateClassification', 'Classification des vertébrés', 'svt-6e:L2'],
    ['FoodChain', 'Chaîne alimentaire', 'svt-6e:L3'],
    ['Photosynthesis', 'La photosynthèse (découverte)', 'svt-6e:L4'],
    ['AgricultureLab', 'Laboratoire d’agriculture', 'svt-6e:L5'],
    ['AnimalLocomotion', 'Modes de déplacement', 'svt-6e:L6'],
    ['CellDiscovery', 'Microscope virtuel', 'svt-6e:L7'],
    ['PlantGrowth', 'Germination et croissance', 'svt-6e:L8'],
    ['MalariaCycle', 'Cycle du paludisme', 'svt-6e:L9'],
    ['AscarisPrevention', 'Prévention de l’ascaridiase', 'svt-6e:L10'],
    ['CholeraFilter', 'Filtration et choléra', 'svt-6e:L11'],
    ['LandscapeBuilder', 'Lecture de paysage', 'svt-6e:L12'],
    ['geometric-shapes', 'Formes géométriques', 'maths-6e:G5'],
    ['angles-measurement', 'Mesure des angles', 'maths-6e:G1'],
  ].map(([slug, title, ref]) => ({
    id: slug,
    kind: 'classique',
    title,
    level: '6e',
    subject: ref.split('-')[0],
    refs: [ref],
    version: '1.0',
    status: 'publiee',
    offline: true,
    href: `/simulations/${slug}`,
  })),
];

export const simulation6e = (id) => SIMULATIONS_6E.find((s) => s.id === id) || null;

/** Lien d'une fiche : les labos 3D ont leur page dans le parcours 6e. */
export const lienSimulation = (s) => (s.kind === 'labo3d' ? `/college/6e/${s.id}` : s.href);

/** Simulations rattachées à un chapitre (« svt-6e:L4 »), labos 3D d'abord. */
export function simulationsDuChapitre(ref) {
  return SIMULATIONS_6E
    .filter((s) => s.status === 'publiee' && s.refs.includes(ref))
    .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'labo3d' ? -1 : 1));
}
