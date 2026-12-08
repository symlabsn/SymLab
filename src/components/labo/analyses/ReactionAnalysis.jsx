'use client';

import { useRef } from 'react';
import { Lightbulb } from 'lucide-react';
import { REACTION_CONDITIONS } from '../investigations';
import { decimalsForStep, fmt, isNum, maxOf, mean, minOf, niceTicks, sd } from '../stats';
import { useWidth } from '../useWidth';

const ROW_H = 46;
const M = { top: 8, right: 16, bottom: 30, left: 12 };

function median(arr) {
  const v = [...arr].sort((a, b) => a - b);
  const n = v.length;
  return n ? (n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2) : NaN;
}

/** Regroupe les essais par condition (seulement les conditions testées). */
export function reactionGroups(rows) {
  return REACTION_CONDITIONS.map((c) => ({
    ...c,
    t: rows.filter((r) => r.condition === c.id && isNum(r.tr)).map((r) => r.tr),
  })).filter((g) => g.t.length);
}

/** Tableau statistique des temps de réaction (aussi utilisé dans le compte rendu). */
export function ReactionStatsTable({ groups }) {
  return (
    <div className="table-wrap">
      <table className="sym-table">
        <caption className="sr-only">Statistiques des temps de réaction par condition</caption>
        <thead>
          <tr>
            <th scope="col">Condition</th>
            <th scope="col" className="num">Essais</th>
            <th scope="col" className="num">Moyenne (ms)</th>
            <th scope="col" className="num">Min</th>
            <th scope="col" className="num">Max</th>
            <th scope="col" className="num">Étendue</th>
            <th scope="col" className="num">Écart-type</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((g) => (
            <tr key={g.id}>
              <td>{g.label}</td>
              <td className="num">{g.t.length}</td>
              <td className="num">
                <b>{fmt(mean(g.t), 0)}</b>
              </td>
              <td className="num">{fmt(minOf(g.t), 0)}</td>
              <td className="num">{fmt(maxOf(g.t), 0)}</td>
              <td className="num">{fmt(maxOf(g.t) - minOf(g.t), 0)}</td>
              <td className="num">{g.t.length > 1 ? fmt(sd(g.t), 0) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Comparaison des temps de réaction par condition : moyenne, étendue, nuage de points. */
export default function ReactionAnalysis({ inv, setInv, rows, mode }) {
  const boxRef = useRef(null);
  const width = useWidth(boxRef);
  const groups = reactionGroups(rows);
  const all = groups.flatMap((g) => g.t);
  const ticks = niceTicks(0, (maxOf(all) || 400) * 1.05, 5);
  const xmax = ticks[ticks.length - 1];
  const iw = width - M.left - M.right;
  const sx = (v) => M.left + (v / xmax) * iw;
  const height = M.top + groups.length * ROW_H + M.bottom;
  const dec = decimalsForStep(ticks[1] - ticks[0]);
  const outliers = groups.flatMap((g) => {
    const med = median(g.t);
    return g.t.filter((t) => t > 2 * med).map((t) => ({ g, t }));
  });

  const saved = inv.analysis?.[mode] || {};
  const save = (patch) =>
    setInv((prev) => ({
      ...prev,
      analysis: { ...(prev.analysis || {}), [mode]: { ...(prev.analysis?.[mode] || {}), ...patch } },
    }));

  return (
    <div className="labo-stack">
      <ReactionStatsTable groups={groups} />
      <p className="labo-note">
        La <b>moyenne</b> résume tes essais ; l’<b>étendue</b> (max − min) montre à quel point ils sont dispersés. Une différence
        entre deux moyennes n’a de sens que si elle est nettement plus grande que cette dispersion.
      </p>

      <figure className="labo-card labo-chart-card">
        <figcaption className="labo-chart-head">
          <span className="labo-axis-title">Chaque point est un essai · le trait vertical est la moyenne</span>
        </figcaption>
        <div ref={boxRef} className="labo-chart-box">
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="labo-chart-svg" role="img" aria-label="Temps de réaction de chaque essai, par condition">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={sx(t)} x2={sx(t)} y1={M.top} y2={height - M.bottom} className="labo-grid" />
                <text x={sx(t)} y={height - M.bottom + 16} textAnchor="middle" className="labo-tick">
                  {fmt(t, dec)}
                </text>
              </g>
            ))}
            {groups.map((g, gi) => {
              const y0 = M.top + gi * ROW_H;
              const m = mean(g.t);
              return (
                <g key={g.id}>
                  <text x={M.left} y={y0 + 12} className="labo-row-label">
                    {g.label}
                  </text>
                  <line x1={M.left} x2={M.left + iw} y1={y0 + 30} y2={y0 + 30} className="labo-grid" />
                  {g.t.map((t, i) => (
                    <circle
                      key={`${g.id}-${i}`}
                      cx={sx(t)}
                      cy={y0 + 30 + ((i % 3) - 1) * 4}
                      r="4.5"
                      fill="var(--chart-pt)"
                      stroke="var(--surface)"
                      strokeWidth="2"
                    >
                      <title>{`${g.label} · essai ${i + 1} : ${fmt(t, 0)} ms`}</title>
                    </circle>
                  ))}
                  <line x1={sx(m)} x2={sx(m)} y1={y0 + 18} y2={y0 + 42} stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
                  <text x={Math.min(sx(m) + 6, M.left + iw - 60)} y={y0 + 12} className="labo-mean-label">
                    moy. {fmt(m, 0)} ms
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="labo-axis-title labo-axis-x">Temps de réaction (ms) →</div>
      </figure>

      {outliers.length > 0 && (
        <div className="labo-tip-box">
          <Lightbulb size={18} aria-hidden="true" />
          <p>
            Valeur{outliers.length > 1 ? 's' : ''} très éloignée{outliers.length > 1 ? 's' : ''} des autres :{' '}
            {outliers.map((o) => `${fmt(o.t, 0)} ms (${o.g.label.toLowerCase()})`).join(', ')}. Une inattention ? Les
            scientifiques appellent cela une <b>valeur aberrante</b> : on la signale et on discute s’il faut la garder.
          </p>
        </div>
      )}

      <label className="labo-field">
        <span className="labo-field-label">Ce que j’observe (quelle condition est la plus rapide ? les écarts sont-ils grands ?)</span>
        <textarea
          className="input-sym labo-textarea"
          rows={3}
          placeholder="Ma moyenne avec… est de… ms. L’écart avec… est de…"
          value={saved.obs || ''}
          onChange={(e) => save({ obs: e.target.value.slice(0, 600) })}
        />
      </label>
    </div>
  );
}
