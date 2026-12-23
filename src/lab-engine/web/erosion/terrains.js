// Relief et couleurs du sol des quatre paysages (SVT 6e, L12), à deux époques. Fonctions pures :
// la maquette 3D et la carte d'observation (2D) lisent le même terrain.
// Repère : x vers la droite (-6 à 6), z vers l'observateur (-4 à 4), niveau de l'eau à y = 0.
import { clamp, fbm2, lisse, melange } from '../svt3d/bruit';

export const L = 12;
export const P = 8;
export const BAS = -1.15;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const C = Object.fromEntries(
  Object.entries({
    sable: '#dcc696', mouille: '#b89a6c', dune: '#e6cf9c', litiere: '#a58d58', herbe: '#8f9448', vert: '#66803a', humide: '#5a4a30', argile: '#8d7455', vase: '#5e5038', dieri: '#dcb679',
    laterite: '#9a5a3a', cuirasse: '#5f3a2a', talus: '#a9694a', nu: '#cfae7e', piste: '#cf9d66', basalte: '#4a4b50', roche: '#5f5a55', ville: '#bda67e', goudron: '#4d4f55', fond: '#8c8058', planche: '#5b4630', riz: '#6f7f4a',
  }).map(([k, v]) => [k, hex(v)]),
);

// ——— Littoral ————————————————————————————————————————————————————————————————————————————
/** Trait de côte : la mer avance entre les deux époques. */
export const cote = (z, t) => -2.75 + 0.32 * Math.sin(z * 0.75 + 0.6) + 0.12 * Math.sin(z * 2.1) + 0.62 * t;
const axeDune = (z) => 0.62 + 0.28 * Math.sin(z * 0.6 + 1.2);
const DUNE = 0.98;
function littoral(x, z, t) {
  const d = x - cote(z, t);
  const n = fbm2(x * 0.7 + 4, z * 0.7, { octaves: 4 });
  if (d < 0) return Math.max(-0.75, d * 0.36) + n * 0.03;
  let y = 0.2 * lisse(0, 1.5, d) + n * 0.035;
  // Dune : pente douce du côté du vent (la mer), raide de l'autre côté.
  const u = x - axeDune(z);
  const forme = u < 0 ? Math.exp(-((u / 0.95) ** 2)) : Math.exp(-((u / 0.55) ** 2));
  const crete = DUNE * (0.8 + 0.28 * fbm2(z * 0.5 + 9, 2.2, { octaves: 3 }));
  y += crete * forme * lisse(0.15, 0.9, d);
  // Rides de sable, effacées là où les filaos couvrent le sol.
  y += Math.sin((x * 0.9 + z * 0.35 + n * 0.8) * 34) * 0.006 * forme * (z > 0.6 ? 1 : 1 - t);
  // Cuvette (niaye) et sa mare.
  const c = Math.hypot((x - 3.75) / 2.1, (z - 1.3) / 1.95);
  y -= 0.13 * lisse(1.1, 0.5, c);
  y -= 0.3 * lisse(1.15, 0.3, Math.hypot((x - 3.1) / 0.72, (z - 1.75) / 0.55));
  return y;
}
/** Planches de légumes : [x, z, longueur, largeur, époque]. */
export const PLANCHES = [
  [3.75, 0.15, 0.95, 0.24, 0], [3.75, 0.52, 0.95, 0.24, 0], [3.75, 0.89, 0.95, 0.24, 1], [4.95, 0.15, 0.95, 0.24, 1], [4.95, 0.52, 0.95, 0.24, 1], [4.95, 0.89, 0.95, 0.24, 1], [4.95, 1.26, 0.95, 0.24, 1],
];
function couleurLittoral(x, z, y, t) {
  const d = x - cote(z, t);
  if (d < 0) return mix(C.mouille, C.fond, lisse(0, -1.6, d));
  let c = mix(C.mouille, C.sable, lisse(0.05, 0.4, d));
  const u = x - axeDune(z);
  c = mix(c, C.dune, lisse(0.7, 0.2, Math.abs(u)));
  const boise = t * lisse(0.75, 0.2, z) * lisse(1.15, 0.6, Math.abs(u - 0.05));
  c = mix(c, C.litiere, boise * 0.75);
  const arriere = lisse(0.9, 1.6, u);
  c = mix(c, mix(C.sable, C.herbe, 0.45 + 0.35 * fbm2(x * 1.1, z * 1.1, { octaves: 3 })), arriere);
  const cuv = Math.hypot((x - 3.75) / 2.1, (z - 1.3) / 1.95);
  c = mix(c, C.vert, arriere * lisse(1.05, 0.55, cuv) * 0.85);
  for (const [px, pz, l, p, ep] of PLANCHES) if ((ep === 0 || t > 0.5) && Math.abs(x - px) < l / 2 && Math.abs(z - pz) < p / 2) return C.planche;
  if (y < 0.05 && arriere > 0.5) c = mix(c, C.humide, 0.75);
  return c;
}

