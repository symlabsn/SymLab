'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { AlertTriangle, ArrowLeft, ArrowRight, ClipboardList, Home, MonitorSmartphone, Plus } from 'lucide-react';
import DataTable from './DataTable';
import { Countdown, Stopwatch } from './Tools';
import { columnsFor } from './investigations';
import { newId } from './useLabStore';
import { BENCH_LOADERS } from './benches/loaders';
import { fmt, isNum, oneAtATimeRatio, parseNum } from './stats';

function BenchLoading() {
  return <div className="labo-empty">Installation de la paillasse…</div>;
}

// Les paillasses passent par les mêmes chargeurs que le préchargement de l'accueil du labo :
// ce sont donc exactement les mêmes fichiers, déjà gardés sur l'appareil pour le hors-connexion.
const BENCHES = {
  pendule: dynamic(() => BENCH_LOADERS.pendule(), { ssr: false, loading: BenchLoading }),
  ohm: dynamic(() => BENCH_LOADERS.ohm(), { ssr: false, loading: BenchLoading }),
  ressort: dynamic(() => BENCH_LOADERS.ressort(), { ssr: false, loading: BenchLoading }),
  coeur: dynamic(() => BENCH_LOADERS.coeur(), { ssr: false, loading: BenchLoading }),
  bissap: dynamic(() => BENCH_LOADERS.bissap(), { ssr: false, loading: BenchLoading }),
  reaction: dynamic(() => BENCH_LOADERS.reaction(), { ssr: false, loading: BenchLoading }),
};

const inputColumns = (def) =>
  columnsFor(def, 'real').filter((c) => c.kind !== 'derived' && (c.input || c.options));

const initialValues = (cols) =>
  Object.fromEntries(
    cols.map((c) => {
      if (c.input?.default !== undefined) return [c.key, String(c.input.default)];
      if (c.options && c.input?.type !== 'color') return [c.key, c.options[0].id];
      return [c.key, ''];
    })
  );

