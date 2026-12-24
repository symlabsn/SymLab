'use client';
// L'ancien moteur de simulation 3D est retiré (décision du 2026-12-10) : chaque chapitre reçoit son
// expérience sur le nouveau moteur du laboratoire virtuel (src/lab-engine). Quand l'ancienne
// simulation a son remplaçant, « Lancer en 3D » ouvre directement l'atelier du nouveau laboratoire.
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, FileText, X } from 'lucide-react';
import { remplacantDe } from './remplacants';


export default function CollegeSimViewer({ simId, classe, title, onClose, backLabel = 'Fermer' }) {
  const router = useRouter();
  const remplacant = remplacantDe(simId, classe);
  const href = remplacant ? `/laboratoire/experiences/${remplacant}` : null;
  useEffect(() => {
    if (href) router.push(href);
  }, [href, router]);

  if (href) {
    return (
      <div className="rub-carte" role="status">
        <p className="font-bold">{title}</p>
        <p>Ouverture de la paillasse 3D du laboratoire virtuel (modes guidé, libre et défi)…</p>
        <p className="flex flex-wrap gap-2">
          <Link href={href} className="btn-sym btn-sym-primary btn-sym-sm">
            <Box size={14} aria-hidden="true" /> Ouvrir la simulation 3D
          </Link>
          <Link href={`${href}/fiche`} className="btn-sym btn-sym-ghost btn-sym-sm">
            <FileText size={14} aria-hidden="true" /> Fiche TP
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="rub-carte" role="note">
      <p className="font-bold">{title}</p>
      <p>
        <span className="pill warn">En préparation</span> Cette simulation passe sur le nouveau laboratoire virtuel (paillasse
        3D, modes guidé, libre et défi). Les expériences déjà prêtes sont dans le{' '}
        <Link href="/laboratoire" className="underline font-bold">
          Laboratoire
        </Link>
        .
      </p>
      {onClose && (
        <button type="button" className="btn-sym btn-sym-sm" onClick={onClose}>
          <X size={14} aria-hidden="true" /> {backLabel}
        </button>
      )}
    </div>
  );
}
