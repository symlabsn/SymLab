// Appareil reproducteur féminin, modèle de laboratoire vu de face et ouvert (vraie grandeur, trompes
// élargies pour voir leur canal). Droite de l'image : trompe et ovaire coupés ; gauche : entiers.
import { co, el, organesCoupes, tu } from './organes-coupe.js';
import { TROMPE, FRANGES } from './reproduction-trajets.js';
import { lisse } from '../../bruit.js';

const mir = (l) => l.map(([x, y, z]) => [-x, y, z]);
const UTERUS = [co([0, 3.1, 0], [0, 0.4, 0], 2.15, 1.25, { aplat: [[0, 0, 1], 0.72] }), el([-1.35, 3.6, 0], [1.25, 1.0, 1.1], { k: 0.01 }), el([1.35, 3.6, 0], [1.25, 1.0, 1.1], { k: 0.01 }), co([0, 0.2, 0], [0, -2.2, 0], 1.15, 1.2)];
const VAGIN = [co([0, -2.3, 0], [0, -7.6, 0], 1.42, 1.25, { k: 0.005 })];
const trompe = (m) => { const p = m ? mir(TROMPE) : TROMPE; return tu(p, (t) => 0.36 + 0.42 * lisse(0.62, 1, t)); };
const franges = (m) => FRANGES.map((q) => tu(m ? mir(q) : q, (t) => 0.2 - 0.09 * t, { k: 0.0015 }, 8));
const ovaire = (s) => [el([s * 4.75, 0.95, 0], [1.5, 0.95, 0.9], { rot: [0, 0, s * 0.18] }), co([s * 3.4, 0.9, -0.1], [s * 1.6, 1.9, -0.1], 0.2, 0.24, { k: 0.003 })];
export default organesCoupes({
  nom: 'appareil-feminin',
  organes: [
    { formes: UTERUS, c: '#c25b57', t: '#dd8279' },
    { formes: VAGIN, c: '#cf8078', t: '#e8a79d' },
    { formes: [trompe(false), trompe(true), franges(false), franges(true)], c: '#e08d7c', t: '#efb09f' },
    { formes: [ovaire(1), ovaire(-1)], c: '#ecd9c2', t: '#f3dfca' },
  ],
  creux: [
    { formes: [co([0, 3.5, 0], [0, 1.0, 0], 0.85, 0.3), co([0, 3.75, 0], [1.75, 3.95, 0], 0.55, 0.24), co([0, 3.75, 0], [-1.75, 3.95, 0], 0.55, 0.24)], c: '#b3303a' },
    { formes: [co([0, 1.2, 0], [0, -2.9, 0], 0.26, 0.3)], c: '#c9606a' },
    { formes: [tu(TROMPE, (t) => 0.17 + 0.36 * lisse(0.6, 1, t)), tu(mir(TROMPE), (t) => 0.17 + 0.36 * lisse(0.6, 1, t))], c: '#d9606a' },
    { formes: [co([0, -3.5, 0], [0, -8.8, 0], 1.02, 0.85)], c: '#dd8a88' },
  ],
  coupe: (x) => (x < -2.45 ? 9 : 0),
});
