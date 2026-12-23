import { notFound } from 'next/navigation';
import { EXPERIENCES, experienceDe } from '@/lab-engine/experiences';
import ExperienceClient from './ExperienceClient';

// Une expérience du SymLab Virtual Lab Engine, reliée à son chapitre de cours.
export function generateStaticParams() {
  return Object.keys(EXPERIENCES).map((id) => ({ id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const e = experienceDe(id);
  if (!e) return {};
  return { title: `${e.titre} · ${e.disciplineLabel} ${e.classe} · Laboratoire SymLab`, description: e.problematique };
}

export default async function ExperiencePage({ params }) {
  const { id } = await params;
  const e = experienceDe(id);
  if (!e) notFound();
  return <ExperienceClient id={id} moteur={e.moteur} />;
}
