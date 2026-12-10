/** Moteur « germination » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { BOITES, VERSION_MODELE_GERMINATION, germees, longueurMoyenne, texteBoite, type Boite, type Germoir, type NomBoite } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatGermination {
  jour: number;
  germees: Record<NomBoite, number>;
  longueurs: Record<NomBoite, number>;
  diagnostics: Diagnostic[];
}
export interface MesureBoite extends Boite {
  nom: NomBoite;
  germees: number;
  longueur: number;
}
export interface MesureGermination {
  jour: number;
  graine: number;
  boites: MesureBoite[];
  texte: string;
}

export function resoudreGermination(g: Germoir): ResultatGermination {
  const ger = Object.fromEntries(BOITES.map((b) => [b, germees(g, b)])) as Record<NomBoite, number>;
  const lon = Object.fromEntries(BOITES.map((b) => [b, longueurMoyenne(g, b)])) as Record<NomBoite, number>;
  const pareilles = BOITES.every((b) => texteBoite(g.boites[b]) === texteBoite(g.boites.A));
  return { jour: g.jour, germees: ger, longueurs: lon, diagnostics: pareilles && g.jour === 0 ? [{ code: 'identiques', niveau: 'info', message: 'Les quatre boîtes sont identiques : garde A comme témoin et change une seule condition dans chaque autre boîte.', composants: ['boites-petri'] }] : [] };
}

export const moteurGermination: MoteurSimulation<Germoir, ResultatGermination, MesureGermination> = {
  id: 'germination',
  version: VERSION_MODELE_GERMINATION,
  resoudre: (montage) => ({ montage, resultat: resoudreGermination(montage), evenements: [] }),
  mesurer: (g, r) => {
    const boites = BOITES.map((b) => ({ nom: b, ...g.boites[b], germees: r.germees[b], longueur: r.longueurs[b] }));
    return { jour: g.jour, graine: g.graine, boites, texte: `jour ${g.jour} : ${boites.map((b) => `${b.nom} ${b.germees}/10`).join(', ')}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
