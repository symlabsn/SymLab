/**
 * Contamination par les micro-organismes (SVT 4e, L10) : reconnaître les microbes, voies d'entrée et
 * modes de contagion, multiplication selon la température, plaie infectée, asepsie et antisepsie.
 * Fonctions pures, sans affichage.
 */
export const VERSION_MODELE_MICROBES = '1.0.0';
const doux = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ——— Reconnaître
export type Groupe = 'bacterie' | 'virus' | 'protozoaire' | 'champignon';
export const GROUPES: Record<Groupe, string> = { bacterie: 'bactérie', virus: 'virus', protozoaire: 'protozoaire', champignon: 'champignon microscopique' };
export interface Microbe { id: string; nom: string; groupe: Groupe; lieu: string; taille: string; effet: 'utile' | 'pathogene' | 'inoffensif'; indice: string; note: string }
export const MICROBES: Microbe[] = [
  { id: 'paramecie', nom: 'paramécie', groupe: 'protozoaire', lieu: 'eau de foin', taille: '200 µm', effet: 'inoffensif', indice: 'une grande cellule avec un noyau, qui nage avec ses cils', note: 'c’est un infusoire : il vit dans l’eau où trempent des herbes' },
  { id: 'amibe', nom: 'amibe', groupe: 'protozoaire', lieu: 'eau souillée', taille: '30 µm', effet: 'pathogene', indice: 'une cellule avec un noyau, qui change de forme', note: 'cette espèce donne une diarrhée grave, la dysenterie' },
  { id: 'lactobacille', nom: 'lactobacille', groupe: 'bacterie', lieu: 'lait caillé', taille: '5 µm', effet: 'utile', indice: 'de petits bâtonnets sans noyau : des bacilles', note: 'il transforme le lait en lait caillé' },
  { id: 'staphylocoque', nom: 'staphylocoque', groupe: 'bacterie', lieu: 'pus d’un abcès', taille: '1 µm', effet: 'pathogene', indice: 'de petites boules en grappe : des coques', note: 'il infecte les plaies' },
  { id: 'tetanos', nom: 'bacille du tétanos', groupe: 'bacterie', lieu: 'terre et clou rouillé', taille: '5 µm', effet: 'pathogene', indice: 'des bâtonnets sans noyau, avec une boule au bout', note: 'son poison, une toxine, bloque les muscles' },
  { id: 'levure', nom: 'levure', groupe: 'champignon', lieu: 'pâte à pain', taille: '8 µm', effet: 'utile', indice: 'des cellules ovales qui bourgeonnent', note: 'elle fait lever le pain' },
  { id: 'moisissure', nom: 'moisissure', groupe: 'champignon', lieu: 'pain moisi', taille: 'filaments de 5 µm', effet: 'utile', indice: 'des filaments qui portent des spores', note: 'une moisissure de ce genre a donné la pénicilline ; ne mange pas le pain moisi' },
  { id: 'grippe', nom: 'virus de la grippe', groupe: 'virus', lieu: 'gouttelettes de toux', taille: '0,1 µm', effet: 'pathogene', indice: 'une particule minuscule, sans cellule, couverte de pointes', note: 'seul un microscope électronique le montre ; il vit dans nos cellules' },
];
export const microbe = (id: string) => MICROBES.find((m) => m.id === id) as Microbe;

