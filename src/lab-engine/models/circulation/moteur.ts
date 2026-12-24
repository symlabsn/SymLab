/** Moteur « la circulation du sang ». */
import { definirMoteur, fr } from '../../core/atelier';
import { EFFORTS, PHASES, STATIONS, TISSUS, VERSION_MODELE_CIRCULATION, debit, echange, volumeUtile, type Circulation, type Teneur } from './modele';

export interface ResultatCirculation {
  bpm: number;
  volume: number;
  debit: number;
  station: string;
  riche: boolean;
  echange: Teneur;
}
export type MesureCirculation = Circulation & ResultatCirculation & { texte: string; valeur: string };
export const moteurCirculation = definirMoteur<Circulation, ResultatCirculation, MesureCirculation>({
  id: 'circulation-sang',
  version: VERSION_MODELE_CIRCULATION,
  calculer: (m) => {
    const bpm = EFFORTS[m.effort].bpm;
    const volume = volumeUtile(m);
    const s = STATIONS[m.etape];
    return { bpm, volume, debit: debit(bpm, volume), station: s.nom, riche: s.riche, echange: echange(m.tissu) };
  },
  mesurer(m, r) {
    const signe = (x: number) => (x > 0 ? `+${fr(x, 0)}` : fr(x, 0));
    const [texte, valeur] = {
      coeur: () => [`Cœur : ${PHASES[m.phase].nom}${m.fuite ? ', valvule qui ferme mal' : ''}`, `${fr(r.volume, 0)} mL par battement`],
      circuit: () => [`Goutte de sang : ${r.station}`, `${m.franchies} étape${m.franchies > 1 ? 's' : ''}, sang ${r.riche ? 'riche' : 'pauvre'} en O₂`],
      echanges: () => [`Échanges : ${TISSUS[m.tissu].nom}`, `O₂ ${signe(r.echange.o2)} mL, CO₂ ${signe(r.echange.co2)} mL, glucose ${signe(r.echange.glucose)} mg`],
      effort: () => [`Débit ${EFFORTS[m.effort].nom}, ${r.bpm} battements par minute`, `${fr(r.debit / 1000, 1)} L par minute`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
