// Anatomie d'un oiseau, écrite dans le repère de la poule sculptée (../poule.js, mètres) et portée
// au pigeon par un atelier déplacé (outils.js). Squelette : crâne léger au bec sans dents, longs os
// du cou, sternum à bréchet, clavicules soudées (fourchette), aile à trois segments, longue patte
// à tarse. Organes : jabot, estomac en deux parties (proventricule, gésier), poumons collés aux
// côtes, sacs aériens, pas de vessie ; ovaire et oviducte chez la poule.
import { fbm3 } from '../../bruit.js';
import { teinteOs } from './cheval-squelette.js';
import { COTES, Z, add, hex, mel, semer, teinter } from './outils.js';

export const nuance = (a, b, f) => ([x, y, z]) => teinter(hex(a), hex(b), 0.5 + 0.9 * fbm3(x * f, y * f, z * f));

/** Squelette. `o` : { corps, tete (ateliers), cou (points), aile(s), patte(s), osc (os porteurs) }. */
export function squelette(o) {
  const { corps: A, tete: H, cou, osc, pas } = o;
  const crane = [
    // Boîte crânienne ronde et mince, grande orbite, bec supérieur, arcade, base du crâne.
    H.E([0.141, 0.3755, 0], [0.0165, 0.0135, 0.0125], { k: 0.004 }),
    H.E([0.157, 0.379, 0], [0.013, 0.0075, 0.0085], { rot: [0, 0, -0.3], k: 0.004 }),
    H.C([0.16, 0.3735, 0], [0.1885, 0.3605, 0], 0.0062, 0.0012, { aplat: [Z, 0.7], k: 0.004 }),
    COTES.map(([s]) => [
      H.T([[0.137, 0.366, 0.0095 * s], [0.152, 0.3645, 0.0085 * s], [0.168, 0.3645, 0.004 * s]], 0.0012, { k: 0.002 }),
      H.E([0.154, 0.374, 0.0085 * s], [0.0092, 0.0088, 0.0072], { op: '-', k: 0.0015 }),
      H.E([0.1705, 0.3695, 0.0042 * s], [0.0052, 0.0016, 0.0022], { rot: [0, 0, -0.4], op: '-', k: 0.0006 }),
    ]),
    H.E([0.129, 0.3685, 0], [0.004, 0.004, 0.004], { k: 0.003 }),
  ];
  const mandibule = COTES.map(([s]) => [H.C([0.135, 0.364, 0.0098 * s], [0.16, 0.3585, 0.0065 * s], 0.0017, 0.0019, { k: 0.002 }), H.C([0.16, 0.3585, 0.0065 * s], [0.1835, 0.3565, 0.0002 * s], 0.0019, 0.0012, { k: 0.002 })]);
  // Anneau d'os autour de l'œil (sclérotique) : typique des oiseaux.
  const anneaux = COTES.map(([s]) => ({ formes: Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * 2 * Math.PI; return H.E([0.154 + 0.0058 * Math.cos(t), 0.374 + 0.0058 * Math.sin(t), 0.0098 * s], [0.0019, 0.0019, 0.0006], { k: 0.0008 }); }), os: osc.tete, pas: pas * 0.45 }));
  const nCou = o.vertebresCou;
  const cervicales = semer(cou, nCou).map(({ p, d }, i) => {
    const g = o.rCou * (0.8 + 0.35 * (i / nCou));
    const f = i / (nCou - 1);
    return { formes: A.brut.V(p, d, { r: g, l: o.lCou, epine: i < 2 || i > nCou - 4 ? 0.8 : 0.25, large: 0.7, haut: [-d[1], d[0], 0].map((v) => -v), ep: 0.5 }), os: f < 0.18 ? osc.tete : f < 0.82 ? osc.cou : osc.corps };
  });
  const DOS = [[0.056, 0.2625, 0], [0.03, 0.269, 0], [0.0, 0.273, 0]];
  const dorsales = semer(DOS, 7);
  const colonne = [
    ...dorsales.map(({ p, d }) => ({ formes: A.V(p, d, { r: 0.0033, l: 0.0088, epine: 1.7, large: 1.1, ep: 0.35 }) })),
    { formes: [A.C([0.0, 0.273, 0], [-0.078, 0.2785, 0], 0.0042, 0.003), A.C([0.0, 0.279, 0], [-0.045, 0.283, 0], 0.0022, 0.0015, { aplat: [Z, 0.6], k: 0.004 })] },
  ];
  // Queue : quelques vertèbres libres, puis le pygostyle, lame qui porte les rectrices.
  const queue = [...semer([[-0.083, 0.2815, 0], [-0.108, 0.295, 0]], 5).map(({ p, d }) => ({ formes: A.V(p, d, { r: 0.0026, l: 0.005, epine: 1, large: 1.4 }) })), { formes: [A.C([-0.112, 0.2965, 0], [-0.129, 0.3115, 0], 0.0055, 0.0035, { aplat: [Z, 0.3] }), A.C([-0.111, 0.296, 0], [-0.116, 0.3, 0], 0.003, 0.003)] }];
  const cotes = COTES.flatMap(([s]) =>
    dorsales.map(({ p }, i) => {
      const w = 0.028 + 0.0115 * Math.sin((i / 6) * Math.PI * 0.75);
      const y0 = 0.216 - i * 0.001;
      const bas = [0.055 - i * 0.0165, 0.1865 + i * 0.0012, 0.014 * s];
      const f = [A.T([[p[0], p[1], 0.003 * s], [p[0] - 0.002, p[1] - 0.0015, 0.65 * w * s], [p[0] - 0.007, 0.243, w * s], [p[0] - 0.011, y0, 0.96 * w * s]], 0.00155, { k: 0.0008, aplat: [Z, 0.7] }, 9)];
      if (i > 0 && i < 6) {
        // Côte sternale et crochet (processus unciné) qui relie une côte à la suivante.
        f.push(A.T([[p[0] - 0.011, y0, 0.96 * w * s], [p[0] - 0.003, y0 - 0.018, 0.72 * w * s], bas], 0.0013, { k: 0.0008 }, 7));
        f.push(A.C([p[0] - 0.008, 0.238, w * s], [p[0] - 0.0215, 0.243, w * 1.015 * s], 0.0014, 0.0009, { k: 0.001 }));
      }
      return { formes: f, pas: pas * 0.62 };
    }),
  );
  const b = o.brechet;
  const sternum = [
    // Plaque creuse et bréchet : la quille où s'attachent les muscles du vol.
    COTES.map(([s]) => A.C([0.072, 0.194, 0.009 * s], [-0.052, 0.19, 0.008 * s], 0.0125, 0.0085, { aplat: [[0, 1, 0.35 * s], 0.13], k: 0.003 })),
    A.C([0.071, 0.186, 0], [-0.05, 0.186, 0], 0.012 * b, 0.006, { aplat: [Z, 0.13], k: 0.002 }),
    A.C([0.069, 0.1865 - 0.0125 * b, 0], [-0.048, 0.184, 0], 0.0016, 0.0013, { k: 0.002 }),
    A.C([0.066, 0.186 - 0.006 * b, 0], [0.0, 0.186, 0], 0.01 * b, 0.006, { aplat: [Z, 0.12], k: 0.003 }),
  ];
  const E = o.epaule ?? [0.06, 0.247, 0.031];
  const z = (p, s) => [p[0], p[1], p[2] * s];
  const ceinture = COTES.map(([s, c]) => ({
    coracoide: { formes: [A.L([0.069, 0.197, 0.01 * s], z(E, s), 0.0029, { ta: 1.7, tb: 1.4 })] },
    scapula: { formes: [A.C(z(E, s), [0.01, 0.2655, 0.022 * s], 0.0036, 0.0036, { aplat: [[0, 0.35, s], 0.35] }), A.C([0.01, 0.2655, 0.022 * s], [-0.028, 0.27, 0.0195 * s], 0.0036, 0.0022, { aplat: [[0, 0.35, s], 0.35] })] },
    c,
  }));
  const fourchette = COTES.map(([s]) => A.T([z(E, s), [0.082, 0.228, 0.019 * s], [0.0845, 0.205, 0.0045 * s], [0.0825, 0.198, 0]], 0.0015, { k: 0.001 }, 12));
  const bassin = COTES.map(([s]) => [
    A.C([0.008, 0.274, 0.009 * s], [-0.03, 0.271, 0.02 * s], 0.0095, 0.012, { aplat: [[0, 1, 0.75 * s], 0.18], k: 0.004 }),
    A.C([-0.03, 0.268, 0.021 * s], [-0.072, 0.262, 0.022 * s], 0.014, 0.012, { aplat: [[0, 0.45, s], 0.14], k: 0.004 }),
    A.C([-0.03, 0.243, 0.024 * s], [-0.086, 0.236, 0.02 * s], 0.0022, 0.0015, { k: 0.003 }),
    A.E([-0.017, 0.2505, 0.0245 * s], [0.0062, 0.0062, 0.0042], { k: 0.003 }),
    A.E([-0.017, 0.2505, 0.0285 * s], [0.0042, 0.0042, 0.0032], { op: '-', k: 0.0006 }),
    A.E([-0.041, 0.2545, 0.025 * s], [0.006, 0.0042, 0.006], { op: '-', k: 0.001 }),
  ]);
  const lot = (formes, plus = {}) => [{ formes, ...plus }];
  return [
    { id: 'crane', os: osc.tete, pas: pas * 0.55, lots: lot(crane) },
    { id: 'mandibule', os: osc.tete, pas: pas * 0.45, lots: lot(mandibule) },
    { id: 'orbite', os: osc.tete, lots: anneaux },
    { id: 'cervicales', pas: pas * 0.6, lots: cervicales },
    { id: 'colonne', os: osc.corps, pas: pas * 0.65, lots: colonne },
    { id: 'caudales', os: osc.queue, pas: pas * 0.55, lots: queue },
    { id: 'cotes', os: osc.corps, lots: cotes },
    { id: 'sternum', os: osc.corps, pas: pas * 0.55, lots: lot(sternum) },
    { id: 'coracoide', os: osc.corps, pas: pas * 0.6, lots: ceinture.map((c) => c.coracoide) },
    { id: 'omoplate', os: osc.corps, pas: pas * 0.5, lots: ceinture.map((c) => c.scapula) },
    { id: 'fourchette', os: osc.corps, pas: pas * 0.5, lots: lot(fourchette) },
    { id: 'bassin', os: osc.corps, pas: pas * 0.55, lots: lot(bassin) },
    ...o.membres,
  ].map((p) => ({ couleur: teinteOs, ...p }));
}