/** Saisie des mesures d'une expérience réelle, avec les instruments du téléphone. */
function RealEntry({ def, onRecord }) {
  const cols = useMemo(() => inputColumns(def), [def]);
  const [values, setValues] = useState(() => initialValues(cols));
  const [error, setError] = useState(null);
  const set = (k, v) => setValues((p) => ({ ...p, [k]: v }));
  const swCol = cols.find((c) => c.input?.fromStopwatch);
  const clockCol = cols.find((c) => c.input?.fromClock);
  const cdCol = cols.find((c) => c.input?.fromCountdown);

  const submit = (e) => {
    e.preventDefault();
    const out = {};
    for (const c of cols) {
      const raw = values[c.key];
      const isText = c.options || c.input?.type === 'text' || c.input?.type === 'color' || c.input?.type === 'choice';
      if (isText) {
        if (!raw && !c.input?.optional) {
          setError(`Indique : ${c.label.toLowerCase()}.`);
          return;
        }
        out[c.key] = raw || null;
        continue;
      }
      if (raw === '' || raw === undefined) {
        if (c.input?.optional) {
          out[c.key] = null;
          continue;
        }
        setError(`Indique : ${c.label.toLowerCase()}${c.unit ? ` (en ${c.unit})` : ''}.`);
        return;
      }
      const v = parseNum(raw);
      if (!isNum(v)) {
        setError(`« ${raw} » n’est pas un nombre. Exemple : ${c.input?.placeholder || '12,5'}`);
        return;
      }
      if ((isNum(c.input?.min) && v < c.input.min) || (isNum(c.input?.max) && v > c.input.max)) {
        setError(`${c.label} : ${fmt(v, c.decimals ?? 2)} ${c.unit || ''} semble hors des valeurs possibles. Vérifie ta mesure.`);
        return;
      }
      out[c.key] = v;
    }
    setError(null);
    onRecord(out);
    // On garde les paramètres (facteurs) et on vide les mesures pour la suivante.
    setValues((prev) => {
      const next = { ...prev };
      cols.filter((c) => c.kind === 'measure').forEach((c) => {
        next[c.key] = c.input?.default !== undefined ? String(c.input.default) : '';
      });
      return next;
    });
  };

  return (
    <div className="labo-stack-sm">
      {(swCol || clockCol || cdCol) && (
        <div className="labo-tools">
          {swCol && <Stopwatch onUse={(s) => set(swCol.key, fmt(s, 2))} useLabel="Utiliser cette durée" />}
          {clockCol && (
            <Stopwatch
              title="Chronomètre de séance"
              onUse={(s) => set(clockCol.key, fmt(s / 60, 1))}
              useLabel="Noter ce temps (min)"
            />
          )}
          {cdCol && <Countdown seconds={15} title="Minuteur 15 s (pouls)" />}
        </div>
      )}

      <form className="labo-card labo-entry" onSubmit={submit} noValidate>
        <p className="labo-entry-title">
          <ClipboardList size={17} aria-hidden="true" /> Nouvelle mesure
        </p>
        <div className="labo-entry-grid">
          {cols.map((c) => {
            const id = `in-${def.id}-${c.key}`;
            const label = (
              <span className="labo-field-label">
                {c.label}
                {c.sym ? ` ${c.sym}` : ''}
                {c.unit ? ` (${c.unit})` : ''}
                {c.input?.optional ? <span className="labo-opt"> · facultatif</span> : null}
              </span>
            );
            if (c.input?.type === 'color') {
              return (
                <div key={c.key} className="labo-field labo-field-wide">
                  {label}
                  <div className="labo-colors" role="radiogroup" aria-label={c.label}>
                    {c.options.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        role="radio"
                        aria-checked={values[c.key] === o.id}
                        className="labo-color"
                        onClick={() => set(c.key, o.id)}
                      >
                        <span className="labo-swatch" style={{ background: o.hex }} />
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }
            if (c.options) {
              return (
                <label key={c.key} className="labo-field" htmlFor={id}>
                  {label}
                  <select id={id} className="input-sym" value={values[c.key]} onChange={(e) => set(c.key, e.target.value)}>
                    {c.options.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            if (c.input?.type === 'text') {
              return (
                <label key={c.key} className="labo-field labo-field-wide" htmlFor={id}>
                  {label}
                  <input
                    id={id}
                    className="input-sym"
                    list={`${id}-list`}
                    placeholder={c.input.placeholder}
                    value={values[c.key]}
                    onChange={(e) => set(c.key, e.target.value.slice(0, 60))}
                  />
                  {c.input.suggestions && (
                    <datalist id={`${id}-list`}>
                      {c.input.suggestions.map((s) => (
                        <option key={s} value={s} />
                      ))}
                    </datalist>
                  )}
                </label>
              );
            }
            return (
              <label key={c.key} className="labo-field" htmlFor={id}>
                {label}
                <input
                  id={id}
                  className="input-sym num"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder={c.input?.placeholder}
                  value={values[c.key]}
                  onChange={(e) => set(c.key, e.target.value)}
                />
              </label>
            );
          })}
        </div>
        {error && (
          <p className="labo-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-sym btn-sym-primary">
          <Plus size={16} /> Noter cette mesure
        </button>
      </form>
    </div>
  );
}

export default function ExperimentStep({ def, inv, setInv, rows, mode, otherModeCount, onPrev, onNext }) {
  const [lastId, setLastId] = useState(null);
  const Bench = BENCHES[def.id];
  const cols = columnsFor(def, mode);

  const record = (vals) => {
    const row = { id: newId(), mode, at: Date.now(), ...vals };
    setInv((prev) => ({ ...prev, rows: [...(prev.rows || []), row] }));
    setLastId(row.id);
  };

  const remove = (rowId) => setInv((prev) => ({ ...prev, rows: (prev.rows || []).filter((r) => r.id !== rowId) }));

  const setBench = (patch) =>
    setInv((prev) => {
      const cur = prev.bench || {};
      return { ...prev, bench: { ...cur, ...(typeof patch === 'function' ? patch(cur) : patch) } };
    });

  const missing = Math.max(0, def.minRows - rows.length);
  const multi = (def.factors || []).filter((f) => cols.some((c) => c.key === f)).length > 1;
  const ratio = multi ? oneAtATimeRatio(rows, def.factors) : null;

  return (
    <div className="labo-stack">
      <div className="seg labo-mode-seg" role="group" aria-label="Façon d’expérimenter">
        {['virtual', 'real'].map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setInv({ mode: m })}>
            {m === 'virtual' ? <MonitorSmartphone size={15} /> : <Home size={15} />} {def.modes[m].label}
          </button>
        ))}
      </div>
      {otherModeCount > 0 && (
        <p className="labo-note">
          {otherModeCount} mesure{otherModeCount > 1 ? 's' : ''} enregistrée{otherModeCount > 1 ? 's' : ''} dans l’autre mode
          (elles ne sont pas mélangées à celles-ci).
        </p>
      )}

      {mode === 'virtual' ? (
        Bench ? (
          <Bench rows={rows} onRecord={record} bench={inv.bench || {}} setBench={setBench} />
        ) : null
      ) : (
        <>
          <details className="labo-card labo-details">
            <summary>Rappel du protocole et de la sécurité</summary>
            <ol className="labo-list labo-ol">
              {def.modes.real.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {def.modes.real.safety?.map((s) => (
              <p key={s} className="labo-safety">
                <AlertTriangle size={15} aria-hidden="true" /> {s}
              </p>
            ))}
          </details>
          <RealEntry def={def} onRecord={record} />
        </>
      )}

      <section className="labo-stack-sm" aria-labelledby="mes-mesures">
        <div className="labo-row labo-between">
          <h3 id="mes-mesures" className="labo-h2">
            Mes mesures <span className="labo-count">{rows.length}</span>
          </h3>
          {missing > 0 ? (
            <span className="labo-note">
              Encore {missing} mesure{missing > 1 ? 's' : ''} avant l’analyse
            </span>
          ) : (
            <span className="pill ok">Assez de mesures pour analyser</span>
          )}
        </div>
        <DataTable
          columns={cols}
          rows={rows}
          onDelete={remove}
          highlightId={lastId}
          caption={`Mesures de l’investigation ${def.title}`}
        />
        {ratio !== null && rows.length >= 4 && ratio < 0.7 && (
          <div className="labo-warn" role="note">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              Attention : entre plusieurs mesures successives, tu as changé <b>deux paramètres à la fois</b>. Dans ce cas,
              impossible de savoir lequel a un effet. Change un seul paramètre à la fois, toutes choses égales par ailleurs.
            </p>
          </div>
        )}
      </section>

      <div className="labo-nav">
        <button type="button" className="btn-sym btn-sym-ghost" onClick={onPrev}>
          <ArrowLeft size={16} /> Hypothèse
        </button>
        <button type="button" className="btn-sym btn-sym-primary" onClick={onNext} disabled={missing > 0}>
          J’analyse mes résultats <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
