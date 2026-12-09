import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Aide · SymLab',
  description: 'Utiliser SymLab sans compte, sans connexion, sur un téléphone : les réponses aux questions courantes.',
};

const QUESTIONS = [
  {
    id: 'compte',
    q: 'Faut-il créer un compte ?',
    r: (
      <>
        Non. Tout ce qui est publié s’ouvre sans compte ni identification. Les comptes élèves, enseignants et
        établissements sont en préparation.
      </>
    ),
  },
  {
    id: 'progres',
    q: 'Où sont enregistrés mes progrès ?',
    r: (
      <>
        Dans le navigateur de l’appareil que tu utilises : ton cahier de labo, tes points et tes badges du collège y
        restent enregistrés. Si tu effaces les données du navigateur ou si tu changes d’appareil, ils ne te suivent pas.
        Tu les retrouves dans{' '}
        <Link href="/espace" className="underline font-bold">
          Mon espace
        </Link>
        .
      </>
    ),
  },
  {
    id: 'hors-ligne',
    q: 'Puis-je utiliser SymLab sans connexion ?',
    r: (
      <>
        En partie. Après une visite du{' '}
        <Link href="/labo" className="underline font-bold">
          Labo d’investigation
        </Link>{' '}
        avec une connexion, ses enquêtes, le cahier de labo et le labo libre restent utilisables sans connexion sur cet
        appareil. Les autres pages déjà ouvertes s’affichent dans leur dernière version enregistrée.
      </>
    ),
  },
  {
    id: 'installer',
    q: 'Comment installer SymLab sur mon téléphone ?',
    r: (
      <>
        Ouvre SymLab dans le navigateur du téléphone, puis choisis dans son menu « Ajouter à l’écran d’accueil » (ou «
        Installer l’application »). SymLab s’ouvre ensuite comme une application.
      </>
    ),
  },
  {
    id: 'guides',
    q: 'Où trouver les guides et les manuels ?',
    r: (
      <>
        Les guides et les manuels sont en préparation. En attendant, les cours et les exercices de chaque classe sont
        dans la{' '}
        <Link href="/bibliotheque" className="underline font-bold">
          Bibliothèque
        </Link>
        .
      </>
    ),
  },
  {
    id: 'contact',
    q: 'J’ai trouvé une erreur, ou j’ai une question',
    r: (
      <>
        Les coordonnées du créateur de SymLab sont sur la page{' '}
        <Link href="/about" className="underline font-bold">
          À propos
        </Link>
        . Merci d’indiquer la page et, si possible, une capture d’écran.
      </>
    ),
  },
];

export default function AidePage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Aide & Support</p>
          <h1>Aide</h1>
          <p>Les réponses aux questions les plus courantes.</p>
        </header>

        <section className="rub-section" aria-label="Questions">
          {QUESTIONS.map(({ id, q, r }) => (
            <article key={id} id={id} className="rub-carte aide-q">
              <h2 className="text-lg font-black">{q}</h2>
              <p>{r}</p>
            </article>
          ))}
        </section>
      </div>
      <Footer />
    </>
  );
}
