// Opérations posées de 6e : addition, soustraction (méthode par compensation),
// multiplication, division (potence) et décomposition de l'aire d'un produit.
// Fonctions pures, sans rendu, testées dans tests/unit/maths-operations.test.js.
// Les nombres sont lus chiffre par chiffre à partir de leur écriture décimale et les
// calculs se font en entiers (BigInt, nombre × 10^k) : aucune erreur de nombre à virgule
// flottante n'atteint l'écran (0,1 + 0,2 donne bien 0,3).
//
// Une opération posée est décrite par une grille : des lignes de cellules alignées en
// colonnes, un chiffre par cellule. Une cellule peut n'apparaître qu'à une étape
// (`etape`, comptée à partir de 1), être grise (`gris` : zéro de complément ou zéro
// inutile ; un nombre = grise à partir de cette étape), porter la virgule (`virgule`) ou,
// pour la soustraction, le « dix » ajouté en haut (`dix`). Les retenues sont des marques
// d'une ligne `retenues`, visibles de l'étape `de` à l'étape `a` (comprises).

const FINE = ' '; // espace fine insécable : séparateur des milliers, comme ecrireFr
const p10 = (k) => 10n ** BigInt(k);

const NOMS_RANGS = [
  'millièmes', 'centièmes', 'dixièmes', 'unités', 'dizaines', 'centaines', 'milliers',
  'dizaines de mille', 'centaines de mille', 'millions', 'dizaines de millions', 'centaines de millions',
];
/** Nom du rang d'un chiffre à partir de sa puissance de dix (−2 → centièmes, 0 → unités, 3 → milliers). */
export const nomRang = (p) => NOMS_RANGS[p + 3] ?? `rang ${p}`;

const MOTS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
const minuscule = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const chiffres = (k) => (k === 1 ? '1 chiffre' : `${k} chiffres`);

/**
 * Écriture française de l'entier n divisé par 10^k : virgule, espace fine pour les
 * milliers, signe « − ». Les zéros inutiles de la fin sont enlevés, sauf avec `zeros`.
 */
export function ecrireEchelle(n, k = 0, { zeros = false } = {}) {
  const N = BigInt(n);
  const s = (N < 0n ? -N : N).toString().padStart(k + 1, '0');
  const ent = s.slice(0, s.length - k);
  let dec = k ? s.slice(s.length - k) : '';
  if (!zeros) dec = dec.replace(/0+$/, '');
  return `${N < 0n ? '−' : ''}${ent.replace(/\B(?=(\d{3})+(?!\d))/g, FINE)}${dec ? `,${dec}` : ''}`;
}

/**
 * Lit un nombre décimal positif écrit à la française (« 125,7 », « 1 250 », « 0.5 »).
 * Renvoie { ok: true, ent, dec, n, k, texte } — n est l'entier écrit sans virgule (BigInt)
 * et k le nombre de chiffres après la virgule, zéros inutiles enlevés — ou
 * { ok: false, erreur } avec un message court en français.
 */
export function lireDecimal(texte, { decimales = 3, max = 1000000 } = {}) {
  const brut = String(texte ?? '').trim();
  if (!brut) return { ok: false, erreur: 'Écris un nombre.' };
  const s = brut.replace(/[\s  ]/g, '').replace(/[−–]/g, '-');
  const m = /^(-?)(\d*)(?:[.,](\d*))?$/.exec(s);
  if (!m || (!m[2] && !m[3])) return { ok: false, erreur: `« ${brut} » n’est pas un nombre : écris par exemple 12,5.` };
  if (m[1]) return { ok: false, erreur: 'Écris un nombre positif.' };
  const ent = m[2].replace(/^0+(?=\d)/, '') || '0';
  const dec = (m[3] || '').replace(/0+$/, '');
  if (dec.length > decimales) {
    return { ok: false, erreur: decimales ? `Au plus ${chiffres(decimales)} après la virgule.` : 'Écris un nombre entier.' };
  }
  const n = BigInt(ent + dec);
  if (n >= BigInt(max) * p10(dec.length)) return { ok: false, erreur: `Choisis un nombre plus petit que ${ecrireEchelle(max)}.` };
  return { ok: true, ent, dec, n, k: dec.length, texte: ecrireEchelle(n, dec.length) };
}

