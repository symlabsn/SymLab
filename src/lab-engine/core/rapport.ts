/**
 * Laboratory Report Generator — fiche de TP remplie à partir de la session : les 20 rubriques
 * demandées (identification, problématique, objectifs, compétences, prérequis, matériel et
 * présentation de chaque instrument, sécurité, hypothèse, protocole, étapes, observations,
 * mesures, graphique, questions, interprétation, conclusion, exercices, évaluation).
 * Le rendu (page imprimable, PDF par l'impression du navigateur) est dans web/.
 */
import type { AnalyseMesures, Experience, ModeExperience, PhotoRapport } from './types';
import { MODES, STATUTS_EXPERIENCE } from './types';
import { corriger, defiReussi, progression, type EtatReponse } from './evaluation';
import { equipement } from '../equipement/catalogue';

export interface Rapport {
  identification: { classe: string; discipline: string; chapitre: string; experience: string; mode: string; date: string; version: string; statut: string };
  titre: string;
  problematique: string;
  objectifs: string[];
  competences: string[];
  prerequis: string[];
  materiel: { nom: string; quantite: number; role: string; presentation: string; utilisation: string[] }[];
  securite: string[];
  hypothese: { question: string; reponse: string };
  protocole: { titre: string; consigne: string; fait: boolean }[];
  observations: string[];
  photos: PhotoRapport[];
  mesures: AnalyseMesures;
  questions: { question: string; reponse: string; etat: EtatReponse; attendu: string | null; explication: string }[];
  conclusion: { eleve: string; attendue: string };
  defi: { titre: string; enonce: string; reponse: string; ok: boolean; message: string } | null;
  exercices: { titre: string; enonce: string; reponse: string }[];
  evaluation: { etapesFaites: number; etapesTotal: number; questionsJustes: number; questionsTotal: number; pourcent: number };
  limites: string[];
}

type EtatRapport = { mode: ModeExperience; defiId: string | null; reponses: Record<string, string>; hypothese: string; conclusion: string; observations: string[]; reponseDefi: string };

export function construireRapport<S extends EtatRapport>(exp: Experience<S>, s: S, date: Date): Rapport {
  const prog = progression(exp, s);
  const defi = defiReussi(exp, s);
  const reponseTexte = (q: (typeof exp.questions)[number]) => {
    const r = s.reponses[q.id];
    if (r === undefined || r === '') return '';
    return q.type === 'choix' ? (q.options?.[Number(r)] ?? '') : `${r}${q.unite ? ` ${q.unite}` : ''}`;
  };
  return {
    identification: {
      classe: exp.classe,
      discipline: exp.disciplineLabel,
      chapitre: exp.chapitreTitre,
      experience: exp.titre,
      mode: MODES.find((m) => m.id === s.mode)?.label ?? s.mode,
      date: date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      version: exp.version,
      statut: STATUTS_EXPERIENCE.find((x) => x.id === exp.statut)?.label ?? exp.statut,
    },
    titre: exp.titre,
    problematique: exp.problematique,
    objectifs: exp.objectifs,
    competences: exp.competences,
    prerequis: exp.prerequis,
    materiel: exp.materiel.map((m) => {
      const e = equipement(m.equipement);
      return { nom: e?.nom ?? m.equipement, quantite: m.quantite, role: m.role, presentation: e ? `${e.description} ${e.fonction}` : '', utilisation: e?.utilisation ?? [] };
    }),
    securite: exp.securite,
    hypothese: { question: exp.hypothese.question, reponse: s.hypothese },
    protocole: exp.protocole.map((e, i) => ({ titre: e.titre, consigne: e.consigne, fait: prog.etapes[i].fait })),
    observations: s.observations,
    photos: exp.photos?.(s) ?? [],
    mesures: exp.analyse(s),
    questions: exp.questions.map((q) => {
      const c = corriger(q, s.reponses[q.id], s);
      return { question: q.question, reponse: reponseTexte(q), etat: c.etat, attendu: c.attendu, explication: q.explication };
    }),
    conclusion: { eleve: s.conclusion, attendue: exp.conclusionAttendue },
    defi: defi ? { titre: defi.defi.titre, enonce: defi.defi.enonce, reponse: s.reponseDefi, ok: defi.ok, message: defi.message } : null,
    exercices: exp.exercicesComplementaires,
    evaluation: {
      etapesFaites: prog.etapes.filter((e) => e.fait).length,
      etapesTotal: prog.etapes.length,
      questionsJustes: prog.questionsJustes,
      questionsTotal: prog.questionsTotal,
      pourcent: prog.pourcent,
    },
    limites: exp.limites,
  };
}
