/** Moteur « carreaux algébriques ». */
import { definirMoteur, fr } from '../../core/atelier';
import { LOTS, VERSION_MODELE_TUILES, aireProduit, aireSomme, binome, compter, developpement, manque, pieces, produitEcrit, range, trinome, type Chantier, type Piece, type Reponse, type Scene } from './modele';

export interface ResultatTuiles {
  pieces: Piece[];
  compte: { x2: number; x: number; '1': number };
  produit: string;
  somme: string;
  aireProduit: number;
  aireSomme: number;
  manque: number;
}
export interface MesureTuiles {
  scene: Scene;
  x: number;
  produit: string;
  somme: string;
  aireProduit: number;
  aireSomme: number;
  reponse: Reponse | null;
  range: boolean;
  coupe: boolean;
  n: number;
  texte: string;
}
function ecritures(m: Chantier): [string, string] {
  if (m.scene === 'factoriser') {
    const [p, q] = LOTS[m.lot];
    return [`(${binome(1, m.rangees)})(${binome(1, p - m.rangees)})`, trinome(1, p, q)];
  }
  if (m.scene === 'difference') return [`(${binome(1, m.n)})(${binome(1, -m.n)})`, `x² − ${m.n * m.n}`];
  const { A, B, C } = developpement(m);
  return [produitEcrit(m), trinome(A, B, C)];
}
export const moteurTuiles = definirMoteur<Chantier, ResultatTuiles, MesureTuiles>({
  id: 'carreaux-algebriques',
  version: VERSION_MODELE_TUILES,
  calculer: (m) => {
    const l = pieces(m);
    const [produit, somme] = ecritures(m);
    return { pieces: l, compte: compter(l), produit, somme, aireProduit: aireProduit(m), aireSomme: aireSomme(m), manque: manque(m) };
  },
  mesurer: (m, r) => ({
    scene: m.scene,
    x: m.x,
    produit: r.produit,
    somme: r.somme,
    aireProduit: r.aireProduit,
    aireSomme: r.aireSomme,
    reponse: m.reponse,
    range: range(m),
    coupe: m.coupe,
    n: m.n,
    texte: `x = ${fr(m.x)} : ${r.produit} vaut ${fr(r.aireProduit)} ; ${r.somme} vaut ${fr(r.aireSomme)}`,
  }),
});
