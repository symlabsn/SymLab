/** Moteur « racine carrée ». */
import { definirMoteur, fr } from '../../core/atelier';
import { PAIRES, VERSION_MODELE_RACINE, airePart, ecartAire, extraire, type Racine } from './modele';

export interface ResultatRacine {
  /** côté (m) et aire (m²) du carré tendu au cordeau */
  cote: number;
  aire: number;
  /** −1 : trop petit, 0 : exact, 1 : trop grand */
  signe: number;
  encadrement: string;
  /** petit carré du partage : aire (m²) et côté (m) */
  part: number;
  partEntiere: boolean;
  paire: [number, number];
  cotes: [number, number];
  somme: number;
  coteGrand: number;
}
export interface MesureRacine {
  poste: string;
  aire: number;
  cote: number;
  bas: number | null;
  haut: number | null;
  n: number;
  ecriture: string;
  texte: string;
}
export const metres = (cm: number | null) => (cm === null ? '…' : fr(cm / 100));
/** Valeur exacte si elle est entière, arrondie au centième sinon. */
export const valeurR = (x: number) => (Math.abs(x - Math.round(x)) < 1e-9 ? `= ${Math.round(x)}` : `≈ ${fr(x)}`);
/** Écriture a√b d'une racine carrée d'entier. */
export function ecrireR(n: number): string {
  const { a, b } = extraire(n);
  return b === 1 ? String(a) : `${a === 1 ? '' : a}√${b}`;
}
export const moteurRacine = definirMoteur<Racine, ResultatRacine, MesureRacine>({
  id: 'racine-carree',
  version: VERSION_MODELE_RACINE,
  calculer(m) {
    const paire = PAIRES[m.paire];
    const part = airePart(m);
    return {
      cote: m.cm / 100,
      aire: (m.cm * m.cm) / 10000,
      signe: Math.sign(ecartAire(m)),
      encadrement: m.bas !== null && m.bas === m.haut ? `√${m.aire} = ${metres(m.bas)}` : `${metres(m.bas)} < √${m.aire} < ${metres(m.haut)}`,
      part,
      partEntiere: Number.isInteger(part),
      paire,
      cotes: [Math.sqrt(paire[0]), Math.sqrt(paire[1])],
      somme: Math.sqrt(paire[0]) + Math.sqrt(paire[1]),
      coteGrand: Math.sqrt(paire[0] + paire[1]),
    };
  },
  mesurer(m, r) {
    const e = m.ecriture ? `${m.ecriture.a === 1 ? '' : m.ecriture.a}√${m.ecriture.b}${m.ecriture.juste ? '' : ' (faux)'}` : '';
    const texte = {
      carre: `carré de ${fr(r.cote)} m : ${fr(r.aire, 4)} m² ; ${r.encadrement}`,
      gazon: m.coupe === 2 ? 'deux carrés de 1 m² donnent un carré de 2 m², de côté √2 m' : 'plaques de gazon à assembler',
      partage: `√${m.aire}, côté coupé en ${m.n}${e ? ` : ${e}` : ''}`,
      somme: `√${r.paire[0]} + √${r.paire[1]} ${valeurR(r.somme)} et √${r.paire[0] + r.paire[1]} ${valeurR(r.coteGrand)}${e ? ` ; somme : ${e}` : ''}`,
    }[m.poste];
    return { poste: m.poste, aire: m.poste === 'somme' ? r.paire[0] + r.paire[1] : m.poste === 'gazon' ? 2 : m.aire, cote: r.cote, bas: m.bas, haut: m.haut, n: m.n, ecriture: e, texte };
  },
});
