// Terrain, chemins et emplacements des trois milieux du cadre de vie (SVT 5e, L1). Fonctions pures :
// la maquette 3D et le plan 2D lisent les mêmes données.
// Repère : x de -6 à 6, z de -4 (fond) à 4 (devant) ; une unité vaut environ 8 m.
import { DONNEES } from '@/lab-engine/models/cadre/modele';
import { alea, clamp, fbm2, lisse, melange } from '../svt3d/bruit';

export const L = 12;
export const P = 8;
export const BAS = -0.95;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const C = Object.fromEntries(Object.entries({ sable: '#cbb084', cour: '#c0a276', rue: '#d6bd90', herbe: '#8f9448', vert: '#64803a', humide: '#57462c', litiere: '#7d6b3e', champ: '#a9794a', beton: '#b9b4a8' }).map(([k, v]) => [k, hex(v)]));

/** Route ou piste qui traverse chaque maquette. */
export const ROUTE = {
  ville: (x) => 0.92 + 0.16 * Math.sin(x * 0.55),
  village: (x) => 0.95 + 0.28 * Math.sin(x * 0.6 + 0.5),
  foret: (x) => -1.15 + 0.3 * Math.sin(x * 0.6),
};
export const DEMI_ROUTE = 0.19;
/** Zone basse où l'eau s'accumule : centre, rayons, fond. */
export const CREUX = {
  ville: { x: -2.9, z: 2.6, rx: 2.3, rz: 1.05, fond: 0.07 },
  village: { x: 2.7, z: 2.75, rx: 1.25, rz: 0.75, fond: 0.1 },
  foret: { x: 1.1, z: 1.55, rx: 2.0, rz: 1.05, fond: -0.32 },
};
/** Canal : tranchée droite de la zone basse jusqu'au bord droit de la maquette. */
export const CANAL = { ville: { z: 1.72, de: -3.1 }, village: { z: 2.55, de: 2.4 }, foret: { z: 1.9, de: 1.4 } };
const SOL = { ville: 0.26, village: 0.24, foret: 0.24 };

export function hauteur(lieu, x, z, t = 0) {
  const n = fbm2(x * 0.6 + lieu.length, z * 0.6 + 3, { octaves: 4 });
  const c = CREUX[lieu];
  let y = SOL[lieu] + n * (lieu === 'ville' ? 0.015 : 0.045);
  const r = Math.hypot((x - c.x) / c.rx, (z - c.z) / c.rz) * (1 + 0.12 * fbm2(x * 0.9 + 2, z * 0.9, { octaves: 2 }));
  y = melange(c.fond, y, lisse(0.35, 1.08, r));
  // La piste est aplanie.
  y = melange(SOL[lieu] + 0.005, y, lisse(DEMI_ROUTE, DEMI_ROUTE + 0.2, Math.abs(z - ROUTE[lieu](x))));
  if (t > 0) {
    const k = CANAL[lieu];
    if (x > k.de) y = melange(y, Math.min(y, c.fond - 0.07), t * lisse(0.12, 0.07, Math.abs(z - k.z)) * lisse(k.de, k.de + 0.2, x));
  }
  return y;
}
export const CHAMP = { x: -3.7, z: 2.65, l: 3.9, p: 1.9 };
export function couleurSol(lieu, x, z, y, t = 0) {
  const n = fbm2(x * 1.3 + 3, z * 1.3, { octaves: 3 });
  const c = CREUX[lieu];
  let q;
  if (lieu === 'ville') q = mix(C.cour, C.sable, clamp(0.5 + n));
  else if (lieu === 'village') q = mix(C.sable, C.herbe, clamp(0.3 + n * 0.9));
  else q = mix(C.vert, C.litiere, clamp(0.4 + n * 1.1));
  if (lieu === 'village' && Math.abs(x - CHAMP.x) < CHAMP.l / 2 && Math.abs(z - CHAMP.z) < CHAMP.p / 2) q = mix(C.champ, C.sable, 0.25 + 0.25 * Math.sin(z * 34));
  const r = Math.hypot((x - c.x) / c.rx, (z - c.z) / c.rz);
  q = mix(q, C.humide, lisse(0.95, 0.3, r) * (lieu === 'foret' ? 0.8 : 0.45));
  q = mix(q, C.rue, lisse(DEMI_ROUTE + 0.06, DEMI_ROUTE - 0.02, Math.abs(z - ROUTE[lieu](x))) * (lieu === 'foret' ? 0.7 : 1));
  if (t > 0 && x > CANAL[lieu].de && Math.abs(z - CANAL[lieu].z) < 0.13) q = mix(q, C.beton, t);
  return q;
}
export const COUCHES = {
  ville: [[0, '#c3a67a'], [0.22, '#a98a60'], [0.6, '#7f6a4e']],
  village: [[0, '#d0a873'], [0.2, '#a4602c'], [0.55, '#c08a5c']],
  foret: [[0, '#5d4a2e'], [0.16, '#8a6a42'], [0.55, '#a98a60']],
};