// ——— Vallée ———————————————————————————————————————————————————————————————————————————————
export const axeFleuve = (x) => -0.45 + 0.75 * Math.sin(x * 0.5 + 0.9);
export const CANAL = { x: 0.35, de: 0.6, a: 2.95 };
/** Casiers de rizière : [x, z, longueur, largeur]. */
export const CASIERS = [];
for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) CASIERS.push([-4.65 + i * 1.28, 1.95 + j * 0.92, 1.12, 0.78]);
const dansCasier = (x, z, m = 0) => CASIERS.some(([a, b, l, p]) => Math.abs(x - a) < l / 2 + m && Math.abs(z - b) < p / 2 + m);
function vallee(x, z, t) {
  const n = fbm2(x * 0.6 + 8, z * 0.6 + 3, { octaves: 4 });
  const pente = Math.sqrt(1 + (0.375 * Math.cos(x * 0.5 + 0.9)) ** 2);
  const d = Math.abs(z - axeFleuve(x)) / pente;
  let y = 0.15 + n * 0.035;
  // Lit du fleuve, bourrelets de berge.
  y += 0.05 * Math.exp(-(((d - 1.0) / 0.22) ** 2));
  y = melange(-0.55, y, lisse(0.45, 0.88, d));
  // Terrasse sableuse au fond (jamais inondée).
  y += (0.52 + 0.14 * n) * lisse(-2.05, -3.0, z + 0.25 * Math.sin(x * 0.8)) * lisse(6.6, 4.6, Math.abs(x + 1.2));
  if (t > 0) {
    if (dansCasier(x, z, 0)) y = melange(y, 0.075, t);
    else if (dansCasier(x, z, 0.1)) y = melange(y, 0.2, t);
    if (z > axeFleuve(x) + 0.2 && z < CANAL.a) y = melange(y, -0.14, t * lisse(0.17, 0.08, Math.abs(x - CANAL.x)));
    // Remblai d'accès au barrage.
    y += 0.28 * t * lisse(0.34, 0.2, Math.abs(x - 4.75)) * lisse(0.72, 0.95, d) * lisse(2.6, 1.6, d);
  }
  return y;
}
function couleurVallee(x, z, y, t) {
  const n = fbm2(x * 1.2, z * 1.2 + 5, { octaves: 3 });
  let c = mix(C.argile, C.herbe, clamp(0.55 + n * 0.9));
  c = mix(c, C.dieri, lisse(0.3, 0.5, y));
  c = mix(c, C.vase, lisse(0.12, 0.0, y));
  if (t > 0.5) {
    if (dansCasier(x, z, 0)) return C.riz;
    if (dansCasier(x, z, 0.12)) c = mix(C.argile, C.nu, 0.35);
    if (Math.abs(x - 4.75) < 0.26 && Math.abs(z - axeFleuve(x)) > 0.7 && Math.abs(z - axeFleuve(x)) < 2.4) c = C.piste;
  }
  return c;
}

// ——— Savane ———————————————————————————————————————————————————————————————————————————————
const piste = (x) => 0.35 - 0.33 * x + 0.35 * Math.sin(x * 0.7);
function savane(x, z) {
  const n = fbm2(x * 0.5 + 2, z * 0.5 + 6, { octaves: 4 });
  let y = 0.17 + n * 0.09;
  // Butte : sommet plat et dur, talus raide puis éboulis en pente douce.
  const r = Math.hypot((x + 3.8) / 1.75, (z + 2.45) / 1.2) * (1 + 0.18 * fbm2(x * 0.9 + 1, z * 0.9, { octaves: 3 }));
  y += 0.32 * lisse(1.45, 0.92, r) + 0.86 * lisse(0.96, 0.82, r) + 0.04 * n * lisse(0.9, 0.7, r);
  y -= 0.34 * lisse(1.2, 0.35, Math.hypot((x - 2.0) / 1.05, (z - 1.65) / 0.72));
  return y;
}
function couleurSavane(x, z, y, t) {
  const n = fbm2(x * 1.3 + 3, z * 1.3, { octaves: 3 });
  let c = mix(C.nu, C.herbe, clamp(0.62 + n * 0.8 - t * 0.12));
  c = mix(c, C.laterite, lisse(0.36, 0.55, y));
  c = mix(c, C.talus, lisse(0.5, 0.8, y) * lisse(1.2, 0.9, y));
  // Bancs de roche visibles dans la pente.
  c = mix(c, C.dieri, 0.28 * lisse(0.55, 1, Math.sin(y * 34 + n * 2)) * lisse(0.45, 0.6, y) * lisse(1.15, 1.0, y));
  c = mix(c, C.cuirasse, lisse(1.1, 1.2, y) * 0.9);
  c = mix(c, C.herbe, lisse(1.24, 1.3, y) * clamp(0.1 + n));
  c = mix(c, C.nu, t * lisse(1.75, 0.7, Math.hypot(x - 2.75, z + 2.4)));
  c = mix(c, C.piste, lisse(0.17, 0.09, Math.abs(z - piste(x))) * lisse(0.45, 0.3, y));
  c = mix(c, C.humide, lisse(0.13, 0.02, y) * 0.75);
  return c;
}

