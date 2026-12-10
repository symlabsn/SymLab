/**
 * Modèle « plan à l'échelle et moto à vitesse constante » (Maths 5e, A4 : proportionnalité).
 * Un plan de quartier FICTIF (lieux et positions inventés pour l'atelier) est dessiné à une échelle
 * 1/E. La longueur d'un trajet se mesure sur le plan (en cm, au millimètre) ; la distance réelle est
 * longueur × E. Une moto roule ensuite à vitesse constante v (km/h) : distance parcourue
 * = v × temps, jusqu'à l'arrivée ; part du trajet parcourue en pourcentage.
 * Aucune distance réelle du Sénégal n'est utilisée.
 */
export const VERSION_MODELE_TRAJET = '1.0.0';

export type Lieu = 'ecole' | 'marche' | 'dispensaire' | 'puits';
export const LIEUX: Record<Lieu, { nom: string; x: number; y: number }> = {
  ecole: { nom: 'École', x: 4, y: 4 },
  marche: { nom: 'Marché', x: 16, y: 4 },
  dispensaire: { nom: 'Dispensaire', x: 16, y: 13 },
  puits: { nom: 'Puits', x: 26, y: 4 },
};
export const PLAN = { largeur: 30, hauteur: 18 };
export const ECHELLES = [5000, 10000, 20000];
export const VITESSE = { min: 10, max: 60, pas: 5 };
export const T_MAX = 120;

export interface Trajet {
  depart: Lieu;
  arrivee: Lieu;
  echelle: number;
  /** km/h */
  vitesse: number;
  /** minutes écoulées depuis le départ */
  t: number;
  regle: boolean;
}

export const trajetDepart = (): Trajet => ({ depart: 'ecole', arrivee: 'marche', echelle: 10000, vitesse: 30, t: 0, regle: false });

const mm = (x: number) => Math.round(x * 10) / 10;
/** Longueur du trajet sur le plan, en cm, arrondie au mm (ce que lit la règle). */
export const longueurPlan = (p: Trajet) => {
  const a = LIEUX[p.depart];
  const b = LIEUX[p.arrivee];
  return mm(Math.hypot(b.x - a.x, b.y - a.y));
};
/** Distance réelle en mètres. */
export const distanceReelle = (p: Trajet) => Math.round((longueurPlan(p) * p.echelle) / 100);
/** Mètres parcourus par minute à la vitesse v (km/h). */
export const metresParMinute = (v: number) => (v * 1000) / 60;
export const tempsArrivee = (p: Trajet) => distanceReelle(p) / metresParMinute(p.vitesse);
export const parcourue = (p: Trajet) => Math.min(distanceReelle(p), Math.round(metresParMinute(p.vitesse) * p.t * 10) / 10);
export const arrive = (p: Trajet) => distanceReelle(p) > 0 && parcourue(p) >= distanceReelle(p);
export const pourcentage = (p: Trajet) => (distanceReelle(p) ? Math.round((parcourue(p) / distanceReelle(p)) * 1000) / 10 : 0);

/** Changer le trajet, l'échelle ou la vitesse remet la moto au départ. */
export function regler(p: Trajet, k: 'depart' | 'arrivee' | 'echelle' | 'vitesse', v: string | number): Trajet {
  const x = { ...p, t: 0 };
  if (k === 'depart' || k === 'arrivee') {
    if (!(v in LIEUX)) return p;
    x[k] = v as Lieu;
  } else if (k === 'echelle') {
    if (!ECHELLES.includes(Number(v))) return p;
    x.echelle = Number(v);
  } else {
    const n = Math.round(Number(v) / VITESSE.pas) * VITESSE.pas;
    x.vitesse = Math.min(VITESSE.max, Math.max(VITESSE.min, Number.isFinite(n) ? n : VITESSE.min));
  }
  return x;
}

export function avancer(p: Trajet, minutes: number): Trajet {
  if (p.depart === p.arrivee || arrive(p)) return p;
  return { ...p, t: Math.min(T_MAX, p.t + minutes) };
}
export const repartir = (p: Trajet): Trajet => ({ ...p, t: 0 });
export const poserRegle = (p: Trajet): Trajet => ({ ...p, regle: true });
/** Position de la moto sur le plan (cm). */
export function positionMoto(p: Trajet) {
  const a = LIEUX[p.depart];
  const b = LIEUX[p.arrivee];
  const k = distanceReelle(p) ? parcourue(p) / distanceReelle(p) : 0;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}
