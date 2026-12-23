// Veau nouveau-né debout (voir bovin-jeune.js).
import { VEAU_J, OS_VEAU, VEAU_T, formesBovin, robeBovin } from './bovin-jeune.js';

const DEF = {
  nom: 'veau',
  pas: 4,
  triangles: 24000,
  erreur: 0.0012,
  os: Object.keys(OS_VEAU),
  matieres: ['robe', 'oreille', 'corne'],
  occlusion: { pas: 0.018, n: 5, force: 1.0, etalon: true, sol: 0 },
  influences: { douceur: 0.012 },
  formes: () => formesBovin(VEAU_J),
  couleur: robeBovin(VEAU_J, VEAU_T),
};
export default DEF;
