/**
 * Réponse immunitaire (SVT 3e, L7). Quatre postes : une écharde et la réaction inflammatoire, la phagocytose, la réaction
 * entre anticorps et antigènes, la courbe d'anticorps après deux injections. Hypothèses et sources :
 * docs/lab/modeles/reponse-immunitaire.md. Contenu original SymLab.
 */
export const VERSION_IMMUNITE = '1.0.0';
export type Poste = 'plaie' | 'phago' | 'serums' | 'courbe';
export type Defenses = 'normales' | 'faibles';
export type Etape = 'entree' | 'alerte' | 'dilatation' | 'sortie' | 'phagocytose';
export type Phase = 'adhesion' | 'ingestion' | 'digestion' | 'rejet';
export type Serum = 'temoin' | 'antiX' | 'antiY' | 'inconnu';
export type Microbe = 'X' | 'Y';
export type Rappel = 'X' | 'Y' | 'XY';

const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Plaie : microbes en milliers, temps en heures
export const DUREE_PLAIE = 48;
export const DEPART_MICROBES = 5;
export const PAS_PLAIE = 0.1;
/** Ce que l'antiseptique laisse en place. */
export const RESTE_LAVAGE = 0.05;
export interface Plaie { microbes: number; globules: number; rougeur: number; gonflement: number }
const cache = new Map<string, Plaie[]>();
/** Évolution complète : multiplication des microbes, alerte, dilatation des vaisseaux, arrivée des globules blancs. */
export function evolution(defenses: Defenses, lave: number | null): Plaie[] {
  const cle = `${defenses}|${lave}`;
  const deja = cache.get(cle);
  if (deja) return deja;
  const l: Plaie[] = [];
  let [b, p, d, g] = [DEPART_MICROBES, 0, 0, 0];
  const N = Math.round(DUREE_PLAIE / PAS_PLAIE);
  for (let i = 0; i <= N; i++) {
    const t = i * PAS_PLAIE;
    if (lave !== null && Math.abs(t - lave) < PAS_PLAIE / 2) b *= RESTE_LAVAGE;
    l.push({ microbes: b, globules: p, rougeur: d, gonflement: g });
    // L'alerte vient de la peau blessée (elle s'éteint en un jour) et des microbes.
    const alerte = Math.min(1, 0.32 * Math.exp(-t / 14) + b / (b + 40));
    const [appel, place] = defenses === 'normales' ? [1, 1.5] : [0.06, 0.6];
    // Multiplication, moins les microbes mangés par les globules blancs arrivés du sang et par ceux qui vivent dans la peau.
    b = Math.max(0, b + PAS_PLAIE * (0.55 * b * (1 - b / 400) - (1.15 * b * p) / (1 + b / 170) - (place * b) / (b + 0.6)));
    if (b < 0.05) b = 0;
    p = borne(p + PAS_PLAIE * (0.17 * appel * Math.max(0, d - 0.12) * (1 - p) - 0.045 * p), 0, 1);
    d += (PAS_PLAIE * (alerte - d)) / 2;
    g += (PAS_PLAIE * (d - g)) / 3;
  }
  cache.set(cle, l);
  return l;
}
export function plaie(defenses: Defenses, lave: number | null, t: number): Plaie {
  const l = evolution(defenses, lave);
  const x = borne(t, 0, DUREE_PLAIE) / PAS_PLAIE;
  const i = Math.min(l.length - 2, Math.floor(x));
  const k = x - i;
  const [a, b] = [l[i], l[i + 1]];
  const m = (u: number, v: number) => u + (v - u) * k;
  return { microbes: m(a.microbes, b.microbes), globules: m(a.globules, b.globules), rougeur: m(a.rougeur, b.rougeur), gonflement: m(a.gonflement, b.gonflement) };
}
/** Température de la peau autour de la plaie (°C) : 33 °C au repos. */
export const PEAU_REPOS = 33;
export const temperaturePeau = (rougeur: number) => PEAU_REPOS + 4 * rougeur;
export const douleur = (p: Plaie) => borne(0.35 * p.rougeur + 0.65 * p.gonflement, 0, 1);
export type Issue = 'debut' | 'combat' | 'gueri' | 'depasse';
export const issue = (defenses: Defenses, p: Plaie, t: number): Issue => (defenses === 'faibles' && p.microbes > 200 ? 'depasse' : p.microbes < 0.5 ? (t > 3 ? 'gueri' : 'debut') : t < 1 ? 'debut' : 'combat');

