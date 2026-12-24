// Bébé à terme replié comme dans l'utérus (hauteur tête-fesses 35 cm, mètres), tourné vers +x, tête en haut.
// Sert aussi, réduit, aux mois précédents.
import { co, el as el0, tu } from './organes-coupe.js';
import { hex, teinter } from './outils.js';
import { fbm3, lisse } from '../../bruit.js';

const k = (v) => ({ k: v / 100 });
const TETE = [2.6, 25.6];
// Tête : grosse (un quart du corps) et penchée, menton vers la poitrine.
const [EC, AN, DX, DY] = [1.2, -0.3, 1.0, -0.9];
const [CA, SA] = [Math.cos(AN), Math.sin(AN)];
const versTete = ([x, y, z]) => { const [a, b] = [(x - TETE[0]) * EC, (y - TETE[1]) * EC]; return [TETE[0] + a * CA - b * SA + DX, TETE[1] + a * SA + b * CA + DY, z * EC]; };
const depuisTete = (x, y) => { const [a, b] = [x - TETE[0] - DX, y - TETE[1] - DY]; return [TETE[0] + (a * CA + b * SA) / EC, TETE[1] + (-a * SA + b * CA) / EC]; };
const el = el0;
const ht = (c, r, o = {}) => el0(versTete(c), r.map((v) => v * EC), { ...o, rot: [o.rot?.[0] ?? 0, o.rot?.[1] ?? 0, (o.rot?.[2] ?? 0) + AN] });
const CRANE = [
  ht([1.4, 27.2, 0], [6.6, 5.5, 4.9], { rot: [0, 0, 0.42], ...k(2) }),
  ht([4.4, 25.4, 0], [4.6, 4.7, 4.2], k(2.4)),
  // joues, front, menton, nez, lèvres
  ht([6.2, 22.9, 1.9], [2.0, 1.9, 1.8], k(1.4)), ht([6.2, 22.9, -1.9], [2.0, 1.9, 1.8], k(1.4)),
  ht([6.9, 21.2, 0], [1.3, 1.0, 1.3], k(1)),
  ht([8.65, 24.2, 0], [0.75, 0.62, 0.62], k(0.55)), ht([8.45, 24.0, 0.52], [0.42, 0.36, 0.34], k(0.3)), ht([8.45, 24.0, -0.52], [0.42, 0.36, 0.34], k(0.3)), co(versTete([8.1, 25.6, 0]), versTete([8.7, 24.4, 0]), 0.38, 0.48, k(0.6)),
  ht([8.2, 22.75, 0], [0.52, 0.3, 0.95], k(0.22)), ht([8.0, 22.15, 0], [0.5, 0.3, 0.8], k(0.22)),
  // paupières closes
  ht([7.75, 25.35, 1.75], [0.62, 0.55, 0.85], { rot: [0, 0.5, 0], ...k(0.35) }), ht([7.75, 25.35, -1.75], [0.62, 0.55, 0.85], { rot: [0, -0.5, 0], ...k(0.35) }),
  ht([7.55, 26.45, 1.7], [0.6, 0.35, 1.1], k(0.8)), ht([7.55, 26.45, -1.7], [0.6, 0.35, 1.1], k(0.8)),
];
const COU = [co([1.4, 21.6, 0], [-1.4, 18.2, 0], 3.2, 3.4, k(1.6))];
const TRONC = [
  tu([[-1.6, 18.4, 0], [-4.4, 13.5, 0], [-5.0, 7.5, 0], [-3.2, 1.8, 0], [-0.6, -2.4, 0]], (t) => 4.0 + 1.1 * Math.sin(Math.PI * Math.min(1, t * 1.15)), k(0.3), 16),
  el([-0.6, 13.4, 0], [3.9, 4.4, 4.6], k(2)), el([0.4, 7.4, 0], [4.3, 4.6, 4.9], k(2)), el([-1.6, -1.6, 0], [4.3, 3.9, 4.6], k(2)),
  el([-1.2, 17.0, 2.6], [2.4, 2.0, 2.6], k(1.6)), el([-1.2, 17.0, -2.6], [2.4, 2.0, 2.6], k(1.6)),
];
/** Bras et jambes ; `d` : décalage qui rompt la symétrie. */
function membres(s, d) {
  const main = [8.1 - d * 1.2, 17.8 + d * 2.0, s * (2.6 - d * 0.8)];
  const doigts = [-0.75, -0.25, 0.25, 0.75].map((q) => co([main[0] + 0.7, main[1] + 0.7, main[2] + q * 1.1], [main[0] + 1.35 - Math.abs(q) * 0.3, main[1] + 0.35 - 0.8 * d, main[2] - s * 0.6 + q * 1.05], 0.36, 0.3, k(0.16)));
  const cheville = [3.6 + d * 1.6, -5.6 + d * 0.6, s * (1.9 + d * 0.6)];
  const pied = [cheville[0] + 3.7, cheville[1] - 0.9, cheville[2] - s * 0.5];
  return [
    co([-1.0, 16.6, s * 4.6], [2.8, 10.4, s * 6.3], 2.15, 1.95, k(1.2)), co([2.8, 10.4, s * 6.3], [7.4 - d, 16.6 + d * 2, s * (3.3 - d * 0.6)], 1.95, 1.25, k(0.7)),
    el(main, [1.45, 1.3, 1.1], { rot: [0, 0, 0.7], ...k(0.5) }), doigts, co([main[0] - 0.2, main[1] + 0.9, main[2] + s * 0.7], [main[0] + 0.9, main[1] + 1.4, main[2] + s * 0.5], 0.36, 0.3, k(0.2)),
    co([-1.6, -1.4, s * 3.0], [8.0, 4.4 + d, s * 4.7], 3.4, 2.7, k(1.6)), co([8.0, 4.4 + d, s * 4.7], cheville, 2.55, 1.5, k(0.8)),
    co(cheville, pied, 1.4, 1.1, { aplat: [[0.2, 1, 0], 0.72], ...k(0.8) }), [-0.8, -0.35, 0.1, 0.5].map((q, i) => el([pied[0] + 0.85 - i * 0.12, pied[1] + 0.05, pied[2] + s * q], [0.42, 0.34, 0.3], k(0.14))), el([pied[0] + 0.95, pied[1] + 0.05, pied[2] - s * 1.15], [0.52, 0.42, 0.42], k(0.18)),
  ];
}
const oreille = (s) => [ht([0.9, 24.9, s * 4.75], [1.15, 1.6, 0.45], { rot: [s * 0.25, 0, -0.15], ...k(0.3) }), ht([1.1, 24.9, s * 5.1], [0.6, 1.0, 0.42], { op: '-', ...k(0.25) })];
const [PEAU, SOMBRE, CLAIR, ROSE, POIL] = ['#a06a4b', '#835239', '#bd8767', '#b4695a', '#241a17'].map(hex);
export default {
  nom: 'foetus-humain',
  pas: 1.9,
  erreur: 0.14,
  os: 'corps',
  couleur([x, y, z], [nx, ny]) {
    const [X, Y] = depuisTete(x * 100, y * 100);
    const Q = Math.abs(z * 100) / EC;
    const [XC, YC] = [x * 100, y * 100];
    const f = fbm3(x * 60, y * 60, z * 60);
    let c = teinter(PEAU, f > 0.5 ? CLAIR : SOMBRE, Math.abs(f - 0.5) * 0.9);
    // paumes, plantes, plis
    if (YC < -3 && XC > 4) c = teinter(c, CLAIR, 0.45 * lisse(0.1, -0.7, ny));
    if (XC > 6.5 && YC < 20 && YC > 15) c = teinter(c, CLAIR, 0.35);
    c = teinter(c, ROSE, 0.75 * lisse(0.95, 0.5, Math.hypot((X - 8.4) / 0.9, (Y - 22.45) / 0.72, Q / 1.15)));
    c = teinter(c, hex('#5b3022'), 0.8 * lisse(0.13, 0.03, Math.abs(Y - 22.45)) * lisse(1.0, 0.8, Q) * lisse(7.4, 7.9, X));
    // fente des paupières, sourcils
    c = teinter(c, POIL, 0.85 * lisse(0.17, 0.05, Math.abs(Y - 24.98 + 0.05 * (Q - 1.75) ** 2)) * lisse(0.95, 0.75, Math.abs(Q - 1.75)) * lisse(7.0, 7.4, X));
    c = teinter(c, POIL, 0.35 * lisse(0.24, 0.05, Math.abs(Y - 26.75 + 0.12 * (Q - 1.7) ** 2)) * lisse(1.2, 0.9, Math.abs(Q - 1.7)) * lisse(6.6, 7.2, X));
    // cheveux courts : dessus et arrière du crâne
    const h = (Y - TETE[1]) * 0.75 - (X - 4.3) * 0.62;
    const cheveux = lisse(0.4, 2.2, h + (f - 0.5) * 2) * lisse(22.4, 24, Y - 0.12 * X) * lisse(19.5, 20.5, YC);
    return teinter(c, teinter(POIL, hex('#3d2c26'), fbm3(x * 400, y * 400, z * 400) + nx * 0.1), cheveux);
  },
  pieces: [{ id: 'bebe', lots: [{ formes: [...CRANE, ...COU, ...TRONC, ...membres(1, 0), ...membres(-1, 1), ...oreille(1), ...oreille(-1)].flat(3) }] }],
};
