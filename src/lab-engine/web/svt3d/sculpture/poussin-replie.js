// Poussin replié dans la coquille, prêt à éclore (voir oiseau-jeune.js).
import { REPLIE_J, OS_OISEAU, REPLIE_T, formesOiseau, robeOiseau } from './oiseau-jeune.js';

const DEF = {
  nom: 'poussin-replie',
  pas: 0.24,
  triangles: 16000,
  erreur: 0.0015,
  os: Object.keys(OS_OISEAU(REPLIE_J)),
  matieres: ['duvet', 'aile', 'oeil', 'bec', 'diamant', 'patte'],
  occlusion: { pas: 0.0012, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.00072 },
  formes: () => formesOiseau(REPLIE_J),
  couleur: robeOiseau(REPLIE_J, REPLIE_T),
};
export default DEF;
