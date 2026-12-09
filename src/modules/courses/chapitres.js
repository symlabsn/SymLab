// Catalogue des chapitres de la bibliothèque V2 : classe → matière → partie → chapitre.
// Chaque chapitre vient du référentiel des programmes (module academic) ; sa fiche dit
// où il en est (statut du circuit éditorial) et quelles ressources existent.
import { itemsOf, programmeOf } from '../academic/index.js';
import { problemesStatut, STATUT_IDS } from '../content/index.js';
import { FICHES_PAR_PROGRAMME } from './fiches/index.js';

/** Classes de la bibliothèque, dans l'ordre du prompt maître, avec niveau et série du référentiel. */
export const CLASSES_BIBLIO = [
  { id: '6e', label: '6e', nom: 'Sixième', cycle: 'college', level: '6e', series: null },
  { id: '5e', label: '5e', nom: 'Cinquième', cycle: 'college', level: '5e', series: null },
  { id: '4e', label: '4e', nom: 'Quatrième', cycle: 'college', level: '4e', series: null },
  { id: '3e', label: '3e', nom: 'Troisième', cycle: 'college', level: '3e', series: null, examen: 'BFEM' },
  { id: '2nde-s', label: '2nde S', nom: 'Seconde S', cycle: 'lycee', level: '2nde', series: 'S' },
  { id: '1re-s1', label: '1re S1', nom: 'Première S1', cycle: 'lycee', level: '1ère', series: 'S1' },
  { id: '1re-s2', label: '1re S2', nom: 'Première S2', cycle: 'lycee', level: '1ère', series: 'S2' },
  { id: 'tle-s1', label: 'Tle S1', nom: 'Terminale S1', cycle: 'lycee', level: 'Tle', series: 'S1', examen: 'BAC' },
  { id: 'tle-s2', label: 'Tle S2', nom: 'Terminale S2', cycle: 'lycee', level: 'Tle', series: 'S2', examen: 'BAC' },
];

/** Matières, dans l'ordre du prompt maître, avec la clé du référentiel. */
export const MATIERES_V2 = [
  { id: 'mathematiques', subject: 'maths', label: 'Mathématiques', teinte: 'ma' },
  { id: 'physique-chimie', subject: 'pc', label: 'Physique-Chimie', teinte: 'pc' },
  { id: 'svt', subject: 'svt', label: 'SVT', nomLong: 'Sciences de la vie et de la Terre', teinte: 'svt' },
];

export const classeBiblio = (id) => CLASSES_BIBLIO.find((c) => c.id === id) || null;
export const matiereV2 = (id) => MATIERES_V2.find((m) => m.id === id) || null;

/** Programme d'une classe et d'une matière, ou null si la matière n'y est pas enseignée. */
export function programmeDe(classeId, matiereId) {
  const c = classeBiblio(classeId);
  const m = matiereV2(matiereId);
  if (!c || !m) return null;
  return programmeOf(c.level, m.subject, c.series || undefined);
}

const sansAccents = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Adresse lisible d'un chapitre : « a1-nombres-decimaux-arithmetiques ». */
export function slugChapitre(item) {
  const titre = sansAccents(item.title).toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${item.code.toLowerCase()}-${titre}`.slice(0, 80).replace(/-$/, '');
}

/** Fiche d'un chapitre (« maths-6e:A1 ») avec ses valeurs par défaut. */
export function ficheDe(ref) {
  const [programmeId, code] = String(ref).split(':');
  const f = FICHES_PAR_PROGRAMME[programmeId]?.[code] || {};
  return {
    statut: f.statut || 'not_started',
    contenu: !!f.contenu,
    ancienCours: f.ancienCours || null,
    simulations: f.simulations || [],
    tp: f.tp || null,
    validations: f.validations || [],
  };
}

/** Chapitres d'une classe et d'une matière, rangés par partie du programme. */
export function chapitresDe(classeId, matiereId) {
  const programme = programmeDe(classeId, matiereId);
  if (!programme) return [];
  return programme.parts.map((part) => ({
    titre: part.title,
    groupe: part.group,
    chapitres: part.items.map((item) => ({
      ...item,
      slug: slugChapitre(item),
      fiche: ficheDe(item.ref),
    })),
  }));
}

/** Retrouve un chapitre par son adresse dans la bibliothèque, ou null. */
export function trouverChapitre(classeId, matiereId, slug) {
  for (const part of chapitresDe(classeId, matiereId)) {
    const i = part.chapitres.findIndex((ch) => ch.slug === slug);
    if (i >= 0) {
      const tous = chapitresDe(classeId, matiereId).flatMap((p) => p.chapitres);
      const j = tous.findIndex((ch) => ch.slug === slug);
      return { programme: programmeDe(classeId, matiereId), partie: part, chapitre: part.chapitres[i], precedent: tous[j - 1] || null, suivant: tous[j + 1] || null };
    }
  }
  return null;
}

/** Première classe et matière où se trouve un chapitre (« maths-6e:A1 »), ou null. */
export function chapitreParRef(ref) {
  const [programmeId, code] = String(ref).split(':');
  for (const c of CLASSES_BIBLIO) {
    for (const m of MATIERES_V2) {
      if (programmeDe(c.id, m.id)?.id !== programmeId) continue;
      for (const part of chapitresDe(c.id, m.id)) {
        const chapitre = part.chapitres.find((x) => x.code === code);
        if (chapitre) return { classe: c, matiere: m, chapitre };
      }
    }
  }
  return null;
}

/** Nombre de chapitres par statut pour une classe et une matière (vide si non enseignée). */
export function couvertureDe(classeId, matiereId) {
  const compte = Object.fromEntries(STATUT_IDS.map((s) => [s, 0]));
  const chapitres = chapitresDe(classeId, matiereId).flatMap((p) => p.chapitres);
  for (const ch of chapitres) compte[ch.fiche.statut] += 1;
  return { total: chapitres.length, parStatut: compte, programme: programmeDe(classeId, matiereId) };
}

/** Problèmes des fiches : chapitre absent du référentiel, statut injustifié. Vide = cohérent. */
export function problemesFiches() {
  const problems = [];
  for (const [programmeId, fiches] of Object.entries(FICHES_PAR_PROGRAMME)) {
    for (const [code, f] of Object.entries(fiches)) {
      const ref = `${programmeId}:${code}`;
      const existe = CLASSES_BIBLIO.some((c) => MATIERES_V2.some((m) => {
        const p = programmeDe(c.id, m.id);
        return p?.id === programmeId && itemsOf(p).some((it) => it.code === code);
      }));
      if (!existe) problems.push(`${ref} : chapitre absent du référentiel`);
      for (const p of problemesStatut({ statut: f.statut || 'not_started', validations: f.validations })) problems.push(`${ref} : ${p}`);
    }
  }
  return problems;
}
