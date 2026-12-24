/** Moteur « le sang ». */
import { definirMoteur, fr } from '../../core/atelier';
import { DOSSIERS, NOM_MALADIE, VERSION_MODELE_SANG, chute, debit, nbJustes, nette, serum, type Analyse, type Sang } from './modele';

export interface ResultatSang {
  net: boolean;
  analyse: Analyse;
  plasma: number;
  serum: number;
  debit: number;
  justes: number;
}
export type MesureSang = Sang & ResultatSang & { texte: string; valeur: string };
export const moteurSang = definirMoteur<Sang, ResultatSang, MesureSang>({
  id: 'sang-composition',
  version: VERSION_MODELE_SANG,
  calculer: (m) => {
    const analyse = DOSSIERS[m.patient].analyse;
    return { net: nette(m), analyse, plasma: chute(m.heures) * (1 - analyse.hematocrite - analyse.blancs) * 100, serum: serum(m.heures) * 100, debit: debit(m.patient, m.o2) * 100, justes: nbJustes(m) };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      vaisseau: () => [`Petit vaisseau, patient ${m.patient}, dioxygène ${m.o2 ? 'normal' : 'faible'}`, `débit ${fr(r.debit, 0)} %`],
      frottis: () => [`Frottis du patient ${m.patient}, ×${m.objectif * 10}`, `${m.trouvees.length} type${m.trouvees.length > 1 ? 's' : ''} de cellules reconnu${m.trouvees.length > 1 ? 's' : ''}`],
      tubes: () => [`Tubes du patient ${m.patient}, ${fr(m.heures, 0)} h`, `plasma ${fr(r.plasma, 0)} %, sérum ${fr(r.serum, 0)} %`],
      analyse: () => [`Analyse du patient ${m.patient} : ${m.conclusions[m.patient] ? NOM_MALADIE[m.conclusions[m.patient]!] : 'sans conclusion'}`, `${fr(r.analyse.hematies / 1e6, 1)} millions d’hématies par mm³`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
