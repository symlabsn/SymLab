/** Moteur « respiration animale » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { ANIMAUX, INFO, INFO_CONTENU, INFO_SURFACE, NOM_ORGANE, VERSION_MODELE_RESPIRATION, cleCompte, ficheJuste, lecture, o2Air, o2Dissous, passage, rythmeNote, rythmeRespiratoire, trajetComplet, type Animal, type Contenu, type Lecture, type Organe, type Poste, type ReglageSurface, type Respiration, type Surface } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatRespiration {
  rythme: number;
  o2Eau: number;
  o2Air: number;
  passage: number;
  enceinte: Lecture;
  temoin: Lecture;
  diagnostics: Diagnostic[];
}
export interface MesureRespiration {
  poste: Poste;
  animal: Animal;
  organe: Organe | null;
  /** Animaux dont le trajet est complet et l'organe bien noté. */
  complets: Animal[];
  /** Rythme compté dans les conditions du moment (par minute), s'il est juste. */
  rythme: number | null;
  effort: boolean;
  temperature: number;
  surface: Surface;
  reglage: ReglageSurface;
  passage: number;
  contenu: Contenu;
  minutes: number;
  enceinte: Lecture;
  temoin: Lecture;
  texte: string;
}
export function resoudreRespiration(r: Respiration): ResultatRespiration {
  const min = r.minutes[r.contenu];
  return {
    rythme: rythmeRespiratoire(r.animal, r),
    o2Eau: o2Dissous(r.temperature),
    o2Air: o2Air(r.temperature),
    passage: passage(r.surface, r.reglages[r.surface]),
    enceinte: lecture(r.contenu, min, r.temperature),
    temoin: lecture(r.contenu, min, r.temperature, true),
    diagnostics: [],
  };
}
const fr = (x: number) => String(x).replace('.', ',');
export const moteurRespiration: MoteurSimulation<Respiration, ResultatRespiration, MesureRespiration> = {
  id: 'respiration-animale',
  version: VERSION_MODELE_RESPIRATION,
  resoudre: (montage) => ({ montage, resultat: resoudreRespiration(montage), evenements: [] }),
  mesurer: (r, res) => {
    const complets = ANIMAUX.filter((a) => trajetComplet(r, a) && ficheJuste(r, a));
    const rythme = rythmeNote(r, cleCompte(r));
    const reglage = r.reglages[r.surface];
    const i = INFO_CONTENU[r.contenu];
    const unite = i.milieu === 'air' ? '%' : 'mg/L';
    const organe = r.fiches[r.animal] ?? null;
    const texte = {
      animaux: `${INFO[r.animal].nom} : ${organe ? NOM_ORGANE[organe].toLowerCase() : 'organe à noter'}${rythme ? `, ${rythme} mouvements par minute` : ''}${r.animal === 'tilapia' ? ` à ${r.temperature} °C` : r.effort && r.animal === 'enfant' ? ' après une course' : ''}`,
      surfaces: `${INFO_SURFACE[r.surface].nom}, milieu ${reglage.milieu} : ${res.passage} % du dioxygène maximal`,
      enceinte: `${i.nom}, ${r.minutes[r.contenu]} min : O₂ ${fr(res.enceinte.o2)} ${unite} (témoin ${fr(res.temoin.o2)} ${unite})`,
    }[r.poste];
    return { poste: r.poste, animal: r.animal, organe, complets, rythme, effort: r.effort, temperature: r.temperature, surface: r.surface, reglage, passage: res.passage, contenu: r.contenu, minutes: r.minutes[r.contenu], enceinte: res.enceinte, temoin: res.temoin, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
