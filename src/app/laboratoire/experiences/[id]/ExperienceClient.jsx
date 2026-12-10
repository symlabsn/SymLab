'use client';
import dynamic from 'next/dynamic';

// Le laboratoire ne s'affiche que dans le navigateur : il lit le travail enregistré sur l'appareil.
const LaboExperience = dynamic(() => import('@/lab-engine/web/LaboExperience'), {
  ssr: false,
  loading: () => (
    <p style={{ padding: '48px 16px', textAlign: 'center', fontWeight: 600, color: '#5b6777' }}>Préparation du laboratoire…</p>
  ),
});

export default function ExperienceClient({ id }) {
  return <LaboExperience id={id} />;
}
