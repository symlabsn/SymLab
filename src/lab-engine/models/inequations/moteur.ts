/** Moteur « inéquations et chargement ». */
import { definirMoteur, fr } from '../../core/atelier';
import { PIROGUE, VERSION_MODELE_INEQUATIONS, ecrireDemi, ecrireIneq, intersection, masseChargee, situation, solutions, vraie, type Chargement, type Commun, type Demi } from './modele';

export interface ResultatInequations {
  textes: string[];
  valeurs: { gauche: number; droite: number; ok: boolean }[];
  solutions: Demi[];
  masse: number;
  surcharge: boolean;
  /** partie commune des poses justes, connue quand toutes le sont */
  commun: Commun | null;
}
export interface MesureInequations {
  sit: string;
  nom: string;
  x: number;
  ok: boolean[];
  poses: string[];
  juste: boolean;
  commun: string | null;
  verdict: Chargement['verdict'];
  verdictJuste: boolean;
  texte: string;
}
export const moteurInequations = definirMoteur<Chargement, ResultatInequations, MesureInequations>({
  id: 'inequations-chargement',
  version: VERSION_MODELE_INEQUATIONS,
  calculer(m) {
    const s = situation(m.sit);
    const masse = masseChargee(m);
    return {
      textes: s.ineqs.map(ecrireIneq),
      valeurs: s.ineqs.map((q) => ({ gauche: q.a * m.x + q.b, droite: q.c * m.x + q.d, ok: vraie(q, m.x) })),
      solutions: s.ineqs.map(solutions),
      masse,
      surcharge: masse > PIROGUE.max,
      commun: m.poses.every((p) => p.juste) ? intersection(m.poses.map((p) => p.demi)) : null,
    };
  },
  mesurer(m, r) {
    const juste = m.poses.every((p) => p.juste === true);
    const poses = m.poses.map((p) => (p.pose ? `${ecrireDemi(p.demi)}${p.juste === null ? '' : p.juste ? ' ✓' : ' ✗'}` : '—'));
    return {
      sit: m.sit,
      nom: situation(m.sit).nom,
      x: m.x,
      ok: r.valeurs.map((v) => v.ok),
      poses,
      juste,
      commun: r.commun?.texte ?? null,
      verdict: m.verdict,
      verdictJuste: !!r.commun && m.verdict === (r.commun.vide ? 'aucun' : 'oui'),
      texte: `x = ${fr(m.x)} : ${r.valeurs.map((v) => (v.ok ? 'vrai' : 'faux')).join(' et ')}${r.commun ? ` ; solutions : ${r.commun.texte}` : ''}`,
    };
  },
});