// ——— Ville ————————————————————————————————————————————————————————————————————————————————
export const falaise = (z) => -3.62 + 0.22 * Math.sin(z * 1.1 + 0.4) + 0.12 * Math.sin(z * 2.7);
/** Route : axe en fonction de x (elle traverse la maquette). */
export const route = (x) => 1.0 + 0.32 * Math.sin(x * 0.55 - 0.4);
const COLLINES = [[-1.75, -2.45, 1.32, 1.85], [0.55, -2.6, 1.15, 1.42]];
function ville(x, z) {
  const d = x - falaise(z);
  const n = fbm2(x * 0.7 + 5, z * 0.7 + 1, { octaves: 4 });
  if (d < -0.02) return Math.max(-0.75, -0.12 + d * 0.5) + 0.1 * Math.max(0, fbm2(x * 3, z * 3, { octaves: 3 })) * lisse(-0.7, 0, d);
  let y = 0.52 * lisse(-0.02, 0.2, d + 0.05 * fbm2(x * 4, z * 5, { octaves: 3 })) + n * 0.02;
  for (const [cx, cz, r, h] of COLLINES) {
    const k = Math.hypot(x - cx, z - cz) / r;
    if (k < 1) y += h * (0.5 + 0.5 * Math.cos(Math.PI * k)) ** 0.9 * (1 + 0.1 * fbm2(x * 2.2, z * 2.2, { octaves: 4 }));
  }
  return y;
}
function couleurVille(x, z, y, t) {
  const d = x - falaise(z);
  const n = fbm2(x * 1.6, z * 1.6 + 2, { octaves: 3 });
  if (d < 0.22) return mix(C.basalte, C.roche, clamp(0.5 + n));
  let c = mix(C.ville, mix(C.herbe, C.nu, 0.35), clamp((1 - t) * 0.75 + n * 0.35));
  const pente = lisse(0.6, 0.85, y);
  c = mix(c, mix(C.roche, C.herbe, clamp(0.42 + n * 0.9)), pente);
  const r = Math.abs(z - route(x));
  if (d > 0.5 && y < 0.75) {
    c = mix(c, C.nu, t * lisse(0.34, 0.3, r));
    c = mix(c, mix(C.piste, C.goudron, t), lisse(0.24, 0.215, r));
  }
  return c;
}

const RELIEFS = { littoral, vallee, savane, ville };
const COULEURS = { littoral: couleurLittoral, vallee: couleurVallee, savane: couleurSavane, ville: couleurVille };
/** Hauteur du terrain ; t : 0 autrefois, 1 aujourd'hui. */
export const hauteur = (lieu, x, z, t) => RELIEFS[lieu](x, z, t);
/** Couleur sRGB [r, g, b] du sol. */
export const couleurSol = (lieu, x, z, y, t) => COULEURS[lieu](x, z, y, t);

/** Couches du sous-sol montrées sur la tranche : [profondeur sous la surface, couleur]. */
export const COUCHES = {
  littoral: [[0, '#e6cf9f'], [0.5, '#cdb183'], [0.95, '#a58f6d']],
  vallee: [[0, '#8d7455'], [0.35, '#6f5a42'], [0.8, '#cbb184']],
  savane: [[0, '#d0a873'], [0.22, '#a4502c'], [0.62, '#c98d5c']],
  ville: [[0, '#bca47c'], [0.16, '#55565b'], [0.75, '#3f4045']],
};
export const NOM_COUCHES = {
  littoral: ['sable', 'sable humide', 'nappe d’eau et sable fin'],
  vallee: ['argile déposée par le fleuve', 'argile sombre', 'sable'],
  savane: ['sable', 'latérite', 'grès tendre'],
  ville: ['sol mince', 'roche volcanique dure', 'roche volcanique'],
};
export const COULEUR_EAU = { littoral: '#2f7f9c', vallee: '#5b7f6d', savane: '#7a8a6a', ville: '#2a6f95' };

