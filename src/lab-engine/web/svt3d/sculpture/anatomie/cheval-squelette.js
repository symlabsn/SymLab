// Squelette du cheval (vraie grandeur, mètres), posé sur les articulations de l'animal sculpté
// (../cheval.js) : crâne, mandibule, 7 vertèbres cervicales, 18 thoraciques et leurs 18 paires de
// côtes, 6 lombaires, sacrum, vertèbres de la queue, sternum, ceintures et membres. Le cheval
// marche sur un seul doigt par membre : canon (métacarpien III), paturon, couronne, os du sabot.
import { cone, ellipsoide } from '../sdf.js';
import { AR, AV } from '../cheval.js';
import { COTES, Z, add, conduit, courbe, hex, mel, osLong, semer, teinter, vertebre } from './outils.js';

// ——— Tête (repère : u du chignon vers le nez, v vers le front) ———
const O = [1.045, 1.925];
const U = [0.755, -0.656];
const V = [0.656, 0.755];
export const T = (u, v, z = 0) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1], z];
const ROT = Math.atan2(U[1], U[0]);

function crane() {
  const e = (u, v, z, r, m) => ellipsoide(T(u, v, z), r, { rot: [0, 0, ROT], k: 0.02, ...m });
  return [
    // Boîte crânienne, crête de la nuque, front, chanfrein, maxillaire, os incisif.
    e(0.075, -0.012, 0, [0.085, 0.05, 0.046]),
    cone(T(0, 0.02, -0.03), T(0, 0.02, 0.03), 0.013, 0.013, { k: 0.02 }),
    e(0.175, 0.0, 0, [0.09, 0.045, 0.072], { k: 0.04 }),
    cone(T(0.2, -0.012), T(0.47, -0.035), 0.055, 0.03, { aplat: [Z, 0.82], k: 0.03 }),
    cone(T(0.2, -0.045), T(0.42, -0.07), 0.05, 0.036, { aplat: [Z, 0.8], k: 0.025 }),
    cone(T(0.3, 0.018), T(0.5, -0.008), 0.02, 0.006, { aplat: [Z, 1.3], k: 0.02 }),
    COTES.map(([s]) => cone(T(0.42, -0.07, 0.022 * s), T(0.565, -0.066, 0.02 * s), 0.018, 0.014, { k: 0.012 })),
    COTES.map(([s]) => cone(T(0.555, -0.066, 0.019 * s), T(0.47, -0.02, 0.026 * s), 0.009, 0.01, { k: 0.01 })),
    // Crête faciale, arcade zygomatique, tour de l'orbite.
    COTES.map(([s]) => [
      cone(T(0.33, -0.045, 0.042 * s), T(0.22, -0.045, 0.076 * s), 0.008, 0.012, { k: 0.02 }),
      conduit([T(0.22, -0.045, 0.076 * s), T(0.16, -0.05, 0.092 * s), T(0.09, -0.045, 0.082 * s), T(0.05, -0.035, 0.06 * s)], 0.0105, { k: 0.012 }),
      conduit([T(0.205, 0.0, 0.074 * s), T(0.175, 0.026, 0.084 * s), T(0.135, 0.02, 0.09 * s), T(0.12, -0.02, 0.09 * s), T(0.12, -0.045, 0.088 * s)], 0.0085, { k: 0.01 }),
      // Condyles qui portent la tête, apophyse derrière l'oreille.
      ellipsoide(T(-0.015, -0.035, 0.02 * s), [0.017, 0.017, 0.014], { k: 0.012 }),
      cone(T(0.02, -0.03, 0.045 * s), T(0.03, -0.085, 0.045 * s), 0.012, 0.006, { k: 0.012 }),
      // Orbite et ouverture nasale creusées.
      e(0.165, -0.012, 0.085 * s, [0.031, 0.029, 0.035], { op: '-', k: 0.006 }),
      e(0.095, -0.012, 0.075 * s, [0.03, 0.026, 0.02], { op: '-', k: 0.02 }),
      e(0.5, -0.03, 0.018 * s, [0.05, 0.014, 0.012], { op: '-', k: 0.006 }),
    ]),
  ];
}
function dents(rangee) {
  const f = [];
  const haut = rangee === 'haut';
  for (const [s] of COTES) {
    // Six grosses dents jugales de chaque côté, trois incisives, barre vide entre les deux.
    for (let i = 0; i < 6; i++) {
      const u = 0.225 + i * 0.031;
      const z = (haut ? 0.045 - i * 0.0025 : 0.036 - i * 0.0018) * s;
      const v = haut ? -0.094 - i * 0.0002 : -0.112 + i * 0.0012;
      f.push(cone(T(u - 0.006, v, z), T(u + 0.006, v, z), 0.0135, 0.0135, { aplat: [Z, 0.75], k: 0.002 }));
    }
    for (let i = 0; i < 3; i++) {
      const z = (0.006 + i * 0.0105) * s;
      const u = 0.575 - i * i * 0.0035;
      f.push(cone(T(u, haut ? -0.066 : -0.101, z), T(u + 0.017, haut ? -0.08 : -0.088, z), 0.007, 0.0055, { k: 0.0015 }));
    }
  }
  return f;
}
function mandibule() {
  return COTES.map(([s]) => [
    cone(T(0.085, -0.055, 0.07 * s), T(0.1, -0.1, 0.066 * s), 0.013, 0.02, { k: 0.012 }),
    cone(T(0.12, -0.1, 0.064 * s), T(0.135, -0.165, 0.052 * s), 0.042, 0.045, { aplat: [Z, 0.24], k: 0.015 }),
    cone(T(0.15, -0.165, 0.05 * s), T(0.36, -0.135, 0.032 * s), 0.036, 0.022, { aplat: [Z, 0.36], k: 0.02 }),
    cone(T(0.36, -0.135, 0.032 * s), T(0.55, -0.105, 0.014 * s), 0.02, 0.015, { aplat: [Z, 0.6], k: 0.02 }),
    ellipsoide(T(0.56, -0.1, 0.012 * s), [0.024, 0.013, 0.02], { rot: [0, 0, ROT], k: 0.015 }),
  ]);
}

