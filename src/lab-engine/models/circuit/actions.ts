/**
 * Instrument Interaction Engine (circuits) — manipulations possibles, sous forme de fonctions
 * pures : chaque geste de l'élève (en 3D comme en 2D) produit un nouveau circuit, qui est
 * ensuite résolu. Aucune manipulation ne change seulement l'image.
 */
import {
  GENERATEUR,
  MULTIMETRE,
  RESISTANCES,
  calibreValide,
  type Circuit,
  type Composant,
  type CouleurFil,
  type ModeMultimetre,
  type RefBorne,
  type TypeComposant,
} from './modele';

/** Dimensions utiles de la paillasse (décimètres) : les composants restent dessus. */
export const PAILLASSE = { xmax: 3.7, zmax: 2.3 };

const PREFIXES: Record<TypeComposant, string> = { generateur: 'G', pile: 'P', resistor: 'R', lampe: 'L', interrupteur: 'K', multimetre: 'M' };

function prochainNumero(circuit: Circuit, type: TypeComposant): number {
  const pref = PREFIXES[type];
  const pris = new Set(circuit.composants.filter((c) => c.type === type).map((c) => c.etiquette));
  let n = 1;
  while (pris.has(`${pref}${n}`) || circuit.composants.some((c) => c.id === `${pref}${n}`)) n += 1;
  return n;
}

/** Emplacement libre de la paillasse, le plus près du centre. */
export function placeLibre(circuit: Circuit): { x: number; z: number } {
  const candidats: { x: number; z: number }[] = [];
  for (const z of [0, -1.1, 1.1, -2, 2]) for (const x of [0, -1.3, 1.3, -2.6, 2.6, -3.5, 3.5]) candidats.push({ x, z });
  return candidats.find((p) => circuit.composants.every((c) => Math.hypot(c.x - p.x, c.z - p.z) > 1.05)) ?? { x: 0, z: 0 };
}

const DEFAUTS: Record<TypeComposant, Partial<Composant>> = {
  generateur: { E: 6 },
  pile: {},
  resistor: { R: 100 },
  lampe: { grillee: false },
  interrupteur: { ferme: false },
  multimetre: { mode: 'V', calibre: MULTIMETRE.calibreDepart.V, fusibleFondu: false },
};

export function ajouter(circuit: Circuit, type: TypeComposant, init: Partial<Composant> = {}): { circuit: Circuit; id: string } {
  const n = prochainNumero(circuit, type);
  const id = init.id ?? `${PREFIXES[type]}${n}`;
  const place = init.x !== undefined && init.z !== undefined ? { x: init.x, z: init.z } : placeLibre(circuit);
  const c: Composant = { id, type, etiquette: `${PREFIXES[type]}${n}`, rot: 0, ...DEFAUTS[type], ...init, ...place };
  return { circuit: { ...circuit, composants: [...circuit.composants, c] }, id };
}

const borner = (v: number, m: number) => Math.max(-m, Math.min(m, v));

export function deplacer(circuit: Circuit, id: string, x: number, z: number): Circuit {
  return {
    ...circuit,
    composants: circuit.composants.map((c) => (c.id === id ? { ...c, x: borner(x, PAILLASSE.xmax), z: borner(z, PAILLASSE.zmax) } : c)),
  };
}

export function pivoter(circuit: Circuit, id: string, pas = Math.PI / 4): Circuit {
  return { ...circuit, composants: circuit.composants.map((c) => (c.id === id ? { ...c, rot: (c.rot + pas) % (2 * Math.PI) } : c)) };
}

/** Supprime un composant (et les fils branchés dessus) ou un fil. */
export function supprimer(circuit: Circuit, id: string): Circuit {
  if (circuit.fils.some((f) => f.id === id)) return { ...circuit, fils: circuit.fils.filter((f) => f.id !== id) };
  return {
    composants: circuit.composants.filter((c) => c.id !== id),
    fils: circuit.fils.filter((f) => f.de.c !== id && f.a.c !== id),
  };
}

const memeBorne = (a: RefBorne, b: RefBorne) => a.c === b.c && a.b === b.b;

/** Relie deux bornes par un fil (refusé si c'est la même borne ou si ce fil existe déjà). */
export function relier(circuit: Circuit, de: RefBorne, a: RefBorne, couleur: CouleurFil): { circuit: Circuit; id: string | null } {
  if (memeBorne(de, a)) return { circuit, id: null };
  if (circuit.fils.some((f) => (memeBorne(f.de, de) && memeBorne(f.a, a)) || (memeBorne(f.de, a) && memeBorne(f.a, de)))) return { circuit, id: null };
  let n = circuit.fils.length + 1;
  while (circuit.fils.some((f) => f.id === `F${n}`)) n += 1;
  const id = `F${n}`;
  return { circuit: { ...circuit, fils: [...circuit.fils, { id, de, a, couleur }] }, id };
}

export function basculer(circuit: Circuit, id: string): Circuit {
  return { ...circuit, composants: circuit.composants.map((c) => (c.id === id && c.type === 'interrupteur' ? { ...c, ferme: !c.ferme } : c)) };
}

export interface Reglage {
  E?: number;
  R?: number;
  mode?: ModeMultimetre;
  calibre?: number;
}

/** Réglages permis : tension du générateur (0 à 12 V), valeur normalisée, fonction et calibre. */
export function regler(circuit: Circuit, id: string, r: Reglage): Circuit {
  return {
    ...circuit,
    composants: circuit.composants.map((c) => {
      if (c.id !== id) return c;
      const n = { ...c };
      if (r.E !== undefined && c.type === 'generateur' && !c.verrouille) {
        n.E = Math.round(Math.max(GENERATEUR.Emin, Math.min(GENERATEUR.Emax, r.E)) / GENERATEUR.pas) * GENERATEUR.pas;
        n.E = Math.round(n.E * 10) / 10;
      }
      if (r.R !== undefined && c.type === 'resistor' && !c.cache && RESISTANCES.includes(r.R)) n.R = r.R;
      if (c.type === 'multimetre' && (r.mode !== undefined || r.calibre !== undefined)) {
        const mode = r.mode ?? c.mode ?? 'OFF';
        n.mode = mode;
        n.calibre = mode === 'OFF' ? 0 : calibreValide(mode, r.mode !== undefined && r.mode !== c.mode ? r.calibre : (r.calibre ?? c.calibre));
      }
      return n;
    }),
  };
}

export function remplacerLampe(circuit: Circuit, id: string): Circuit {
  return { ...circuit, composants: circuit.composants.map((c) => (c.id === id ? { ...c, grillee: false } : c)) };
}

export function remplacerFusible(circuit: Circuit, id: string): Circuit {
  return { ...circuit, composants: circuit.composants.map((c) => (c.id === id ? { ...c, fusibleFondu: false } : c)) };
}
