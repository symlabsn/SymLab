/** Moteur « germination » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { BACS, planteBac, texteBac, type NomBac, type Plante } from './jardin';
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
  jourJardin: number;
  plantes: Record<NomBac, Plante>;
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
  jardin: { jour: number; bacs: { nom: NomBac; conditions: string; stade: string; hauteur: number }[] };
  texte: string;
}

export function resoudreGermination(g: Germoir): ResultatGermination {
  const ger = Object.fromEntries(BOITES.map((b) => [b, germees(g, b)])) as Record<NomBoite, number>;
  const lon = Object.fromEntries(BOITES.map((b) => [b, longueurMoyenne(g, b)])) as Record<NomBoite, number>;
  const pareilles = BOITES.every((b) => texteBoite(g.boites[b]) === texteBoite(g.boites.A));
  const plantes = Object.fromEntries(BACS.map((n) => [n, planteBac(g.jardin, n)])) as Record<NomBac, Plante>;
  return { jour: g.jour, germees: ger, longueurs: lon, jourJardin: g.jardin.jour, plantes, diagnostics: pareilles && g.jour === 0 && g.jardin.jour === 0 ? [{ code: 'identiques', niveau: 'info', message: 'Les quatre boîtes sont identiques : garde A comme témoin et change une seule condition dans chaque autre boîte.', composants: ['boites-petri'] }] : [] };
}

export const moteurGermination: MoteurSimulation<Germoir, ResultatGermination, MesureGermination> = {
  id: 'germination',
  version: VERSION_MODELE_GERMINATION,
  resoudre: (montage) => ({ montage, resultat: resoudreGermination(montage), evenements: [] }),
  mesurer: (g, r) => {
    const boites = BOITES.map((b) => ({ nom: b, ...g.boites[b], germees: r.germees[b], longueur: r.longueurs[b] }));
    const jardin = { jour: g.jardin.jour, bacs: BACS.map((n) => ({ nom: n, conditions: texteBac(g.jardin.bacs[n]), stade: r.plantes[n].stade, hauteur: r.plantes[n].hauteur })) };
    return { jour: g.jour, graine: g.graine, boites, jardin, texte: `jour ${g.jour} : ${boites.map((b) => `${b.nom} ${b.germees}/10`).join(', ')}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
