/**
 * Modèle « proportionnalité » (Maths 5e, A4), quatre situations :
 * - quartier : plan à l'échelle et moto à vitesse constante ;
 * - marche : prix au kilogramme, lu sur une balance à cadran ;
 * - livraison : deux tarifs, l'un avec un forfait de départ (non proportionnel), l'autre sans ;
 * - bissap : une boisson garde le même goût si les fleurs sont proportionnelles à l'eau.
 * Prix, tarifs et dosage sont inventés pour l'atelier.
 *
 * Un plan de quartier FICTIF (lieux et positions inventés pour l'atelier) est dessiné à une échelle
 * 1/E. La longueur d'un trajet se mesure sur le plan (en cm, au millimètre) ; la distance réelle est
 * longueur × E. Une moto roule ensuite à vitesse constante v (km/h) : distance parcourue
 * = v × temps, jusqu'à l'arrivée ; part du trajet parcourue en pourcentage.
 * Aucune distance réelle du Sénégal n'est utilisée.
 */
export const VERSION_MODELE_TRAJET = '2.0.0';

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

export type Scene = 'quartier' | 'marche' | 'livraison' | 'bissap';
export type Produit = 'oignon' | 'mangue' | 'tomate';
/** Prix en F CFA par kilogramme, et nombre de pièces par kilogramme sur le plateau. */
export const PRODUITS: Record<Produit, { nom: string; prix: number; parKg: number }> = {
  oignon: { nom: 'Oignons', prix: 400, parKg: 10 },
  mangue: { nom: 'Mangues', prix: 600, parKg: 4 },
  tomate: { nom: 'Tomates', prix: 800, parKg: 12 },
};
export const MASSE = { min: 0, max: 5, pas: 0.5 };
/** Tarifs des deux livreurs : forfait de départ (F) puis prix de chaque kilomètre (F). */
export const TARIFS = { A: { forfait: 500, km: 100 }, B: { forfait: 0, km: 200 } };
export const KM = { min: 0, max: 10, pas: 1 };
/** Dosage de la carafe modèle : 40 g de fleurs pour 1 L d'eau. */
export const DOSAGE = 40;
export const EAU = { min: 0.5, max: 4, pas: 0.5 };
export const FLEURS = { min: 10, max: 200, pas: 10 };

export interface Trajet {
  scene: Scene;
  produit: Produit;
  /** kg sur le plateau */
  masse: number;
  /** km de la course */
  km: number;
  /** L d'eau et g de fleurs dans la carafe de l'élève */
  eau: number;
  fleurs: number;
  depart: Lieu;
  arrivee: Lieu;
  echelle: number;
  /** km/h */
  vitesse: number;
  /** minutes écoulées depuis le départ */
  t: number;
  regle: boolean;
}

export const trajetDepart = (): Trajet => ({ scene: 'quartier', produit: 'oignon', masse: 0, km: 0, eau: 2, fleurs: 40, depart: 'ecole', arrivee: 'marche', echelle: 10000, vitesse: 30, t: 0, regle: false });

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

export const allerScene = (p: Trajet, scene: Scene): Trajet => (p.scene === scene ? p : { ...p, scene });
export const choisirProduit = (p: Trajet, produit: Produit): Trajet => (produit in PRODUITS ? { ...p, produit } : p);
const BORNES = { masse: MASSE, km: KM, eau: EAU, fleurs: FLEURS };
/** Règle une grandeur de l'élève sur son pas, entre ses bornes. */
export function doser(p: Trajet, k: keyof typeof BORNES, v: number): Trajet {
  const b = BORNES[k];
  if (!Number.isFinite(v)) return p;
  const n = Math.min(b.max, Math.max(b.min, Math.round(v / b.pas) * b.pas));
  return n === p[k] ? p : { ...p, [k]: n };
}
export const prix = (p: Pick<Trajet, 'produit' | 'masse'>) => PRODUITS[p.produit].prix * p.masse;
export const prixCourse = (t: 'A' | 'B', km: number) => TARIFS[t].forfait + TARIFS[t].km * km;
/** Concentration en g de fleurs par litre. */
export const concentration = (p: Pick<Trajet, 'eau' | 'fleurs'>) => Math.round((p.fleurs / p.eau) * 10) / 10;
export const gout = (p: Pick<Trajet, 'eau' | 'fleurs'>): 'plus fade' | 'même goût' | 'plus fort' => {
  const d = p.fleurs - DOSAGE * p.eau;
  return d === 0 ? 'même goût' : d < 0 ? 'plus fade' : 'plus fort';
};