function lireDeux(a, b) {
  const x = lireDecimal(a);
  if (!x.ok) return { ok: false, erreur: `Premier nombre : ${minuscule(x.erreur)}` };
  const y = lireDecimal(b);
  if (!y.ok) return { ok: false, erreur: `Second nombre : ${minuscule(y.erreur)}` };
  return { ok: true, x, y };
}

const vide = (n) => Array.from({ length: n }, () => ({ c: '' }));
const valeur = (cel) => (cel.c === '' ? null : Number(cel.c));

/** Cellules d'un nombre aligné sur la virgule : I colonnes avant la virgule, D après (zéros de complément gris). */
function aligner(x, I, D) {
  const cel = vide(I + D);
  for (let i = 0; i < x.ent.length; i++) cel[I - x.ent.length + i] = { c: x.ent[i] };
  for (let i = 0; i < D; i++) cel[I + i] = i < x.dec.length ? { c: x.dec[i] } : { c: '0', gris: true };
  if (D) cel[I - 1].virgule = x.k ? {} : { gris: true };
  return cel;
}

/** Cellules d'un nombre aligné à droite (multiplication) : ses chiffres écrits, virgule comprise. */
function aDroite(x, n) {
  const s = x.ent + x.dec;
  const cel = vide(n);
  for (let i = 0; i < s.length; i++) cel[n - s.length + i] = { c: s[i] };
  if (x.k) cel[n - s.length + x.ent.length - 1].virgule = {};
  return cel;
}

/** Colonnes des zéros inutiles d'un résultat (au début de la partie entière, à la fin de la partie décimale). */
function zerosInutiles(s, I) {
  const cols = new Set();
  for (let c = 0; c < I - 1 && s[c] === '0'; c++) cols.add(c);
  for (let c = s.length - 1; c >= I && s[c] === '0'; c--) cols.add(c);
  return cols;
}

function conclure(x, y, signe, r, D) {
  const resultat = ecrireEchelle(r, D);
  const pose = ecrireEchelle(r, D, { zeros: true });
  const egalite = `${x.texte} ${signe} ${y.texte} = ${resultat}`;
  return { resultat, egalite, conclusion: pose === resultat ? `${egalite}.` : `${egalite} (les zéros en gris sont inutiles : ${pose} = ${resultat}).` };
}

/** Addition posée de deux décimaux positifs, colonne par colonne, avec les retenues. */
export function poserAddition(a, b) {
  const lus = lireDeux(a, b);
  if (!lus.ok) return lus;
  const { x, y } = lus;
  const D = Math.max(x.k, y.k);
  const somme = x.n * p10(D - x.k) + y.n * p10(D - y.k);
  const I = Math.max(x.ent.length, y.ent.length, somme.toString().length - D);
  const n = I + D;
  const s = somme.toString().padStart(n, '0');
  const inutiles = zerosInutiles(s, I);
  const haut = aligner(x, I, D);
  const bas = aligner(y, I, D);
  const res = vide(n);
  const marques = [];
  const etapes = [];
  let retenue = 0;
  let etapeVirgule = 0;
  for (let col = n - 1; col >= 0; col--) {
    const t = valeur(haut[col]);
    const u = valeur(bas[col]);
    const v = (t ?? 0) + (u ?? 0) + retenue;
    const e = etapes.length + 1;
    res[col] = { c: String(v % 10), etape: e, ...(inutiles.has(col) ? { gris: true } : {}) };
    if (col === I - 1 && etapeVirgule) res[col].virgule = { etape: etapeVirgule, ...(inutiles.has(I) ? { gris: true } : {}) };
    const termes = [t, u].filter((z) => z !== null).map(String);
    if (retenue) termes.push(`${retenue} (la retenue)`);
    const rang = `Colonne des ${nomRang(I - 1 - col)}. `;
    let texte;
    if (t === null && u === null) texte = `${rang}Il reste la retenue ${retenue} : je l’écris.`;
    else if (termes.length === 1) texte = `${rang}Il n’y a que ${v} : j’écris ${v}.`;
    else texte = `${rang}${termes.join(' + ')} = ${v} : j’écris ${v % 10}${v > 9 ? ` et je retiens ${Math.floor(v / 10)}` : ''}.`;
    etapes.push({ texte, surligne: [[1, col], [2, col]] });
    retenue = Math.floor(v / 10);
    if (retenue) marques.push({ col: col - 1, texte: String(retenue), de: e });
    if (D && col === I) {
      etapes.push({ texte: 'Je place la virgule du résultat sous les autres virgules.', surligne: [[1, I - 1], [2, I - 1]] });
      etapeVirgule = etapes.length;
    }
  }
  return {
    ok: true,
    operation: 'addition',
    colonnes: n,
    lignes: [
      { type: 'retenues', marques },
      { type: 'nombre', signe: '', cellules: haut },
      { type: 'nombre', signe: '+', cellules: bas },
      { type: 'trait' },
      { type: 'nombre', signe: '', cellules: res, resultat: true },
    ],
    etapes,
    ...conclure(x, y, '+', somme, D),
  };
}

