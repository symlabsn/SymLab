// Cloporte sculpté (type Porcellio, le cloporte des jardins et des cours) : dos bombé fait de
// plaques qui se recouvrent comme des tuiles (sept anneaux du thorax aux bords latéraux larges,
// cinq petits anneaux de l'abdomen), tête courte aux yeux noirs sur les côtés, deux longues
// antennes coudées, deux uropodes en pointe à l'arrière, sept paires de pattes qui dépassent à
// peine du bord. Environ 13 mm de long. Mètres, sol à y = 0, tête vers +x.
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { lisse, perlin2 } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

/** Os : le corps, deux groupes de pattes qui alternent (marche) et les antennes. */
export const OS_CLOPORTE = {
  corps: [0, 0.001, 0],
  pattesA: [0, 0.0006, 0],
  pattesB: [0, 0.0006, 0],
  antenneG: [0.0055, 0.0009, 0.0011],
  antenneD: [0.0055, 0.0009, -0.0011],
};

/** Bords avant des anneaux, de la tête au telson (tête, 7 anneaux du thorax, 5 de l'abdomen). */
export const ANNEAUX = (() => {
  const b = [0.0059, 0.0043];
  for (let i = 1; i <= 7; i++) b.push(0.0043 - i * 0.00116);
  for (let i = 1; i <= 5; i++) b.push(-0.00382 - i * 0.00048);
  return b;
})();
const ARRIERE = ANNEAUX[ANNEAUX.length - 1];

/** Anneau sous x et position dans l'anneau (0 au bord arrière, 1 au bord avant). */
export function anneau(x) {
  for (let i = 0; i < ANNEAUX.length - 1; i++)
    if (x > ANNEAUX[i + 1]) return [i, Math.min(1, (x - ANNEAUX[i + 1]) / (ANNEAUX[i] - ANNEAUX[i + 1]))];
  return [ANNEAUX.length - 1, 0];
}

/** Demi-largeur et hauteur du dos selon x (contour ovale, abdomen nettement plus étroit). */
function contour(x) {
  const u = (x - ARRIERE) / (ANNEAUX[0] - ARRIERE);
  const ovale = Math.sqrt(Math.max(0, 1 - ((u - 0.5) / 0.5) ** 2 * 0.88));
  const abdomen = 1 - 0.33 * lisse(-0.0034, -0.0042, x) - 0.15 * lisse(-0.0052, -0.0066, x);
  const tete = 1 - 0.22 * lisse(0.0036, 0.0052, x);
  return [0.0039 * ovale * abdomen * tete + 0.0004, 0.0022 * Math.sqrt(ovale) * (1 - 0.35 * lisse(-0.0036, -0.0062, x)) + 0.0002];
}

/**
 * Carapace : dôme aux bords aplatis dont chaque anneau est un peu plus bas à l'avant qu'à
 * l'arrière ; le bord arrière d'un anneau recouvre donc le suivant (marche nette, coins des
 * plaques en dents sur le contour). Distance approchée, assez fidèle près de la surface.
 */
function carapace(meta) {
  const base = 0.00045;
  return {
    ...meta,
    type: 'carapace',
    boite: [ARRIERE - 0.0004, base - 0.0002, -0.0046, ANNEAUX[0] + 0.0004, 0.003, 0.0046],
    d(x, y, z) {
      const [i, u] = anneau(Math.max(ARRIERE, Math.min(ANNEAUX[0], x)));
      // L'avant de chaque anneau plonge sous le bord arrière du précédent ; ce bord remonte en
      // une petite marche (continue d'un anneau à l'autre de part et d'autre de la limite).
      const pli = i > 7 ? 0.03 : 0.04;
      const k = 1 - pli * (lisse(0.8, 1, u) + lisse(0.07, 0, u));
      const [w, h] = contour(x);
      const W = w * k;
      const H = h * k;
      const Y = (y - base) / H;
      const Z = Math.abs(z) / W;
      // Section en voûte : haute au milieu, bords latéraux (épimères) minces et peu inclinés.
      // P(Z) = 1 − 1,5 Z² + 0,5 Z⁴ (pente −1 au bord), prolongée en droite au-delà.
      const P = Z < 1 ? 1 - 1.5 * Z * Z + 0.5 * Z ** 4 : 1 - Z;
      const dP = Z < 1 ? Z * (2 * Z * Z - 3) : -1;
      const d = (Y - P) / Math.hypot(1 / H, dP / W);
      return Math.max(d, x - ANNEAUX[0], ARRIERE - x);
    },
  };
}

function pattes(s) {
  const f = [];
  for (let i = 0; i < 7; i++) {
    const [a, b] = [ANNEAUX[i + 1], ANNEAUX[i + 2]];
    const x = (a + b) / 2;
    // Pattes avant tournées vers l'avant, arrière vers l'arrière ; bout juste hors du bord.
    const v = (i - 3) / 3;
    const [w] = contour(x);
    const os = (i + (s > 0 ? 0 : 1)) % 2 ? 'pattesB' : 'pattesA';
    const base = [x, 0.0006, 0.0011 * s];
    // Pattes fines sous le bord des plaques : elles en sortent à peine, coudées vers le sol,
    // le dernier article posé à plat, tourné vers l'avant ou l'arrière.
    const genou = [x - v * 0.0004, 0.00072, (w - 0.00025) * s];
    const cheville = [x - v * 0.0008, 0.00012, (w + 0.0001) * s];
    const bout = [x - v * 0.0008 + (v >= 0 ? -1 : 1) * 0.00045, 0.00005, (w + 0.00018) * s];
    f.push(tube([base, genou, cheville, bout], [0.00016, 0.00012, 0.00009, 0.00004], { os, matiere: 'patte', k: 0.00006 }));
  }
  return f;
}