export const ETAPES: Etape[] = ['entree', 'alerte', 'dilatation', 'sortie', 'phagocytose'];
export const NOM_ETAPE: Record<Etape, string> = {
  entree: 'Des microbes entrent',
  alerte: 'La peau blessée donne l’alerte',
  dilatation: 'Les petits vaisseaux s’élargissent',
  sortie: 'Des globules blancs sortent du sang',
  phagocytose: 'Les globules blancs mangent les microbes',
};

// ——— Phagocytose : film de 0 à 1
export const PHASES: Phase[] = ['adhesion', 'ingestion', 'digestion', 'rejet'];
export const BORNES_PHASES = [0.16, 0.36, 0.6, 0.84, 1];
export const NOM_PHASE: Record<Phase, { nom: string; dit: string }> = {
  adhesion: { nom: 'Adhésion', dit: 'le microbe se colle à la membrane du globule blanc' },
  ingestion: { nom: 'Ingestion', dit: 'la cellule entoure le microbe et l’enferme dans une poche' },
  digestion: { nom: 'Digestion', dit: 'des sacs d’enzymes se vident dans la poche et découpent le microbe' },
  rejet: { nom: 'Rejet des débris', dit: 'la poche s’ouvre et les restes sortent de la cellule' },
};
export const phaseDe = (s: number): Phase | 'approche' => (s < BORNES_PHASES[0] ? 'approche' : PHASES[Math.min(3, BORNES_PHASES.slice(1).findIndex((b) => s <= b + 1e-9))]);

// ——— Sérums et antigènes
export const SERUMS: Record<Serum, { nom: string; dit: string; contre: Microbe | null }> = {
  temoin: { nom: 'Sérum témoin', dit: 'd’une souris jamais mise en contact avec X ni Y', contre: null },
  antiX: { nom: 'Sérum anti-X', dit: 'd’une souris qui a rencontré l’antigène X', contre: 'X' },
  antiY: { nom: 'Sérum anti-Y', dit: 'd’une souris qui a rencontré l’antigène Y', contre: 'Y' },
  inconnu: { nom: 'Sérum mystère', dit: 'd’une souris qui a rencontré X, Y ou aucun des deux', contre: 'Y' },
};
export const MICROBES: Microbe[] = ['X', 'Y'];
export const LISTE_SERUMS: Serum[] = ['temoin', 'antiX', 'antiY', 'inconnu'];
export const agglutine = (s: Serum, m: Microbe) => SERUMS[s].contre === m;
export type Avis = '' | 'X' | 'Y' | 'aucun';

// ——— Courbe d'anticorps, en unités arbitraires (UA)
export const DUREE_COURBE = 90;
export const SEUIL_PROTECTION = 10;
/** Réponse à un seul contact : `delai` jours de silence, maximum `max` à `delai + montee`, puis baisse. */
const reponse = (dt: number, delai: number, montee: number, max: number, duree: number, reste: number) => {
  if (dt <= delai) return 0;
  const x = dt - delai;
  if (x < montee) return max * (0.5 - 0.5 * Math.cos((Math.PI * x) / montee));
  return reste + (max - reste) * Math.exp(-(x - montee) / duree);
};
/** Mémoire acquise `ecart` jours après le premier contact : 0 avant 5 jours, 1 à partir de 21 jours. */
export const memoire = (ecart: number) => borne((ecart - 5) / 16, 0, 1);
export const PRIMAIRE = { delai: 5, montee: 9, max: 12, duree: 10, reste: 1.5 };
export const SECONDAIRE = { delai: 2, montee: 6, max: 120, duree: 45, reste: 20 };
export const premiere = (dt: number) => reponse(dt, PRIMAIRE.delai, PRIMAIRE.montee, PRIMAIRE.max, PRIMAIRE.duree, PRIMAIRE.reste);
export function seconde(dt: number, ecart: number) {
  const k = memoire(ecart);
  const m = (a: number, b: number) => a + (b - a) * k;
  return reponse(dt, m(PRIMAIRE.delai, SECONDAIRE.delai), m(PRIMAIRE.montee, SECONDAIRE.montee), m(PRIMAIRE.max, SECONDAIRE.max), m(PRIMAIRE.duree, SECONDAIRE.duree), m(PRIMAIRE.reste, SECONDAIRE.reste));
}
/** Taux d'anticorps au jour `j` : premier contact avec X au jour 0, second contact au jour `jour2`. */
export function anticorps(j: number, jour2: number | null, rappel: Rappel) {
  const on = jour2 !== null && j >= jour2;
  const x = Math.max(premiere(j), on && rappel !== 'Y' ? seconde(j - jour2, jour2) : 0);
  const y = on && rappel !== 'X' ? premiere(j - jour2) : 0;
  return { x, y };
}
/** Premier jour, après le contact, où le taux dépasse le seuil de protection. */
export function jourProtege(jour2: number | null, rappel: Rappel): number | null {
  const d = jour2 ?? 0;
  for (let j = d; j <= DUREE_COURBE + 30; j += 0.5) if (anticorps(j, jour2, rappel).x >= SEUIL_PROTECTION && j > d + 0.4) return j - d;
  return null;
}