/**
 * Soustraction posée (a ≥ b), méthode par compensation : quand le chiffre du haut est trop
 * petit, on lui ajoute dix et on ajoute une retenue de 1 au chiffre du bas de la colonne
 * suivante (à gauche).
 */
export function poserSoustraction(a, b) {
  const lus = lireDeux(a, b);
  if (!lus.ok) return lus;
  const { x, y } = lus;
  const D = Math.max(x.k, y.k);
  const sx = x.n * p10(D - x.k);
  const sy = y.n * p10(D - y.k);
  if (sx < sy) return { ok: false, erreur: `Le premier nombre doit être le plus grand : ${x.texte} est plus petit que ${y.texte}.` };
  const I = x.ent.length;
  const n = I + D;
  const inutiles = zerosInutiles((sx - sy).toString().padStart(n, '0'), I);
  const haut = aligner(x, I, D);
  const bas = aligner(y, I, D);
  const res = vide(n);
  const marques = [];
  const etapes = [];
  let retenue = 0;
  let etapeVirgule = 0;
  for (let col = n - 1; col >= 0; col--) {
    const t = valeur(haut[col]);
    const u = valeur(bas[col]);
    const ub = (u ?? 0) + retenue;
    const e = etapes.length + 1;
    const emprunt = t < ub;
    const r = emprunt ? t + 10 - ub : t - ub;
    res[col] = { c: String(r), etape: e, ...(inutiles.has(col) ? { gris: true } : {}) };
    if (col === I - 1 && etapeVirgule) res[col].virgule = { etape: etapeVirgule, ...(inutiles.has(I) ? { gris: true } : {}) };
    let texte = `Colonne des ${nomRang(I - 1 - col)}. `;
    if (retenue) texte += u === null ? 'En bas, il n’y a que la retenue : 1. ' : `En bas, avec la retenue : ${u} + 1 = ${ub}. `;
    if (emprunt) {
      haut[col].dix = { etape: e };
      marques.push({ col: col - 1, texte: '+1', de: e });
      texte += `${t} − ${ub} : impossible, car ${t} est plus petit que ${ub}. J’ajoute dix en haut : ${t + 10} − ${ub} = ${r}. J’écris ${r} et je mets une retenue de 1 en bas, dans la colonne de gauche.`;
    } else if (u === null && !retenue) texte += `Rien à soustraire : j’écris ${t}.`;
    else texte += `${t} − ${ub} = ${r} : j’écris ${r}.`;
    etapes.push({ texte, surligne: [[1, col], [3, col]] });
    retenue = emprunt ? 1 : 0;
    if (D && col === I) {
      etapes.push({ texte: 'Je place la virgule du résultat sous les autres virgules.', surligne: [[1, I - 1], [3, I - 1]] });
      etapeVirgule = etapes.length;
    }
  }
  return {
    ok: true,
    operation: 'soustraction',
    colonnes: n,
    lignes: [
      { type: 'nombre', signe: '', cellules: haut },
      { type: 'retenues', marques },
      { type: 'nombre', signe: '−', cellules: bas },
      { type: 'trait' },
      { type: 'nombre', signe: '', cellules: res, resultat: true },
    ],
    etapes,
    ...conclure(x, y, '−', sx - sy, D),
  };
}

const rangs = (j) => (j === 1 ? 'un rang' : `${MOTS[j] ?? j} rangs`);
const zerosADroite = (j) => (j === 1 ? 'un 0' : `${MOTS[j] ?? j} 0`);