// ——— Emplacements ———————————————————————————————————————————————————————————————————————————————
const pres = (l, x, z, d) => l.some(([a, b]) => Math.hypot(a - x, b - z) < d);
/** Bâtiments : [type, x, z, angle, échelle, 1, 1, variante]. */
export const BATIMENTS = { ville: [], village: [], foret: [] };
{
  const r = alea(8);
  let k = 0;
  for (const z of [-0.2, -1.15, -2.2, -3.2])
    for (let i = 0; i < 9; i++) {
      const x = -5.35 + i * 0.98;
      if (i === 4 || (z === -2.2 && i === 2)) continue; // rue et petite place
      BATIMENTS.ville.push(['maison', x + r() * 0.08, z, (r() - 0.5) * 0.08, 0.95, 1, 1, k++ % 4]);
    }
  for (const [x, z, e, v] of [[4.05, -0.3, 0.95, 1], [5.15, -0.35, 0.8, 0], [4.1, -1.5, 1.1, 2]]) BATIMENTS.ville.push(['immeuble', x, z, 0, e, 1, 1, v]);
  BATIMENTS.ville.push(['mosquee', 5.0, -2.75, 0, 0.95, 1, 1, 0]);
  for (const [x, z, v] of [[-4.75, 2.15, 1], [-3.85, 2.6, 2], [-2.75, 2.35, 3], [-1.75, 2.75, 0], [-4.6, 3.25, 0], [-2.7, 3.35, 1], [-0.6, 3.3, 2], [0.35, 2.55, 3]]) BATIMENTS.ville.push(['maison', x, z, 0.05, 0.92, 1, 1, v]);
  for (const [x, v] of [[-2.55, 0], [-2.1, 1], [-1.65, 2], [3.15, 1], [3.6, 0]]) BATIMENTS.ville.push(['etal', x, ROUTE.ville(x) - 0.42, 0, 0.95, 1, 1, v]);
  for (const [x, z, a, e] of [[-1.7, -1.1, 0, 1], [-0.9, -1.9, 1, 1.05], [0.1, -1.15, 2, 0.95], [0.9, -2.0, 0, 1], [-2.4, -2.1, 1, 0.95], [1.9, -1.2, 2, 1]]) BATIMENTS.village.push(['case', x, z, a, e, 1, 1, 0]);
  for (const [x, z, v] of [[-0.1, -2.9, 0], [2.3, -2.5, 3], [-3.3, -1.0, 1]]) BATIMENTS.village.push(['maison', x, z, 0.1, 0.95, 1, 1, v]);
}
/** École et poste de santé : apparaissent quand on les construit. */
export const SERVICES = {
  ville: [['ecole', 2.75, 2.75, 0, 0.95, 1, 1, 0], ['poste', 4.75, 2.7, 0, 1, 1, 1, 0]],
  village: [['ecole', 4.45, -0.35, 0, 0.95, 1, 1, 0], ['poste', 4.5, -1.7, 0, 1, 1, 1, 0]],
  foret: [['ecole', -4.2, 2.9, 0, 0.9, 1, 1, 0], ['poste', -2.6, 3.0, 0, 0.95, 1, 1, 0]],
};
export const BORNE = { ville: [1.75, 0.38], village: [0.55, 0.3], foret: [-3.1, 2.1] };
export const PUITS = { village: [5.35, -3.35] };
export const BACS = { ville: [[-4.4, 1.34], [-0.75, 1.38], [3.6, 1.42]], village: [[-0.7, 1.5], [3.1, 0.7]], foret: [[-0.6, -0.7]] };
export const TAS = {
  ville: [[-1.25, 1.42], [1.15, 1.42], [-3.5, 1.32], [2.4, 1.45], [-1.42, -0.2], [-0.75, 2.42], [5.4, 1.45], [-1.42, -2.0], [1.55, 3.45], [-5.5, 1.35]],
  village: [[1.6, 1.35], [3.3, -3.2], [-1.45, 0.3], [3.2, 1.6], [-0.4, 1.75], [-3.2, -2.4], [1.3, -3.3], [4.9, 1.6], [-4.7, 0.2], [0.6, 3.3]],
  foret: [[-1.5, -0.55], [2.7, -0.65], [-3.9, -0.9], [4.3, -0.55], [-0.9, 0.6], [0.4, -1.75], [-2.5, -1.9], [3.5, 0.3], [-5.0, -0.4], [1.8, 3.2]],
};

