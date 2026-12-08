import { notFound } from 'next/navigation';
import { SIMULATIONS_6E, simulation6e } from '@/modules/simulations';
import Labo3D from './Labo3D';

export function generateStaticParams() {
  return SIMULATIONS_6E.filter((s) => s.kind === 'labo3d' && s.status === 'publiee').map((s) => ({ sim: s.id }));
}

export async function generateMetadata({ params }) {
  const { sim } = await params;
  const fiche = simulation6e(sim);
  return fiche ? { title: `${fiche.title} · 6e · SymLab`, description: fiche.summary } : {};
}

export default async function Labo3DPage({ params }) {
  const { sim } = await params;
  const fiche = simulation6e(sim);
  if (!fiche || fiche.kind !== 'labo3d') notFound();
  return <Labo3D id={sim} />;
}