function introLigne(p, precedent, NB) {
  const decale = p.j ? ` Je décale de ${rangs(p.j)} vers la gauche : j’écris ${zerosADroite(p.j)} à droite.` : '';
  if (!precedent) {
    return p.j
      ? `Les chiffres de droite de ${NB} sont des 0 : je commence par le chiffre des ${nomRang(p.j)}, ${p.m}.${decale} `
      : `Je commence par le chiffre des unités de ${NB} : ${p.m}. `;
  }
  const saut = p.j - precedent.j > 1 ? ` (avant lui, ${p.j - precedent.j === 2 ? `le chiffre des ${nomRang(p.j - 1)} est 0` : 'il n’y a que des 0'} : pas de ligne de zéros)` : '';
  return `Je passe au chiffre des ${nomRang(p.j)} de ${NB} : ${p.m}${saut}.${decale} `;
}

/**
 * Multiplication posée : on multiplie sans tenir compte des virgules (un produit partiel
 * par chiffre non nul du second facteur, décalé selon son rang), on additionne les
 * produits partiels, puis on place la virgule du produit.
 */
export function poserMultiplication(a, b) {
  const lus = lireDeux(a, b);
  if (!lus.ok) return lus;
  const { x, y } = lus;
  const d = x.k + y.k;
  const P = x.n * y.n;
  const sa = x.n.toString();
  const sb = y.n.toString();
  const NB = ecrireEchelle(y.n);
  const partiels = [];
  if (P !== 0n) {
    for (let j = 0; j < sb.length; j++) {
      const m = Number(sb[sb.length - 1 - j]);
      if (m) partiels.push({ m, j, valeur: x.n * BigInt(m) });
    }
  }
  const n = Math.max((x.ent + x.dec).length, (y.ent + y.dec).length, d + 1, P.toString().length, ...partiels.map((p) => p.valeur.toString().length + p.j));
  const marques = [];
  const etapes = [];
  const lignes = [
    { type: 'retenues', marques },
    { type: 'nombre', signe: '', cellules: aDroite(x, n) },
    { type: 'nombre', signe: '×', cellules: aDroite(y, n) },
    { type: 'trait' },
  ];
  const base = { ok: true, operation: 'multiplication', colonnes: n, lignes, etapes };
  if (P === 0n) {
    const res = vide(n);
    res[n - 1] = { c: '0', etape: 1 };
    lignes.push({ type: 'nombre', signe: '', cellules: res, resultat: true });
    etapes.push({ texte: 'Un des deux facteurs est 0 : le produit est 0.', surligne: [] });
    return { ...base, intro: null, resultat: '0', egalite: `${x.texte} × ${y.texte} = 0`, conclusion: `${x.texte} × ${y.texte} = 0.` };
  }
  partiels.forEach((p, idx) => {
    const cel = vide(n);
    const debut = etapes.length + 1;
    const fin = debut + sa.length - 1;
    for (let z = 0; z < p.j; z++) cel[n - 1 - z] = { c: '0', etape: debut };
    let retenue = 0;
    for (let i = 0; i < sa.length; i++) {
      const g = Number(sa[sa.length - 1 - i]);
      const v = p.m * g + retenue;
      const e = etapes.length + 1;
      const col = n - 1 - p.j - i;
      const derniere = i === sa.length - 1;
      const calcul = retenue ? `${p.m} × ${g} = ${p.m * g} et ${p.m * g} + ${retenue} (la retenue) = ${v}` : `${p.m} × ${g} = ${v}`;
      let texte = i === 0 ? introLigne(p, partiels[idx - 1], NB) : '';
      if (derniere) {
        const s = String(v);
        for (let q = 0; q < s.length; q++) cel[col - s.length + 1 + q] = { c: s[q], etape: e };
        texte += `${calcul} : j’écris ${v}.`;
      } else {
        cel[col] = { c: String(v % 10), etape: e };
        texte += `${calcul} : j’écris ${v % 10}${v > 9 ? ` et je retiens ${Math.floor(v / 10)}` : ''}.`;
      }
      retenue = derniere ? 0 : Math.floor(v / 10);
      if (retenue) marques.push({ col: n - 2 - i, texte: String(retenue), de: e, a: fin });
      etapes.push({ texte, surligne: [[1, n - 1 - i], [2, n - 1 - p.j]] });
    }
    lignes.push({ type: 'nombre', signe: idx && idx === partiels.length - 1 ? '+' : '', cellules: cel, resultat: partiels.length === 1 });
  });
  const sp = P.toString();
  if (partiels.length > 1) {
    const res = vide(n);
    const e = etapes.length + 1;
    for (let q = 0; q < sp.length; q++) res[n - sp.length + q] = { c: sp[q], etape: e };
    lignes.push({ type: 'trait' }, { type: 'nombre', signe: '', cellules: res, resultat: true });
    const termes = partiels.map((p) => ecrireEchelle(p.valeur * p10(p.j)));
    etapes.push({ texte: `J’additionne les produits partiels : ${termes.join(' + ')} = ${ecrireEchelle(P)}.`, surligne: [] });
  }
  const resultat = ecrireEchelle(P, d);
  const pose = ecrireEchelle(P, d, { zeros: true });
  if (d) {
    const e = etapes.length + 1;
    const res = lignes[lignes.length - 1].cellules;
    const manque = d + 1 - sp.length;
    for (let q = 0; q < manque; q++) res[n - sp.length - 1 - q] = { c: '0', etape: e };
    let fin = 0;
    for (let c = n - 1; c > n - 1 - d && res[c].c === '0'; c--, fin++) res[c].gris = e;
    res[n - 1 - d].virgule = { etape: e, ...(fin === d ? { gris: true } : {}) };
    const phraseA = x.k ? `${x.texte} a ${chiffres(x.k)} après la virgule` : `${x.texte} n’a aucun chiffre après la virgule`;
    const phraseB = y.k ? `${y.texte} en a ${y.k}` : `${y.texte} n’en a aucun`;
    let texte = `${phraseA} et ${phraseB} : le produit en a ${x.k && y.k ? `${x.k} + ${y.k} = ${d}` : d}. Je place la virgule en comptant ${chiffres(d)} à partir de la droite.`;
    if (manque > 0) texte += ` Il n’y a pas assez de chiffres : j’écris ${manque === 1 ? 'un 0' : `${MOTS[manque]} 0`} à gauche.`;
    if (fin) texte += ` ${fin === 1 ? 'Le 0 de la fin est inutile' : 'Les 0 de la fin sont inutiles'} : ${pose} = ${resultat}.`;
    etapes.push({ texte, surligne: [] });
  }
  const egalite = `${x.texte} × ${y.texte} = ${resultat}`;
  return {
    ...base,
    intro: d ? `On multiplie sans tenir compte des virgules : ${ecrireEchelle(x.n)} × ${NB}. On placera la virgule à la fin.` : null,
    resultat,
    egalite,
    conclusion: pose === resultat ? `${egalite}.` : `${egalite} (${pose} = ${resultat}).`,
  };
}