export interface Immunite {
  poste: Poste;
  t: number;
  lave: number | null;
  defenses: Defenses;
  ordre: Etape[];
  ordreVu: boolean;
  s: number;
  noms: Partial<Record<Phase, Phase>>;
  serum: Serum;
  microbe: Microbe;
  /** Mélanges déjà faits, sous la forme « serum|microbe ». */
  melanges: string[];
  avis: Avis;
  j: number;
  injecte: boolean;
  jour2: number | null;
  rappel: Rappel;
  releves: number[];
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
export const immuniteDepart = (poste: Poste = 'plaie', p: Partial<Immunite> = {}): Immunite => ({ poste, t: 0, lave: null, defenses: 'normales', ordre: [], ordreVu: false, s: 0, noms: {}, serum: 'temoin', microbe: 'X', melanges: [], avis: '', j: 0, injecte: false, jour2: null, rappel: 'X', releves: [], marche: false, geste: '', n: 0, refus: '', ...p });
const faire = (m: Immunite, geste: string, p: Partial<Immunite> = {}): Immunite => ({ ...m, refus: '', geste, n: m.n + 1, ...p });
const refuser = (m: Immunite, refus: string): Immunite => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });
export const changerPoste = (m: Immunite, poste: Poste): Immunite => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });

