/** Moteur « volcanisme ». */
import { definirMoteur, fr } from '../../core/atelier';
import { JOUR_ERUPTION, PARTIES, PATES, PHASES, PRODUITS, STYLES, VERSION_MODELE_VOLCAN, VOLCANS, explosif, exposant, gonflement, hauteurProjections, maquette, nbProduits, nbVolcans, phase, seismes, style, temperatureMagma, vitesseLave, type Genre, type Style, type Volcanisme } from './modele';

export interface ResultatVolcan { distance: number; hauteurMaquette: number; genre: Genre; style: Style; viscosite: number; temperature: number; vitesse: number; hauteur: number; seismes: number; gonflement: number; produits: number; volcans: number }
export type MesureVolcan = Volcanisme & ResultatVolcan & { texte: string; valeur: string };
export const hauteurDite = (h: number) => (h >= 1000 ? `${fr(h / 1000, 1)} km` : `${fr(h, 0)} m`);
export const moteurVolcan = definirMoteur<Volcanisme, ResultatVolcan, MesureVolcan>({
  id: 'volcan',
  version: VERSION_MODELE_VOLCAN,
  calculer(m) {
    const q = maquette(m.pate, m.comprimes);
    return { distance: q.distance, hauteurMaquette: q.hauteur, genre: explosif(m.silice, m.gaz) ? 'explosif' : 'effusif', style: style(m.silice, m.gaz), viscosite: exposant(m.silice), temperature: temperatureMagma(m.silice), vitesse: vitesseLave(m.silice), hauteur: hauteurProjections(m.silice, m.gaz), seismes: seismes(m.jour), gonflement: gonflement(m.jour, m.gaz), produits: nbProduits(m), volcans: nbVolcans(m) };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      maquette: () => [`${PATES[m.pate]}, ${m.comprimes} comprimé${m.comprimes > 1 ? 's' : ''}, ${fr(m.secondes, 0)} s`, m.secondes >= 8 ? `coulée ${r.distance} cm, projections ${r.hauteurMaquette} cm` : 'essai en cours'],
      eruption: () => [`Magma à ${m.silice} % de silice, ${m.gaz} % de gaz, jour ${fr(m.jour, 0)}`, m.jour < JOUR_ERUPTION ? `${PHASES[phase(m.jour)]} : ${r.seismes} séismes par jour, sol gonflé de ${fr(r.gonflement, 0)} cm` : `éruption ${r.genre === 'explosif' ? 'explosive' : 'effusive'} : ${STYLES[r.style]}`],
      coupe: () => ['Parties du volcan trouvées', `${m.trouves.length} sur ${PARTIES.length}`],
      produits: () => ['Produits bien rangés', `${r.produits} sur ${PRODUITS.length}`],
      monde: () => ['Volcans bien classés', `${r.volcans} sur ${VOLCANS.length}`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
