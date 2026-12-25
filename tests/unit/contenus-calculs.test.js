// Les égalités numériques écrites dans les chapitres (cours, exemples, exercices, corrigés,
// quiz) sont-elles justes ? Chaque suite « calcul = calcul = … » trouvée dans un texte est
// recalculée exactement (src/lib/maths/expression.js). Ne remplace pas une relecture : seules
// les égalités purement numériques sont vérifiées.
import { describe, expect, it } from 'vitest';
import { CONTENUS } from '@/contenus';
import { enExposant, valeurExpression } from '@/lib/maths/expression';

// Textes d'un contenu ; d'une question à choix, seule la bonne réponse est gardée (les autres
// options peuvent être fausses exprès).
function textes(x, acc = []) {
  if (typeof x === 'string') acc.push(x);
  else if (Array.isArray(x)) x.forEach((y) => textes(y, acc));
  else if (x && typeof x === 'object') {
    for (const [k, y] of Object.entries(x)) {
      if (k === 'options' && Number.isInteger(x.correct)) textes(y[x.correct], acc);
      else textes(y, acc);
    }
  }
  return acc;
}

const normaliser = (t) =>
  t
    .replace(/\u00a0/g, ' ')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/\{,\}/g, ',')
    // Écritures courtes du LaTeX (lycée) : « \\frac32 », « \\sqrt3 », « \\left( … \\right) ».
    .replace(/\\(?:left|right)(?=[()])/g, '')
    .replace(/\\sqrt(\d)/g, '\\sqrt{$1}')
    .replace(/\\d?frac(\d)(\d)/g, '\\frac{$1}{$2}')
    // « \\dfrac\\pi4 » : π/4, une valeur en π, pas le nombre 4.
    .replace(/\\d?frac\\pi\s*\d/g, 'π')
    .replace(/\\d?frac\s*([A-Za-z0-9])\s*([A-Za-z0-9])/g, '\\frac{$1}{$2}')
    .replace(/\\d?frac(\d)\{/g, '\\frac{$1}{')
    .replace(/(\\d?frac\{(?:[^{}]|\{[^{}]*\})*\})(\d)/g, '$1{$2}')
    // Indices : « x_2 = 3x_1 » n'est pas « 2 = 3 ».
    .replace(/_(?:\{[^{}]*\}|\w)/g, '')
    // Puissances de dix négatives (lycée) : « 10^{-3} » vaut 1 : 10³.
    .replace(/10\^\{-(\d+)\}/g, (_, n) => `(1 : 10^{${n}})`)
    // Lignes trigonométriques d'un angle en degrés (lycée) : vérifiées par tests/unit/lycee.test.js.
    .replace(/\\(?:sin|cos|tan)\s*\d+(?:,\d+)?°?/g, 'cos')
    .replace(/\\times/g, '×')
    // Puissances écrites en LaTeX : « 2^{10} », « 3^2 ».
    .replace(/\^\{(\d+)\}|\^(\d)/g, (_, a, b) => enExposant(a ?? b))
    .replace(/\\div/g, ':')
    // Le signe « ÷ » (écrit en SVT) est la même division que « : ».
    .replace(/÷/g, ':')
    .replace(/\\[,;!]/g, ' ')
    // Radicaux (3e) : « \\sqrt{5} » et « √5 » ; « 10√5/5 » se lit (10√5) : 5.
    .replace(/\\sqrt\{([^{}]*)\}/g, (_, x) => (/^[\d,]+$/.test(x.trim()) ? `√${x.trim()}` : `√(${x})`))
    .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, n, d) => (/√|\S\s*[-+−×]/.test(n + d) || /[-+−×]/.test(d.slice(1)) ? ` ((${n}) : (${d})) ` : ` (${n} : ${d}) `))
    .replace(/\\text\{[^}]*\}/g, ' ')
    // Fractions écrites en ligne (4e) : « 3/4 » vaut 3 : 4.
    .replace(/(√[\d,]+|\))\s*\/\s*(?=\d)/g, '$1 : ')
    .replace(/(?<![√\d,])(\d+)\/(\d+)/g, ' ($1 : $2) ')
    .replace(/(\d|\s|\(|\$|\{|=)-(?=\s|\d|\(|√)/g, '$1−')
    .replace(/\\l?dots/g, '…')
    .replace(/\*\*/g, '')
    // Les degrés se calculent comme des nombres : « 130° : 2 = 65° ».
    .replace(/(\d) ?°/g, '$1')
    .replace(/\$/g, ' ')
    .replace(/[  ]/g, ' ');

// Suite de nombres, exposants, opérations, parenthèses et signes « = < > ≤ ≥ », commençant
// et finissant par un nombre.
// Une virgule décimale est toujours suivie d'un chiffre (« 3, 2 » est une énumération).
const MOTIF = /[0-9(−√](?:\d|,(?=\d)|[ ()+−×:=<>≤≥√⁰¹²³⁴⁵⁶⁷⁸⁹])*[=<>≤≥](?:\d|,(?=\d)|[ ()+−×:=<>≤≥√⁰¹²³⁴⁵⁶⁷⁸⁹])*[0-9)⁰¹²³⁴⁵⁶⁷⁸⁹]/g;
const RELATIONS = {
  // Écart relatif : « 1,6 × 10⁻¹⁹ = 3 × 10⁻¹⁹ » est faux aussi.
  '=': (a, b) => Math.abs(a - b) <= 1e-9 * (a && b ? Math.max(Math.abs(a), Math.abs(b)) : 1),
  '<': (a, b) => a < b - 1e-9,
  '>': (a, b) => a > b + 1e-9,
  '≤': (a, b) => a <= b + 1e-9,
  '≥': (a, b) => a >= b - 1e-9,
};

// Un nombre suivi de ces mots ne vaut pas lui-même (« 206 centièmes »).
const UNITES_DE_COMPTE = /^\s*(dixièmes?|centièmes?|millièmes?|dizaines?|centaines?|milliers?|unités?|fois|%)/;
const OPERATEURS = /[+−×:…?=<>≤≥]/;
// Avant un calcul, « : » est une ponctuation (« Le plus grand est 6,7 : 6,7 > 6,68 »).
// « / » : le nombre qui suit est le dénominateur d'une fraction littérale (« 3x/4 »).
// « x = 2 × 3 = 6 » : la suite numérique qui suit un « = » est vérifiée aussi.
const OPERATEURS_AVANT = /[+−×…?<>≤≥/]/;

function analyser(texte) {
  const fautes = [];
  let verifiees = 0;
  const t = normaliser(texte);
  for (const m of t.matchAll(MOTIF)) {
    const avant = t.slice(0, m.index).trimEnd().slice(-1);
    const apres = t.slice(m.index + m[0].length);
    if (OPERATEURS_AVANT.test(avant) || OPERATEURS.test(apres.trimStart().charAt(0)) || UNITES_DE_COMPTE.test(apres)) continue;
    // « 49 = 29 + 2xy » : le dernier terme est littéral.
    if (/^[\p{L}\\(^]/u.test(apres)) continue;
    let chaine = m[0];
    // « f(3) = 2 × 3 » : f(3) est une valeur de fonction, pas un calcul ; « 4x − 4 = 7 × 4 − 12 » :
    // le premier membre est une expression littérale. Dans les deux cas, on ne vérifie que la suite.
    const fonction = chaine.startsWith('(') && /[\p{L}'′]/u.test(t.charAt(m.index - 1));
    const litteral = /^[−√]/.test(chaine) && /[\p{L})²³⁰¹⁴⁵⁶⁷⁸⁹]/u.test(chaine.startsWith('√') ? t.charAt(m.index - 1) : avant);
    if (fonction || litteral) {
      chaine = chaine.slice(chaine.search(/[=<>≤≥]/) + 1);
      if (!/[=<>≤≥]/.test(chaine)) continue;
    }
    const r = verifier(chaine);
    if (!r) continue;
    verifiees += 1;
    if (r.juste) continue;
    // « : » peut aussi être une ponctuation au début du calcul : on réessaie après chacun.
    const i = chaine.search(/[=<>≤≥]/);
    let juste = false;
    for (let deux = chaine.indexOf(' : '); deux >= 0 && deux < i && !juste; deux = chaine.indexOf(' : ', deux + 1)) {
      juste = Boolean(verifier(chaine.slice(deux + 3))?.juste);
    }
    if (!juste) fautes.push(chaine.trim());
  }
  return { fautes, verifiees };
}

const EXPOSANTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Valeur approchée d'un calcul qui contient des radicaux, écrit à la française ; null si illisible. */
function valeurRadicaux(x) {
  const js = x
    .replace(/(\d) (?=\d{3})/g, '$1')
    .replace(/,/g, '.')
    .replace(/−/g, '-')
    .replace(/:/g, '/')
    .replace(/([\d)])\s*(?=[√(])/g, '$1*')
    .replace(/×\s*\*?/g, '*')
    .replace(/√\s*([\d.]+)/g, 'R($1)')
    .replace(/√\s*\(/g, 'R(')
    .replace(/(R\([\d.]+\)|[\d.]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, b, e) => `(${b}**${[...e].map((c) => EXPOSANTS.indexOf(c)).join('')})`)
    .replace(/\)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, e) => `)**${[...e].map((c) => EXPOSANTS.indexOf(c)).join('')}`);
  if (!/^[\dR().*/+\- ]+$/.test(js)) return null;
  try {
    const v = new Function('R', `return (${js});`)(Math.sqrt);
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

// Vérifie une suite « calcul relation calcul … » ; null si elle n'est pas purement numérique.
function verifier(chaine) {
  const parties = chaine.split(/([=<>≤≥])/);
  const morceaux = parties.filter((_, i) => i % 2 === 0).map((x) => x.trim().replace(/,$/, ''));
  const liens = parties.filter((_, i) => i % 2 === 1);
  if (morceaux.length < 2 || morceaux.some((x) => !/\d/.test(x))) return null;
  if (chaine.includes('√')) {
    const v = morceaux.map(valeurRadicaux);
    if (v.some((x) => x === null)) return null;
    return { juste: v.every((x, i) => i === 0 || RELATIONS[liens[i - 1]](v[i - 1], x)) };
  }
  const valeurs = morceaux.map((x) => valeurExpression(x));
  if (valeurs.some((v) => !v.ok)) return null;
  return { juste: valeurs.every((v, i) => i === 0 || RELATIONS[liens[i - 1]](valeurs[i - 1].nombre, v.nombre)) };
}

const egalitesFausses = (texte) => analyser(texte).fautes;

describe('Égalités numériques des chapitres', () => {
  it('le détecteur repère une égalité fausse et accepte les justes', () => {
    expect(egalitesFausses('On trouve 2,75 + 1,4 = 4,15 et (2 + 3) × 4 = 20.')).toEqual([]);
    expect(egalitesFausses('Donc 58,6 + 7,48 = 66,8.')).toEqual(['58,6 + 7,48 = 66,8']);
    expect(egalitesFausses('$3{,}7 \\times 2 = 7{,}4$')).toEqual([]);
    expect(egalitesFausses('$12{,}7 - 4{,}9 = 12{,}8 - 5 = 7{,}8$')).toEqual([]);
    expect(egalitesFausses('$12{,}7 - 4{,}9 = 7{,}7$')).toEqual(['12,7 − 4,9 = 7,7']);
    expect(egalitesFausses('$0{,}045 = \\frac{45}{1000}$ et 2,06 = 206 centièmes')).toEqual([]);
    expect(egalitesFausses('Complète : … + 7,85 = 20 et 3,45 + 6,9 = 6,9 + …')).toEqual([]);
    expect(egalitesFausses('On range : 3,05 < 3,5 < 3,52 et 7,1 > 7,09.')).toEqual([]);
    expect(egalitesFausses('Faux : 3,5 < 3,05.')).toEqual(['3,5 < 3,05']);
    expect(egalitesFausses('On multiplie par 3 : 1 × 3 = 3, 2 × 3 = 6, 4 × 3 = 12.')).toEqual([]);
    expect(egalitesFausses('On a 2⁵ = 32, $3^2 + 4^{2} = 5^2$ et 10³ = 1 000.')).toEqual([]);
    expect(egalitesFausses('Faux : 2³ = 6.')).toEqual(['2³ = 6']);
    // Lycée : écritures courtes et puissances de dix négatives.
    expect(egalitesFausses('$\\frac32 \\times 12 = 18$, $2 \\times 3\\sqrt3 = 6\\sqrt3$ et $\\left(\\frac12\\right) + \\frac{5}2 = 3$')).toEqual([]);
    expect(egalitesFausses('$2 \\times 10^{-3} = 0{,}002$ et $\\frac{3 \\times 10^{-5}}{6 \\times 10^{-2}} = 5 \\times 10^{-4}$')).toEqual([]);
    expect(egalitesFausses('$4 \\times 10^{-9} = 5 \\times 10^{-9}$')).toHaveLength(1);
    expect(egalitesFausses('Un carré de 3 cm de côté : A = 3² = 9 cm².')).toEqual([]);
    // Valeurs de fonctions (4e) : « h(5) » n'est pas le nombre 5.
    expect(egalitesFausses('On a h(5) = 20 et f(4) = 2,5 × 4 = 10.')).toEqual([]);
    expect(egalitesFausses('g(35) = 0,4 × 35 = 15')).toEqual(['0,4 × 35 = 15']);
    expect(egalitesFausses('On a 3/4 = 9/12 = 0,75, $-3 = \\frac{-6}{2}$ et −2/3 < −1/2.')).toEqual([]);
    expect(egalitesFausses('Faux : 1/8 = 0,8.')).toHaveLength(1);
    expect(egalitesFausses('$7x^2 + 4x - 4 = 7 \\times 4 - 8 - 4 = 16$ et 3x/4 = 15')).toEqual([]);
    expect(egalitesFausses('$4x - 4 = 7 \\times 4 - 1 = 26$')).toEqual(['7 × 4 − 1 = 26']);
  });

  it('vérifie aussi les calculs avec des radicaux (3e)', () => {
    expect(egalitesFausses('√49 = 7, $\\sqrt{72} = 6\\sqrt{2}$ et $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$')).toEqual([]);
    expect(egalitesFausses('2,23 < √5 < 2,24 et 10√5/5 = 2√5, (√7)² − 2² = 3')).toEqual([]);
    expect(egalitesFausses('√(9 + 16) = 5')).toEqual([]);
    expect(egalitesFausses('√9 + √16 = √25')).toHaveLength(1);
    expect(egalitesFausses('√50 = 2√5')).toHaveLength(1);
  });

  let total = 0;
  for (const [ref, contenu] of Object.entries(CONTENUS)) {
    it(`${ref} : toutes les égalités et comparaisons numériques sont justes`, () => {
      const r = textes(contenu).map(analyser);
      total += r.reduce((n, x) => n + x.verifiees, 0);
      expect(r.flatMap((x) => x.fautes)).toEqual([]);
    });
  }

  it('garde-fou : le détecteur a bien trouvé des calculs à vérifier', () => {
    expect(total).toBeGreaterThan(20 * Math.min(1, Object.keys(CONTENUS).length));
  });
});
