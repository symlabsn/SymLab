/**
 * Modèle « changements d'état » (PC 4e, P1). Un corps pur reçoit ou perd de l'énergie à puissance
 * constante : son enthalpie massique h (J/g, 0 = solide au point de fusion) donne la température et
 * la part de solide et de liquide. Pendant l'ébullition, la vapeur quitte le bécher ; un couvercle
 * froid la fait redevenir liquide. Second poste : huit phénomènes à classer.
 */
export const VERSION_MODELE_ETATS = '1.0.0';
export interface Corps {
  id: string;
  nom: string;
  /** capacités thermiques massiques, solide puis liquide, J/(g·°C) */
  cs: number;
  cl: number;
  fusion: number;
  Lf: number;
  /** null : l'ébullition est au-delà de ce que permet l'atelier */
  ebullition: number | null;
  Lv: number;
  /** température de départ et la plus basse que donne le bain froid */
  depart: number;
  froid: number;
  hMax: number;
}
export const CORPS: Corps[] = [
  { id: 'eau', nom: 'eau', cs: 2.1, cl: 4.18, fusion: 0, Lf: 334, ebullition: 100, Lv: 2257, depart: -20, froid: -20, hMax: Infinity },
  { id: 'stearique', nom: 'acide stéarique', cs: 2, cl: 2.3, fusion: 69, Lf: 240, ebullition: null, Lv: 0, depart: 20, froid: 5, hMax: 0 },
  { id: 'inconnu', nom: 'solide X', cs: 1.4, cl: 1.8, fusion: 80, Lf: 148, ebullition: null, Lv: 0, depart: 20, froid: 5, hMax: 0 },
];
export const corpsDe = (id: string) => CORPS.find((c) => c.id === id) ?? CORPS[0];
/** Températures de fusion affichées sur la table de référence (°C). */
export const TABLE_FUSION: [string, number][] = [['eau', 0], ['acide stéarique', 69], ['naphtalène', 80], ['soufre', 115]];
export const MASSE = 100;
/** puissance utile de la plaque et du bain froid, W */
export const PUISSANCE = 200;
export const T_COUPURE = 110;
/** la plaque se coupe quand il reste peu d'eau */
export const MASSE_MIN = 35;
export const PAS_COURBE = 15;

export type Mode = 'arret' | 'chauffe' | 'froid';
export type Phase = 'solide' | 'fusion' | 'liquide' | 'ebullition';
export interface Essai {
  lance: boolean;
  preuve: boolean;
  choix: 'physique' | 'chimique' | null;
}
export interface Reponse {
  v: number;
  juste: boolean;
}
export interface Etats {
  poste: 'chauffe' | 'phenomenes';
  corps: string;
  h: number;
  t: number;
  mode: Mode;
  marche: boolean;
  couvercle: boolean;
  /** masses parties en vapeur, et recueillies sous le couvercle, g */
  vapeur: number;
  recueilli: number;
  courbe: { t: number; T: number; froid: boolean }[];
  paliers: { fusion: Reponse | null; ebullition: Reponse | null };
  nomX: Reponse | null;
  phenomene: string;
  essais: Record<string, Essai>;
}

export const enthalpie = (c: Corps, T: number) => (T <= c.fusion ? c.cs * (T - c.fusion) : c.Lf + c.cl * (T - c.fusion));
export function temperature(c: Corps, h: number): number {
  if (h < 0) return c.fusion + h / c.cs;
  if (h <= c.Lf) return c.fusion;
  const T = c.fusion + (h - c.Lf) / c.cl;
  return c.ebullition === null ? T : Math.min(c.ebullition, T);
}
export const partLiquide = (c: Corps, h: number) => Math.min(1, Math.max(0, h / c.Lf));
export function phaseDe(c: Corps, h: number, mode: Mode = 'arret'): Phase {
  if (h <= 1e-9) return 'solide';
  if (h < c.Lf - 1e-9) return 'fusion';
  return c.ebullition !== null && mode === 'chauffe' && h >= enthalpie(c, c.ebullition) - 1e-6 ? 'ebullition' : 'liquide';
}

/** Huit phénomènes : ce qu'on fait, ce qu'on voit, l'essai qui tranche et ce qu'il montre. */
export const PHENOMENES = [
  { id: 'glacon', nom: 'Un glaçon au soleil', action: 'Le laisser au soleil', vu: 'Le glaçon fond : il reste une petite flaque.', essai: 'Remettre l’eau au congélateur', preuve: 'On retrouve de la glace : c’était toujours de l’eau.', type: 'physique', mot: 'fusion' },
  { id: 'sucre', nom: 'Du sucre dans l’eau', action: 'Remuer', vu: 'Les grains disparaissent dans l’eau.', essai: 'Faire évaporer l’eau', preuve: 'Des cristaux blancs et sucrés réapparaissent : c’est le même sucre.', type: 'physique', mot: 'dissolution' },
  { id: 'cuivre', nom: 'Un fil de cuivre', action: 'Le plier', vu: 'Le fil prend la forme d’une spirale.', essai: 'Comparer avec un fil neuf', preuve: 'Même couleur, même éclat, même métal : seule la forme a changé.', type: 'physique', mot: 'déformation' },
  { id: 'naphtaline', nom: 'Une boule de naphtaline', action: 'Attendre un mois', vu: 'La boule a rapetissé, sans laisser de liquide ; on sent son odeur.', essai: 'Placer une vitre froide au-dessus', preuve: 'Des paillettes blanches de naphtaline se déposent sur la vitre.', type: 'physique', mot: 'sublimation' },
  { id: 'charbon', nom: 'Du charbon de bois', action: 'L’allumer', vu: 'Il rougit, chauffe et laisse des cendres grises.', essai: 'Faire passer le gaz dans l’eau de chaux', preuve: 'L’eau de chaux se trouble : un gaz nouveau, le dioxyde de carbone, s’est formé.', type: 'chimique', mot: 'combustion' },
  { id: 'clou', nom: 'Un clou dans l’eau', action: 'Attendre deux semaines', vu: 'Le clou se couvre d’une croûte brun-rouge.', essai: 'Gratter la croûte', preuve: 'Une poudre rouge, friable et sans éclat : la rouille n’est plus du fer.', type: 'chimique', mot: 'rouille' },
  { id: 'lait', nom: 'Du lait et du citron', action: 'Verser le citron', vu: 'Le lait forme des grumeaux.', essai: 'Filtrer et rincer les grumeaux', preuve: 'Une pâte blanche insoluble : on ne retrouve pas le lait de départ.', type: 'chimique', mot: 'caillage' },
  { id: 'craie', nom: 'De la craie et du vinaigre', action: 'Verser le vinaigre', vu: 'De nombreuses bulles se forment et la craie disparaît.', essai: 'Faire passer le gaz dans l’eau de chaux', preuve: 'L’eau de chaux se trouble : du dioxyde de carbone s’est formé.', type: 'chimique', mot: 'dégagement de gaz' },
] as const;
export const phenomeneDe = (id: string) => PHENOMENES.find((p) => p.id === id) ?? PHENOMENES[0];

