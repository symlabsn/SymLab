/**
 * Aide à l'immunité (SVT 3e, L10). Quatre postes : vaccination et rappels, sérum contre vaccin après une blessure,
 * antibiogramme, traitement antibiotique jour par jour. Hypothèses : docs/lab/modeles/aide-immunite.md. Contenu original SymLab.
 */
export const VERSION_AIDE = '1.0.0';
export type Poste = 'vaccin' | 'serum' | 'antibiogramme' | 'traitement';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const doux = (a: number, b: number, x: number) => { const k = borne((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

/** Taux d'anticorps qui suffit à arrêter le microbe ou sa toxine, en unités arbitraires. */
export const SEUIL = 20;
/** Montée jusqu'à `max` après `delai` + `montee`, puis baisse vers `reste`. */
const reponse = (dt: number, delai: number, montee: number, max: number, duree: number, reste: number) => (dt <= delai ? 0 : dt < delai + montee ? max * (0.5 - 0.5 * Math.cos((Math.PI * (dt - delai)) / montee)) : reste + (max - reste) * Math.exp(-(dt - delai - montee) / duree));

// ——— Vaccination : temps en mois, sur cinq ans
export const DUREE_VACCIN = 60;
export const DOSES_MAX = 3;
/** Écart minimal entre deux doses, et écart qui rend la troisième durable (mois). */
export const ECART_MIN = 1;
export const ECART_LONG = 5;
/** Réponse à la dose de rang `k` (0, 1, 2), faite `ecart` mois après la précédente. */
export function reponseDose(k: number, dt: number, ecart: number): number {
  if (k === 0) return reponse(dt, 0.2, 0.8, 14, 3, 2);
  if (k === 1) return reponse(dt, 0.1, 0.5, 90, 5, 8);
  return ecart >= ECART_LONG ? reponse(dt, 0.1, 0.5, 180, 30, 30) : reponse(dt, 0.1, 0.5, 110, 10, 12);
}
export function tauxVaccin(doses: readonly number[], t: number): number {
  return doses.reduce((a, d, k) => (t > d ? Math.max(a, reponseDose(k, t - d, k ? d - doses[k - 1] : 0)) : a), 0);
}
/** Doses assez anciennes, au moment `t`, pour avoir laissé des cellules mémoire. */
export const memoires = (doses: readonly number[], t: number) => doses.filter((d) => t - d >= 0.5).length;
/** Jours de maladie quand le microbe arrive au mois `t`. */
export function joursMalade(doses: readonly number[], t: number): number {
  if (tauxVaccin(doses, t) >= SEUIL) return 0;
  return [12, 5, 2, 2][memoires(doses, t)];
}
/** Taux après l'arrivée du microbe au mois `c`. */
export function tauxContact(doses: readonly number[], c: number | null, t: number): number {
  const v = tauxVaccin(doses, t);
  if (c === null || t <= c) return v;
  return Math.max(v, memoires(doses, c) ? reponse(t - c, 0.05, 0.4, 150, 18, 20) : reponse(t - c, 0.2, 0.9, 40, 12, 6));
}

// ——— Sérum ou vaccin après une blessure : temps en jours
export const DUREE_SERUM = 60;
export const BLESSURE2 = 45;
export const JOUR_RAPPEL = 28;
export type Soin = 'rien' | 'serum' | 'vaccin' | 'deux';
export const SOINS: Record<Soin, string> = { rien: 'rien', serum: 'sérum seul', vaccin: 'vaccin seul', deux: 'sérum et vaccin' };
export const LISTE_SOINS: Soin[] = ['rien', 'serum', 'vaccin', 'deux'];
/** Anticorps reçus (sérum) et anticorps fabriqués (vaccin, puis rappel au jour 28). */
export const passif = (s: Soin, t: number) => ((s === 'serum' || s === 'deux') && t >= 0 ? 100 * Math.exp(-t / 9) : 0);
export const actif = (s: Soin, t: number) => (s === 'vaccin' || s === 'deux' ? Math.max(reponse(t, 5, 9, 14, 40, 3), t > JOUR_RAPPEL ? reponse(t - JOUR_RAPPEL, 2, 6, 90, 120, 10) : 0) : 0);
export const tauxSoin = (s: Soin, t: number) => passif(s, t) + actif(s, t);
/** La toxine du tétanos agit de 3 à 10 jours après la blessure : il faut des anticorps pendant tout ce temps. */
export const FENETRE = [3, 10] as const;
export function protege(s: Soin, blessure: 1 | 2): boolean {
  const j0 = blessure === 1 ? 0 : BLESSURE2;
  for (let t = FENETRE[0]; t <= FENETRE[1]; t += 0.5) if (tauxSoin(s, j0 + t) < SEUIL) return false;
  return true;
}
/** Toxine libre dans le sang (0 à 1) après une blessure, si rien ne la neutralise. */
export const toxine = (dt: number) => (dt < 1 ? 0 : doux(1, 6, dt) * (1 - doux(12, 26, dt)));
export function toxineLibre(s: Soin, t: number): number {
  const x = Math.max(toxine(t), t >= BLESSURE2 ? toxine(t - BLESSURE2) : 0);
  return x * (1 - borne(tauxSoin(s, t) / SEUIL, 0, 1));
}
export const ETAPES_SERUM = ['Injecter l’anatoxine au cheval', 'Faire les rappels', 'Prélever un peu de sang', 'Séparer le sérum'];

// ——— Antibiogramme : diamètres en millimètres
export type Souche = 'awa' | 'omar' | 'bineta';
export type Antibio = 'A' | 'B' | 'C' | 'D' | 'E';
export type Disque = Antibio | 'T';
export const LISTE_ANTIBIO: Antibio[] = ['A', 'B', 'C', 'D', 'E'];
export const LISTE_DISQUES: Disque[] = ['A', 'B', 'C', 'D', 'E', 'T'];
/** Diamètre du disque de papier : sans effet, la zone claire se réduit à lui. */
export const PAPIER = 6;
export const SOUCHES: Record<Souche, { nom: string; signe: string; zones: Record<Antibio, number> }> = {
  awa: { nom: 'Awa', signe: 'une plaie infectée', zones: { A: 28, B: 12, C: 21, D: 6, E: 17 } },
  omar: { nom: 'Omar', signe: 'une otite', zones: { A: 6, B: 23, C: 16, D: 30, E: 10 } },
  bineta: { nom: 'Bineta', signe: 'une infection urinaire', zones: { A: 6, B: 9, C: 18, D: 13, E: 25 } },
};
export const LISTE_SOUCHES: Souche[] = ['awa', 'omar', 'bineta'];
export const zone = (s: Souche, d: Disque) => (d === 'T' ? PAPIER : SOUCHES[s].zones[d]);
export type Effet = 'S' | 'I' | 'R';
export const LIMITES = { S: 20, R: 15 };
export const NOM_EFFET: Record<Effet, string> = { S: 'sensible', I: 'effet insuffisant', R: 'résistante' };
export const effet = (mm: number): Effet => (mm >= LIMITES.S ? 'S' : mm < LIMITES.R ? 'R' : 'I');
export const meilleur = (s: Souche): Antibio => LISTE_ANTIBIO.reduce((a, x) => (zone(s, x) > zone(s, a) ? x : a), 'A' as Antibio);
export const INCUBATION = 24;
/** Part du tapis de bactéries déjà poussé après `h` heures. */
export const pousse = (h: number) => doux(3, 20, h);

// ——— Traitement : bactéries par millilitre, temps en jours
export const DUREE_CURE = 14;
export const PRISES = 7;
export type Germe = 'bacterie' | 'virus';
export interface Etat { S: number; R: number; V: number }
const PAS = 0.05;
export const DEPART_S = 1e6;
export const DEPART_R = 20;
const [CROIT, SOUTIEN, TUE_S, TUE_R, PLEIN] = [1.2, 0.2, 3.2, 1.5, 1e8];
const cache = new Map<string, Etat[]>();
/** Évolution complète : multiplication, défenses de l'organisme, action de l'antibiotique les jours où il est pris. */
export function evolution(germe: Germe, prises: readonly boolean[]): Etat[] {
  const cle = `${germe}${prises.map(Number).join('')}`;
  const deja = cache.get(cle);
  if (deja) return deja;
  const l: Etat[] = [];
  let [S, R] = germe === 'bacterie' ? [DEPART_S, DEPART_R] : [0, 0];
  for (let i = 0; i <= Math.round(DUREE_CURE / PAS); i++) {
    const t = i * PAS;
    // Virus : il se multiplie deux jours, puis les défenses l'éliminent. L'antibiotique n'entre pas dans le calcul.
    const V = germe === 'virus' ? 1e5 * Math.exp(1.15 * Math.min(t, 2.5) - 2.4 * Math.max(0, t - 2.5)) : 0;
    l.push({ S, R, V: V < 1 ? 0 : V });
    const a = prises[Math.floor(t + 1e-9)] ? 1 : 0; const libre = CROIT * (1 - (S + R) / PLEIN) - SOUTIEN;
    S *= Math.exp(PAS * (libre - TUE_S * a)); R *= Math.exp(PAS * (libre - TUE_R * a));
    if (S < 1) S = 0;
    if (R < 1) R = 0;
  }
  cache.set(cle, l);
  return l;
}
export function etat(germe: Germe, prises: readonly boolean[], t: number): Etat { const l = evolution(germe, prises); return l[borne(Math.round(t / PAS), 0, l.length - 1)]; }
export const total = (e: Etat) => e.S + e.R + e.V;
/** Fièvre : 37 °C sous dix mille microbes par millilitre, 39,5 °C au-delà de trois millions. */
export const temperature = (n: number) => 37 + 2.5 * doux(4, 6.5, n > 1 ? Math.log10(n) : 0);
export const gueri = (germe: Germe, prises: readonly boolean[]) => total(etat(germe, prises, DUREE_CURE)) === 0;
export const nbPrises = (p: readonly boolean[]) => p.filter(Boolean).length;
/** Le jour où la fièvre est tombée sous 37,3 °C pour la première fois. */
export function jourSansFievre(germe: Germe, prises: readonly boolean[]): number | null { const l = evolution(germe, prises); const i = l.findIndex((e) => temperature(total(e)) < 37.3); return i < 0 ? null : Math.round(i * PAS * 10) / 10; }

export interface Contact { doses: number; mois: number; taux: number; jours: number }
export interface Cure { germe: Germe; prises: number; complet: boolean; gueri: boolean }
export interface Aide {
  poste: Poste;
  // Vaccination
  t: number;
  doses: number[];
  contact: number | null;
  contacts: Contact[];
  // Sérum
  prep: number;
  soin: Soin;
  j: number;
  soins: Soin[];
  // Antibiogramme
  souche: Souche;
  poses: Disque[];
  h: number;
  disque: Disque;
  pied: number;
  mesures: Record<Souche, Disque[]>;
  choix: Partial<Record<Souche, Antibio>>;
  rates: number;
  // Traitement
  germe: Germe;
  prises: boolean[];
  d: number;
  cures: Cure[];
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
const SEPT = (k: number) => Array.from({ length: PRISES }, (_, i) => i < k);
export const aideDepart = (poste: Poste = 'vaccin', x: Partial<Aide> = {}): Aide => ({
  poste, t: 0, doses: [], contact: null, contacts: [], prep: 0, soin: 'rien', j: 0, soins: [], souche: 'awa', poses: [], h: 0, disque: 'A', pied: 6, mesures: { awa: [], omar: [], bineta: [] }, choix: {}, rates: 0,
  germe: 'bacterie', prises: SEPT(7), d: 0, cures: [], marche: false, geste: '', n: 0, refus: '', ...x,
});
const faire = (m: Aide, geste: string, x: Partial<Aide> = {}): Aide => ({ ...m, refus: '', geste, n: m.n + 1, ...x });
const refuser = (m: Aide, refus: string): Aide => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });
export const changerPoste = (m: Aide, poste: Poste): Aide => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });

