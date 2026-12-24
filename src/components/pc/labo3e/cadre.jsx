'use client';
// Cadre commun des schémas interactifs de physique-chimie 3e : dessin, réglages et bilan.
import { ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import '../pc.css';

export const f = (x, d = 2) => ecrireFr(Math.round(x * 10 ** d) / 10 ** d);
export function Cadre({ vb = '0 0 340 210', titre, dessin, bilan, ok = 'oui', note, children }) {
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox={vb} role="img" aria-label={titre}>
        {dessin}
      </svg>
      <div className="svt">
        {children}
        <p className="svt-bilan" data-ok={ok} aria-live="polite">
          {bilan}
        </p>
        {note ? <p className="svt-note">{note}</p> : null}
      </div>
    </div>
  );
}
export function Glissiere({ nom, texte, v, min, max, pas = 1, onChange }) {
  return (
    <label>
      {nom} : {texte}
      <input className="svt-curseur" type="range" min={min} max={max} step={pas} value={v} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={texte} />
    </label>
  );
}
export const Reglages = ({ children }) => <div className="svt-reglages">{children}</div>;
export function Puces({ nom, options, v, onChange, visible = false }) {
  return (
    <div className="geo-options" role="group" aria-label={nom}>
      {visible && <strong style={{ display: 'inline-block', flex: '0 0 7.2em', width: '7.2em', alignSelf: 'center', fontSize: '0.92em' }}>{nom}</strong>}
      {options.map(([k, t]) => (
        <button key={k} type="button" className="chip" aria-pressed={Array.isArray(v) ? v.includes(k) : v === k} onClick={() => onChange(k)}>
          {t}
        </button>
      ))}
    </div>
  );
}
export const Txt = ({ x, y, a = 'middle', p, c, children }) => (
  <text x={x} y={y} textAnchor={a} className={p ? 'pc-txt-petit' : 'pc-txt'} style={c ? { fill: c } : undefined}>
    {children}
  </text>
);
/** Trait orienté : flèche au milieu (rayon) ou au bout (vecteur). */
export function Trait({ a, b, c = '#e0a100', l = 2, tirets, k = 0.5, fleche = true, t = 5 }) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={l} strokeDasharray={tirets ? '5 4' : undefined} fill="none" />
      {fleche && !tirets && L > 8 && <path d={`M${t} 0L${-t} ${-t * 0.8}V${t * 0.8}Z`} transform={`translate(${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - a[1]) * k}) rotate(${r}) translate(${k === 1 ? -t : 0} 0)`} fill={c} />}
    </g>
  );
}
