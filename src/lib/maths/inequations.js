// Inéquations et systèmes de deux inéquations à une inconnue (4e). Un ensemble de solutions
// est un intervalle { min, max, minInclus, maxInclus } (bornes infinies possibles) ou null
// (aucune solution). Fonctions pures, testées dans tests/unit/maths-4e.test.js.
import { ecrireAffine, ecrireQuotient } from './equations';
import { arrondi, ecrireFr } from './nombres';

export const SIGNES = {
  '<': { texte: '<', mot: 'strictement inférieur à' },
  '<=': { texte: '≤', mot: 'inférieur ou égal à' },
  '>': { texte: '>', mot: 'strictement supérieur à' },
  '>=': { texte: '≥', mot: 'supérieur ou égal à' },
};

/** Solutions de « x signe borne ». */
export function solutionsSigne(signe, borne) {
  if (signe === '<') return { min: -Infinity, max: borne, minInclus: false, maxInclus: false };
  if (signe === '<=') return { min: -Infinity, max: borne, minInclus: false, maxInclus: true };
  if (signe === '>') return { min: borne, max: Infinity, minInclus: false, maxInclus: false };
  if (signe === '>=') return { min: borne, max: Infinity, minInclus: true, maxInclus: false };
  return null;
}

/** Le nombre x vérifie-t-il « x signe borne » ? */
export function verifie(x, signe, borne) {
  const i = solutionsSigne(signe, borne);
  return i ? contient(i, x) : false;
}

/** x appartient-il à l'intervalle ? */
export function contient(i, x) {
  if (!i) return false;
  const bas = i.minInclus ? x >= i.min : x > i.min;
  const haut = i.maxInclus ? x <= i.max : x < i.max;
  return bas && haut;
}

/** Intersection de deux ensembles de solutions (système) ; null si elle est vide. */
export function intersection(i, j) {
  if (!i || !j) return null;
  let min;
  let minInclus;
  if (i.min > j.min) [min, minInclus] = [i.min, i.minInclus];
  else if (j.min > i.min) [min, minInclus] = [j.min, j.minInclus];
  else [min, minInclus] = [i.min, i.minInclus && j.minInclus];
  let max;
  let maxInclus;
  if (i.max < j.max) [max, maxInclus] = [i.max, i.maxInclus];
  else if (j.max < i.max) [max, maxInclus] = [j.max, j.maxInclus];
  else [max, maxInclus] = [i.max, i.maxInclus && j.maxInclus];
  if (min > max || (min === max && !(minInclus && maxInclus))) return null;
  return { min, max, minInclus, maxInclus };
}

/**
 * Résout « ax + b signe c » : on isole x ; quand on divise par un nombre négatif, le sens de
 * l'inégalité change. Renvoie { signe, borne } (x signe borne), ou { toujours } si a = 0.
 */
export function resoudreAffine(a, b, signe, c) {
  const reste = arrondi(c - b, 9);
  if (a === 0) return { toujours: verifie(0, signe, reste) };
  const borne = arrondi(reste / a, 9);
  if (a > 0) return { signe, borne };
  const inverse = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[signe];
  return { signe: inverse, borne };
}

/** Écriture d'un ensemble de solutions : « x > −2 », « −2 < x ≤ 3 », « aucune solution ». */
export function ecrireSolutions(i, nom = 'x') {
  if (!i) return 'aucune solution';
  if (i.min === -Infinity && i.max === Infinity) return 'tous les nombres';
  if (i.min === i.max) return `${nom} = ${ecrireFr(i.min)}`;
  if (i.min === -Infinity) return `${nom} ${i.maxInclus ? '≤' : '<'} ${ecrireFr(i.max)}`;
  if (i.max === Infinity) return `${nom} ${i.minInclus ? '≥' : '>'} ${ecrireFr(i.min)}`;
  return `${ecrireFr(i.min)} ${i.minInclus ? '≤' : '<'} ${nom} ${i.maxInclus ? '≤' : '<'} ${ecrireFr(i.max)}`;
}

/** Notation en intervalle : ]−2 ; 3], ]−∞ ; 4[… */
export function notationIntervalle(i) {
  if (!i) return '∅';
  const g = i.min === -Infinity ? ']−∞' : `${i.minInclus ? '[' : ']'}${ecrireFr(i.min)}`;
  const d = i.max === Infinity ? '+∞[' : `${ecrireFr(i.max)}${i.maxInclus ? ']' : '['}`;
  return `${g} ; ${d}`;
}

const INVERSE = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };

/**
 * Étapes de la résolution de « ax + b signe cx + d » (entiers) : liste de { texte, note } et
 * ensemble des solutions. Quand on divise par un nombre négatif, le sens de l'inégalité change.
 */
export function etapesInequation(a, b, signe, c, d) {
  const S = (s) => SIGNES[s].texte;
  const etapes = [{ texte: `${ecrireAffine(a, b)} ${S(signe)} ${ecrireAffine(c, d)}`, note: 'Inéquation de départ.' }];
  const k = a - c;
  const reste = d - b;
  if (k === 0) {
    // Les termes en x s'éliminent : il reste une inégalité entre deux nombres.
    const vrai = verifie(b, signe, d);
    etapes.push({
      texte: `${ecrireFr(b)} ${S(signe)} ${ecrireFr(d)}`,
      note: `${c !== 0 ? `On ${c > 0 ? 'retranche' : 'ajoute'} ${ecrireAffine(Math.abs(c), 0)} aux deux membres : il ne reste plus de x. ` : ''}${
        vrai ? 'Cette inégalité est vraie quel que soit x : tous les nombres sont solutions.' : 'Cette inégalité est fausse quel que soit x : il n’y a aucune solution.'
      }`,
    });
    return { etapes, solutions: vrai ? { min: -Infinity, max: Infinity, minInclus: false, maxInclus: false } : null, borne: null, signe: null, change: false };
  }
  if (c !== 0) {
    etapes.push({
      texte: `${ecrireAffine(k, b)} ${S(signe)} ${ecrireFr(d)}`,
      note: `On ${c > 0 ? 'retranche' : 'ajoute'} ${ecrireAffine(Math.abs(c), 0)} aux deux membres : le sens ne change pas.`,
    });
  }
  if (b !== 0) {
    etapes.push({
      texte: `${ecrireAffine(k, 0)} ${S(signe)} ${ecrireFr(reste)}`,
      note: `On ${b > 0 ? 'retranche' : 'ajoute'} ${ecrireFr(Math.abs(b))} aux deux membres : le sens ne change pas.`,
    });
  }
  const borne = reste / k;
  const signeFinal = k > 0 ? signe : INVERSE[signe];
  if (k !== 1) {
    etapes.push({
      texte: `x ${S(signeFinal)} ${ecrireQuotient(reste, k)}`,
      note:
        k > 0
          ? `On divise les deux membres par ${ecrireFr(k)}, un nombre positif : le sens ne change pas.`
          : `On divise les deux membres par ${ecrireFr(k)}, un nombre négatif : le sens de l’inégalité change.`,
    });
  }
  return { etapes, solutions: solutionsSigne(signeFinal, borne), borne, signe: signeFinal, change: k < 0, texteBorne: ecrireQuotient(reste, k) };
}
