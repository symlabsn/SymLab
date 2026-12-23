/** Moteur « régimes alimentaires » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { INFO, INFO_ALIMENT, PISTE, VERSION_MODELE_REGIMES, estDeroule, lignesJustes, rapport, taille, verdict, type Aliment, type Animal, type Mouvement, type Poste, type Regimes, type Verdict } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatRegimes {
  taille: number | null;
  verdict: Verdict;
  diagnostics: Diagnostic[];
}
export interface MesureRegimes {
  poste: Poste;
  animal: Animal;
  aliment: Aliment | null;
  mouvement: Mouvement | null;
  coups: number;
  taille: number | null;
  verdict: Verdict;
  /** Intestins entièrement déroulés au moment de la mesure. */
  intestins: { animal: Animal; intestin: number; corps: number; rapport: number }[];
  lignes: number;
  texte: string;
}

export const resoudreRegimes = (r: Regimes): ResultatRegimes => ({
  taille: r.aliment ? taille(r.animal, r.aliment, r.mouvement, r.coups) : null,
  verdict: verdict(r),
  diagnostics: [],
});

export const moteurRegimes: MoteurSimulation<Regimes, ResultatRegimes, MesureRegimes> = {
  id: 'regimes-alimentaires',
  version: VERSION_MODELE_REGIMES,
  resoudre: (montage) => ({ montage, resultat: resoudreRegimes(montage), evenements: [] }),
  mesurer: (r, res) => {
    const intestins = PISTE.filter((a) => estDeroule(r, a)).map((a) => ({ animal: a, intestin: INFO[a].intestin!, corps: INFO[a].corps, rapport: rapport(a)! }));
    const i = INFO[r.animal];
    const texte =
      r.poste === 'piste'
        ? intestins.length
          ? `${intestins.length} intestin(s) mesuré(s)`
          : 'aucun intestin déroulé'
        : r.poste === 'digestion'
          ? `${i.nom} : ${i.digestion[r.etape].nom}`
          : r.aliment
            ? `${i.nom}, ${INFO_ALIMENT[r.aliment].nom.toLowerCase()} : ${res.taille === null ? (res.verdict === 'adapte' ? 'aspiré' : 'impossible') : `morceaux de ${String(res.taille).replace('.', ',')} mm après ${r.coups} coups`}`
            : `${i.nom} : aucun aliment essayé`;
    return { poste: r.poste, animal: r.animal, aliment: r.aliment, mouvement: r.mouvement, coups: r.coups, taille: res.taille, verdict: res.verdict, intestins, lignes: lignesJustes(r), texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
