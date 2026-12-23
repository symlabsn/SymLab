// Mise en mots de l'atelier « genèse d'un sol ».
import { HORIZONS, TEMOIN, ans, former } from '@/lab-engine/models/genese/modele';

export const NOM_POSTE = { roche: 'La roche s’altère', litiere: 'Des feuilles à l’humus', temps: 'Le sol se forme', facteurs: 'Changer le milieu', proteger: 'Protéger un champ' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
export const pl = (n, mot) => `${n.toLocaleString('fr-FR')} ${mot}${n > 1 && !/s$/.test(mot) ? 's' : ''}`;
export const annees = (n) => (n > 1 ? `${n.toLocaleString('fr-FR')} ans` : `${n} an`);
export const NOMS_MILIEU = { pluie: 'Pluie', vegetation: 'Végétation', pente: 'Pente' };
export const valeurMilieu = { pluie: (v) => `${v.toLocaleString('fr-FR')} mm/an`, vegetation: (v) => `${v} %`, pente: (v) => `${v} %` };
/** Couches que la coupe montre dans l'état actuel (poste « Le sol se forme »). */
export function legendesVisibles(g) {
  if (g.poste !== 'temps') return [];
  return former(TEMOIN, ans(g)).couches.map((c) => ({ id: c.id, de: Math.round(c.de), a: Math.round(c.a), ...HORIZONS[c.id] }));
}
export const legende = (g, id) => legendesVisibles(g).find((l) => l.id === id);
/** Ce qui se passe à chaque âge du sol. */
export function etape(a) {
  if (a === 0) return 'La roche est nue. Rien ne pousse encore.';
  if (a <= 300) return 'La roche s’effrite en surface. Des mousses s’accrochent aux premiers débris.';
  if (a <= 1000) return 'Des herbes poussent dans les débris. Leurs restes donnent les premières traces d’humus.';
  if (a <= 3000) return 'La couche sombre s’épaissit : les animaux du sol mélangent l’humus aux grains.';
  if (a <= 7500) return 'L’eau de pluie entraîne l’argile et le fer vers le bas : une couche rouge-ocre apparaît.';
  return 'Le sol est épais, ses horizons sont bien distincts. Il continue d’évoluer.';
}
