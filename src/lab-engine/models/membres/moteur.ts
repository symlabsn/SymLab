/** Moteur « déplacement dans trois milieux » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import {
  COURT_MILIEU,
  VERSION_MODELE_MEMBRES,
  allureDe,
  animal,
  cycles,
  kmh,
  parCycle,
  possible,
  temps,
  texteKmh,
  texteM,
  texteS,
  type Atelier,
  type IdAnimal,
  type Milieu,
} from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatMembres {
  animal: IdAnimal;
  milieu: Milieu;
  natif: boolean;
  possible: boolean;
  raison: string | null;
  allure: string | null;
  /** Vitesse de l'allure (m/s) et en km/h. */
  vitesse: number | null;
  kmh: number | null;
  cadence: number | null;
  distance: number;
  /** Chronométrage terminé : temps (s), cycles comptés, distance par cycle (m). */
  temps: number | null;
  cycles: number | null;
  parCycle: number | null;
  diagnostics: Diagnostic[];
}
export interface MesureMembres {
  animal: IdAnimal;
  nom: string;
  milieu: Milieu;
  natif: boolean;
  possible: boolean;
  allure: string | null;
  nomAllure: string | null;
  distance: number;
  temps: number | null;
  cycles: number | null;
  vitesse: number | null;
  kmh: number | null;
  parCycle: number | null;
  texte: string;
}

export function resoudreMembres(s: Atelier): ResultatMembres {
  const a = animal(s.animal);
  const ok = possible(a, s.milieu);
  const al = allureDe(a, s.milieu, s.allure);
  const e = s.essai;
  const fini = !!e && !!al && e.animal === a.id && e.milieu === s.milieu && e.allure === al.id && e.distance === s.distance;
  const diagnostics: Diagnostic[] = [];
  if (!ok) diagnostics.push({ code: 'impossible', niveau: 'attention', message: a.impossible[s.milieu] ?? 'Déplacement impossible dans ce milieu.', composants: [`modele-${a.id}`] });
  else if (!al) diagnostics.push({ code: 'repos', niveau: 'info', message: 'Choisis une allure : l’animal se met en mouvement ; puis chronomètre-le sur la distance choisie.', composants: ['chronometre-piste'] });
  else if (s.milieu !== a.milieu) diagnostics.push({ code: 'hors-milieu', niveau: 'info', message: `${a.nom} hors de son milieu : il se déplace, mais lentement. Compare avec son allure dans le ${a.milieu === 'terre' ? 'milieu terrestre' : 'milieu aérien'}.`, composants: [`modele-${a.id}`] });
  return {
    animal: a.id,
    milieu: s.milieu,
    natif: s.milieu === a.milieu,
    possible: ok,
    raison: ok ? null : a.impossible[s.milieu] ?? null,
    allure: al?.id ?? null,
    vitesse: al?.vitesse ?? null,
    kmh: al ? kmh(al.vitesse) : null,
    cadence: al?.cadence ?? null,
    distance: s.distance,
    temps: fini && al ? temps(s.distance, al) : null,
    cycles: fini && al ? cycles(s.distance, al) : null,
    parCycle: fini && al ? parCycle(al) : null,
    diagnostics,
  };
}

export const moteurMembres: MoteurSimulation<Atelier, ResultatMembres, MesureMembres> = {
  id: 'membres-animaux',
  version: VERSION_MODELE_MEMBRES,
  resoudre: (montage) => ({ montage, resultat: resoudreMembres(montage), evenements: [] }),
  mesurer: (s, r) => {
    const a = animal(s.animal);
    const al = allureDe(a, s.milieu, s.allure);
    const v = r.temps != null && r.temps > 0 ? Math.round((r.distance / r.temps) * 100) / 100 : null;
    let texte: string;
    if (!r.possible) texte = `${a.nom}, ${COURT_MILIEU[s.milieu].toLowerCase()} : impossible`;
    else if (!al) texte = `${a.nom}, ${COURT_MILIEU[s.milieu].toLowerCase()} : au repos`;
    else if (r.temps == null) texte = `${a.nom}, ${al.nom.toLowerCase()} : pas encore chronométré`;
    else texte = `${a.nom}, ${al.nom.toLowerCase()} : ${texteM(r.distance, 0)} en ${texteS(r.temps)}, soit ${texteKmh(kmh(v ?? 0))}`;
    return {
      animal: a.id,
      nom: a.nom,
      milieu: s.milieu,
      natif: r.natif,
      possible: r.possible,
      allure: al?.id ?? null,
      nomAllure: al?.nom ?? null,
      distance: r.distance,
      temps: r.temps,
      cycles: r.cycles,
      vitesse: v,
      kmh: v != null ? kmh(v) : null,
      parCycle: r.cycles ? Math.round((r.distance / r.cycles) * 100) / 100 : null,
      texte,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