const PRECISIONS = ['à l’unité', 'au dixième', 'au centième', 'au millième'];

/** Vrai si a / b a une écriture décimale finie (dénominateur réduit fait de 2 et de 5). */
function seTermine(a, b) {
  let [u, v] = [a, b];
  while (v) [u, v] = [v, u % v];
  let den = b / u;
  while (den % 2n === 0n) den /= 2n;
  while (den % 5n === 0n) den /= 5n;
  return den === 1n;
}

/**
 * Division posée (potence) de `dividende` par `diviseur` jusqu'à `decimales` chiffres
 * après la virgule au quotient (0 à 3). Un diviseur décimal est d'abord rendu entier
 * (dividende et diviseur multipliés par 10 ou 100). Avec 0 décimale et deux entiers :
 * division euclidienne (égalité dividende = diviseur × quotient + reste, reste < diviseur).
 */
export function poserDivision(dividende, diviseur, decimales = 0) {
  const x = lireDecimal(dividende);
  if (!x.ok) return { ok: false, erreur: `Dividende : ${minuscule(x.erreur)}` };
  const y = lireDecimal(diviseur, { decimales: 2, max: 1000 });
  if (!y.ok) return { ok: false, erreur: `Diviseur : ${minuscule(y.erreur)}` };
  if (y.n === 0n) return { ok: false, erreur: 'On ne peut pas diviser par 0 : choisis un autre diviseur.' };
  const nd = Math.max(0, Math.min(3, Math.floor(Number(decimales)) || 0));
  const Dn = x.n * p10(Math.max(0, y.k - x.k));
  const Dk = Math.max(0, x.k - y.k);
  const dv = Number(y.n);
  const sD = Dn.toString().padStart(Dk + 1, '0');
  const reels = sD;
  const p = sD.length - Dk;
  const fin = p + nd;
  const ecrireD = (z) => ecrireEchelle(Dn * p10(z), Dk + z, { zeros: true });
  const fmt = (v) => ecrireEchelle(v);
  const lignes = [{ signe: '', cel: new Map([...reels].map((c, i) => [i, { c }])) }];
  if (Dk) lignes[0].cel.get(p - 1).virgule = {};
  const etapes = [];
  if (y.k) {
    etapes.push({
      texte: `Le diviseur ${y.texte} n’est pas un nombre entier : je multiplie le dividende et le diviseur par ${10 ** y.k}. Le quotient ne change pas : ${x.texte} : ${y.texte} = ${ecrireEchelle(Dn, Dk)} : ${fmt(dv)}.`,
    });
  }
  const chiffre = (i) => (i < reels.length ? Number(reels[i]) : 0);
  let i = 0;
  let R = chiffre(0);
  while (R < dv && i < p - 1) R = R * 10 + chiffre(++i);
  const i0 = i;
  const quotient = [];
  let ligne = 0;
  let debut = 0;
  let etapeVirgule = 0;
  let reste = 0;
  for (;;) {
    const e = etapes.length + 1;
    const q = Math.floor(R / dv);
    const P = q * dv;
    reste = R - P;
    quotient.push({ c: String(q), etape: e });
    const partiel = { ligne, de: debut, a: i };
    let texte = `Dans ${fmt(R)}, combien de fois ${fmt(dv)} ? ${q} fois : j’écris ${q} au quotient.`;
    if (q > 0) {
      const sP = String(P);
      const sR = String(reste);
      const lp = { signe: '−', cel: new Map() };
      for (let c = Math.min(debut, i - sP.length + 1); c <= i; c++) lp.cel.set(c, { c: '', etape: e, trait: true });
      for (let c = 0; c < sP.length; c++) lp.cel.set(i - sP.length + 1 + c, { c: sP[c], etape: e, trait: true });
      const lr = { signe: '', cel: new Map([...sR].map((c, k) => [i - sR.length + 1 + k, { c, etape: e }])) };
      lignes.push(lp, lr);
      ligne = lignes.length - 1;
      debut = i - sR.length + 1;
      texte += ` ${q} × ${fmt(dv)} = ${fmt(P)} et ${fmt(R)} − ${fmt(P)} = ${fmt(reste)}.`;
    }
    if (reste === 0 && i >= p - 1 && i + 1 >= reels.length) {
      etapes.push({ texte: `${texte} Le reste est 0 et il n’y a plus de chiffre à abaisser : la division est terminée.`, partiel, quotient: quotient.length - 1 });
      break;
    }
    if (i + 1 >= fin) {
      texte += nd === 0 && Dk === 0
        ? ` Il n’y a plus de chiffre à abaisser : le reste est ${fmt(reste)}.`
        : ` J’ai ${nd ? `${chiffres(nd)} après la virgule` : 'le chiffre des unités'} au quotient, comme demandé : je m’arrête.`;
      etapes.push({ texte, partiel, quotient: quotient.length - 1 });
      break;
    }
    const j = i + 1;
    const g = chiffre(j);
    if (j >= reels.length) {
      const z = j - reels.length + 1;
      lignes[0].cel.set(j, { c: '0', gris: true, etape: e });
      if (j === p) lignes[0].cel.get(p - 1).virgule = { gris: true, etape: e };
      texte += ` Il n’y a plus de chiffre à abaisser : j’écris ${ecrireD(z - 1)} = ${ecrireD(z)} et j’abaisse ce 0${j === p ? ' ; je place la virgule au quotient' : ''}.`;
    } else {
      texte += j === p ? ` J’abaisse le ${g}, chiffre des dixièmes : je place la virgule au quotient.` : ` J’abaisse le ${g}.`;
    }
    if (ligne) lignes[ligne].cel.set(j, { c: String(g), etape: e });
    if (j === p) etapeVirgule = e;
    etapes.push({ texte, partiel, quotient: quotient.length - 1 });
    R = reste * 10 + g;
    i = j;
  }
  if (etapeVirgule) quotient[p - 1 - i0].virgule = { etape: etapeVirgule };
  const Qk = Math.max(0, i - (p - 1));
  const Q = BigInt(quotient.map((c) => c.c).join(''));
  const qT = ecrireEchelle(Q, Qk, { zeros: true });
  const exact = Q * BigInt(dv) * p10(Dk) === Dn * p10(Qk);
  const euclidienne = nd === 0 && x.k === 0 && y.k === 0;
  const posee = y.k ? `${x.texte} : ${y.texte} = ${ecrireEchelle(Dn, Dk)} : ${fmt(dv)}` : `${x.texte} : ${y.texte}`;
  const termine = seTermine(Dn, p10(Dk) * BigInt(dv));
  let conclusion;
  if (euclidienne) conclusion = `Division euclidienne de ${x.texte} par ${y.texte} : le quotient est ${qT} et le reste est ${fmt(reste)}.`;
  else if (exact) conclusion = `La division s’arrête : ${posee} = ${qT}.`;
  else conclusion = `${posee} ≈ ${qT} : c’est la valeur approchée par défaut ${PRECISIONS[nd]} du quotient.${termine ? '' : ' Cette division ne s’arrête jamais : le reste n’est jamais 0.'}`;
  const n = Math.max(reels.length, i + 1);
  const cellules = (m) => Array.from({ length: n }, (_, c) => m.get(c) ?? { c: '' });
  const ecrit = (z) => [...(z.ent + z.dec)].map((c, k) => (z.k && k === z.ent.length - 1 ? { c, virgule: {} } : { c }));
  return {
    ok: true,
    dividende: x.texte,
    diviseur: y.texte,
    decimales: nd,
    multiplicateur: 10 ** y.k,
    dividendePose: ecrireEchelle(Dn, Dk),
    diviseurPose: fmt(dv),
    colonnes: n,
    lignes: lignes.map((l) => ({ signe: l.signe, cellules: cellules(l.cel) })),
    diviseurCellules: [...String(dv)].map((c) => ({ c })),
    quotientCellules: quotient,
    initiale: y.k ? { dividende: ecrit(x), diviseur: ecrit(y) } : null,
    etapes,
    quotient: qT,
    reste: euclidienne ? fmt(reste) : null,
    exact,
    euclidienne,
    seTermine: termine,
    egalite: euclidienne ? `${x.texte} = ${y.texte} × ${qT} + ${fmt(reste)}` : null,
    comparaison: euclidienne ? `${fmt(reste)} < ${y.texte}` : null,
    conclusion,
  };
}

