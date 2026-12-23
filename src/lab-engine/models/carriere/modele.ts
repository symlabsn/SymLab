/**
 * Importance et gestion des roches sédimentaires (SVT 5e, L12). Quatre postes : à quoi servent cinq roches,
 * le choix d'un site sur une carte, l'exploitation d'une carrière de calcaire, puis sa remise en état.
 * Règles, valeurs et sources : voir docs/lab/modeles/carriere-calcaire.md. Fonctions pures.
 */
export const VERSION_MODELE_CARRIERE = '1.0.0';
export type Poste = 'usages' | 'carte' | 'carriere' | 'apres';
export const POSTES: Poste[] = ['usages', 'carte', 'carriere', 'apres'];
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— À quoi servent les roches ————————————————————————————————————————————————————————————————————

export type IdRoche = 'calcaire' | 'argile' | 'phosphate' | 'sable' | 'sel';
export type IdObjet = 'ciment' | 'briques' | 'engrais' | 'beton' | 'poisson';
export const ROCHES: { id: IdRoche; nom: string; objet: IdObjet; texte: string }[] = [
  { id: 'calcaire', nom: 'Calcaire', objet: 'ciment', texte: 'Cuit à très haute température avec un peu d’argile, puis broyé, le calcaire donne le ciment. On en extrait près de Pout, dans la région de Thiès.' },
  { id: 'argile', nom: 'Argile', objet: 'briques', texte: 'Mouillée, l’argile se modèle. Cuite, elle durcit : on en fait des briques, des tuiles et des canaris.' },
  { id: 'phosphate', nom: 'Phosphate', objet: 'engrais', texte: 'Le phosphate nourrit les plantes. Celui de la région de Thiès sert surtout à fabriquer des engrais.' },
  { id: 'sable', nom: 'Sable et graviers', objet: 'beton', texte: 'Mélangés au ciment et à l’eau, le sable et les graviers forment le béton.' },
  { id: 'sel', nom: 'Sel gemme', objet: 'poisson', texte: 'Le sel sale les aliments et les conserve, comme le poisson salé et séché.' },
];
export const OBJETS: { id: IdObjet; nom: string }[] = [
  { id: 'engrais', nom: 'Sac d’engrais' },
  { id: 'poisson', nom: 'Poisson salé-séché' },
  { id: 'ciment', nom: 'Sac de ciment' },
  { id: 'beton', nom: 'Poteau en béton' },
  { id: 'briques', nom: 'Briques et canari' },
];
export const rocheDe = (id: IdRoche) => ROCHES.find((r) => r.id === id)!;

// ——— Les sites ————————————————————————————————————————————————————————————————————————————————————

export type IdSite = 'village' | 'champs' | 'plateau';
export interface Site {
  id: IdSite;
  lettre: 'A' | 'B' | 'C';
  nom: string;
  /** Position du centre sur la carte (m) ; la coupe passe par z = 0. */
  x: number;
  /** Épaisseur de terre et de roche sans intérêt au-dessus du calcaire (m). */
  sterile: number;
  /** Profondeur de l'eau souterraine (m). */
  nappe: number;
  texte: string;
}
export const SITES: Site[] = [
  { id: 'village', lettre: 'A', nom: 'Près du village', x: -180, sterile: 2, nappe: 18, texte: 'Le calcaire affleure presque, mais les premières maisons sont toutes proches.' },
  { id: 'champs', lettre: 'B', nom: 'Dans les champs', x: 100, sterile: 4, nappe: 15, texte: 'Le terrain est plat et facile d’accès. Il porte les champs de mil du village.' },
  { id: 'plateau', lettre: 'C', nom: 'Sur le plateau', x: 400, sterile: 6, nappe: 30, texte: 'Le calcaire est couvert de 6 m de terre et de roche, loin des maisons. L’eau est profonde.' },
];
export const site = (id: IdSite) => SITES.find((s) => s.id === id)!;
/** Village (centre) et champs de mil (rectangle), en mètres. */
export const VILLAGE = { x: -490, z: -130 };
export const CHAMPS = { x0: -20, x1: 270, z0: -260, z1: 260 };
/** Côté de la concession : la carrière ne peut pas la dépasser (m). */
export const COTE_MAX = 400;

