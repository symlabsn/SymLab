'use client';
// Schémas interactifs de physique-chimie 3e : un mode par notion, choisi par la page du chapitre.
import { ObjetColore, Prisme } from './labo3e/couleurs';
import { Equilibre, VecteurForce } from './labo3e/forces';
import { Puissance, TravailForce } from './labo3e/travail';
import { Construction, Oeil } from './labo3e/optique';

const MODES = { lentille: Construction, oeil: Oeil, prisme: Prisme, objet: ObjetColore, force: VecteurForce, equilibre: Equilibre, travail: TravailForce, puissance: Puissance };
export default function Labo3e({ mode = 'lentille', ...props }) {
  const Mode = MODES[mode] ?? Construction;
  return <Mode {...props} />;
}
