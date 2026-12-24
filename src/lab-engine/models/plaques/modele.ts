/**
 * Modèle « plaques » : la Terre d'aujourd'hui et d'hier, trois limites de plaques, le moteur de convection,
 * une boîte à sable pour les plis et les failles. Durées en millions d'années (Ma), distances en km, vitesses en cm par an.
 */
import { DUREE_DERIVE, distanceTerre, jadis, type Bloc, type Plaque } from './donnees';
export const VERSION_MODELE_PLAQUES = '1.0.0';
export type Poste = 'globe' | 'limite' | 'convection' | 'maquette';
const borne = (a: number, x: number, b: number) => Math.max(a, Math.min(b, x));

/* ---------- Le globe et la dérive des continents ---------- */
export type Calque = 'seismes' | 'volcans' | 'plaques' | 'fossiles';
export const CALQUES: Record<Calque, string> = { seismes: 'Séismes', volcans: 'Volcans actifs', plaques: 'Limites des plaques', fossiles: 'Fossiles et roches anciennes' };
export type Trajet = 'bresil' | 'dakar' | 'inde';
/** Deux points d'aujourd'hui, posés chacun sur un continent. `fin` : âge de la séparation ou du contact. */
export const TRAJETS: Record<Trajet, { nom: string; a: { bloc: Bloc; lon: number; lat: number; nom: string }; b: { bloc: Bloc; lon: number; lat: number; nom: string }; debut: number }> = {
  bresil: { nom: 'Natal (Brésil) – Douala (Cameroun)', a: { bloc: 'amerique-sud', lon: -35.2, lat: -5.8, nom: 'Natal' }, b: { bloc: 'afrique', lon: 9.7, lat: 4, nom: 'Douala' }, debut: 130 },
  dakar: { nom: 'Dakar – Caroline (États-Unis)', a: { bloc: 'afrique', lon: -17.4, lat: 14.7, nom: 'Dakar' }, b: { bloc: 'amerique-nord', lon: -76, lat: 35.5, nom: 'Caroline' }, debut: 180 },
  inde: { nom: 'Mumbai (Inde) – Lhassa (Tibet)', a: { bloc: 'inde', lon: 72.8, lat: 19, nom: 'Mumbai' }, b: { bloc: 'eurasie', lon: 91.1, lat: 29.7, nom: 'Lhassa' }, debut: 88 },
};
export function ecartContinents(t: Trajet, age: number): number {
  const { a, b } = TRAJETS[t];
  return Math.round(distanceTerre(jadis(a.bloc, a.lon, a.lat, age), jadis(b.bloc, b.lon, b.lat, age)) / 10) * 10;
}
/** 1 cm par an = 10 km par million d'années. */
export const vitesseMoyenne = (km: number, ma: number) => (ma > 0 ? km / ma / 10 : 0);
export type Indice = 'mesosaurus' | 'glossopteris' | 'montagnes';
export const INDICES: Record<Indice, { nom: string; dit: string; lieux: { bloc: Bloc; lon: number; lat: number }[] }> = {
  mesosaurus: { nom: 'Mésosaurus', dit: 'Un petit reptile d’eau douce ou saumâtre, trouvé seulement au Brésil et dans le sud de l’Afrique. Il ne pouvait pas traverser un océan.', lieux: [{ bloc: 'amerique-sud', lon: -52, lat: -26 }, { bloc: 'afrique', lon: 18, lat: -26 }] },
  glossopteris: { nom: 'Glossoptéris', dit: 'Une plante à grosses graines. On la trouve sur cinq morceaux séparés par des océans.', lieux: [{ bloc: 'amerique-sud', lon: -66, lat: -36 }, { bloc: 'afrique', lon: 27, lat: -28 }, { bloc: 'inde', lon: 80, lat: 22 }, { bloc: 'antarctique', lon: 30, lat: -74 }, { bloc: 'australie', lon: 149, lat: -25 }] },
  montagnes: { nom: 'Vieilles montagnes', dit: 'Les Appalaches et les Mauritanides, au nord-est du Sénégal, ont le même âge et les mêmes roches plissées : c’était une seule chaîne.', lieux: [{ bloc: 'amerique-nord', lon: -81, lat: 36 }, { bloc: 'afrique', lon: -12.5, lat: 17 }] },
};

