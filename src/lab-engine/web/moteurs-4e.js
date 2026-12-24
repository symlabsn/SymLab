// Moteurs des ateliers de 4e.
import { moteurRationnels } from '@/lab-engine/models/rationnels/moteur';
import { moteurTuiles } from '@/lab-engine/models/tuiles/moteur';
import { moteurBalance } from '@/lab-engine/models/balance/moteur';
import { moteurInequations } from '@/lab-engine/models/inequations/moteur';
import { moteurLineaire } from '@/lab-engine/models/lineaire/moteur';
import { moteurEnquete } from '@/lab-engine/models/enquete/moteur';
import { moteurDistance } from '@/lab-engine/models/distance/moteur';
import { moteurMilieux } from '@/lab-engine/models/milieux/moteur';
import { moteurRemarquables } from '@/lab-engine/models/remarquables/moteur';
import { moteurRectangle } from '@/lab-engine/models/rectangle/moteur';
import { moteurTranslation } from '@/lab-engine/models/translation/moteur';
import { moteurProjection } from '@/lab-engine/models/projection/moteur';
import { moteurRotation } from '@/lab-engine/models/rotation/moteur';
import { moteurEspace } from '@/lab-engine/models/espace/moteur';
import { moteurEtats } from '@/lab-engine/models/etats/moteur';
import { moteurMetrologie } from '@/lab-engine/models/metrologie/moteur';
import { moteurMasseVol } from '@/lab-engine/models/massevol/moteur';
import { moteurPoids } from '@/lab-engine/models/poids/moteur';
import { moteurElectricite } from '@/lab-engine/models/electricite/moteur';
import { moteurLumiere } from '@/lab-engine/models/lumiere/moteur';
import { moteurOmbres } from '@/lab-engine/models/ombres/moteur';
import { moteurReflexion } from '@/lab-engine/models/reflexion/moteur';
import { moteurSeparation } from '@/lab-engine/models/separation/moteur';
import { moteurMatiere } from '@/lab-engine/models/matiere/moteur';
import { moteurMole } from '@/lab-engine/models/mole/moteur';

export const MOTEURS_4E = [moteurRationnels, moteurTuiles, moteurBalance, moteurInequations, moteurLineaire, moteurEnquete, moteurDistance, moteurMilieux, moteurRemarquables, moteurRectangle, moteurTranslation, moteurProjection, moteurRotation, moteurEspace, moteurEtats, moteurMetrologie, moteurMasseVol, moteurPoids, moteurElectricite, moteurLumiere, moteurOmbres, moteurReflexion, moteurSeparation, moteurMatiere, moteurMole];
