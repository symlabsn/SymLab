// Page d'un sujet d'entraînement ou d'un exercice de la banque : /exams/bfem-maths-blanc-1.
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import { findItem } from '@/modules/academic';
import { EXERCISES, MOCK_EXAMS, coefficientsOf, communicationPoints, durationOf, exerciceAAfficher, exerciseById, exercisesOf, mocksWith, paperOf } from '@/modules/assessments';
import { isPublished } from '@/modules/content';
import { chapitreParRef } from '@/modules/courses';
import { MATIERES, examLabel } from '../outils';
import Sujet from './Sujet';
import '../../bibliotheque/chapitre.css';
import '../exams.css';

export function generateStaticParams() {
  return [...MOCK_EXAMS, ...EXERCISES].filter(isPublished).map(({ id }) => ({ id }));
}
export const dynamicParams = false;

const trouver = (id) => {
  const sujet = MOCK_EXAMS.find((m) => m.id === id && isPublished(m));
  return { sujet, item: sujet || exerciseById(id) };
};

export async function generateMetadata({ params }) {
  const { item } = trouver((await params).id);
  if (!item) return {};
  return {
    title: `${item.title} · SymLab`,
    description: `Entraînement ${examLabel(item)} en ${MATIERES[item.subject].toLowerCase()} avec corrigé détaillé, écrit par SymLab.`,
  };
}

/** Chapitres d'un exercice, avec un lien quand leur page de cours existe. */
function chapitresDe(refs) {
  const vus = new Map();
  for (const ref of refs) {
    const titre = findItem(ref)?.item.title;
    if (!titre || vus.has(titre)) continue;
    const t = chapitreParRef(ref);
    vus.set(titre, { titre, href: t?.chapitre.fiche.contenu ? `/bibliotheque/${t.classe.id}/${t.matiere.id}/${t.chapitre.slug}` : null });
  }
  return [...vus.values()];
}

export default async function PageSujet({ params }) {
  const { sujet, item } = trouver((await params).id);
  if (!item) notFound();
  const exercices = (sujet ? exercisesOf(sujet) : [item]).map(exerciceAAfficher).map(({ id, title, statement, figure, questions, refs }) => ({
    id, title, statement, figure, questions, chapitres: chapitresDe(refs),
  }));
  const epreuve = sujet ? paperOf(sujet) : null;
  return (
    <>
      <Sujet
        entete={{
          titre: item.title, exam: item.exam, subject: item.subject, series: item.series ?? null, estSujet: !!sujet,
          duree: epreuve?.duration ?? null, coefficient: sujet ? coefficientsOf(sujet) : null, minutes: sujet ? durationOf(sujet) : item.duration,
          communication: sujet ? communicationPoints(sujet) : 0,
        }}
        exercices={exercices}
        sujetsLies={sujet ? [] : mocksWith(item.id).map(({ id, title }) => ({ id, titre: title }))}
      />
      <Footer />
    </>
  );
}
