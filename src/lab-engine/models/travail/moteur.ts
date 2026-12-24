import { definirMoteur, fr } from '../../core/atelier';
import { MOYENS, VERSION_MODELE_TRAVAIL, bilan, nature, type Bilan, type Travail } from './modele';

export interface ResultatTravail extends Bilan {
  nature: string;
  message: string;
}
export interface MesureTravail {
  poste: string;
  lance: boolean;
  F: number;
  l: number;
  t: number;
  W: number;
  W2: number;
  P: number;
  nature: string;
  sens: string;
  arret: boolean;
  v2: number;
  charge: number;
  piste: string;
  vitesse: number;
  eau: number;
  profondeur: number;
  moyen: string;
  mouvement: string;
  limite: string;
  texte: string;
}
export const PISTES = { goudron: 'Goudron', laterite: 'Latérite', sable: 'Sable' } as const;
export const SENS = { avant: 'dans le sens du déplacement', oblique: 'en oblique (60°)', cote: 'perpendiculaire au déplacement', arriere: 'en sens contraire du déplacement' } as const;

/** Travail écrit en joules ou en kilojoules. */
export const joules = (W: number) => (Math.abs(W) >= 10000 ? `${fr(W / 1000, 1)} kJ` : `${fr(W)} J`);

function message(m: Travail, r: Bilan): string {
  if (!m.lance) return { wagonnet: 'Le wagonnet roule à 2 m/s. Choisis la force, puis lance l’essai.', charrette: 'Charge la charrette, choisis la piste et l’allure, puis fais avancer le cheval.', puits: 'Choisis le moyen, la masse d’eau et l’allure, puis lance.' }[m.poste];
  if (m.poste === 'wagonnet') {
    if (r.W === 0) return `La vitesse n’a pas changé : la force est perpendiculaire au déplacement, son travail est nul.`;
    if (r.arret) return `Le wagonnet s’arrête au bout de ${fr(r.l, 1)} m : le travail de la force est résistant.`;
    return r.W > 0 ? `De 2 à ${fr(r.v2, 1)} m/s : la force favorise le déplacement, son travail est moteur.` : `De 2 à ${fr(r.v2, 1)} m/s : la force s’oppose au déplacement, son travail est résistant.`;
  }
  if (m.poste === 'charrette') {
    if (r.limite === 'force') return `Il faudrait ${fr(r.F)} N : le cheval ne peut pas démarrer. Allège la charrette ou change de piste.`;
    if (r.limite === 'puissance') return `Il faudrait ${fr(r.F * m.vitesse)} W : le cheval ne tient pas cette allure avec cette charge.`;
    return `${fr(r.F)} N sur ${fr(r.l)} m : travail de ${joules(r.W)} en ${fr(r.t)} s.`;
  }
  if (r.limite) return `Il faudrait ${fr(r.F * m.allure)} W. ${MOYENS[m.moyen].nom}, on ne dépasse pas ${MOYENS[m.moyen].puissance} W : ralentis ou change de moyen.`;
  return m.mouvement === 'monter' ? `${m.eau} kg d’eau remontés de ${m.profondeur} m en ${fr(r.t, 1)} s : ${joules(r.W)}.` : 'Pendant la descente, le poids est moteur et la force de la corde est résistante.';
}
export const moteurTravail = definirMoteur<Travail, ResultatTravail, MesureTravail>({
  id: 'travail-puissance',
  version: VERSION_MODELE_TRAVAIL,
  calculer(m) {
    const b = bilan(m);
    return { ...b, nature: nature(b.W), message: message(m, b) };
  },
  mesurer(m, r) {
    const quoi = {
      wagonnet: `Wagonnet, ${fr(r.F)} N ${SENS[m.sens]}`,
      charrette: `Charrette et ${m.charge} kg sur ${PISTES[m.piste].toLowerCase()} à ${fr(m.vitesse, 1)} m/s`,
      puits: `${MOYENS[m.moyen].nom}, ${m.eau} kg d’eau, ${m.mouvement === 'monter' ? 'montée' : 'descente'} de ${m.profondeur} m`,
    }[m.poste];
    return { poste: m.poste, lance: m.lance, F: r.F, l: r.l, t: r.t, W: r.W, W2: r.W2, P: r.P, nature: r.nature, sens: m.sens, arret: r.arret, v2: r.v2, charge: m.charge, piste: m.piste, vitesse: m.vitesse, eau: m.eau, profondeur: m.profondeur, moyen: m.moyen, mouvement: m.mouvement, limite: r.limite ?? '', texte: m.lance ? (r.limite ? `${quoi} : impossible` : `${quoi} : ${fr(r.l, 1)} m en ${fr(r.t, 1)} s, W = ${joules(r.W)}, P = ${fr(r.P)} W`) : `${quoi} : essai non lancé` };
  },
});
