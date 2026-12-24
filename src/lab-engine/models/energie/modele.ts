/**
 * Modèle « énergie et rendement » : objet qui tombe (énergies potentielle, cinétique et mécanique), chaîne
 * source → récepteur avec ses pertes, consommation électrique d'une maison. Énergies en joules ou en kWh.
 */
export const VERSION_MODELE_ENERGIE = '1.0.0';
export const G = 10;
export type Poste = 'chute' | 'chaine' | 'maison';
export type Objet = 'mangue' | 'coco' | 'seau';
export type Source = 'batterie' | 'panneau' | 'dynamo';
export type Recepteur = 'incandescence' | 'del' | 'moteur' | 'resistance';
export type Lampes = 'incandescence' | 'fluo' | 'del';
export type Appareil = 'lampes' | 'ventilateur' | 'refrigerateur' | 'television' | 'fer';

export const OBJETS: Record<Objet, { nom: string; masse: number }> = {
  mangue: { nom: 'Mangue', masse: 0.4 },
  coco: { nom: 'Noix de coco', masse: 1.5 },
  seau: { nom: 'Seau de sable', masse: 10 },
};
export const SOURCES: Record<Source, { nom: string; de: string; rendement: number }> = {
  batterie: { nom: 'Batterie de 12 V', de: 'chimique', rendement: 0.9 },
  panneau: { nom: 'Panneau solaire', de: 'lumineuse', rendement: 0.2 },
  dynamo: { nom: 'Dynamo à manivelle', de: 'cinétique', rendement: 0.6 },
};
/** Puissance électrique reçue (W) sous 12 V, énergie utile et rendement. */
export const RECEPTEURS: Record<Recepteur, { nom: string; P: number; vers: string; rendement: number }> = {
  incandescence: { nom: 'Lampe à incandescence', P: 20, vers: 'lumineuse', rendement: 0.05 },
  del: { nom: 'Lampe à DEL', P: 2.5, vers: 'lumineuse', rendement: 0.4 },
  moteur: { nom: 'Moteur et hélice', P: 30, vers: 'cinétique', rendement: 0.7 },
  resistance: { nom: 'Résistance chauffante', P: 60, vers: 'thermique', rendement: 0.85 },
};
export const TENSION = 12;
/** Éclairement en plein soleil (W/m²). */
export const SOLEIL = 1000;
/** Eau chauffée par la résistance : 0,5 kg à 25 °C au départ. */
export const EAU = { masse: 0.5, T0: 25, c: 4180 };
export const LAMPES: Record<Lampes, { nom: string; P: number }> = {
  incandescence: { nom: 'À incandescence', P: 60 },
  fluo: { nom: 'Fluocompactes', P: 12 },
  del: { nom: 'À DEL', P: 8 },
};
export const APPAREILS: Record<Appareil, { nom: string; n: number; P: number; max: number; vers: string }> = {
  lampes: { nom: '4 lampes', n: 4, P: 0, max: 12, vers: 'lumineuse et thermique' },
  ventilateur: { nom: '2 ventilateurs', n: 2, P: 50, max: 24, vers: 'cinétique' },
  refrigerateur: { nom: 'Réfrigérateur', n: 1, P: 120, max: 24, vers: 'transfert thermique' },
  television: { nom: 'Télévision', n: 1, P: 80, max: 12, vers: 'lumineuse et sonore' },
  fer: { nom: 'Fer à repasser', n: 1, P: 1200, max: 3, vers: 'thermique' },
};
/** Prix du kWh par tranche mensuelle (FCFA), domestique petite puissance, 1er janvier 2026, hors taxes et redevance. */
export const TRANCHES: [number, number][] = [[150, 82], [250, 136.49], [Infinity, 159.36]];
export const JOURS = 30;
export interface Energie {
  poste: Poste;
  objet: Objet;
  /** Hauteur de départ (m) et hauteur actuelle de l'objet (m). */
  hauteur: number;
  y: number;
  /** L'objet a touché le sol et s'est arrêté. */
  arrete: boolean;
  source: Source;
  recepteur: Recepteur;
  /** Durée de fonctionnement (min). */
  duree: number;
  marche: boolean;
  lampes: Lampes;
  heures: Record<Appareil, number>;
  /** Numéro de la dernière journée jouée : relance le film. */
  journee: number;
  resolues: string[];
}
const HEURES: Record<Appareil, number> = { lampes: 5, ventilateur: 8, refrigerateur: 10, television: 4, fer: 0.5 };
export const energieDepart = (poste: Poste = 'chute', patch: Partial<Energie> = {}): Energie => ({
  poste, objet: 'mangue', hauteur: 5, y: 5, arrete: false, source: 'batterie', recepteur: 'incandescence', duree: 10, marche: false, lampes: 'incandescence', heures: { ...HEURES }, journee: 0, resolues: [], ...patch,
});
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Énergies de l'objet pendant sa chute, sans frottement. Une fois arrêté, tout est passé en chaleur et en déformation. */
export function chute(m: Pick<Energie, 'objet' | 'hauteur' | 'y' | 'arrete'>) {
  const P = OBJETS[m.objet].masse * G;
  const Em = P * m.hauteur;
  const Ep = P * m.y;
  const Ec = m.arrete ? 0 : Em - Ep;
  const v = m.arrete ? 0 : Math.sqrt(2 * G * (m.hauteur - m.y));
  return { P: arr(P), Ep: arr(Ep), Ec: arr(Ec), Em: arr(m.arrete ? 0 : Em), v: arr(v), Q: arr(m.arrete ? Em : 0), depart: arr(Em) };
}
/** Durée d'une chute libre (s). */
export const dureeChute = (h: number) => Math.sqrt((2 * h) / G);

