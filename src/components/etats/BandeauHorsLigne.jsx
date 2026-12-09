'use client';
// Statut de la connexion, visible partout : l'élève sait tout de suite pourquoi une
// page ne se charge pas, et que ses travaux restent sur son appareil.
import { useSyncExternalStore } from 'react';
import { WifiOff } from 'lucide-react';

function abonner(rappel) {
  window.addEventListener('online', rappel);
  window.addEventListener('offline', rappel);
  return () => {
    window.removeEventListener('online', rappel);
    window.removeEventListener('offline', rappel);
  };
}

export default function BandeauHorsLigne() {
  const enLigne = useSyncExternalStore(
    abonner,
    () => navigator.onLine,
    () => true
  );
  if (enLigne) return null;
  return (
    <div className="bandeau-hors-ligne" role="status">
      <WifiOff size={18} aria-hidden="true" />
      <span>
        <b>Hors ligne.</b> Les pages qui demandent internet ne se chargeront pas. Tes progrès restent enregistrés sur
        cet appareil.
      </span>
    </div>
  );
}