// ——— Colonne ———
const COU = [[1.03, 1.895, 0], [0.93, 1.74, 0], [0.82, 1.52, 0], [0.71, 1.33, 0], [0.605, 1.235, 0]];
const DOS = [[0.575, 1.228, 0], [0.46, 1.275, 0], [0.25, 1.318, 0], [0, 1.325, 0], [-0.25, 1.345, 0], [-0.43, 1.372, 0]];
const QUEUE = [[-0.76, 1.402, 0], [-0.86, 1.4, 0], [-0.93, 1.355, 0], [-0.985, 1.24, 0], [-1.01, 1.08, 0]];

function cervicales() {
  return semer(COU, 7).map(({ p, d }, i) =>
    i === 0
      ? { formes: [ellipsoide(p, [0.03, 0.035, 0.05], { k: 0.01 }), COTES.map(([s]) => ellipsoide(add(p, [-0.012, -0.01, 0.055 * s]), [0.045, 0.03, 0.03], { rot: [0.5 * s, 0, 0.9], k: 0.02 }))] }
      : { formes: vertebre(p, d, { r: 0.027, l: i === 1 ? 0.13 : 0.1, epine: i === 1 ? 1.1 : 0.45 + (i === 6 ? 0.9 : 0), large: 1.1, haut: [-0.6, 0.8, 0], ep: 0.5 }) },
  );
}
const DORSALES = semer(DOS, 24);
function thoraciques() {
  return DORSALES.slice(0, 18).map(({ p, d }, i) => {
    // Longues épines du garrot (vertèbres 3 à 9), penchées vers l'arrière.
    const h = i < 5 ? 3.6 + i * 1.05 : Math.max(2.6, 7.6 - (i - 5) * 0.55);
    return { formes: vertebre(p, d, { r: 0.021, l: 0.044, epine: h * 0.85, penche: i < 14 ? 0.42 - i * 0.03 : -0.05, large: 0.7, ep: 0.36 }) };
  });
}
function lombaires() {
  return DORSALES.slice(18).map(({ p, d }) => ({ formes: vertebre(p, d, { r: 0.022, l: 0.048, epine: 2.4, penche: -0.15, large: 3.6, ep: 0.36 }) }));
}
function sacrum() {
  return [
    cone([-0.47, 1.378, 0], [-0.74, 1.402, 0], 0.03, 0.016, { k: 0.02 }),
    ellipsoide([-0.49, 1.385, 0], [0.04, 0.018, 0.1], { k: 0.03 }),
    [0, 1, 2, 3, 4].map((i) => cone([-0.5 - i * 0.053, 1.4, 0], [-0.52 - i * 0.053, 1.462 - i * 0.006, 0], 0.016, 0.012, { aplat: [Z, 0.45], k: 0.014 })),
  ];
}
function caudales() {
  const v = semer(QUEUE, 15);
  return { q: (a, b) => v.slice(a, b).map(({ p, d }, i) => { const g = 1 - (a + i) * 0.045; return { formes: vertebre(p, d, { r: 0.014 * g, l: 0.036 * g, epine: a + i < 5 ? 0.8 : 0, large: a + i < 5 ? 0.7 : 0, haut: [0.3, 0.9, 0] }) }; }) };
}

