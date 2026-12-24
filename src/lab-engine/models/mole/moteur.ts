/** Moteur « mole et grandeurs molaires ». */
import { definirMoteur, fr } from '../../core/atelier';
import { AVOGADRO, GRAIN, VERSION_MODELE_MOLE, corpsDe, deCorps, densite, ecrire, gazDe, molaire, quantite, volumeMolaire, type Mole } from './modele';

export interface ResultatMole {
  masseGrains: number;
  M: number;
  n: number;
  N: number;
  /** gaz : masse (g), volume molaire (L/mol), volume (L), densité */
  mGaz: number;
  Vm: number;
  V: number;
  d: number;
}
export type MesureMole = Mole & ResultatMole & { texte: string };
export const moteurMole = definirMoteur<Mole, ResultatMole, MesureMole>({
  id: 'mole',
  version: VERSION_MODELE_MOLE,
  calculer(m) {
    const n = quantite(m);
    const f = gazDe(m.gaz).f;
    const Vm = volumeMolaire(m.T);
    return { masseGrains: m.grains * GRAIN, M: molaire(corpsDe(m.corps).f), n, N: n * AVOGADRO, mGaz: m.n * molaire(f), Vm, V: m.n * Vm, d: densite(f) };
  },
  mesurer(m, r) {
    const texte = {
      riz: `${m.grains} grains : ${fr(r.masseGrains, 2)} g`,
      balance: `${fr(m.m, 1)} g ${deCorps(m.corps)} (${ecrire(corpsDe(m.corps).f)})`,
      gaz: `${fr(m.n, 2)} mol de ${gazDe(m.gaz).nom} à ${fr(m.T, 0)} °C : ${fr(r.V, 1)} L, ${fr(r.mGaz, 1)} g`,
    }[m.poste];
    return { ...m, masseGrains: r.masseGrains, M: r.M, n: m.poste === 'gaz' ? m.n : r.n, N: r.N, mGaz: r.mGaz, Vm: r.Vm, V: r.V, d: r.d, texte };
  },
});