// ——— L'exploitation ———————————————————————————————————————————————————————————————————————————————

export type Mesure = 'arrosage' | 'ecran' | 'decantation' | 'terre' | 'recyclage';
export const MESURES: { id: Mesure; nom: string; texte: string; cout: number }[] = [
  { id: 'arrosage', nom: 'Arroser les pistes', texte: 'L’eau colle la poussière au sol : les camions en soulèvent moins.', cout: 3 },
  { id: 'ecran', nom: 'Butte et arbres', texte: 'Une butte de terre plantée d’arbres arrête une partie du bruit et de la poussière.', cout: 3 },
  { id: 'decantation', nom: 'Bassin de décantation', texte: 'L’eau boueuse repose dans un bassin. Elle sort claire, sans salir le marigot.', cout: 3 },
  { id: 'terre', nom: 'Terre mise à part', texte: 'La terre fertile est gardée en tas. Elle servira à la fin, pour replanter.', cout: 2 },
  { id: 'recyclage', nom: 'Recycler les gravats', texte: 'Des gravats de démolition broyés remplacent une partie de la roche : on creuse moins.', cout: 3 },
];
export const BORNES = { extraction: [100, 500], profondeur: [10, 35] } as const;
export const ANS_MAX = 20;
/** Besoin de la cimenterie : 300 milliers de tonnes par an pendant 20 ans. */
export const BESOIN = 6000;
/** Tonnes de calcaire dans 1 m³ et part apportée par les gravats (milliers de tonnes par an). */
export const DENSITE = 2.4;
export const RECYCLE = 60;

export interface Plan {
  site: IdSite;
  extraction: number;
  profondeur: number;
  mesures: Mesure[];
}
export interface Bilan {
  /** Calcaire extrait et gravats recyclés (milliers de tonnes). */
  extrait: number;
  recycle: number;
  /** La concession est entièrement creusée. */
  epuise: boolean;
  cote: number;
  hectares: number;
  champsPerdus: number;
  /** Distance entre le bord de la carrière et le centre du village (m). */
  distance: number;
  bruit: number;
  poussiere: number;
  sousNappe: number;
  baissePuits: number;
  boue: boolean;
  cout: number;
}
export function exploiter(p: Plan, ans: number): Bilan {
  const s = site(p.site);
  const a = (m: Mesure) => p.mesures.includes(m);
  const utile = Math.max(1, p.profondeur - s.sterile);
  const max = (COTE_MAX ** 2 * utile * DENSITE) / 1000;
  const demande = p.extraction * ans;
  const extrait = Math.min(max, demande);
  const surface = (extrait * 1000) / DENSITE / utile;
  const cote = Math.sqrt(surface);
  const chevauche = (a0: number, a1: number, b0: number, b1: number) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
  const champs = chevauche(s.x - cote / 2, s.x + cote / 2, CHAMPS.x0, CHAMPS.x1) * chevauche(-cote / 2, cote / 2, CHAMPS.z0, CHAMPS.z1);
  const centre = Math.hypot(s.x - VILLAGE.x, VILLAGE.z);
  const distance = Math.max(40, centre - cote / 2);
  const actif = ans > 0 && extrait > 0;
  const sousNappe = actif ? Math.max(0, p.profondeur - s.nappe) : 0;
  return {
    extrait,
    recycle: a('recyclage') ? RECYCLE * ans : 0,
    epuise: demande > max + 1e-6,
    cote,
    hectares: surface / 1e4,
    champsPerdus: champs / 1e4,
    distance,
    bruit: actif ? 112 - 20 * Math.log10(distance) + 4 * Math.log10(p.extraction / 100) - (a('ecran') ? 7 : 0) : 40,
    poussiere: actif ? borne(130 * (p.extraction / 300) * Math.exp(-distance / 420) * (a('arrosage') ? 0.4 : 1) * (a('ecran') ? 0.7 : 1), 0, 100) : 0,
    sousNappe,
    baissePuits: sousNappe * Math.exp(-distance / 900),
    boue: actif && !a('decantation'),
    cout: 100 + 1.2 * s.sterile + 1.5 * sousNappe + MESURES.filter((m) => a(m.id)).reduce((t, m) => t + m.cout, 0),
  };
}

