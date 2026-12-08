'use client';

import { useId, useRef, useState } from 'react';
import { decimalsForStep, fmt, isNum, niceTicks } from '@/modules/lab';
import { useWidth } from './useWidth';

const SERIES_COLORS = ['var(--chart-pt)', 'var(--chart-fit)'];
const M = { top: 12, right: 18, bottom: 30, left: 48 };

function domain(values, includeZero) {
  const v = values.filter(isNum);
  if (!v.length) return { ticks: [0, 1], min: 0, max: 1 };
  let lo = Math.min(...v);
  let hi = Math.max(...v);
  if (includeZero) {
    lo = Math.min(0, lo);
    hi = Math.max(0, hi);
  }
  const pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.1 || 1;
  if (!(includeZero && lo === 0)) lo -= pad;
  hi += pad;
  const ticks = niceTicks(lo, hi, 5);
  return { ticks, min: ticks[0], max: ticks[ticks.length - 1] };
}

/**
 * Nuage de points des mesures + droite modèle (régression).
 * Un ou deux ensembles de mesures ; la droite modèle s'applique au premier.
 *
 * series:   [{ key, label, points: [{ id, x, y }] }]
 * fit:      { a, b } ou null       → droite y = a·x + b
 * xTitle / yTitle : titres d'axes avec unités
 * refLines: [{ y, label }]          → repères horizontaux (ex. fréquence de repos)
 */
