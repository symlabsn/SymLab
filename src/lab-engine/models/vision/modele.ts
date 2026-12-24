/**
 * Modèle « vision » : dissection d'un œil de bœuf, accommodation et pupille, défauts de l'œil et verres correcteurs.
 * Distances en cm, vergences en dioptries (δ), pupille en mm. `ecart` > 0 : l'image se forme derrière la rétine.
 */
export const VERSION_MODELE_VISION = '1.0.0';
export type Poste = 'dissection' | 'accommodation' | 'consultation';

/* ---------- Dissection ---------- */
export type Partie = 'sclerotique' | 'cornee' | 'aqueuse' | 'iris' | 'cristallin' | 'vitree' | 'retine' | 'choroide' | 'nerf' | 'papille';
export const PARTIES: Record<Partie, { nom: string; role: string; etape: number; transparent?: boolean }> = {
  sclerotique: { nom: 'Sclérotique', role: 'Le « blanc de l’œil » : une enveloppe solide qui protège.', etape: 0 },
  cornee: { nom: 'Cornée', role: 'La fenêtre transparente : elle laisse entrer la lumière et la dévie.', etape: 0, transparent: true },
  nerf: { nom: 'Nerf optique', role: 'Il conduit le message nerveux de la rétine jusqu’au cerveau.', etape: 1 },
  aqueuse: { nom: 'Humeur aqueuse', role: 'Un liquide clair comme de l’eau, entre la cornée et le cristallin.', etape: 2, transparent: true },
  iris: { nom: 'Iris', role: 'Le disque coloré percé de la pupille : il règle la quantité de lumière.', etape: 3 },
  cristallin: { nom: 'Cristallin', role: 'Une lentille souple : elle fait la mise au point sur la rétine.', etape: 4, transparent: true },
  vitree: { nom: 'Humeur vitrée', role: 'Une gelée transparente qui garde l’œil bien rond.', etape: 5, transparent: true },
  retine: { nom: 'Rétine', role: 'Le voile sensible : ses cellules changent la lumière en message nerveux.', etape: 6 },
  choroide: { nom: 'Choroïde', role: 'Une couche sombre et pleine de vaisseaux : elle nourrit la rétine.', etape: 7 },
  papille: { nom: 'Point aveugle', role: 'Le départ du nerf optique : aucune cellule sensible, donc on n’y voit rien.', etape: 7 },
};
export const ORDRE_PARTIES = Object.keys(PARTIES) as Partie[];
export type Coup = 'nettoyer' | 'cornee' | 'iris' | 'cristallin' | 'ouvrir' | 'vitree' | 'retine';
export const COUPS: Record<Coup, { nom: string; dit: string; faute: string }> = {
  nettoyer: { nom: 'Ôter la graisse et les muscles', dit: 'Le globe est propre : on voit la sclérotique blanche et le départ du nerf optique.', faute: 'La graisse et les muscles cachent encore le globe.' },
  cornee: { nom: 'Découper la cornée', dit: 'La cornée se soulève et un liquide clair s’écoule : c’est l’humeur aqueuse.', faute: 'La cornée ferme encore l’avant de l’œil.' },
  iris: { nom: 'Retirer l’iris', dit: 'L’iris est un anneau souple. Le trou du milieu est la pupille : ce n’est pas une pièce, c’est un vide.', faute: 'L’iris est encore devant le cristallin.' },
  cristallin: { nom: 'Sortir le cristallin', dit: 'Posé sur le journal, le cristallin grossit les lettres : c’est une lentille convergente.', faute: 'Le cristallin est encore dans l’œil.' },
  ouvrir: { nom: 'Couper le globe en deux', dit: 'Dans la moitié arrière, une gelée transparente remplit l’œil : l’humeur vitrée.', faute: 'Le globe n’est pas encore ouvert.' },
  vitree: { nom: 'Vider l’humeur vitrée', dit: 'La gelée glisse hors de l’œil. Au fond, un voile fin et rosé apparaît : la rétine.', faute: 'L’humeur vitrée couvre encore la rétine.' },
  retine: { nom: 'Soulever la rétine', dit: 'La rétine se décolle partout, sauf en un point : là où part le nerf optique.', faute: '' },
};
export const ORDRE_COUPS = Object.keys(COUPS) as Coup[];

