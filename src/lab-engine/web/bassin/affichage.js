// Couleurs et textes partagés par la maquette, la carte 2D et les panneaux du bassin versant.
import { INFO_ANALYSE, INFO_STATION, valeurA } from '@/lab-engine/models/bassin/modele';
import { clamp } from '../svt3d/bruit';

/** Traceurs : couleurs ajoutées pour rendre visibles des polluants que l'œil ne voit pas. */
export const TRACEUR = { champ: { couleur: '#f1e23c', nom: 'nitrates' }, quartier: { couleur: '#ff4fa3', nom: 'microbes' }, usine: { couleur: '#7a3cf0', nom: 'plomb' }, decharge: { couleur: '#ffffff', nom: 'sachets' } };
const nombre = (v) => (v >= 1000 ? v.toLocaleString('fr-FR').replace(/\u202f/g, ' ') : String(v).replace('.', ','));
export const texteValeur = (a, v) => `${nombre(v)} ${INFO_ANALYSE[a].unite}`;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const [CLAIRE, BRUNE, TERRE, VERTE] = ['#5b9fb6', '#5e4c33', '#96835a', '#5f8f35'].map(hex);
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
/** Couleur réelle de l'eau au km donné : boue de pluie, eaux usées, algues. Le plomb ne se voit pas. */
export function teinteDe(temps, dioxygene, nitrates, km) {
  let q = temps === 'pluie' ? mix(CLAIRE, TERRE, 0.5) : CLAIRE;
  q = mix(q, BRUNE, clamp((7.5 - dioxygene) / 5) * 0.95);
  if (km > 14) q = mix(q, VERTE, clamp((nitrates - 22) / 34) * 0.85 * clamp((km - 14) / 5));
  return q.map((x) => Math.round(x));
}
export const couleurEau = (b, km) => teinteDe(b.temps, valeurA(b, 'dioxygene', km), valeurA(b, 'nitrates', Math.min(km, 20)), km);
/** Couleur de l'échantillon posé sur la table. */
export const couleurEchantillon = (e) => css(teinteDe(e.temps, e.valeurs.dioxygene, e.valeurs.nitrates, INFO_STATION[e.station].km));
export function css(q) {
  return `rgb(${q.join()})`;
}
/** Nuance de rose de la bandelette à nitrates. */
export const teinteBandelette = (v) => css(mix(hex('#fdf6f4'), hex('#b5195f'), clamp(v / 100) ** 0.7));
/** Réactif du plomb : incolore, puis de plus en plus rouge. */
export const teintePlomb = (v) => css(mix(hex('#f3efe2'), hex('#c2303f'), clamp(v / 60) ** 0.6));
export const NOM_IMPACT = { poissons: 'Poissons', baignade: 'Baignade', boisson: 'Boisson', algues: 'Algues vertes' };
export const texteImpact = (i) => ({ poissons: i.poissons, baignade: i.baignade ? 'possible' : 'dangereuse', boisson: i.boisson, algues: i.algues ? 'elles envahissent l’eau' : 'peu' });
