'use client';
// Photo prise au microscope : l'image est redessinée à partir des réglages enregistrés (rien de
// lourd à stocker), avec les légendes numérotées posées par l'élève. Employée dans le panneau
// d'observation et dans le compte rendu.
import { COURT_PREPARATION, NOM_PREPARATION, OCULAIRE } from '@/lab-engine/models/cellules/modele';
import Champ from './Champ';

export const titrePhoto = (c) => `Photo ${c.n} · ${COURT_PREPARATION[c.prep]} ×${OCULAIRE * c.objectif}`;

export default function Photo({ c, petit = false, onToucher = null, brouillon = null }) {
  return (
    <Champ m={c} anime={false} reticule={false} petit={petit} onToucher={onToucher} echelle={!petit}>
      {!petit &&
        c.legendes.map((l, i) => (
          <span key={`${l.x}-${l.y}-${i}`} className="cm-legende-point" style={{ left: `${l.x * 100}%`, top: `${l.y * 100}%` }}>
            {i + 1}
          </span>
        ))}
      {brouillon && <span className="cm-legende-point is-brouillon" style={{ left: `${brouillon.x * 100}%`, top: `${brouillon.y * 100}%` }} />}
    </Champ>
  );
}

/** Rubrique du compte rendu : photos, légendes et commentaires. */
export function PhotosRapport({ captures }) {
  return (
    <div className="ft-photos">
      {captures.map((c) => (
        <figure key={c.n} className="ft-photo">
          <Photo c={c} />
          <figcaption>
            <strong>
              Photo {c.n} · {NOM_PREPARATION[c.prep]}, ×{OCULAIRE * c.objectif}
              {c.colorant ? ', préparation colorée' : ''}
            </strong>
            {c.legendes.length > 0 && (
              <ol>
                {c.legendes.map((l, i) => (
                  <li key={i}>{l.texte}</li>
                ))}
              </ol>
            )}
            {c.commentaire && <p>{c.commentaire}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
