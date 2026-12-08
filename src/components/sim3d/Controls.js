'use client';

// Commandes des labos 3D : grandes cibles tactiles (44 px et plus), valeurs
// affichées à la française, chaque changement s'applique immédiatement à la scène.

import { useId } from 'react';

export const fr = (x, d = 2) => {
  if (!Number.isFinite(x)) return '—';
  const p = 10 ** d;
  return String(Math.round(x * p) / p).replace('.', ',');
};

export function Slider({ label, value, min, max, step = 1, unit = '', decimals = 1, onChange, format }) {
  const id = useId();
  const pct = `${((value - min) / (max - min)) * 100}%`;
  const shown = format ? format(value) : `${fr(value, decimals)}${unit ? ` ${unit}` : ''}`;
  return (
    <div>
      <div className="s3d-label">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{shown}</output>
      </div>
      <input
        id={id}
        className="s3d-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--pct': pct }}
        aria-valuetext={shown}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="s3d-scale" aria-hidden="true">
        <span>{format ? format(min) : fr(min, decimals)}</span>
        <span>{format ? format(max) : fr(max, decimals)}</span>
      </div>
    </div>
  );
}

export function Segmented({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="s3d-seg">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  );
}

export function Switch({ label, checked, onChange }) {
  const id = useId();
  return (
    <label className="s3d-switch" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

/** Pastille de mesure posée sur la scène. */
export function Readout({ label, value, tone }) {
  return (
    <span className="s3d-readout" data-tone={tone}>
      {label} <b>{value}</b>
    </span>
  );
}