// Vaccination
const dernier = (m: Aide) => Math.max(0, ...m.doses, m.contact ?? 0);
export const placerMois = (m: Aide, t: number): Aide => faire(m, 'mois', { t: borne(Math.round(t * 2) / 2, dernier(m), DUREE_VACCIN), marche: false });
export function vacciner(m: Aide): Aide {
  if (m.contact !== null) return refuser(m, 'Le microbe est déjà passé. Commence un nouveau suivi pour changer le calendrier.');
  if (m.doses.length >= DOSES_MAX) return refuser(m, 'Les trois doses sont faites. Laisse passer le temps.');
  if (m.doses.length && m.t - m.doses.at(-1)! < ECART_MIN) return refuser(m, 'Trop tôt : attends au moins un mois. La mémoire doit d’abord se former.');
  return faire(m, 'vacciner', { doses: [...m.doses, m.t] });
}
export const laisserPasser = (m: Aide): Aide => (m.marche ? faire(m, 'pause', { marche: false }) : m.t >= DUREE_VACCIN ? refuser(m, 'Les cinq ans sont passés. Commence un nouveau suivi.') : faire(m, 'temps', { marche: true }));
export function rencontrer(m: Aide): Aide {
  if (m.contact !== null) return refuser(m, 'Le microbe est déjà passé. Commence un nouveau suivi.');
  if (m.t > DUREE_VACCIN - 1) return refuser(m, 'Il ne reste pas assez de temps pour suivre la maladie. Recule un peu dans le calendrier.');
  const jours = joursMalade(m.doses, m.t);
  return faire(m, 'rencontrer', { contact: m.t, marche: true, contacts: [...m.contacts, { doses: m.doses.length, mois: m.t, taux: Math.round(tauxVaccin(m.doses, m.t)), jours }] });
}
export const nouveauSuivi = (m: Aide): Aide => faire(m, 'nouveau', { t: 0, doses: [], contact: null, marche: false });

