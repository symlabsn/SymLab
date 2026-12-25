// Banque d'exercices : format, contrôles et correction des réponses numériques.
//
// Un exercice se rattache aux chapitres du programme officiel (références
// « programme:code » du module academic) et suit le circuit éditorial commun
// (version, statut, historique : module content). Ses questions ont un barème ;
// celles dont le résultat est un nombre déclarent `answer`, que la plateforme
// corrige seule et que les tests recalculent (tests/unit/exercices-reponses.test.js) ;
// les questions à choix déclarent `choix` (options et indice de la bonne réponse).
// Correction des réponses : correction.js. Guide de rédaction : docs/EXERCICES.md.

import { findItem, SUBJECTS } from '../academic/index.js';
import { LEVELS, SERIES_BY_LEVEL } from '../academic/niveaux.js';
import { editorialProblems } from '../content/index.js';
import { DIFFICULTIES } from './correction.js';

export * from './correction.js';

export const EXAM_LEVELS = { bfem: '3e', bac: 'Tle' };

const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const QUARTER = (x) => Number.isFinite(x) && x > 0 && Math.abs(x * 4 - Math.round(x * 4)) < 1e-9;

/** Une figure est une liste de tracés, avec un texte qui la décrit (lecteurs d'écran). */
function figureProblems(f) {
  const p = [];
  if (!f.alt || f.alt.length < 20) p.push('figure sans description');
  if (!(f.w > 0 && f.h > 0) || !Array.isArray(f.el) || !f.el.length) p.push('figure vide');
  if (JSON.stringify(f).includes('null')) p.push('figure avec une coordonnée invalide');
  return p;
}

/** Le programme d'une référence couvre-t-il cette série ? */
function refCovers(programme, series) {
  if (!programme.series) return true;
  return programme.series.includes(series) || programme.series.includes('S');
}

/**
 * Problèmes d'un exercice : format, rattachement au programme, barème, réponses.
 * Une liste vide signifie qu'il peut entrer dans le circuit éditorial.
 */
export function exerciseProblems(ex) {
  const p = [...editorialProblems(ex)];
  if (!ID.test(ex?.id || '')) p.push(`identifiant invalide : ${ex?.id}`);
  if (!ex?.title) p.push('titre absent');
  if (!SUBJECTS[ex?.subject]) p.push(`matière inconnue : ${ex?.subject}`);
  if (!LEVELS.includes(ex?.level)) p.push(`niveau inconnu : ${ex?.level}`);
  if (!DIFFICULTIES[ex?.difficulty]) p.push('difficulté absente (1, 2 ou 3)');
  if (!Number.isInteger(ex?.duration) || ex.duration <= 0) p.push('durée absente (minutes)');

  const allowed = SERIES_BY_LEVEL[ex?.level];
  if (allowed) {
    if (!Array.isArray(ex.series) || !ex.series.length) p.push('séries absentes (lycée)');
    else for (const s of ex.series) if (!allowed.includes(s)) p.push(`série non couverte en ${ex.level} : ${s}`);
  } else if (ex?.series) p.push('pas de série au collège');

  if (ex?.exam != null) {
    if (!EXAM_LEVELS[ex.exam]) p.push(`examen inconnu : ${ex.exam}`);
    else if (EXAM_LEVELS[ex.exam] !== ex.level) p.push(`le ${ex.exam.toUpperCase()} se prépare en ${EXAM_LEVELS[ex.exam]}`);
  }

  if (!Array.isArray(ex?.refs) || !ex.refs.length) p.push('aucun chapitre du programme (refs)');
  const programmes = [];
  for (const ref of ex?.refs || []) {
    const found = findItem(ref);
    if (!found) { p.push(`chapitre inconnu : ${ref}`); continue; }
    const prog = found.programme;
    programmes.push(prog);
    if (prog.subject !== ex.subject) p.push(`${ref} : autre matière`);
    if (prog.level !== ex.level) p.push(`${ref} : autre niveau`);
    if (prog.series && ex.series && !ex.series.some((s) => refCovers(prog, s))) p.push(`${ref} : aucune série de l’exercice`);
  }
  for (const s of ex?.series || []) {
    if (programmes.length && !programmes.some((prog) => refCovers(prog, s))) p.push(`aucun chapitre du programme de ${s}`);
  }

  if (ex?.figure) p.push(...figureProblems(ex.figure));
  if (ex?.statement?.includes('[figure]') && (!ex.figure || !ex.statement.includes('\n\n[figure]\n'))) p.push('repère [figure] sans figure, ou mal placé');

  const qs = ex?.questions;
  if (!Array.isArray(qs) || !qs.length) p.push('aucune question');
  const ids = new Set();
  for (const q of qs || []) {
    if (!q.id || ids.has(q.id)) p.push(`question sans identifiant unique : ${q.id}`);
    ids.add(q.id);
    if (!q.text) p.push(`question ${q.id} : énoncé absent`);
    if (!q.solution) p.push(`question ${q.id} : corrigé absent`);
    if (!QUARTER(q.points)) p.push(`question ${q.id} : barème invalide (quarts de point)`);
    if (q.answer) {
      const { value, tolerance = 0 } = q.answer;
      if (!Number.isFinite(value)) p.push(`question ${q.id} : réponse non numérique`);
      if (!Number.isFinite(tolerance) || tolerance < 0) p.push(`question ${q.id} : tolérance invalide`);
    }
    if (q.choix) {
      const { options, correct } = q.choix;
      if (q.answer) p.push(`question ${q.id} : réponse numérique et choix à la fois`);
      if (!Array.isArray(options) || options.length < 2 || options.some((o) => !o)) p.push(`question ${q.id} : options invalides`);
      else if (new Set(options).size !== options.length) p.push(`question ${q.id} : deux options identiques`);
      if (!Number.isInteger(correct) || !options?.[correct]) p.push(`question ${q.id} : bonne réponse absente`);
    }
    for (const f of [q.figure, q.figureCorrige]) if (f) p.push(...figureProblems(f).map((x) => `question ${q.id} : ${x}`));
  }
  return p;
}