// ——— Cage thoracique ———
/** Parcours de la côte i (0 à 17) du côté s : arc qui descend de la vertèbre vers le sternum. */
export function cote(i, s) {
  const { p } = DORSALES[i];
  const t = i / 17;
  const w = 0.105 + 0.15 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) - 0.02 * t;
  const recul = 0.03 + 0.17 * t;
  const bas = i < 8 ? 0.89 - 0.012 * i : 0.8 + (i - 8) * 0.034;
  const yb = i < 8 ? bas + 0.05 : bas + 0.12;
  const zb = i < 8 ? 0.055 + 0.008 * i : 0.11 + (i - 8) * 0.012;
  return [
    [p[0], p[1] + 0.008, 0.026 * s],
    [p[0] - 0.012, p[1] + 0.012, 0.35 * w * s],
    [p[0] - recul * 0.35, p[1] - 0.075, 0.86 * w * s],
    [p[0] - recul * 0.7, mel([0, p[1], 0], [0, yb, 0], 0.55)[1], w * s],
    [p[0] - recul, yb + 0.03, 0.75 * w * s + 0.12 * zb * s],
    [p[0] - recul * 0.9, yb, zb * s],
  ];
}
const cotes = COTES.flatMap(([s]) => Array.from({ length: 18 }, (_, i) => ({ formes: conduit(cote(i, s), (t) => 0.0098 - 0.002 * Math.abs(t - 0.5) + (i > 14 ? -0.0015 : 0), { aplat: [Z, 0.62] }, 14) })));
/** Cartilages des côtes : ils rejoignent le sternum (côtes 1 à 8) ou l'arc costal (9 à 18). */
function cartilages() {
  const f = [];
  for (const [s] of COTES) {
    const bouts = Array.from({ length: 18 }, (_, i) => cote(i, s)[5]);
    for (let i = 0; i < 8; i++) f.push(conduit([bouts[i], add(bouts[i], [0.03, -0.03, -0.02 * s]), [0.6 - i * 0.062, 0.905 - i * 0.008, 0.014 * s]], 0.0085, { k: 0.004 }, 6));
    f.push(conduit([...bouts.slice(8, 18).reverse(), [0.13, 0.86, 0.02 * s]], 0.0085, { k: 0.006 }, 26));
  }
  return f;
}
const sternum = [cone([0.68, 0.965, 0], [0.56, 0.9, 0], 0.02, 0.022, { aplat: [Z, 0.6], k: 0.01 }), cone([0.56, 0.9, 0], [0.3, 0.865, 0], 0.022, 0.024, { aplat: [Z, 0.75], k: 0.01 }), cone([0.3, 0.865, 0], [0.12, 0.85, 0], 0.024, 0.02, { aplat: [[0, 1, 0], 0.55], k: 0.015 })];

