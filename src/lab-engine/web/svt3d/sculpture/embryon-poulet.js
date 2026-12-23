// Embryon de poulet d’une dizaine de jours (voir oiseau-jeune.js).
import { EMBRYON10_J, OS_OISEAU, EMBRYON_T, formesOiseau, robeOiseau } from './oiseau-jeune.js';

const DEF = {
  nom: 'embryon-poulet',
  pas: 0.13,
  triangles: 18000,
  erreur: 0.0015,
  os: Object.keys(OS_OISEAU(EMBRYON10_J)),
  matieres: ['duvet', 'aile', 'oeil', 'bec', 'diamant', 'patte'],
  occlusion: { pas: 0.0007, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.00039 },
  formes: () => formesOiseau(EMBRYON10_J),
  couleur: robeOiseau(EMBRYON10_J, EMBRYON_T),
};
export default DEF;
