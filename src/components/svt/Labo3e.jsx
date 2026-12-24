'use client';
// Schémas interactifs de SVT 3e : un mode par notion, choisi par la page de la leçon.
import { Profondeur, Serrer } from './labo3e/metamorphisme';
import { Freinage, Reaction } from './labo3e/nerveux';
import { Plancher, Rencontre } from './labo3e/plaques';
import { OeilVerre, PointAveugle } from './labo3e/vision';

const MODES = { reaction: Reaction, freinage: Freinage, 'point-aveugle': PointAveugle, oeil: OeilVerre, rencontre: Rencontre, plancher: Plancher, profondeur: Profondeur, serrer: Serrer };
export default function Labo3e({ mode = 'reaction', ...props }) {
  const Mode = MODES[mode] ?? Reaction;
  return <Mode {...props} />;
}
