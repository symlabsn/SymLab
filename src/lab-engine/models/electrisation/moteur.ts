import { definirMoteur, fr } from '../../core/atelier';
import { BAGUETTES, BARREAUX, CHIFFONS, SOLUTIONS, VERSION_MODELE_ELECTRISATION, charge, circuit, colles, electroscopes, interaction, milliards, type Electro } from './modele';

export interface ResultatElectro {
  Q: number;
  milliards: number;
  colles: number;
  inter: ReturnType<typeof interaction>;
  electro: [number, number];
  circuit: ReturnType<typeof circuit>;
  message: string;
}
export interface MesureElectro {
  poste: string;
  baguette: string;
  chiffon: string;
  air: string;
  frottements: number;
  Q: number;
  electrons: number;
  colles: number;
  suspendue: string;
  approchee: string;
  distance: number;
  F: number;
  effet: string;
  reponse: string;
  barreau: string;
  conducteur: boolean;
  apport: number;
  gauche: number;
  droite: number;
  solution: string;
  ferme: boolean;
  I: number;
  duree: number;
  coulombs: number;
  texte: string;
}
export const NOM_INTER = { ebonite: 'Ébonite (−)', verre: 'Verre (+)', mystere: 'Baguette mystère' } as const;
export const signe = (q: number) => (q > 0 ? '+' : q < 0 ? '−' : '0');
/** Nombre écrit en puissance de dix : 4,5 × 10¹⁹. */
export function scientifique(n: number): string {
  if (n === 0) return '0';
  const e = Math.floor(Math.log10(n));
  return `${fr(n / 10 ** e, 1)} × 10${String(e).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])}`;
}

function message(m: Electro, r: Omit<ResultatElectro, 'message'>): string {
  if (m.poste === 'frotter') {
    if (m.frottements === 0) return 'La baguette est neutre : autant de charges + que de charges −.';
    if (m.baguette === 'acier') return 'L’acier s’électrise, mais ses charges s’écoulent aussitôt par la main : il reste neutre.';
    const sens = r.Q < 0 ? 'Le chiffon a cédé des électrons à la baguette : elle est négative.' : 'La baguette a cédé des électrons au chiffon : elle est positive.';
    return m.air === 'humide' ? `${sens} Dans l’air humide, elle perd vite sa charge.` : sens;
  }
  if (m.poste === 'interaction') return r.inter.effet === 'repulsion' ? 'Les deux baguettes se repoussent : leurs charges ont le même signe.' : 'Les deux baguettes s’attirent : leurs charges ont des signes contraires.';
  if (m.poste === 'electroscope') {
    if (m.apport === 0) return 'Les deux électroscopes sont neutres : les feuilles pendent.';
    if (m.barreau === 'aucun') return 'Les feuilles de gauche s’écartent : elles portent des charges de même signe.';
    return BARREAUX[m.barreau].conducteur ? 'Les charges traversent le barreau : c’est un conducteur. Leur déplacement est un courant électrique.' : 'Les charges restent à gauche : ce barreau est un isolant.';
  }
  const s = SOLUTIONS[m.solution];
  if (!m.ferme) return 'Le circuit est ouvert. Ferme l’interrupteur pour tester la solution.';
  return s.I ? `${s.nom} : la DEL brille, les ions se déplacent. C’est une solution conductrice.` : `${s.nom} : la DEL reste éteinte. Il n’y a presque pas d’ions : le courant ne passe pas.`;
}
export const moteurElectrisation = definirMoteur<Electro, ResultatElectro, MesureElectro>({
  id: 'electrisation-courant',
  version: VERSION_MODELE_ELECTRISATION,
  calculer(m) {
    const Q = charge(m);
    const r = { Q, milliards: milliards(Q), colles: colles(Q, m.pres), inter: interaction(m), electro: electroscopes(m), circuit: circuit(m) };
    return { ...r, message: message(m, r) };
  },
  mesurer(m, r) {
    const texte = {
      frotter: `${BAGUETTES[m.baguette].nom}, ${CHIFFONS[m.chiffon].toLowerCase()}, ${m.frottements} allers-retours : ${fr(r.Q, 1)} nC${m.pres ? `, ${r.colles} confettis` : ''}`,
      interaction: `${NOM_INTER[m.suspendue]} et ${NOM_INTER[m.approchee]} à ${m.distance} cm : ${r.inter.effet === 'repulsion' ? 'répulsion' : 'attraction'}`,
      electroscope: `Barreau : ${BARREAUX[m.barreau].nom.toLowerCase()} ; gauche ${m.apport ? 'chargé' : 'neutre'}, droite ${r.electro[1] ? 'chargé' : 'neutre'}`,
      solutions: `${SOLUTIONS[m.solution].nom}, circuit ${m.ferme ? 'fermé' : 'ouvert'} : ${fr(r.circuit.I * 1000)} mA`,
    }[m.poste];
    return { poste: m.poste, baguette: m.baguette, chiffon: m.chiffon, air: m.air, frottements: m.frottements, Q: r.Q, electrons: r.milliards, colles: r.colles, suspendue: m.suspendue, approchee: m.approchee, distance: m.distance, F: r.inter.F, effet: r.inter.effet, reponse: m.reponse, barreau: m.barreau, conducteur: BARREAUX[m.barreau].conducteur, apport: m.apport, gauche: r.electro[0], droite: r.electro[1], solution: m.solution, ferme: m.ferme, I: r.circuit.I, duree: m.duree, coulombs: r.circuit.Q, texte };
  },
});
