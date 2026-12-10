/** Catalogue des expériences du SymLab Virtual Lab Engine (une seule pour l'instant : la référence). */
import { loiOhm3e } from './loi-ohm-3e';

export const EXPERIENCES = { [loiOhm3e.id]: loiOhm3e };

export const experienceDe = (id: string) => EXPERIENCES[id] ?? null;

/** Expériences reliées à un chapitre (« pc-3e:P6 »). */
export const experiencesDuChapitre = (ref: string) => Object.values(EXPERIENCES).filter((e) => e.chapitre === ref);
