import { definirMoteur, fr } from '../../core/atelier';
import { TARIFS, VERSION_MODELE_CHATEAU, coefficient, morceaux, prix, programme, volume, type Chateau, type Morceau } from './modele';

/** Écrit a·x + b sans « 1x », « + 0 » ni « + −3 ». */
export function ecrireAffine(a: number, b: number) {
  const ax = a === 0 ? '' : `${a === 1 ? '' : a === -1 ? '−' : fr(a)}x`;
  if (!ax) return fr(b);
  return b === 0 ? ax : `${ax} ${b < 0 ? '−' : '+'} ${fr(Math.abs(b))}`;
}
export interface ResultatChateau {
  volume: number;
  a: number;
  morceaux: Morceau[];
  prix: number[];
}
export interface MesureChateau {
  mode: string;
  x: number;
  y: number;
  expression: string;
  prixA: number | null;
  prixB: number | null;
  programme: boolean;
  texte: string;
}
export const moteurChateau = definirMoteur<Chateau, ResultatChateau, MesureChateau>({
  id: 'chateau-eau',
  version: VERSION_MODELE_CHATEAU,
  calculer(m) {
    return { volume: volume(m), a: coefficient(m), morceaux: morceaux(m), prix: TARIFS.map((_, i) => prix(i, m.achat)) };
  },
  mesurer(m, r) {
    const tarif = m.mode === 'tarifs';
    const k = r.morceaux.find((p) => m.t <= p.jusqua) ?? r.morceaux[0];
    const expression = tarif ? TARIFS.map((t) => `${t.id} : ${ecrireAffine(t.a, t.b)}`).join(' ; ') : m.mode === 'mystere' ? 'à trouver' : ecrireAffine(k.a, k.b);
    const texte = tarif ? `Pour ${m.achat} m³ : formule A ${fr(r.prix[0])} F, formule B ${fr(r.prix[1])} F` : `À x = ${fr(m.t)} h, V = ${fr(r.volume)} m³ (${m.mode === 'mystere' ? 'expression à trouver' : `V(x) = ${expression}`})`;
    return { mode: m.mode, x: tarif ? m.achat : m.t, y: tarif ? Math.min(...r.prix) : r.volume, expression, prixA: tarif ? r.prix[0] : null, prixB: tarif ? r.prix[1] : null, programme: programme(m).ok, texte };
  },
});
