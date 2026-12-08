import Hub6e from './Hub6e';

export const metadata = {
  title: 'Sixième · Collège · SymLab',
  description: 'Maths et SVT de 6e : labos 3D en temps réel et simulations rangées selon le programme officiel du Sénégal.',
};

export default async function Sixieme({ searchParams }) {
  const { matiere } = await searchParams;
  return <Hub6e initialSubject={matiere === 'svt' ? 'svt' : 'maths'} />;
}
