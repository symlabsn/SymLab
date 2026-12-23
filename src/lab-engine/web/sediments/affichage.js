// Mise en mots de l'atelier « origine des roches sédimentaires ».
import { ORIGINES, couche, zone } from '@/lab-engine/models/sediments/modele';

export const NOM_POSTE = { voyage: 'Le voyage des grains', grains: 'L’usure d’un grain', bassin: 'Les couches du bassin', roches: 'Cinq roches à examiner' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
/** Vitesse de l'eau, dans l'unité la plus lisible. */
export const vitesseTexte = (v) => (v >= 0.1 ? `${fr(v)} m/s` : v >= 0.01 ? `${fr(v * 100)} cm/s` : `${fr(v * 1000)} mm/s`);
export const nomOrigine = (o) => ORIGINES.find((x) => x.id === o).nom;
export const nomZoneDe = (s) => zone(s).nom.toLowerCase();
const maj = (t) => t[0].toUpperCase() + t.slice(1);
/** Légendes de la coupe du bassin : une par couche, de la base vers le sommet. */
export function legendesVisibles(s, res) {
  if (s.poste !== 'bassin') return [];
  return res.strates.map((x, k) => {
    const c = couche(x.type);
    return {
      id: `c${k}`,
      nom: maj(res.roche ? c.roche : c.depot),
      type: x.type,
      epaisseur: x.a - x.de,
      age: x.age,
      origine: c.origine,
      texte: `${c.texte} Origine ${nomOrigine(c.origine)}. ${k === 0 ? 'C’est la plus ancienne de la pile.' : 'Elle est plus récente que les couches du dessous.'}`,
    };
  });
}
export const legende = (s, res, id) => legendesVisibles(s, res).find((l) => l.id === id);
/** Ce que l'enfouissement fait aux dépôts. */
export function etapeEnfouissement(m) {
  if (m === 0) return 'Les dépôts sont mous et gorgés d’eau.';
  if (m < 600) return 'Le poids des nouvelles couches tasse les dépôts. L’eau est chassée vers le haut et les côtés.';
  if (m < 2000) return 'Les dépôts sont tassés. Un ciment naturel commence à souder les grains.';
  return 'Les grains sont soudés : les dépôts sont devenus des roches.';
}
