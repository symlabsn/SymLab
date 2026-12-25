// Préparer le BFEM et le BAC : catalogue des sujets d'entraînement et des exercices de la banque
// SymLab (module assessments). Chaque sujet a sa page (/exams/[id]) ; ici, seulement les titres,
// pour que la page reste légère sur un téléphone. Les sujets officiels sont cités par un lien.
import Footer from '@/components/Footer';
import { findItem } from '@/modules/academic';
import { EXERCISES, MOCK_EXAMS, OFFICIAL_PAPERS, communicationPoints, durationOf, exercisesOf, pointsOfExercise } from '@/modules/assessments';
import { isPublished } from '@/modules/content';
import Catalogue from './Catalogue';

export const metadata = {
  title: 'Préparer le BFEM et le BAC · SymLab',
  description: 'Sujets d’entraînement et exercices corrigés de mathématiques, sciences physiques et SVT pour le BFEM et le BAC S1 et S2 du Sénégal.',
};

const titresChapitres = (refs) => [...new Set(refs.map((r) => findItem(r)?.item.title).filter(Boolean))];
const fiche = (item, exs, plus) => ({
  id: item.id, exam: item.exam, subject: item.subject, series: item.series ?? null, titre: item.title,
  chapitres: titresChapitres(exs.flatMap((e) => e.refs)), ...plus,
});

export default function ExamsPage() {
  const sujets = MOCK_EXAMS.filter(isPublished).map((m) => {
    const exs = exercisesOf(m);
    return fiche(m, exs, { nombre: exs.length, points: exs.reduce((t, e) => t + pointsOfExercise(e), communicationPoints(m)), minutes: durationOf(m) });
  });
  const exercices = EXERCISES.filter(isPublished).map((e) => fiche(e, [e], { niveau: e.difficulty, points: pointsOfExercise(e), minutes: e.duration }));
  return (
    <>
      <Catalogue sujets={sujets} exercices={exercices} officiels={OFFICIAL_PAPERS} />
      <Footer />
    </>
  );
}