// Sérum
export const preparer = (m: Aide): Aide => (m.prep >= ETAPES_SERUM.length ? refuser(m, 'Le flacon de sérum est prêt.') : faire(m, `prep${m.prep}`, { prep: m.prep + 1 }));
export function choisirSoin(m: Aide, soin: Soin): Aide {
  if ((soin === 'serum' || soin === 'deux') && m.prep < ETAPES_SERUM.length) return refuser(m, 'Il n’y a pas encore de sérum : prépare-le avec le cheval, en quatre étapes.');
  return faire(m, 'soin', { soin, j: 0, marche: false });
}
export const suivreSoin = (m: Aide): Aide => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'suivre', { marche: true, j: m.j >= DUREE_SERUM ? 0 : m.j }));
const finSoin = (m: Aide, j: number) => (j >= DUREE_SERUM && !m.soins.includes(m.soin) ? { soins: [...m.soins, m.soin] } : {});
export function placerJour(m: Aide, x: number): Aide { const j = borne(Math.round(x), 0, DUREE_SERUM); return faire(m, 'jour', { j, marche: false, ...finSoin(m, j) }); }

// Antibiogramme
export const choisirSouche = (m: Aide, souche: Souche): Aide => faire(m, 'souche', { souche, poses: [], h: 0, disque: 'A', pied: PAPIER, marche: false });
export function poser(m: Aide, d: Disque): Aide {
  if (m.poses.includes(d)) return m.h >= INCUBATION ? viserDisque(m, d) : refuser(m, 'Ce disque est déjà posé.');
  if (m.h > 0) return refuser(m, 'La boîte est déjà passée à l’étuve. Prends une nouvelle boîte.');
  return faire(m, 'poser', { poses: [...m.poses, d], disque: d });
}
export const poserTous = (m: Aide): Aide => (m.h > 0 ? refuser(m, 'La boîte est déjà passée à l’étuve. Prends une nouvelle boîte.') : m.poses.length >= 6 ? refuser(m, 'Les six disques sont déjà posés.') : faire(m, 'poser', { poses: [...LISTE_DISQUES] }));
export function incuber(m: Aide): Aide {
  if (m.marche) return faire(m, 'pause', { marche: false });
  if (m.poses.length < 6) return refuser(m, 'Pose d’abord les six disques, témoin compris.');
  return m.h >= INCUBATION ? refuser(m, 'La culture est prête : mesure les zones claires.') : faire(m, 'incuber', { marche: true });
}
export const viserDisque = (m: Aide, disque: Disque): Aide => faire(m, 'viser', { disque, pied: PAPIER });
export const reglerPied = (m: Aide, pied: number): Aide => faire(m, 'pied', { pied: borne(Math.round(pied), PAPIER - 1, 36) });
export const TOLERANCE = 1;
export function mesurerZone(m: Aide): Aide {
  if (m.h < INCUBATION) return refuser(m, 'Attends 24 heures : les bactéries n’ont pas encore poussé.');
  if (m.mesures[m.souche].includes(m.disque)) return refuser(m, 'Cette zone est déjà mesurée. Vise un autre disque.');
  if (Math.abs(m.pied - zone(m.souche, m.disque)) > TOLERANCE) return refuser(m, 'La règle ne touche pas les deux bords de la zone claire. Règle mieux le diamètre.');
  return faire(m, 'mesurer', { mesures: { ...m.mesures, [m.souche]: [...m.mesures[m.souche], m.disque] } });
}
export const choixJuste = (m: Aide, s: Souche) => m.choix[s] === meilleur(s);
export const choixJustes = (m: Aide) => LISTE_SOUCHES.filter((s) => choixJuste(m, s));
export function prescrire(m: Aide, x: Antibio): Aide {
  if (LISTE_ANTIBIO.some((a) => !m.mesures[m.souche].includes(a))) return refuser(m, 'Mesure d’abord les cinq zones de cette boîte.');
  return faire(m, 'prescrire', { choix: { ...m.choix, [m.souche]: x }, rates: m.rates + (x === meilleur(m.souche) ? 0 : 1) });
}

