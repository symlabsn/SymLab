/**
 * Cycle des roches (SVT 3e, L14) : une même matière passe d'une famille de roches à l'autre. Trois postes : le voyage d'une
 * roche dans la croûte, le même cycle avec des crayons de cire, puis le schéma à construire avec des flèches.
 */
export const VERSION_CYCLE = '1.0.0';
export type Poste = 'voyage' | 'cire' | 'schema';

// ——— Voyage
export type Famille = 'magma' | 'magmatique' | 'sediment' | 'sedimentaire' | 'metamorphique';
export type Matiere = 'magma' | 'granite' | 'basalte' | 'sable' | 'boue' | 'gres' | 'argile' | 'quartzite' | 'micaschiste' | 'gneiss' | 'amphibolite';
export type Lieu = 'chambre' | 'pluton' | 'volcan' | 'sommet' | 'mer' | 'couches' | 'racine';
export type Processus = 'refroidir' | 'jaillir' | 'soulever' | 'eroder' | 'enfouir' | 'serrer' | 'fondre';
export const FAMILLES: Record<Famille, string> = { magma: 'magma', magmatique: 'roche magmatique', sediment: 'sédiments', sedimentaire: 'roche sédimentaire', metamorphique: 'roche métamorphique' };
export const MATIERES: Record<Matiere, { nom: string; famille: Famille; aspect: string }> = {
  magma: { nom: 'Magma', famille: 'magma', aspect: 'liquide brûlant et pâteux' },
  granite: { nom: 'Granite', famille: 'magmatique', aspect: 'gros cristaux, dans tous les sens' },
  basalte: { nom: 'Basalte', famille: 'magmatique', aspect: 'sombre, cristaux minuscules' },
  sable: { nom: 'Sable', famille: 'sediment', aspect: 'grains de quartz qui roulent entre les doigts' },
  boue: { nom: 'Boue argileuse', famille: 'sediment', aspect: 'grains si fins qu’on ne les sent pas' },
  gres: { nom: 'Grès', famille: 'sedimentaire', aspect: 'grains de sable collés par un ciment' },
  argile: { nom: 'Argile compacte', famille: 'sedimentaire', aspect: 'pâte fine et tendre, en lits' },
  quartzite: { nom: 'Quartzite', famille: 'metamorphique', aspect: 'grains de quartz soudés, très dur' },
  micaschiste: { nom: 'Micaschiste', famille: 'metamorphique', aspect: 'feuillets brillants de mica' },
  gneiss: { nom: 'Gneiss', famille: 'metamorphique', aspect: 'lits clairs et lits sombres' },
  amphibolite: { nom: 'Amphibolite', famille: 'metamorphique', aspect: 'sombre, cristaux allongés et alignés' },
};
/** Profondeur (km) des lieux ; une altitude est négative. */
export const LIEUX: Record<Lieu, { nom: string; z: number }> = {
  chambre: { nom: 'dans la chambre magmatique', z: 26 },
  pluton: { nom: 'en profondeur, sous le volcan', z: 8 },
  volcan: { nom: 'à la surface, sur le volcan', z: -2 },
  sommet: { nom: 'à la surface, dans la montagne', z: -3 },
  mer: { nom: 'au fond de la mer', z: 0 },
  couches: { nom: 'sous des kilomètres de dépôts', z: 4 },
  racine: { nom: 'dans les racines de la montagne', z: 20 },
};
export const PROCESSUS: Record<Processus, { nom: string; court: string; ma: number }> = {
  refroidir: { nom: 'Refroidissement lent en profondeur', court: 'refroidissement lent', ma: 1 },
  jaillir: { nom: 'Éruption et refroidissement rapide', court: 'éruption, refroidissement rapide', ma: 0 },
  soulever: { nom: 'Soulèvement, puis usure de ce qui est au-dessus', court: 'soulèvement', ma: 30 },
  eroder: { nom: 'Érosion, transport et dépôt', court: 'érosion, transport, dépôt', ma: 10 },
  enfouir: { nom: 'Enfouissement, tassement et cimentation', court: 'tassement et cimentation', ma: 20 },
  serrer: { nom: 'Pression et chaleur', court: 'pression et chaleur', ma: 20 },
  fondre: { nom: 'Fusion', court: 'fusion', ma: 10 },
};
export const familleDe = (m: Matiere) => MATIERES[m].famille;
/** Température (°C) du lieu : 15 °C en surface, 30 °C de plus par km ; le magma est à 1 000 °C. */
export const temperatureDe = (matiere: Matiere, lieu: Lieu) => (matiere === 'magma' ? 1000 : 15 + 30 * Math.max(0, LIEUX[lieu].z));

