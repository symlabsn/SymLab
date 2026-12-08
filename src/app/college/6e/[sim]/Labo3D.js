'use client';

// Chaque labo est chargé à part : un élève ne télécharge que celui qu'il ouvre.
import dynamic from 'next/dynamic';

const loading = () => <div className="s3d-stage-loading" style={{ minHeight: '60vh' }}>Chargement du labo…</div>;

const LABOS = {
  'solides-espace': dynamic(() => import('@/components/sim3d/SolidesEspace'), { loading }),
  'reperage-sphere': dynamic(() => import('@/components/sim3d/ReperageSphere'), { loading }),
  'cellule-3d': dynamic(() => import('@/components/sim3d/Cellule3D'), { loading }),
  'photosynthese-3d': dynamic(() => import('@/components/sim3d/Photosynthese3D'), { loading }),
};

export default function Labo3D({ id }) {
  const Labo = LABOS[id];
  return <Labo />;
}