/** Tableau de valeurs d'une situation : une grandeur x et une ou deux grandeurs y. */
export interface Tableau {
  x: { nom: string; unite: string; max: number };
  y: { nom: string; unite: string; max: number };
  series: { nom: string; points: { x: number; y: number }[]; courant: { x: number; y: number } | null }[];
}
type Note = Pick<Trajet, 'scene' | 'produit' | 'masse' | 'km' | 'eau' | 'fleurs' | 'depart' | 'arrivee' | 'echelle' | 'vitesse' | 't'>;
/** Construit le tableau de la situation affichée à partir des mesures notées et du montage. */
export function tableau(p: Trajet, notes: Note[]): Tableau {
  const ici = notes.filter((n) => n.scene === p.scene);
  const trier = (l: { x: number; y: number }[]) => [...new Map(l.map((q) => [`${q.x}|${q.y}`, q])).values()].sort((a, b) => a.x - b.x || a.y - b.y);
  if (p.scene === 'marche') {
    const f = (n: Note) => ({ x: n.masse, y: prix(n) });
    return { x: { nom: 'masse', unite: 'kg', max: MASSE.max }, y: { nom: 'prix', unite: 'F', max: PRODUITS[p.produit].prix * MASSE.max }, series: [{ nom: PRODUITS[p.produit].nom, points: trier(ici.filter((n) => n.produit === p.produit).map(f)), courant: f(p) }] };
  }
  if (p.scene === 'livraison') {
    const f = (t: 'A' | 'B') => (n: Note) => ({ x: n.km, y: prixCourse(t, n.km) });
    return { x: { nom: 'distance', unite: 'km', max: KM.max }, y: { nom: 'prix', unite: 'F', max: 2000 }, series: (['A', 'B'] as const).map((t) => ({ nom: `Livreur ${t}`, points: trier(ici.map(f(t))), courant: f(t)(p) })) };
  }
  if (p.scene === 'bissap') {
    const f = (n: Note) => ({ x: n.eau, y: n.fleurs });
    return { x: { nom: 'eau', unite: 'L', max: EAU.max }, y: { nom: 'fleurs', unite: 'g', max: FLEURS.max }, series: [{ nom: 'Ma carafe', points: trier(ici.map(f)), courant: f(p) }] };
  }
  const f = (n: Note) => ({ x: n.t, y: parcourue(n as Trajet) });
  const D = distanceReelle(p) || 1000;
  const fin = Math.max(1, Math.ceil(D / metresParMinute(p.vitesse)));
  return {
    x: { nom: 'temps', unite: 'min', max: fin },
    y: { nom: 'distance', unite: 'm', max: D },
    series: [{ nom: 'Moto', points: trier(ici.filter((n) => n.depart === p.depart && n.arrivee === p.arrivee && n.echelle === p.echelle && n.vitesse === p.vitesse).map(f)), courant: f(p) }],
  };
}
/** Quotients y : x des points non nuls : tous égaux si les grandeurs sont proportionnelles. */
export function verdict(points: { x: number; y: number }[]): 'à compléter' | 'proportionnel' | 'non proportionnel' {
  if (points.some((q) => q.x === 0 && q.y !== 0)) return 'non proportionnel';
  const q = points.filter((r) => r.x > 0).map((r) => r.y / r.x);
  if (q.length < 2) return 'à compléter';
  return q.every((r) => Math.abs(r - q[0]) < 1e-9 * Math.max(1, Math.abs(q[0]))) ? 'proportionnel' : 'non proportionnel';
}
