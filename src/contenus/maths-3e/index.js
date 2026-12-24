// Mathématiques 3e : chapitres A1 à A6 (activités numériques) et G1 à G7 (activités
// géométriques), contenus originaux SymLab.
import A1 from './A1.js';
import A2 from './A2.js';
import A3 from './A3.js';
import A4 from './A4.js';

const MATHS_3E = Object.fromEntries([A1, A2, A3, A4].map((c) => [c.ref, c]));

export default MATHS_3E;
