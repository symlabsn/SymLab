'use client';

import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Chargé seulement quand on l'ouvre : les pages qui proposent la maquette restent légères.
const CollegeModule = dynamic(() => import('@/components/college/CollegeModule'), {
  ssr: false,
  loading: () => <p className="p-6 text-center" style={{ color: 'var(--muted)' }}>Chargement…</p>,
});

// Ouvre le module du collège sur un onglet donné (maquette enseignant, progrès de l'élève),
// avec un bouton retour vers la page qui l'a ouvert.
export default function MaquetteCollege({ onglet, retour, retourLabel }) {
  const router = useRouter();
  return (
    <div className="min-h-screen pt-16 sm:pt-18" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      <CollegeModule initialTab={onglet} backLabel={retourLabel} onBack={() => router.push(retour)} />
    </div>
  );
}
