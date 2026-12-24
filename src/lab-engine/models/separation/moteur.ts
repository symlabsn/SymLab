/** Moteur « séparation des mélanges ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_SEPARATION, ampouleReussie, dispo, ebullition, echantillonDe, enMarche, reconnus, type Echantillon, type Gaz, type Separation } from './modele';

export interface ResultatSeparation {
  /** thermomètre placé en haut du ballon, dans la vapeur (°C) */
  Tvapeur: number;
  bout: boolean;
  /** gaz reconnus par le bon test */
  gaz: Gaz[];
  marche: boolean;
  dispo: Echantillon[];
  separe: boolean;
}
export type MesureSeparation = Separation & { separe: boolean; bout: boolean; gaz: Gaz[]; texte: string };
export const moteurSeparation = definirMoteur<Separation, ResultatSeparation, MesureSeparation>({
  id: 'separation-melanges',
  version: VERSION_MODELE_SEPARATION,
  calculer(m) {
    const bout = m.chauffe && m.T >= ebullition(m.ballon, m.contenu) - 0.01;
    return {
      Tvapeur: bout ? 100 : Math.min(60, 25 + Math.max(0, m.T - 60) * 0.5),
      bout,
      gaz: reconnus(m),
      marche: enMarche(m),
      dispo: (['depart', 'filtrat', 'distillat', 'huile'] as Echantillon[]).filter((e) => dispo(m, e)),
      separe: ampouleReussie(m),
    };
  },
  mesurer(m, r) {
    const texte = {
      filtre: m.verse ? `filtration : ${fr(m.filtrat, 0)} mL de filtrat${m.colmate ? ', filtre bouché par la boue' : ''}` : `eau boueuse ${m.repos >= 0.9 ? 'décantée' : 'encore trouble'}`,
      ampoule: `bécher : ${fr(m.recuEau, 1)} mL d’eau et ${fr(m.recuHuile, 1)} mL d’huile`,
      distillation: `ballon à ${fr(m.T, 1)} °C, ${fr(m.distillat, 0)} mL de distillat`,
      electrolyse: `dihydrogène ${fr(m.h2, 1)} mL, dioxygène ${fr(m.o2, 1)} mL`,
      tests: `${m.essais.length} test(s), dernier : ${m.essais.length ? `${echantillonDe(m.essais[m.essais.length - 1].ech).nom}, ${m.essais[m.essais.length - 1].resultat}` : 'aucun'}`,
    }[m.poste];
    return { ...m, separe: r.separe, bout: r.bout, gaz: r.gaz, texte };
  },
});