// ——— Arbres, bâtiments : positions partagées par la maquette et la carte ————————————————————————
const tirer = (graine) => {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let q = Math.imul(a ^ (a >>> 15), 1 | a);
    q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q;
    return ((q ^ (q >>> 14)) >>> 0) / 4294967296;
  };
};
/**
 * Arbres : { type, x, z, e (échelle), a (angle), avant, apres } ; `avant` et `apres` disent à
 * quelle époque l'arbre est là.
 */
function semer(lieu, graine, l) {
  const r = tirer(graine);
  const arbres = [];
  const un = (type, x, z, e, avant = 1, apres = 1) => arbres.push({ type, x, z, e, a: r() * 6.28, avant, apres });
  l(un, r);
  // Aucun arbre les pieds dans l'eau, aux époques où il est là.
  const auSec = (a, t) => hauteur(lieu, a.x, a.z, t) > 0.04;
  return arbres.filter((a) => (!a.avant || auSec(a, 0)) && (!a.apres || auSec(a, 1)));
}
export const ARBRES = {
  littoral: semer('littoral', 11, (un, r) => {
    for (let i = 0; i < 46; i++) {
      const z = -3.8 + r() * 4.35;
      un('filao', axeDune(z) - 0.55 + r() * 1.3, z, 0.8 + r() * 0.45, 0, 1);
    }
    for (const [x, z, e] of [[5.0, 2.7, 1.15], [5.45, 2.2, 0.95], [4.55, 3.2, 1.05], [5.5, 3.3, 1.1], [3.4, 2.9, 0.9], [2.45, 2.6, 1]]) un('palmier', x, z, e);
    for (let i = 0; i < 16; i++) un('buisson', 2.0 + r() * 3.8, -0.9 + r() * 0.75, 0.6 + r() * 0.6);
    un('feuillu', 2.6, -3.1, 0.9);
    un('feuillu', 5.5, -1.5, 0.8);
  }),
  vallee: semer('vallee', 23, (un, r) => {
    for (let i = 0; i < 30; i++) {
      const x = 1.0 + r() * 4.6;
      const z = Math.min(-1.55, axeFleuve(x) - 1.05 - r() * 1.7);
      if (Math.abs(x - 4.75) > 0.4) un('acacia', x, z, 0.75 + r() * 0.4, 1, i % 3 === 0 ? 1 : 0);
    }
    for (let i = 0; i < 9; i++) un('acacia', -5.6 + r() * 4.2, 1.4 + r() * 2.3, 0.7 + r() * 0.35, 1, 0);
    for (let i = 0; i < 12; i++) un('buisson', -5.7 + r() * 11, -3.7 + r() * 1.1, 0.5 + r() * 0.5);
    un('feuillu', 0.45, -2.55, 0.85);
    un('feuillu', -1.45, -3.45, 0.95);
  }),
  savane: semer('savane', 31, (un, r) => {
    const libre = (x, z) => Math.hypot(x + 3.8, z + 2.45) > 2.15 && Math.hypot(x - 2, z - 1.65) > 1.2 && Math.hypot(x - 0.35, z - 1) > 0.85 && Math.hypot(x - 4.6, z + 0.35) > 0.95 && Math.hypot(x - 0.55, z + 0.95) > 1;
    let k = 0;
    for (let i = 0; i < 90 && k < 34; i++) {
      const x = -5.7 + r() * 11.4;
      const z = -3.7 + r() * 7.2;
      if (!libre(x, z)) continue;
      k++;
      const forage = Math.hypot(x - 2.75, z + 2.5) < 1.3;
      un('acacia', x, z, 0.7 + r() * 0.5, 1, !forage && k % 5 < 2 ? 1 : 0);
    }
    for (const [x, z] of [[-2.5, 0.65], [-3.2, 1.0]]) un('acacia', x, z, 1.05);
    un('baobab', 0.55, -0.95, 1.15);
    un('baobab', -5.2, 1.0, 0.9);
    for (let i = 0; i < 14; i++) un('buisson', -5.6 + r() * 11, -3.6 + r() * 7, 0.35 + r() * 0.4);
  }),
  ville: semer('ville', 47, (un, r) => {
    for (const [x, z, e] of [[1.75, -1.3, 1.1], [2.35, -0.9, 0.85]]) un('baobab', x, z, e);
    for (let i = 0; i < 16; i++) un('feuillu', 1.7 + r() * 4, -3.6 + r() * 3.6, 0.6 + r() * 0.35, 1, 0);
    for (let i = 0; i < 9; i++) un('feuillu', (i % 2 ? 1.6 : -2.7) + r() * (i % 2 ? 4 : 1.4), 3.35 + r() * 0.45, 0.55 + r() * 0.3, 1, i % 3 === 0 ? 1 : 0);
    for (let i = 0; i < 34; i++) {
      const c = COLLINES[i % 2];
      const a = r() * 6.28;
      const d = c[2] * (0.55 + r() * 0.5);
      un('buisson', c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, 0.3 + r() * 0.35);
    }
    for (const x of [-2.2, -0.2, 2.2, 4.6]) un('feuillu', x, route(x) - 0.45, 0.6, 0, 1);
  }),
};

