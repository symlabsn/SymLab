// Physique-chimie 3e : chapitres rédigés (brouillons à relire). P6 d'abord : chapitre de
// l'expérience de référence du laboratoire virtuel (directive du 9 décembre 2026, § 19).
import P6 from './P6.js';
import P1 from './P1.js';
import P2 from './P2.js';
import P3 from './P3.js';
import P4 from './P4.js';
import P5 from './P5.js';
import P7 from './P7.js';
import C1 from './C1.js';
import C2 from './C2.js';
import C3 from './C3.js';
import C4 from './C4.js';

const PC_3E = Object.fromEntries([P6, P1, P2, P3, P4, P5, P7, C1, C2, C3, C4].map((c) => [c.ref, c]));

export default PC_3E;
