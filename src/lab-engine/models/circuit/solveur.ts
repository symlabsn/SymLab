/**
 * SymLab Virtual Lab Engine — résolution des circuits en courant continu.
 *
 * Méthode des nœuds (lois de Kirchhoff) : les bornes reliées par des fils (et par les
 * interrupteurs fermés) forment des nœuds ; chaque dipôle passif est une conductance, chaque
 * source un modèle de Norton (E/r en parallèle avec r). On résout G·V = J par élimination
 * de Gauss avec pivot partiel. La lampe n'est pas linéaire : sa résistance dépend de la
 * tension à ses bornes, on itère jusqu'au point de fonctionnement. Le générateur limite son
 * courant à 1 A (mode « CC »). Rien ici ne dépend de l'affichage : la vue 3D, la vue 2D et
 * les tests appellent tous `resoudre`.
 */
import {
  BORNES,
  GENERATEUR,
  LAMPE,
  MULTIMETRE,
  PILE,
  calibreValide,
  cleBorne,
  resistanceLampe,
  resistanceReelle,
  type Circuit,
  type Composant,
  type ModeMultimetre,
} from './modele';

/** Conductance de fuite ajoutée à chaque nœud (1 pS) : évite les systèmes singuliers. */
const GMIN = 1e-12;

// ---------------------------------------------------------------------------------------
// Nœuds
// ---------------------------------------------------------------------------------------

class Partition {
  private parent = new Map<string, string>();

  trouver(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x);
    let r = x;
    while (this.parent.get(r) !== r) r = this.parent.get(r) as string;
    let y = x;
    while (this.parent.get(y) !== r) {
      const suivant = this.parent.get(y) as string;
      this.parent.set(y, r);
      y = suivant;
    }
    return r;
  }

  unir(a: string, b: string) {
    const ra = this.trouver(a);
    const rb = this.trouver(b);
    if (ra !== rb) this.parent.set(rb, ra);
  }
}

export interface OptionsNoeuds {
  /** Les interrupteurs fermés relient leurs deux bornes (vrai pour le calcul électrique). */
  interrupteursFermes?: boolean;
  /** Composants remplacés par un fil (diagnostic : « et si ce voltmètre était un fil ? »). */
  courtCircuiter?: string[];
}

/** Numéro de nœud de chaque borne (« R1:a » → 3). */
export function noeuds(circuit: Circuit, opts: OptionsNoeuds = {}): Map<string, number> {
  const p = new Partition();
  const cles: string[] = [];
  for (const c of circuit.composants) {
    for (const b of BORNES[c.type]) {
      cles.push(`${c.id}:${b}`);
      p.trouver(`${c.id}:${b}`);
    }
  }
  const existe = new Set(cles);
  for (const f of circuit.fils) {
    const a = cleBorne(f.de);
    const b = cleBorne(f.a);
    if (existe.has(a) && existe.has(b)) p.unir(a, b);
  }
  for (const c of circuit.composants) {
    if (c.type === 'interrupteur' && c.ferme && opts.interrupteursFermes) p.unir(`${c.id}:a`, `${c.id}:b`);
    if (opts.courtCircuiter?.includes(c.id)) {
      if (c.type === 'multimetre') p.unir(`${c.id}:V`, `${c.id}:COM`);
      else p.unir(`${c.id}:${BORNES[c.type][0]}`, `${c.id}:${BORNES[c.type][1]}`);
    }
  }
  const index = new Map<string, number>();
  const racines = new Map<string, number>();
  for (const cle of cles) {
    const r = p.trouver(cle);
    if (!racines.has(r)) racines.set(r, racines.size);
    index.set(cle, racines.get(r) as number);
  }
  return index;
}

/** La borne est-elle reliée à au moins un fil ? */
export function estRelie(circuit: Circuit, c: string, b: string): boolean {
  return circuit.fils.some((f) => (f.de.c === c && f.de.b === b) || (f.a.c === c && f.a.b === b));
}

// ---------------------------------------------------------------------------------------
// Système linéaire
// ---------------------------------------------------------------------------------------

type Element = { type: 'R'; a: number; b: number; R: number } | { type: 'I'; p: number; n: number; I: number };

