// Cheval bai sculpté (vraie grandeur, mètres ; sol y = 0, tête vers +x, gauche vers +z) : masses
// musculaires et reliefs osseux sous la peau, d'après l'anatomie d'un cheval de selle d'environ
// 1,52 m au garrot (proportions des chevaux de trait léger et de selle de l'Afrique de l'Ouest).
// Les articulations ci-dessous sont aussi celles du squelette d'animation (locomotion.jsx).
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { fbm3, lisse } from '../bruit.js';

/** Articulations du membre antérieur (plan x, y) : sommet de l'épaule au sol. */
export const AV = { sommet: [0.5, 1.45], epaule: [0.7, 1.06], coude: [0.52, 0.84], carpe: [0.54, 0.5], boulet: [0.545, 0.2], sol: [0.6, 0] };
/** Articulations du membre postérieur : hanche, grasset (genou), jarret, boulet, sol. */
export const AR = { hanche: [-0.6, 1.12], grasset: [-0.4, 0.8], jarret: [-0.66, 0.53], boulet: [-0.63, 0.2], sol: [-0.57, 0] };
export const PATTES = [
  { id: 'AG', av: true, z: 0.17 },
  { id: 'AD', av: true, z: -0.17 },
  { id: 'PG', av: false, z: 0.16 },
  { id: 'PD', av: false, z: -0.16 },
];
export const PIVOT = [0, 1.15];
export const JOINTS = { cou: [0.66, 1.39, 0], tete: [1.05, 1.91, 0], q1: [-0.93, 1.43, 0], q2: [-1.03, 1.22, 0], q3: [-1.07, 0.92, 0] };

const OS = ['corps', 'cou', 'tete', 'q1', 'q2', 'q3'];
for (const p of PATTES) OS.push(...(p.av ? ['scap', 'hum', 'rad', 'can', 'pat'] : ['fem', 'tib', 'can', 'pat']).map((n) => `${n}_${p.id}`));

const Z = [0, 0, 1];

function anterieur(s, id) {
  const z = 0.17 * s;
  const o = (n) => `${n}_${id}`;
  return [
    // Épaule (omoplate et ses muscles), pointe de l'épaule, poitrail.
    cone([0.46, 1.38, 0.14 * s], [0.69, 1.1, 0.2 * s], 0.09, 0.1, { aplat: [Z, 0.48], os: o('scap'), k: 0.1 }),
    ellipsoide([0.745, 1.07, 0.165 * s], [0.07, 0.075, 0.065], { os: o('hum'), k: 0.06 }),
    ellipsoide([0.74, 1.03, 0.08 * s], [0.08, 0.12, 0.07], { os: 'corps', k: 0.1 }),
    // Bras (humérus) et triceps au-dessus du coude.
    cone([0.7, 1.05, 0.18 * s], [0.53, 0.86, 0.175 * s], 0.085, 0.075, { os: o('hum'), k: 0.07 }),
    ellipsoide([0.58, 1.02, 0.17 * s], [0.09, 0.1, 0.065], { rot: [0, 0, 0.5], os: o('hum'), k: 0.1 }),
    // Coude (olécrâne), avant-bras musclé en haut, effilé en bas.
    ellipsoide([0.475, 0.86, z], [0.048, 0.058, 0.045], { os: o('rad'), k: 0.04 }),
    cone([0.53, 0.83, z], [0.542, 0.53, z], 0.068, 0.04, { aplat: [Z, 0.85], os: o('rad'), k: 0.05 }),
    ellipsoide([0.572, 0.74, z], [0.038, 0.1, 0.042], { os: o('rad'), k: 0.04 }),
    // Genou (carpe), canon et tendons, boulet, paturon, couronne, sabot.
    ellipsoide([0.548, 0.49, z], [0.045, 0.052, 0.045], { os: o('can'), k: 0.035 }),
    ellipsoide([0.508, 0.5, z], [0.024, 0.03, 0.022], { os: o('can'), k: 0.025 }),
    cone([0.55, 0.46, z], [0.55, 0.22, z], 0.03, 0.028, { aplat: [Z, 0.9], os: o('can'), k: 0.025 }),
    cone([0.518, 0.45, z], [0.522, 0.23, z], 0.019, 0.021, { aplat: [Z, 0.85], os: o('can'), k: 0.025 }),
    ellipsoide([0.545, 0.19, z], [0.041, 0.044, 0.039], { os: o('pat'), k: 0.03 }),
    ellipsoide([0.512, 0.172, z], [0.02, 0.02, 0.018], { os: o('pat'), k: 0.02 }),
    cone([0.552, 0.18, z], [0.59, 0.088, z], 0.029, 0.031, { os: o('pat'), k: 0.025 }),
    ellipsoide([0.598, 0.078, z], [0.043, 0.018, 0.04], { os: o('pat'), k: 0.015 }),
    cone([0.597, 0.07, z], [0.617, 0.012, z], 0.04, 0.054, { aplat: [Z, 0.92], os: o('pat'), matiere: 'corne', k: 0.008 }),
  ];
}

