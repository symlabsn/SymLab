/** Moteur « nutrition » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { INFO_ECHANTILLON, INFO_EFFET, INFO_PERSONNE, JAUGES, NOM_REPAS, NOM_STADE, REPAS, VERSION_MODELE_NUTRITION, apports, apportsJour, besoins, bilan, completJuste, equilibree, type Activite, type Apports, type Bilan, type Echantillon, type Effet, type Jauge, type Journee, type Nutrition, type Personne, type Poste, type Repas } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatNutrition {
  repas: Apports;
  jour: Apports;
  besoins: Record<Jauge, number>;
  bilan: Bilan;
  equilibree: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureNutrition {
  poste: Poste;
  repas: Repas;
  repasApports: Apports;
  jour: Apports;
  journee: Journee;
  bilan: Bilan;
  equilibree: boolean;
  personne: Personne;
  activite: Activite;
  /** Échantillons entièrement testés et bien interprétés. */
  testes: Echantillon[];
  effet: Effet;
  stade: number;
  texte: string;
}
export function resoudreNutrition(n: Nutrition): ResultatNutrition {
  const jour = apportsJour(n.journee);
  const be = besoins(n.personne, n.activite);
  const b = bilan(jour, be);
  return { repas: apports([n.journee[n.repas]]), jour, besoins: be, bilan: b, equilibree: equilibree(b, n.journee), diagnostics: [] };
}
export const moteurNutrition: MoteurSimulation<Nutrition, ResultatNutrition, MesureNutrition> = {
  id: 'nutrition',
  version: VERSION_MODELE_NUTRITION,
  resoudre: (montage) => ({ montage, resultat: resoudreNutrition(montage), evenements: [] }),
  mesurer: (n, r) => {
    const testes = (Object.keys(INFO_ECHANTILLON) as Echantillon[]).filter((e) => completJuste(n, e));
    const faux = JAUGES.filter((j) => r.bilan[j].niveau !== 'juste').length;
    const texte = { table: `${NOM_REPAS[n.repas].toLowerCase()} ${r.repas.energie} kJ ; journée de ${INFO_PERSONNE[n.personne].nom} ${r.jour.energie} kJ, ${faux ? `${faux} jauge(s) à revoir` : 'ration équilibrée'}`, tests: `${testes.length} échantillon(s) entièrement testé(s)`, corps: `${INFO_EFFET[n.effet].nom.toLowerCase()} : ${NOM_STADE[n.stade].toLowerCase()}` }[n.poste];
    return { poste: n.poste, repas: n.repas, repasApports: r.repas, jour: r.jour, journee: n.journee, bilan: r.bilan, equilibree: r.equilibree, personne: n.personne, activite: n.activite, testes, effet: n.effet, stade: n.stade, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
/** Repas sautés (aucune portion hors eau). */
export const repasVides = (j: Journee) => REPAS.filter((r) => Object.keys(j[r]).every((a) => a === 'eau'));
