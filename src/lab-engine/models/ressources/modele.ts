/**
 * Ressources naturelles : carte de douze ressources du Sénégal, gestion d'un stock de poissons et d'un
 * gisement année après année, énergie d'un village sur 24 heures.
 */
export const VERSION_MODELE_RESSOURCES = '1.0.0';
export type Poste = 'carte' | 'gestion' | 'energie';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Carte ——————————————————————————————————————————————————————————————————————————————————————
export type Famille = 'eau' | 'vivante' | 'energie' | 'miniere';
export const FAMILLES: Record<Famille, string> = { eau: 'eau', vivante: 'ressource vivante', energie: 'ressource énergétique', miniere: 'ressource minière' };
export interface Ressource { id: string; nom: string; lieu: string; lon: number; lat: number; famille: Famille; renouvelable: boolean; usage: string }
/** Positions arrondies : une ressource n'existe pas qu'à cet endroit. */
export const RESSOURCES: Ressource[] = [
  { id: 'eau', nom: 'Eau douce', lieu: 'lac de Guiers', lon: -15.85, lat: 16.2, famille: 'eau', renouvelable: true, usage: 'eau potable de Dakar, irrigation' },
  { id: 'poissons', nom: 'Poissons', lieu: 'côte de Mbour et de Joal', lon: -17.35, lat: 14.15, famille: 'vivante', renouvelable: true, usage: 'alimentation, vente' },
  { id: 'foret', nom: 'Bois et forêt', lieu: 'Casamance', lon: -15.6, lat: 12.85, famille: 'vivante', renouvelable: true, usage: 'bois, fruits, miel, protection du sol' },
  { id: 'soleil', nom: 'Soleil', lieu: 'Bokhol, vallée du fleuve', lon: -15.0, lat: 16.42, famille: 'energie', renouvelable: true, usage: 'électricité solaire' },
  { id: 'vent', nom: 'Vent', lieu: 'Taïba Ndiaye', lon: -16.7, lat: 15.05, famille: 'energie', renouvelable: true, usage: 'électricité éolienne' },
  { id: 'or', nom: 'Or', lieu: 'Sabodala, région de Kédougou', lon: -12.15, lat: 13.17, famille: 'miniere', renouvelable: false, usage: 'bijoux, électronique' },
  { id: 'fer', nom: 'Fer', lieu: 'région de la Falémé', lon: -11.95, lat: 12.75, famille: 'miniere', renouvelable: false, usage: 'acier : outils, voitures, bâtiments' },
  { id: 'phosphates', nom: 'Phosphates', lieu: 'région de Matam', lon: -13.15, lat: 15.25, famille: 'miniere', renouvelable: false, usage: 'engrais' },
  { id: 'petrole', nom: 'Pétrole', lieu: 'Sangomar, en mer', lon: -17.75, lat: 13.5, famille: 'energie', renouvelable: false, usage: 'carburants, plastiques' },
  { id: 'gaz', nom: 'Gaz naturel', lieu: 'au large de Saint-Louis', lon: -17.65, lat: 16.0, famille: 'energie', renouvelable: false, usage: 'électricité, cuisson' },
  { id: 'sel', nom: 'Sel marin', lieu: 'marais du Saloum', lon: -16.15, lat: 14.1, famille: 'miniere', renouvelable: true, usage: 'alimentation, conservation du poisson' },
  { id: 'marbre', nom: 'Marbre', lieu: 'Ibel, région de Kédougou', lon: -12.75, lat: 12.62, famille: 'miniere', renouvelable: false, usage: 'carreaux, plans de travail' },
];
export const ressource = (id: string) => RESSOURCES.find((r) => r.id === id)!;
export interface Classement { famille: Famille; renouvelable: boolean }

// ——— Gestion ————————————————————————————————————————————————————————————————————————————————————
/** Stock maximal de poissons que la zone peut nourrir (t) et vitesse de renouvellement par an. */
export const STOCK_MAX = 1000;
export const TAUX = 0.5;
export const STOCK_DEPART = 600;
/** Une pirogue prend 12 t par an quand le poisson est abondant. */
export const PRISE = 12;
export const PIROGUES_MAX = 30;
export const ANNEES = 20;
/** Gisement : réserve (milliers de t) et besoin par an. */
export const RESERVE = 600;
export type Exploitee = 'poissons' | 'gisement';

// ——— Énergie ————————————————————————————————————————————————————————————————————————————————————
/** Besoin du village heure par heure (kWh) : 60 kWh par jour, avec une pointe le soir. */
export const BESOINS = [1, 1, 1, 1, 1, 1.5, 2, 2, 2, 2, 2.5, 3, 3, 2.5, 2.5, 2, 2, 2.5, 4, 6, 6, 5, 3, 1.5];
export const PANNEAUX_MAX = 24;
export const EOLIENNES_MAX = 3;
export const BATTERIE_MAX = 60;
/** Production d'un panneau (kWh) à l'heure h : 2 kWh pour une journée claire. */
export const soleilHeure = (h: number) => (h < 7 || h >= 19 ? 0 : (2 * Math.sin((Math.PI * (h + 0.5 - 7)) / 12)) / 7.66);
/** Vent (part de la pleine puissance) : fort sur la côte, faible à l'intérieur ; éolienne de 3 kW. */
export const ventHeure = (h: number, lieu: Lieu) => (lieu === 'cote' ? 0.42 : 0.1) * (1 + 0.35 * Math.sin(((h - 10) * Math.PI) / 12));
export const P_EOLIENNE = 3;
export type Lieu = 'cote' | 'interieur';
/** Groupe électrogène : litres de gazole par kWh et kilogrammes de CO₂ par litre. */
export const LITRES = 0.35;
export const CO2_LITRE = 2.7;

