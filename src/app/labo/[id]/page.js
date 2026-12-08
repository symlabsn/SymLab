import { notFound } from 'next/navigation';
import InvestigationWorkspace from '@/components/labo/InvestigationWorkspace';
import { INVESTIGATIONS, getInvestigation, isPublished } from '@/components/labo/investigations';

export const dynamicParams = false;

export function generateStaticParams() {
  return INVESTIGATIONS.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const def = getInvestigation(id);
  if (!def) return {};
  return {
    title: `${def.title} · Labo d’investigation SymLab`,
    description: def.summary,
    ...(isPublished(def) ? {} : { robots: { index: false } }),
  };
}

export default async function InvestigationPage({ params }) {
  const { id } = await params;
  if (!getInvestigation(id)) notFound();
  return <InvestigationWorkspace id={id} />;
}
