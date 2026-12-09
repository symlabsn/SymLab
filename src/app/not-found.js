import Link from 'next/link';
import { Compass } from 'lucide-react';
import Footer from '@/components/Footer';

export const metadata = { title: 'Page introuvable · SymLab' };

// Adresse inconnue : proposer les rubriques principales plutôt qu'une impasse.
export default function PageIntrouvable() {
  return (
    <>
      <div className="rub">
        <div className="etat">
          <Compass size={28} aria-hidden="true" />
          <h1 className="etat-titre">Cette page n’existe pas</h1>
          <p>L’adresse est peut-être mal écrite, ou la page a changé de place.</p>
          <div className="etat-actions">
            <Link href="/" className="btn-sym btn-sym-primary btn-sym-sm">
              Accueil
            </Link>
            <Link href="/bibliotheque" className="btn-sym btn-sym-ghost btn-sym-sm">
              Bibliothèque
            </Link>
            <Link href="/laboratoire" className="btn-sym btn-sym-ghost btn-sym-sm">
              Laboratoire
            </Link>
            <Link href="/recherche" className="btn-sym btn-sym-ghost btn-sym-sm">
              Rechercher
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