/**
 * Os d'une aile et d'une patte à partir de leurs articulations (repère de l'animal), épaisseur r.
 * Renvoie les pièces humérus, avant-bras, main, fémur, tibia, tarse, doigts.
 */
export function membres({ aile, patte, r, pas, B }) {
  const pieces = { humerus: [], radius: [], main: [], femur: [], tibia: [], tarse: [], doigts: [] };
  for (const [s, c] of COTES) {
    const w = aile(s, c);
    const l = patte(s, c);
    pieces.humerus.push({ formes: [B.L(w.epaule, w.coude, r * 1.15, { ta: 1.9, tb: 1.5, axe: w.axe })], os: w.os[0] });
    const e = add([0, 0, 0], w.axe, r * 1.35);
    pieces.radius.push({ formes: [B.L(add(w.coude, e, -1), add(w.poignet, e, -0.5), r * 0.95, { ta: 1.6, tb: 1.3, axe: w.axe })], os: w.os[1] });
    pieces.radius.push({ formes: [B.L(add(w.coude, e), add(w.poignet, e, 0.8), r * 0.62, { ta: 1.4, tb: 1.4, axe: w.axe })], os: w.os[1] });
    // Main : deux métacarpiens soudés aux bouts, pouce (alule), doigt principal.
    const m = mel(w.poignet, w.bout, 0.55);
    pieces.main.push({ formes: [B.L(add(w.poignet, e, 0.5), add(m, e, 0.5), r * 0.8, { ta: 1.7, tb: 1.2, axe: w.axe }), B.C(add(w.poignet, e, -0.6), add(m, e, -0.5), r * 0.42, r * 0.42, { k: r })], os: w.os[2] });
    pieces.main.push({ formes: [B.C(add(m, e, 0.5), mel(w.poignet, w.bout, 0.8), r * 0.95, r * 0.6, { k: r * 0.5 }), B.C(mel(w.poignet, w.bout, 0.81), w.bout, r * 0.6, r * 0.25, { k: 0 })], os: w.os[2] });
    pieces.main.push({ formes: [B.C(add(w.poignet, e, 1.6), add(mel(w.poignet, w.bout, 0.3), e, 2.6), r * 0.6, r * 0.25)], os: w.os[2] });
    pieces.femur.push({ formes: [B.L(l.hanche, l.genou, r * 1.2, { ta: 1.35, tb: 1.6 }), B.C(l.hanche, add(l.hanche, [0, 0.0, -r * 2.4 * s]), r * 1.1, r * 1.1, { k: r })], os: l.os[0] });
    pieces.femur.push({ formes: [B.E(add(l.genou, [r * 2.4, r * 0.6, 0]), [r * 0.8, r * 1.2, r * 1.2])], os: l.os[0] });
    pieces.tibia.push({ formes: [B.L(add(l.genou, [r * 0.2, -r * 2.2, 0]), add(l.cheville, [0, r * 1.2, 0]), r * 1.15, { ta: 1.75, tb: 1.45, milieu: 0.78 })], os: l.os[1] });
    pieces.tibia.push({ formes: [B.C(add(l.genou, [-r * 0.6, -r * 2.4, r * 1.9 * s]), add(mel(l.genou, l.cheville, 0.6), [-r * 0.4, 0, r * 0.9 * s]), r * 0.65, r * 0.2)], os: l.os[1] });
    pieces.tarse.push({ formes: [B.L(add(l.cheville, [0, -r * 1.3, 0]), l.pied, r * 1.05, { ta: 1.45, tb: 1.55 })], os: l.os[2] });
    for (const d of l.doigts) {
      // Phalanges séparées par de petites articulations, griffe osseuse au bout.
      const n = d.n;
      for (let i = 0; i < n; i++) {
        const a = mel(d.a, d.b, i / n + 0.02);
        const b2 = mel(d.a, d.b, (i + 1) / n - 0.02);
        pieces.doigts.push({ formes: i === n - 1 ? [B.C(a, add(b2, [0, -r * 0.4, 0]), r * 0.55, r * 0.12)] : [B.L(a, b2, r * (0.66 - i * 0.07), { ta: 1.25, tb: 1.25, milieu: 0.8 })], os: l.os[3] });
      }
    }
  }
  const P = { humerus: 0.6, radius: 0.5, main: 0.45, femur: 0.6, tibia: 0.6, tarse: 0.55, doigts: 0.38 };
  return Object.entries(pieces).map(([id, lots]) => ({ id, pas: pas * P[id], lots }));
}

