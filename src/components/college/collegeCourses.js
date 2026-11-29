// Mapping centralisé des cours structurés du Collège (6e à 3e)
// Aligne directement SymLab Collège avec les données complètes des cours (chapitres, exercices, simulations)

import { math6eData } from '@/app/courses/data/math6e';
import { svt6eData } from '@/app/courses/data/svt6e';
import { math5eData } from '@/app/courses/data/math5e';
import { svt5eData } from '@/app/courses/data/svt5e';
import { math4eData } from '@/app/courses/data/math4e';
import { pc4eData } from '@/app/courses/data/pc4e';
import { svt4eData } from '@/app/courses/data/svt4e';
import { math3eData } from '@/app/courses/data/math3e';
import { pc3eData } from '@/app/courses/data/pc3e';
import { svt3eData } from '@/app/courses/data/svt3e';

export const COLLEGE_COURSES_BY_CLASS = {
  '6e': {
    ma: math6eData,
    svt: svt6eData,
  },
  '5e': {
    ma: math5eData,
    svt: svt5eData,
  },
  '4e': {
    ma: math4eData,
    pc: pc4eData,
    svt: svt4eData,
  },
  '3e': {
    ma: math3eData,
    pc: pc3eData,
    svt: svt3eData,
  },
};

// Correspondance bidirectionnelle entre les 6 TP guidés et leur chapitre de cours officiel
export const TP_CHAPTER_MAP = {
  germination: { classe: '6e', subj: 'svt', chapterId: 'bio-t4-l8' },
  fractions: { classe: '5e', subj: 'ma', chapterId: 'alg-5e-03' },
  densite: { classe: '4e', subj: 'pc', chapterId: 'phys-4e-03' },
  pythagore: { classe: '4e', subj: 'ma', chapterId: 'geo-4e-10' },
  lentille: { classe: '3e', subj: 'pc', chapterId: 'phys-3e-01' },
  ph: { classe: '3e', subj: 'pc', chapterId: 'chim-3e-09' },
};

export function getTpIdForChapter(chapterId) {
  const entry = Object.entries(TP_CHAPTER_MAP).find(([, info]) => info.chapterId === chapterId);
  return entry ? entry[0] : null;
}

/**
 * Regroupe les chapitres d'un cours selon leur propriété `part` en conservant l'ordre d'origine.
 */
export function groupChaptersByPart(chapters = []) {
  const groups = [];
  const byPart = new Map();

  chapters.forEach((chapter, index) => {
    const partName = chapter.part || 'Programme général';
    if (!byPart.has(partName)) {
      const group = { part: partName, items: [] };
      byPart.set(partName, group);
      groups.push(group);
    }
    byPart.get(partName).items.push({ chapter, index });
  });

  return groups;
}

/**
 * Retire l'indentation commune d'un bloc Markdown multi-ligne pour éviter qu'il soit interprété comme bloc de code.
 */
export function stripMarkdownIndentation(str) {
  if (!str) return '';
  const lines = str.split('\n');
  if (lines.length > 0 && lines[0].trim() === '') {
    lines.shift();
  }

  let minIndent = Infinity;
  for (const line of lines) {
    if (line.trim().length > 0) {
      const indent = line.match(/^\s*/)[0].length;
      if (indent < minIndent) minIndent = indent;
    }
  }

  if (minIndent === Infinity || minIndent === 0) return lines.join('\n');
  return lines.map((line) => (line.length >= minIndent ? line.slice(minIndent) : line)).join('\n');
}