/** Chaîne source → récepteur : puissances (W) et énergies (J) pendant la durée choisie. */
export function chaine(m: Pick<Energie, 'source' | 'recepteur' | 'duree'>) {
  const s = SOURCES[m.source];
  const k = RECEPTEURS[m.recepteur];
  const t = m.duree * 60;
  const Pabs = k.P / s.rendement;
  const Putile = k.P * k.rendement;
  const I = k.P / TENSION;
  return {
    t, I: arr(I, 3), R: arr(TENSION / I, 1), P: k.P,
    Pabs: arr(Pabs), Putile: arr(Putile), perteSource: arr(Pabs - k.P), perteRecepteur: arr(k.P - Putile),
    E: arr(k.P * t), Eabs: arr(Pabs * t, 0), Eutile: arr(Putile * t), kWh: arr((k.P * m.duree) / 60000, 4),
    rendement: arr(s.rendement * k.rendement, 3),
    /** Surface de panneau à éclairer en plein soleil (m²). */
    surface: arr(k.P / s.rendement / SOLEIL, 3),
    T: m.recepteur === 'resistance' ? arr(Math.min(100, EAU.T0 + (Putile * t) / (EAU.masse * EAU.c)), 1) : EAU.T0,
  };
}
export const puissance = (a: Appareil, lampes: Lampes) => (a === 'lampes' ? LAMPES[lampes].P : APPAREILS[a].P);
export function prix(kWh: number) {
  let reste = kWh;
  let bas = 0;
  let total = 0;
  for (const [haut, p] of TRANCHES) {
    const q = Math.min(reste, haut - bas);
    total += q * p;
    reste -= q;
    bas = haut;
    if (reste <= 0) break;
  }
  return Math.round(total);
}
/** Consommation de la maison : par appareil et par jour (kWh), par mois (kWh, FCFA). */
export function maison(m: Pick<Energie, 'lampes' | 'heures'>) {
  const lignes = (Object.keys(APPAREILS) as Appareil[]).map((id) => {
    const P = APPAREILS[id].n * puissance(id, m.lampes);
    return { id, P, h: m.heures[id], kWh: arr((P * m.heures[id]) / 1000, 3) };
  });
  const jour = arr(lignes.reduce((s, l) => s + l.kWh, 0), 3);
  const mois = arr(jour * JOURS, 1);
  return { lignes, totalP: lignes.reduce((s, l) => s + (l.h ? l.P : 0), 0), jour, mois, prix: prix(mois) };
}
/** Plages de marche (h) dans la journée, pour le film : [début, fin], éventuellement après minuit. */
export function plage(a: Appareil, h: number): [number, number] {
  if (a === 'refrigerateur') return [0, 24];
  const debut = { lampes: 19, ventilateur: 13, television: 20, fer: 9 }[a];
  const d = Math.max(0, Math.min(debut, 24 - h));
  return [d, d + h];
}
/** Cycle du réfrigérateur (h) : le moteur tourne au début de chaque cycle, puis s'arrête. */
const CYCLE = 2;
/** L'appareil marche-t-il à l'heure `t` (0 à 24) ? */
export function allume(a: Appareil, h: number, t: number): boolean {
  if (a === 'refrigerateur') return h >= 24 || t % CYCLE < (h / 24) * CYCLE;
  const [d, f] = plage(a, h);
  return h > 0 && t >= d && t < f;
}
/** Énergie consommée depuis minuit jusqu'à l'heure `t` (kWh). */
export function cumul(m: Pick<Energie, 'lampes' | 'heures'>, t: number): number {
  return maison(m).lignes.reduce((s, l) => {
    if (l.id === 'refrigerateur') {
      const dans = (l.h / 24) * CYCLE;
      return s + (l.P / 1000) * (Math.floor(t / CYCLE) * dans + Math.min(t % CYCLE, dans));
    }
    const [d, f] = plage(l.id, l.h);
    return s + (l.P / 1000) * Math.max(0, Math.min(t, f) - d);
  }, 0);
}

/* ---------- Gestes ---------- */
export const changerPoste = (m: Energie, poste: Poste): Energie => ({ ...m, poste });
export function regler(m: Energie, r: Partial<Energie>): Energie {
  const n = { ...m, ...r };
  if ('hauteur' in r || 'objet' in r) {
    n.hauteur = borner(Math.round(n.hauteur * 2) / 2, 1, 10);
    Object.assign(n, { y: n.hauteur, arrete: false });
  } else if ('y' in r) Object.assign(n, { y: borner(arr(n.y, 1), 0, n.hauteur), arrete: false });
  n.duree = borner(Math.round(n.duree), 1, 60);
  return n;
}
export const lacher = (m: Energie): Energie => ({ ...m, y: 0, arrete: true });
export const relever = (m: Energie): Energie => ({ ...m, y: m.hauteur, arrete: false });
export const reglerHeures = (m: Energie, a: Appareil, h: number): Energie => ({ ...m, heures: { ...m.heures, [a]: borner(Math.round(h * 4) / 4, 0, APPAREILS[a].max) } });
export const jouerJournee = (m: Energie): Energie => ({ ...m, journee: m.journee + 1 });