/* ---------- Trois limites de plaques ---------- */
export type Limite = 'ecartement' | 'subduction' | 'collision';
export const LIMITES: Record<Limite, { nom: string; exemple: string; max: number }> = {
  ecartement: { nom: 'Écartement', exemple: 'fossé est-africain, mer Rouge, Atlantique', max: 30 },
  subduction: { nom: 'Rapprochement : océan sous continent', exemple: 'Andes, Japon', max: 30 },
  collision: { nom: 'Rapprochement : deux continents', exemple: 'Inde et Asie : l’Himalaya', max: 30 },
};
export const OCEAN_DEPART = 1500;
export const PENTE = 45;
/** Largeur (km) de chacun des continents qui se plissent. */
export const LARGEUR_PLISSEE = 900;
export type Etat = 'fosse' | 'mer' | 'ocean' | 'debut' | 'volcans' | 'ferme' | 'plis' | 'montagne';
export function limite(type: Limite, v: number, t: number) {
  const km = v * 10 * t;
  if (type === 'ecartement') {
    const etat: Etat = km < 60 ? 'fosse' : km < 500 ? 'mer' : 'ocean';
    return { km, etat, largeur: Math.max(0, km - 60), foyer: 15, altitude: 0, epaisseur: 7, plonge: 0 };
  }
  if (type === 'subduction') {
    const plonge = Math.min(OCEAN_DEPART, km);
    const prof = Math.min(700, Math.round(plonge * Math.sin((PENTE * Math.PI) / 180)));
    const etat: Etat = km >= OCEAN_DEPART ? 'ferme' : prof >= 100 ? 'volcans' : 'debut';
    return { km: plonge, etat, largeur: OCEAN_DEPART - plonge, foyer: prof, altitude: Math.round(4000 * borne(0, (plonge - 140) / 700, 1)), epaisseur: 35 + 25 * borne(0, plonge / 1000, 1), plonge };
  }
  const km2 = Math.min(LARGEUR_PLISSEE, km);
  const epaisseur = Math.min(70, (35 * 2 * LARGEUR_PLISSEE) / (2 * LARGEUR_PLISSEE - km2 * 1.0));
  const altitude = Math.round(((epaisseur - 35) * 1000 * 0.15) / 10) * 10;
  return { km: km2, etat: (altitude > 1500 ? 'montagne' : 'plis') as Etat, largeur: 0, foyer: Math.round(20 + 50 * (km2 / LARGEUR_PLISSEE)), altitude, epaisseur, plonge: 0 };
}
export type Repere3 = 'lithosphere' | 'asthenosphere' | 'dorsale' | 'croute-neuve' | 'fosse' | 'plaque-plongeante' | 'volcan' | 'foyers' | 'montagne' | 'racine';
export const REPERES3: Record<Repere3, { nom: string; dit: string; ou: Limite[] }> = {
  lithosphere: { nom: 'Lithosphère', dit: 'La croûte et le haut du manteau, rigides, environ 100 km d’épaisseur : c’est elle qui forme les plaques.', ou: ['ecartement', 'subduction', 'collision'] },
  asthenosphere: { nom: 'Asthénosphère', dit: 'Le manteau solide mais très chaud, qui se déforme lentement, sous les plaques.', ou: ['ecartement', 'subduction', 'collision'] },
  dorsale: { nom: 'Rift et dorsale', dit: 'Le magma monte dans le fossé central et durcit : la dorsale fabrique de la croûte neuve. C’est l’accrétion.', ou: ['ecartement'] },
  'croute-neuve': { nom: 'Croûte océanique', dit: 'Du basalte. Il est tout jeune à l’axe et de plus en plus vieux en s’éloignant des deux côtés.', ou: ['ecartement', 'subduction'] },
  fosse: { nom: 'Fosse océanique', dit: 'Un creux très profond, jusqu’à 11 km, là où la plaque océanique commence à plonger.', ou: ['subduction'] },
  'plaque-plongeante': { nom: 'Plaque qui plonge', dit: 'La lithosphère océanique, froide et lourde, s’enfonce sous l’autre : c’est la subduction.', ou: ['subduction'] },
  volcan: { nom: 'Volcans', dit: 'Vers 100 km de profondeur, l’eau libérée par la plaque fait fondre un peu de manteau : du magma monte.', ou: ['subduction'] },
  foyers: { nom: 'Foyers des séismes', dit: 'Ils sont de plus en plus profonds en s’éloignant de la fosse : ils dessinent la plaque qui plonge.', ou: ['subduction', 'collision'] },
  montagne: { nom: 'Chaîne de montagnes', dit: 'Les roches serrées se plissent, cassent et se chevauchent : la croûte s’épaissit et s’élève.', ou: ['collision'] },
  racine: { nom: 'Racine de la chaîne', dit: 'La croûte s’épaissit surtout vers le bas : jusqu’à 70 km sous l’Himalaya, au lieu de 35 km.', ou: ['collision'] },
};