/* ---------- Accommodation et pupille ---------- */
/** Accommodation maximale (δ) selon l'âge : ordres de grandeur, interpolés. */
const AGES = [10, 20, 30, 40, 50, 60, 70];
const RESERVES = [14, 10, 7, 4.5, 2, 1, 0.5];
export function reserve(age: number): number {
  const a = Math.max(AGES[0], Math.min(AGES[AGES.length - 1], age));
  const i = Math.min(AGES.length - 2, AGES.findIndex((x, k) => a <= (AGES[k + 1] ?? x)));
  return Math.round((RESERVES[i] + ((RESERVES[i + 1] - RESERVES[i]) * (a - AGES[i])) / (AGES[i + 1] - AGES[i])) * 100) / 100;
}
/** Distance minimale de vision nette (cm) d'un œil sans défaut. */
export const plusProche = (age: number) => 100 / reserve(age);
/** 1000 cm et plus : l'objet est « loin », sa lumière arrive presque parallèle. */
export const LOIN = 1000;
export const besoin = (d: number) => (d >= LOIN ? 0 : 100 / d);
export const TOLERANCE = 0.3;
/** Lumière de 0 (nuit sans lune) à 10 (plein soleil) ; diamètre de la pupille de 8 à 2 mm. */
export const pupille = (lumiere: number) => Math.round((8 - 0.6 * lumiere) * 10) / 10;
export const ENDROITS = ['nuit sans lune', 'nuit de lune', 'rue éclairée', 'chambre, bougie', 'chambre, ampoule', 'salle de classe', 'véranda', 'ombre d’un manguier', 'ciel couvert', 'cour au soleil', 'plage à midi'];
export type Ou = 'avant' | 'sur' | 'derriere';
export const ou = (e: number): Ou => (Math.abs(e) <= TOLERANCE ? 'sur' : e < 0 ? 'avant' : 'derriere');
export const DIT_OU: Record<Ou, string> = { avant: 'en avant de la rétine', sur: 'sur la rétine', derriere: 'derrière la rétine' };

/* ---------- Consultation ---------- */
export type Defaut = 'aucun' | 'myopie' | 'hypermetropie' | 'presbytie' | 'astigmatisme';
export const DEFAUTS: Record<Defaut, { nom: string; cause: string; verre: Verre }> = {
  aucun: { nom: 'Aucun défaut', cause: 'L’image se forme sur la rétine, de loin comme de près.', verre: 'aucun' },
  myopie: { nom: 'Myopie', cause: 'L’œil est trop long : de loin, l’image se forme en avant de la rétine.', verre: 'divergent' },
  hypermetropie: { nom: 'Hypermétropie', cause: 'L’œil est trop court : de près, l’image se forme derrière la rétine.', verre: 'convergent' },
  presbytie: { nom: 'Presbytie', cause: 'Le cristallin a perdu sa souplesse avec l’âge : il ne se bombe plus assez de près.', verre: 'convergent' },
  astigmatisme: { nom: 'Astigmatisme', cause: 'La cornée n’est pas courbée de la même façon dans toutes les directions : les traits sont flous dans un sens.', verre: 'cylindrique' },
};
export type Verre = 'aucun' | 'convergent' | 'divergent' | 'cylindrique';
export const VERRES: Record<Verre, string> = { aucun: 'Sans verre', convergent: 'Convergent (bord mince)', divergent: 'Divergent (bord épais)', cylindrique: 'Cylindrique' };
export type Patient = 'awa' | 'ibou' | 'modou' | 'fatou' | 'binta' | 'mystere';
/** `trop` : convergence en trop (δ), négative si l'œil est trop court ; `cyl` : excès dans un seul sens. */
export const PATIENTS: Record<Patient, { nom: string; age: number; qui: string; plainte: string; trop: number; cyl: number; reserve: number; defaut: Defaut }> = {
  binta: { nom: 'Binta', age: 14, qui: 'fille', plainte: '« Je vois bien. C’est une visite de contrôle. »', trop: 0, cyl: 0, reserve: 12, defaut: 'aucun' },
  awa: { nom: 'Awa', age: 14, qui: 'fille', plainte: '« Du fond de la classe, je ne lis plus le tableau. »', trop: 2.5, cyl: 0, reserve: 12, defaut: 'myopie' },
  ibou: { nom: 'Ibou', age: 36, qui: 'homme', plainte: '« Quand je lis longtemps, j’ai mal à la tête et les lettres se brouillent. »', trop: -3, cyl: 0, reserve: 5.5, defaut: 'hypermetropie' },
  modou: { nom: 'Modou', age: 60, qui: 'homme', plainte: '« Mes bras sont trop courts pour lire mes messages ! De loin, tout va bien. »', trop: 0, cyl: 0, reserve: 1, defaut: 'presbytie' },
  fatou: { nom: 'Fatou', age: 20, qui: 'femme', plainte: '« Je confonds le H et le N. Certains traits sont nets, d’autres sont flous. »', trop: 0, cyl: 2, reserve: 10, defaut: 'astigmatisme' },
  mystere: { nom: 'Khady', age: 17, qui: 'femme', plainte: '« Je reconnais mes amies seulement quand elles sont tout près. »', trop: 1.5, cyl: 0, reserve: 11, defaut: 'myopie' },
};
export const ORDRE_PATIENTS: Patient[] = ['binta', 'awa', 'ibou', 'modou', 'fatou', 'mystere'];
export type Test = 'loin' | 'pres' | 'cadran';
export const TESTS: Record<Test, { nom: string; d: number }> = { loin: { nom: 'Lire le tableau, à 5 m et plus', d: LOIN }, pres: { nom: 'Lire un message, à 25 cm', d: 25 }, cadran: { nom: 'Regarder le cadran rayé', d: LOIN } };
/** Vision d'un patient : l'œil accommode seul, autant qu'il peut, pour ramener l'image sur la rétine. */
export function voir(p: Patient, test: Test, verre: Verre, force: number) {
  const x = PATIENTS[p];
  const v = verre === 'convergent' ? force : verre === 'divergent' ? -force : 0;
  const base = besoin(TESTS[test].d) - x.trop - v;
  const effort = Math.max(0, Math.min(x.reserve, base));
  const horizontal = Math.round((base - effort) * 100) / 100;
  const vertical = Math.round((horizontal - x.cyl + (verre === 'cylindrique' ? force : 0)) * 100) / 100;
  const pire = Math.abs(vertical) > Math.abs(horizontal) ? vertical : horizontal;
  return { effort, horizontal, vertical, pire, net: Math.abs(pire) <= TOLERANCE, ou: ou(pire), deux: Math.abs(vertical - horizontal) > TOLERANCE };
}
/** Correction réussie : net de loin et de près ; pour un presbyte, le verre sert seulement à lire de près. */
export function corrige(p: Patient, verre: Verre, force: number): boolean {
  if (PATIENTS[p].defaut === 'aucun') return verre === 'aucun';
  if (verre !== DEFAUTS[PATIENTS[p].defaut].verre) return false;
  const pres = voir(p, 'pres', verre, force).net;
  return PATIENTS[p].defaut === 'presbytie' ? pres : pres && voir(p, 'loin', verre, force).net;
}

