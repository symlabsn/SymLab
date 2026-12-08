'use client';

// Petites pièces communes aux paillasses virtuelles.

import { useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { fmt } from '@/modules/lab';

const roundTo = (v, step) => {
  const dec = String(step).includes('.') ? String(step).split('.')[1].length : 0;
  return Number((Math.round(v / step) * step).toFixed(dec));
};

/** Curseur avec boutons − / + (réglage fin au doigt). */
export function Slider({ label, value, min, max, step = 1, unit = '', decimals = 0, onChange, disabled }) {
  const set = (v) => onChange(roundTo(Math.max(min, Math.min(max, v)), step));
  return (
    <div className="labo-field">
      <span className="labo-field-label">
        {label} : <b className="num labo-slider-value">{fmt(value, decimals)}{unit ? ` ${unit}` : ''}</b>
      </span>
      <div className="labo-slider">
        <button
          type="button"
          className="labo-step-btn"
          aria-label={`${label} : diminuer`}
          disabled={disabled || value <= min}
          onClick={() => set(value - step)}
        >
          <Minus size={16} />
        </button>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-label={label}
          aria-valuetext={`${fmt(value, decimals)} ${unit}`}
          onChange={(e) => set(Number(e.target.value))}
        />
        <button
          type="button"
          className="labo-step-btn"
          aria-label={`${label} : augmenter`}
          disabled={disabled || value >= max}
          onClick={() => set(value + step)}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}

/** Groupe de puces à choix unique. */
export function ChipGroup({ label, options, value, onChange, disabled }) {
  return (
    <div className="labo-field">
      <span className="labo-field-label">{label}</span>
      <div className="chips" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="chip"
            aria-pressed={value === o.id}
            disabled={disabled}
            onClick={() => onChange(o.id)}
          >
            {o.swatch && <span className="labo-swatch labo-swatch-sm" style={{ background: o.swatch }} aria-hidden="true" />}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Afficheur numérique d'appareil de mesure. */
export function Lcd({ label, value, unit, note, off }) {
  return (
    <div className={`labo-lcd ${off ? 'off' : ''}`}>
      <span className="labo-lcd-label">{label}</span>
      <span className="labo-lcd-value" aria-live="off">
        {value}
        {unit && <small> {unit}</small>}
      </span>
      {note && <span className="labo-lcd-note">{note}</span>}
    </div>
  );
}

/** Message bref qui confirme une action (mesure notée…). */
export function useFlash(ms = 3200) {
  const [msg, setMsg] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flash = (text, tone = 'ok') => {
    setMsg({ text, tone });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), ms);
  };
  return [msg, flash];
}

export function Flash({ msg }) {
  return (
    <p className={`labo-flash ${msg?.tone || ''}`} role="status" aria-live="polite">
      {msg && (
        <>
          {msg.tone === 'ok' && <Check size={16} aria-hidden="true" />}
          <span>{msg.text}</span>
        </>
      )}
    </p>
  );
}

/**
 * Boucle d'animation (requestAnimationFrame) active seulement quand `active` est vrai.
 * Le chronomètre interne repart de zéro quand `key` change.
 */
export function useFrame(active, onFrame, key = 0) {
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });
  useEffect(() => {
    if (!active) return undefined;
    let raf = 0;
    const start = performance.now();
    const loop = (now) => {
      cb.current(Math.max(0, (now - start) / 1000), now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, key]);
}

/** Bruit gaussien (Box-Muller) : les instruments ne sont jamais parfaits. */
export function gauss(sigma = 1) {
  const u = 1 - Math.random();
  const v = Math.random();
  return sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