/* ---------- Le moteur : cuve chauffée ---------- */
export type Chauffe = 'centre' | 'bords';
/** Vitesse des plaquettes (mm/s) selon la puissance du chauffage (0 à 10). */
export const vitessePlaquettes = (p: number) => Math.round(0.22 * p * 100) / 100;
export const ECART_DEPART: Record<Chauffe, number> = { centre: 10, bords: 170 };
export const DUREE_CUVE = 60;
export const ecartPlaquettes = (c: Chauffe, p: number, s: number) => Math.round(c === 'centre' ? Math.min(170, 10 + 2 * vitessePlaquettes(p) * s) : Math.max(10, 170 - 2 * vitessePlaquettes(p) * s));

/* ---------- La boîte : plis et failles ---------- */
export type Matiere = 'pate' | 'sable';
export const MATIERES: Record<Matiere, string> = { pate: 'Pâte à modeler (roches souples)', sable: 'Sable tassé (roches cassantes)' };
export const LONGUEUR = 40;
export const EPAISSEUR = 6;
export type Structure = 'aucune' | 'plis' | 'plis-serres' | 'failles-inverses' | 'failles-normales' | 'amincie';
/** `d` : déplacement du bord mobile (cm) ; négatif = on pousse, positif = on tire. */
export function maquette(mat: Matiere, d: number) {
  const longueur = LONGUEUR + d;
  const taux = Math.round((d / LONGUEUR) * 1000) / 10;
  const structure: Structure = Math.abs(d) < 1 ? 'aucune' : d < 0 ? (mat === 'pate' ? (d <= -8 ? 'plis-serres' : 'plis') : 'failles-inverses') : mat === 'pate' ? 'amincie' : 'failles-normales';
  const epaisseur = Math.round(((EPAISSEUR * LONGUEUR) / longueur) * 10) / 10;
  return { longueur, taux, structure, epaisseur };
}
export const STRUCTURES: Record<Structure, string> = { aucune: 'couches plates', plis: 'plis : bosses (anticlinaux) et creux (synclinaux)', 'plis-serres': 'plis serrés et couchés', 'failles-inverses': 'failles inverses : un bloc monte sur l’autre', 'failles-normales': 'failles normales : un fossé s’effondre', amincie: 'couches amincies, sans plis' };

/* ---------- État et gestes ---------- */
export interface Plaques {
  poste: Poste;
  age: number;
  calques: Calque[];
  trajet: Trajet;
  plaque: Plaque | null;
  indice: Indice | null;
  limite: Limite;
  vitesse: number;
  temps: number;
  repere: Repere3 | null;
  chauffe: Chauffe;
  puissance: number;
  secondes: number;
  matiere: Matiere;
  deplacement: number;
  marche: boolean;
  geste: string;
  n: number;
  resolues: string[];
}
export function plaquesDepart(poste: Poste = 'globe', patch: Partial<Plaques> = {}): Plaques {
  return { poste, age: 0, calques: [], trajet: 'bresil', plaque: null, indice: null, limite: 'ecartement', vitesse: 4, temps: 0, repere: null, chauffe: 'centre', puissance: 0, secondes: 0, matiere: 'pate', deplacement: 0, marche: false, geste: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Plaques, g: string, p: Partial<Plaques>): Plaques => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Plaques, poste: Poste): Plaques => ({ ...m, poste, marche: false, geste: '' });
