// Arithmétique du collège (5e) : multiples, diviseurs, critères de divisibilité, nombres
// premiers, fractions (simplification, même dénominateur, opérations). Fonctions pures,
// entiers positifs ; testées dans tests/unit/maths-arithmetique.test.js.

export const MAX_DIVISEURS = 1000;

/** Diviseurs de n (entier de 1 à MAX_DIVISEURS), dans l'ordre croissant. */
export function diviseurs(n) {
  if (!Number.isInteger(n) || n < 1 || n > MAX_DIVISEURS) return [];
  const petits = [];
  const grands = [];
  for (let a = 1; a * a <= n; a += 1) {
    if (n % a === 0) {
      petits.push(a);
      if (a !== n / a) grands.unshift(n / a);
    }
  }
  return [...petits, ...grands];
}

/** Paires a × b = n avec a ≤ b. */
export const pairesDiviseurs = (n) => diviseurs(n).filter((a) => a * a <= n).map((a) => [a, n / a]);

/** Un nombre premier a exactement deux diviseurs : 1 et lui-même. */
export const estPremier = (n) => diviseurs(n).length === 2;

/** Premiers multiples de n : n × 1, n × 2, … */
export const multiples = (n, combien = 10) => Array.from({ length: combien }, (_, i) => n * (i + 1));

const sommeChiffres = (n) => String(n).split('').reduce((s, c) => s + Number(c), 0);

/** Critères de divisibilité par 2, 3, 4, 5, 9 et 10, avec la raison, en français. */
export function criteres(n) {
  const u = n % 10;
  const s = sommeChiffres(n);
  const d2 = n % 100;
  return [
    { par: 2, ok: n % 2 === 0, raison: `son chiffre des unités est ${u}${n % 2 === 0 ? ', un chiffre pair' : ', un chiffre impair'}` },
    { par: 3, ok: n % 3 === 0, raison: `la somme de ses chiffres vaut ${s}${n % 3 === 0 ? ', un multiple de 3' : ', qui n’est pas un multiple de 3'}` },
    { par: 4, ok: n % 4 === 0, raison: `le nombre formé par ses deux derniers chiffres, ${d2}, ${n % 4 === 0 ? 'est' : 'n’est pas'} un multiple de 4` },
    { par: 5, ok: n % 5 === 0, raison: `son chiffre des unités est ${u}${n % 5 === 0 ? ' (0 ou 5)' : ' (ni 0 ni 5)'}` },
    { par: 9, ok: n % 9 === 0, raison: `la somme de ses chiffres vaut ${s}${n % 9 === 0 ? ', un multiple de 9' : ', qui n’est pas un multiple de 9'}` },
    { par: 10, ok: n % 10 === 0, raison: `son chiffre des unités est ${u}${n % 10 === 0 ? ' (0)' : ' (pas 0)'}` },
  ];
}

/** Décomposition en produit de facteurs premiers, dans l'ordre croissant : 24 → [2, 2, 2, 3]. */
export function facteursPremiers(n) {
  const f = [];
  let m = n;
  for (let p = 2; p * p <= m; p += 1) {
    while (m % p === 0) {
      f.push(p);
      m /= p;
    }
  }
  if (m > 1) f.push(m);
  return f;
}

export function pgcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x;
}

export const ppcm = (a, b) => (a && b ? Math.abs(a * b) / pgcd(a, b) : 0);

// --- Fractions [numérateur, dénominateur], dénominateur non nul -----------------------------

/** Fraction irréductible égale. */
export function simplifier([n, d]) {
  const g = pgcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return [(s * n) / g, (s * d) / g];
}

/** Les deux fractions écrites avec le plus petit dénominateur commun. */
export function memeDenominateur([a, b], [c, d]) {
  const m = ppcm(b, d);
  return [[a * (m / b), m], [c * (m / d), m]];
}

/** −1, 0 ou 1 selon que la première fraction est plus petite, égale ou plus grande. */
export function comparerFractions(f1, f2) {
  const [[x], [y]] = memeDenominateur(f1, f2);
  return Math.sign(x - y);
}

export function additionner(f1, f2) {
  const [[x, m], [y]] = memeDenominateur(f1, f2);
  return simplifier([x + y, m]);
}

export function soustraire(f1, f2) {
  const [[x, m], [y]] = memeDenominateur(f1, f2);
  return simplifier([x - y, m]);
}

export const multiplier = ([a, b], [c, d]) => simplifier([a * c, b * d]);

/** Écriture « 17/12 = 1 + 5/12 » : partie entière et reste (fraction positive). */
export function partieEntiere([n, d]) {
  return { entier: Math.floor(n / d), reste: [n % d, d] };
}