/**
 * Aire d'un rectangle de côtés a et b (de 0,1 à 3, au dixième) sur un quadrillage où
 * l'unité est un carré partagé en 10 × 10 : carrés unités, bandes de 1 × 0,1 et petits
 * carrés de 0,1 × 0,1, et produit a × b.
 */
export function decomposerAire(a, b) {
  const lire = (v, nom) => {
    const z = lireDecimal(v, { decimales: 1, max: 4 });
    if (!z.ok || z.n * p10(1 - z.k) < 1n || z.n * p10(1 - z.k) > 30n) return { erreur: `${nom} doit être un nombre de 0,1 à 3, au dixième près.` };
    return { dixiemes: Number(z.n * p10(1 - z.k)), texte: z.texte };
  };
  const x = lire(a, 'La longueur');
  if (x.erreur) return { ok: false, erreur: x.erreur };
  const y = lire(b, 'La largeur');
  if (y.erreur) return { ok: false, erreur: y.erreur };
  const A = Math.floor(x.dixiemes / 10);
  const alpha = x.dixiemes % 10;
  const B = Math.floor(y.dixiemes / 10);
  const beta = y.dixiemes % 10;
  const total = x.dixiemes * y.dixiemes;
  return {
    ok: true,
    a: x.texte,
    b: y.texte,
    dixiemesA: x.dixiemes,
    dixiemesB: y.dixiemes,
    A,
    alpha,
    B,
    beta,
    unites: A * B,
    bandesVerticales: alpha * B,
    bandesHorizontales: A * beta,
    bandes: alpha * B + A * beta,
    petitsCarres: alpha * beta,
    totalPetitsCarres: total,
    produit: ecrireEchelle(BigInt(total), 2),
    valeur: total / 100,
  };
}