// ——— Membres ———
function anterieur(s, c) {
  const z = 0.17 * s;
  const p = (v, dz = 0) => [v[0], v[1], z + dz * s];
  const haut = [AV.sommet[0], AV.sommet[1] - 0.01, 0.105 * s];
  const glene = [AV.epaule[0] - 0.012, AV.epaule[1] + 0.02, z - 0.005 * s];
  const n = [-0.02, 0.17 * s, s];
  const m = (a, b) => ({ formes: a, os: `${b}_A${c}` });
  const sol = AV.sol;
  return {
    omoplate: [m([
      // Large lame triangulaire, cartilage du haut, épine de l'omoplate, cavité de l'épaule.
      cone(add(haut, [0.055, -0.02, 0]), glene, 0.05, 0.03, { aplat: [n, 0.16], k: 0.02 }),
      cone(add(haut, [-0.055, -0.03, 0]), glene, 0.055, 0.03, { aplat: [n, 0.16], k: 0.03 }),
      cone(add(haut, [-0.06, -0.012, 0]), add(haut, [0.07, 0.0, 0]), 0.025, 0.02, { aplat: [n, 0.3], k: 0.02 }),
      cone(add(mel(haut, glene, 0.1), [0.01, 0, 0.018 * s]), add(mel(haut, glene, 0.78), [0.01, 0, 0.016 * s]), 0.013, 0.008, { aplat: [[0.8, 0.5, 0], 0.5], k: 0.012 }),
      ellipsoide(glene, [0.034, 0.03, 0.028], { k: 0.025 }),
    ], 'scap')],
    humerus: [m([osLong(p(AV.epaule, 0.004), p(AV.coude), 0.029, { ta: 1.5, tb: 1.35 }), ellipsoide(p([AV.epaule[0] + 0.03, AV.epaule[1] + 0.012], 0.02), [0.028, 0.034, 0.026], { k: 0.02 }), ellipsoide(p([0.625, 0.95], 0.026), [0.022, 0.03, 0.014], { k: 0.025 })], 'hum')],
    radius: [m([
      osLong(p([AV.coude[0] + 0.008, AV.coude[1] - 0.025]), p([AV.carpe[0] + 0.002, AV.carpe[1] + 0.045]), 0.024, { ta: 1.4, tb: 1.5, milieu: 0.95 }),
      // Cubitus soudé au radius, pointe du coude (olécrâne).
      cone(p([0.468, 0.925]), p([0.488, 0.845]), 0.019, 0.02, { aplat: [Z, 0.7], k: 0.012 }),
      cone(p([0.488, 0.845]), p([0.512, 0.66]), 0.018, 0.006, { aplat: [Z, 0.7], k: 0.012 }),
    ], 'rad')],
    carpe: [
      ...[0, 1].flatMap((r) => [-1, 0, 1].map((q) => m([ellipsoide(p([AV.carpe[0] + 0.004 - Math.abs(q) * 0.004, AV.carpe[1] + 0.014 - r * 0.027], q * 0.0215), [0.0265, 0.0128, 0.0125], { k: 0.004 }), ellipsoide(p([AV.carpe[0] + 0.012, AV.carpe[1] + 0.014 - r * 0.027], q * 0.019), [0.017, 0.012, 0.0115], { k: 0.006 })], 'can'))),
      m([ellipsoide(p([AV.carpe[0] - 0.036, AV.carpe[1] + 0.008], 0.006), [0.018, 0.022, 0.01], { k: 0.005 })], 'can'),
    ],
    canon: [m([osLong(p([AV.carpe[0] + 0.004, AV.carpe[1] - 0.036]), p([AV.boulet[0] + 0.002, AV.boulet[1] + 0.012]), 0.0185, { ta: 1.45, tb: 1.42, milieu: 0.92 }), COTES.map(([q]) => cone(p([AV.carpe[0] - 0.018, AV.carpe[1] - 0.045], 0.014 * q), p([AV.boulet[0] - 0.014, AV.boulet[1] + 0.09], 0.011 * q), 0.0085, 0.004, { k: 0.004 }))], 'can')],
    doigt: doigt(p, AV.boulet, sol, (f) => m(f, 'pat')),
  };
}
/** Le doigt unique : grands sésamoïdes, paturon, couronne, os du sabot. */
function doigt(p, B, S, m) {
  const a = [B[0] + 0.004, B[1] - 0.018];
  const pointe = [S[0] + 0.008, S[1] + 0.05];
  const c1 = [B[0] + (S[0] - B[0]) * 0.6, B[1] - 0.105];
  return [
    ...COTES.map(([q]) => m([ellipsoide(p([B[0] - 0.026, B[1] - 0.008], 0.013 * q), [0.011, 0.018, 0.011], { k: 0.003 })])),
    m(osLong(p(a), p(c1), 0.0185, { ta: 1.35, tb: 1.15 })),
    m(osLong(p([c1[0] + 0.007, c1[1] - 0.018]), p([pointe[0] - 0.006, pointe[1] + 0.012]), 0.02, { ta: 1.15, tb: 1.1, milieu: 1 })),
    m([cone(p([pointe[0] - 0.004, pointe[1] - 0.004]), p([S[0] + 0.012, S[1] + 0.016]), 0.024, 0.04, { aplat: [[0, 1, 0], 0.62], k: 0.01 }), ellipsoide(p([S[0] - 0.045, S[1] + 0.03]), [0.02, 0.012, 0.036], { k: 0.015 })]),
  ];
}
function posterieur(s, c) {
  const z = 0.16 * s;
  const p = (v, dz = 0) => [v[0], v[1], z + dz * s];
  const m = (a, b) => ({ formes: a, os: `${b}_P${c}` });
  const { hanche, grasset, jarret, boulet, sol } = AR;
  return {
    femur: [m([
      osLong(p([hanche[0] + 0.02, hanche[1] - 0.03]), p([grasset[0] - 0.012, grasset[1] + 0.045]), 0.031, { ta: 1.1, tb: 1.55 }),
      // Tête ronde dans la hanche, grand trochanter, troisième trochanter.
      cone(p([hanche[0] + 0.004, hanche[1] - 0.006], -0.01), p([hanche[0], hanche[1]], -0.04), 0.024, 0.028, { k: 0.015 }),
      ellipsoide(p([hanche[0] - 0.03, hanche[1] + 0.035], 0.025), [0.03, 0.05, 0.022], { rot: [0, 0, 0.3], k: 0.02 }),
      ellipsoide(p([-0.55, 1.02], 0.032), [0.03, 0.028, 0.012], { k: 0.02 }),
    ], 'fem')],
    rotule: [m([ellipsoide(p([grasset[0] + 0.048, grasset[1] + 0.05]), [0.017, 0.028, 0.024], { rot: [0, 0, 0.2], k: 0.005 })], 'fem')],
    tibia: [m([
      osLong(p([grasset[0] - 0.012, grasset[1] - 0.028]), p([jarret[0] + 0.018, jarret[1] + 0.05]), 0.027, { ta: 1.65, tb: 1.25, milieu: 0.8 }),
      cone(p([grasset[0] + 0.01, grasset[1] - 0.03]), p([grasset[0] - 0.06, grasset[1] - 0.12]), 0.02, 0.01, { k: 0.02 }),
      cone(p([grasset[0] - 0.03, grasset[1] - 0.035], 0.04), p([-0.53, 0.68], 0.028), 0.01, 0.004, { k: 0.006 }),
    ], 'tib')],
    tarse: [
      m([ellipsoide(p([jarret[0] + 0.004, jarret[1] + 0.022], -0.006), [0.03, 0.026, 0.03], { k: 0.01 }), COTES.map(([q]) => ellipsoide(p([jarret[0] + 0.014, jarret[1] + 0.026], 0.013 * q), [0.025, 0.026, 0.011], { k: 0.005 }))], 'can'),
      // Calcanéum : la pointe du jarret, où s'attache la corde du jarret.
      m([cone(p([jarret[0] - 0.02, jarret[1] + 0.005], 0.014), p([jarret[0] - 0.062, jarret[1] + 0.07], 0.012), 0.019, 0.016, { aplat: [Z, 0.75], k: 0.01 }), ellipsoide(p([jarret[0] - 0.066, jarret[1] + 0.076], 0.012), [0.018, 0.018, 0.017], { k: 0.01 })], 'can'),
      ...[0, 1].map((r) => m([ellipsoide(p([jarret[0] + 0.004, jarret[1] - 0.008 - r * 0.02]), [0.031, 0.0098, 0.03], { k: 0.004 })], 'can')),
    ],
    canon: [m([osLong(p([jarret[0] + 0.004, jarret[1] - 0.05]), p([boulet[0] + 0.002, boulet[1] + 0.012]), 0.019, { ta: 1.4, tb: 1.4, milieu: 0.9 }), COTES.map(([q]) => cone(p([jarret[0] - 0.018, jarret[1] - 0.06], 0.014 * q), p([boulet[0] - 0.012, boulet[1] + 0.1], 0.011 * q), 0.009, 0.004, { k: 0.004 }))], 'can')],
    doigt: doigt(p, boulet, sol, (f) => m(f, 'pat')),
  };
}
function bassin() {
  return COTES.map(([s]) => {
    const h = [AR.hanche[0], AR.hanche[1], 0.125 * s];
    const n = [0.25, 0.7, -0.6 * s];
    return [
      // Aile de l'ilium (pointe de la hanche, pointe du sacrum), col, ischium, pubis.
      cone([-0.4, 1.375, 0.195 * s], h, 0.034, 0.026, { aplat: [n, 0.5], k: 0.04 }),
      cone([-0.4, 1.38, 0.19 * s], [-0.5, 1.435, 0.05 * s], 0.034, 0.03, { aplat: [n, 0.4], k: 0.04 }),
      cone([-0.43, 1.385, 0.14 * s], h, 0.065, 0.024, { aplat: [n, 0.24], k: 0.05 }),
      cone([-0.47, 1.41, 0.08 * s], h, 0.05, 0.024, { aplat: [n, 0.28], k: 0.05 }),
      ellipsoide(h, [0.042, 0.04, 0.03], { k: 0.02 }),
      cone(h, [-0.83, 1.15, 0.085 * s], 0.026, 0.024, { k: 0.02 }),
      cone([-0.8, 1.15, 0.09 * s], [-0.85, 1.165, 0.06 * s], 0.026, 0.022, { k: 0.02 }),
      cone([-0.61, 1.09, 0.1 * s], [-0.62, 1.055, 0.0], 0.019, 0.022, { k: 0.02 }),
      cone([-0.62, 1.055, 0.015 * s], [-0.76, 1.08, 0.02 * s], 0.02, 0.02, { aplat: [[0, 1, 0], 0.6], k: 0.02 }),
      cone([-0.76, 1.085, 0.02 * s], [-0.82, 1.14, 0.07 * s], 0.02, 0.022, { k: 0.02 }),
      ellipsoide(p2(h, 0.022 * s), [0.03, 0.03, 0.016], { op: '-', k: 0.004 }),
    ];
  });
}
const p2 = (h, dz) => [h[0], h[1], h[2] + dz];

