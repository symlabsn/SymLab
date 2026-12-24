import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_CALIBRE, classes, cumulEn, cumules, effectifs, lotDe, pesees, tout, type Calibre, type Classe } from './modele';

export const ecrireClasse = ([a, b]: Classe) => `[${a} ; ${b}[`;
export interface ResultatCalibre {
  derniere: number | null;
  effectifs: number[];
  cumules: number[];
  frequences: number[];
  tout: boolean;
  auCurseur: number;
}
export interface MesureCalibre {
  lot: string;
  nom: string;
  amplitude: number;
  n: number;
  modale: string;
  moyenne: number | null;
  mediane: number | null;
  q1: number | null;
  q3: number | null;
  texte: string;
}
export const moteurCalibre = definirMoteur<Calibre, ResultatCalibre, MesureCalibre>({
  id: 'mangues-calibre',
  version: VERSION_MODELE_CALIBRE,
  calculer(m) {
    const p = pesees(m);
    const e = effectifs(m);
    return { derniere: p.at(-1) ?? null, effectifs: e, cumules: cumules(e), frequences: e.map((n) => (p.length ? (100 * n) / p.length : 0)), tout: tout(m), auCurseur: cumulEn(m, m.curseur) };
  },
  mesurer(m) {
    const t = m.trouve;
    const v = (k: string) => t[k] ?? null;
    const modale = t.modale === undefined ? '' : ecrireClasse(classes(m.amplitude)[t.modale]);
    const dit = [modale && `classe modale ${modale}`, t.moyenne && `moyenne ${fr(t.moyenne)} g`, t.mediane && `médiane ${fr(t.mediane)} g`, t.q1 && `Q1 ${fr(t.q1)} g`, t.q3 && `Q3 ${fr(t.q3)} g`].filter(Boolean);
    return { lot: m.lot, nom: lotDe(m).nom, amplitude: m.amplitude, n: m.peses, modale, moyenne: v('moyenne'), mediane: v('mediane'), q1: v('q1'), q3: v('q3'), texte: `${lotDe(m).nom}, ${m.peses} mangues, classes de ${m.amplitude} g${dit.length ? ` : ${dit.join(', ')}` : ''}` };
  },
});
