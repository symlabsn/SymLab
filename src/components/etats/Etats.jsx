// États communs des pages : chargement, vide, erreur. Mêmes textes et mêmes
// formes partout, pour que l'élève reconnaisse tout de suite ce qui se passe.
import Link from 'next/link';
import { CircleAlert, Inbox, LoaderCircle } from 'lucide-react';

/** Chargement : squelette discret, annoncé aux lecteurs d'écran. */
export function Chargement({ texte = 'Chargement…', lignes = 3 }) {
  return (
    <div className="etat etat-chargement" role="status" aria-live="polite">
      <LoaderCircle size={22} className="etat-tourne" aria-hidden="true" />
      <span>{texte}</span>
      <div className="etat-squelette" aria-hidden="true">
        {Array.from({ length: lignes }, (_, i) => (
          <span key={i} style={{ width: `${92 - i * 14}%` }} />
        ))}
      </div>
    </div>
  );
}

/** Rien à montrer : dire pourquoi et proposer la suite. */
export function EtatVide({ titre, texte, action }) {
  return (
    <div className="etat etat-vide">
      <Inbox size={26} aria-hidden="true" />
      <p className="etat-titre">{titre}</p>
      {texte ? <p>{texte}</p> : null}
      {action ? (
        <Link href={action.href} className="btn-sym btn-sym-ghost btn-sym-sm">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

/** Erreur : ce qui n'a pas marché, et un moyen de réessayer. */
export function EtatErreur({ titre = 'Cette page n’a pas pu s’afficher', texte, onReessayer, lienRetour = '/' }) {
  return (
    <div className="etat etat-erreur" role="alert">
      <CircleAlert size={26} aria-hidden="true" />
      <p className="etat-titre">{titre}</p>
      {texte ? <p>{texte}</p> : null}
      <div className="etat-actions">
        {onReessayer ? (
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={onReessayer}>
            Réessayer
          </button>
        ) : null}
        <Link href={lienRetour} className="btn-sym btn-sym-ghost btn-sym-sm">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
