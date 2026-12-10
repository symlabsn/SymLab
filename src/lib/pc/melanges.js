// Physique-chimie 4e : mélanges et corps purs. Ce que donne chaque technique de séparation
// sur quelques mélanges de la vie courante (règles qualitatives vues en classe).
// Constantes de l'eau pure sous la pression atmosphérique normale : fusion à 0 °C,
// ébullition à 100 °C, masse volumique 1 g/cm³ à 4 °C (0,998 à 20 °C, arrondie à 1).

export const EAU_PURE = { fusion: 0, ebullition: 100, rho: 1 };

export const MELANGES = {
  boueuse: { nom: 'Eau boueuse', homogene: false, constituants: ['eau', 'terre fine'], solide: true },
  salee: { nom: 'Eau salée', homogene: true, constituants: ['eau', 'sel dissous'], dissous: true },
  huileEau: { nom: 'Eau et huile', homogene: false, constituants: ['eau', 'huile'], liquides: true },
  sableEau: { nom: 'Eau et sable', homogene: false, constituants: ['eau', 'sable'], solide: true },
};

export const TECHNIQUES = {
  decantation: 'Décantation (laisser reposer)',
  filtration: 'Filtration (papier filtre)',
  ampoule: 'Ampoule à décanter',
  evaporation: 'Évaporation (chauffer à sec)',
  distillation: 'Distillation',
};

/**
 * Résultat d'une technique sur un mélange : `separe` (les constituants sont obtenus
 * séparément), `recupere` (ce que l'on récupère) et une phrase d'observation.
 */
export function separer(melange, technique) {
  const m = MELANGES[melange];
  if (!m || !TECHNIQUES[technique]) return null;
  if (technique === 'distillation') {
    return {
      separe: true,
      recupere: ['eau pure (distillat)'],
      phrase: `L’eau se vaporise puis se condense dans le réfrigérant : le distillat est de l’eau pure. ${m.dissous ? 'Le sel reste dans le ballon.' : m.liquides ? 'L’huile, qui bout bien plus haut, reste dans le ballon.' : 'La terre ou le sable reste dans le ballon.'}`,
    };
  }
  if (technique === 'evaporation') {
    return {
      separe: false,
      recupere: m.dissous ? ['sel (cristaux)'] : m.liquides ? ['huile'] : ['solide sec'],
      phrase: m.dissous ? 'L’eau s’évapore et part dans l’air : il reste des cristaux de sel au fond. On récupère le sel, pas l’eau.' : 'L’eau s’évapore et part dans l’air : on ne la récupère pas.',
    };
  }
  if (m.dissous) {
    return {
      separe: false,
      recupere: [],
      phrase: technique === 'filtration' ? 'Le filtrat est toujours salé : le sel dissous traverse le papier filtre.' : 'Rien ne se dépose et il n’y a qu’une seule phase : le mélange est homogène.',
    };
  }
  if (m.liquides) {
    if (technique === 'ampoule') return { separe: true, recupere: ['eau (en bas)', 'huile (en haut)'], phrase: 'L’huile, moins dense, forme la couche du haut : on fait couler l’eau par le robinet, puis on récupère l’huile.' };
    if (technique === 'decantation') return { separe: false, recupere: [], phrase: 'Deux couches se forment, l’huile au-dessus de l’eau ; il faut une ampoule à décanter pour les récupérer séparément.' };
    return { separe: false, recupere: [], phrase: 'Les deux liquides traversent le papier filtre : la filtration ne les sépare pas.' };
  }
  // Mélange d'eau et d'un solide non dissous.
  if (technique === 'filtration') return { separe: true, recupere: ['filtrat limpide', `${m.constituants[1]} (dans le filtre)`], phrase: `${melange === 'boueuse' ? 'La terre fine' : 'Le sable'} reste sur le papier filtre ; le filtrat est limpide.` };
  if (technique === 'decantation') {
    return melange === 'sableEau'
      ? { separe: true, recupere: ['eau (en versant doucement)', 'sable (au fond)'], phrase: 'Le sable, lourd, tombe au fond en quelques secondes : on verse doucement l’eau dans un autre récipient.' }
      : { separe: false, recupere: ['dépôt de terre au fond'], phrase: 'La terre se dépose peu à peu, mais l’eau reste trouble : les grains les plus fins restent en suspension. Il faut ensuite filtrer.' };
  }
  return { separe: false, recupere: [], phrase: 'L’ampoule à décanter sert à séparer deux liquides qui ne se mélangent pas.' };
}

/** Test de l'eau : le sulfate de cuivre anhydre, blanc, devient bleu en présence d'eau. */
export const testSulfateCuivre = (contientEau) => (contientEau ? 'bleu' : 'blanc');