function gauss(A: Float64Array[], b: Float64Array): number[] {
  const n = b.length;
  for (let k = 0; k < n; k += 1) {
    let piv = k;
    for (let i = k + 1; i < n; i += 1) if (Math.abs(A[i][k]) > Math.abs(A[piv][k])) piv = i;
    if (piv !== k) {
      [A[k], A[piv]] = [A[piv], A[k]];
      [b[k], b[piv]] = [b[piv], b[k]];
    }
    const d = A[k][k];
    if (d === 0) continue;
    for (let i = k + 1; i < n; i += 1) {
      const f = A[i][k] / d;
      if (f === 0) continue;
      for (let j = k; j < n; j += 1) A[i][j] -= f * A[k][j];
      b[i] -= f * b[k];
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i -= 1) {
    let s = b[i];
    for (let j = i + 1; j < n; j += 1) s -= A[i][j] * x[j];
    x[i] = A[i][i] === 0 ? 0 : s / A[i][i];
  }
  return x;
}

function resoudreLineaire(nb: number, masse: number, elements: Element[]): number[] {
  const G = Array.from({ length: nb }, () => new Float64Array(nb));
  const J = new Float64Array(nb);
  for (let i = 0; i < nb; i += 1) G[i][i] += GMIN;
  for (const e of elements) {
    if (e.type === 'R') {
      if (e.a === e.b) continue;
      const g = 1 / e.R;
      G[e.a][e.a] += g;
      G[e.b][e.b] += g;
      G[e.a][e.b] -= g;
      G[e.b][e.a] -= g;
    } else {
      if (e.p === e.n) continue;
      J[e.p] += e.I;
      J[e.n] -= e.I;
    }
  }
  G[masse].fill(0);
  G[masse][masse] = 1;
  J[masse] = 0;
  return gauss(G, J);
}

// ---------------------------------------------------------------------------------------
// Composants
// ---------------------------------------------------------------------------------------

/** Résistance du shunt de la douille A : 0,05 Ω sur le calibre 10 A, 1 Ω (avec fusible) sinon. */
export function shunt(m: Composant): { R: number; fusible: boolean } {
  return m.mode === 'A' && m.calibre === 10 ? { R: MULTIMETRE.rShunt10A, fusible: false } : { R: MULTIMETRE.rShuntMilli, fusible: true };
}

interface Etat {
  lampes: Map<string, number>;
  modes: Map<string, { mode: 'CV' | 'CC'; signe: number }>;
}

function elements(circuit: Circuit, idx: Map<string, number>, etat: Etat, essai?: { m: string; I: number }): Element[] {
  const els: Element[] = [];
  for (const c of circuit.composants) {
    const n = (b: string) => idx.get(`${c.id}:${b}`) as number;
    switch (c.type) {
      case 'generateur': {
        const m = etat.modes.get(c.id);
        if (m?.mode === 'CC') els.push({ type: 'I', p: n('+'), n: n('-'), I: m.signe * GENERATEUR.Imax });
        else {
          els.push({ type: 'R', a: n('+'), b: n('-'), R: GENERATEUR.rInterne });
          els.push({ type: 'I', p: n('+'), n: n('-'), I: (c.E ?? 0) / GENERATEUR.rInterne });
        }
        break;
      }
      case 'pile':
        els.push({ type: 'R', a: n('+'), b: n('-'), R: PILE.rInterne });
        els.push({ type: 'I', p: n('+'), n: n('-'), I: PILE.E / PILE.rInterne });
        break;
      case 'resistor':
        els.push({ type: 'R', a: n('a'), b: n('b'), R: resistanceReelle(c.R ?? 100) });
        break;
      case 'lampe':
        if (!c.grillee) els.push({ type: 'R', a: n('a'), b: n('b'), R: etat.lampes.get(c.id) ?? LAMPE.Unom / LAMPE.Inom });
        break;
      case 'multimetre': {
        els.push({ type: 'R', a: n('V'), b: n('COM'), R: MULTIMETRE.Rv });
        const s = shunt(c);
        if (!(s.fusible && c.fusibleFondu)) els.push({ type: 'R', a: n('A'), b: n('COM'), R: s.R });
        if (essai?.m === c.id) els.push({ type: 'I', p: n('V'), n: n('COM'), I: essai.I });
        break;
      }
      default:
        break;
    }
  }
  return els;
}

function masseDe(circuit: Circuit, idx: Map<string, number>): number {
  const source = circuit.composants.find((c) => c.type === 'generateur' || c.type === 'pile');
  return source ? (idx.get(`${source.id}:-`) as number) : 0;
}

/** Point de fonctionnement : itérations sur la résistance des lampes, puis limitation des générateurs. */
function pointDeFonctionnement(circuit: Circuit, idx: Map<string, number>, essai?: { m: string; I: number }, etatInitial?: Etat) {
  const nb = new Set(idx.values()).size || 1;
  const masse = masseDe(circuit, idx);
  const lampes = circuit.composants.filter((c) => c.type === 'lampe' && !c.grillee);
  const etat: Etat = etatInitial
    ? { lampes: new Map(etatInitial.lampes), modes: new Map(etatInitial.modes) }
    : {
        lampes: new Map(lampes.map((l) => [l.id, LAMPE.Unom / LAMPE.Inom])),
        modes: new Map(circuit.composants.filter((c) => c.type === 'generateur').map((g) => [g.id, { mode: 'CV' as const, signe: 1 }])),
      };
  const tension = (V: number[], c: Composant, a: string, b: string) =>
    V[idx.get(`${c.id}:${a}`) as number] - V[idx.get(`${c.id}:${b}`) as number];

  let V: number[] = [];
  for (let passe = 0; passe < 5; passe += 1) {
    for (let k = 0; k < 300; k += 1) {
      V = resoudreLineaire(nb, masse, elements(circuit, idx, etat, essai));
      if (etatInitial || !lampes.length) break;
      let ecart = 0;
      for (const l of lampes) {
        const R = etat.lampes.get(l.id) as number;
        const cible = resistanceLampe(tension(V, l, 'a', 'b'));
        const suivant = 0.3 * R + 0.7 * cible;
        ecart = Math.max(ecart, Math.abs(suivant - R) / R);
        etat.lampes.set(l.id, suivant);
      }
      if (ecart < 1e-12) break;
    }
    if (etatInitial) break;
    let change = false;
    for (const g of circuit.composants.filter((c) => c.type === 'generateur')) {
      const m = etat.modes.get(g.id) as { mode: 'CV' | 'CC'; signe: number };
      const U = tension(V, g, '+', '-');
      const E = g.E ?? 0;
      if (m.mode === 'CV') {
        const I = (E - U) / GENERATEUR.rInterne;
        if (Math.abs(I) > GENERATEUR.Imax) {
          etat.modes.set(g.id, { mode: 'CC', signe: Math.sign(I) });
          change = true;
        }
      } else if (m.signe * U > E + 1e-9 || E === 0) {
        etat.modes.set(g.id, { mode: 'CV', signe: 1 });
        change = true;
      }
    }
    if (!change) break;
  }
  return { V, etat, masse };
}

// ---------------------------------------------------------------------------------------
// Multimètre : affichage
// ---------------------------------------------------------------------------------------

const ECHELLES: Record<Exclude<ModeMultimetre, 'OFF'>, Record<number, { facteur: number; decimales: number; unite: string }>> = {
  V: { 0.2: { facteur: 1000, decimales: 1, unite: 'mV' }, 2: { facteur: 1, decimales: 3, unite: 'V' }, 20: { facteur: 1, decimales: 2, unite: 'V' }, 200: { facteur: 1, decimales: 1, unite: 'V' } },
  A: { 0.02: { facteur: 1000, decimales: 2, unite: 'mA' }, 0.2: { facteur: 1000, decimales: 1, unite: 'mA' }, 10: { facteur: 1, decimales: 2, unite: 'A' } },
  OHM: { 200: { facteur: 1, decimales: 1, unite: 'Ω' }, 2000: { facteur: 1e-3, decimales: 3, unite: 'kΩ' }, 20000: { facteur: 1e-3, decimales: 2, unite: 'kΩ' }, 2e6: { facteur: 1e-6, decimales: 3, unite: 'MΩ' } },
};

export interface Affichage {
  /** Texte de l'écran, avec un point décimal comme sur l'appareil (« 6.00 », « 1 » en dépassement). */
  texte: string;
  unite: string;
  depassement: boolean;
  /** Valeur lue sur l'écran, en unité SI (V, A ou Ω), arrondie à la résolution du calibre. */
  lue: number | null;
}

/** Ce qu'affiche l'écran pour une valeur vraie donnée (en V, A ou Ω). */
export function affichage(mode: ModeMultimetre, calibre: number, valeur: number | null): Affichage {
  if (mode === 'OFF') return { texte: '', unite: '', depassement: false, lue: null };
  const e = ECHELLES[mode][calibre];
  if (valeur === null) return { texte: 'Err', unite: e.unite, depassement: false, lue: null };
  const resolution = 10 ** -e.decimales / e.facteur;
  const points = Math.round(Math.abs(valeur) / resolution);
  if (points * resolution >= calibre * (1 - 1e-12)) {
    return { texte: valeur < 0 ? '-1' : '1', unite: e.unite, depassement: true, lue: null };
  }
  const signe = valeur < 0 && points > 0 ? -1 : 1;
  const lue = signe * points * resolution;
  const texte = `${signe < 0 ? '-' : ''}${(points * resolution * e.facteur).toFixed(e.decimales)}`;
  return { texte, unite: e.unite, depassement: false, lue };
}

// ---------------------------------------------------------------------------------------
// Résultat
// ---------------------------------------------------------------------------------------

export interface GrandeursDipole {
  /** Tension entre la première et la seconde borne (V), intensité de la première vers la seconde (A). */
  U: number;
  I: number;
  P: number;
}

export interface Lecture extends Affichage {
  mode: ModeMultimetre;
  calibre: number;
  /** Valeur vraie du modèle (V, A ou Ω), avant arrondi de l'écran. */
  vraie: number | null;
  erreur?: 'sous-tension';
}

export type NiveauDiagnostic = 'danger' | 'attention' | 'info';

export interface Diagnostic {
  code:
    | 'court-circuit-generateur'
    | 'court-circuit-pile'
    | 'amperemetre-derivation'
    | 'voltmetre-serie'
    | 'calibre-depasse'
    | 'calibre-trop-grand'
    | 'polarite'
    | 'ohmmetre-sous-tension'
    | 'lampe-grillee'
    | 'fusible-fondu'
    | 'circuit-ouvert';
  niveau: NiveauDiagnostic;
  message: string;
  composants: string[];
}

export interface Evenement {
  type: 'lampe-grillee' | 'fusible-fondu';
  id: string;
}

export interface Resultat {
  /** Numéro de nœud de chaque borne (interrupteurs fermés compris). */
  noeuds: Record<string, number>;
  potentiels: number[];
  dipoles: Record<string, GrandeursDipole>;
  generateurs: Record<string, { mode: 'CV' | 'CC'; U: number; I: number }>;
  lectures: Record<string, Lecture>;
  lampes: Record<string, { R: number; eclat: number; etat: 'eteinte' | 'rougeoie' | 'faible' | 'normale' | 'tres-vive' | 'grillee' }>;
  evenements: Evenement[];
  diagnostics: Diagnostic[];
}

const P_NOMINALE = LAMPE.Unom * LAMPE.Inom;

function etatLampe(eclat: number) {
  if (eclat < 0.02) return 'eteinte' as const;
  if (eclat < 0.15) return 'rougeoie' as const;
  if (eclat < 0.6) return 'faible' as const;
  if (eclat <= 1.15) return 'normale' as const;
  return 'tres-vive' as const;
}

const nf = (x: number, d = 2) => x.toFixed(d).replace('.', ',');

/** Courant maximal débité par les sources (A), pour comparer deux montages. */
function courantSources(circuit: Circuit, idx: Map<string, number>, V: number[], etat: Etat): number {
  let max = 0;
  for (const c of circuit.composants) {
    const U = V[idx.get(`${c.id}:+`) as number] - V[idx.get(`${c.id}:-`) as number];
    if (c.type === 'generateur') {
      const m = etat.modes.get(c.id);
      max = Math.max(max, m?.mode === 'CC' ? GENERATEUR.Imax : Math.abs(((c.E ?? 0) - U) / GENERATEUR.rInterne));
    } else if (c.type === 'pile') max = Math.max(max, Math.abs((PILE.E - U) / PILE.rInterne));
  }
  return max;
}

/** Résout le circuit : grandeurs de chaque dipôle, lectures des multimètres, diagnostics. */
export function resoudre(circuit: Circuit): Resultat {
  const idx = noeuds(circuit, { interrupteursFermes: true });
  const { V, etat } = pointDeFonctionnement(circuit, idx);
  const u = (c: Composant, a: string, b: string) => V[idx.get(`${c.id}:${a}`) as number] - V[idx.get(`${c.id}:${b}`) as number];
  const dipoles: Resultat['dipoles'] = {};
  const generateurs: Resultat['generateurs'] = {};
  const lampes: Resultat['lampes'] = {};
  const lectures: Resultat['lectures'] = {};
  const evenements: Evenement[] = [];
  const diagnostics: Diagnostic[] = [];

  for (const c of circuit.composants) {
    switch (c.type) {
      case 'generateur': {
        const U = u(c, '+', '-');
        const m = etat.modes.get(c.id) as { mode: 'CV' | 'CC'; signe: number };
        const I = m.mode === 'CC' ? m.signe * GENERATEUR.Imax : ((c.E ?? 0) - U) / GENERATEUR.rInterne;
        generateurs[c.id] = { mode: m.mode, U, I };
        dipoles[c.id] = { U, I, P: U * I };
        if (m.mode === 'CC') {
          diagnostics.push({
            code: 'court-circuit-generateur',
            niveau: 'danger',
            message: `Court-circuit : le générateur ${c.etiquette} limite son courant à 1 A et sa tension chute à ${nf(Math.abs(U))} V. Un fil ou la douille A d’un multimètre relie ses bornes presque sans résistance.`,
            composants: [c.id],
          });
        }
        break;
      }
      case 'pile': {
        const U = u(c, '+', '-');
        const I = (PILE.E - U) / PILE.rInterne;
        dipoles[c.id] = { U, I, P: U * I };
        if (Math.abs(I) > PILE.Icourt) {
          diagnostics.push({
            code: 'court-circuit-pile',
            niveau: 'danger',
            message: `Court-circuit : la pile ${c.etiquette} débite ${nf(Math.abs(I), 1)} A. Elle chauffe et s’use très vite : ouvre le circuit.`,
            composants: [c.id],
          });
        }
        break;
      }
      case 'resistor': {
        const U = u(c, 'a', 'b');
        const I = U / resistanceReelle(c.R ?? 100);
        dipoles[c.id] = { U, I, P: U * I };
        break;
      }
      case 'lampe': {
        if (c.grillee) {
          dipoles[c.id] = { U: u(c, 'a', 'b'), I: 0, P: 0 };
          lampes[c.id] = { R: Infinity, eclat: 0, etat: 'grillee' };
          diagnostics.push({
            code: 'lampe-grillee',
            niveau: 'danger',
            message: `La lampe ${c.etiquette} a grillé : la tension à ses bornes a dépassé ${nf(LAMPE.Umax, 1)} V. Remplace-la et diminue la tension.`,
            composants: [c.id],
          });
          break;
        }
        const U = u(c, 'a', 'b');
        const R = etat.lampes.get(c.id) as number;
        const I = U / R;
        const eclat = Math.abs(U * I) / P_NOMINALE;
        dipoles[c.id] = { U, I, P: U * I };
        lampes[c.id] = { R, eclat, etat: etatLampe(eclat) };
        if (Math.abs(U) > LAMPE.Umax) evenements.push({ type: 'lampe-grillee', id: c.id });
        break;
      }
      case 'interrupteur': {
        const U = u(c, 'a', 'b');
        dipoles[c.id] = { U, I: Number.NaN, P: 0 };
        break;
      }
      case 'multimetre': {
        const mode = c.mode ?? 'OFF';
        const calibre = calibreValide(mode, c.calibre);
        const s = shunt(c);
        const iShunt = s.fusible && c.fusibleFondu ? 0 : u(c, 'A', 'COM') / s.R;
        if (s.fusible && !c.fusibleFondu && Math.abs(iShunt) > MULTIMETRE.fusible) evenements.push({ type: 'fusible-fondu', id: c.id });
        if (c.fusibleFondu) {
          diagnostics.push({
            code: 'fusible-fondu',
            niveau: 'danger',
            message: `Le fusible du multimètre ${c.etiquette} a fondu : plus de 200 mA sont passés par la douille A sur un calibre en mA. La douille A ne conduit plus. Remplace le fusible et commence toujours par le calibre 10 A.`,
            composants: [c.id],
          });
        }
        let vraie: number | null = null;
        let erreur: Lecture['erreur'];
        if (mode === 'V') vraie = u(c, 'V', 'COM');
        else if (mode === 'A') vraie = iShunt;
        else if (mode === 'OHM') {
          const ouvert = u(c, 'V', 'COM');
          if (Math.abs(ouvert) > 1e-3) {
            erreur = 'sous-tension';
            diagnostics.push({
              code: 'ohmmetre-sous-tension',
              niveau: 'attention',
              message: `Le multimètre ${c.etiquette} est en ohmmètre sur un circuit sous tension : la mesure n’a pas de sens. Un dipôle se mesure à l’ohmmètre isolé du circuit, hors tension.`,
              composants: [c.id],
            });
          } else {
            const avecEssai = pointDeFonctionnement(circuit, idx, { m: c.id, I: MULTIMETRE.courantEssai }, etat).V;
            const dv = avecEssai[idx.get(`${c.id}:V`) as number] - avecEssai[idx.get(`${c.id}:COM`) as number] - ouvert;
            vraie = dv / MULTIMETRE.courantEssai;
          }
        }
        const aff = erreur ? { texte: 'Err', unite: '', depassement: false, lue: null } : affichage(mode, calibre, vraie);
        lectures[c.id] = { ...aff, mode, calibre, vraie: erreur ? null : vraie, erreur };
        dipoles[c.id] = { U: u(c, 'V', 'COM'), I: iShunt, P: 0 };
        if (aff.depassement && mode !== 'OHM') {
          diagnostics.push({
            code: 'calibre-depasse',
            niveau: 'attention',
            message: `L’écran du multimètre ${c.etiquette} affiche « 1 » : la valeur dépasse le calibre. Choisis un calibre plus grand.`,
            composants: [c.id],
          });
        } else if (vraie !== null && (mode === 'V' || mode === 'A') && aff.lue !== null && aff.lue !== 0) {
          if (aff.lue < 0) {
            diagnostics.push({
              code: 'polarite',
              niveau: 'info',
              message:
                mode === 'A'
                  ? `Valeur négative sur ${c.etiquette} : le courant entre par la douille COM. Inverse les deux fils pour lire une valeur positive.`
                  : `Valeur négative sur ${c.etiquette} : la douille COM est du côté de la borne +. Inverse les deux fils pour lire une valeur positive.`,
              composants: [c.id],
            });
          }
          const plusPetit = MULTIMETRE.calibres[mode].filter((k) => k > Math.abs(vraie as number) * 1.02 && k < calibre);
          if (plusPetit.length) {
            diagnostics.push({
              code: 'calibre-trop-grand',
              niveau: 'info',
              message: `Pour une mesure plus précise sur ${c.etiquette}, choisis le plus petit calibre qui reste supérieur à la valeur mesurée.`,
              composants: [c.id],
            });
          }
        }
        break;
      }
      default:
        break;
    }
  }

  // Ampèremètre en dérivation : sa douille A et sa douille COM sont sur les deux nœuds d'un dipôle,
  // et ce dipôle fait partie d'un circuit plus grand (une autre branche arrive sur chacun de ses
  // nœuds). Un ampèremètre et un dipôle seuls dans une boucle sont en série : pas de message.
  const bornesUtiles = (x: Composant) => (x.type === 'multimetre' ? (x.mode === 'A' ? ['A', 'COM'] : []) : BORNES[x.type]);
  const autreBranche = (n: number | undefined, exclus: string[]) =>
    circuit.composants.some((x) => {
      if (exclus.includes(x.id)) return false;
      const ns = bornesUtiles(x)
        .filter((b) => estRelie(circuit, x.id, b))
        .map((b) => idx.get(`${x.id}:${b}`));
      return ns.includes(n) && ns.some((k) => k !== n);
    });
  for (const m of circuit.composants.filter((c) => c.type === 'multimetre')) {
    if (!estRelie(circuit, m.id, 'A') || !estRelie(circuit, m.id, 'COM')) continue;
    const paire = [idx.get(`${m.id}:A`), idx.get(`${m.id}:COM`)].sort().join('-');
    const vise = circuit.composants.find((c) => {
      if (c.id === m.id || c.type === 'multimetre' || c.type === 'interrupteur') return false;
      const [a, b] = c.type === 'generateur' || c.type === 'pile' ? ['+', '-'] : ['a', 'b'];
      const na = idx.get(`${c.id}:${a}`);
      const nb = idx.get(`${c.id}:${b}`);
      if (na === nb || [na, nb].sort().join('-') !== paire) return false;
      if (c.type === 'generateur' || c.type === 'pile') return true;
      return autreBranche(na, [m.id, c.id]) && autreBranche(nb, [m.id, c.id]);
    });
    if (vise) {
      diagnostics.push({
        code: 'amperemetre-derivation',
        niveau: 'danger',
        message: `La douille A du multimètre ${m.etiquette} est branchée en dérivation sur ${vise.etiquette} : presque sans résistance, elle le court-circuite. Un ampèremètre se branche en série.`,
        composants: [m.id, vise.id],
      });
    }
  }

  // Voltmètre en série : si on le remplaçait par un fil, le courant deviendrait bien plus grand.
  const iMaintenant = courantSources(circuit, idx, V, etat);
  let voltmetreSerie = false;
  for (const m of circuit.composants.filter((c) => c.type === 'multimetre')) {
    if (!estRelie(circuit, m.id, 'V') || !estRelie(circuit, m.id, 'COM')) continue;
    const idx2 = noeuds(circuit, { interrupteursFermes: true, courtCircuiter: [m.id] });
    const r2 = pointDeFonctionnement(circuit, idx2);
    const iSansVoltmetre = courantSources(circuit, idx2, r2.V, r2.etat);
    if (iSansVoltmetre > 1e-3 && iMaintenant < 0.01 * iSansVoltmetre) {
      voltmetreSerie = true;
      diagnostics.push({
        code: 'voltmetre-serie',
        niveau: 'attention',
        message: `Le multimètre ${m.etiquette} (douilles V et COM) est branché en série : sa très grande résistance bloque presque tout le courant. Un voltmètre se branche en dérivation, aux bornes du dipôle.`,
        composants: [m.id],
      });
    }
  }

  // Circuit ouvert : une source branchée sur ses deux bornes, mais aucun courant.
  if (!voltmetreSerie) {
    for (const g of circuit.composants.filter((c) => c.type === 'generateur' || c.type === 'pile')) {
      if (!estRelie(circuit, g.id, '+') || !estRelie(circuit, g.id, '-')) continue;
      if (Math.abs(dipoles[g.id].I) > 1e-6 || (g.type === 'generateur' && (g.E ?? 0) === 0)) continue;
      const ouvert = circuit.composants.find((c) => c.type === 'interrupteur' && !c.ferme);
      diagnostics.push({
        code: 'circuit-ouvert',
        niveau: 'info',
        message: ouvert
          ? `Aucun courant ne circule : l’interrupteur ${ouvert.etiquette} est ouvert, le circuit est ouvert.`
          : 'Aucun courant ne circule : la boucle n’est pas fermée. Vérifie qu’un fil relie bien chaque composant au suivant.',
        composants: [g.id],
      });
    }
  }

  return { noeuds: Object.fromEntries(idx), potentiels: V, dipoles, generateurs, lectures, lampes, evenements, diagnostics };
}

/**
 * Applique les événements irréversibles (lampe qui grille, fusible qui fond) puis résout de
 * nouveau, jusqu'à ce qu'il n'y en ait plus. Renvoie le circuit modifié et son résultat.
 */
export function resoudreAvecEvenements(circuit: Circuit): { circuit: Circuit; resultat: Resultat; evenements: Evenement[] } {
  let c = circuit;
  const tous: Evenement[] = [];
  let r = resoudre(c);
  for (let k = 0; k < 6 && r.evenements.length; k += 1) {
    tous.push(...r.evenements);
    const ids = new Map(r.evenements.map((e) => [e.id, e.type]));
    c = {
      ...c,
      composants: c.composants.map((x) =>
        ids.get(x.id) === 'lampe-grillee' ? { ...x, grillee: true } : ids.get(x.id) === 'fusible-fondu' ? { ...x, fusibleFondu: true } : x,
      ),
    };
    r = resoudre(c);
  }
  return { circuit: c, resultat: r, evenements: tous };
}
