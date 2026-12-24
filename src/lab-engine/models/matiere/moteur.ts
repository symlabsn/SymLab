/** Moteur « structure de la matière ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ETAPES, VERSION_MODELE_MATIERE, charge, etatDe, formule, formuleDe, formuleIonique, moleculeDe, natureDe, puissance, type Etat, type Matiere } from './modele';

export interface ResultatMatiere {
  etape: (typeof ETAPES)[number];
  etat: Etat;
  /** pression du gaz par rapport au volume de départ, à température constante */
  pression: number;
  charge: number;
  neutre: boolean;
  formule: string;
  /** états bien décrits, molécules bien classées */
  decrits: Etat[];
  classees: string[];
}
export type MesureMatiere = Matiere & { etat: Etat; neutre: boolean; decrits: Etat[]; classees: string[]; texte: string };
export const moteurMatiere = definirMoteur<Matiere, ResultatMatiere, MesureMatiere>({
  id: 'structure-matiere',
  version: VERSION_MODELE_MATIERE,
  calculer(m) {
    const q = charge(m);
    const mol = moleculeDe(m.assemblee);
    return {
      etape: ETAPES.find((x) => x.e === m.e) as (typeof ETAPES)[number],
      etat: etatDe(m.T),
      pression: 1 / m.V,
      charge: q,
      neutre: q === 0 && m.nc > 0,
      formule: mol ? formuleDe(mol) : formule(m.compte),
      decrits: (Object.keys(m.descriptions) as Etat[]).filter((e) => m.descriptions[e] === e),
      classees: Object.keys(m.classement).filter((id) => {
        const x = moleculeDe(id);
        return x && natureDe(x) === m.classement[id];
      }),
    };
  },
  mesurer(m, r) {
    const texte = {
      zoom: `vue de 3 × ${puissance(m.e)} m : ${r.etape.nom}`,
      etats: `${fr(m.T, 0)} °C : ${r.etat}${r.etat === 'gaz' && m.V < 1 ? `, volume réduit à ${fr(m.V * 100, 0)} %` : ''}`,
      molecules: m.assemblee ? `${moleculeDe(m.assemblee)?.nom} ${r.formule}` : `atomes choisis : ${r.formule || 'aucun'}`,
      ions: r.neutre ? `solide neutre ${formuleIonique(m.cation, m.anion)}, ${m.nc + m.na} ions` : `charge totale ${r.charge > 0 ? '+' : r.charge < 0 ? '−' : ''}${Math.abs(r.charge)}`,
    }[m.poste];
    return { ...m, etat: r.etat, neutre: r.neutre, decrits: r.decrits, classees: r.classees, texte };
  },
});