// ——— Entrer dans le corps
export type Voie = 'peau' | 'respiratoire' | 'digestive' | 'genitale';
export type Mode = 'directe' | 'indirecte';
export const VOIES: Record<Voie, string> = { peau: 'par la peau blessée ou piquée', respiratoire: 'par le nez et les poumons', digestive: 'par la bouche et l’intestin', genitale: 'par les muqueuses génitales' };
export const MODES: Record<Mode, string> = { directe: 'contagion directe', indirecte: 'contagion indirecte' };
export interface Scene { id: string; texte: string; voie: Voie; mode: Mode; intermediaire: string; maladie: string }
export const SITUATIONS: Scene[] = [
  { id: 'eternue', texte: 'Un malade éternue juste devant toi.', voie: 'respiratoire', mode: 'directe', intermediaire: 'aucun', maladie: 'grippe' },
  { id: 'clou', texte: 'Tu marches sur un clou plein de terre.', voie: 'peau', mode: 'indirecte', intermediaire: 'un objet', maladie: 'tétanos' },
  { id: 'mare', texte: 'Tu bois l’eau d’une mare.', voie: 'digestive', mode: 'indirecte', intermediaire: 'l’eau', maladie: 'choléra ou dysenterie' },
  { id: 'moustique', texte: 'Un moustique te pique le soir.', voie: 'peau', mode: 'indirecte', intermediaire: 'un insecte', maladie: 'paludisme' },
  { id: 'rapport', texte: 'Un rapport sexuel sans préservatif avec une personne infectée.', voie: 'genitale', mode: 'directe', intermediaire: 'aucun', maladie: 'sida, syphilis ou gonococcie' },
  { id: 'mouches', texte: 'Tu manges un plat où des mouches se sont posées.', voie: 'digestive', mode: 'indirecte', intermediaire: 'l’aliment et l’insecte', maladie: 'typhoïde' },
];

/** Infections sexuellement transmissibles : microbe, signes, moyens de les éviter ou de les soigner. */
export const IST: { nom: string; microbe: string; signes: string; agir: string }[] = [
  { nom: 'sida', microbe: 'virus (VIH)', signes: 'aucun pendant des années, puis défenses affaiblies', agir: 'traitement à vie, pas de vaccin' },
  { nom: 'gonococcie', microbe: 'bactérie', signes: 'brûlures, écoulement', agir: 'antibiotique du médecin' },
  { nom: 'syphilis', microbe: 'bactérie', signes: 'petite plaie sans douleur, puis taches', agir: 'antibiotique du médecin' },
  { nom: 'hépatite B', microbe: 'virus', signes: 'souvent aucun, parfois yeux jaunes', agir: 'vaccin' },
];

// ——— Se multiplier
export const N0 = 10;
export const HEURES_CULTURE = 10;
export const TEMPERATURES = [4, 20, 30, 37, 45, 70];
/** Durée d'une division (min) ; null : pas de division. À 70 °C les bactéries meurent. */
export function dureeDivision(T: number): number | null {
  return T < 8 || T >= 50 ? null : T < 25 ? 120 : T < 34 ? 60 : T < 41 ? 30 : 60;
}
export function population(T: number, h: number): number {
  if (T >= 60) return h < 0.5 ? N0 : 0;
  const d = dureeDivision(T);
  return d === null ? N0 : N0 * 2 ** Math.floor((h * 60) / d + 1e-9);
}

// ——— Plaie infectée
export type Germe = 'staphylocoque' | 'tetanos';
export const HEURES_PLAIE = 24;
export interface Plaie { microbes: number; globules: number; toxine: number; sang: number }
const DT = 0.05;
/** État de la plaie après t heures ; `soin` : heure de l'antiseptique (null : aucun). Microbes en millions. */
export function plaie(germe: Germe, defenses: boolean, soin: number | null, t: number): Plaie {
  const g = germe === 'tetanos';
  let [N, tox, sang] = [1, 0, 0];
  for (let h = 0; h < t - 1e-9; h += DT) {
    const L = doux(7, 15, h) * (defenses ? 1 : 0.12);
    const soigne = soin !== null && h >= soin - 1e-9;
    if (soin !== null && Math.abs(h - soin) < DT / 2) N *= 0.02;
    const r = (g ? 0.62 : 0.72) * (1 - N / 160) - (soigne ? 0.62 : 0);
    N = Math.max(0.0001, N * Math.exp((r - (g ? 0.55 : 1.35) * L) * DT));
    if (g) tox += (N * DT) / 900;
    else if (!defenses) sang = Math.max(sang, doux(9, 15, h) * doux(100, 130, N));
  }
  return { microbes: N, globules: doux(7, 15, t) * (defenses ? 1 : 0.12), toxine: tox, sang };
}
export type Issue = 'encours' | 'guerison' | 'septicemie' | 'toxemie';
export const ISSUES: Record<Issue, string> = { encours: 'infection en cours', guerison: 'plaie propre', septicemie: 'septicémie : les microbes sont dans le sang', toxemie: 'toxémie : la toxine est dans le sang' };
export function issue(p: Plaie, t: number): Issue {
  if (p.toxine > 0.45) return 'toxemie';
  if (p.sang > 0.5) return 'septicemie';
  return (t >= 6 && p.microbes < 1) || (t > 0 && p.microbes < 0.3) ? 'guerison' : 'encours';
}