function posterieur(s, id) {
  const z = 0.16 * s;
  const o = (n) => `${n}_${id}`;
  return [
    // Cuisse : quadriceps devant le fémur, ischio-jambiers (« culotte ») derrière.
    cone([-0.58, 1.13, 0.16 * s], [-0.42, 0.85, 0.17 * s], 0.13, 0.08, { aplat: [Z, 0.78], os: o('fem'), k: 0.1 }),
    cone([-0.8, 1.18, 0.12 * s], [-0.7, 0.8, 0.15 * s], 0.11, 0.062, { aplat: [Z, 0.85], os: o('fem'), k: 0.09 }),
    ellipsoide([-0.63, 1.03, 0.16 * s], [0.2, 0.25, 0.12], { rot: [0, 0, -0.3], os: o('fem'), k: 0.1 }),
    // Grasset, jambe (gaskin) et corde du jarret.
    ellipsoide([-0.395, 0.845, 0.165 * s], [0.05, 0.065, 0.05], { os: o('fem'), k: 0.06 }),
    ellipsoide([-0.4, 0.97, 0.14 * s], [0.12, 0.13, 0.075], { os: 'corps', k: 0.1 }),
    cone([-0.47, 0.8, z], [-0.645, 0.57, z], 0.072, 0.045, { aplat: [Z, 0.8], os: o('tib'), k: 0.06 }),
    ellipsoide([-0.625, 0.74, z], [0.055, 0.12, 0.05], { rot: [0, 0, 0.4], os: o('tib'), k: 0.05 }),
    cone([-0.685, 0.77, z], [-0.716, 0.59, z], 0.026, 0.028, { aplat: [Z, 0.7], os: o('tib'), k: 0.07 }),
    // Jarret (pointe du jarret = calcanéum), canon, boulet, paturon, sabot.
    ellipsoide([-0.664, 0.53, z], [0.052, 0.058, 0.046], { os: o('can'), k: 0.035 }),
    ellipsoide([-0.722, 0.582, z], [0.03, 0.034, 0.028], { os: o('can'), k: 0.03 }),
    cone([-0.66, 0.49, z], [-0.633, 0.22, z], 0.031, 0.029, { aplat: [Z, 0.9], os: o('can'), k: 0.025 }),
    cone([-0.69, 0.48, z], [-0.663, 0.23, z], 0.019, 0.021, { aplat: [Z, 0.85], os: o('can'), k: 0.025 }),
    ellipsoide([-0.628, 0.19, z], [0.041, 0.044, 0.039], { os: o('pat'), k: 0.03 }),
    ellipsoide([-0.66, 0.17, z], [0.02, 0.02, 0.018], { os: o('pat'), k: 0.02 }),
    cone([-0.623, 0.18, z], [-0.588, 0.088, z], 0.029, 0.031, { os: o('pat'), k: 0.025 }),
    ellipsoide([-0.58, 0.078, z], [0.042, 0.018, 0.039], { os: o('pat'), k: 0.015 }),
    cone([-0.581, 0.07, z], [-0.563, 0.012, z], 0.039, 0.052, { aplat: [Z, 0.92], os: o('pat'), matiere: 'corne', k: 0.008 }),
  ];
}

