// Moteurs des ateliers de 4e.
import { moteurRationnels } from '@/lab-engine/models/rationnels/moteur';
import { moteurTuiles } from '@/lab-engine/models/tuiles/moteur';
import { moteurBalance } from '@/lab-engine/models/balance/moteur';
import { moteurInequations } from '@/lab-engine/models/inequations/moteur';

export const MOTEURS_4E = [moteurRationnels, moteurTuiles, moteurBalance, moteurInequations];