export const basculer = (m: Plaques, c: Calque): Plaques => geste(m, 'calque', { calques: m.calques.includes(c) ? m.calques.filter((x) => x !== c) : [...m.calques, c] });
export const remonter = (m: Plaques, age: number): Plaques => geste(m, 'age', { age: borne(0, Math.round(age), DUREE_DERIVE) });
export const suivre = (m: Plaques, trajet: Trajet): Plaques => geste(m, 'trajet', { trajet });
export const toucherPlaque = (m: Plaques, plaque: Plaque): Plaques => geste(m, 'plaque', { plaque });
export const toucherIndice = (m: Plaques, indice: Indice): Plaques => geste(m, 'indice', { indice, calques: m.calques.includes('fossiles') ? m.calques : [...m.calques, 'fossiles'] });
export const choisirLimite = (m: Plaques, l: Limite): Plaques => geste(m, 'limite', { limite: l, temps: 0, repere: null, marche: false });
export const reglerVitesse = (m: Plaques, v: number): Plaques => geste(m, 'vitesse', { vitesse: borne(1, v, 10) });
export const avancer = (m: Plaques, temps: number): Plaques => geste(m, 'temps', { temps: borne(0, Math.round(temps * 10) / 10, LIMITES[m.limite].max) });
export const montrerRepere = (m: Plaques, r: Repere3): Plaques => (REPERES3[r].ou.includes(m.limite) ? geste(m, 'repere', { repere: r }) : m);
export const placerChauffe = (m: Plaques, chauffe: Chauffe): Plaques => geste(m, 'chauffe', { chauffe, secondes: 0, marche: false });
export const chauffer = (m: Plaques, puissance: number): Plaques => geste(m, 'puissance', { puissance: borne(0, puissance, 10), secondes: 0, marche: false });
export const laisserAller = (m: Plaques, secondes: number): Plaques => geste(m, 'secondes', { secondes: borne(0, Math.round(secondes * 10) / 10, DUREE_CUVE) });
export const remplir = (m: Plaques, matiere: Matiere): Plaques => geste(m, 'matiere', { matiere, deplacement: 0 });
export const deplacer = (m: Plaques, d: number): Plaques => geste(m, 'deplacement', { deplacement: borne(-14, d, 10) });
/** Une seconde d'horloge : le temps avance dans le poste ouvert. */
export function tic(m: Plaques, dt: number): Plaques {
  if (!m.marche) return m;
  if (m.poste === 'globe') { const age = Math.max(0, m.age - dt * 14); return { ...m, age, marche: age > 0 }; }
  if (m.poste === 'limite') { const t = Math.min(LIMITES[m.limite].max, m.temps + dt * 2); return { ...m, temps: t, marche: t < LIMITES[m.limite].max }; }
  if (m.poste === 'convection') { const s = Math.min(DUREE_CUVE, m.secondes + dt * 3); return { ...m, secondes: s, marche: s < DUREE_CUVE }; }
  return { ...m, marche: false };
}
export const lancer = (m: Plaques): Plaques => {
  if (m.marche) return geste(m, 'pause', { marche: false });
  if (m.poste === 'globe') return geste(m, 'lancer', { marche: true, age: m.age < 1 ? DUREE_DERIVE : m.age });
  if (m.poste === 'limite') return geste(m, 'lancer', { marche: true, temps: m.temps >= LIMITES[m.limite].max ? 0 : m.temps });
  if (m.poste === 'convection') return geste(m, 'lancer', { marche: true, secondes: m.secondes >= DUREE_CUVE ? 0 : m.secondes });
  return m;
};
