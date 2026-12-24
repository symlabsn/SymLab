/**
 * Groupes sanguins (SVT 3e, L9). Quatre postes : les mélanges de Landsteiner, le globule rouge géant à construire, le test
 * de groupe de quatre malades, la transfusion sur un mannequin. Règles : docs/lab/modeles/groupes-sanguins.md.
 * Contenu original SymLab.
 */
export const VERSION_GROUPES = '1.0.0';
export type Poste = 'landsteiner' | 'globule' | 'test' | 'transfusion';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type Marque = 'A' | 'B';
export type Groupe = 'A' | 'B' | 'AB' | 'O';
export const LISTE_GROUPES: Groupe[] = ['A', 'B', 'AB', 'O'];
/** Antigènes portés par les globules rouges, anticorps présents dans le plasma. */
export const GROUPES: Record<Groupe, { antigenes: Marque[]; anticorps: Marque[] }> = {
  A: { antigenes: ['A'], anticorps: ['B'] },
  B: { antigenes: ['B'], anticorps: ['A'] },
  AB: { antigenes: ['A', 'B'], anticorps: [] },
  O: { antigenes: [], anticorps: ['A', 'B'] },
};
/** Des amas se forment si un anticorps rencontre son antigène. */
export const amas = (anticorps: readonly string[], antigenes: readonly string[]) => anticorps.some((x) => antigenes.includes(x));

// ——— Landsteiner : cinq personnes, sérums et globules rouges croisés
export const PERSONNES: { n: number; groupe: Groupe }[] = [
  { n: 1, groupe: 'A' }, { n: 2, groupe: 'B' }, { n: 3, groupe: 'O' }, { n: 4, groupe: 'A' }, { n: 5, groupe: 'AB' },
];
export const NUMEROS = PERSONNES.map((p) => p.n);
export const groupeDe = (n: number) => PERSONNES[n - 1].groupe;
/** Résultat du mélange : sérum de la personne `s`, globules rouges de la personne `h`. */
export const croise = (s: number, h: number) => amas(GROUPES[groupeDe(s)].anticorps, GROUPES[groupeDe(h)].antigenes);

// ——— Test de groupe
export type Malade = 'fatou' | 'modou' | 'khady' | 'samba';
export type Rh = '+' | '-';
export const MALADES: Record<Malade, { nom: string; groupe: Groupe; rh: Rh }> = {
  fatou: { nom: 'Fatou', groupe: 'A', rh: '+' },
  modou: { nom: 'Modou', groupe: 'O', rh: '-' },
  khady: { nom: 'Khady', groupe: 'AB', rh: '+' },
  samba: { nom: 'Samba', groupe: 'B', rh: '+' },
};
export const LISTE_MALADES: Malade[] = ['fatou', 'modou', 'khady', 'samba'];
export type Test = 'A' | 'B' | 'D' | 'T';
export const TESTS: Record<Test, { nom: string; court: string }> = {
  A: { nom: 'sérum anti-A', court: 'anti-A' }, B: { nom: 'sérum anti-B', court: 'anti-B' }, D: { nom: 'sérum anti-D', court: 'anti-D' }, T: { nom: 'eau salée (témoin)', court: 'témoin' },
};
export const LISTE_TESTS: Test[] = ['A', 'B', 'D', 'T'];
const marques = (g: Groupe, rh: Rh): string[] => [...GROUPES[g].antigenes, ...(rh === '+' ? ['D'] : [])];
/** Durée du balancement de la carte (s) ; les amas se voient entre 8 et 35 s. */
export const DUREE_TEST = 45;
export const avance = (s: number) => { const x = borne((s - 8) / 27, 0, 1); return x * x * (3 - 2 * x); };
export const reaction = (p: Malade, t: Test) => t !== 'T' && marques(MALADES[p].groupe, MALADES[p].rh).includes(t);
export interface Carte { g: Groupe | ''; rh: Rh | '' }

// ——— Transfusion
export type Poche = `${Groupe}${Rh}`;
export const POCHES: Poche[] = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
export const lirePoche = (p: Poche) => ({ groupe: p.slice(0, -1) as Groupe, rh: p.slice(-1) as Rh });
export type Verdict = 'ok' | 'amas' | 'rhesus';
/** Globules rouges de la poche dans le sang du malade. 'rhesus' : pas d'amas la première fois, mais interdit. */
export function verdict(p: Poche, r: Malade): Verdict {
  const [d, m] = [lirePoche(p), MALADES[r]];
  if (amas(GROUPES[m.groupe].anticorps, GROUPES[d.groupe].antigenes)) return 'amas';
  return d.rh === '+' && m.rh === '-' ? 'rhesus' : 'ok';
}
export const possibles = (r: Malade) => POCHES.filter((p) => verdict(p, r) === 'ok');

