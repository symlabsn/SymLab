'use client';
// L'ancien moteur de simulation 3D est retiré (décision du 2026-12-10) : chaque chapitre reçoit son
// expérience sur le nouveau moteur du laboratoire virtuel (src/lab-engine). Ce composant ne fait
// plus que renvoyer vers le laboratoire. L'ancien lecteur reste dans l'historique git.
import Link from 'next/link';
import { X } from 'lucide-react';

export default function CollegeSimViewer({ title, onClose, backLabel = 'Fermer' }) {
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