/** Bâtiments : [type, x, z, angle, échelle, avant, apres, variante]. */
export const BATIMENTS = {
  littoral: [
    ['case', 3.3, -2.1, 0.2, 1, 1, 0], ['case', 4.1, -2.7, 1, 1, 1, 0], ['case', 4.7, -2.0, 0, 1, 1, 0],
    ['maison', 3.25, -2.15, 0.1, 1, 0, 1, 0], ['maison', 4.15, -2.8, -0.1, 1.05, 0, 1, 1], ['maison', 4.75, -1.95, 0.15, 1, 0, 1, 2], ['maison', 5.35, -2.85, 0, 1, 0, 1, 3], ['maison', 3.2, -3.35, 0.1, 0.95, 0, 1, 1], ['maison', 4.0, -1.7, 0, 0.9, 0, 1, 3],
  ],
  vallee: [
    ['case', -0.9, -2.8, 0, 1, 1, 1], ['case', -0.15, -3.35, 1, 1.05, 1, 1], ['case', 0.05, -2.65, 2, 0.95, 1, 1], ['case', -1.0, -3.5, 2, 0.95, 1, 0],
    ['maison', -1.05, -3.45, 0.1, 0.95, 0, 1, 0], ['maison', 0.85, -3.4, -0.1, 0.95, 0, 1, 2],
  ],
  savane: [
    ['case', 4.35, -0.1, 0, 0.95, 1, 1], ['case', 5.05, -0.5, 1, 1, 1, 1], ['case', 4.3, -0.85, 2, 0.9, 0, 1], ['case', 5.25, 0.25, 1, 0.9, 0, 1],
    ['forage', 2.75, -2.55, 0, 1, 0, 1],
  ],
  ville: [
    ['phare', -1.75, -2.45, 0, 1, 1, 1],
    ['mosquee', 3.6, 2.6, 0, 1, 1, 1],
    ...[[-2.55, 1.95], [-1.85, 2.15], [-1.15, 1.95], [-0.45, 2.2], [-2.2, 2.85], [-1.45, 2.9], [-0.7, 3.0]].map(([x, z], i) => ['maison', x, z, 0.06 * (i % 3) - 0.05, 0.95, 1, 1, i % 4]),
    ...[[-2.75, -0.1], [-1.75, -0.05], [-0.75, 0.1], [0.4, 0.0]].map(([x, z], i) => ['maison', x, z, 0.05, 0.95, i % 2, 1, (i + 1) % 4]),
    ...[[3.0, -0.35, 0.8, 1], [3.95, -0.45, 1.15, 0], [4.95, -0.4, 0.95, 2], [2.85, -1.45, 1.05, 2], [3.85, -1.6, 1.4, 1], [4.95, -1.6, 1.2, 0], [3.4, -2.8, 1, 0], [4.5, -2.9, 1.3, 2], [5.4, -2.9, 0.9, 1]].map(([x, z, e, v]) => ['immeuble', x, z, 0, e, 0, 1, v]),
    ...[[1.0, 2.35, 0.75, 1], [2.05, 2.5, 0.95, 2], [5.2, 2.5, 0.8, 0]].map(([x, z, e, v]) => ['immeuble', x, z, 0, e, 0, 1, v]),
    ...[[1.0, 2.35], [2.05, 2.5], [5.2, 2.5], [3.4, -0.4], [4.6, -0.5]].map(([x, z], i) => ['maison', x, z, 0.1, 0.95, 1, 0, i % 4]),
  ],
};
