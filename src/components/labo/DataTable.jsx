'use client';

import { Trash2 } from 'lucide-react';
import { cellText, colHeader } from '@/modules/lab';

/**
 * Tableau de mesures de l'élève : c'est la « vue tableau » de chaque graphique.
 * Les colonnes calculées (période, allongement…) sont signalées par une puce.
 */
export default function DataTable({ columns, rows, onDelete, highlightId, emptyText, caption }) {
  if (!rows.length) {
    return (
      <div className="labo-empty">
        {emptyText || 'Aucune mesure pour le moment. Tes mesures apparaîtront ici.'}
      </div>
    );
  }
  return (
    <div className="table-wrap">
      <table className="sym-table labo-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            <th scope="col" className="num">N°</th>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={c.options || c.type === 'text' ? '' : 'num'}>
                <span className="labo-th">
                  {c.label}
                  {c.sym && <span className="labo-th-sym"> {c.sym}</span>}
                  {c.unit && <span className="labo-th-unit"> ({c.unit})</span>}
                  {c.kind === 'derived' && (
                    <span className="labo-calc" title="Valeur calculée à partir de tes mesures">calc.</span>
                  )}
                </span>
              </th>
            ))}
            {onDelete && <th scope="col" className="no-print"><span className="sr-only">Supprimer</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id} className={r.id === highlightId ? 'labo-row-new' : ''}>
              <td className="num">{i + 1}</td>
              {columns.map((c) => (
                <td key={c.key} className={c.options || c.type === 'text' ? '' : 'num'}>
                  {c.swatch && c.options ? (
                    <span className="labo-swatch-cell">
                      <span className="labo-swatch" style={{ background: c.options.find((o) => o.id === r[c.key])?.hex }} />
                      {cellText(c, r)}
                    </span>
                  ) : (
                    cellText(c, r)
                  )}
                </td>
              ))}
              {onDelete && (
                <td className="no-print">
                  <button
                    type="button"
                    className="labo-icon-btn"
                    onClick={() => onDelete(r.id)}
                    aria-label={`Supprimer la mesure n°${i + 1}`}
                    title="Supprimer cette mesure"
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