export default function ScatterPlot({
  series = [],
  fit = null,
  connect = false,
  includeOrigin = false,
  xTitle,
  yTitle,
  xDecimals = 2,
  yDecimals = 2,
  xName = 'x',
  yName = 'y',
  refLines = [],
  height = 250,
}) {
  const boxRef = useRef(null);
  const width = useWidth(boxRef);
  const clipId = useId().replace(/:/g, '');
  const [tip, setTip] = useState(null);

  const all = series.flatMap((s) => s.points).filter((p) => isNum(p.x) && isNum(p.y));
  const xs = all.map((p) => p.x);
  const ys = [...all.map((p) => p.y), ...refLines.map((r) => r.y)];
  const dx = domain(xs, includeOrigin);
  const dy = domain(ys, includeOrigin);

  const iw = width - M.left - M.right;
  const ih = height - M.top - M.bottom;
  const sx = (x) => M.left + ((x - dx.min) / (dx.max - dx.min)) * iw;
  const sy = (y) => M.top + ih - ((y - dy.min) / (dy.max - dy.min)) * ih;
  const xStepDec = decimalsForStep(dx.ticks[1] - dx.ticks[0]);
  const yStepDec = decimalsForStep(dy.ticks[1] - dy.ticks[0]);

  let fitPath = null;
  if (fit && isNum(fit.a) && all.length) {
    const x0 = includeOrigin ? Math.max(dx.min, 0) : dx.min;
    const x1 = dx.max;
    fitPath = `M${sx(x0)},${sy(fit.a * x0 + (fit.b || 0))} L${sx(x1)},${sy(fit.a * x1 + (fit.b || 0))}`;
  }

  const showTip = (p, s) => {
    setTip({
      left: sx(p.x),
      top: sy(p.y),
      x: p.x,
      y: p.y,
      label: series.length > 1 ? s.label : null,
      color: SERIES_COLORS[series.indexOf(s)] || SERIES_COLORS[0],
    });
  };

  const summary = `${yName} en fonction de ${xName} : ${all.length} point${all.length > 1 ? 's' : ''}${
    fit ? `, droite modèle de pente ${fmt(fit.a, 3)}` : ''
  }.`;

  return (
    <figure className="labo-chart" aria-label={summary}>
      <figcaption className="labo-chart-head">
        <span className="labo-axis-title">↑ {yTitle}</span>
        {(series.length > 1 || fitPath) && (
          <span className="labo-legend" aria-hidden="true">
            {series.map((s, i) => (
              <span key={s.key} className="labo-legend-item">
                <svg width="14" height="14" viewBox="0 0 14 14">
                  {connect && <line x1="0" x2="14" y1="7" y2="7" stroke={SERIES_COLORS[i]} strokeWidth="2" />}
                  <circle cx="7" cy="7" r="4" fill={SERIES_COLORS[i]} stroke="var(--surface)" strokeWidth="1.5" />
                </svg>
                {s.label || 'Mesures'}
              </span>
            ))}
            {fitPath && (
              <span className="labo-legend-item">
                <svg width="18" height="14" viewBox="0 0 18 14">
                  <line x1="0" x2="18" y1="7" y2="7" stroke="var(--chart-fit)" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Droite modèle
              </span>
            )}
          </span>
        )}
      </figcaption>

      <div ref={boxRef} className="labo-chart-box" onPointerLeave={() => setTip(null)}>
        {all.length === 0 ? (
          <div className="labo-empty" style={{ height }}>
            Ajoute des mesures pour voir apparaître les points.
          </div>
        ) : (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={summary} className="labo-chart-svg">
            <defs>
              <clipPath id={clipId}>
                <rect x={M.left} y={M.top} width={iw} height={ih} />
              </clipPath>
            </defs>

            {/* Quadrillage (papier millimétré simplifié) */}
            {dy.ticks.map((t) => (
              <g key={`y${t}`}>
                <line x1={M.left} x2={M.left + iw} y1={sy(t)} y2={sy(t)} className="labo-grid" />
                <text x={M.left - 6} y={sy(t)} dy="0.32em" textAnchor="end" className="labo-tick">
                  {fmt(t, yStepDec)}
                </text>
              </g>
            ))}
            {dx.ticks.map((t) => (
              <g key={`x${t}`}>
                <line x1={sx(t)} x2={sx(t)} y1={M.top} y2={M.top + ih} className="labo-grid" />
                <text x={sx(t)} y={M.top + ih + 16} textAnchor="middle" className="labo-tick">
                  {fmt(t, xStepDec)}
                </text>
              </g>
            ))}
            {/* Axes passant par zéro quand il est visible */}
            <line
              x1={M.left}
              x2={M.left + iw}
              y1={sy(Math.max(dy.min, Math.min(0, dy.max)))}
              y2={sy(Math.max(dy.min, Math.min(0, dy.max)))}
              className="labo-axis"
            />
            <line
              x1={sx(Math.max(dx.min, Math.min(0, dx.max)))}
              x2={sx(Math.max(dx.min, Math.min(0, dx.max)))}
              y1={M.top}
              y2={M.top + ih}
              className="labo-axis"
            />

            <g clipPath={`url(#${clipId})`}>
              {refLines.map((r) => (
                <g key={`ref${r.y}`}>
                  <line x1={M.left} x2={M.left + iw} y1={sy(r.y)} y2={sy(r.y)} className="labo-ref" />
                  <text x={M.left + iw - 4} y={sy(r.y) - 5} textAnchor="end" className="labo-ref-label">
                    {r.label}
                  </text>
                </g>
              ))}
              {fitPath && (
                <path d={fitPath} stroke="var(--chart-fit)" strokeWidth="2" strokeLinecap="round" fill="none" />
              )}
              {connect &&
                series.map((s, i) => {
                  const pts = s.points.filter((p) => isNum(p.x) && isNum(p.y)).sort((p, q) => p.x - q.x);
                  if (pts.length < 2) return null;
                  return (
                    <polyline
                      key={`line-${s.key}`}
                      points={pts.map((p) => `${sx(p.x)},${sy(p.y)}`).join(' ')}
                      fill="none"
                      stroke={SERIES_COLORS[i]}
                      strokeWidth="2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  );
                })}
            </g>

            {series.map((s, i) =>
              s.points
                .filter((p) => isNum(p.x) && isNum(p.y))
                .map((p) => (
                  <g key={`${s.key}-${p.id}`}>
                    <circle
                      cx={sx(p.x)}
                      cy={sy(p.y)}
                      r="4.5"
                      fill={SERIES_COLORS[i]}
                      stroke="var(--surface)"
                      strokeWidth="2"
                      pointerEvents="none"
                    />
                    <circle
                      cx={sx(p.x)}
                      cy={sy(p.y)}
                      r="13"
                      fill="transparent"
                      tabIndex={0}
                      className="labo-hit"
                      aria-label={`${s.label ? `${s.label} : ` : ''}${xName} = ${fmt(p.x, xDecimals)}, ${yName} = ${fmt(p.y, yDecimals)}`}
                      onPointerEnter={() => showTip(p, s)}
                      onFocus={() => showTip(p, s)}
                      onBlur={() => setTip(null)}
                    />
                  </g>
                ))
            )}
          </svg>
        )}

        {tip && (
          <div
            className="labo-tip"
            style={{
              left: Math.min(Math.max(tip.left, 70), width - 70),
              top: tip.top,
            }}
            role="status"
          >
            <b>
              {yName} = {fmt(tip.y, yDecimals)}
            </b>
            <span>
              {xName} = {fmt(tip.x, xDecimals)}
            </span>
            {tip.label && (
              <span className="labo-tip-series">
                <i style={{ background: tip.color }} /> {tip.label}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="labo-axis-title labo-axis-x">{xTitle} →</div>
    </figure>
  );
}
