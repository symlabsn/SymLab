/** Moteur « plaques ». */
import { definirMoteur, fr } from '../../core/atelier';
import { PLAQUES } from './donnees';
import { CALQUES, INDICES, LIMITES, MATIERES, REPERES3, STRUCTURES, TRAJETS, ecartContinents, ecartPlaquettes, limite, maquette, vitesseMoyenne, vitessePlaquettes, type Plaques } from './modele';

export interface MesurePlaques {
  poste: string;
  age: number;
  calques: string[];
  trajet: string;
  ecart: number;
  plaque: string;
  indice: string;
  limite: string;
  vitesse: number;
  temps: number;
  km: number;
  etat: string;
  foyer: number;
  altitude: number;
  chauffe: string;
  puissance: number;
  secondes: number;
  plaquettes: number;
  matiere: string;
  deplacement: number;
  structure: string;
  texte: string;
}
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const quand = (age: number) => (age < 1 ? 'aujourd’hui' : `il y a ${fr(age, 0)} millions d’années`);
const DIT_ETAT: Record<string, string> = {
  fosse: 'le continent s’amincit et s’effondre en marches : c’est un rift, comme en Afrique de l’Est',
  mer: 'la mer entre dans le fossé : un océan étroit est né, comme la mer Rouge',
  ocean: 'un vrai océan sépare les deux continents, avec une dorsale au milieu, comme l’Atlantique',
  debut: 'la plaque océanique se courbe et commence à plonger dans une fosse',
  volcans: 'la plaque plonge assez profond : le magma monte et des volcans s’alignent sur le continent',
  ferme: 'l’océan a disparu : les deux continents vont se toucher',
  plis: 'les couches se plissent et cassent, la croûte s’épaissit',
  montagne: 'une haute chaîne de montagnes se dresse, avec une racine profonde',
};
const brut = (m: Plaques) => ({
  ecart: ecartContinents(m.trajet, m.age),
  ecart0: ecartContinents(m.trajet, 0),
  zone: limite(m.limite, m.vitesse, m.temps),
  plaquettes: ecartPlaquettes(m.chauffe, m.puissance, m.secondes),
  vPlaquettes: vitessePlaquettes(m.puissance),
  boite: maquette(m.matiere, m.deplacement),
});
type Brut = ReturnType<typeof brut>;
export type ResultatPlaques = Brut & { message: string };
const calculer = (m: Plaques): ResultatPlaques => { const o = brut(m); return { ...o, message: message(m, o) }; };

