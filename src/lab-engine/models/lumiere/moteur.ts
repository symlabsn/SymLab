/** Moteur « sources et récepteurs de lumière ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_LUMIERE, balleVue, bienClasses, eclairement, effetsJustes, objetDe, objetVisible, recepteurDe, reponse, type Lumiere } from './modele';

export interface ResultatLumiere {
  visible: boolean;
  vue: boolean;
  /** éclairement du récepteur (lx) et réponse */
  E: number;
  v: number;
  texteV: string;
}
export interface MesureLumiere {
  poste: Lumiere['poste'];
  testes: string[];
  justes: string[];
  erreurs: number;
  essais: Lumiere['essais'];
  sens: Lumiere['sens'];
  effets: string[];
  notes: Lumiere['notes'];
  plafond: boolean;
  visee: Lumiere['visee'];
  carton: Lumiere['carton'];
  vue: boolean;
  recepteur: string;
  d: number;
  E: number;
  allumeLampadaire: boolean;
  texte: string;
}
export function texteReponse(id: Lumiere['recepteur'], v: number): string {
  const r = recepteurDe(id);
  if (id === 'lampadaire') return v ? 'allumé' : 'éteint';
  return `${v.toFixed(r.dec).replace('.', ',')}${r.unite ? ` ${r.unite}` : ' bulles/min'}`;
}
export const moteurLumiere = definirMoteur<Lumiere, ResultatLumiere, MesureLumiere>({
  id: 'sources-lumiere',
  version: VERSION_MODELE_LUMIERE,
  calculer(m) {
    const E = eclairement(m);
    const v = reponse(m.recepteur, E);
    return { visible: objetVisible(m), vue: balleVue(m), E, v, texteV: texteReponse(m.recepteur, v) };
  },
  mesurer(m, r) {
    const o = objetDe(m.objet);
    const texte =
      m.poste === 'noir'
        ? `${o ? o.nom : 'aucun objet'}, plafonnier ${m.plafond ? 'allumé' : 'éteint'} : ${o ? (r.visible ? 'visible' : 'invisible') : '—'}`
        : m.poste === 'oeil'
          ? `balle ${r.vue ? 'vue' : 'non vue'} par l’œil`
          : `${recepteurDe(m.recepteur).nom} à ${m.d} cm, ${fr(r.E, 0)} lx : ${r.texteV}`;
    return {
      poste: m.poste,
      testes: m.testes,
      justes: bienClasses(m.classement),
      erreurs: m.erreurs,
      essais: m.essais,
      sens: m.sens,
      effets: effetsJustes(m.effets),
      notes: m.notes,
      plafond: m.plafond,
      visee: m.visee,
      carton: m.carton,
      vue: r.vue,
      recepteur: m.recepteur,
      d: m.d,
      E: r.E,
      allumeLampadaire: m.recepteur === 'lampadaire' && r.v === 1,
      texte,
    };
  },
});
