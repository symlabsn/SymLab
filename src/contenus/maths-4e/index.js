// Mathématiques 4e : chapitres A1 à A6 (activités numériques) et G1 à G8 (activités
// géométriques), brouillons originaux SymLab.
import A1 from './A1.js';
import A2 from './A2.js';
import A3 from './A3.js';
import A4 from './A4.js';
import A5 from './A5.js';
import A6 from './A6.js';
import G1 from './G1.js';
import G2 from './G2.js';
import G3 from './G3.js';
import G4 from './G4.js';
import G5 from './G5.js';
import G6 from './G6.js';
import G7 from './G7.js';
import G8 from './G8.js';

const MATHS_4E = Object.fromEntries([A1, A2, A3, A4, A5, A6, G1, G2, G3, G4, G5, G6, G7, G8].map((c) => [c.ref, c]));

export default MATHS_4E;