// ——— Après la carrière ————————————————————————————————————————————————————————————————————————————

export type Avenir = 'abandon' | 'foret' | 'eau' | 'champs';
export const AVENIRS: { id: Avenir; nom: string; texte: string }[] = [
  { id: 'abandon', nom: 'Laisser le trou', texte: 'On part sans rien faire. Les bords restent dangereux et presque rien ne repousse.' },
  { id: 'foret', nom: 'Remblayer et reboiser', texte: 'On adoucit les bords, on remet la terre et on plante des arbres.' },
  { id: 'eau', nom: 'Créer un bassin d’eau', texte: 'On adoucit les bords et on garde l’eau pour le bétail et le maraîchage.' },
  { id: 'champs', nom: 'Refaire des champs', texte: 'On comble une partie du trou, on remet la terre et on sème.' },
];
export const APRES_MAX = 20;
export interface Remise {
  /** Part du fond de la carrière couverte de plantes (%). */
  vegetation: number;
  /** Part du trou comblée (0 à 1). */
  comble: number;
  /** Eau gardée (milliers de m³). */
  eau: number;
  danger: boolean;
  utile: string;
}
export function remettre(p: Plan, ans: number, avenir: Avenir, apres: number): Remise {
  const b = exploiter(p, ans);
  const s = site(p.site);
  const terre = p.mesures.includes('terre');
  const plein = { abandon: terre ? 12 : 8, foret: terre ? 90 : 35, eau: terre ? 40 : 18, champs: terre ? 85 : 25 }[avenir];
  // Matériaux disponibles : la découverte et environ 12 % de roche rejetée.
  const possible = borne((s.sterile + 0.12 * (p.profondeur - s.sterile)) / p.profondeur, 0, 1);
  const comble = avenir === 'abandon' ? 0 : avenir === 'eau' ? possible * 0.25 : possible;
  const fond = p.profondeur * (1 - comble);
  // L'eau remonte au niveau de la nappe ; au-dessus, seule la pluie remplit un bassin rendu étanche.
  const lame = Math.max(0, fond - s.nappe, avenir === 'eau' ? 4 * (1 - Math.exp(-apres / 4)) : 0);
  return {
    vegetation: plein * (1 - Math.exp(-apres / 6)),
    comble,
    eau: apres === 0 ? 0 : (b.hectares * 1e4 * lame) / 1000,
    danger: avenir === 'abandon' && b.extrait > 0,
    utile: { abandon: 'aucune utilité', foret: 'bois, fruits, ombre et pâturage', eau: 'eau pour le bétail et les légumes', champs: 'nouvelles récoltes' }[avenir],
  };
}

// ——— Le tableau multicritère ——————————————————————————————————————————————————————————————————————

