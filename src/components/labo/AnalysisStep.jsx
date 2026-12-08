'use client';

import { ArrowLeft, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import ScatterPlot from './ScatterPlot';
import BissapAnalysis from './analyses/BissapAnalysis';
import ReactionAnalysis from './analyses/ReactionAnalysis';
import { columnsFor } from './investigations';
import { fmt, fmtSig, isNum, linearFit } from './stats';

const CUSTOM = { bissap: BissapAnalysis, reaction: ReactionAnalysis };

export const shortSym = (col) => (col.sym || col.label).split('=')[0].trim();
const axisTitle = (col) => `${col.label} ${shortSym(col)}${col.unit ? ` (${col.unit})` : ''}`;

/** Résultats calculés affichés sous forme de petites cartes. */
export function ResultCards({ items }) {
  if (!items?.length) return null;
  return (
    <div className="labo-results">
      {items.map((it) => (
        <div key={it.label} className={`labo-result ${it.key ? 'key' : ''}`}>
          <span className="labo-result-label">{it.label}</span>
          {it.text && !isNum(it.value) ? (
            <span className="labo-result-text">{it.text}</span>
          ) : (
            <span className="labo-result-value">
              {fmt(it.value, it.decimals ?? 2)}
              {it.unit && <span className="labo-result-unit"> {it.unit}</span>}
            </span>
          )}
          {it.note && <span className="labo-result-note">{it.note}</span>}
        </div>
      ))}
    </div>
  );
}

/** Équation de la droite modèle, écrite avec les symboles des grandeurs. */
export function fitEquation(f, xs, ys) {
  if (!f) return '';
  const a = fmtSig(f.a, 3);
  if (f.origin) return `${ys} = ${a} × ${xs}`;
  const b = Math.abs(f.b);
  return `${ys} = ${a} × ${xs} ${f.b < 0 ? '−' : '+'} ${fmtSig(b, 3)}`;
}

/**
 * Calcule ce qu'affiche le graphique d'analyse (axes choisis, séries, droite modèle,
 * résultats). Partagé entre l'étape Analyse et le compte rendu.
 */
export function computeXY(def, inv, rows, mode) {
  const a = def.analysis;
  const cols = columnsFor(def, mode);
  const axisCols = a.axes.map((k) => cols.find((c) => c.key === k)).filter(Boolean);
  const saved = inv.analysis?.[mode] || {};
  const sel = {
    x: axisCols.some((c) => c.key === saved.x) ? saved.x : a.suggested.x,
    y: axisCols.some((c) => c.key === saved.y) ? saved.y : a.suggested.y,
    fit: (a.fits || ['none', 'origin', 'affine']).includes(saved.fit) ? saved.fit : a.suggested.fit,
    group: saved.group,
  };
  // Regroupement (par dipôle, par ressort, par élève…) seulement si la colonne existe dans ce mode.
  const groupCol = a.groupBy ? cols.find((c) => c.key === a.groupBy) || null : null;
  const groups = groupCol
    ? [...new Set(rows.map((r) => r[a.groupBy]).filter((v) => v !== null && v !== undefined))].map((id) => ({
        id,
        label: groupCol.options?.find((o) => o.id === id)?.label || String(id),
      }))
    : [];
  const group = groups.some((g) => g.id === sel.group) ? sel.group : groups[0]?.id;
  const xCol = cols.find((c) => c.key === sel.x);
  const yCol = cols.find((c) => c.key === sel.y);

  const seriesGroups =
    groupCol && groups.length
      ? a.compareGroups
        ? groups.slice(0, 2)
        : groups.filter((g) => g.id === group)
      : [{ id: '_all', label: 'Mesures' }];
  const series = seriesGroups.map((g) => {
    const rs = g.id === '_all' ? rows : rows.filter((r) => r[a.groupBy] === g.id);
    return {
      key: g.id,
      label: a.compareGroups && g.id !== '_all' ? g.label : null,
      groupLabel: g.label,
      rows: rs,
      points: rs.map((r) => ({ id: r.id, x: r[sel.x], y: r[sel.y] })).filter((p) => isNum(p.x) && isNum(p.y)),
    };
  });
  const main = series[0] || { rows: [], points: [] };
  const fit = sel.fit !== 'none' && main.points.length >= 2 ? linearFit(main.points, { origin: sel.fit === 'origin' }) : null;
  const items = [
    ...(a.interpret ? a.interpret(sel, fit) : []),
    ...(a.summarize
      ? series.flatMap((s) => a.summarize(s.rows).map((it) => ({ ...it, label: series.length > 1 ? `${it.label} · ${s.groupLabel}` : it.label })))
      : []),
  ];
  const refLines = a.refLine && series.length === 1 ? a.refLine(main.rows, sel) : [];
  return { a, cols, axisCols, saved, sel, groupCol, groups, group, xCol, yCol, series, fit, items, refLines };
}

/** Graphique d'analyse prêt à afficher (aussi utilisé dans le compte rendu). */
export function AnalysisChart({ xy }) {
  const { a, sel, xCol, yCol, series, fit, refLines } = xy;
  if (!xCol || !yCol) return null;
  return (
    <>
      <ScatterPlot
        series={series}
        fit={fit}
        connect={!!a.connect}
        includeOrigin={sel.fit === 'origin' || !a.connect}
        xTitle={axisTitle(xCol)}
        yTitle={axisTitle(yCol)}
        xName={shortSym(xCol)}
        yName={shortSym(yCol)}
        xDecimals={xCol.decimals ?? 2}
        yDecimals={yCol.decimals ?? 2}
        refLines={refLines}
      />
      {fit && (
        <p className="labo-fit">
          <span className="labo-fit-eq">{fitEquation(fit, shortSym(xCol), shortSym(yCol))}</span>
          <span className="labo-fit-r2">
            r² = {fmt(fit.r2, 4)}
            {fit.r2 >= 0.99
              ? ' · points très bien alignés'
              : fit.r2 >= 0.95
                ? ' · points assez bien alignés'
                : ' · points mal alignés : ce modèle ne convient peut-être pas'}
          </span>
        </p>
      )}
    </>
  );
}

function XYAnalysis({ def, inv, setInv, rows, mode }) {
  const xy = computeXY(def, inv, rows, mode);
  const { a, axisCols, saved, sel, groupCol, groups, group, xCol, yCol, items } = xy;
  const save = (patch) =>
    setInv((prev) => ({
      ...prev,
      analysis: { ...(prev.analysis || {}), [mode]: { ...(prev.analysis?.[mode] || {}), ...patch } },
    }));
  const isSuggested = sel.x === a.suggested.x && sel.y === a.suggested.y;

  if (!xCol || !yCol) return null;

  return (
    <div className="labo-stack">
      {groupCol && !a.compareGroups && groups.length > 0 && (
        <div className="labo-stack-xs">
          <span className="labo-field-label">Mesures à tracer</span>
          <div className="chips" role="group" aria-label={groupCol.label}>
            {groups.map((g) => (
              <button key={g.id} type="button" className="chip" aria-pressed={g.id === group} onClick={() => save({ group: g.id })}>
                {g.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="labo-axes">
        <label className="labo-field">
          <span className="labo-field-label">Axe vertical (ordonnée)</span>
          <select className="input-sym" value={sel.y} onChange={(e) => save({ y: e.target.value })}>
            {axisCols.map((c) => (
              <option key={c.key} value={c.key}>
                {axisTitle(c)}
              </option>
            ))}
          </select>
        </label>
        <label className="labo-field">
          <span className="labo-field-label">Axe horizontal (abscisse)</span>
          <select className="input-sym" value={sel.x} onChange={(e) => save({ x: e.target.value })}>
            {axisCols.map((c) => (
              <option key={c.key} value={c.key}>
                {axisTitle(c)}
              </option>
            ))}
          </select>
        </label>
        {(a.fits || ['none', 'origin', 'affine']).length > 1 && (
          <div className="labo-field">
            <span className="labo-field-label">Droite modèle</span>
            <div className="seg" role="group" aria-label="Type de droite modèle">
              {[
                ['none', 'Aucune'],
                ['origin', 'Par l’origine'],
                ['affine', 'Affine'],
              ].map(([k, l]) => (
                <button key={k} type="button" aria-pressed={sel.fit === k} onClick={() => save({ fit: k })}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isSuggested && a.hint && (
        <div className="labo-tip-box">
          <Lightbulb size={18} aria-hidden="true" />
          <div className="labo-stack-xs">
            <p>{a.hint}</p>
            <button
              type="button"
              className="labo-link-btn"
              onClick={() => save({ x: a.suggested.x, y: a.suggested.y, fit: a.suggested.fit })}
            >
              <Sparkles size={14} /> Tracer le graphique conseillé
            </button>
          </div>
        </div>
      )}

      <div className="labo-card labo-chart-card">
        <AnalysisChart xy={xy} />
      </div>

      <ResultCards items={items} />

      <label className="labo-field">
        <span className="labo-field-label">Ce que j’observe sur le graphique (forme, alignement, passage par l’origine…)</span>
        <textarea
          className="input-sym labo-textarea"
          rows={3}
          placeholder="Les points sont… La droite passe… Quand … augmente, …"
          value={saved.obs || ''}
          onChange={(e) => save({ obs: e.target.value.slice(0, 600) })}
        />
      </label>
    </div>
  );
}

export default function AnalysisStep({ def, inv, setInv, rows, mode, ctx, onPrev, onNext }) {
  const Custom = def.analysis.type === 'custom' ? CUSTOM[def.analysis.component] : null;
  return (
    <div className="labo-stack">
      {Custom ? (
        <Custom def={def} inv={inv} setInv={setInv} rows={rows} mode={mode} ctx={ctx} />
      ) : (
        <XYAnalysis def={def} inv={inv} setInv={setInv} rows={rows} mode={mode} />
      )}
      <div className="labo-nav">
        <button type="button" className="btn-sym btn-sym-ghost" onClick={onPrev}>
          <ArrowLeft size={16} /> Expérience
        </button>
        <button
          type="button"
          className="btn-sym btn-sym-primary"
          onClick={() => {
            setInv({ analysisDone: true });
            onNext();
          }}
        >
          Je conclus <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