// Traitement
export const choisirGerme = (m: Aide, germe: Germe): Aide => faire(m, 'germe', { germe, d: 0, marche: false });
export const basculerPrise = (m: Aide, i: number): Aide => (i < 0 || i >= PRISES ? m : faire(m, 'prise', { prises: m.prises.map((x, k) => (k === i ? !x : x)), d: 0, marche: false }));
export const reglerPrises = (m: Aide, k: number): Aide => faire(m, 'prise', { prises: SEPT(borne(Math.round(k), 0, PRISES)), d: 0, marche: false });
const finCure = (m: Aide, d: number) => {
  if (d < DUREE_CURE) return {};
  const c: Cure = { germe: m.germe, prises: nbPrises(m.prises), complet: m.prises.every(Boolean), gueri: gueri(m.germe, m.prises) };
  return m.cures.some((x) => x.germe === c.germe && x.prises === c.prises && x.gueri === c.gueri) ? {} : { cures: [...m.cures, c] };
};
export const suivreCure = (m: Aide): Aide => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'cure', { marche: true, d: m.d >= DUREE_CURE ? 0 : m.d }));
export function placerCure(m: Aide, x: number): Aide { const d = borne(Math.round(x * 2) / 2, 0, DUREE_CURE); return faire(m, 'placer', { d, marche: false, ...finCure(m, d) }); }

export function tic(m: Aide, dt: number): Aide {
  if (!m.marche) return m;
  if (m.poste === 'vaccin') { const t = Math.min(DUREE_VACCIN, m.t + dt * 2.4); return { ...m, t, marche: t < DUREE_VACCIN, refus: '' }; }
  if (m.poste === 'serum') { const j = Math.min(DUREE_SERUM, m.j + dt * 4.5); return { ...m, j, marche: j < DUREE_SERUM, refus: '', ...finSoin(m, j) }; }
  if (m.poste === 'antibiogramme') { const h = Math.min(INCUBATION, m.h + dt * 5); return { ...m, h, marche: h < INCUBATION, refus: '' }; }
  const d = Math.min(DUREE_CURE, m.d + dt * 1.3); return { ...m, d, marche: d < DUREE_CURE, refus: '', ...finCure(m, d) };
}