// ——— Se protéger
export type Protection = 'naturelle' | 'asepsie' | 'antisepsie';
export const PROTECTIONS: Record<Protection, string> = { naturelle: 'barrière naturelle', asepsie: 'asepsie : empêcher l’arrivée', antisepsie: 'antisepsie : détruire sur la plaie' };
export const OBJETS: { id: string; nom: string; bac: Protection; note: string }[] = [
  { id: 'autoclave', nom: 'autoclave', bac: 'asepsie', note: 'la vapeur à plus de 100 °C stérilise les instruments' },
  { id: 'alcool', nom: 'alcool à 70°', bac: 'antisepsie', note: 'il détruit les microbes déjà posés sur la peau' },
  { id: 'peau', nom: 'peau intacte', bac: 'naturelle', note: 'tant qu’elle n’est pas blessée, presque rien ne passe' },
  { id: 'gants', nom: 'gants stériles', bac: 'asepsie', note: 'les mains n’apportent plus de microbes' },
  { id: 'larmes', nom: 'larmes', bac: 'naturelle', note: 'elles lavent l’œil et détruisent des bactéries' },
  { id: 'iode', nom: 'solution iodée', bac: 'antisepsie', note: 'elle désinfecte une plaie lavée' },
  { id: 'cils', nom: 'cils et mucus du nez', bac: 'naturelle', note: 'le mucus piège les microbes, les cils les repoussent' },
  { id: 'masque', nom: 'masque', bac: 'asepsie', note: 'il arrête les gouttelettes de la bouche' },
];

// ——— État de l'atelier
export type Poste = 'observer' | 'entrer' | 'culture' | 'plaie' | 'proteger';
export interface Microbes {
  poste: Poste;
  microbe: string;
  groupes: Partial<Record<string, Groupe>>;
  situation: number;
  ist: boolean;
  voies: Partial<Record<string, Voie>>;
  modes: Partial<Record<string, Mode>>;
  temperature: number;
  heure: number;
  essais: number[];
  germe: Germe;
  defenses: boolean;
  soin: number | null;
  temps: number;
  issues: Issue[];
  objet: string;
  bacs: Partial<Record<string, Protection>>;
  marche: boolean;
}
export const microbesDepart = (p: Partial<Microbes> = {}): Microbes => ({
  poste: 'observer', microbe: 'paramecie', groupes: {}, situation: 0, ist: false, voies: {}, modes: {}, temperature: 37, heure: 0, essais: [], germe: 'staphylocoque',
  defenses: true, soin: null, temps: 0, issues: [], objet: 'autoclave', bacs: {}, marche: false, ...p,
});
export const nbGroupes = (m: Microbes) => MICROBES.filter((x) => m.groupes[x.id] === x.groupe).length;
export const nbSituations = (m: Microbes) => SITUATIONS.filter((s) => m.voies[s.id] === s.voie && m.modes[s.id] === s.mode).length;
export const nbObjets = (m: Microbes) => OBJETS.filter((x) => m.bacs[x.id] === x.bac).length;
export function passer(m: Microbes, dt: number): Microbes {
  if (m.poste === 'culture') {
    const h = Math.min(HEURES_CULTURE, m.heure + dt * 1.2);
    const fini = h >= HEURES_CULTURE;
    return { ...m, heure: h, marche: !fini, essais: fini && !m.essais.includes(m.temperature) ? [...m.essais, m.temperature] : m.essais };
  }
  if (m.poste === 'plaie') {
    const t = Math.min(HEURES_PLAIE, m.temps + dt * 2);
    const fini = t >= HEURES_PLAIE;
    const i = issue(plaie(m.germe, m.defenses, m.soin, t), t);
    return { ...m, temps: t, marche: !fini, issues: fini && !m.issues.includes(i) ? [...m.issues, i] : m.issues };
  }
  return { ...m, marche: false };
}