/* ---------- État et gestes ---------- */
export interface Vision {
  poste: Poste;
  /** Nombre de gestes de dissection déjà faits. */
  etape: number;
  partie: Partie | null;
  age: number;
  distance: number;
  effort: number;
  lumiere: number;
  patient: Patient;
  test: Test;
  verre: Verre;
  force: number;
  avis: Defaut | null;
  geste: string;
  n: number;
  resolues: string[];
}
export function visionDepart(poste: Poste = 'dissection', patch: Partial<Vision> = {}): Vision {
  return { poste, etape: 0, partie: null, age: 14, distance: LOIN, effort: 0, lumiere: 5, patient: 'binta', test: 'loin', verre: 'aucun', force: 1, avis: null, geste: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Vision, g: string, p: Partial<Vision>): Vision => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Vision, poste: Poste): Vision => ({ ...m, poste, geste: '' });
/** Un geste de dissection n'est accepté que dans l'ordre. */
export const couper = (m: Vision, c: Coup): Vision => (ORDRE_COUPS[m.etape] === c ? geste(m, 'couper', { etape: m.etape + 1, partie: null }) : m);
export const oeilNeuf = (m: Vision): Vision => geste(m, 'neuf', { etape: 0, partie: null });
export const visible = (m: Vision, p: Partie) => m.etape >= PARTIES[p].etape;
export const montrer = (m: Vision, p: Partie): Vision => (visible(m, p) ? geste(m, 'montrer', { partie: p }) : m);
export const eloigner = (m: Vision, distance: number): Vision => geste(m, 'distance', { distance: Math.max(5, Math.min(LOIN, distance)) });
export const accommoder = (m: Vision, effort: number): Vision => geste(m, 'effort', { effort: Math.max(0, Math.min(reserve(m.age), Math.round(effort * 10) / 10)) });
/** L'œil fait la mise au point tout seul, autant que son âge le permet. */
export const auto = (m: Vision): Vision => accommoder(m, besoin(m.distance));
export const vieillir = (m: Vision, age: number): Vision => geste(m, 'age', { age, effort: Math.min(m.effort, reserve(age)) });
export const eclairer = (m: Vision, lumiere: number): Vision => geste(m, 'lumiere', { lumiere: Math.max(0, Math.min(10, lumiere)) });
export const recevoir = (m: Vision, patient: Patient): Vision => geste(m, 'patient', { patient, verre: 'aucun', test: 'loin', avis: null });
export const tester = (m: Vision, test: Test): Vision => geste(m, 'test', { test });
export const poserVerre = (m: Vision, verre: Verre): Vision => geste(m, 'verre', { verre });
export const reglerForce = (m: Vision, force: number): Vision => geste(m, 'verre', { force: Math.max(0.5, Math.min(4, force)), verre: m.verre === 'aucun' ? 'convergent' : m.verre });
export const diagnostiquer = (m: Vision, avis: Defaut): Vision => geste(m, 'avis', { avis });
