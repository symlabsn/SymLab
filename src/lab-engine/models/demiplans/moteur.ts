import { definirMoteur } from '../../core/atelier';
import { BESOIN, EAU, PLACES, VERSION_MODELE_DEMIPLANS, complet, contraintes, permis, recette, regleDe, valeur, verifie, type Contrainte, type Jardin } from './modele';

const terme = (k: number, l: string, premier: boolean) => (k === 0 ? '' : `${k < 0 ? (premier ? '−' : ' − ') : premier ? '' : ' + '}${Math.abs(k) === 1 ? '' : Math.abs(k)}${l}`);
export const ecrireContrainte = ({ a, b, rel, c }: Contrainte) => {
  const u = terme(a, 'x', true);
  return `${u}${terme(b, 'y', !u)} ${rel} ${c}`;
};
export const ecrireFrontiere = (c: Contrainte) => ecrireContrainte(c).replace(/[≤<≥>]/, '=');
export const ecrireRegle = (m: { regle: string }) => contraintes(m).map(ecrireContrainte).join(' et ');
/** « 3 × 2 + 2 × 3 = 12 » */
export const ecrireCalcul = (c: Contrainte, x: number, y: number) => {
  const t: string[] = [];
  if (c.a) t.push(c.a === 1 ? `${x}` : `${c.a} × ${x}`);
  if (c.b) t.push(Math.abs(c.b) === 1 ? `${y}` : `${Math.abs(c.b)} × ${y}`);
  const g = t.join(c.b < 0 ? ' − ' : ' + ');
  const v = valeur(c, x, y);
  return `${g}${t.length > 1 || c.a !== 1 ? ` = ${v < 0 ? `−${-v}` : v}` : ''}`;
};
export interface ResultatDemiplans {
  verifies: boolean[];
  permis: boolean;
  eau: number;
  reste: number;
  libres: number;
  recette: number;
  complet: boolean;
}
export interface MesureDemiplans {
  regle: string;
  systeme: string;
  x: number;
  y: number;
  eau: number;
  permis: boolean;
  recette: number;
  complet: boolean;
  texte: string;
}
export const moteurDemiplans = definirMoteur<Jardin, ResultatDemiplans, MesureDemiplans>({
  id: 'jardin-contraintes',
  version: VERSION_MODELE_DEMIPLANS,
  calculer(m) {
    const eau = BESOIN.x * m.x + BESOIN.y * m.y;
    return { verifies: contraintes(m).map((c) => verifie(c, m.x, m.y)), permis: permis(m), eau, reste: EAU - eau, libres: PLACES - m.x - m.y, recette: recette(m.x, m.y), complet: complet(m) };
  },
  mesurer(m, r) {
    const systeme = ecrireRegle(m);
    return { regle: m.regle, systeme, x: m.x, y: m.y, eau: r.eau, permis: r.permis, recette: r.recette, complet: r.complet, texte: `${regleDe(m.regle).titre} (${systeme}) : le couple (${m.x} ; ${m.y}) ${r.permis ? 'convient' : 'ne convient pas'}` };
  },
});