export interface Essai { p: Poche; r: Malade }
export interface Sanguin {
  poste: Poste;
  // Landsteiner
  serum: number;
  hematies: number;
  /** Mélanges faits : numéro du sérum puis numéro des globules rouges. */
  puits: string[];
  noms: Partial<Record<number, Groupe>>;
  nomsVus: boolean;
  // Globule géant
  antigenes: Record<Marque, boolean>;
  anticorps: Record<Marque, boolean>;
  rhesus: boolean;
  trouves: Groupe[];
  // Test
  malade: Malade;
  sang: boolean;
  verses: Test[];
  s: number;
  /** Case regardée à la loupe. */
  vue: Test;
  cartes: Record<Malade, Carte>;
  // Transfusion
  receveur: Malade;
  poche: Poche;
  u: number;
  essais: Essai[];
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
const vide = (): Carte => ({ g: '', rh: '' });
export const sanguinDepart = (poste: Poste = 'landsteiner', x: Partial<Sanguin> = {}): Sanguin => ({
  poste, serum: 1, hematies: 2, puits: [], noms: {}, nomsVus: false, antigenes: { A: false, B: false }, anticorps: { A: false, B: false }, rhesus: true, trouves: [],
  malade: 'fatou', sang: false, verses: [], s: 0, vue: 'A', cartes: { fatou: vide(), modou: vide(), khady: vide(), samba: vide() }, receveur: 'fatou', poche: 'B+', u: 0, essais: [], marche: false, geste: '', n: 0, refus: '', ...x,
});
const faire = (m: Sanguin, geste: string, x: Partial<Sanguin> = {}): Sanguin => ({ ...m, refus: '', geste, n: m.n + 1, ...x });
const refuser = (m: Sanguin, refus: string): Sanguin => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });
export const changerPoste = (m: Sanguin, poste: Poste): Sanguin => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });

// Landsteiner
export const cle = (s: number, h: number) => `${s}${h}`;
export const estFait = (m: Sanguin, s = m.serum, h = m.hematies) => m.puits.includes(cle(s, h));
export const choisirPuits = (m: Sanguin, s: number, h: number): Sanguin => faire(m, 'puits', { serum: s, hematies: h });
export const melanger = (m: Sanguin): Sanguin => (estFait(m) ? refuser(m, 'Ce mélange est déjà fait. Choisis un autre godet.') : faire(m, 'melanger', { puits: [...m.puits, cle(m.serum, m.hematies)] }));
/** Verse le sérum choisi dans les cinq godets de sa ligne. */
export function verserLigne(m: Sanguin): Sanguin {
  const neufs = NUMEROS.map((h) => cle(m.serum, h)).filter((k) => !m.puits.includes(k));
  return neufs.length ? faire(m, 'ligne', { puits: [...m.puits, ...neufs] }) : refuser(m, `La ligne du sérum ${m.serum} est déjà remplie.`);
}
export const serumsUtilises = (m: Sanguin) => NUMEROS.filter((s) => m.puits.some((k) => k[0] === String(s)));
export const nommer = (m: Sanguin, n: number, g: Groupe): Sanguin => faire(m, 'nommer', { noms: { ...m.noms, [n]: g }, nomsVus: false });
export const nomsJustes = (m: Sanguin) => NUMEROS.filter((n) => m.noms[n] === groupeDe(n)).length;
export function verifierNoms(m: Sanguin): Sanguin {
  if (NUMEROS.some((n) => !m.noms[n])) return refuser(m, 'Donne d’abord un groupe à chacun des cinq savants.');
  if (m.puits.length < 5) return refuser(m, 'Mélange d’abord des sérums et des globules : il te faut des preuves.');
  return faire(m, 'verifier', { nomsVus: true });
}
export const viderPlaque = (m: Sanguin): Sanguin => faire(m, 'vider', { puits: [], noms: {}, nomsVus: false });

