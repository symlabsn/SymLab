/** Moteur « inventaire d'un milieu » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOM_STATION, VERSION_MODELE_MILIEU, bienClasse, lecture, presents, texteLux, type Milieu, type Station } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatMilieu {
  station: Station;
  temperature: number | null;
  humidite: number | null;
  eclairement: number | null;
  /** Éléments présents, classés (juste ou faux) et bien classés à cette station. */
  presents: number;
  classes: number;
  justes: number;
  diagnostics: Diagnostic[];
}

export interface MesureMilieu {
  station: Station;
  temperature: number | null;
  humidite: number | null;
  eclairement: number | null;
  vivants: number;
  nonVivants: number;
  inventaireComplet: boolean;
  dechets: number;
  texte: string;
}

export function resoudreMilieu(m: Milieu): ResultatMilieu {
  const p = presents(m);
  return {
    station: m.station,
    temperature: lecture(m, 'thermometre-air'),
    humidite: lecture(m, 'hygrometre'),
    eclairement: lecture(m, 'luxmetre'),
    presents: p.length,
    classes: p.filter((e) => m.classement[e.id]).length,
    justes: p.filter((e) => bienClasse(m, e.id)).length,
    diagnostics: [],
  };
}

export const moteurMilieu: MoteurSimulation<Milieu, ResultatMilieu, MesureMilieu> = {
  id: 'inventaire-milieu',
  version: VERSION_MODELE_MILIEU,
  resoudre: (montage) => ({ montage, resultat: resoudreMilieu(montage), evenements: [] }),
  mesurer: (m, r) => {
    const p = presents(m);
    const complet = p.every((e) => bienClasse(m, e.id));
    const vivants = p.filter((e) => e.categorie === 'vivant' && bienClasse(m, e.id)).length;
    const nonVivants = p.filter((e) => e.categorie !== 'vivant' && bienClasse(m, e.id)).length;
    const lect = [r.temperature !== null ? `${r.temperature} °C` : null, r.humidite !== null ? `${r.humidite} % d’humidité` : null, r.eclairement !== null ? texteLux(r.eclairement) : null].filter(Boolean).join(', ');
    return {
      station: m.station,
      temperature: r.temperature,
      humidite: r.humidite,
      eclairement: r.eclairement,
      vivants,
      nonVivants,
      inventaireComplet: complet,
      dechets: p.filter((e) => e.categorie === 'humain').length,
      texte: `${NOM_STATION[m.station]} : ${lect || 'aucun instrument posé'} ; ${vivants} être(s) vivant(s) et ${nonVivants} élément(s) non vivant(s) bien classés${complet ? '' : ' (inventaire incomplet)'}`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