function tete(s) {
  return [
    // Joues (masséters), orbites, naseaux.
    ellipsoide([1.1, 1.76, 0.048 * s], [0.1, 0.105, 0.045], { rot: [0, 0, -0.5], os: 'tete', k: 0.06 }),
    ellipsoide([1.122, 1.903, 0.07 * s], [0.04, 0.032, 0.03], { rot: [0, 0, -0.5], os: 'tete', k: 0.03 }),
    ellipsoide([1.495, 1.56, 0.043 * s], [0.022, 0.032, 0.018], { rot: [0, 0, -0.5], os: 'tete', k: 0.02 }),
  ];
}

function formes() {
  return [
    // Tronc : cage thoracique, ventre, dos, garrot, croupe, pointes des hanches.
    ellipsoide([0.2, 1.16, 0], [0.52, 0.345, 0.275], { os: 'corps', k: 0.1 }),
    ellipsoide([-0.28, 1.12, 0], [0.5, 0.3, 0.3], { os: 'corps', k: 0.18 }),
    tube([[0.42, 1.38, 0], [0.12, 1.34, 0], [-0.2, 1.35, 0], [-0.45, 1.38, 0]], [0.11, 0.12, 0.125, 0.12], { os: 'corps', k: 0.08 }),
    ellipsoide([0.42, 1.44, 0], [0.14, 0.08, 0.055], { os: 'corps', k: 0.08 }),
    [1, -1].map((s) => ellipsoide([-0.57, 1.28, 0.12 * s], [0.3, 0.235, 0.16], { os: 'corps', k: 0.12 })),
    cone([-0.32, 1.38, 0], [-0.8, 1.38, 0], 0.12, 0.08, { os: 'corps', k: 0.1 }),
    [1, -1].map((s) => ellipsoide([-0.4, 1.37, 0.2 * s], [0.05, 0.045, 0.045], { os: 'corps', k: 0.08 })),
    cone([-0.82, 1.43, 0], [-0.93, 1.36, 0], 0.055, 0.045, { os: 'q1', k: 0.05 }),
    cone([-0.93, 1.36, 0], [-0.98, 1.25, 0], 0.045, 0.035, { os: 'q2', k: 0.02 }),
    // Membres.
    anterieur(1, 'AG'),
    anterieur(-1, 'AD'),
    posterieur(1, 'PG'),
    posterieur(-1, 'PD'),
    // Encolure : large et plate à la base, crête où pousse la crinière.
    cone([0.64, 1.32, 0], [0.86, 1.62, 0], 0.25, 0.17, { aplat: [Z, 0.58], os: 'cou', k: 0.12 }),
    cone([0.86, 1.62, 0], [1.02, 1.84, 0], 0.17, 0.125, { aplat: [Z, 0.6], os: 'cou', k: 0.07 }),
    cone([0.52, 1.5, 0], [0.98, 1.95, 0], 0.06, 0.045, { aplat: [Z, 0.55], os: 'cou', k: 0.08 }),
    // Tête : crâne, chanfrein, ganaches, bout du nez, lèvre inférieure.
    ellipsoide([1.1, 1.9, 0], [0.1, 0.085, 0.085], { rot: [0, 0, -0.78], os: 'tete', k: 0.05 }),
    tete(1),
    tete(-1),
    cone([1.14, 1.87, 0], [1.43, 1.57, 0], 0.078, 0.06, { aplat: [Z, 0.85], os: 'tete', k: 0.05 }),
    cone([1.08, 1.7, 0], [1.38, 1.47, 0], 0.05, 0.035, { aplat: [Z, 0.9], os: 'tete', k: 0.05 }),
    ellipsoide([1.46, 1.535, 0], [0.075, 0.068, 0.07], { os: 'tete', k: 0.05 }),
    ellipsoide([1.42, 1.465, 0], [0.055, 0.032, 0.048], { rot: [0, 0, -0.6], os: 'tete', k: 0.03 }),
    // Creux : naseaux, commissure des lèvres, orbites, salières, flanc, sillon de la culotte.
    [1, -1].map((s) => ellipsoide([1.507, 1.556, 0.04 * s], [0.011, 0.021, 0.01], { rot: [0, 0, -0.6], op: '-', k: 0.012 })),
    [1, -1].map((s) => ellipsoide([1.128, 1.898, 0.097 * s], [0.025, 0.019, 0.02], { rot: [0, 0, -0.5], op: '-', k: 0.01 })),
    [1, -1].map((s) => ellipsoide([1.08, 1.96, 0.07 * s], [0.03, 0.025, 0.02], { op: '-', k: 0.03 })),
    [1, -1].map((s) => ellipsoide([-0.3, 1.3, 0.315 * s], [0.1, 0.07, 0.04], { op: '-', k: 0.08 })),
    // Sole des sabots à plat sur le sol.
    plan([0, 0.002, 0], [0, -1, 0], { op: '&', k: 0.004 }),
  ];
}

