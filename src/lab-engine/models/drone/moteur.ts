import { definirMoteur, fr } from '../../core/atelier';
import { MULTIPLES, VENTS, VERSION_MODELE_DRONE, base, cible, colineaires, egal, norme, position, somme, type Drone, type V2 } from './modele';

export interface ResultatDrone {
  position: V2;
  total: V2;
  longueurTotale: number;
  distance: number;
  touche: boolean;
  message: string;
}
export interface MesureDrone {
  mode: string;
  situation: string;
  deplacements: string;
  resultat: string;
  distance: number;
  touche: boolean;
  k: number | null;
  texte: string;
}
/** Déplacement écrit en français : « 3 à droite, 2 vers le bas ». */
export const dire = ([a, b]: V2) => (a === 0 && b === 0 ? 'aucun déplacement' : [a && `${fr(Math.abs(a))} à ${a > 0 ? 'droite' : 'gauche'}`, b && `${fr(Math.abs(b))} vers le ${b > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(', '));
export const moteurDrone = definirMoteur<Drone, ResultatDrone, MesureDrone>({
  id: 'vecteurs-deplacements',
  version: VERSION_MODELE_DRONE,
  calculer(m) {
    const p = position(m);
    const total: V2 = [p[0] - m.depart[0], p[1] - m.depart[1]];
    const c = cible(m);
    const touche = c !== null && m.vole && egal(p, c);
    const longueurTotale = m.mode === 'trajet' ? m.etapes.reduce((s, e) => s + norme(e), 0) : norme(total);
    const n = m.etapes.length;
    let message = 'Prépare un déplacement sur la tablette, puis fais voler le drone.';
    if (m.mode === 'trajet' && n) message = egal(somme(m), [0, 0]) ? 'Le drone est revenu à son départ : la somme des déplacements est le vecteur nul.' : `${n} déplacement${n > 1 ? 's' : ''} : ${fr(longueurTotale)} m parcourus, ${fr(norme(total))} m à vol d’oiseau.`;
    if (m.mode === 'vent' && m.vole) message = touche ? 'Balise atteinte : commande + vent = déplacement voulu.' : 'Le vent a dévié le drone : corrige la commande.';
    if (m.mode === 'multiple' && m.vole) message = touche ? 'Balise atteinte : A, B et C sont alignés.' : `Le vecteur ${fr(m.k)} AB a la même direction que AB${m.k < 0 ? ', mais le sens contraire' : ''}.`;
    return { position: p, total, longueurTotale, distance: norme(total), touche, message };
  },
  mesurer(m, r) {
    const situation = { trajet: 'Trajet à étapes', vent: VENTS[m.scenario].nom, multiple: `Multiple de AB (${dire(base(m))})` }[m.mode];
    const deplacements = m.mode === 'trajet' ? m.etapes.map(dire).join(' ; ') || 'aucun' : m.mode === 'vent' ? `commande : ${dire(m.u)} ; vent : ${dire(VENTS[m.scenario].vent)}` : `k = ${fr(m.k)}`;
    const vole = m.mode === 'trajet' ? m.etapes.length > 0 : m.vole;
    return { mode: m.mode, situation, deplacements, resultat: vole ? dire(r.total) : 'pas encore volé', distance: r.distance, touche: r.touche, k: m.mode === 'multiple' && m.vole ? m.k : null, texte: `${situation}. ${deplacements}. Résultat : ${vole ? dire(r.total) : 'pas encore volé'}` };
  },
});
export { MULTIPLES, colineaires };
