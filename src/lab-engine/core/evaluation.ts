/**
 * Experiment Evaluation Engine — correction des questions d'analyse (les réponses chiffrées
 * sont comparées aux mesures de l'élève, pas à une valeur toute faite), progression dans le
 * protocole et réussite des défis.
 */
import type { Experience, ModeExperience, QuestionAnalyse } from './types';
import { lireNombre, nombreFr, decimalesPour } from './unites';

export type EtatReponse = 'sans-reponse' | 'juste' | 'fausse' | 'en-attente';

export function corriger<S>(q: QuestionAnalyse<S>, reponse: string | undefined, s: S): { etat: EtatReponse; attendu: string | null } {
  if (q.type === 'choix') {
    if (reponse === undefined || reponse === '') return { etat: 'sans-reponse', attendu: null };
    return { etat: Number(reponse) === q.correct ? 'juste' : 'fausse', attendu: q.options?.[q.correct ?? -1] ?? null };
  }
  const attendu = q.attendu ? q.attendu(s) : null;
  if (!reponse || !reponse.trim()) return { etat: 'sans-reponse', attendu: null };
  if (attendu === null) return { etat: 'en-attente', attendu: null };
  const texte = `${nombreFr(attendu, decimalesPour(attendu, 3))}${q.unite ? ` ${q.unite}` : ''}`;
  const v = lireNombre(reponse);
  if (v === null) return { etat: 'fausse', attendu: texte };
  const tol = q.tolerance ?? 0.03;
  return { etat: Math.abs(v - attendu) <= tol * Math.abs(attendu) ? 'juste' : 'fausse', attendu: texte };
}

export interface Progression {
  etapes: { id: string; titre: string; fait: boolean }[];
  /** Index de la première étape non réalisée (étape en cours), ou -1 si tout est fait. */
  courante: number;
  pourcent: number;
  questionsJustes: number;
  questionsTotal: number;
}

type EtatMinimal = { mode: ModeExperience; reponses: Record<string, string>; defiId: string | null };

export function progression<S extends EtatMinimal>(exp: Experience<S>, s: S): Progression {
  const etapes = exp.protocole.map((e) => ({ id: e.id, titre: e.titre, fait: e.fait(s) }));
  const courante = etapes.findIndex((e) => !e.fait);
  const questionsJustes = exp.questions.filter((q) => corriger(q, s.reponses[q.id], s).etat === 'juste').length;
  let pourcent = 0;
  if (s.mode === 'guide') pourcent = Math.round((100 * etapes.filter((e) => e.fait).length) / Math.max(1, etapes.length));
  else if (s.mode === 'defi') pourcent = defiReussi(exp, s)?.ok ? 100 : 0;
  else pourcent = Math.round((100 * questionsJustes) / Math.max(1, exp.questions.length));
  return { etapes, courante, pourcent, questionsJustes, questionsTotal: exp.questions.length };
}

export function defiReussi<S extends EtatMinimal>(exp: Experience<S>, s: S) {
  const d = exp.defis.find((x) => x.id === s.defiId);
  return d ? { defi: d, ...d.reussi(s) } : null;
}
