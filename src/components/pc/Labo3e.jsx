'use client';
// Schémas interactifs de physique-chimie 3e : un mode par notion, choisi par la page du chapitre.
import { Construction, Oeil } from './labo3e/optique';

const MODES = { lentille: Construction, oeil: Oeil };
export default function Labo3e({ mode = 'lentille', ...props }) {
  const Mode = MODES[mode] ?? Construction;
  return <Mode {...props} />;
}
