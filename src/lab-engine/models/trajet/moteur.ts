/** Moteur « plan à l'échelle et moto » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { LIEUX, VERSION_MODELE_TRAJET, arrive, distanceReelle, longueurPlan, parcourue, pourcentage, type Lieu, type Trajet } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatTrajet {
  planCm: number;
  distance: number;
  parcourue: number;
  pourcentage: number;
  arrive: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureTrajet {
  depart: Lieu;
  arrivee: Lieu;
  echelle: number;
  vitesse: number;
  t: number;
  planCm: number;
  distance: number;
  parcourue: number;
  pourcentage: number;
  arrive: boolean;
  texte: string;
}

const fr = (x: number) => String(x).replace('.', ',');

export function resoudreTrajet(p: Trajet): ResultatTrajet {
  const diagnostics: Diagnostic[] = p.depart === p.arrivee ? [{ code: 'meme-lieu', niveau: 'attention', message: 'Choisis deux lieux différents.', composants: ['plan-quartier'] }] : [];
  return { planCm: longueurPlan(p), distance: distanceReelle(p), parcourue: parcourue(p), pourcentage: pourcentage(p), arrive: arrive(p), diagnostics };
}

export const moteurTrajet: MoteurSimulation<Trajet, ResultatTrajet, MesureTrajet> = {
  id: 'trajet-echelle',
  version: VERSION_MODELE_TRAJET,
  resoudre: (montage) => ({ montage, resultat: resoudreTrajet(montage), evenements: [] }),
  mesurer: (p, r) => ({
    depart: p.depart,
    arrivee: p.arrivee,
    echelle: p.echelle,
    vitesse: p.vitesse,
    t: p.t,
    planCm: r.planCm,
    distance: r.distance,
    parcourue: r.parcourue,
    pourcentage: r.pourcentage,
    arrive: r.arrive,
    texte: `${LIEUX[p.depart].nom} → ${LIEUX[p.arrivee].nom}, plan ${fr(r.planCm)} cm à 1/${p.echelle} = ${r.distance} m ; à ${p.vitesse} km/h, ${p.t} min : ${fr(r.parcourue)} m (${fr(r.pourcentage)} %)${r.arrive ? ', arrivée' : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};
