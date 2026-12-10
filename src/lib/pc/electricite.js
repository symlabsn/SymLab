// Physique-chimie 4e : circuits en série et en dérivation, intensité et tension.
// Modèle simplifié : générateur idéal (tension constante) et lampes identiques « 6 V ;
// 0,3 A » représentées par une résistance constante de 20 Ω. En réalité la résistance d'une
// lampe augmente quand son filament chauffe : les valeurs sont indicatives, mais les lois
// vues en 4e (même intensité partout en série, additivité des tensions en série, additivité
// des intensités en dérivation, même tension aux bornes de branches en dérivation) sont
// exactes quel que soit le modèle de lampe. Fiche : docs/lab/equipment-catalog.md.
import { arrondi } from '@/lib/maths/nombres';

export const LAMPE = { R: 20, Unom: 6, Inom: 0.3 };
export const GENERATEURS = { 4.5: 'Pile plate 4,5 V', 6: 'Générateur 6 V' };

/** Éclat d'une lampe d'après sa tension (puissance reçue comparée à la puissance nominale). */
export function eclat(U, Unom = LAMPE.Unom) {
  const r = (U / Unom) ** 2;
  if (r >= 0.8) return 'normal';
  if (r >= 0.2) return 'faible';
  if (r >= 0.03) return 'tres-faible';
  return 'eteinte';
}

export const ECLATS = {
  normal: 'brille normalement',
  faible: 'brille faiblement',
  'tres-faible': 'rougeoie à peine',
  eteinte: 'éteinte',
};

const lampe = (U, I) => ({ U: arrondi(U, 2), I: arrondi(I, 3), eclat: eclat(U) });

/**
 * Circuit série : générateur, interrupteur et n lampes les unes à la suite des autres.
 * `devissee` : indice d'une lampe dévissée (le circuit est alors ouvert).
 */
export function circuitSerie({ E = 6, n = 2, ferme = true, devissee = null } = {}) {
  const ouvert = !ferme || (devissee !== null && devissee >= 0 && devissee < n);
  const I = ouvert ? 0 : E / (n * LAMPE.R);
  const lampes = Array.from({ length: n }, () => lampe(I * LAMPE.R, I));
  // Circuit ouvert : toute la tension du générateur se retrouve aux bornes de la coupure.
  return { type: 'serie', E, I: arrondi(I, 3), UG: E, lampes, ouvert, Ucoupure: ouvert ? E : 0 };
}

/**
 * Circuit en dérivation : n lampes chacune dans sa branche, aux bornes du générateur.
 * `devissee` : la branche de cette lampe est ouverte, les autres continuent de briller.
 */
export function circuitDerivation({ E = 6, n = 2, ferme = true, devissee = null } = {}) {
  const branches = Array.from({ length: n }, (_, i) => {
    const allumee = ferme && i !== devissee;
    return lampe(ferme ? E : 0, allumee ? E / LAMPE.R : 0);
  });
  // Une lampe dévissée n'est plus parcourue par le courant, mais la tension entre les deux
  // points de sa branche reste celle du générateur.
  const I = branches.reduce((t, b) => t + b.I, 0);
  return { type: 'derivation', E, I: arrondi(I, 3), UG: E, branches: branches.map((b, i) => (i === devissee ? { ...b, eclat: 'eteinte' } : b)), ouvert: !ferme };
}

/** Matériaux testés entre deux pinces crocodiles, dans un circuit avec une lampe. */
export const MATERIAUX_TEST = {
  cle: { nom: 'Clé en fer', matiere: 'fer', conducteur: true },
  fil: { nom: 'Fil de cuivre dénudé', matiere: 'cuivre', conducteur: true },
  papier: { nom: 'Papier d’aluminium', matiere: 'aluminium', conducteur: true },
  mine: { nom: 'Mine de crayon', matiere: 'graphite', conducteur: true },
  regle: { nom: 'Règle en plastique', matiere: 'plastique', conducteur: false },
  verre: { nom: 'Bâton de verre', matiere: 'verre', conducteur: false },
  bois: { nom: 'Crayon en bois (côté bois)', matiere: 'bois sec', conducteur: false },
  gomme: { nom: 'Gomme', matiere: 'caoutchouc', conducteur: false },
};

/** La lampe du circuit de test brille-t-elle ? Elle ne brille qu'avec un conducteur. */
export const testConducteur = (id) => Boolean(MATERIAUX_TEST[id]?.conducteur);

/** Conversions courantes. */
export const versMilli = (x) => arrondi(x * 1000, 6);
export const depuisMilli = (x) => arrondi(x / 1000, 9);
