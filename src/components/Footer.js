import Link from 'next/link';
import { NAV_PRINCIPALE } from './navigation';

const COLONNES = [
  {
    titre: 'Plan du site',
    liens: NAV_PRINCIPALE.map(({ href, label }) => ({ href, label })),
  },
  {
    titre: 'Apprendre',
    liens: [
      { href: '/bibliotheque?cycle=college', label: 'Collège (6e – 3e)' },
      { href: '/bibliotheque?cycle=lycee', label: 'Lycée (2nde S – Tle S)' },
      { href: '/laboratoire', label: 'Laboratoire virtuel' },
      { href: '/labo', label: 'Labo d’investigation' },
      { href: '/exams', label: 'Sujets blancs BFEM et BAC' },
    ],
  },
  {
    titre: 'Espaces',
    liens: [
      { href: '/espace', label: 'Mon espace' },
      { href: '/enseignant', label: 'Espace enseignant' },
      { href: '/etablissements', label: 'Établissements' },
      { href: '/parents', label: 'Parents et tuteurs' },
      { href: '/admin', label: 'Back-office SymLab' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 py-12 border-t" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <Link
              prefetch={false}
              href="/"
              className="text-2xl font-black"
              style={{ fontFamily: 'var(--display)', color: 'var(--lab)' }}
            >
              SymLab
            </Link>
            <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
              Explorer • Expérimenter • Réussir. Les sciences du collège et du lycée, selon le programme officiel.
            </p>
          </div>

          {COLONNES.map((col) => (
            <div key={col.titre}>
              <h2 className="font-bold mb-3 text-base" style={{ color: 'var(--ink)' }}>
                {col.titre}
              </h2>
              <ul className="space-y-2">
                {col.liens.map((lien) => (
                  <li key={lien.href}>
                    <Link prefetch={false} href={lien.href} className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>
                      {lien.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-bold mb-3 text-base" style={{ color: 'var(--ink)' }}>
              Contact
            </h2>
            <ul className="space-y-2">
              <li>
                <Link prefetch={false} href="/about" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>
                  À propos
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/confidentialite" className="text-sm hover:underline" style={{ color: 'var(--muted)' }}>
                  Confidentialité
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contact@symlab.sn"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--muted)' }}
                >
                  contact@symlab.sn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'var(--line)' }}
        >
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            © 2026 SymLab. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
