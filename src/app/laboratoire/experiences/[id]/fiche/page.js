import { notFound } from 'next/navigation';
import { EXPERIENCES, experienceDe } from '@/lab-engine/experiences';
import Fiche from '@/lab-engine/web/Fiche';

// Fiche de TP remplie à partir du travail de l'élève (20 rubriques), imprimable.
export function generateStaticParams() {
  return Object.keys(EXPERIENCES).map((id) => ({ id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const e = experienceDe(id);
  return e ? { title: `Fiche de TP · ${e.titre} · SymLab` } : {};
}

export default async function FichePage({ params }) {
  const { id } = await params;
  if (!experienceDe(id)) notFound();
  return <Fiche id={id} />;
}
