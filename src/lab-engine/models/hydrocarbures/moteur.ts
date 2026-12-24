/** Moteur « hydrocarbures ». */
import { definirMoteur, fr } from '../../core/atelier';
import { GAZ, INFLAMMABLE, combustion, cuisine, molecule, type Hydrocarbures } from './modele';

export interface MesureHydrocarbures {
  poste: string;
  nom: string;
  formule: string;
  famille: string;
  n: number;
  complete: boolean;
  masse: number;
  densite: number;
  etat: string;
  gaz: string;
  air: number;
  duree: number;
  co2: number;
  eau: number;
  co: number;
  suie: number;
  sol: number;
  plafond: number;
  fuite: boolean;
  ouvert: boolean;
  sur: boolean;
  explose: boolean;
  texte: string;
}
const calculer = (m: Hydrocarbures) => {
  const mol = molecule(m);
  const b = combustion(m.gaz, m.air, m.tB);
  const c = cuisine(m);
  return { molecule: mol, combustion: b, cuisine: c, message: message(m, mol, b, c) };
};
export type ResultatHydrocarbures = ReturnType<typeof calculer>;
const maj = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function message(m: Hydrocarbures, x: ReturnType<typeof molecule>, b: ReturnType<typeof combustion>, c: ReturnType<typeof cuisine>): string {
  if (m.poste === 'molecule') {
    if (!x.complete) return `${m.nC === 1 ? 'Un carbone' : `${m.nC} carbones`} : il reste ${x.libres} liaison${x.libres > 1 ? 's' : ''} libre${x.libres > 1 ? 's' : ''}. Chaque carbone doit avoir quatre liaisons.`;
    if (m.geste === 'bulle' && x.etat === 'gaz') return x.densite < 1 ? `La bulle monte : d = ${fr(x.densite)}, le gaz est ${x.densite > 0.9 ? 'un peu ' : ''}moins dense que l’air.` : `La bulle descend : d = ${fr(x.densite)}, le gaz est plus dense que l’air.`;
    return `${maj(x.nom)}${x.usuel ? ` (${x.usuel})` : ''}, ${x.formule} : c’est un ${x.famille}, ${x.etat} à 25 °C.`;
  }
  if (m.poste === 'combustion') {
    const g = GAZ[m.gaz].nom;
    if (!m.allume) return `${g} : règle l’arrivée d’air, puis allume le bec.`;
    const flamme = b.complete ? 'flamme bleue, combustion complète' : b.parMole.suie > 0 ? 'flamme jaune, de la suie noircit l’entonnoir' : 'flamme jaune, du monoxyde de carbone se forme';
    if (!m.tB) return `${g} : ${flamme}. Laisse brûler quelques minutes.`;
    return `${g}, ${m.tB} min : ${flamme}. ${b.sulfateBleu ? 'Le sulfate bleuit : il y a de l’eau. ' : ''}${b.trouble > 0.05 ? 'L’eau de chaux se trouble : CO₂.' : b.co > 0 ? 'Le détecteur sonne : CO.' : 'L’eau de chaux reste claire.'}`;
  }
  const g = INFLAMMABLE[m.gazK];
  if (m.explose) return `Explosion : une étincelle d’interrupteur a enflammé le mélange d’air et de ${g.nom.toLowerCase()}. Recommence la scène autrement.`;
  if (c.sur) return m.tK ? 'La cuisine est sûre : fuite réparée, gaz évacué.' : '';
  if (m.savon) return c.fuite ? 'L’eau savonneuse fait des bulles : le tuyau est fendu, c’est là que le gaz fuit.' : m.tuyau === 'use' ? 'Pas de bulles : le robinet est fermé, le gaz n’arrive plus. Le tuyau reste à changer.' : 'Pas de bulles : le tuyau neuf ne fuit pas.';
  if (c.dangereux) return `Danger : ${fr(c.couche, 1)} % de ${g.nom.toLowerCase()} ${g.zone === 'sol' ? 'au ras du sol' : 'sous le plafond'}. Une étincelle suffirait.`;
  if (c.riche) return `Il y a ${fr(c.couche, 1)} % de gaz ${g.zone === 'sol' ? 'au sol' : 'au plafond'} : trop pour brûler ici, mais le bord de la nappe est explosif.`;
  if (c.fuite) return `Ça sent le gaz : ${fr(c.couche, 1)} % ${g.zone === 'sol' ? 'au sol' : 'au plafond'}, et la fuite continue.`;
  return c.couche >= g.bas / 10 ? `La fuite est arrêtée. Il reste ${fr(c.couche, 1)} % de gaz ${g.zone === 'sol' ? 'au sol' : 'au plafond'} : aère encore.` : `Le gaz est évacué.${m.tuyau === 'use' ? ' Change le tuyau fendu avant de rouvrir le robinet.' : ''}`;
}
export const moteurHydrocarbures = definirMoteur<Hydrocarbures, ResultatHydrocarbures, MesureHydrocarbures>({
  id: 'hydrocarbures',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const base: MesureHydrocarbures = { poste: m.poste, nom: '', formule: '', famille: '', n: 0, complete: false, masse: 0, densite: 0, etat: '', gaz: '', air: 0, duree: 0, co2: 0, eau: 0, co: 0, suie: 0, sol: 0, plafond: 0, fuite: false, ouvert: false, sur: false, explose: false, texte: '' };
    if (m.poste === 'molecule') {
      const x = r.molecule;
      return { ...base, nom: x.complete ? x.nom : '', formule: x.formule, famille: x.complete ? x.famille : '', n: m.nC, complete: x.complete, masse: x.masse, densite: x.densite, etat: x.etat, texte: x.complete ? `${maj(x.nom)}, ${x.formule}, ${x.famille}, M = ${x.masse} g/mol, d = ${fr(x.densite)}, ${x.etat}` : `Molécule inachevée : ${x.formule}, ${x.libres} liaison(s) libre(s)` };
    }
    if (m.poste === 'combustion') {
      const b = r.combustion;
      return { ...base, gaz: m.gaz, nom: GAZ[m.gaz].nom, air: m.air, duree: m.allume ? m.tB : 0, complete: m.allume && b.complete, co2: b.co2, eau: b.eau, co: b.co, suie: b.suie, texte: `${GAZ[m.gaz].nom}, air ${fr(m.air, 1)} L/min, ${m.tB} min : CO₂ ${fr(b.co2)} L, eau ${fr(b.eau)} g, CO ${fr(b.co)} L, suie ${fr(b.suie)} g` };
    }
    const c = r.cuisine;
    return { ...base, gaz: m.gazK, nom: INFLAMMABLE[m.gazK].nom, duree: m.tK, sol: c.sol, plafond: c.plafond, fuite: c.fuite, ouvert: m.porte || m.fenetre, sur: c.sur && m.tK > 0, explose: m.explose, texte: `Cuisine, ${INFLAMMABLE[m.gazK].nom.toLowerCase()}, ${m.tK} min : ${fr(c.sol, 1)} % au sol, ${fr(c.plafond, 1)} % au plafond, ${c.fuite ? 'fuite en cours' : 'pas de fuite'}${m.explose ? ', explosion' : ''}` };
  },
});
