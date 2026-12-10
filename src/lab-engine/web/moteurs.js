// Moteurs de simulation (sans interface) : pour reconstruire une session hors de la paillasse
// (fiche de TP, rapports).
import { moteurCircuit } from '@/lab-engine/models/circuit/moteur';
import { moteurGeometrie } from '@/lab-engine/models/geometrie/moteur';
import { moteurAmidon } from '@/lab-engine/models/amidon/moteur';
import { moteurPave } from '@/lab-engine/models/pave/moteur';

export const MOTEURS = { [moteurCircuit.id]: moteurCircuit, [moteurGeometrie.id]: moteurGeometrie, [moteurAmidon.id]: moteurAmidon, [moteurPave.id]: moteurPave };
