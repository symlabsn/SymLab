/** Moteur « circuit simple ». */
import { definirMoteur, fr } from '../../core/atelier';
import { NOMS_NATURE, VERSION_MODELE_ELECTRICITE, bancDe, bienClasses, deviation, lireAmpere, lireVolt, memeFil, natureDe, objetDe, placeDuFil, resoudre, type Elec, type Nature, type Solution } from './modele';

export interface ResultatElec extends Solution {
  nature: Nature;
  ampere: ReturnType<typeof lireAmpere>;
  volt: ReturnType<typeof lireVolt>;
  /** éclat des lampes : 1 pour l'intensité normale */
  eclat: { L1: number; L2: number };
  boussole: number;
  /** partie du circuit où est placé l'ampèremètre */
  placeAmp: string;
  del: boolean;
  /** tours par seconde du moteur, signés */
  moteur: number;
}
export interface MesureElec {
  banc: Elec['banc'];
  nature: Nature;
  ferme: boolean;
  allumees: string[];
  devisse: string[];
  main: boolean;
  classement: Elec['classement'];
  justes: string[];
  sens: Elec['sens'];
  carnet: Elec['carnet'];
  courts: number;
  diagnostic: Elec['diagnostic'];
  branche2: Elec['branche2'];
  I: string;
  U: string;
  texte: string;
}
const eclat = (I: number, nom: number) => {
  const x = Math.abs(I) / nom;
  return x < 0.2 ? 0 : Math.min(1.8, x * x);
};
export const moteurElectricite = definirMoteur<Elec, ResultatElec, MesureElec>({
  id: 'circuit-simple',
  version: VERSION_MODELE_ELECTRICITE,
  calculer(m) {
    const s = resoudre(m);
    const n2 = 4.5 / { identique: 15, autre: 30, mystere: 22.5 }[m.lampe2];
    const sous = m.cables[m.banc].find((f) => memeFil(f, 'Mb', 'Db'));
    return {
      ...s,
      nature: natureDe(m),
      ampere: lireAmpere(m, s),
      volt: lireVolt(m, s),
      eclat: { L1: eclat(s.I.L1 ?? 0, 0.3), L2: eclat(s.I.L2 ?? 0, n2) },
      boussole: m.banc === 'sens' ? deviation(sous ? (sous.a === 'Mb' ? 1 : -1) * s.fils[sous.id] : 0) : 0,
      placeAmp: m.amp.fil ? placeDuFil(m, m.amp.fil) : '',
      del: (s.I.D ?? 0) > 1e-3,
      moteur: ((s.I.M ?? 0) / 0.225) * 3,
    };
  },
  mesurer(m, r) {
    const allumees = [r.eclat.L1 > 0 && 'L1', r.eclat.L2 > 0 && 'L2', r.del && 'DEL'].filter(Boolean) as string[];
    const I = r.ampere ? (r.ampere.depasse ? 'dépassement' : `${r.ampere.texte} ${r.ampere.unite}`) : '—';
    const U = r.volt ? `${r.volt.texte} V` : '—';
    const objet = objetDe(m.objet);
    return {
      banc: m.banc,
      nature: r.nature,
      ferme: m.ferme,
      allumees,
      devisse: m.devisse,
      main: m.main.includes(m.banc),
      classement: m.classement,
      justes: bienClasses(m.classement),
      sens: m.sens,
      carnet: m.carnet,
      courts: m.courts,
      diagnostic: m.diagnostic,
      branche2: m.branche2,
      I,
      U,
      texte: `${bancDe(m.banc).nom}, ${NOMS_NATURE[r.nature]}, interrupteur ${m.ferme ? 'fermé' : 'ouvert'}${m.banc === 'essai' && objet ? `, ${objet.nom}` : ''} : pile ${fr(r.Ipile, 2)} A`,
    };
  },
});
