// Roches sédimentaires (SVT 5e) : résultats des tests simples faits en classe et forme des
// grains de sable selon leur transport. Propriétés classiques des manuels de géologie,
// documentées dans docs/lab/equipment-catalog.md ; testées dans tests/unit/svt-5e.test.js.

export const TESTS_ROCHE = [
  { id: 'acide', nom: 'Une goutte d’acide chlorhydrique dilué' },
  { id: 'acier', nom: 'Essai de rayure avec une pointe en acier' },
  { id: 'eau', nom: 'Une goutte d’eau' },
  { id: 'loupe', nom: 'Observation à la loupe' },
];

/**
 * Échantillons. effervescence : 'vive', 'faible' ou 'aucune' (bulles de dioxyde de carbone
 * quand la roche contient du calcaire) ; rayee : rayée par l'acier (minéraux tendres) ;
 * origine : 'détritique', 'biologique', 'chimique' ou 'mixte'.
 */
export const ROCHES = {
  calcaire: {
    nom: 'Calcaire coquillier',
    effervescence: 'vive',
    rayee: true,
    eau: 'La goutte s’infiltre lentement par les petits vides entre les débris.',
    loupe: 'Débris de coquilles soudés entre eux : ce sont des fossiles.',
    origine: 'biologique',
    formation: 'Accumulation de coquilles et de squelettes calcaires au fond de la mer, puis cimentation.',
  },
  craie: {
    nom: 'Craie',
    effervescence: 'vive',
    rayee: true,
    eau: 'La goutte est absorbée très vite : la craie est très poreuse.',
    loupe: 'Roche blanche, tendre, qui tache les doigts ; ses grains sont trop petits pour la loupe.',
    origine: 'biologique',
    formation: 'Accumulation de restes calcaires d’algues microscopiques au fond de la mer.',
  },
  gres: {
    nom: 'Grès',
    effervescence: 'aucune',
    rayee: false,
    eau: 'La goutte s’infiltre entre les grains : le grès est poreux.',
    loupe: 'Grains de sable (surtout du quartz) soudés par un ciment naturel.',
    origine: 'détritique',
    formation: 'Sable déposé puis cimenté au cours du temps (diagenèse).',
    nuance: 'Un grès dont le ciment est calcaire fait une petite effervescence.',
  },
  argile: {
    nom: 'Argile',
    effervescence: 'aucune',
    rayee: true,
    eau: 'Elle absorbe l’eau et devient une pâte qu’on peut modeler ; mouillée, elle ne laisse plus passer l’eau.',
    loupe: 'Pâte très fine : aucun grain n’est visible.',
    origine: 'détritique',
    formation: 'Particules très fines issues de l’altération des roches, transportées puis déposées en eau calme.',
  },
  'sel-gemme': {
    nom: 'Sel gemme',
    effervescence: 'aucune',
    rayee: true,
    eau: 'La goutte dissout la surface : le sel est soluble dans l’eau.',
    loupe: 'Cristaux transparents, souvent en forme de cubes.',
    origine: 'chimique',
    formation: 'Évaporation d’une eau salée : le sel dissous se dépose en cristaux.',
  },
  marne: {
    nom: 'Marne',
    effervescence: 'faible',
    rayee: true,
    eau: 'Elle devient légèrement pâteuse, car elle contient de l’argile.',
    loupe: 'Pâte fine, grise ou beige, sans grain visible.',
    origine: 'mixte',
    formation: 'Mélange de calcaire et d’argile déposés ensemble.',
  },
};

/** Résultat d'un test sur une roche : { observation, interpretation }. */
export function resultatTest(roche, test) {
  const r = ROCHES[roche];
  if (!r) return null;
  if (test === 'acide') {
    if (r.effervescence === 'aucune') return { observation: 'Pas de bulles.', interpretation: 'La roche ne contient pas de calcaire.' };
    return {
      observation: r.effervescence === 'vive' ? 'Effervescence vive : beaucoup de bulles.' : 'Effervescence faible : quelques bulles.',
      interpretation:
        r.effervescence === 'vive'
          ? 'Les bulles sont du dioxyde de carbone : la roche est riche en calcaire.'
          : 'Un peu de dioxyde de carbone se dégage : la roche contient du calcaire mélangé à autre chose.',
    };
  }
  if (test === 'acier') {
    return r.rayee
      ? { observation: 'La pointe laisse une rayure.', interpretation: 'La roche est tendre (plus tendre que l’acier).' }
      : { observation: 'La pointe glisse sans rayer les grains.', interpretation: 'Les grains de quartz sont plus durs que l’acier.' };
  }
  if (test === 'eau') return { observation: r.eau, interpretation: r.origine === 'chimique' ? 'Roche soluble : elle s’est formée par évaporation.' : 'Le comportement avec l’eau dépend de la taille des grains et des vides.' };
  if (test === 'loupe') return { observation: r.loupe, interpretation: `Origine ${r.origine} : ${r.formation}` };
  return null;
}

/** Roches qui contiennent du calcaire (effervescence à l'acide). */
export const contientDuCalcaire = (roche) => ROCHES[roche]?.effervescence !== 'aucune';

/**
 * Types de grains de sable (observation à la loupe binoculaire) et agent de transport.
 * Classement usuel en sédimentologie : non usés, émoussés-luisants, ronds-mats.
 */
export const TYPES_GRAINS = {
  'non-use': { nom: 'Grains non usés', aspect: 'anguleux, aux arêtes vives', transport: 'peu ou pas transportés : ils sont restés près de la roche d’origine' },
  'emousse-luisant': { nom: 'Grains émoussés-luisants', aspect: 'arrondis, aux arêtes usées, brillants', transport: 'roulés longtemps par l’eau (rivière, vagues), qui les polit' },
  'rond-mat': { nom: 'Grains ronds-mats', aspect: 'bien ronds, à la surface dépolie et mate', transport: 'transportés par le vent : les chocs entre grains dépolissent leur surface' },
};

export const SABLES = {
  arene: { nom: 'Sable au pied d’un rocher de granite', type: 'non-use' },
  plage: { nom: 'Sable de plage', type: 'emousse-luisant' },
  dune: { nom: 'Sable d’une dune de l’intérieur des terres', type: 'rond-mat' },
};

/** Type de grains attendu selon l'agent de transport. */
export function typeDeGrains(agent) {
  if (agent === 'vent') return 'rond-mat';
  if (agent === 'eau') return 'emousse-luisant';
  return 'non-use';
}