/** Organes. `o` : { corps, tete, cou (trachée, œsophage : points), osc, pas, poule: ponte ou non }. */
export function organes(o) {
  const { corps: A, tete: H, osc, pas, ponte } = o;
  const poumon = (s) => [
    A.E([0.012, 0.2555, 0.0165 * s], [0.031, 0.0115, 0.0145], { rot: [0, 0, 0.12], k: 0.004 }),
    // Empreintes des côtes sur le dos du poumon.
    ...Array.from({ length: 5 }, (_, i) => A.C([0.032 - i * 0.0105, 0.27, 0.008 * s], [0.028 - i * 0.0105, 0.252, 0.034 * s], 0.0014, 0.0014, { op: '-', k: 0.002 })),
  ];
  const coeur = [
    A.C([0.043, 0.224, 0.0], [0.0275, 0.2005, 0.003], 0.0125, 0.0045, { k: 0.004 }),
    A.E([0.05, 0.2305, 0.007], [0.0075, 0.0058, 0.0062], { k: 0.002 }),
    A.E([0.045, 0.2315, -0.007], [0.0085, 0.006, 0.0068], { k: 0.002 }),
  ];
  const foie = COTES.map(([s]) => [
    A.E([0.02, 0.196, 0.0165 * s], [0.032, 0.0175, 0.0125], { rot: [0, 0, 0.15], k: 0.004 }),
    A.E([-0.003, 0.1925, 0.0165 * s], [0.021, 0.0125, 0.0105], { k: 0.005 }),
  ]).concat([A.E([0.03, 0.2065, 0], [0.0155, 0.0155, 0.0135], { op: '-', k: 0.003 })]);
  const gesier = [
    A.E([-0.026, 0.2005, 0.0165], [0.0215, 0.0185, 0.0125], { rot: [0, 0, 0.35], k: 0.004 }),
    A.E([-0.0385, 0.206, 0.0165], [0.0085, 0.0105, 0.0085], { k: 0.004 }),
    A.E([-0.0135, 0.1945, 0.0165], [0.0085, 0.0095, 0.0085], { k: 0.004 }),
  ];
  const proventricule = [A.T([[0.02, 0.2345, 0.004], [0.004, 0.2285, 0.008], [-0.014, 0.216, 0.0125]], (t) => 0.0052 + 0.0032 * Math.sin(t * Math.PI), { k: 0.003 }, 12)];
  // Duodénum en épingle autour du pancréas, puis anses du jéjunum et de l'iléon.
  const duodenum = [[-0.012, 0.192, 0.024], [-0.018, 0.181, 0.0275], [-0.045, 0.176, 0.026], [-0.066, 0.181, 0.021], [-0.0685, 0.19, 0.0215], [-0.048, 0.188, 0.0275], [-0.026, 0.1865, 0.0275]];
  const anses = [];
  for (let i = 0; i < 7; i++) {
    const x = -0.036 - i * 0.0062;
    const b = i % 2;
    const [y0, y1] = [0.232 - i * 0.0008, 0.2045 + 0.002 * Math.sin(i * 2.2)];
    const z = 0.013 + 0.007 * Math.sin(i * 1.9 + 0.6);
    anses.push([x, b ? y1 : y0, z], [x - 0.002, (y0 + y1) / 2, z + 0.004 * Math.cos(i * 2.1)], [x - 0.0035, b ? y0 : y1, z - 0.002]);
  }
  const rGrele = ponte ? 0.0042 : 0.0039;
  const caecums = COTES.map(([s]) => A.T([[-0.077, 0.236, 0.006 * s], [-0.056, 0.226, 0.0185 * s], [-0.04, 0.213, 0.0215 * s], [-0.046, 0.2, 0.0205 * s]], ponte ? (t) => 0.0028 + 0.0036 * t : 0.0028, { k: 0.002 }, 14));
  const cloaque = [A.T([[-0.077, 0.235, 0], [-0.088, 0.243, 0]], 0.0052, { k: 0.003 }, 6), A.E([-0.0955, 0.2495, 0], [0.0105, 0.0095, 0.0095], { rot: [0, 0, 0.6], k: 0.005 })];
  const reins = COTES.map(([s]) => ({ formes: [0, 1, 2].map((i) => A.E([-0.014 - i * 0.0205, 0.2625 - i * 0.0004, 0.0112 * s], [0.0125, 0.0052, 0.0072 + (i === 2 ? 0.0015 : 0)], { k: 0.003 })) }));
  const lot = (formes, plus = {}) => [{ formes, ...plus }];
  const pieces = [
    { id: 'cerveau', os: osc.tete, pas: pas * 0.45, couleur: nuance('#c98f86', '#dcb0a2', 200), lots: lot([COTES.map(([s]) => H.E([0.1425, 0.3795, 0.0042 * s], [0.0085, 0.006, 0.0052], { rot: [0, 0, -0.2], k: 0.001 })), H.E([0.1335, 0.3765, 0], [0.0048, 0.005, 0.0044], { k: 0.001 }), H.C([0.133, 0.372, 0], [0.128, 0.366, 0], 0.0028, 0.002)]) },
    { id: 'trachee', pas: pas * 0.45, couleur: '#c3aca0', lots: o.trachee.map(({ pts, os }) => ({ formes: [A.brut.T(pts, o.rTrachee, {}, 24), semer(pts, Math.round(40 / o.trachee.length)).map(({ p, d }) => A.brut.C(add(p, d, -o.rTrachee * 0.22), add(p, d, o.rTrachee * 0.22), o.rTrachee * 1.16, o.rTrachee * 1.16, { k: o.rTrachee * 0.2 }))], os })) },
    { id: 'poumons', os: osc.corps, pas: pas * 0.8, couleur: nuance('#d47f7c', '#b85a5a', 120), lots: [...COTES.map(([s]) => ({ formes: poumon(s) })), { formes: COTES.map(([s]) => A.T([[0.05, 0.236, 0], [0.036, 0.245, 0.007 * s], [0.02, 0.252, 0.0125 * s]], 0.002, {}, 8)), pas: pas * 0.45, couleur: '#c3aca0' }] },
    { id: 'sacs', os: osc.corps, matiere: 'voile', couleur: '#a9d2ea', lots: [
      ...COTES.map(([s]) => ({ formes: [A.E([-0.03, 0.224, 0.027 * s], [0.041, 0.028, 0.0095], { k: 0.004 })] })),
      ...COTES.map(([s]) => ({ formes: [A.E([0.026, 0.224, 0.0275 * s], [0.0175, 0.0255, 0.0075], { k: 0.004 })] })),
      { formes: [A.E([0.07, 0.242, 0], [0.013, 0.012, 0.017], { k: 0.004 })] },
    ] },
    { id: 'coeur', os: osc.corps, pas: pas * 0.5, couleur: nuance('#86201d', '#a2382e', 90), lots: lot(coeur) },
    { id: 'vaisseaux', os: osc.corps, pas: pas * 0.4, couleur: '#b3261f', lots: lot([A.T([[0.045, 0.229, 0.001], [0.0465, 0.241, -0.002], [0.037, 0.2545, -0.003], [0.01, 0.2605, 0], [-0.07, 0.2645, 0]], (t) => 0.0027 - 0.0013 * t, {}, 22), COTES.map(([s]) => A.T([[0.0455, 0.234, 0], [0.058, 0.24, 0.01 * s], [0.06, 0.244, 0.027 * s]], 0.0016, {}, 9)), COTES.map(([s]) => A.brut.T(o.carotide.map((p) => add(p, [0, 0, o.rTrachee * 0.9 * s])), o.rTrachee * 0.42, {}, 20)).slice(0, 0)]) },
    { id: 'oesophage', pas: pas * 0.5, couleur: '#b9786b', lots: o.oesophage.map(({ pts, os }) => ({ formes: [A.brut.T(pts, o.rTrachee * 0.95, {}, 20)], os })) },
    { id: 'jabot', os: osc.corps, pas: pas * 0.7, couleur: nuance('#cf9a84', '#c18a63', 90), lots: lot(ponte ? [A.E([0.0885, 0.2385, 0.0075], [0.0155, 0.0175, 0.0155], { rot: [0, 0, 0.5], k: 0.005 }), A.T([[0.085, 0.225, 0.006], [0.065, 0.2315, 0.004], [0.04, 0.236, 0.003], [0.02, 0.2345, 0.004]], 0.0032, { k: 0.004 }, 12)] : [COTES.map(([s]) => A.E([0.0885, 0.2385, 0.0115 * s], [0.014, 0.0165, 0.0135], { rot: [0, 0, 0.5], k: 0.004 })), A.T([[0.085, 0.225, 0], [0.065, 0.2315, 0.002], [0.04, 0.236, 0.003], [0.02, 0.2345, 0.004]], 0.0032, { k: 0.004 }, 12)]) },
    { id: 'proventricule', os: osc.corps, pas: pas * 0.55, couleur: nuance('#c98b76', '#b8745f', 120), lots: lot(proventricule) },
    { id: 'gesier', os: osc.corps, pas: pas * 0.6, couleur: ([x, y, z]) => { const [cx, cy, cz] = A.p([-0.026, 0.2005, 0.029]); const d = Math.hypot(x - cx, y - cy, z - cz) / A.s; return teinter(hex('#c9c3b4'), hex('#6d2028'), (d - 0.0075) / 0.006); }, lots: lot(gesier) },
    { id: 'foie', os: osc.corps, pas: pas * 0.7, couleur: nuance('#5f241b', '#7a3524', 90), lots: lot(foie) },
    { id: 'grele', os: osc.corps, pas: pas * 0.5, couleur: nuance('#d09a86', '#b87a68', 100), lots: [{ formes: [A.T(duodenum, rGrele * 1.1, { k: 0.0006 }, 40)] }, { formes: [A.T(anses, rGrele, { k: 0.0004 }, 110)] }] },
    { id: 'pancreas', os: osc.corps, pas: pas * 0.45, couleur: '#dcb48e', lots: lot([A.T([[-0.062, 0.1855, 0.0225], [-0.042, 0.182, 0.0275], [-0.022, 0.184, 0.0285]], 0.0025, { k: 0.002 }, 10)]) },
    { id: 'caecum', os: osc.corps, pas: pas * 0.45, couleur: '#7f7a55', lots: caecums.map((f) => ({ formes: ponte ? [f] : [A.brut.C(A.p([-0.077, 0.236, 0.004]), A.p([-0.072, 0.234, 0.008]), A.s * 0.002, A.s * 0.0018)] })) },
    { id: 'reins', os: osc.corps, pas: pas * 0.5, couleur: nuance('#6b2a22', '#8a4032', 120), lots: reins },
    { id: 'cloaque', os: osc.corps, pas: pas * 0.55, couleur: '#b98274', lots: lot(cloaque) },
  ];
  if (ponte) {
    // Ovaire en grappe (jaunes d'œufs de toutes tailles) et oviducte gauche, un œuf en formation.
    const jaunes = [];
    const graines = [[0.0, 0.2475, 0.009, 0.0092], [-0.015, 0.243, 0.0155, 0.0078], [0.0105, 0.241, 0.0155, 0.0062], [-0.004, 0.238, 0.0185, 0.005], [-0.022, 0.2515, 0.0085, 0.0045], [0.012, 0.2495, 0.0175, 0.0036], [-0.012, 0.2525, 0.018, 0.0034], [-0.0255, 0.2435, 0.0085, 0.0032], [0.003, 0.2545, 0.0165, 0.003], [-0.02, 0.2375, 0.0205, 0.003], [0.017, 0.244, 0.008, 0.0028]];
    for (const [x, y, z, r] of graines) jaunes.push({ formes: [A.E([x, y, z], [r, r, r])] });
    pieces.push({ id: 'ovaire', os: osc.corps, pas: pas * 0.55, couleur: nuance('#e0921f', '#d67d17', 60), lots: jaunes });
    pieces.push({ id: 'oviducte', os: osc.corps, pas: pas * 0.55, couleur: nuance('#dba99c', '#c78a80', 90), lots: lot([A.T([[-0.012, 0.236, 0.0255], [-0.024, 0.247, 0.0245], [-0.034, 0.2375, 0.0275], [-0.044, 0.248, 0.0245], [-0.053, 0.2385, 0.0255]], 0.0043, { k: 0.001 }, 40), A.E([-0.0755, 0.2345, 0.015], [0.0125, 0.0125, 0.0135], { k: 0.004 }), A.C([-0.0755, 0.238, 0.013], [-0.0925, 0.247, 0.004], 0.006, 0.0045)]) });
    pieces.push({ id: 'oeuf', os: osc.corps, pas: pas * 0.7, couleur: '#dfc3a2', lots: lot([A.C([-0.067, 0.227, 0.0175], [-0.0515, 0.2225, 0.0195], 0.0178, 0.0158)]) });
  }
  return pieces;
}
