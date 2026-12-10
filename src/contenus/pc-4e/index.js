// Physique-chimie 4e : contenus des 12 chapitres (brouillons à relire).
import P1 from './P1.js';
import P2 from './P2.js';
import P3 from './P3.js';
import P4 from './P4.js';
import P5 from './P5.js';
import P6 from './P6.js';
import P7 from './P7.js';
import P8 from './P8.js';
import C1 from './C1.js';
import C2 from './C2.js';
import C3 from './C3.js';
import C4 from './C4.js';

const PC_4E = Object.fromEntries([P1, P2, P3, P4, P5, P6, P7, P8, C1, C2, C3, C4].map((c) => [c.ref, c]));

export default PC_4E;
