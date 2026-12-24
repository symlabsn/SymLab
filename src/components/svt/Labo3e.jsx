'use client';
// Schémas interactifs de SVT 3e : un mode par notion, choisi par la page de la leçon.
import { Freinage, Reaction } from './labo3e/nerveux';

const MODES = { reaction: Reaction, freinage: Freinage };
export default function Labo3e({ mode = 'reaction', ...props }) {
  const Mode = MODES[mode] ?? Reaction;
  return <Mode {...props} />;
}
