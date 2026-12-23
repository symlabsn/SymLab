/** Moteur « proportionnalité » (plan et moto, marché, livraison, bissap) branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { LIEUX, PRODUITS, VERSION_MODELE_TRAJET, arrive, concentration, distanceReelle, gout, longueurPlan, parcourue, pourcentage, prix, prixCourse, type Lieu, type Produit, type Scene, type Trajet } from './modele';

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
  prix: number;
  courseA: number;
  courseB: number;
  concentration: number;
  gout: 'plus fade' | 'même goût' | 'plus fort';
  diagnostics: Diagnostic[];
}
export interface MesureTrajet {
  scene: Scene;
  produit: Produit;
  masse: number;
  km: number;
  eau: number;
  fleurs: number;
  prix: number;
  courseA: number;
  courseB: number;
  gout: string;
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
  const diagnostics: Diagnostic[] = p.scene === 'quartier' && p.depart === p.arrivee ? [{ code: 'meme-lieu', niveau: 'attention', message: 'Choisis deux lieux différents.', composants: ['plan-quartier'] }] : [];
  return { planCm: longueurPlan(p), distance: distanceReelle(p), parcourue: parcourue(p), pourcentage: pourcentage(p), arrive: arrive(p), prix: prix(p), courseA: prixCourse('A', p.km), courseB: prixCourse('B', p.km), concentration: concentration(p), gout: gout(p), diagnostics };
}

function decrire(p: Trajet, r: ResultatTrajet) {
  if (p.scene === 'marche') return `${PRODUITS[p.produit].nom} : ${fr(p.masse)} kg, prix ${r.prix} F`;
  if (p.scene === 'livraison') return `Course de ${p.km} km : livreur A ${r.courseA} F, livreur B ${r.courseB} F`;
  if (p.scene === 'bissap') return `Bissap : ${fr(p.eau)} L d’eau et ${p.fleurs} g de fleurs, ${fr(r.concentration)} g/L, ${r.gout}`;
  return `${LIEUX[p.depart].nom} → ${LIEUX[p.arrivee].nom}, plan ${fr(r.planCm)} cm à 1/${p.echelle} = ${r.distance} m ; à ${p.vitesse} km/h, ${p.t} min : ${fr(r.parcourue)} m (${fr(r.pourcentage)} %)${r.arrive ? ', arrivée' : ''}`;
}

export const moteurTrajet: MoteurSimulation<Trajet, ResultatTrajet, MesureTrajet> = {
  id: 'trajet-echelle',
  version: VERSION_MODELE_TRAJET,
  resoudre: (montage) => ({ montage, resultat: resoudreTrajet(montage), evenements: [] }),
  mesurer: (p, r) => ({
    scene: p.scene,
    produit: p.produit,
    masse: p.masse,
    km: p.km,
    eau: p.eau,
    fleurs: p.fleurs,
    prix: r.prix,
    courseA: r.courseA,
    courseB: r.courseB,
    gout: r.gout,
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
    texte: decrire(p, r),
  }),
  echantillon: () => ({}),
  annonce: () => '',
};
