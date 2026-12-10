// Physique-chimie 4e : éléments, formules, masses molaires et équations-bilans.
// Masses molaires atomiques arrondies des tables usuelles (g/mol). Volume molaire d'un gaz :
// 22,4 L/mol dans les conditions normales (0 °C, 1 atm), environ 24 L/mol à 20 °C.
import { arrondi } from '@/lib/maths/nombres';

export const ELEMENTS = {
  H: { nom: 'hydrogène', M: 1, couleur: '#f4f4f4' },
  C: { nom: 'carbone', M: 12, couleur: '#3a3a3a' },
  N: { nom: 'azote', M: 14, couleur: '#3b6fd8' },
  O: { nom: 'oxygène', M: 16, couleur: '#e03b3b' },
  Na: { nom: 'sodium', M: 23, couleur: '#8e5bd6' },
  Mg: { nom: 'magnésium', M: 24, couleur: '#5fb36b' },
  Al: { nom: 'aluminium', M: 27, couleur: '#b9a2a2' },
  S: { nom: 'soufre', M: 32, couleur: '#e8c62e' },
  Cl: { nom: 'chlore', M: 35.5, couleur: '#3fae4a' },
  Ca: { nom: 'calcium', M: 40, couleur: '#7d8a99' },
  Fe: { nom: 'fer', M: 56, couleur: '#c0692d' },
  Cu: { nom: 'cuivre', M: 63.5, couleur: '#c77c48' },
};

export const VOLUME_MOLAIRE = { normal: 22.4, ambiant: 24 };

/** Composition d'une formule : { élément: nombre d'atomes }. Accepte les parenthèses : Ca(OH)2. */
export function composition(formule) {
  const pile = [{}];
  const re = /([A-Z][a-z]?|\(|\))(\d*)/g;
  let m;
  let lu = '';
  while ((m = re.exec(formule))) {
    lu += m[0];
    const n = m[2] ? Number(m[2]) : 1;
    if (m[1] === '(') pile.push({});
    else if (m[1] === ')') {
      const groupe = pile.pop();
      const haut = pile[pile.length - 1];
      for (const [e, k] of Object.entries(groupe)) haut[e] = (haut[e] || 0) + k * n;
    } else {
      if (!ELEMENTS[m[1]]) throw new Error(`Élément inconnu : ${m[1]}`);
      const haut = pile[pile.length - 1];
      haut[m[1]] = (haut[m[1]] || 0) + n;
    }
  }
  if (lu !== formule || pile.length !== 1) throw new Error(`Formule mal écrite : ${formule}`);
  return pile[0];
}

/** Nombre total d'atomes d'une molécule (son atomicité). */
export const atomicite = (formule) => Object.values(composition(formule)).reduce((t, k) => t + k, 0);

/** Corps pur simple (un seul élément) ou composé (plusieurs éléments). */
export const corpsSimple = (formule) => Object.keys(composition(formule)).length === 1;

/** Masse molaire (g/mol) d'un corps pur. */
export const masseMolaire = (formule) => arrondi(Object.entries(composition(formule)).reduce((t, [e, k]) => t + k * ELEMENTS[e].M, 0), 2);

/** Quantité de matière (mol) d'une masse m (g) : n = m ÷ M. */
export const quantite = (m, formule) => m / masseMolaire(formule);

/** Volume (L) d'une quantité n (mol) de gaz : V = n × Vm. */
export const volumeGaz = (n, Vm = VOLUME_MOLAIRE.normal) => n * Vm;

/** Densité d'un gaz par rapport à l'air : d = M ÷ 29. */
export const densiteGaz = (formule) => arrondi(masseMolaire(formule) / 29, 2);

/** Écriture avec indices : « H2O » → « H₂O ». */
export const ecrireFormule = (f) => f.replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]);

/**
 * Bilan d'une équation : pour chaque élément, nombre d'atomes à gauche et à droite, et
 * masses totales (avec les coefficients, en g pour les quantités en mol de l'équation).
 * reactifs, produits : [[formule, coefficient], …].
 */
export function bilanEquation(reactifs, produits) {
  const compter = (cote) => {
    const t = {};
    for (const [f, c] of cote) for (const [e, k] of Object.entries(composition(f))) t[e] = (t[e] || 0) + c * k;
    return t;
  };
  const g = compter(reactifs);
  const d = compter(produits);
  const elements = [...new Set([...Object.keys(g), ...Object.keys(d)])].map((e) => ({ element: e, gauche: g[e] || 0, droite: d[e] || 0 }));
  const masse = (cote) => arrondi(cote.reduce((t, [f, c]) => t + c * masseMolaire(f), 0), 2);
  return { elements, equilibree: elements.every((x) => x.gauche === x.droite) && [...reactifs, ...produits].every(([, c]) => c > 0), masseReactifs: masse(reactifs), masseProduits: masse(produits) };
}

/** Équations proposées en 4e (coefficients attendus, les plus petits entiers). */
export const EQUATIONS = {
  carbone: { nom: 'Combustion du carbone', reactifs: ['C', 'O2'], produits: ['CO2'], attendu: [1, 1, 1] },
  ferSoufre: { nom: 'Fer et soufre', reactifs: ['Fe', 'S'], produits: ['FeS'], attendu: [1, 1, 1] },
  eau: { nom: 'Synthèse de l’eau', reactifs: ['H2', 'O2'], produits: ['H2O'], attendu: [2, 1, 2] },
  methane: { nom: 'Combustion du méthane', reactifs: ['CH4', 'O2'], produits: ['CO2', 'H2O'], attendu: [1, 2, 1, 2] },
  aluminium: { nom: 'Combustion de l’aluminium', reactifs: ['Al', 'O2'], produits: ['Al2O3'], attendu: [4, 3, 2] },
  ferOxygene: { nom: 'Combustion du fer', reactifs: ['Fe', 'O2'], produits: ['Fe3O4'], attendu: [3, 2, 1] },
};

/**
 * Fer et soufre chauffés : Fe + S → FeS ; 56 g de fer réagissent avec 32 g de soufre
 * (7 g pour 4 g). Renvoie la masse de sulfure de fer formée et le réactif en excès.
 */
export function ferEtSoufre(mFe, mS) {
  const nFe = mFe / ELEMENTS.Fe.M;
  const nS = mS / ELEMENTS.S.M;
  const n = Math.min(nFe, nS);
  return {
    mFeS: arrondi(n * masseMolaire('FeS'), 2),
    resteFe: arrondi(mFe - n * ELEMENTS.Fe.M, 2),
    resteS: arrondi(mS - n * ELEMENTS.S.M, 2),
    limitant: Math.abs(nFe - nS) < 1e-9 ? 'aucun' : nFe < nS ? 'Fe' : 'S',
  };
}