function message(m: Plaques, r: Brut): string {
  if (m.poste === 'globe') {
    if (m.geste === 'indice' && m.indice) return `${INDICES[m.indice].nom} : ${INDICES[m.indice].dit}`;
    if (m.geste === 'plaque' && m.plaque) return `${cap(PLAQUES[m.plaque].nom)}. Elle bouge d’un seul bloc, de quelques centimètres par an.`;
    if (m.geste === 'calque' && m.age >= 1 && m.calques.includes('fossiles')) return `${cap(quand(m.age))} : regarde les médaillons. Touche un fossile pour lire son histoire.`;
    if (m.geste === 'calque' && m.age < 1) {
      const [s, v, p] = (['seismes', 'volcans', 'plaques'] as const).map((c) => m.calques.includes(c));
      if (s && v && p) return 'Séismes, volcans et limites se superposent : les zones actives sont les bords des plaques.';
      if (s && v) return 'Les deux calques se superposent presque partout : mêmes bandes étroites, loin du centre des continents.';
      if (s) return 'Les séismes dessinent de longues bandes étroites. Ailleurs, presque rien : ce sont les zones stables.';
      if (v) return 'Les volcans actifs s’alignent, surtout autour du Pacifique. Quelques-uns sont isolés : des points chauds.';
      if (p) return 'Une douzaine de plaques couvrent la Terre. Touche le globe pour lire leur nom.';
      return m.calques.length ? 'Touche un fossile pour lire son histoire.' : 'La Terre d’aujourd’hui, vue de l’espace.';
    }
    const t = TRAJETS[m.trajet];
    return `${cap(quand(m.age))}, ${t.a.nom} et ${t.b.nom} sont à ${fr(r.ecart, 0)} km l’un de l’autre${m.age >= 170 ? ' ; les continents forment un seul bloc, la Pangée' : ''}.`;
  }
  if (m.poste === 'limite') {
    if (m.geste === 'repere' && m.repere) return `${REPERES3[m.repere].nom} : ${REPERES3[m.repere].dit}`;
    if (m.temps === 0) return `${LIMITES[m.limite].nom} (${LIMITES[m.limite].exemple}). Lance le temps : chaque seconde vaut 2 millions d’années.`;
    return `Après ${fr(m.temps, 1)} millions d’années à ${fr(m.vitesse)} cm par an (${fr(r.zone.km, 0)} km) : ${DIT_ETAT[r.zone.etat]}.`;
  }
  if (m.poste === 'convection') {
    if (m.puissance === 0) return 'La cuve est froide : le liquide et les plaquettes ne bougent pas.';
    if (m.secondes === 0) return `Chauffage ${m.chauffe === 'centre' ? 'au centre' : 'sur les bords'}, puissance ${fr(m.puissance, 0)} sur 10. Lance le chronomètre.`;
    return `Le liquide chaud monte ${m.chauffe === 'centre' ? 'au centre et s’étale : les plaquettes s’écartent' : 'sur les bords et redescend au centre : les plaquettes se rapprochent'}, à ${fr(r.vPlaquettes)} mm/s chacune. Écart : ${r.plaquettes} mm.`;
  }
  const b = r.boite;
  if (b.structure === 'aucune') return `${MATIERES[m.matiere]} : trois couches plates. Pousse ou tire le bord mobile.`;
  return `${m.deplacement < 0 ? 'On pousse' : 'On tire'} de ${fr(Math.abs(m.deplacement), 0)} cm (${fr(Math.abs(b.taux), 1)} %) : ${STRUCTURES[b.structure]}.`;
}
export const moteurPlaques = definirMoteur<Plaques, ResultatPlaques, MesurePlaques>({
  id: 'plaques',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => {
    const t = TRAJETS[m.trajet];
    const texte = {
      globe: () => (m.geste === 'indice' && m.indice ? `Indice : ${INDICES[m.indice].nom.toLowerCase()}, ${INDICES[m.indice].lieux.length} continents` : m.geste === 'calque' || m.geste === 'plaque' ? `Globe : ${m.calques.map((c) => CALQUES[c].toLowerCase()).join(', ') || 'aucun calque'}${m.plaque ? `, ${PLAQUES[m.plaque].nom}` : ''}` : `${cap(quand(m.age))} : ${t.a.nom}–${t.b.nom}, ${fr(r.ecart, 0)} km`),
      limite: () => `${LIMITES[m.limite].nom.split(' : ')[0]}, ${fr(m.vitesse)} cm/an, ${fr(m.temps, 1)} Ma : ${fr(r.zone.km, 0)} km, ${{ ecartement: r.zone.etat === 'fosse' ? 'rift' : r.zone.etat === 'mer' ? 'mer étroite' : 'océan', subduction: `foyers jusqu’à ${r.zone.foyer} km`, collision: `altitude ${fr(r.zone.altitude, 0)} m` }[m.limite]}`,
      convection: () => `Chauffage ${m.chauffe === 'centre' ? 'au centre' : 'aux bords'}, puissance ${fr(m.puissance, 0)}, ${fr(m.secondes, 0)} s : écart ${r.plaquettes} mm`,
      maquette: () => `${m.matiere === 'pate' ? 'Pâte' : 'Sable'}, ${fr(m.deplacement, 0)} cm : ${STRUCTURES[r.boite.structure].split(' : ')[0]}`,
    }[m.poste]();
    return {
      poste: m.poste, age: m.age, calques: m.calques, trajet: m.trajet, ecart: r.ecart, plaque: m.plaque ?? '', indice: m.geste === 'indice' ? (m.indice ?? '') : '',
      limite: m.limite, vitesse: m.vitesse, temps: m.temps, km: r.zone.km, etat: r.zone.etat, foyer: r.zone.foyer, altitude: r.zone.altitude,
      chauffe: m.chauffe, puissance: m.puissance, secondes: m.secondes, plaquettes: r.plaquettes, matiere: m.matiere, deplacement: m.deplacement, structure: r.boite.structure, texte,
    };
  },
});
export { vitesseMoyenne };
