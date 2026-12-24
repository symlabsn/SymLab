/** Moteur « énergie et rendement ». */
import { definirMoteur, fr } from '../../core/atelier';
import { APPAREILS, LAMPES, OBJETS, RECEPTEURS, SOURCES, chaine, chute, maison, type Energie } from './modele';

export interface MesureEnergie {
  poste: string;
  objet: string;
  hauteur: number;
  y: number;
  Ep: number;
  Ec: number;
  v: number;
  arrete: boolean;
  source: string;
  recepteur: string;
  duree: number;
  marche: boolean;
  E: number;
  Eutile: number;
  rendement: number;
  lampes: string;
  jour: number;
  mois: number;
  prix: number;
  /** Plus petite durée de marche quotidienne (h) parmi les appareils. */
  heures: number;
  tele: number;
  eclairage: number;
  texte: string;
}
const calculer = (m: Energie) => {
  const c = chute(m);
  const k = chaine(m);
  const h = maison(m);
  return { chute: c, chaine: k, maison: h, message: message(m, c, k, h) };
};
export type ResultatEnergie = ReturnType<typeof calculer>;
/** Énergie écrite en joules ou en kilojoules. */
export const joules = (E: number) => (Math.abs(E) >= 10000 ? `${fr(E / 1000, 1)} kJ` : `${fr(E, E < 10 ? 1 : 0)} J`);
export const pourcent = (x: number) => `${fr(x * 100, 1)} %`;

function message(m: Energie, c: ReturnType<typeof chute>, k: ReturnType<typeof chaine>, h: ReturnType<typeof maison>): string {
  if (m.poste === 'chute') {
    if (m.arrete) return `Au sol, tout s’arrête : les ${joules(c.Q)} sont passés dans le choc, sous forme d’énergie thermique et de déformation.`;
    if (m.y === m.hauteur) return `En haut, immobile : l’énergie est entièrement potentielle, ${joules(c.Ep)}.`;
    if (m.y === 0) return `Juste avant le choc : l’énergie est entièrement cinétique, ${joules(c.Ec)}, à ${fr(c.v, 1)} m/s.`;
    return `L’énergie potentielle diminue, l’énergie cinétique augmente : leur somme reste ${joules(c.Em)}.`;
  }
  if (m.poste === 'chaine') {
    if (!m.marche) return 'Choisis une source et un récepteur, puis ferme l’interrupteur.';
    return `Sur 100 J pris à la source, ${fr(k.rendement * 100, 1)} J deviennent de l’énergie ${RECEPTEURS[m.recepteur].vers} utile.`;
  }
  const max = [...h.lignes].sort((a, b) => b.kWh - a.kWh)[0];
  return max.kWh ? `En un mois : ${fr(h.mois, 1)} kWh. Ce qui consomme le plus : ${APPAREILS[max.id].nom.toLowerCase()}.` : 'Tout est éteint : la consommation est nulle.';
}
export const moteurEnergie = definirMoteur<Energie, ResultatEnergie, MesureEnergie>({
  id: 'energie-rendement',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const { chute: c, chaine: k, maison: h } = r;
    const texte =
      m.poste === 'chute'
        ? `${OBJETS[m.objet].nom}, ${m.arrete ? 'arrêtée au sol' : `à ${fr(m.y, 1)} m`} : Ep = ${joules(c.Ep)}, Ec = ${joules(c.Ec)}`
        : m.poste === 'chaine'
          ? `${SOURCES[m.source].nom} et ${RECEPTEURS[m.recepteur].nom.toLowerCase()} : ${m.marche ? `rendement ${pourcent(k.rendement)}` : 'circuit ouvert'}`
          : `Maison, lampes ${LAMPES[m.lampes].nom.toLowerCase()} : ${fr(h.mois, 1)} kWh par mois`;
    return {
      poste: m.poste, objet: m.objet, hauteur: m.hauteur, y: m.y, Ep: c.Ep, Ec: c.Ec, v: c.v, arrete: m.arrete,
      source: m.source, recepteur: m.recepteur, duree: m.duree, marche: m.marche, E: k.E, Eutile: k.Eutile, rendement: k.rendement,
      lampes: m.lampes, jour: h.jour, mois: h.mois, prix: h.prix, heures: Math.min(...Object.values(m.heures)), tele: m.heures.television, eclairage: m.heures.lampes, texte,
    };
  },
});