const OS = hex('#d3c4a0');
const OMBRE = hex('#94784c');
const IVOIRE = hex('#e2d6b8');
/** Teinte d'os : ivoire, plus jaune dans les creux et sous l'os. */
export const teinteOs = ([x, y, z], [, ny]) => teinter(teinter(OS, IVOIRE, 0.5 + 0.5 * ny), OMBRE, 0.12 + 0.12 * Math.sin(x * 23 + y * 31) * Math.sin(z * 37 + y * 17));

const [G, D] = COTES.map(([s, c]) => anterieur(s, c));
const [PG, PD] = COTES.map(([s, c]) => posterieur(s, c));
const deux = (k) => [...G[k], ...D[k]];
const deuxP = (k) => [...PG[k], ...PD[k]];
const q = caudales();
const lot = (formes, plus = {}) => [{ formes, ...plus }];

const CHEVAL_SQUELETTE = {
  nom: 'cheval-squelette',
  pas: 5,
  erreur: 0.2,
  os: 'corps',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', os: 'tete', pas: 4, lots: lot(crane()) },
    { id: 'mandibule', os: 'tete', pas: 4, lots: lot(mandibule()) },
    { id: 'dents', os: 'tete', pas: 2.4, couleur: '#e6d9b2', lots: [...lot(dents('haut')), ...lot(dents('bas'))] },
    { id: 'cervicales', os: 'cou', pas: 4.5, lots: cervicales() },
    { id: 'colonne', pas: 4, lots: [...thoraciques(), ...lombaires()] },
    { id: 'sacrum', lots: lot(sacrum(), { pas: 4.5 }) },
    { id: 'caudales', pas: 2.5, lots: [...q.q(0, 6).map((l) => ({ ...l, os: 'q1' })), ...q.q(6, 11).map((l) => ({ ...l, os: 'q2' })), ...q.q(11, 15).map((l) => ({ ...l, os: 'q3' }))] },
    { id: 'cotes', pas: 3.4, erreur: 0.3, lots: cotes },
    { id: 'cartilages', pas: 4, couleur: '#b9c4c2', lots: lot(cartilages()) },
    { id: 'sternum', lots: lot(sternum) },
    { id: 'omoplate', pas: 4, lots: deux('omoplate') },
    { id: 'humerus', lots: deux('humerus') },
    { id: 'radius', lots: deux('radius') },
    { id: 'carpe', pas: 3, lots: deux('carpe') },
    { id: 'canon', pas: 4, lots: [...deux('canon'), ...deuxP('canon')] },
    { id: 'doigt', pas: 3.5, lots: [...deux('doigt'), ...deuxP('doigt')] },
    { id: 'bassin', lots: lot(bassin()) },
    { id: 'femur', lots: deuxP('femur') },
    { id: 'rotule', pas: 4, lots: deuxP('rotule') },
    { id: 'tibia', lots: deuxP('tibia') },
    { id: 'tarse', pas: 3.5, lots: deuxP('tarse') },
  ],
};
export default CHEVAL_SQUELETTE;
export { DORSALES, courbe };
