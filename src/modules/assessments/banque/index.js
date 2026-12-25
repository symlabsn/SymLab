// Banque d'exercices SymLab (contenus originaux). Guide : docs/EXERCICES.md.
import { BAC_MATHS } from './bac-maths.js';
import { BAC_MATHS_SUJETS } from './bac-maths-sujets.js';
import { BAC_PC } from './bac-pc.js';
import { BAC_PC_SUJETS } from './bac-pc-sujets.js';
import { BAC_SVT } from './bac-svt.js';
import { BAC_SVT_SUJETS } from './bac-svt-sujets.js';
import { BFEM_MATHS } from './bfem-maths.js';
import { BFEM_MATHS_SUJETS } from './bfem-maths-sujets.js';
import { BFEM_PC } from './bfem-pc.js';
import { BFEM_PC_SUJETS } from './bfem-pc-sujets.js';
import { BFEM_SVT } from './bfem-svt.js';
import { BFEM_SVT_SUJETS } from './bfem-svt-sujets.js';

export const EXERCISES = [...BFEM_MATHS, ...BFEM_MATHS_SUJETS, ...BFEM_PC, ...BFEM_PC_SUJETS, ...BFEM_SVT, ...BFEM_SVT_SUJETS, ...BAC_MATHS, ...BAC_MATHS_SUJETS, ...BAC_PC, ...BAC_PC_SUJETS, ...BAC_SVT, ...BAC_SVT_SUJETS];
