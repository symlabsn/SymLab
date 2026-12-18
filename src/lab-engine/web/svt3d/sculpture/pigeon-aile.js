// Ailes déployées du pigeon biset (voir pigeon.js) : bord d'attaque épais (os, muscles,
// patagium), couvertures en trois rangs étagés (petites, moyennes, grandes), couvertures
// primaires sur la main, dessous pâle. Les rémiges restent des plumes séparées, glissées sous les
// couvertures. Chaque partie suit son os (bras, avant-bras, main) : l'aile se plie au coude et au
// poignet pendant la remontée.
import { cone, ellipsoide } from './sdf.js';
import { lisse } from '../bruit.js';
import { COTES, tronc } from './pigeon.js';

const Y = [0, 1, 0];

function aile(s, c) {
  const e = (x) => ({ os: `epaule${c}`, ...x });
  const h = (x) => ({ os: `hum${c}`, ...x });
  const u = (x) => ({ os: `ulna${c}`, ...x });
  const m = (x) => ({ os: `main${c}`, ...x });
  return [
    // Racine (muscles pectoraux sous la peau de l'épaule), bord d'attaque.
    ellipsoide([0.02, 0.0245, 0.026 * s], [0.017, 0.0065, 0.011], e({ k: 0.004 })),
    cone([0.03, 0.0242, 0.02 * s], [0.031, 0.0245, 0.069 * s], 0.0052, 0.0042, h({ aplat: [Y, 0.72], k: 0.004 })),
    cone([0.031, 0.0245, 0.069 * s], [0.031, 0.0242, 0.124 * s], 0.0042, 0.0033, u({ aplat: [Y, 0.7], k: 0.003 })),
    cone([0.031, 0.0242, 0.124 * s], [0.0275, 0.0232, 0.18 * s], 0.0033, 0.0015, m({ aplat: [Y, 0.7], k: 0.003 })),
    // Grandes couvertures (bras, avant-bras) et couvertures primaires (main).
    ellipsoide([0.0105, 0.0238, 0.046 * s], [0.0255, 0.0042, 0.027], h({ k: 0.003, matiere: 'grande' })),
    ellipsoide([0.0115, 0.0238, 0.096 * s], [0.0225, 0.0038, 0.031], u({ k: 0.003, matiere: 'grande' })),
    ellipsoide([0.0165, 0.0234, 0.149 * s], [0.0175, 0.0026, 0.032], m({ rot: [0, 0.25 * s, 0], k: 0.003, matiere: 'primaire' })),
    // Moyennes puis petites couvertures, chaque rang un peu plus haut : on voit l'étagement.
    ellipsoide([0.0185, 0.0252, 0.046 * s], [0.0175, 0.0026, 0.025], h({ k: 0.0008 })),
    ellipsoide([0.0195, 0.0251, 0.096 * s], [0.0155, 0.0024, 0.03], u({ k: 0.0008 })),
    ellipsoide([0.026, 0.0262, 0.046 * s], [0.0105, 0.0022, 0.025], h({ k: 0.0008 })),
    ellipsoide([0.026, 0.026, 0.096 * s], [0.0095, 0.002, 0.03], u({ k: 0.0008 })),
  ];
}

function formes() {
  return COTES.map(([s, c]) => aile(s, c));
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const DESSUS = hex('#9ba2ac');
const PRIMAIRE = hex('#7a8089');
const DESSOUS = hex('#d6dadf');
const BARRE = hex('#1d1f24');

function couleur([x, y, z], mat, n) {
  let c = mix(DESSUS, PRIMAIRE, mat.primaire ?? 0);
  // Barre noire au bout des grandes couvertures, sur l'aile interne.
  const bord = x + 0.0012 * Math.sin(z * 1500);
  const barre = lisse(-0.0145, -0.0115, bord) * (1 - lisse(-0.0045, -0.0015, bord)) * lisse(0.1, 0.08, Math.abs(z)) * lisse(-0.2, 0.3, n[1]);
  c = mix(c, BARRE, barre * 0.95 * (mat.grande ?? 0));
  // Dessous de l'aile pâle (axillaires blanchâtres).
  c = mix(c, DESSOUS, lisse(0.15, -0.35, n[1]));
  const g = 0.03 * Math.sin(x * 1200 + z * 300) * Math.sin(z * 900);
  return c.map((v) => v * (1 + g));
}

const AILE = {
  nom: 'pigeon-aile',
  pas: 0.5,
  triangles: 14000,
  erreur: 0.0006,
  os: COTES.flatMap(([, c]) => [`epaule${c}`, `hum${c}`, `ulna${c}`, `main${c}`]),
  matieres: ['couverture', 'grande', 'primaire'],
  occlusion: { pas: 0.003, n: 4, force: 0.9, etalon: true },
  influences: { douceur: 0.006 },
  formes,
  // Le corps n'ombre que la racine ; rien n'est retiré (l'épaule bouge en vol).
  occulteurs: tronc,
  cacher: false,
  couleur,
};
export default AILE;
