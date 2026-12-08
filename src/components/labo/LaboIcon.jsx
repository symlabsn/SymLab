'use client';

import { Droplets, FlaskConical, Gauge, HeartPulse, NotebookPen, Ruler, Timer, Zap } from 'lucide-react';

const ICONS = { Droplets, FlaskConical, Gauge, HeartPulse, NotebookPen, Ruler, Timer, Zap };

/** Noms d'icônes utilisables dans le catalogue des investigations. */
export const LABO_ICON_NAMES = Object.keys(ICONS);

/** Icône d'une investigation à partir de son nom (les définitions restent des données pures). */
export function LaboIcon({ name, size = 20, ...rest }) {
  const Icon = ICONS[name] || FlaskConical;
  return <Icon size={size} aria-hidden="true" {...rest} />;
}
