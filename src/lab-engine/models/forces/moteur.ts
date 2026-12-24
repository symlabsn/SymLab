import { definirMoteur, fr } from '../../core/atelier';
import { COUPLES, OBJETS, VERSION_MODELE_FORCES, alignees, appui, equilibre, interaction, pousser, tension, type Forces } from './modele';

export interface ResultatForces {
  appui: ReturnType<typeof appui>;
  F1: number;
  F2: number;
  alignees: boolean;
  equilibre: boolean;
  armoire: ReturnType<typeof pousser>;
  F: number;
  message: string;
}
export interface MesureForces {
  poste: string;
  objet: string;
  P: number;
  T: number;
  R: number;
  F1: number;
  F2: number;
  lachee: boolean;
  alignees: boolean;
  equilibre: boolean;
  poulie: number;
  trous: string;
  etat: string;
  force: number;
  hauteur: number;
  surface: string;
  charge: number;
  frottement: number;
  couple: string;
  distance: number;
  F: number;
  texte: string;
}
export const SURFACES = { carrelage: 'Carrelage', ciment: 'Ciment', sable: 'Sable' } as const;
export const ETATS = { repos: 'elle ne bouge pas', glisse: 'elle glisse', bascule: 'elle bascule' } as const;

function message(m: Forces, r: Omit<ResultatForces, 'message'>): string {
  if (m.poste === 'suspendre') {
    const a = r.appui;
    return a.R === 0 ? 'L’objet est suspendu : le fil seul compense le poids.' : a.T === 0 ? 'L’objet est posé : le plateau seul compense le poids.' : 'Le fil et le plateau se partagent le poids.';
  }
  if (m.poste === 'plaque') {
    if (!m.lachee) return 'La plaque est tenue à la main. Lâche-la pour voir ce que font les deux fils.';
    return r.equilibre ? 'Équilibre : les deux fils tirent sur la même droite, en sens contraires, avec la même valeur.' : 'Pas d’équilibre : la plaque est partie du côté de la plus grande force.';
  }
  if (m.poste === 'pousser') {
    if (m.force === 0) return 'Personne ne pousse : le poids et la réaction du sol se compensent.';
    return { repos: 'L’armoire ne bouge pas : le frottement du sol compense la poussée.', glisse: 'L’armoire glisse : la poussée dépasse le frottement maximal.', bascule: 'Attention, l’armoire bascule ! Le point d’application est trop haut.' }[r.armoire.etat];
  }
  if (r.F === 0) return 'Le ressort n’est plus serré : aucune force.';
  return `Les deux capteurs indiquent ${fr(r.F, 2)} N : ${COUPLES[m.couple].sens > 0 ? 'chacun attire l’autre' : 'chacun repousse l’autre'}.`;
}
export const moteurForces = definirMoteur<Forces, ResultatForces, MesureForces>({
  id: 'forces-equilibre',
  version: VERSION_MODELE_FORCES,
  calculer(m) {
    const r = { appui: appui(m), F1: tension(m, 'gauche'), F2: tension(m, 'droite'), alignees: alignees(m), equilibre: equilibre(m), armoire: pousser(m), F: interaction(m) };
    return { ...r, message: message(m, r) };
  },
  mesurer(m, r) {
    const { P, T, R } = r.appui;
    const texte = {
      suspendre: `${OBJETS[m.objet].nom} : fil ${fr(T)} N, plateau ${fr(R)} N`,
      plaque: `Fils ${fr(r.F1, 1)} N et ${fr(r.F2, 1)} N, plaque ${m.lachee ? (r.equilibre ? 'en équilibre' : 'entraînée') : 'tenue'}`,
      pousser: `${SURFACES[m.surface]}, armoire et ${m.charge} kg de livres, ${fr(m.force)} N à ${m.hauteur} cm : ${ETATS[r.armoire.etat]}`,
      aimants: `${COUPLES[m.couple].nom}, ${fr(m.distance, 1)} cm : ${fr(r.F, 2)} N et ${fr(r.F, 2)} N`,
    }[m.poste];
    return { poste: m.poste, objet: m.objet, P, T, R, F1: r.F1, F2: r.F2, lachee: m.lachee, alignees: r.alignees, equilibre: r.equilibre, poulie: m.poulie, trous: `${m.trous.gauche}-${m.trous.droite}`, etat: r.armoire.etat, force: m.force, hauteur: m.hauteur, surface: m.surface, charge: m.charge, frottement: r.armoire.f, couple: m.couple, distance: m.distance, F: r.F, texte };
  },
});
