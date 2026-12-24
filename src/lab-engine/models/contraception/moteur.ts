/** Moteur « éviter une grossesse ». */
import { definirMoteur } from '../../core/atelier';
import { temperature } from '../puberte/modele';
import { CAS, FEMMES, METHODES, SITES, VERSION_MODELE_CONTRACEPTION, duree, enTrop, grossesses, methode, nbConseils, nbPlaces, oublies, ovulation, type Contraception } from './modele';

export interface ResultatContraception {
  places: number;
  bonneMarque: boolean;
  oublies: number;
  enTrop: number;
  juste: boolean;
  temperature: number;
  grossesses: number;
  conseilles: number;
}
export type MesureContraception = Contraception & ResultatContraception & { texte: string; valeur: string };
export const moteurContraception = definirMoteur<Contraception, ResultatContraception, MesureContraception>({
  id: 'contraception',
  version: VERSION_MODELE_CONTRACEPTION,
  calculer: (m) => {
    const [o, t] = [oublies(m).length, enTrop(m).length];
    return {
      places: nbPlaces(m),
      bonneMarque: m.marque === ovulation(m),
      oublies: o,
      enTrop: t,
      juste: o === 0 && t === 0,
      temperature: temperature(m.jour, duree(m), false),
      grossesses: grossesses(m.essai, m.mois),
      conseilles: nbConseils(m),
    };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      methodes: () => ['Méthodes bien placées', `${r.places} sur ${METHODES.length}${m.reponses[m.methode] ? ` ; ${methode(m.methode).nom} : ${SITES[m.reponses[m.methode]!]}` : ''}`],
      fecondite: () => [`${FEMMES[m.femme].nom}, cycle de ${duree(m)} jours`, `ovulation marquée : ${m.marque ? `jour ${m.marque}` : 'non'} ; ${m.feconds.length} jour${m.feconds.length > 1 ? 's' : ''} colorié${m.feconds.length > 1 ? 's' : ''}, ${r.oublies} jours féconds oubliés`],
      efficacite: () => [`${m.essai === 'aucune' ? 'Sans méthode' : methode(m.essai).nom[0].toUpperCase() + methode(m.essai).nom.slice(1)}, ${Math.floor(m.mois)} mois`, `${r.grossesses} grossesses pour 100 couples`],
      conseils: () => ['Personnes bien conseillées', `${r.conseilles} sur ${CAS.length}`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