// Robe baie : corps brun-roux, dessus plus sombre, extrémités noires, liste et balzane blanches.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const ROBE = hex('#743619');
const DOS = hex('#4d2311');
const VENTRE = hex('#8a4824');
const NOIR = hex('#1c1714');
const MUSEAU = hex('#2b211c');
const BLANC = hex('#ebe6dc');
const CORNE = hex('#2e2925');
const CORNE_CLAIRE = hex('#8d806b');

function couleur([x, y, z], mat, [nx, ny]) {
  let c = mix(ROBE, VENTRE, lisse(1.02, 0.82, y) * 0.55);
  c = mix(c, DOS, lisse(1.32, 1.52, y) * (0.3 + 0.3 * lisse(0.7, 0.4, x)) * lisse(1.02, 0.95, x));
  // Pommelé léger et variations du poil.
  const v = 0.93 + 0.14 * fbm3(x * 5, y * 5, z * 5);
  c = c.map((q) => q * v);
  // Extrémités noires (bas des membres), museau, bout des oreilles (oreilles à part).
  const limite = x > 0 ? 0.56 : 0.5;
  c = mix(c, NOIR, lisse(limite + 0.1, limite - 0.06, y));
  if (x > 1.34) c = mix(c, MUSEAU, lisse(1.34, 1.46, x) * 0.9);
  // Contour des yeux plus sombre.
  const dOeil = Math.hypot(x - 1.128, y - 1.898, Math.abs(z) - 0.09);
  c = mix(c, NOIR, lisse(0.05, 0.02, dOeil) * 0.6);
  // Liste blanche sur le chanfrein et balzane postérieure droite.
  const l = 0.024 + 0.006 * Math.sin(y * 40) + 0.01 * lisse(1.65, 1.5, y);
  const dessus = lisse(0.15, 0.45, nx * 0.7 + ny * 0.7);
  if (x > 1.1 && y > 1.5 && y < 1.98 && Math.abs(z) < l + 0.01) c = mix(c, BLANC, lisse(l + 0.008, l - 0.004, Math.abs(z)) * lisse(1.1, 1.16, x) * dessus);
  const balzane = x < 0 && z < -0.05 && y < 0.3;
  if (balzane) c = mix(c, BLANC, lisse(0.3, 0.24 + 0.02 * Math.sin(Math.atan2(z + 0.16, x + 0.6) * 5), y));
  const corne = mat.corne ?? 0;
  if (corne > 0) {
    const base = balzane ? CORNE_CLAIRE : CORNE;
    const stries = 0.9 + 0.1 * Math.sin(Math.atan2(z - Math.sign(z) * 0.16, x - (x > 0 ? 0.6 : -0.57)) * 30);
    c = mix(c, base.map((q) => q * stries), corne);
  }
  return c;
}

const CHEVAL = {
  nom: 'cheval',
  pas: 9,
  triangles: 60000,
  erreur: 0.0008,
  os: OS,
  matieres: ['robe', 'corne'],
  occlusion: { pas: 0.035, n: 5, force: 1.4, sol: 0 },
  influences: { douceur: 0.022 },
  formes,
  couleur,
};
export default CHEVAL;

/** Champ de distance du cheval (pour poser crinière et queue sur la peau). */
export function champ() {
  return scene(formes());
}
