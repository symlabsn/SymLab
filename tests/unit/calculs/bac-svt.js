// Recalcul des sujets blancs de SVT du BAC.
import { pres } from './outils.js';

const MAIS = [966, 964, 34, 36];
const vitesse = (0.1 - 0.04) / ((5.5 - 3) * 1e-3);

export const calculs = {
  'bac-svt-genes-lies-mais': { 3: () => (100 * (MAIS[2] + MAIS[3])) / MAIS.reduce((a, b) => a + b, 0) },
  'bac-svt-synapses-integration': { 1: () => -62 - -70 },
  'bac-svt-drepanocytose-famille': { 4: () => { let malades = 0; for (const a of 'AS') for (const b of 'AS') if (a + b === 'SS') malades += 1; return malades / 4; } },
  'bac-svt-nerf-cortex': { 2: () => vitesse, 3: () => 3 - (0.04 / vitesse) * 1000 },
  'bac-svt-vih-cooperation': { 2: () => (700 - 220) / (9 - 1) },
  'bac-svt-hemorragie-pression': { 3: () => (90 * 30) / 1000 },
  'bac-svt-energie-muscle': { 3: () => 6 / 3 },
  'bac-svt-pancreas-glycemie': { 5: () => (5 * 1 + 75) / 5 },
};

export const identites = {
  'bac-svt-genes-lies-mais': {
    5: () => [48.3, 48.2, 1.7, 1.8].every((p, i) => pres((100 * MAIS[i]) / 2000, p)),
    6: () => pres(3.5 + 19.5, 23),
  },
  'bac-svt-synapses-integration': { 3: () => -70 + 2 * 8 > -55 && -70 + 8 < -55 && -70 + 8 - 6 === -68 },
  'bac-svt-vih-cooperation': { 3: () => 960 / 20 === 48 },
};
