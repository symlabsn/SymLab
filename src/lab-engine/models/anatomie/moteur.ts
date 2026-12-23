/** Moteur « anatomie animale » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_ANATOMIE, animal, frequence, parMinute, partie, type Atelier, type Etat, type IdAnimal } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatAnatomie {
  animal: IdAnimal;
  etat: Etat;
  /** Fréquence cardiaque du modèle (sert à animer le cœur ; l'élève, lui, la mesure). */
  bpm: number;
  comptable: boolean;
  duree: number | null;
  battements: number | null;
  parMinute: number | null;
  diagnostics: Diagnostic[];
}
export interface MesureAnatomie {
  animal: IdAnimal;
  nom: string;
  groupe: string;
  etat: Etat;
  duree: number | null;
  battements: number | null;
  parMinute: number | null;
  partie: string | null;
  texte: string;
}

export function resoudreAnatomie(s: Atelier): ResultatAnatomie {
  const a = animal(s.animal);
  const f = frequence(a, s.etat);
  const c = s.comptage && s.comptage.animal === a.id && s.comptage.etat === s.etat && s.comptage.duree === s.duree ? s.comptage : null;
  const diagnostics: Diagnostic[] = [];
  if (f == null) diagnostics.push({ code: 'sans-valeur', niveau: 'info', message: `Aucune mesure fiable n’est publiée pour ${a.article} en mouvement : compte ses battements au repos.`, composants: ['stethoscope'] });
  else if (s.couche === 'entier' && !s.selection) diagnostics.push({ code: 'toucher', niveau: 'info', message: 'Touche une partie du corps pour lire sa fiche, puis change de couche pour regarder à l’intérieur.', composants: ['calques-anatomie'] });
  return { animal: a.id, etat: s.etat, bpm: f ?? a.coeur.repos, comptable: f != null, duree: c?.duree ?? null, battements: c?.battements ?? null, parMinute: c ? parMinute(c) : null, diagnostics };
}

export const moteurAnatomie: MoteurSimulation<Atelier, ResultatAnatomie, MesureAnatomie> = {
  id: 'anatomie-animale',
  version: VERSION_MODELE_ANATOMIE,
  resoudre: (montage) => ({ montage, resultat: resoudreAnatomie(montage), evenements: [] }),
  mesurer: (s, r) => {
    const a = animal(s.animal);
    const p = partie(s.animal, s.couche, s.selection);
    const quand = s.etat === 'repos' ? 'au repos' : (a.coeur.quand ?? 'en mouvement');
    const texte = r.battements != null ? `${a.nom} ${quand} : ${r.battements} battements en ${r.duree} s, soit ${r.parMinute} par minute` : p ? `${a.nom}, ${p.nom} : ${p.role}` : `${a.nom} : cœur pas encore compté`;
    return { animal: a.id, nom: a.nom, groupe: a.groupe, etat: s.etat, duree: r.duree, battements: r.battements, parMinute: r.parMinute, partie: p?.nom ?? null, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
