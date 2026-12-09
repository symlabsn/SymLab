import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Établissements · SymLab',
  description:
    'L’espace établissement de SymLab est en préparation : direction, classes, enseignants, élèves et licences.',
};

// Ce que l'espace établissement devra permettre (plan du site).
const PREVU = [
  'Espace de la direction',
  'Gestion des enseignants et des élèves',
  'Années scolaires et classes',
  'Licences et sièges',
  'Statistiques d’utilisation',
  'Factures, renouvellements et support',
];

export default function EtablissementsPage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Espaces</p>
          <h1>Établissements</h1>
          <p>Pour les collèges et les lycées qui veulent utiliser SymLab avec leurs classes.</p>
        </header>

        <section className="rub-section" aria-labelledby="eta-prevu">
          <h2 id="eta-prevu">
            Ce qui est prévu <span className="pill warn">En préparation</span>
          </h2>
          <p>L’espace établissement n’est pas encore ouvert. Il permettra :</p>
          <ul className="rub-liste rub-carte">
            {PREVU.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rub-section" aria-labelledby="eta-contact">
          <h2 id="eta-contact">Vous représentez un établissement ?</h2>
          <p>
            Les pages publiques (cours, laboratoire, simulations, sujets blancs) sont déjà utilisables en classe, sans
            compte. Pour en parler, passez par la page{' '}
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