const essaisVides = () => Object.fromEntries(PHENOMENES.map((p) => [p.id, { lance: false, preuve: false, choix: null }])) as Record<string, Essai>;
export function etatsDepart(s: Partial<Etats> = {}): Etats {
  const c = corpsDe(s.corps ?? 'eau');
  const h = enthalpie(c, c.depart);
  return { poste: 'chauffe', corps: c.id, h, t: 0, mode: 'arret', marche: false, couvercle: false, vapeur: 0, recueilli: 0, courbe: [{ t: 0, T: c.depart, froid: false }], paliers: { fusion: null, ebullition: null }, nomX: null, phenomene: 'glacon', essais: essaisVides(), ...s };
}
export const changerCorps = (m: Etats, corps: string): Etats => etatsDepart({ corps, essais: m.essais, phenomene: m.phenomene });
export const masseBecher = (m: Etats) => MASSE - m.vapeur;
export function regler(m: Etats, mode: Mode): Etats {
  return { ...m, mode, marche: mode !== 'arret' };
}

/** Laisse passer `dt` secondes ; la courbe garde un point toutes les 15 s. */
export function passer(m: Etats, dt: number): Etats {
  const c = corpsDe(m.corps);
  let { h, vapeur, recueilli, t, mode, marche } = m;
  const courbe = [...m.courbe];
  let reste = dt;
  while (reste > 1e-9) {
    const d = Math.min(1, reste);
    reste -= d;
    t += d;
    const masse = MASSE - vapeur;
    const dh = (PUISSANCE * d) / masse;
    if (mode === 'chauffe') {
      const hEb = c.ebullition === null ? Infinity : enthalpie(c, c.ebullition);
      h += dh;
      if (h > hEb) {
        const dm = ((h - hEb) * masse) / c.Lv;
        h = hEb;
        vapeur += dm;
        if (m.couvercle) recueilli += dm;
        if (MASSE - vapeur <= MASSE_MIN) {
          vapeur = MASSE - MASSE_MIN;
          mode = 'arret';
          marche = false;
        }
      } else if (temperature(c, h) >= T_COUPURE) {
        h = enthalpie(c, T_COUPURE);
        mode = 'arret';
        marche = false;
      }
    } else if (mode === 'froid') h = Math.max(enthalpie(c, c.froid), h - dh);
    if (Math.floor(t / PAS_COURBE + 1e-9) > Math.floor((t - d) / PAS_COURBE + 1e-9)) courbe.push({ t: Math.round(t), T: temperature(c, h), froid: mode === 'froid' });
  }
  return { ...m, h, vapeur, recueilli, t, mode, marche, courbe: courbe.slice(-160) };
}
/** Température d'un palier proposée par l'élève (± 1 °C, lecture du thermomètre). */
export function noterPalier(m: Etats, quoi: 'fusion' | 'ebullition', v: number): Etats {
  const c = corpsDe(m.corps);
  const vrai = quoi === 'fusion' ? c.fusion : c.ebullition;
  return { ...m, paliers: { ...m.paliers, [quoi]: { v, juste: vrai !== null && Math.abs(v - vrai) <= 1 } } };
}
export const nommerX = (m: Etats, i: number): Etats => ({ ...m, nomX: { v: i, juste: TABLE_FUSION[i]?.[1] === corpsDe('inconnu').fusion } });

export const allerPhenomene = (m: Etats, id: string): Etats => ({ ...m, poste: 'phenomenes', marche: false, phenomene: phenomeneDe(id).id });
const surEssai = (m: Etats, f: (e: Essai) => Essai): Etats => ({ ...m, essais: { ...m.essais, [m.phenomene]: f(m.essais[m.phenomene]) } });
export const lancer = (m: Etats) => surEssai(m, (e) => ({ ...e, lance: true }));
export const prouver = (m: Etats) => surEssai(m, (e) => (e.lance ? { ...e, preuve: true } : e));
export const classer = (m: Etats, choix: 'physique' | 'chimique') => surEssai(m, (e) => ({ ...e, choix }));
export const recommencer = (m: Etats) => surEssai(m, () => ({ lance: false, preuve: false, choix: null }));
export const justes = (m: Etats) => PHENOMENES.filter((p) => m.essais[p.id].choix === p.type).length;
