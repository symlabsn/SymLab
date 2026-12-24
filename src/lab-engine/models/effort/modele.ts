/**
 * L'énergie pendant l'effort (SVT 3e, L4). Quatre postes : épreuve d'effort sur tapis roulant, sang d'un muscle au repos et en
 * activité, oxydation du glucose dans une fibre, chaleur de graines vivantes. Hypothèses : docs/lab/modeles/energie-effort.md.
 * Contenu original SymLab.
 */
export const VERSION_EFFORT = '1.0.0';
export type Poste = 'effort' | 'muscle' | 'fibre' | 'graines';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const doux = (x: number, a: number, b: number) => { const t = borne((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const arrondi = (x: number, n = 1) => Math.round(x * 10 ** n) / 10 ** n;

// ——— Épreuve d'effort : coureur de 60 kg, volumes en litres, durées en minutes
export const MASSE = 60;
export const VITESSE_MAX = 14;
/** Énergie libérée quand l'organisme utilise un litre de dioxygène (kJ). */
export const KJ_PAR_LITRE = 20;
/** Part de l'énergie qui devient mouvement ; le reste est de la chaleur. */
export const PART_MOUVEMENT = 0.25;
export type Altitude = 0 | 3000 | 4500;
export const ALTITUDES: Record<Altitude, { nom: string; air: number; maxi: number; repos: number }> = {
  0: { nom: 'niveau de la mer', air: 1, maxi: 3, repos: 70 },
  3000: { nom: '3 000 m', air: 0.7, maxi: 2.5, repos: 80 },
  4500: { nom: '4 500 m', air: 0.58, maxi: 2, repos: 90 },
};
export const LISTE_ALTITUDES: Altitude[] = [0, 3000, 4500];
export const COEUR_MAX = 200;
/** Dioxygène consommé (L/min) : 3,5 mL par kg et par minute au repos, puis marche et course. */
export const besoin = (v: number) => { const course = doux(v, 5, 8); return ((3.5 + (5 / 3) * (1 + course) * v) * MASSE) / 1000 + 0.09; };
export interface Effort { possible: boolean; O2: number; CO2: number; coeur: number; frequence: number; volume: number; ventilation: number; energie: number; mouvement: number; chaleur: number }
export function effort(v: number, alt: Altitude): Effort {
  const A = ALTITUDES[alt]; const b = besoin(v); const possible = b <= A.maxi + 1e-9; const O2 = Math.min(b, A.maxi);
  const p = borne((O2 - besoin(0)) / (ALTITUDES[0].maxi - besoin(0)), 0, 1); const q = borne((O2 - besoin(0)) / (A.maxi - besoin(0)), 0, 1); const k = Math.sqrt(1 + (1 - A.air));
  const frequence = Math.round((16 + 32 * p) * k); const volume = arrondi((0.5 + 1.8 * p ** 0.7) * k); const energie = O2 * KJ_PAR_LITRE; const mouvement = Math.max(0, energie - besoin(0) * KJ_PAR_LITRE) * PART_MOUVEMENT;
  return { possible, O2: arrondi(O2, 2), CO2: arrondi(O2, 2), coeur: Math.round(A.repos + (COEUR_MAX - A.repos) * q), frequence, volume, ventilation: arrondi(frequence * volume, 0), energie: arrondi(energie, 0), mouvement: arrondi(mouvement, 0), chaleur: arrondi(energie, 0) - arrondi(mouvement, 0) };
}
/** Plus grande vitesse entière que le coureur peut tenir. */
export const vitesseTenue = (alt: Altitude) => { let v = 0; while (v < VITESSE_MAX && effort(v + 1, alt).possible) v++; return v; };
export interface Releve { v: number; alt: Altitude }

// ——— Sang du muscle : quantités dans 100 mL de sang, débit en mL de sang par minute
export type Activite = 'repos' | 'leger' | 'intense';
export type Vaisseau = 'artere' | 'veine';
export const ACTIVITES: Record<Activite, { nom: string; debit: number; veine: { O2: number; CO2: number; glucose: number }; flexions: number }> = {
  repos: { nom: 'repos', debit: 10, veine: { O2: 15, CO2: 52, glucose: 87 }, flexions: 0 },
  leger: { nom: 'effort léger', debit: 100, veine: { O2: 9, CO2: 57, glucose: 84 }, flexions: 15 },
  intense: { nom: 'effort intense', debit: 300, veine: { O2: 4, CO2: 62, glucose: 80 }, flexions: 40 },
};
export const LISTE_ACTIVITES: Activite[] = ['repos', 'leger', 'intense'];
export const ARTERE = { O2: 20, CO2: 48, glucose: 90 };
export const VAISSEAUX: Record<Vaisseau, string> = { artere: 'artère', veine: 'veine' };
export const sang = (a: Activite, v: Vaisseau) => (v === 'artere' ? ARTERE : ACTIVITES[a].veine);
/** Ce que le muscle prend (O2 en mL, glucose en mg) et rejette (CO2 en mL) en une minute. */
export function echanges(a: Activite) { const { debit, veine } = ACTIVITES[a]; const k = debit / 100; return { O2: arrondi((ARTERE.O2 - veine.O2) * k), glucose: arrondi((ARTERE.glucose - veine.glucose) * k), CO2: arrondi((veine.CO2 - ARTERE.CO2) * k) }; }

// ——— Fibre musculaire : une molécule de glucose réagit avec six molécules de dioxygène
export const O2_PAR_GLUCOSE = 6;
/** Molécules de dioxygène apportées à chaque geste. */
export const LOT_O2 = 3;
/** Énergie libérée par l'oxydation d'un gramme de glucose (kJ). */
export const KJ_PAR_GRAMME = 16;
export const GLUCOSE_MAX = 4;
export const O2_MAX = 24;
export const reactions = (g: number, o: number) => Math.min(g, Math.floor(o / O2_PAR_GLUCOSE));
export type Usage = 'mouvement' | 'chaleur';

// ——— Graines dans des flacons isolants : heures, température en °C
export const DUREE_GRAINES = 48;
export const TEMPERATURE_SALLE = 25;
export type Contenu = 'germees' | 'bouillies' | 'seches';
export const CONTENUS: Record<Contenu, { nom: string; vivantes: boolean; gain: number }> = { germees: { nom: 'graines germées', vivantes: true, gain: 13 }, bouillies: { nom: 'graines bouillies', vivantes: false, gain: 0 }, seches: { nom: 'graines sèches', vivantes: true, gain: 0.3 } };
export const LISTE_CONTENUS: Contenu[] = ['germees', 'bouillies', 'seches'];
export const temperature = (c: Contenu | null, h: number) => arrondi(TEMPERATURE_SALLE + (c ? CONTENUS[c].gain : 0) * (1 - Math.exp(-h / 16)));
/** Le bon témoin : les mêmes graines, dans le même flacon, mais mortes. */
export const bonTemoin = (A: Contenu | null, B: Contenu | null) => (A === 'germees' && B === 'bouillies') || (A === 'bouillies' && B === 'germees');
export interface Essai { A: Contenu; B: Contenu }

export interface Energie {
  poste: Poste;
  // Effort
  v: number;
  alt: Altitude;
  releves: Releve[];
  // Muscle
  activite: Activite;
  dose: { a: Activite; v: Vaisseau } | null;
  dosages: string[];
  // Fibre
  g: number;
  o: number;
  u: number;
  lot: number;
  brulees: number;
  gaspille: boolean;
  // Graines
  A: Contenu | null;
  B: Contenu | null;
  h: number;
  chaux: boolean;
  essais: Essai[];
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
export const effortDepart = (poste: Poste = 'effort', x: Partial<Energie> = {}): Energie => ({
  poste, v: 0, alt: 0, releves: [], activite: 'repos', dose: null, dosages: [], g: 0, o: 0, u: 0, lot: 0, brulees: 0, gaspille: false, A: null, B: null, h: 0, chaux: false, essais: [], marche: false, geste: '', n: 0, refus: '', ...x,
});
const faire = (m: Energie, geste: string, x: Partial<Energie> = {}): Energie => ({ ...m, refus: '', geste, n: m.n + 1, ...x });
const refuser = (m: Energie, refus: string): Energie => ({ ...m, refus, geste: 'refus', n: m.n + 1 });
export const changerPoste = (m: Energie, poste: Poste): Energie => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', ...(m.lot ? { u: 0, lot: 0 } : {}), n: m.n + 1 });

// Effort
export const regler = (m: Energie, v: number): Energie => { const x = borne(Math.round(v), 0, VITESSE_MAX); return x === m.v ? m : faire(m, 'vitesse', { v: x }); };
export const accelerer = (m: Energie): Energie => (m.v >= VITESSE_MAX ? refuser(m, 'Le tapis est à sa vitesse maximale : 14 km/h.') : regler(m, Math.min(VITESSE_MAX, m.v + 2)));
export const ralentir = (m: Energie): Energie => (m.v <= 0 ? refuser(m, 'Le tapis est déjà arrêté : le coureur est au repos.') : regler(m, Math.max(0, m.v - 2)));
export const monter = (m: Energie, alt: Altitude): Energie => (alt === m.alt ? m : faire(m, 'altitude', { alt }));
const meme = (a: Releve, b: Releve) => a.v === b.v && a.alt === b.alt;
export function noter(m: Energie): Energie {
  if (!effort(m.v, m.alt).possible) return refuser(m, 'Le coureur s’essouffle et ralentit : il ne tient pas cette vitesse. Choisis une vitesse plus faible.');
  const r = { v: m.v, alt: m.alt };
  return m.releves.some((x) => meme(x, r)) ? refuser(m, 'Cette vitesse est déjà notée. Change la vitesse ou l’altitude.') : faire(m, 'noter', { releves: [...m.releves, r].sort((a, b) => a.alt - b.alt || a.v - b.v) });
}
export const effacer = (m: Energie): Energie => faire(m, 'effacer', { releves: [] });

// Muscle
export const bouger = (m: Energie, activite: Activite): Energie => (activite === m.activite ? m : faire(m, 'activite', { activite }));
export const prelever = (m: Energie, v: Vaisseau): Energie => { const cle = `${m.activite}-${v}`; return faire(m, 'prelever', { dose: { a: m.activite, v }, dosages: m.dosages.includes(cle) ? m.dosages : [...m.dosages, cle] }); };
/** Activités dont le sang a été analysé à l'entrée et à la sortie du muscle. */
export const comparees = (m: Energie) => LISTE_ACTIVITES.filter((a) => (['artere', 'veine'] as Vaisseau[]).every((v) => m.dosages.includes(`${a}-${v}`)));

// Fibre
export const apporterGlucose = (m: Energie): Energie => (m.marche ? m : m.g >= GLUCOSE_MAX ? refuser(m, 'La fibre a déjà assez de glucose. Pense au dioxygène.') : faire(m, 'glucose', { g: m.g + 1 }));
export const apporterO2 = (m: Energie, n = LOT_O2): Energie => (m.marche ? m : m.o + n > O2_MAX ? refuser(m, 'La fibre a déjà beaucoup de dioxygène. Pense au glucose.') : faire(m, 'dioxygene', { o: m.o + n }));
export function oxyder(m: Energie): Energie {
  if (m.marche) return m;
  if (!m.g && !m.o) return refuser(m, 'La fibre est vide : le sang doit d’abord lui apporter du glucose et du dioxygène.');
  if (!m.g) return refuser(m, 'Il n’y a pas de glucose : rien à oxyder, donc pas d’énergie.');
  const lot = reactions(m.g, m.o);
  return lot ? faire(m, 'oxyder', { lot, u: 0, marche: true }) : refuser(m, `Il manque du dioxygène : une molécule de glucose a besoin de ${O2_PAR_GLUCOSE} molécules de dioxygène.`);
}
export const vider = (m: Energie): Energie => faire(m, 'vider', { g: 0, o: 0, u: 0, lot: 0, brulees: 0, gaspille: false, marche: false });

// Graines
export function remplir(m: Energie, f: 'A' | 'B', c: Contenu): Energie { return m.h > 0 ? refuser(m, 'L’expérience a commencé. Prépare de nouveaux flacons avant de changer les graines.') : faire(m, 'remplir', { [f]: c } as Partial<Energie>); }
const finGraines = (m: Energie, h: number): Partial<Energie> => (h < DUREE_GRAINES || !m.A || !m.B || m.essais.some((e) => e.A === m.A && e.B === m.B) ? {} : { essais: [...m.essais, { A: m.A, B: m.B }] });
export const attendre = (m: Energie): Energie => (m.marche ? faire(m, 'pause', { marche: false }) : !m.A || !m.B ? refuser(m, 'Remplis d’abord les deux flacons.') : m.h >= DUREE_GRAINES ? refuser(m, 'Les 48 heures sont passées. Lis les deux thermomètres, puis prépare un nouvel essai.') : faire(m, 'attendre', { marche: true }));
export const placerHeure = (m: Energie, h: number): Energie => { if (!m.A || !m.B) return refuser(m, 'Remplis d’abord les deux flacons.'); const x = borne(Math.round(h), 0, DUREE_GRAINES); return faire(m, 'heure', { h: x, marche: false, ...finGraines(m, x) }); };
export const testerAir = (m: Energie): Energie => (m.h < 12 ? refuser(m, 'Attends au moins douze heures : il faut laisser le temps aux gaz de s’accumuler.') : faire(m, 'chaux', { chaux: true }));
export const nouveauxFlacons = (m: Energie): Energie => faire(m, 'nouveaux', { A: null, B: null, h: 0, chaux: false, marche: false });

export function tic(m: Energie, dt: number): Energie {
  if (!m.marche) return m;
  if (m.poste === 'fibre') { const u = Math.min(1, m.u + dt / 5); return u < 1 ? { ...m, u, refus: '' } : { ...m, u: 0, marche: false, refus: '', g: m.g - m.lot, o: m.o - m.lot * O2_PAR_GLUCOSE, brulees: m.brulees + m.lot, lot: 0, gaspille: m.gaspille || m.g !== m.lot || m.o !== m.lot * O2_PAR_GLUCOSE, geste: 'fini' }; }
  if (m.poste === 'graines') { const h = Math.min(DUREE_GRAINES, m.h + dt * 6); return { ...m, h, marche: h < DUREE_GRAINES, refus: '', ...finGraines(m, h) }; }
  return { ...m, marche: false };
}