export type Critere = 'production' | 'eau' | 'habitants' | 'terres' | 'cout' | 'avenir';
export const CRITERES: { id: Critere; nom: string; conseil: string }[] = [
  { id: 'production', nom: 'Calcaire fourni', conseil: 'La cimenterie n’a pas assez de calcaire : extrais plus chaque année, ou recycle des gravats.' },
  { id: 'eau', nom: 'Eau', conseil: 'Reste au-dessus de la nappe et fais décanter l’eau boueuse.' },
  { id: 'habitants', nom: 'Air et bruit au village', conseil: 'Éloigne la carrière, arrose les pistes ou plante un écran.' },
  { id: 'terres', nom: 'Terres et champs', conseil: 'Creuse plus profond pour occuper moins de surface, et évite les champs.' },
  { id: 'cout', nom: 'Coût', conseil: 'Le plan est trop cher : le pompage de la nappe et chaque mesure coûtent.' },
  { id: 'avenir', nom: 'Remise en état', conseil: 'Prévois ce que deviendra le trou, et garde la terre fertile à part.' },
];
/** Note de 0 à 5 par critère, pour le plan mené pendant 20 ans puis suivi 20 ans. */
export function noter(p: Plan, avenir: Avenir): Record<Critere, number> {
  const b = exploiter(p, ANS_MAX);
  const r = remettre(p, ANS_MAX, avenir, APRES_MAX);
  const n = (x: number) => Math.round(borne(x, 0, 5) * 2) / 2;
  return {
    production: n((5 * (b.extrait + b.recycle)) / BESOIN),
    eau: n(5 - 0.45 * b.sousNappe - (b.boue ? 2 : 0)),
    habitants: n(5 - b.poussiere / 14 - Math.max(0, b.bruit - 55) / 5),
    terres: n(5 - b.champsPerdus * 0.5 - b.hectares * 0.1),
    cout: n(5 - (b.cout - 105) / 7),
    avenir: n(avenir === 'abandon' ? 0.5 : 1.5 + Math.max(r.vegetation / 27, r.eau > 100 ? 2.5 : 0)),
  };
}
export const NOTE_MIN = 3;
export const raisonne = (n: Record<Critere, number>) => CRITERES.every((c) => n[c.id] >= NOTE_MIN);

// ——— Montage ——————————————————————————————————————————————————————————————————————————————————————

export interface Carriere extends Plan {
  poste: Poste;
  roche: IdRoche;
  /** Objets associés à chaque roche. */
  usages: Partial<Record<IdRoche, IdObjet>>;
  ans: number;
  avenir: Avenir;
  apres: number;
}
export const carriereInitiale = (): Carriere => ({ poste: 'usages', roche: 'calcaire', usages: {}, site: 'village', extraction: 300, profondeur: 20, mesures: [], ans: 0, avenir: 'abandon', apres: 0 });
/** Le poste « après » suit toujours une carrière de 20 ans. */
export const changerPoste = (s: Carriere, poste: Poste): Carriere => ({ ...s, poste, ans: poste === 'apres' ? ANS_MAX : s.ans });
export const choisirRoche = (s: Carriere, roche: IdRoche): Carriere => ({ ...s, roche });
export const associer = (s: Carriere, objet: IdObjet): Carriere => ({ ...s, usages: { ...s.usages, [s.roche]: objet } });
export const usagesJustes = (s: Carriere) => ROCHES.filter((r) => s.usages[r.id] === r.objet).length;
export const choisirSite = (s: Carriere, id: IdSite): Carriere => ({ ...s, site: id });
export const changerExtraction = (s: Carriere, x: number): Carriere => ({ ...s, extraction: borne(Math.round(x / 10) * 10, ...BORNES.extraction) });
export const changerProfondeur = (s: Carriere, x: number): Carriere => ({ ...s, profondeur: borne(Math.round(x), ...BORNES.profondeur) });
export const changerAns = (s: Carriere, x: number): Carriere => ({ ...s, ans: borne(Math.round(x), 0, ANS_MAX) });
export const basculerMesure = (s: Carriere, m: Mesure): Carriere => ({ ...s, mesures: s.mesures.includes(m) ? s.mesures.filter((x) => x !== m) : MESURES.map((x) => x.id).filter((x) => x === m || s.mesures.includes(x)) });
export const choisirAvenir = (s: Carriere, avenir: Avenir): Carriere => ({ ...s, avenir, apres: 0 });
export const changerApres = (s: Carriere, x: number): Carriere => ({ ...s, apres: borne(Math.round(x), 0, APRES_MAX) });