/** Arbres d'origine puis emplacements des plantations, sans rien recouvrir. */
function semer(lieu, graine) {
  const r = alea(graine);
  const occupe = [...BATIMENTS[lieu], ...SERVICES[lieu]].map((b) => [b[1], b[2], b[0]]);
  const l = [];
  const libre = (x, z, d) => {
    const y = hauteur(lieu, x, z, 0);
    const c = CREUX[lieu];
    if (Math.abs(x) > 5.7 || Math.abs(z) > 3.7 || Math.abs(z - ROUTE[lieu](x)) < 0.34) return false;
    if (Math.hypot((x - c.x) / c.rx, (z - c.z) / c.rz) < 1.02 || y < 0.12) return false;
    if (x > CANAL[lieu].de - 0.3 && Math.abs(z - CANAL[lieu].z) < 0.22) return false;
    if (lieu === 'village' && Math.abs(x - CHAMP.x) < CHAMP.l / 2 + 0.1 && Math.abs(z - CHAMP.z) < CHAMP.p / 2 + 0.1) return false;
    if (occupe.some(([a, b, t]) => (t === 'ecole' ? Math.abs(a - x) < 0.95 && Math.abs(b - z) < 0.65 : Math.hypot(a - x, b - z) < (t === 'maison' || t === 'case' ? 0.42 : 0.62)))) return false;
    if (pres(TAS[lieu], x, z, 0.3) || pres(BACS[lieu], x, z, 0.28) || pres([BORNE[lieu]], x, z, 0.4)) return false;
    return !l.some((a) => Math.hypot(a.x - x, a.z - z) < d);
  };
  const poser = (type, x, z, e) => l.push({ type, x, z, e, a: r() * 6.28, y: hauteur(lieu, x, z, 0) - 0.01 });
  const tirer = (n, types, d, e) => {
    for (let i = 0, k = 0; i < 6000 && k < n; i++) {
      const x = (r() - 0.5) * 11.4;
      const z = (r() - 0.5) * 7.4;
      if (!libre(x, z, i > 3000 ? d * 0.6 : d)) continue;
      poser(types[k % types.length], x, z, e[0] + r() * (e[1] - e[0]));
      k++;
    }
  };
  if (lieu === 'village') poser('baobab', 2.95, -0.95, 1.05);
  const n0 = DONNEES[lieu].arbres - l.length;
  tirer(n0, { ville: ['feuillu'], village: ['acacia', 'feuillu', 'acacia'], foret: ['feuillu', 'palmier', 'feuillu', 'acacia', 'feuillu'] }[lieu], { ville: 1.2, village: 1.1, foret: 0.62 }[lieu], { ville: [0.75, 0.95], village: [0.8, 1.1], foret: [0.9, 1.35] }[lieu]);
  tirer(18, ['feuillu'], 0.5, [0.7, 0.9]);
  return l;
}
export const ARBRES = { ville: semer('ville', 5), village: semer('village', 9), foret: semer('foret', 14) };

/** Repère de chaque critère sur la maquette : [x, z, hauteur de l'épingle]. */
export const REPERES = {
  ville: { proprete: [-1.25, 1.42, 0.85], eau: [1.75, 0.38, 0.95], evacuation: [-3.3, 1.95, 0.95], vegetation: null, air: [-4.9, 0.9, 1.35], calme: [4.6, 1.05, 0.9], services: [3.7, 2.8, 1.05], faune: null },
  village: { proprete: [1.6, 1.35, 0.85], eau: [0.55, 0.3, 0.95], evacuation: [2.7, 2.75, 0.75], vegetation: [2.95, -0.95, 1.75], air: [-4.6, 0.75, 1.15], calme: [-1.6, 0.8, 0.9], services: [4.45, -1.0, 1.05], faune: null },
  foret: { proprete: [-1.5, -0.55, 1.25], eau: [-3.1, 2.1, 1.2], evacuation: [1.1, 1.55, 0.7], vegetation: null, air: [-4.7, -0.95, 1.6], calme: [4.5, -0.95, 1.6], services: [-3.4, 3.0, 1.2], faune: null },
};
for (const l of Object.keys(REPERES)) {
  // Végétation et oiseaux : au-dessus de deux arbres éloignés.
  const a = ARBRES[l].slice(0, DONNEES[l].arbres);
  const v = a[l === 'village' ? 0 : 1];
  REPERES[l].vegetation ??= [v.x, v.z, v.y + v.e * 0.95 + 0.35];
  const f = [...a].sort((p, q) => Math.hypot(q.x - v.x, q.z - v.z) - Math.hypot(p.x - v.x, p.z - v.z))[1];
  REPERES[l].faune ??= [f.x, f.z, f.y + f.e * 0.95 + 0.35];
}
