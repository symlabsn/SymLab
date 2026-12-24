/** Moteur « de la fécondation à la naissance ». */
import { definirMoteur, fr } from '../../core/atelier';
import { BOITES, ETAPES, ETATS, SENS, SUBSTANCES, VERSION_MODELE_GROSSESSE, cellulesBoite, etatEmbryon, longueur, masse, nbJustes, ouvertureCol, stade, type Etat, type Grossesse } from './modele';

export interface ResultatGrossesse {
  cellules: number;
  etat: Etat;
  lieu: string;
  longueur: number;
  masse: number;
  stade: string;
  justes: number;
  col: number;
}
export type MesureGrossesse = Grossesse & ResultatGrossesse & { texte: string; valeur: string };
export const texteMasse = (g: number) => (g >= 1000 ? `${fr(g / 1000, 1)} kg` : `${fr(g, g < 10 ? 1 : 0)} g`);
export const moteurGrossesse = definirMoteur<Grossesse, ResultatGrossesse, MesureGrossesse>({
  id: 'grossesse',
  version: VERSION_MODELE_GROSSESSE,
  calculer: (m) => {
    const etat = etatEmbryon(m.jour);
    return { cellules: cellulesBoite(m.boite, m.heure), etat, lieu: ETATS[etat].lieu, longueur: longueur(m.mois), masse: masse(m.mois), stade: stade(m.mois), justes: nbJustes(m), col: ouvertureCol(m.naissance) };
  },
  mesurer(m, r) {
    const s = SUBSTANCES.find((x) => x.id === m.substance)!;
    const [texte, valeur] = {
      rencontre: () => [`${BOITES[m.boite].nom[0].toUpperCase()}${BOITES[m.boite].nom.slice(1)} (${BOITES[m.boite].contenu}), ${fr(m.heure, 0)} h`, r.cellules ? `œuf formé, ${r.cellules} cellule${r.cellules > 1 ? 's' : ''}` : 'aucun œuf'],
      voyage: () => [`Jour ${fr(Math.floor(m.jour), 0)}`, `${ETATS[r.etat].nom}, dans ${r.lieu === 'trompe' ? 'la trompe' : 'l’utérus'}`],
      croissance: () => [`${fr(m.mois, 0)} mois (${r.stade})`, `${fr(r.longueur, 1)} cm, ${texteMasse(r.masse)}`],
      echanges: () => [`Placenta : ${s.nom}`, m.reponses[s.id] ? SENS[m.reponses[s.id]] : 'sans réponse'],
      naissance: () => ['Naissance', m.faites ? ETAPES[m.faites - 1].nom : 'pas commencée'],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
