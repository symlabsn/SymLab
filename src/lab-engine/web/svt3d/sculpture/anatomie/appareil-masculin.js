// Appareil reproducteur masculin, modèle de laboratoire vu de face et ouvert (vraie grandeur, conduits
// élargis). Seuls les organes internes utiles à la leçon sont montrés ; l'urètre est coupé.
import { co, el, organesCoupes, tu } from './organes-coupe.js';
import { DEFERENT, EPIDIDYME, URETRE } from './reproduction-trajets.js';

const mir = (l) => l.map(([x, y, z]) => [-x, y, z]);
const deux = (f) => [f((p) => p), f(mir)];
export default organesCoupes({
  nom: 'appareil-masculin',
  organes: [
    { formes: [el([0, 5.3, 0], [2.75, 2.05, 1.7]), co([0, 4.0, 0], [0, 2.6, 0], 1.3, 0.7)], c: '#e3a08c', t: '#eeb8a4' },
    { formes: [el([0, 1.35, 0], [1.75, 1.35, 1.25])], c: '#b9665a', t: '#d08a78' },
    { formes: [1, -1].map((s) => [el([s * 2.0, 2.75, -0.75], [0.65, 1.3, 0.55], { rot: [0, 0, s * -0.6] }), el([s * 2.55, 3.45, -0.8], [0.55, 0.7, 0.5]), co([s * 1.5, 2.1, -0.6], [s * 0.6, 1.5, -0.1], 0.26, 0.18)]), c: '#e9b65f', t: '#f2cf8c' },
    { formes: deux((m) => tu(m(DEFERENT), 0.27)), c: '#e9ddc8', t: '#f5ecdc' },
    { formes: deux((m) => tu(m(EPIDIDYME), (t) => 0.62 - 0.26 * t)), c: '#d9a25f', t: '#ecc48b' },
    { formes: [1, -1].map((s) => el([s * 3.2, -5.6, 0], [1.4, 1.95, 1.3], { rot: [0, 0, s * 0.1] })), c: '#efd3c0', t: '#f3d6b6' },
    { formes: [tu(URETRE, 0.52)], c: '#cf7d78', t: '#e5a49b' },
  ],
  creux: [
    { formes: [el([0, 5.4, 0], [2.3, 1.6, 1.3]), co([0, 4.1, 0], [0, 2.9, 0], 0.9, 0.24)], c: '#d9807a' },
    { formes: [tu(URETRE, 0.26), co([0, -6.4, 0], [0, -8, 0], 0.26, 0.26), co([0, 3.2, 0], [0, 0, 0], 0.24, 0.26)], c: '#c2505a' },
    { formes: [co([1.2, 1.8, -0.3], [0.2, 0.95, 0], 0.13, 0.13), co([-1.2, 1.8, -0.3], [-0.2, 0.95, 0], 0.13, 0.13)], c: '#a8434f' },
  ],
  coupe: (x, y) => (y < -2.4 ? (x > 1.2 || Math.abs(x) < 0.9 ? 0 : 9) : Math.abs(x) < 1.95 || y > 4.3 ? 0 : 9),
});