// Globule géant
export const basculer = (m: Sanguin, ou: 'antigenes' | 'anticorps', x: Marque): Sanguin => faire(m, ou, { [ou]: { ...m[ou], [x]: !m[ou][x] } } as Partial<Sanguin>);
export const basculerRhesus = (m: Sanguin): Sanguin => faire(m, 'rhesus', { rhesus: !m.rhesus });
const listeDe = (x: Record<Marque, boolean>) => (['A', 'B'] as Marque[]).filter((k) => x[k]);
/** Le sang construit : ses globules s'agglutinent-ils entre eux ? Quel groupe ? Quels anticorps manquent ? */
export function construit(m: Sanguin) {
  const [ag, ac] = [listeDe(m.antigenes), listeDe(m.anticorps)];
  const groupe = LISTE_GROUPES.find((g) => GROUPES[g].antigenes.join() === ag.join())!;
  const manque = GROUPES[groupe].anticorps.filter((x) => !ac.includes(x));
  const auto = amas(ac, ag);
  return { ag, ac, groupe, manque, auto, existe: !auto && manque.length === 0 };
}
export function valider(m: Sanguin): Sanguin {
  const c = construit(m);
  if (c.auto) return refuser(m, 'Impossible : ces anticorps agglutineraient les globules de la personne elle-même.');
  if (c.manque.length) return refuser(m, `Il manque quelque chose dans le plasma. Le groupe ${c.groupe} contient toujours l’anticorps de chaque antigène absent.`);
  return faire(m, 'valider', { trouves: m.trouves.includes(c.groupe) ? m.trouves : [...m.trouves, c.groupe] });
}

// Test
export const choisirMalade = (m: Sanguin, malade: Malade): Sanguin => faire(m, 'malade', { malade, sang: false, verses: [], s: 0, marche: false });
export const deposer = (m: Sanguin): Sanguin => (m.sang ? refuser(m, 'Le sang est déjà déposé.') : faire(m, 'deposer', { sang: true }));
export function verser(m: Sanguin, t: Test): Sanguin {
  if (!m.sang) return refuser(m, 'Dépose d’abord une goutte de sang dans chaque case.');
  if (m.verses.includes(t)) return refuser(m, 'Cette case a déjà reçu sa goutte.');
  return faire(m, `verser${t}`, { verses: [...m.verses, t], vue: t });
}
export const regarder = (m: Sanguin, vue: Test): Sanguin => faire(m, 'regarder', { vue });
export function balancer(m: Sanguin): Sanguin {
  if (m.marche) return faire(m, 'pause', { marche: false });
  if (LISTE_TESTS.some((t) => !m.verses.includes(t))) return refuser(m, 'Remplis d’abord les quatre cases, témoin compris.');
  return m.s >= DUREE_TEST ? refuser(m, 'La lecture est faite. Note le groupe sur la carte.') : faire(m, 'balancer', { marche: true });
}
export const lisible = (m: Sanguin) => m.s >= 35;
export function noter(m: Sanguin, x: Partial<Carte>): Sanguin {
  if (!lisible(m)) return refuser(m, 'Attends la fin du test : balance la carte et observe les gouttes.');
  return faire(m, 'noter', { cartes: { ...m.cartes, [m.malade]: { ...m.cartes[m.malade], ...x } } });
}
export const carteJuste = (m: Sanguin, p: Malade) => m.cartes[p].g === MALADES[p].groupe && m.cartes[p].rh === MALADES[p].rh;
export const cartesJustes = (m: Sanguin) => LISTE_MALADES.filter((p) => carteJuste(m, p));

// Transfusion
export const choisirReceveur = (m: Sanguin, receveur: Malade): Sanguin => faire(m, 'receveur', { receveur, u: 0, marche: false });
export const choisirPoche = (m: Sanguin, poche: Poche): Sanguin => faire(m, 'poche', { poche, u: 0, marche: false });
export function ouvrir(m: Sanguin): Sanguin {
  if (m.marche) return refuser(m, 'La poche coule déjà : observe la loupe.');
  return faire(m, 'ouvrir', { marche: true, u: 0 });
}
export const dejaVu = (m: Sanguin, p: Poche, r: Malade) => m.essais.some((e) => e.p === p && e.r === r);
export const servis = (m: Sanguin) => LISTE_MALADES.filter((r) => m.essais.some((e) => e.r === r && verdict(e.p, r) === 'ok'));
export const accidents = (m: Sanguin) => m.essais.filter((e) => verdict(e.p, e.r) !== 'ok').length;
export const nouvelleGarde = (m: Sanguin): Sanguin => faire(m, 'garde', { essais: [], u: 0, marche: false });

export function tic(m: Sanguin, dt: number): Sanguin {
  if (!m.marche) return m;
  if (m.poste === 'test') { const s = Math.min(DUREE_TEST, m.s + dt * 6); return { ...m, s, marche: s < DUREE_TEST, refus: '' }; }
  if (m.poste === 'transfusion') {
    const u = Math.min(1, m.u + dt / 4.5); const fin = u >= 1;
    return { ...m, u, marche: !fin, refus: '', ...(fin && !dejaVu(m, m.poche, m.receveur) ? { essais: [...m.essais, { p: m.poche, r: m.receveur }] } : {}) };
  }
  return { ...m, marche: false };
}
