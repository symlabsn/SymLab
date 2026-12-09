import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Tarifs · SymLab',
  description: 'Aujourd’hui, tout ce qui est publié sur SymLab est accessible gratuitement et sans compte.',
};

const GRATUIT = [
  'Les cours et exercices du collège et du lycée',
  'Le laboratoire : enquêtes, TP guidés, simulations 3D',
  'Les visualisations Maths 2D/3D',
  'Python & SymPy',
  'Les sujets blancs du BFEM et du BAC',
];

export default function TarifsPage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Tarifs</p>
          <h1>Tarifs</h1>
          <p>Aujourd’hui, tout ce qui est publié sur SymLab est accessible gratuitement, sans compte.</p>
        </header>

        <section className="rub-section" aria-labelledby="tar-gratuit">
          <h2 id="tar-gratuit">Accessible dès maintenant</h2>
          <ul className="rub-liste rub-carte">
            {GRATUIT.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rub-section" aria-labelledby="tar-offres">
          <h2 id="tar-offres">
            Offres élèves, enseignants et établissements <span className="pill warn">En préparation</span>
          </h2>
          <p>
            Les offres et leurs tarifs seront publiés sur cette page. Pour toute question, passez par la page{' '}
            <Link href="/about" className="underline font-bold">
              À propos
            </Link>
            .
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
