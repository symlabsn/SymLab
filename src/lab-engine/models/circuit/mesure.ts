/**
 * Measurement and Observation Engine (circuits) — ce que l'élève relève : les écrans des
 * multimètres, tels qu'ils s'affichent (valeurs arrondies au calibre), et, quand un voltmètre
 * est aux bornes d'un dipôle et qu'un ampèremètre mesure le courant qui le traverse, le
 * couple (U ; I) de ce dipôle, prêt pour la caractéristique.
 */
import type { Circuit, ModeMultimetre } from './modele';
import type { Resultat } from './solveur';
import { dipoleMesure } from './topologie';

export interface LectureMesure {
  appareil: string;
  etiquette: string;
  mode: ModeMultimetre;
  texte: string;
  unite: string;
  lue: number | null;
}

export interface MesureCircuit {
  lectures: LectureMesure[];
  dipole: { id: string; etiquette: string; type: string; R?: number; cache?: boolean } | null;
  U: number | null;
  I: number | null;
  E: number | null;
}

export function mesurer(circuit: Circuit, r: Resultat): MesureCircuit {
  const multimetres = circuit.composants.filter((c) => c.type === 'multimetre' && (c.mode ?? 'OFF') !== 'OFF');
  const lectures = multimetres.map((m) => {
    const l = r.lectures[m.id];
    return { appareil: m.id, etiquette: m.etiquette, mode: l.mode, texte: l.texte, unite: l.unite, lue: l.lue };
  });
  const gen = circuit.composants.find((c) => c.type === 'generateur');
  const base: MesureCircuit = { lectures, dipole: null, U: null, I: null, E: gen ? (gen.E ?? 0) : null };
  for (const v of multimetres.filter((m) => r.lectures[m.id].mode === 'V' && r.lectures[m.id].lue !== null)) {
    const d = dipoleMesure(circuit, v.id);
    const dip = circuit.composants.find((c) => c.id === d);
    if (!dip || (dip.type !== 'resistor' && dip.type !== 'lampe')) continue;
    const iVraie = Math.abs(r.dipoles[dip.id].I);
    const amp = multimetres.find((m) => {
      const l = r.lectures[m.id];
      return l.mode === 'A' && l.lue !== null && l.vraie !== null && Math.abs(Math.abs(l.vraie) - iVraie) <= Math.max(2e-6, 2e-3 * iVraie);
    });
    if (!amp) continue;
    return {
      ...base,
      dipole: { id: dip.id, etiquette: dip.etiquette, type: dip.type, R: dip.R, cache: dip.cache },
      U: r.lectures[v.id].lue,
      I: r.lectures[amp.id].lue,
    };
  }
  return base;
}
