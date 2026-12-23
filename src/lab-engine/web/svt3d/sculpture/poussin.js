// Poussin d’un jour, debout (voir oiseau-jeune.js).
import { POUSSIN_J, OS_OISEAU, POUSSIN_T, formesOiseau, robeOiseau } from './oiseau-jeune.js';

const DEF = {
  nom: 'poussin',
  pas: 0.42,
  triangles: 18000,
  erreur: 0.0015,
  os: Object.keys(OS_OISEAU(POUSSIN_J)),
  matieres: ['duvet', 'aile', 'oeil', 'bec', 'diamant', 'patte'],
  occlusion: { pas: 0.002, n: 5, force: 1.0, etalon: true, sol: 0 },
  influences: { douceur: 0.00126 },
  formes: () => formesOiseau(POUSSIN_J),
  couleur: robeOiseau(POUSSIN_J, POUSSIN_T),
};
export default DEF;
