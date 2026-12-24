/** Moteur « ressources naturelles ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_RESSOURCES, anneesRestantes, etatStock, extraction, journee, nbJustes, priseAnnuelle, renouvellement, type EtatStock, type Journee, type Ressources } from './modele';

export interface ResultatRessources {
  justes: number;
  nes: number;
  pris: number;
  etat: EtatStock;
  extraction: number;
  restantes: number;
  jour: Journee;
}
export type MesureRessources = Ressources & ResultatRessources & { texte: string; valeur: string };
export const moteurRessources = definirMoteur<Ressources, ResultatRessources, MesureRessources>({
  id: 'ressources-naturelles',
  version: VERSION_MODELE_RESSOURCES,
  calculer: (m) => ({ justes: nbJustes(m), nes: renouvellement(m), pris: priseAnnuelle(m), etat: etatStock(m.stock), extraction: extraction(m), restantes: anneesRestantes(m), jour: journee(m) }),
  mesurer(m, r) {
    const [texte, valeur] = {
      carte: () => [`Carte : ${r.justes} ressources bien classées`, `${r.justes} sur 12`],
      gestion: () =>
        m.exploitee === 'poissons'
          ? [`Pêche, ${m.pirogues} pirogues${m.repos ? ', repos biologique' : ''}${m.petits ? ', petits poissons pris' : ''}, année ${m.annee}`, `stock ${fr(m.stock, 0)} t`]
          : [`Gisement, ${fr(r.extraction, 0)} milliers de t par an, année ${m.annee}`, `réserve ${fr(m.reserve, 0)} milliers de t`],
      energie: () => [`${m.panneaux} panneaux, ${m.eoliennes} éolienne${m.eoliennes > 1 ? 's' : ''}, batterie ${m.batterie} kWh, groupe ${m.groupe ? 'prêt' : 'arrêté'}`, r.jour.coupures ? `${r.jour.coupures} h de coupure` : `${fr(r.jour.litres, 1)} L de gazole par jour`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
