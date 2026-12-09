import Footer from '@/components/Footer';
import MaquetteCollege from '@/components/MaquetteCollege';
import MonEspace from './MonEspace';
import ChoixClasse from './ChoixClasse';

export const metadata = {
  title: 'Mon espace · SymLab',
  description: 'Ta progression, tes activités et tes badges, enregistrés sur cet appareil.',
};

export default async function EspacePage({ searchParams }) {
  const sp = (await searchParams) || {};
  if (sp.vue === 'progres') {
    return <MaquetteCollege onglet="progres" retour="/espace" retourLabel="Mon espace" />;
  }

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Espace élève</p>
          <h1>Mon espace</h1>
          <p>Pas encore de compte : ta progression est enregistrée dans le navigateur de cet appareil.</p>
        </header>
        <ChoixClasse />
        <MonEspace />
      </div>
      <Footer />
    </>
  );
}