function antenne(s, nom) {
  const p = (x, y, z) => [x, y, z * s];
  // Pédoncule épais en cinq articles, coude, fouet en deux articles plus fins.
  const pts = [p(0.0055, 0.0009, 0.0011), p(0.0062, 0.0012, 0.0018), p(0.0069, 0.0014, 0.0026), p(0.0076, 0.0013, 0.0034), p(0.0083, 0.0011, 0.0037), p(0.0094, 0.0008, 0.0041), p(0.0104, 0.0005, 0.0043)];
  const r = [0.00032, 0.00029, 0.00026, 0.00022, 0.00017, 0.00014, 0.0001];
  const f = [tube(pts, r, { os: `antenne${nom}`, matiere: 'antenne', k: 0.00008 })];
  // Petits renflements des articulations.
  for (const q of pts.slice(1, 5)) f.push(ellipsoide(q, [0.0003, 0.00027, 0.00027], { os: `antenne${nom}`, matiere: 'antenne', k: 0.0001 }));
  return f;
}

function formes() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    carapace(c({ k: 0.0001 })),
    // Ventre plat, au-dessus du sol (les pattes portent le corps).
    plan([0, 0.0005, 0], [0, -1, 0], c({ op: '&', k: 0.00025 })),
    // Tête : lobes latéraux, yeux composés noirs, bouche.
    ellipsoide([0.0052, 0.001, 0], [0.0011, 0.00062, 0.0016], c({ k: 0.0003 })),
    COTES.map(([s]) => ellipsoide([0.0049, 0.0011, 0.00168 * s], [0.00034, 0.00028, 0.00024], c({ matiere: 'oeil', k: 0.00008 }))),
    COTES.map(([s]) => ellipsoide([0.0058, 0.0009, 0.0016 * s], [0.0005, 0.00025, 0.00045], c({ k: 0.0002 }))),
    // Uropodes : deux pointes à l'arrière, de part et d'autre du telson.
    COTES.map(([s]) => cone([ARRIERE + 0.0006, 0.0006, 0.0008 * s], [ARRIERE - 0.0011, 0.0005, 0.0015 * s], 0.00034, 0.00008, c({ matiere: 'uropode', k: 0.00012 }))),
    cone([ARRIERE + 0.0004, 0.0007, 0], [ARRIERE - 0.0004, 0.00062, 0], 0.00045, 0.00012, c({ aplat: [[0, 1, 0], 0.5], k: 0.0002 })),
    COTES.map(([s, n]) => antenne(s, n)),
    COTES.map(([s]) => pattes(s)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  dos: hex('#45474d'),
  sombre: hex('#2a2c30'),
  pale: hex('#8e8a80'),
  ventre: hex('#b9b3a6'),
  patte: hex('#8f897e'),
  antenne: hex('#6c6a66'),
  oeil: hex('#0c0c0d'),
};
const T = TEINTES;

function couleur([x, y, z], mat, n) {
  const [i, u] = anneau(x);
  const [w] = contour(x);
  const lat = Math.abs(z) / w;
  // Gris ardoise, milieu du dos plus sombre ; bords des plaques (épimères) et bord arrière de
  // chaque anneau plus clairs ; taches pâles irrégulières en deux rangées de chaque côté.
  let c = mix(T.dos, T.sombre, lisse(0.32, 0.0, lat) * 0.45);
  c = mix(c, T.pale, lisse(0.78, 0.97, lat) * 0.55);
  c = mix(c, T.pale, lisse(0.16, 0.0, u) * 0.25 * (i > 0 ? 1 : 0));
  // Marbrures pâles irrégulières, surtout sur deux bandes de chaque côté du milieu du dos.
  const nse = perlin2(x * 2100 + i * 3.1, z * 2500) + 0.5 * perlin2(x * 5200 + 11, z * 5200 + 7);
  const bandes = lisse(0.1, 0.28, lat) * lisse(0.92, 0.72, lat) * (0.6 + 0.4 * lisse(0.3, 0.45, lat));
  const tache = lisse(0.15, 0.55, nse) * bandes * lisse(0.05, 0.3, u);
  c = mix(c, T.pale, tache * 0.6 * (i > 0 && i < 8 ? 1 : 0.5));
  // Grain de la cuticule (fines granulations).
  const g = 0.06 * Math.sin(x * 9000 + Math.sin(z * 7000) * 2) * Math.sin(z * 8300 + x * 2000);
  c = c.map((v) => v * (1 + g));
  // Dessous plus pâle.
  c = mix(c, T.ventre, lisse(-0.2, -0.7, n[1]) * lisse(0.0012, 0.0006, y));
  if (mat.patte) c = mix(c, T.patte, mat.patte);
  if (mat.antenne) c = mix(c, mix(T.antenne, T.pale, lisse(0.0085, 0.0104, x) * 0.5), mat.antenne);
  if (mat.uropode) c = mix(c, T.pale, mat.uropode * 0.5);
  if (mat.oeil) c = mix(c, T.oeil, mat.oeil);
  return c;
}

const CLOPORTE = {
  nom: 'cloporte',
  pas: 0.045,
  triangles: 14000,
  erreur: 0.002,
  poidsCouleur: 0.5,
  os: Object.keys(OS_CLOPORTE),
  matieres: ['cuticule', 'patte', 'antenne', 'uropode', 'oeil'],
  occlusion: { pas: 0.00012, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0002 },
  formes,
  couleur,
};
export default CLOPORTE;

export { formes };
export function champ() {
  return scene(formes());
}
