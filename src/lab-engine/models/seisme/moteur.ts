/** Moteur « séismes et globe ». */
import { definirMoteur, fr } from '../../core/atelier';
import { COUCHES, coucheA, vitesse } from './ondes';
import { DUREE_SISMO, DUREE_VILLE, LIEUX, ROMAINS, STATIONS, VERSION_MODELE_SEISME, VILLES, aTrouver, distanceStation, ecartSP, energie, intensite, intensiteVille, nbLieux, nbNoms, nbVilles, rejet, rompu, ville, type Seisme } from './modele';

export interface ResultatSeisme { decalage: number; energieComparee: number; intensiteEpicentre: number; ecart: number; distance: number; nomsJustes: number; villesJustes: number; vitesseP: number; vitesseS: number; coucheSondee: string; lieuxJustes: number; intensiteIci: number }
export type MesureSeisme = Seisme & ResultatSeisme & { texte: string; valeur: string };
export const energieDite = (e: number) => (e >= 1 ? `${fr(e, 0)} fois` : `${fr(e, 2)} fois`);
export const moteurSeisme = definirMoteur<Seisme, ResultatSeisme, MesureSeisme>({
  id: 'seisme',
  version: VERSION_MODELE_SEISME,
  calculer(m) {
    const d = distanceStation(m.station);
    return { decalage: rejet(m.magnitude), energieComparee: energie(m.magnitude), intensiteEpicentre: intensite(m.magnitude, m.profondeur, 0), ecart: ecartSP(d), distance: d, nomsJustes: nbNoms(m), villesJustes: nbVilles(m), vitesseP: vitesse(m.sonde, 'P'), vitesseS: vitesse(m.sonde, 'S'), coucheSondee: coucheA(m.sonde).nom, lieuxJustes: nbLieux(m), intensiteIci: intensiteVille(m.ville) };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      faille: () => [`Magnitude ${fr(m.magnitude, 1)}, foyer à ${m.profondeur} km`, rompu(m.secondes) ? `rupture : décalage ${fr(r.decalage, 2)} m, intensité ${ROMAINS[r.intensiteEpicentre]} à l’épicentre` : 'roches sous tension'],
      sismographe: () => [`${STATIONS.find((s) => s.id === m.station)!.nom}, ondes nommées : ${r.nomsJustes} sur 3`, m.temps >= DUREE_SISMO ? `écart S − P : ${fr(r.ecart, 1)} s, épicentre à ${fr(r.distance, 0)} km` : 'enregistrement en cours'],
      ondes: () => [`Onde ${m.onde} dans un ${m.milieu}`, `essais : ${m.essais.length} sur 4`],
      villes: () => [`${ville(m.ville).nom}, à ${ville(m.ville).d} km de l’épicentre`, m.tVille >= DUREE_VILLE ? `intensités justes : ${r.villesJustes} sur ${VILLES.length}` : 'secousse en cours'],
      globe: () => [`Sonde à ${fr(m.sonde, 0)} km : ${r.coucheSondee}`, `P : ${fr(r.vitesseP, 1)} km/s, S : ${fr(r.vitesseS, 1)} km/s ; couches : ${COUCHES.length - (aTrouver(m) ? COUCHES.length - m.couches.length : 0)} sur ${COUCHES.length}`],
      monde: () => ['Lieux bien classés', `${r.lieuxJustes} sur ${LIEUX.length}`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