export interface Ressources {
  poste: Poste;
  choisie: string | null;
  classees: Record<string, Classement>;
  exploitee: Exploitee;
  pirogues: number;
  repos: boolean;
  petits: boolean;
  annee: number;
  stock: number;
  histoire: number[];
  prises: number[];
  besoin: number;
  recyclage: number;
  reserve: number;
  lieu: Lieu;
  panneaux: number;
  eoliennes: number;
  batterie: number;
  groupe: boolean;
  heure: number;
}
export const ressourcesDepart = (p: Partial<Ressources> = {}): Ressources => ({
  poste: 'carte', choisie: null, classees: {}, exploitee: 'poissons', pirogues: 20, repos: false, petits: false,
  annee: 0, stock: STOCK_DEPART, histoire: [STOCK_DEPART], prises: [], besoin: 40, recyclage: 0, reserve: RESERVE,
  lieu: 'cote', panneaux: 0, eoliennes: 0, batterie: 0, groupe: true, heure: 12, ...p,
});

export const juste = (id: string, c?: Classement) => !!c && c.famille === ressource(id).famille && c.renouvelable === ressource(id).renouvelable;
export const nbJustes = (m: Ressources) => RESSOURCES.filter((r) => juste(r.id, m.classees[r.id])).length;

/** Naissances moins morts naturelles en un an (t) : aucune si le stock est vide ou plein. */
export const renouvellement = (m: Pick<Ressources, 'stock' | 'repos' | 'petits'>) => TAUX * (m.repos ? 1.2 : 1) * (m.petits ? 0.55 : 1) * m.stock * (1 - m.stock / STOCK_MAX);
export const priseAnnuelle = (m: Pick<Ressources, 'stock' | 'pirogues'>) => m.pirogues * PRISE * Math.min(1, m.stock / 500);
/** Années de réserve au rythme actuel d'extraction. */
export const extraction = (m: Pick<Ressources, 'besoin' | 'recyclage'>) => m.besoin * (1 - m.recyclage / 100);
export const anneesRestantes = (m: Ressources) => m.reserve / Math.max(1e-9, extraction(m));

export function unAn(m: Ressources): Ressources {
  if (m.annee >= ANNEES) return m;
  if (m.exploitee === 'gisement') {
    const pris = Math.min(m.reserve, extraction(m));
    return { ...m, annee: m.annee + 1, reserve: m.reserve - pris, histoire: [...m.histoire, m.reserve - pris], prises: [...m.prises, pris] };
  }
  const pris = Math.min(m.stock, priseAnnuelle(m));
  let stock = borne(m.stock - pris + renouvellement(m), 0, STOCK_MAX);
  if (stock < 8) stock = 0;
  return { ...m, annee: m.annee + 1, stock, histoire: [...m.histoire, stock], prises: [...m.prises, pris] };
}
export const recommencer = (m: Ressources, p: Partial<Ressources> = {}): Ressources => {
  const x = { ...m, ...p };
  return { ...x, annee: 0, stock: STOCK_DEPART, reserve: RESERVE, prises: [], histoire: [x.exploitee === 'gisement' ? RESERVE : STOCK_DEPART] };
};
export type EtatStock = 'sain' | 'baisse' | 'effondre';
export const etatStock = (s: number): EtatStock => (s >= 450 ? 'sain' : s >= 150 ? 'baisse' : 'effondre');

// ——— Journée du village —————————————————————————————————————————————————————————————————————————
export interface Heure { solaire: number; eolien: number; groupe: number; batterie: number; besoin: number; manque: number }
export interface Journee { heures: Heure[]; solaire: number; eolien: number; groupe: number; litres: number; co2: number; coupures: number; perdu: number; partRenouvelable: number }
export function journee(m: Pick<Ressources, 'lieu' | 'panneaux' | 'eoliennes' | 'batterie' | 'groupe'>): Journee {
  // la batterie finit la journée comme elle l'a commencée : on répète la journée jusqu'à l'équilibre
  let charge = m.batterie / 2;
  let heures: Heure[] = [];
  let perdu = 0;
  for (let tour = 0; tour < 4; tour++) {
    heures = [];
    perdu = 0;
    for (let h = 0; h < 24; h++) {
      const solaire = m.panneaux * soleilHeure(h);
      const eolien = m.eoliennes * P_EOLIENNE * ventHeure(h, m.lieu);
      const besoin = BESOINS[h];
      let solde = solaire + eolien - besoin;
      let groupe = 0;
      let manque = 0;
      if (solde >= 0) {
        const recu = Math.min(solde, m.batterie - charge);
        charge += recu;
        perdu += solde - recu;
      } else {
        const rendu = Math.min(-solde, charge);
        charge -= rendu;
        solde += rendu;
        if (solde < -1e-9) {
          if (m.groupe) groupe = -solde;
          else manque = -solde;
        }
      }
      heures.push({ solaire, eolien, groupe, batterie: charge, besoin, manque });
    }
  }
  const total = (k: keyof Heure) => heures.reduce((s, x) => s + x[k], 0);
  const groupe = total('groupe');
  const manque = total('manque');
  const demande = total('besoin');
  return { heures, solaire: total('solaire'), eolien: total('eolien'), groupe, litres: groupe * LITRES, co2: groupe * LITRES * CO2_LITRE, coupures: heures.filter((x) => x.manque > 1e-6).length, perdu, partRenouvelable: ((demande - groupe - manque) / demande) * 100 };
}
