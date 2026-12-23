// Fœtus de vache replié dans l’utérus (voir bovin-jeune.js).
import { FOETUS_J, OS_FOETUS, FOETUS_T, formesBovin, robeBovin } from './bovin-jeune.js';

const DEF = {
  nom: 'foetus-veau',
  pas: 2.6,
  triangles: 20000,
  erreur: 0.0012,
  os: Object.keys(OS_FOETUS),
  matieres: ['robe', 'oreille', 'corne'],
  occlusion: { pas: 0.01, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.012 },
  formes: () => formesBovin(FOETUS_J),
  couleur: robeBovin(FOETUS_J, FOETUS_T),
};
export default DEF;
