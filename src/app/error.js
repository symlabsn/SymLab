'use client';
import { useEffect } from 'react';
import { EtatErreur } from '@/components/etats/Etats';

// Erreur pendant l'affichage d'une page : le reste du site reste utilisable.
export default function ErreurPage({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="rub">
      <EtatErreur
        texte="Un problème est survenu pendant l’affichage. Tes travaux enregistrés sur cet appareil ne sont pas touchés."
        onReessayer={reset}
      />
    </div>
  );
}
