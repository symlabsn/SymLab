// Référentiel des programmes officiels du Sénégal : mathématiques, sciences
// physiques et SVT, de la 6e à la Terminale (seconde S, puis séries S1 et S2).
// Les cours, exercices, simulations et investigations s'y rattachent par une
// référence stable « programme:code », par exemple « pc-3e:P6 ».

import { LEVELS, SERIES } from '../niveaux.js';
import { MATHEMATIQUES } from './mathematiques.js';
import { PHYSIQUE_CHIMIE } from './physique-chimie.js';
import { CONFIDENCE, SOURCES } from './sources.js';
import { SVT } from './svt.js';

export { CONFIDENCE, SOURCES };

export const SUBJECTS = {
  maths: { label: 'Mathématiques', firstLevel: '6e' },
  pc: { label: 'Sciences physiques', firstLevel: '4e' },
  svt: { label: 'Sciences de la vie et de la Terre', firstLevel: '6e' },
};

const RAW = { maths: MATHEMATIQUES, pc: PHYSIQUE_CHIMIE, svt: SVT };

function normalize(subject, p) {
  return {
    ...p,
    subject,
    series: p.series || null,
    weeklyHours: p.weeklyHours ?? null,
    announcedHours: p.announcedHours ?? null,
    parts: p.parts.map(([title, rows, meta = {}]) => ({
      title,
      group: meta.group || null,
      announcedHours: meta.hours ?? null,
      items: rows.map(([code, label, hours]) => ({ code, title: label, hours: hours ?? null, ref: `${p.id}:${code}` })),
    })),
  };
}

/** Tous les programmes, normalisés, dans l'ordre des niveaux. */
export const PROGRAMMES = Object.entries(RAW)
  .flatMap(([subject, list]) => list.map((p) => normalize(subject, p)))
  .sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));

const BY_ID = new Map(PROGRAMMES.map((p) => [p.id, p]));

/** Programme par identifiant (« pc-3e »), ou null. */
export function programmeById(id) {
  return BY_ID.get(id) || null;
}

/**
 * Programmes qui correspondent aux critères. Une série couverte (« S2 ») retient
 * les programmes de cette série, ceux de la seconde S et ceux du collège (sans
 * série) ; une série non couverte (« S4 », « L2 ») ne retient aucun programme de lycée.
 */
export function programmesFor({ level, subject, series } = {}) {
  return PROGRAMMES.filter((p) =>
    (!level || p.level === level)
    && (!subject || p.subject === subject)
    && (!series || !p.series || p.series.includes(series) || (SERIES.includes(series) && p.series.includes('S'))));
}

/** Le programme d'une matière pour un niveau (et une série au lycée), ou null. */
export function programmeOf(level, subject, series) {
  return programmesFor({ level, subject, series })[0] || null;
}

/** Les chapitres ou leçons d'un programme, à plat. */
export function itemsOf(programme) {
  return programme ? programme.parts.flatMap((part) => part.items) : [];
}

/** Retrouve un chapitre par sa référence « programme:code ». */
export function findItem(ref) {
  const i = String(ref || '').indexOf(':');
  if (i < 0) return null;
  const programme = programmeById(ref.slice(0, i));
  const code = ref.slice(i + 1);
  for (const part of programme?.parts || []) {
    const item = part.items.find((it) => it.code === code);
    if (item) return { programme, part, item };
  }
  return null;
}

/** Heures connues d'un programme : total des chapitres renseignés, et s'ils le sont tous. */
export function hoursOf(programme) {
  const items = itemsOf(programme);
  const known = items.filter((it) => it.hours != null);
  return { total: known.reduce((s, it) => s + it.hours, 0), complete: items.length > 0 && known.length === items.length };
}

/** Niveaux où une matière est enseignée (les sciences physiques commencent en 4e). */
export function levelsOf(subject) {
  const first = SUBJECTS[subject] ? LEVELS.indexOf(SUBJECTS[subject].firstLevel) : -1;
  return first < 0 ? [] : LEVELS.slice(first);
}