const GRAINS: Partial<Record<Matiere, Matiere>> = { granite: 'sable', gneiss: 'sable', quartzite: 'sable', gres: 'sable', basalte: 'boue', amphibolite: 'boue', argile: 'boue', micaschiste: 'boue' };
const PRESSE: Partial<Record<Matiere, Matiere>> = { granite: 'gneiss', gres: 'quartzite', argile: 'micaschiste', micaschiste: 'gneiss', basalte: 'amphibolite' };
const EN_SURFACE = new Set<Lieu>(['volcan', 'sommet']);
export type Suite = { ok: true; matiere: Matiere; lieu: Lieu } | { ok: false; refus: string };
/** Ce que devient la matière sous l'effet d'un processus, ou la raison pour laquelle c'est impossible. */
export function transformer(matiere: Matiere, lieu: Lieu, p: Processus): Suite {
  const f = familleDe(matiere);
  const non = (refus: string): Suite => ({ ok: false, refus });
  const surface = EN_SURFACE.has(lieu);
  if (p === 'refroidir') return f === 'magma' ? { ok: true, matiere: 'granite', lieu: 'pluton' } : non('Il n’y a pas de magma à refroidir : la matière est déjà solide.');
  if (p === 'jaillir') return f === 'magma' ? { ok: true, matiere: 'basalte', lieu: 'volcan' } : non('Seul un magma peut jaillir. Il faut d’abord faire fondre la roche.');
  if (f === 'magma') return non(p === 'eroder' ? 'Le magma est liquide et profond : l’eau ne peut pas l’user. Il doit d’abord refroidir.' : p === 'fondre' ? 'C’est déjà du magma.' : 'Le magma est liquide : il doit d’abord refroidir.');
  if (p === 'soulever') return f === 'sediment' ? non('Ce ne sont que des grains : ils doivent d’abord devenir une roche.') : surface ? non('La roche est déjà à la surface.') : { ok: true, matiere, lieu: 'sommet' };
  if (p === 'eroder') return f === 'sediment' ? non('Ce sont déjà des grains, déposés au fond de l’eau.') : !surface ? non('La roche est enfouie : la pluie et le vent ne l’atteignent pas. Il faut d’abord la soulever.') : { ok: true, matiere: GRAINS[matiere] as Matiere, lieu: 'mer' };
  if (p === 'enfouir') return f === 'sediment' ? { ok: true, matiere: matiere === 'sable' ? 'gres' : 'argile', lieu: 'couches' } : non('Il faut des grains à tasser et à cimenter : érode d’abord une roche.');
  if (p === 'serrer') return f === 'sediment' ? non('Les grains doivent d’abord devenir une roche.') : PRESSE[matiere] ? { ok: true, matiere: PRESSE[matiere] as Matiere, lieu: 'racine' } : non('Cette roche a déjà connu cette pression et cette chaleur : elle ne change plus. Il reste à la faire fondre ou à la soulever.');
  return f === 'sediment' ? non('Au fond de la mer, il fait froid : rien ne peut fondre.') : surface ? non('À la surface, il fait bien trop froid pour fondre une roche. Enfouis-la d’abord.') : { ok: true, matiere: 'magma', lieu: 'chambre' };
}
export interface Etape { p: Processus; de: Matiere; vers: Matiere; lieu: Lieu; ma: number }

// ——— Cire
export type Forme = 'crayons' | 'copeaux' | 'presse' | 'feuillets' | 'fondue' | 'refroidie';
export const FORMES: Record<Forme, { nom: string; roche: string; famille: Famille | null }> = {
  crayons: { nom: 'crayons entiers', roche: 'roche de départ', famille: null },
  copeaux: { nom: 'copeaux', roche: 'sédiments', famille: 'sediment' },
  presse: { nom: 'copeaux tassés', roche: 'roche sédimentaire', famille: 'sedimentaire' },
  feuillets: { nom: 'cire en feuillets', roche: 'roche métamorphique', famille: 'metamorphique' },
  fondue: { nom: 'cire fondue', roche: 'magma', famille: 'magma' },
  refroidie: { nom: 'cire refroidie', roche: 'roche magmatique', famille: 'magmatique' },
};
/** Températures (°C) : la cire devient molle, fond, puis redevient solide. */
export const [MOLLE, FUSION_CIRE, SOLIDE, T_SALLE] = [40, 60, 50, 25];
const TAU = 3;

