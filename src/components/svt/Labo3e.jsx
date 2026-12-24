'use client';
// Schémas interactifs de SVT 3e : un mode par notion, choisi par la page de la leçon.
import { Freinage, Reaction } from './labo3e/nerveux';
import { OeilVerre, PointAveugle } from './labo3e/vision';

const MODES = { reaction: Reaction, freinage: Freinage, 'point-aveugle': PointAveugle, oeil: OeilVerre };
export default function Labo3e({ mode = 'reaction', ...props }) {
  const Mode = MODES[mode] ?? Reaction;
  return <Mode {...props} />;
}
