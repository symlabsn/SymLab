/** Moteur « reproduction animale » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { COUPLES, CELLULES, ESPECES, VERSION_MODELE_REPRODUCTION, bilanJuste, coupleReconnu, cycleComplet, dureeCycle, incubationCriquet, stadeDuJour, structuresVisibles, tailleDuJour, type Espece, type Poste, type Reproduction, type Stade, type Vue } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatReproduction {
  stade: Stade;
  taille: ReturnType<typeof tailleDuJour>;
  visibles: string[];
  cellules: number;
  /** Jour d'éclosion des œufs de criquet, null si le sol est trop froid. */
  eclosion: number | null;
  diagnostics: Diagnostic[];
}
export interface MesureReproduction {
  poste: Poste;
  espece: Espece;
  /** Espèces dont le couple est reconnu, dont le cycle est rangé, dont le bilan est juste. */
  couples: Espece[];
  cycles: Espece[];
  bilans: Espece[];
  jour: number;
  stade: string;
  nomStade: string;
  taille: ReturnType<typeof tailleDuJour>;
  vue: Vue;
  temperature: number;
  sol: number;
  eclosion: number | null;
  designe: 1 | 2 | null;
  cellules: number;
  duree: number;
  erreurs: number;
  texte: string;
}
export function resoudreReproduction(r: Reproduction): ResultatReproduction {
  const d = incubationCriquet(r.sol);
  return { stade: stadeDuJour(r), taille: tailleDuJour(r), visibles: structuresVisibles(r), cellules: CELLULES(r.etapes[r.espece]), eclosion: Number.isFinite(d) ? Math.ceil(d) : null, diagnostics: [] };
}
const NOM: Record<Espece, string> = { poule: 'Poule', vache: 'Vache', criquet: 'Criquet' };
const fr = (x: number) => String(x).replace('.', ',');
export const moteurReproduction: MoteurSimulation<Reproduction, ResultatReproduction, MesureReproduction> = {
  id: 'reproduction-animale',
  version: VERSION_MODELE_REPRODUCTION,
  resoudre: (montage) => ({ montage, resultat: resoudreReproduction(montage), evenements: [] }),
  mesurer: (r, res) => {
    const e = r.espece;
    const couples = ESPECES.filter((x) => coupleReconnu(r, x));
    const texte = {
      couples: couples.includes(e) ? `${NOM[e]} : ${COUPLES[e].noms.male} et ${COUPLES[e].noms.femelle} reconnus` : `${NOM[e]} : couple à reconnaître`,
      fecondation: `${NOM[e]} : ${res.cellules ? (res.cellules === 1 ? 'cellule-œuf formée' : `${res.cellules} cellules`) : 'gamètes séparés'}`,
      developpement: `${NOM[e]}, jour ${r.jours[e]} : ${res.stade.nom.toLowerCase()}${res.taille ? `, ${fr(res.taille.valeur)} ${res.taille.unite}` : ''}`,
      frise: `${NOM[e]} : ${cycleComplet(r, e) ? `cycle rangé, ${dureeCycle(e)} jours environ de la fécondation à l’adulte` : 'cycle à ranger'}`,
    }[r.poste];
    return {
      poste: r.poste,
      espece: e,
      couples,
      cycles: ESPECES.filter((x) => cycleComplet(r, x)),
      bilans: ESPECES.filter((x) => bilanJuste(r, x)),
      jour: r.jours[e],
      stade: res.stade.id,
      nomStade: res.stade.nom,
      taille: res.taille,
      vue: r.vue,
      temperature: r.temperature,
      sol: r.sol,
      eclosion: res.eclosion,
      designe: r.designe,
      cellules: res.cellules,
      duree: dureeCycle(e),
      erreurs: r.erreurs[e],
      texte,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