// ——— Schéma
export type Carte = 'refroidissement' | 'erosion' | 'cimentation' | 'metamorphisme' | 'fusion';
export const CARTES: Record<Carte, string> = { refroidissement: 'refroidissement', erosion: 'érosion, transport, dépôt', cimentation: 'tassement, cimentation', metamorphisme: 'pression et chaleur', fusion: 'fusion' };
/** Flèches du schéma : départ, arrivée, transformation attendue. */
export const FLECHES: [string, Famille, Famille, Carte][] = [
  ['a', 'magma', 'magmatique', 'refroidissement'],
  ['b', 'magmatique', 'sediment', 'erosion'],
  ['c', 'sediment', 'sedimentaire', 'cimentation'],
  ['d', 'sedimentaire', 'metamorphique', 'metamorphisme'],
  ['e', 'metamorphique', 'magma', 'fusion'],
  ['f', 'magmatique', 'metamorphique', 'metamorphisme'],
  ['g', 'metamorphique', 'sediment', 'erosion'],
  ['h', 'sedimentaire', 'sediment', 'erosion'],
];
export const attendue = (id: string) => (FLECHES.find((f) => f[0] === id) as (typeof FLECHES)[number])[3];

export interface Cycle {
  poste: Poste;
  matiere: Matiere;
  lieu: Lieu;
  /** Dernière place occupée, pour animer le trajet. */
  avant: Lieu;
  trajet: Etape[];
  ma: number;
  refus: string;
  dernier: Processus | '';
  forme: Forme;
  Tc: number;
  consigne: number;
  force: number;
  formes: Forme[];
  marche: boolean;
  fleche: string;
  pose: Record<string, Carte>;
  verifie: boolean;
  essais: number;
  geste: string;
  n: number;
  resolues: string[];
}
export function cycleDepart(poste: Poste = 'voyage', patch: Partial<Cycle> = {}): Cycle {
  return { poste, matiere: 'magma', lieu: 'chambre', avant: 'chambre', trajet: [], ma: 0, refus: '', dernier: '', forme: 'crayons', Tc: T_SALLE, consigne: T_SALLE, force: 80, formes: ['crayons'], marche: false, fleche: 'a', pose: {}, verifie: false, essais: 0, geste: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Cycle, g: string, p: Partial<Cycle>): Cycle => ({ ...m, refus: '', ...p, geste: g, n: m.n + 1 });
const borne = (a: number, x: number, b: number) => Math.min(b, Math.max(a, x));
export const changerPoste = (m: Cycle, poste: Poste): Cycle => ({ ...m, poste, geste: '', refus: '' });

export function agir(m: Cycle, p: Processus): Cycle {
  const s = transformer(m.matiere, m.lieu, p);
  if (!s.ok) return geste(m, 'refus', { refus: s.refus });
  const ma = PROCESSUS[p].ma;
  return geste(m, p, { matiere: s.matiere, lieu: s.lieu, avant: m.lieu, dernier: p, ma: m.ma + ma, trajet: [...m.trajet, { p, de: m.matiere, vers: s.matiere, lieu: s.lieu, ma }].slice(-40) });
}
/** Repartir d'un magma neuf. */
export const recommencer = (m: Cycle): Cycle => geste(m, 'recommencer', { matiere: 'magma', lieu: 'chambre', avant: 'chambre', trajet: [], ma: 0, dernier: '' });
/** Familles traversées depuis le départ, sans doublon, dans l'ordre. */
export const familles = (m: Cycle): Famille[] => [...new Set<Famille>(['magma', ...m.trajet.map((e) => familleDe(e.vers))])];
/** Le tour est complet quand la matière redevient magma après être passée par les trois familles de roches. */
export const tourComplet = (m: Cycle) => m.matiere === 'magma' && m.trajet.length > 0 && (['magmatique', 'sedimentaire', 'metamorphique'] as Famille[]).every((f) => familles(m).includes(f));

const enForme = (m: Cycle, forme: Forme): Partial<Cycle> => ({ forme, formes: m.formes.at(-1) === forme ? m.formes : [...m.formes, forme].slice(-24) });
export const chauffer = (m: Cycle, T: number): Cycle => geste(m, 'consigne', { consigne: borne(T_SALLE, T, 80), marche: true });
export const forcer = (m: Cycle, f: number): Cycle => geste(m, 'force', { force: borne(0, f, 100) });
export function raper(m: Cycle): Cycle {
  if (m.forme === 'fondue') return geste(m, 'refus', { refus: 'La cire est liquide : on ne peut pas la râper.' });
  if (m.forme === 'copeaux') return geste(m, 'refus', { refus: 'Toute la cire est déjà en copeaux.' });
  if (m.Tc >= MOLLE) return geste(m, 'refus', { refus: 'La cire est trop molle : elle colle à la râpe. Laisse-la refroidir.' });
  return geste(m, 'raper', enForme(m, 'copeaux'));
}
export function presser(m: Cycle): Cycle {
  if (m.forme === 'fondue') return geste(m, 'refus', { refus: 'La cire est liquide : elle coule autour de la presse. Laisse-la refroidir.' });
  if (m.force < 50) return geste(m, 'refus', { refus: 'La presse n’est pas assez serrée : rien ne change.' });
  if (m.forme === 'copeaux') return geste(m, 'presser', enForme(m, 'presse'));
  if (m.Tc < MOLLE) return geste(m, 'refus', { refus: `À ${Math.round(m.Tc)} °C, le bloc est dur : il ne se déforme pas. Il faut aussi de la chaleur.` });
  if (m.forme === 'feuillets') return geste(m, 'refus', { refus: 'Le bloc est déjà en feuillets.' });
  return geste(m, 'presser', enForme(m, 'feuillets'));
}
/** Attendre que la cire soit à la température réglée. */
export const attendre = (m: Cycle): Cycle => { const x = vieillir({ ...m, Tc: m.consigne }); return geste(m, 'attendre', { ...x, marche: false }); };
function vieillir(m: Cycle): Cycle {
  if (m.forme !== 'fondue' && m.Tc >= FUSION_CIRE) return { ...m, ...enForme(m, 'fondue') };
  if (m.forme === 'fondue' && m.Tc < SOLIDE) return { ...m, ...enForme(m, 'refroidie') };
  return m;
}
export const recommencerCire = (m: Cycle): Cycle => geste(m, 'crayons', { forme: 'crayons', formes: ['crayons'], Tc: T_SALLE, consigne: T_SALLE, marche: false });
export function tic(m: Cycle, dt: number): Cycle {
  if (!m.marche) return m;
  const Tc = m.consigne + (m.Tc - m.consigne) * Math.exp(-dt / TAU);
  const fini = Math.abs(Tc - m.consigne) < 0.4;
  return vieillir({ ...m, Tc: fini ? m.consigne : Tc, marche: !fini });
}

export const choisirFleche = (m: Cycle, fleche: string): Cycle => geste(m, 'fleche', { fleche });
export function poserCarte(m: Cycle, c: Carte): Cycle {
  const pose = { ...m.pose, [m.fleche]: c };
  const i = FLECHES.findIndex((f) => f[0] === m.fleche);
  const suite = [...FLECHES.slice(i + 1), ...FLECHES.slice(0, i)].find((f) => !pose[f[0]]);
  return geste(m, 'carte', { pose, verifie: false, fleche: suite ? suite[0] : m.fleche });
}
export const verifier = (m: Cycle): Cycle => (Object.keys(m.pose).length === 0 ? geste(m, 'refus', { refus: 'Aucune carte n’est posée : choisis une flèche, puis une carte.' }) : geste(m, 'verifier', { verifie: true, essais: m.essais + 1 }));
export const viderSchema = (m: Cycle): Cycle => geste(m, 'vider', { pose: {}, verifie: false, essais: 0, fleche: 'a' });
export const justes = (m: Cycle) => FLECHES.filter(([id, , , c]) => m.pose[id] === c).length;
