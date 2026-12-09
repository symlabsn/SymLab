'use client';
import Link from 'next/link';

// Dernier recours : erreur dans la mise en page elle-même. Page autonome, sans les
// styles du site (ils peuvent être la cause), en français.
export default function ErreurGlobale({ reset }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: '48px 20px', background: '#F2F6FC', color: '#0D1B33' }}>
        <main style={{ maxWidth: 560, margin: '0 auto', display: 'grid', gap: 12 }}>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>SymLab n’a pas pu s’afficher</h1>
          <p style={{ margin: 0 }}>
            Un problème est survenu. Tes travaux enregistrés sur cet appareil ne sont pas touchés.
          </p>
          <p style={{ margin: 0, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={reset} style={{ padding: '10px 16px', borderRadius: 10, border: 0, background: '#1553C1', color: '#FFFFFF', fontWeight: 700 }}>
              Réessayer
            </button>
            <Link href="/" style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #D2DCEB', color: '#0D1B33', fontWeight: 700, textDecoration: 'none' }}>
              Retour à l’accueil
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