// Plaie
export const suivrePlaie = (m: Immunite): Immunite => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'suivre', { marche: true, t: m.t >= DUREE_PLAIE ? 0 : m.t, ...(m.t >= DUREE_PLAIE ? { lave: null } : {}) }));
export const placerHeure = (m: Immunite, t: number): Immunite => faire(m, 'heure', { t: borne(Math.round(t * 10) / 10, 0, DUREE_PLAIE), marche: false });
export function laver(m: Immunite): Immunite {
  if (m.lave !== null) return refuser(m, 'La plaie est déjà lavée. Pour comparer, recommence avec une nouvelle écharde.');
  return faire(m, 'laver', { lave: Math.round(m.t * 10) / 10 });
}
export const recommencerPlaie = (m: Immunite): Immunite => faire(m, 'nouvelle', { t: 0, lave: null, marche: false });
export const choisirDefenses = (m: Immunite, defenses: Defenses): Immunite => faire(m, 'defenses', { defenses, t: 0, lave: null, marche: false });
export const ordreJuste = (m: Immunite) => m.ordreVu && ETAPES.every((e, i) => m.ordre[i] === e);
export function ranger(m: Immunite, e: Etape): Immunite {
  if (m.ordre.includes(e)) return faire(m, 'retirer', { ordre: m.ordre.filter((x) => x !== e), ordreVu: false });
  return faire(m, 'ranger', { ordre: [...m.ordre, e], ordreVu: false });
}
export function verifierOrdre(m: Immunite): Immunite {
  if (m.ordre.length < ETAPES.length) return refuser(m, 'Range d’abord les cinq étapes, de la première à la dernière.');
  return faire(m, 'verifier', { ordreVu: true });
}
// Phagocytose
export const suivrePhago = (m: Immunite): Immunite => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'film', { marche: true, s: m.s >= 1 ? 0 : m.s }));
export const placerFilm = (m: Immunite, s: number): Immunite => faire(m, 'placer', { s: borne(s, 0, 1), marche: false });
export function nommer(m: Immunite, nom: Phase): Immunite {
  const p = phaseDe(m.s);
  if (p === 'approche') return refuser(m, 'Le microbe n’a pas encore touché le globule blanc. Avance le film.');
  return faire(m, 'nommer', { noms: { ...m.noms, [p]: nom }, marche: false });
}
export const nomsJustes = (m: Immunite) => PHASES.filter((p) => m.noms[p] === p);
// Sérums
export const choisirSerum = (m: Immunite, serum: Serum): Immunite => faire(m, 'serum', { serum });
export const choisirMicrobe = (m: Immunite, microbe: Microbe): Immunite => faire(m, 'microbe', { microbe });
export const cleMelange = (s: Serum, x: Microbe) => `${s}|${x}`;
export const melange = (m: Immunite, s: Serum = m.serum, x: Microbe = m.microbe) => m.melanges.includes(cleMelange(s, x));
export function melanger(m: Immunite): Immunite {
  if (melange(m)) return refuser(m, 'Ce mélange est déjà sur la plaque. Change de sérum ou de microbe.');
  return faire(m, 'melanger', { melanges: [...m.melanges, cleMelange(m.serum, m.microbe)] });
}
export const viderPlaque = (m: Immunite): Immunite => faire(m, 'vider', { melanges: [], avis: '' });
export const avisJuste = (m: Immunite) => m.avis === 'Y';
export function conclure(m: Immunite, avis: Avis): Immunite {
  if (!melange(m, 'inconnu', 'X') || !melange(m, 'inconnu', 'Y')) return refuser(m, 'Mélange d’abord le sérum mystère avec les deux microbes, X puis Y.');
  return faire(m, 'conclure', { avis });
}
// Courbe
export function injecter(m: Immunite): Immunite {
  if (!m.injecte) return faire(m, 'injecter', { injecte: true, j: 0, jour2: null, releves: [], marche: true, rappel: m.rappel });
  if (m.jour2 !== null) return refuser(m, 'La souris a déjà reçu deux injections. Prends une nouvelle souris pour changer l’expérience.');
  if (m.j < 7) return refuser(m, 'Attends au moins 7 jours avant la deuxième injection.');
  return faire(m, 'injecter', { jour2: Math.round(m.j), j: Math.round(m.j), marche: true });
}
export const choisirRappel = (m: Immunite, rappel: Rappel): Immunite => (m.jour2 !== null ? refuser(m, 'La deuxième injection est déjà faite. Prends une nouvelle souris pour changer.') : faire(m, 'rappel', { rappel }));
export const suivreJours = (m: Immunite): Immunite => (!m.injecte ? refuser(m, 'Fais d’abord la première injection.') : m.marche ? faire(m, 'pause', { marche: false }) : m.j >= DUREE_COURBE ? refuser(m, 'Le suivi est terminé : 90 jours. Prends une nouvelle souris pour recommencer.') : faire(m, 'jours', { marche: true }));
export function placerJour(m: Immunite, j: number): Immunite {
  if (!m.injecte) return refuser(m, 'Fais d’abord la première injection.');
  return faire(m, 'jour', { j: borne(Math.round(j), m.jour2 ?? 0, DUREE_COURBE), marche: false });
}
export function prelever(m: Immunite): Immunite {
  if (!m.injecte) return refuser(m, 'Fais d’abord la première injection.');
  const j = Math.round(m.j);
  if (m.releves.includes(j)) return refuser(m, 'Le sang de ce jour est déjà analysé. Avance de quelques jours.');
  return faire(m, 'prelever', { releves: [...m.releves, j].sort((a, b) => a - b), j, marche: false });
}
export const nouvelleSouris = (m: Immunite): Immunite => faire(m, 'souris', { injecte: false, j: 0, jour2: null, releves: [], marche: false });

export function tic(m: Immunite, dt: number): Immunite {
  if (!m.marche) return m;
  if (m.poste === 'plaie') { const t = Math.min(DUREE_PLAIE, m.t + dt * 2.6); return { ...m, t, marche: t < DUREE_PLAIE, refus: '' }; }
  if (m.poste === 'phago') { const s = Math.min(1, m.s + dt / 17); return { ...m, s, marche: s < 1, refus: '' }; }
  if (m.poste === 'courbe') { const j = Math.min(DUREE_COURBE, m.j + dt * 3.2); return { ...m, j, marche: j < DUREE_COURBE, refus: '' }; }
  return { ...m, marche: false };
}
