'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 py-12 border-t" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-black tracking-tighter" style={{ fontFamily: 'var(--display)', color: 'var(--lab)' }}>
              SYMLAB
            </Link>
            <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
              La plateforme éducative STEM du Sénégal — Collège & Lycée.
            </p>
          </div>

          {/* Collège */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--ink)' }}>Collège</h4>
            <ul className="space-y-2">
              {[
                { name: 'Cours 6ème – 3ème', href: '/courses' },
                { name: 'Simulations Collège', href: '/simulations?level=college' },
                { name: 'TP Virtuels', href: '/' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm transition-colors" style={{ color: 'var(--muted)' }}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Lycée */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--ink)' }}>Lycée</h4>
            <ul className="space-y-2">
              {[
                { name: 'Cours Seconde – Tle', href: '/courses' },
                { name: 'Simulations Lycée', href: '/simulations?level=lycee' },
                { name: 'Python Lab', href: '/programming' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm transition-colors" style={{ color: 'var(--muted)' }}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--ink)' }}>Contact</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm transition-colors" style={{ color: 'var(--muted)' }}>
                  À propos
                </Link>
              </li>
              <li>
                <a href="mailto:contact@symlab.sn" className="text-sm transition-colors" style={{ color: 'var(--muted)' }}>
                  contact@symlab.sn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderColor: 'var(--line)' }}>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            © 2026 SymLab Sénégal. Tous droits réservés.
          </p>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Programme conforme au curriculum officiel du Sénégal.
          </p>
        </div>
      </div>
    </footer>
  );
}
