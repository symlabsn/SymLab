/** Moteur « genèse d'un sol » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { ANNEES_MAX, HORIZONS, INSTANTS, MASSE_FEUILLES, SACS, TEMOIN, VERSION_MODELE_GENESE, alteration, ans, cultiver, ecarts, former, masseRestante, tableauJuste, type Agent, type Champ, type Facteur, type Genese, type IdHorizon, type IdSac, type Milieu, type Poste, type Pratique, type Roche, type Sol } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatGenese {
  roche: Roche;
  sacs: Record<IdSac, number>;
  temoin: Sol;
  essai: Sol;
  champ: Champ;
  champNu: Champ;
  diagnostics: Diagnostic[];
}
export interface MesureGenese {
  poste: Poste;
  agents: Agent[];
  ansRoche: number;
  roche: Roche;
  semaines: number;
  humidite: number;
  sacs: Record<IdSac, number>;
  ans: number;
  temoin: { epaisseur: number; humus: number };
  essai: { epaisseur: number; humus: number; erode: number };
  horizons: IdHorizon[];
  milieu: Milieu;
  ecarts: Exclude<Facteur, 'duree'>[];
  vus: IdHorizon[];
  pratiques: Pratique[];
  annees: number;
  champ: Champ;
  champNu: Champ;
  tableauJuste: boolean;
  texte: string;
}
const arrondi = (x: number) => Math.round(x * 10) / 10;
const fr = (x: number) => x.toLocaleString('fr-FR');
export const resoudreGenese = (g: Genese): ResultatGenese => ({
  roche: alteration(g.agents, g.ansRoche),
  sacs: Object.fromEntries(SACS.map((s) => [s.id, masseRestante(s, g.semaines, g.humidite)])) as Record<IdSac, number>,
  temoin: former(TEMOIN, ans(g)),
  essai: former(g.milieu, ans(g)),
  champ: cultiver(g.pratiques, g.annees),
  champNu: cultiver([], g.annees),
  diagnostics: [],
});
const champArrondi = (c: Champ): Champ => ({ epaisseur: arrondi(c.epaisseur), humus: arrondi(c.humus), perdu: arrondi(c.perdu), siecles: Math.round(c.siecles) });
export const moteurGenese: MoteurSimulation<Genese, ResultatGenese, MesureGenese> = {
  id: 'genese-sol',
  version: VERSION_MODELE_GENESE,
  resoudre: (montage) => ({ montage, resultat: resoudreGenese(montage), evenements: [] }),
  mesurer: (g, r) => {
    const a = ans(g);
    const texte = {
      roche: `Roche après ${fr(g.ansRoche)} ans : ${Math.round(r.roche.blocs)} % de blocs, ${Math.round(r.roche.sable)} % de sable, ${Math.round(r.roche.argile)} % d’argile`,
      litiere: `Semaine ${g.semaines}, terre à ${g.humidite} % d’eau : ${SACS.map((s) => `${fr(arrondi(r.sacs[s.id]))} g`).join(', ')} de feuilles sur ${MASSE_FEUILLES} g`,
      temps: `Après ${fr(a)} ans : ${Math.round(r.temoin.epaisseur)} cm de sol, ${r.temoin.couches.length} couches`,
      facteurs: `Après ${fr(a)} ans : témoin ${Math.round(r.temoin.epaisseur)} cm, essai ${Math.round(r.essai.epaisseur)} cm`,
      proteger: `Champ après ${g.annees} ans : ${fr(arrondi(r.champ.perdu))} cm de terre perdus, humus ${fr(arrondi(r.champ.humus))} %`,
    }[g.poste];
    return {
      poste: g.poste,
      agents: g.agents,
      ansRoche: g.ansRoche,
      roche: { blocs: arrondi(r.roche.blocs), sable: arrondi(r.roche.sable), argile: arrondi(r.roche.argile), fissures: arrondi(r.roche.fissures) },
      semaines: g.semaines,
      humidite: g.humidite,
      sacs: Object.fromEntries(SACS.map((s) => [s.id, arrondi(r.sacs[s.id])])) as Record<IdSac, number>,
      ans: a,
      temoin: { epaisseur: arrondi(r.temoin.epaisseur), humus: arrondi(r.temoin.humus) },
      essai: { epaisseur: arrondi(r.essai.epaisseur), humus: arrondi(r.essai.humus), erode: arrondi(r.essai.erode) },
      horizons: (g.poste === 'facteurs' ? r.essai : r.temoin).couches.map((c) => c.id),
      milieu: g.milieu,
      ecarts: ecarts(g.milieu),
      vus: g.vus,
      pratiques: g.pratiques,
      annees: g.annees,
      champ: champArrondi(r.champ),
      champNu: champArrondi(r.champNu),
      tableauJuste: tableauJuste(g),
      texte,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
export { ANNEES_MAX, HORIZONS, INSTANTS };
