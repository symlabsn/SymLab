/** Moteur « application linéaire ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ecrire, valeur, type Q } from '../rationnels/fraction';
import { VERSION_MODELE_LINEAIRE, f, posteDe, versQ, type Lineaire, type Point, type Poste, type Reponse } from './modele';

export interface ResultatLineaire {
  poste: Poste;
  y: Q;
  /** quotients y ÷ x des points notés (x ≠ 0) */
  quotients: (Q | null)[];
  formule: string;
}
export interface MesureLineaire {
  poste: string;
  x: string;
  y: string;
  points: Point[];
  coef: Reponse | null;
  image: Reponse | null;
  antecedent: Reponse | null;
  traceJuste: boolean;
  texte: string;
}
export const nombre = (x: Q) => ([1, 2, 4, 5, 8, 10].includes(x.d) ? fr(valeur(x), 3) : ecrire(x));
export const moteurLineaire = definirMoteur<Lineaire, ResultatLineaire, MesureLineaire>({
  id: 'application-lineaire',
  version: VERSION_MODELE_LINEAIRE,
  calculer(m) {
    const poste = posteDe(m.poste);
    return {
      poste,
      y: f(poste, versQ(m.x)),
      quotients: m.points.map((p) => (p.x.n ? { n: p.y.n * p.x.d, d: p.y.d * p.x.n } : null)).map((o) => (o ? versQ(o.n / o.d) : null)),
      formule: m.coef?.juste ? `f(x) = ${nombre(poste.a)}x` : 'f(x) = a × x',
    };
  },
  mesurer: (m, r) => ({
    poste: m.poste,
    x: `${fr(m.x)} ${r.poste.ux}`,
    y: `${nombre(r.y)} ${r.poste.uy}`,
    points: m.points,
    coef: m.coef,
    image: m.image,
    antecedent: m.antecedent,
    traceJuste: m.traceJuste === true,
    texte: `${r.poste.nom} : ${fr(m.x)} ${r.poste.ux} → ${nombre(r.y)} ${r.poste.uy}${m.coef ? ` ; coefficient ${nombre(m.coef.v)}` : ''}`,
  }),
});
