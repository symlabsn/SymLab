'use client';
// Schémas interactifs de physique-chimie 3e : un mode par notion, choisi par la page du chapitre.
import { Charges, Noeud } from './labo3e/charges';
import { ObjetColore, Prisme } from './labo3e/couleurs';
import { Cinetique, Facture } from './labo3e/energie';
import { Concentration, Dilution } from './labo3e/solutions';
import { EchellePH, Neutralisation } from './labo3e/acides';
import { Dihydrogene, ReactionMetal } from './labo3e/metaux';
import { ChaineCarbonee, FlammeAir } from './labo3e/hydrocarbures';
import { Equilibre, VecteurForce } from './labo3e/forces';
import { Association, FilResistant } from './labo3e/resistances';
import { Puissance, TravailForce } from './labo3e/travail';
import { Construction, Oeil } from './labo3e/optique';

const MODES = { lentille: Construction, oeil: Oeil, prisme: Prisme, objet: ObjetColore, force: VecteurForce, equilibre: Equilibre, travail: TravailForce, puissance: Puissance, charges: Charges, noeud: Noeud, fil: FilResistant, association: Association, cinetique: Cinetique, facture: Facture, concentration: Concentration, dilution: Dilution, ph: EchellePH, neutralisation: Neutralisation, metaux: ReactionMetal, dihydrogene: Dihydrogene, chaine: ChaineCarbonee, flamme: FlammeAir };
export default function Labo3e({ mode = 'lentille', ...props }) {
  const Mode = MODES[mode] ?? Construction;
  return <Mode {...props} />;
}
