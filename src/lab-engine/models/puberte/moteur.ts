/** Moteur « puberté et rôle des organes génitaux ». */
import { definirMoteur, fr } from '../../core/atelier';
import { BETES, ORGANES, PHASES, TRAITEMENTS, VERSION_MODELE_PUBERTE, bienClasses, caractere, corpsJaune, follicule, gain, jourDuCycle, jourOvulation, muqueuse, phase, signe, taille, temperature, type Phase, type Puberte } from './modele';

export interface ResultatPuberte {
  fille: number;
  garcon: number;
  classes: number;
  mesure: number;
  signe: boolean;
  phase: Phase;
  jourCycle: number;
  ovulation: number;
  temperature: number;
  muqueuse: number;
  follicule: number;
  corpsJaune: number;
}
export type MesurePuberte = Puberte & ResultatPuberte & { texte: string; valeur: string };
export const moteurPuberte = definirMoteur<Puberte, ResultatPuberte, MesurePuberte>({
  id: 'puberte',
  version: VERSION_MODELE_PUBERTE,
  calculer: (m) => ({
    fille: taille('fille', m.age),
    garcon: taille('garcon', m.age),
    classes: bienClasses(m),
    mesure: caractere(m.bete, m.traitement, m.semaine),
    signe: signe(m.bete, m.traitement, m.semaine),
    phase: phase(m.jour, m.duree, m.enceinte),
    jourCycle: Math.floor(jourDuCycle(m.jour, m.duree, m.enceinte)),
    ovulation: jourOvulation(m.duree),
    temperature: temperature(m.jour, m.duree, m.enceinte),
    muqueuse: muqueuse(m.jour, m.duree, m.enceinte),
    follicule: follicule(m.jour, m.duree, m.enceinte),
    corpsJaune: corpsJaune(m.jour, m.duree, m.enceinte),
  }),
  mesurer(m, r) {
    const b = BETES[m.bete];
    const [texte, valeur] = {
      croissance: () => [`À ${fr(m.age, 0)} ans`, `fille ${fr(r.fille, 0)} cm (+${fr(gain('fille', m.age), 1)} cm par an), garçon ${fr(r.garcon, 0)} cm (+${fr(gain('garcon', m.age), 1)} cm par an)`],
      organes: () => ['Organes retrouvés', `${m.trouves.length} sur ${ORGANES.length}`],
      ablation: () => [`${b.nom[0].toUpperCase()}${b.nom.slice(1)}, ${TRAITEMENTS[m.traitement]}, semaine ${fr(m.semaine, 0)}`, `${b.mesure} : ${fr(r.mesure, 1)} ${b.unite}, ${r.signe ? b.signe : b.sansSigne}`],
      cycle: () => [`Cycle de ${m.duree} jours, jour ${Math.floor(m.jour)} : ${PHASES[r.phase]}`, `${fr(r.temperature, 1)} °C, muqueuse ${fr(r.muqueuse, 0)} mm`],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
