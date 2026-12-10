import MesExperiences from '@/lab-engine/web/MesExperiences';

export const metadata = {
  title: 'Mes expériences et mes rapports · Laboratoire SymLab',
  description: 'Les expériences du laboratoire virtuel commencées sur cet appareil et les fiches de TP enregistrées.',
};

export default function MesExperiencesPage() {
  return (
    <div className="rub">
      <header className="rub-tete">
        <p className="eyebrow">Laboratoire virtuel</p>
        <h1>Mes expériences et mes rapports</h1>
        <p>Ton travail est enregistré sur cet appareil, même sans connexion.</p>
      </header>
      <MesExperiences />
    </div>
  );
}
