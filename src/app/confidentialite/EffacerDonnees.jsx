'use client';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';

/** Clés que SymLab écrit dans le navigateur (voir la liste de la page). */
export function estCleSymLab(cle) {
  return /^symlab[-_]/.test(cle) || /^notes_/.test(cle);
}

// Effacement en deux temps (pas de fenêtre de confirmation du navigateur) : un premier
// appui demande de confirmer, le second efface.
export default function EffacerDonnees() {
  const [etape, setEtape] = useState('repos');
  const effacer = () => {
    try {
      const cles = Object.keys(window.localStorage).filter(estCleSymLab);
      cles.forEach((c) => window.localStorage.removeItem(c));
      setEtape(cles.length ? 'efface' : 'vide');
    } catch {
      setEtape('echec');
    }
  };
  if (etape === 'efface') return <p className="pill ok">Les données SymLab de cet appareil ont été effacées.</p>;
  if (etape === 'vide') return <p className="pill ok">Aucune donnée SymLab n’était enregistrée sur cet appareil.</p>;
  if (etape === 'echec') return <p className="pill warn">Ce navigateur a refusé l’effacement. Videz les données du site dans ses réglages.</p>;
  return etape === 'confirmer' ? (
    <div className="flex flex-wrap gap-2">
      <button type="button" className="btn-sym btn-sym-danger btn-sym-sm" onClick={effacer}>
        <Trash2 size={16} aria-hidden="true" /> Oui, tout effacer sur cet appareil
      </button>
      <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setEtape('repos')}>
        Annuler
      </button>
    </div>
  ) : (
    <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm justify-self-start" onClick={() => setEtape('confirmer')}>
      <Trash2 size={16} aria-hidden="true" /> Effacer les données SymLab de cet appareil
    </button>
  );
}
