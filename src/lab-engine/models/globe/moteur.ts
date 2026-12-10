/** Moteur « globe terrestre » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_GLOBE, texteCoord, type Globe } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatGlobe {
  /** Coordonnées lues par le curseur, ou null si aucun point n'est visé. */
  lecture: { point: string; lat: number; lon: number; hemisphere: 'Nord' | 'Sud' | 'équateur'; texte: string } | null;
  diagnostics: Diagnostic[];
}

export interface MesureGlobe {
  point: string | null;
  lat: number | null;
  lon: number | null;
  texte: string;
}

export function resoudreGlobe(g: Globe): ResultatGlobe {
  const p = g.points.find((x) => x.id === g.lu) ?? null;
  const diagnostics: Diagnostic[] = [];
  if (p && Math.abs(p.lat) === 90) diagnostics.push({ code: 'pole', niveau: 'info', message: 'Au pôle, tous les méridiens se rejoignent : la longitude n’y a pas de sens (on écrit 0°).', composants: [p.id] });
  const lecture = p ? { point: p.id, lat: p.lat, lon: p.lon, hemisphere: p.lat > 0 ? ('Nord' as const) : p.lat < 0 ? ('Sud' as const) : ('équateur' as const), texte: texteCoord(p.lat, p.lon) } : null;
  return { lecture, diagnostics };
}

export const moteurGlobe: MoteurSimulation<Globe, ResultatGlobe, MesureGlobe> = {
  id: 'globe-terrestre',
  version: VERSION_MODELE_GLOBE,
  resoudre: (montage) => ({ montage, resultat: resoudreGlobe(montage), evenements: [] }),
  mesurer: (_g, r) => (r.lecture ? { point: r.lecture.point, lat: r.lecture.lat, lon: r.lecture.lon, texte: `point ${r.lecture.point} : ${r.lecture.texte}` } : { point: null, lat: null, lon: null, texte: 'aucun point visé' }),
  echantillon: () => ({}),
  annonce: () => '',
};
