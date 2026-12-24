/** Moteur « transmission des caractères héréditaires ». */
import { definirMoteur, fr } from '../../core/atelier';
import { CARACTERES, DOSSIERS, FAMILLE, ROBES, VERDICTS, VERSION_MODELE_HEREDITE, bienClasses, chromosomes, compter, robeDuPetit, verdictsJustes, type Heredite, type Robe } from './modele';

export interface ResultatHeredite {
  classes: number;
  petit: Robe | null;
  nombre: number;
  conclusions: number;
  filles: number;
  garcons: number;
  avec: number;
  sans: number;
}
export type MesureHeredite = Heredite & ResultatHeredite & { texte: string; valeur: string };
export const moteurHeredite = definirMoteur<Heredite, ResultatHeredite, MesureHeredite>({
  id: 'heredite',
  version: VERSION_MODELE_HEREDITE,
  calculer: (m) => ({ classes: bienClasses(m), petit: m.avance >= 4 ? robeDuPetit(m.noyau) : null, nombre: chromosomes(m.dossier).length, conclusions: verdictsJustes(m), ...compter(m.naissances) }),
  mesurer(m, r) {
    const [texte, valeur] = {
      caracteres: () => ['Caractères bien classés', `${r.classes} sur ${CARACTERES.length}`],
      famille: () => ['Famille testée au PTC', `${m.testes.length} personnes sur ${FAMILLE.length}${m.surprise ? ' ; Astou ne sent rien, ses deux parents sentent' : ''}`],
      noyau: () => [`Noyau de souris ${m.noyau}, cytoplasme de souris ${m.noyau === 'blanche' ? 'grise' : 'blanche'}`, r.petit ? `petit ${ROBES[r.petit]}` : `étape ${Math.floor(m.avance)} sur 4`],
      caryotype: () => [DOSSIERS[m.dossier].nom, `${r.nombre} chromosomes ; ${m.verdicts[m.dossier] ? VERDICTS[m.verdicts[m.dossier]!] : 'pas encore de conclusion'}`],
      loterie: () => [`${m.naissances} naissances`, m.naissances ? `${r.filles} filles et ${r.garcons} garçons ; ${r.sans} ne sentent pas le PTC (${fr((100 * r.sans) / m.naissances, 0)} %)` : 'aucune naissance'],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
