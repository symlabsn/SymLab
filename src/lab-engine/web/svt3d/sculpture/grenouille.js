// Grenouille sculptée (grenouille des mares de savane, type Ptychadena), assise : tête plate au
// museau pointu, gros yeux saillants sur le dessus, tympan rond derrière l'œil, plis de peau le
// long du dos, bosse du bassin, longues pattes arrière repliées en Z aux orteils palmés, pattes
// avant courtes à quatre doigts. Environ 7 cm du museau au cloaque. Mètres, sol à y = 0, museau
// vers +x ; le squelette de radiographie (SQUELETTE_GRENOUILLE, plus bas) suit les mêmes
// articulations et tient donc dedans. La
// teinte du dos est donnée par le site ; ici le dos est blanc (teinté), le reste coloré.
import { cone, ellipsoide, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Y = [0, 1, 0];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
/** Articulations de la patte arrière du côté s (±1), et bouts des cinq orteils. */
export function articulationsArriere(s) {
  const z = (v) => v * s;
  const [hanche, genou, cheville, talon, pied] = [[-0.018, 0.013, z(0.012)], [0.002, 0.0115, z(0.031)], [-0.028, 0.0062, z(0.033)], [-0.027, 0.0035, z(0.031)], [-0.002, 0.0018, z(0.047)]];
  const bouts = [0, 1, 2, 3, 4].map((k) => {
    const a = 0.75 - k * 0.32;
    const L = [0.007, 0.01, 0.014, 0.019, 0.013][k];
    return [pied[0] + Math.cos(a) * L, 0.0011, pied[2] + Math.sin(a) * L * s];
  });
  return { hanche, genou, cheville, talon, pied, bouts };
}

/** Articulations de la patte avant du côté s (±1), et bouts des quatre doigts. */
export function articulationsAvant(s) {
  const z = (v) => v * s;
  const [epaule, coude, main] = [[0.016, 0.0135, z(0.011)], [0.022, 0.0068, z(0.021)], [0.029, 0.0017, z(0.019)]];
  const bouts = [0, 1, 2, 3].map((k) => {
    const a = 0.55 - k * 0.42;
    const L = [0.0045, 0.0062, 0.0058, 0.0042][k];
    return [main[0] + Math.cos(a) * L, 0.001, main[2] + Math.sin(a) * L * s];
  });
  return { epaule, coude, main, bouts };
}

/** Os d'animation : corps, gorge, et pour chaque patte les segments qui se déplient pour sauter. */
export const OS_GRENOUILLE = {
  corps: [0, 0.015, 0],
  gorge: [0.025, 0.0095, 0],
  ...Object.fromEntries(
    COTES.flatMap(([s, c]) => {
      const r = articulationsArriere(s);
      const v = articulationsAvant(s);
      return [[`cuisse${c}`, r.hanche], [`jambe${c}`, r.genou], [`pied${c}`, r.cheville], [`bras${c}`, v.epaule], [`avantBras${c}`, v.coude]];
    }),
  ),
};
export const PARENT_GRENOUILLE = { corps: 'racine', gorge: 'corps', ...Object.fromEntries(COTES.flatMap(([, c]) => [[`cuisse${c}`, 'corps'], [`jambe${c}`, `cuisse${c}`], [`pied${c}`, `jambe${c}`], [`bras${c}`, 'corps'], [`avantBras${c}`, `bras${c}`]])) };

function patteArriere(s, cote) {
  const c = (e) => ({ os: `pied${cote}`, ...e });
  const { hanche, genou, cheville, talon, pied, bouts } = articulationsArriere(s);
  const f = [
    // Cuisse musclée, jambe, tarse allongé posé au sol.
    cone(hanche, genou, 0.0082, 0.0056, c({ os: `cuisse${cote}`, k: 0.006 })),
    cone(genou, cheville, 0.0054, 0.0034, c({ os: `jambe${cote}`, k: 0.003 })),
    cone(talon, pied, 0.0031, 0.0022, c({ aplat: [Y, 0.75], k: 0.002 })),
  ];
  // Cinq orteils longs et fins, palmure entre eux.
  for (const b of bouts) {
    f.push(cone(pied, b, 0.0012, 0.0007, c({ matiere: 'doigt', k: 0.001 })));
    f.push(ellipsoide(b, [0.0011, 0.0008, 0.0011], c({ matiere: 'doigt', k: 0.0005 })));
  }
  for (let k = 0; k < 4; k++) {
    const m = [(pied[0] + bouts[k][0] + bouts[k + 1][0]) / 3, 0.0009, (pied[2] + bouts[k][2] + bouts[k + 1][2]) / 3];
    const d = Math.hypot(bouts[k][0] - bouts[k + 1][0], bouts[k][2] - bouts[k + 1][2]);
    const a = Math.atan2(m[2] - pied[2], m[0] - pied[0]);
    f.push(ellipsoide(m, [Math.hypot(m[0] - pied[0], m[2] - pied[2]) * 0.95, 0.0005, d * 0.42], c({ rot: [0, -a, 0], matiere: 'palmure', k: 0.0008 })));
  }
  return f;
}

function patteAvant(s, cote) {
  const c = (e) => ({ os: `avantBras${cote}`, ...e });
  const { epaule, coude, main, bouts } = articulationsAvant(s);
  const f = [cone(epaule, coude, 0.0042, 0.0032, c({ os: `bras${cote}`, k: 0.004 })), cone(coude, main, 0.0031, 0.0021, c({ k: 0.002 }))];
  for (const b of bouts) {
    f.push(cone(main, b, 0.001, 0.00065, c({ matiere: 'doigt', k: 0.0008 })));
    f.push(ellipsoide(b, [0.0009, 0.0007, 0.0009], c({ matiere: 'doigt', k: 0.0004 })));
  }
  return f;
}

/**
 * Squelette de radiographie (format de Squelette, especes.jsx) : colonne courte de neuf vertèbres,
 * urostyle, crâne plat, ceintures, et os des pattes sur les mêmes articulations que la peau.
 */
export const SQUELETTE_GRENOUILLE = (() => {
  const os = [[[[-0.006, 0.0222, 0], [-0.014, 0.0216, 0], [-0.022, 0.0204, 0]], 0.0012]];
  for (const [s] of COTES) {
    const { hanche, genou, cheville, talon, pied, bouts } = articulationsArriere(s);
    const cotyle = [hanche[0] + 0.001, 0.0145, 0.007 * s];
    os.push([[cotyle, [-0.01, 0.0185, 0.0055 * s], [-0.004, 0.0218, 0.0038 * s]], 0.0011]);
    os.push([[cotyle, [hanche[0] + 0.004, hanche[1], hanche[2]], genou], 0.0015]);
    os.push([[genou, cheville], 0.0013]);
    os.push([[cheville, talon, pied], 0.00095]);
    for (const b of bouts) os.push([[pied, b], 0.00048]);
    const { epaule, coude, main, bouts: doigts } = articulationsAvant(s);
    os.push([[[0.012, 0.0195, 0.003 * s], [0.0145, 0.0165, 0.0075 * s], epaule], 0.0011]);
    os.push([[epaule, coude], 0.0012]);
    os.push([[coude, main], 0.001]);
    for (const b of doigts) os.push([[main, b], 0.00042]);
  }
  return {
    vertebres: [[[0.02, 0.0222, 0], [0.008, 0.0228, 0], [-0.006, 0.0222, 0]], 9, 0.0022],
    crane: [[0.026, 0.0185, 0], [0.012, 0.0038, 0.0115]],
    os,
  };
})();

function formes() {
  const c = (e) => ({ os: 'corps', ...e });
  const g = (e) => ({ os: 'gorge', ...e });
  const f = [
    // Corps en poire, bosse du bassin, flancs ; tête plate, museau pointu, gorge (sac vocal).
    ellipsoide([0.002, 0.0175, 0], [0.028, 0.0108, 0.0172], c({ rot: [0, 0, 0.08], k: 0.008 })),
    ellipsoide([-0.013, 0.0215, 0], [0.013, 0.0068, 0.0108], c({ k: 0.008 })),
    ellipsoide([0.022, 0.0188, 0], [0.0155, 0.0078, 0.0148], c({ k: 0.006 })),
    cone([0.026, 0.0182, 0], [0.0395, 0.0152, 0], 0.0105, 0.0032, c({ aplat: [Y, 0.6], k: 0.005 })),
    ellipsoide([0.022, 0.0118, 0], [0.0145, 0.0048, 0.0122], g({ k: 0.005 })),
  ];
  for (const [s, cote] of COTES) {
    // Bourrelet de l'œil (l'œil lui-même est ajouté par le site), tympan, plis dorsolatéraux.
    f.push(ellipsoide([0.0222, 0.0242, 0.0098 * s], [0.0062, 0.0042, 0.0056], c({ k: 0.003 })));
    f.push(ellipsoide([0.0128, 0.0198, 0.0149 * s], [0.0033, 0.0033, 0.0011], c({ matiere: 'tympan', rot: [0, 0.45 * s, 0], k: 0.0015 })));
    f.push(cone([0.016, 0.0255, 0.0072 * s], [-0.022, 0.0236, 0.0085 * s], 0.0011, 0.0009, c({ matiere: 'pli', k: 0.0016 })));
    // Fente de la bouche, narines.
    f.push(cone([0.0398, 0.0148, 0.0012 * s], [0.012, 0.0145, 0.0138 * s], 0.0005, 0.0005, c({ op: '-', k: 0.0004 })));
    f.push(ellipsoide([0.0352, 0.0182, 0.0032 * s], [0.0008, 0.0007, 0.0007], c({ op: '-', k: 0.0003 })));
    f.push(patteArriere(s, cote), patteAvant(s, cote));
  }
  return f;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  dos: hex('#ffffff'),
  raie: hex('#e8f0c0'),
  tache: hex('#3d3a24'),
  flanc: hex('#b9a77a'),
  ventre: hex('#f0e8cc'),
  levre: hex('#e8e2bf'),
  tympan: hex('#7a5a3a'),
  doigt: hex('#c9b98e'),
  palmure: hex('#a89a72'),
};
const T = TEINTES;

/** Part « dos » (teintée par le site) d'un point de la peau. */
export function partDos(y, ny) {
  return lisse(-0.05, 0.45, ny) * lisse(0.0028, 0.0055, y);
}

function couleur([x, y, z], mat, n) {
  // Dos blanc (teinté sur le site), raie claire au milieu, grosses taches sombres ; flancs fauves,
  // ventre crème, lèvre claire ; pattes barrées de sombre.
  const dos = partDos(y, n[1]);
  let c = mix(T.flanc, T.dos, dos);
  c = mix(c, T.raie, lisse(0.0018, 0.0006, Math.abs(z)) * lisse(0.032, 0.026, x) * dos * 0.9);
  const tache = lisse(0.55, 0.85, Math.sin(x * 430 + 1.2) * Math.sin(z * 380 + Math.sin(x * 200))) * lisse(0.0025, 0.004, Math.abs(z));
  c = mix(c, T.tache, tache * 0.75);
  c = mix(c, T.ventre, lisse(-0.15, -0.6, n[1]) + lisse(0.006, 0.003, y) * lisse(0.008, 0.012, Math.abs(z)) * 0);
  c = mix(c, T.levre, lisse(0.0012, 0.0004, Math.abs(y - 0.0152)) * lisse(0.02, 0.026, x) * lisse(0.3, -0.2, n[1]));
  // Barres sombres en travers des pattes arrière.
  const patte = lisse(0.017, 0.024, Math.abs(z));
  c = mix(c, T.tache, patte * lisse(0.5, 0.8, Math.sin((x - 0.4 * Math.abs(z)) * 520)) * 0.7 * lisse(-0.2, 0.3, n[1]));
  if (mat.tympan) c = mix(c, T.tympan, mat.tympan);
  if (mat.pli) c = mix(c, mix(T.raie, T.flanc, 0.3), mat.pli * 0.6);
  if (mat.doigt) c = mix(c, T.doigt, mat.doigt);
  if (mat.palmure) c = mix(c, T.palmure, mat.palmure);
  return c;
}

const GRENOUILLE = {
  nom: 'grenouille',
  pas: 0.25,
  triangles: 18000,
  erreur: 0.0004,
  os: Object.keys(OS_GRENOUILLE),
  matieres: ['peau', 'tympan', 'pli', 'doigt', 'palmure'],
  occlusion: { pas: 0.0009, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.002 },
  formes,
  couleur,
};
export default GRENOUILLE;

export { formes };
export function champ() {
  return scene(formes());
}
