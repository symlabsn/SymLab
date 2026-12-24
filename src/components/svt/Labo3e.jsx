'use client';
// Schémas interactifs de SVT 3e : un mode par notion, choisi par la page de la leçon.
import { AnticorpsBebe, VillageVaccine } from './labo3e/aide';
import { CompteurT4, FenetreTest } from './labo3e/vih';
import { Avant, Moitie } from './labo3e/chronologie';
import { BilanLevure, DouceChaleur } from './labo3e/fermentation';
import { AnalyseSang, OrganeEnleve } from './labo3e/defense';
import { CarteMystere, DonRecu } from './labo3e/groupes';
import { DeuxInjections, SerumProtege } from './labo3e/immunite';
import { BoireSuer, SeuilGlucose } from './labo3e/rein';
import { JourneeEnergie, RetourCalme } from './labo3e/effort';
import { Durees, Fleches } from './labo3e/cycle';
import { Profondeur, Serrer } from './labo3e/metamorphisme';
import { Freinage, Reaction } from './labo3e/nerveux';
import { Plancher, Rencontre } from './labo3e/plaques';
import { OeilVerre, PointAveugle } from './labo3e/vision';

const MODES = { 'journee-energie': JourneeEnergie, 'retour-calme': RetourCalme, reaction: Reaction, freinage: Freinage, 'point-aveugle': PointAveugle, oeil: OeilVerre, rencontre: Rencontre, plancher: Plancher, profondeur: Profondeur, serrer: Serrer, fleches: Fleches, durees: Durees, avant: Avant, moitie: Moitie, 'bilan-levure': BilanLevure, 'douce-chaleur': DouceChaleur, 'seuil-glucose': SeuilGlucose, 'boire-suer': BoireSuer, 'serum-protege': SerumProtege, 'deux-injections': DeuxInjections, 'analyse-sang': AnalyseSang, 'organe-enleve': OrganeEnleve, 'don-recu': DonRecu, 'carte-mystere': CarteMystere, 'village-vaccine': VillageVaccine, 'anticorps-bebe': AnticorpsBebe, 'compteur-t4': CompteurT4, 'fenetre-test': FenetreTest };
export default function Labo3e({ mode = 'reaction', ...props }) {
  const Mode = MODES[mode] ?? Reaction;
  return <Mode {...props} />;
}
