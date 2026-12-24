// Physique-chimie 3e : chapitres rédigés (brouillons à relire). P6 d'abord : chapitre de
// l'expérience de référence du laboratoire virtuel (directive du 9 décembre 2026, § 19).
import P6 from './P6.js';
import P1 from './P1.js';

const PC_3E = Object.fromEntries([P6, P1].map((c) => [c.ref, c]));

export default PC_3E;
