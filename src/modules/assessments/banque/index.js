// Banque d'exercices SymLab (contenus originaux). Guide : docs/EXERCICES.md.
import { BAC_MATHS } from './bac-maths.js';
import { BAC_PC } from './bac-pc.js';
import { BAC_SVT } from './bac-svt.js';
import { BFEM_MATHS } from './bfem-maths.js';
import { BFEM_MATHS_SUJETS } from './bfem-maths-sujets.js';
import { BFEM_PC } from './bfem-pc.js';
import { BFEM_SVT } from './bfem-svt.js';

export const EXERCISES = [...BFEM_MATHS, ...BFEM_MATHS_SUJETS, ...BFEM_PC, ...BFEM_SVT, ...BAC_MATHS, ...BAC_PC, ...BAC_SVT];
