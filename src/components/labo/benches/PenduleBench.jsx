'use client';

import { useEffect, useRef, useState } from 'react';
import { Hand, Plus, RotateCcw } from 'lucide-react';
import { Stopwatch } from '../Tools';
import { G_DAKAR } from '../investigations';
import { fmt, isNum, parseNum } from '../stats';
import { ChipGroup, Flash, Slider, useFlash, useFrame } from './parts';

const MASSES = [20, 50, 100, 200].map((m) => ({ id: m, label: `${m} g` }));
const ANGLES = [10, 20, 30].map((a) => ({ id: a, label: `${a}°` }));
const TAU = 90; // s : amortissement faible (fil fin, objet dense)

// Géométrie du dessin (unités SVG)
const W = 320;
const H = 292;
const PX = 160;
const PY = 22;
const S = 1.6; // px par cm

/** Période réelle d'un pendule (avec la petite correction due à l'amplitude). */
function period(Lcm, thetaDeg) {
  const th = (thetaDeg * Math.PI) / 180;
  return 2 * Math.PI * Math.sqrt(Lcm / 100 / G_DAKAR) * (1 + (th * th) / 16);
}

function Protractor() {
  const R = 56;
  const ticks = [-30, -20, -10, 0, 10, 20, 30];
  const pt = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [PX - r * Math.sin(a), PY + r * Math.cos(a)];
  };
  const [x0, y0] = pt(-38, R);
  const [x1, y1] = pt(38, R);
  return (
    <g aria-hidden="true">
      <path d={`M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`} className="labo-sv-arc" />
      {ticks.map((d) => {
        const [a, b] = pt(d, R - 5);
        const [c, e] = pt(d, R + 5);
        const [tx, ty] = pt(d, R + 15);
        return (
          <g key={d}>
            <line x1={a} y1={b} x2={c} y2={e} className="labo-sv-tick" />
            {d !== 0 && (
              <text x={tx} y={ty} dy="0.32em" textAnchor="middle" className="labo-sv-small">
                {Math.abs(d)}°
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function PenduleBench({ onRecord }) {
  const [L, setLRaw] = useState(60);
  const [m, setMRaw] = useState(50);
  const [theta, setThetaRaw] = useState(10);
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [n, setN] = useState('10');
  const [t, setT] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [msg, flash] = useFlash();
  const armRef = useRef(null);
  const countRef = useRef(0);
  const T = period(L, theta);
  const Lpx = L * S;
  const r = 5 + 3 * Math.cbrt(m / 20);

  const stop = () => {
    setRunning(false);
    setCount(0);
    countRef.current = 0;
  };
  // Changer un réglage arrête le pendule (on ne modifie pas une expérience en cours).
  const setL = (v) => {
    stop();
    setLRaw(v);
  };
  const setM = (v) => {
    stop();
    setMRaw(v);
  };
  const setTheta = (v) => {
    stop();
    setThetaRaw(v);
  };

  useEffect(() => {
    if (!running) armRef.current?.setAttribute('transform', `rotate(${theta} ${PX} ${PY})`);
  }, [running, theta, L]);

  useFrame(running, (el) => {
    const a = theta * Math.exp(-el / TAU) * Math.cos((2 * Math.PI * el) / T);
    armRef.current?.setAttribute('transform', `rotate(${a.toFixed(3)} ${PX} ${PY})`);
    const k = Math.floor(el / T);
    if (k !== countRef.current) {
      countRef.current = k;
      setCount(k);
    }
  });

  const submit = (e, force = false) => {
    e?.preventDefault();
    const nv = parseNum(n);
    const tv = parseNum(t);
    if (!Number.isInteger(nv) || nv < 1 || nv > 50) {
      flash('Indique le nombre d’oscillations comptées (un entier, par exemple 10).', 'bad');
      return;
    }
    if (!isNum(tv) || tv <= 0) {
      flash('Indique la durée mesurée avec le chronomètre.', 'bad');
      return;
    }
    const expected = nv * T;
    if (!force && Math.abs(tv - expected) / expected > 0.2) {
      setConfirm(true);
      return;
    }
    onRecord({ L, m, theta, n: nv, t: tv });
    setConfirm(false);
    setT('');
    flash(`Mesure notée : L = ${L} cm, m = ${m} g, θ = ${theta}°, ${nv} oscillations en ${fmt(tv, 2)} s.`);
  };

  return (
    <div className="labo-bench labo-stack">
      <div className="labo-bench-grid">
        <figure className="labo-scene">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pendule de longueur ${L} cm, masse ${m} g, lâché à ${theta}°`}>
            <rect x="70" y="6" width="180" height="10" rx="3" className="labo-sv-support" />
            <line x1={PX} y1={PY} x2={PX} y2={PY + Lpx + r + 6} className="labo-sv-ref" />
            <Protractor />
            <g ref={armRef} transform={`rotate(${theta} ${PX} ${PY})`}>
              <line x1={PX} y1={PY} x2={PX} y2={PY + Lpx} className="labo-sv-string" />
              <circle cx={PX} cy={PY + Lpx} r={r} className="labo-sv-bob" />
              <circle cx={PX - r * 0.35} cy={PY + Lpx - r * 0.35} r={r * 0.28} className="labo-sv-shine" />
            </g>
            <circle cx={PX} cy={PY} r="3.2" className="labo-sv-pivot" />
            <text x={W - 10} y={H - 10} textAnchor="end" className="labo-sv-label">
              L = {L} cm · m = {m} g
            </text>
          </svg>
          <figcaption className="labo-scene-cap">
            {running ? (
              <span className="pill new">Oscillations complètes depuis le lâcher : {count}</span>
            ) : (
              <span className="labo-note">
                <Hand size={14} aria-hidden="true" /> Le pendule est tenu, écarté de {theta}°.
              </span>
            )}
          </figcaption>
        </figure>

        <div className="labo-stack-sm">
          <Slider label="Longueur du fil L" value={L} min={10} max={150} step={1} unit="cm" onChange={setL} />
          <ChipGroup label="Masse accrochée m" options={MASSES} value={m} onChange={setM} />
          <ChipGroup label="Angle de lâcher θ" options={ANGLES} value={theta} onChange={setTheta} />
          <div className="labo-row">
            {running ? (
              <button type="button" className="btn-sym btn-sym-ghost" onClick={stop}>
                <RotateCcw size={16} /> Arrêter le pendule
              </button>
            ) : (
              <button type="button" className="btn-sym btn-sym-sun" onClick={() => setRunning(true)}>
                <Hand size={16} /> Lâcher le pendule
              </button>
            )}
          </div>
          <p className="labo-note">
            Démarre le chronomètre quand le pendule est à une extrémité, compte 10 oscillations (10 allers-retours), puis
            arrête-le.
          </p>
        </div>
      </div>

      <Stopwatch onUse={(s) => setT(fmt(s, 2))} useLabel="Utiliser cette durée" />

      <form className="labo-card labo-entry" onSubmit={submit} noValidate>
        <div className="labo-entry-grid">
          <label className="labo-field">
            <span className="labo-field-label">Oscillations comptées n</span>
            <input className="input-sym num" inputMode="numeric" value={n} onChange={(e) => setN(e.target.value)} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Durée mesurée t (s)</span>
            <input
              className="input-sym num"
              inputMode="decimal"
              placeholder="ex. 15,52"
              value={t}
              onChange={(e) => {
                setT(e.target.value);
                setConfirm(false);
              }}
            />
          </label>
        </div>
        {confirm && (
          <div className="labo-warn" role="alert">
            <span>
              Cette durée paraît étonnante pour {n} oscillations. As-tu bien compté, et arrêté le chronomètre au bon
              moment ?{' '}
              <button type="button" className="labo-link-btn" onClick={() => submit(null, true)}>
                Noter quand même
              </button>
            </span>
          </div>
        )}
        <button type="submit" className="btn-sym btn-sym-primary">
          <Plus size={16} /> Noter dans mon tableau
        </button>
        <Flash msg={msg} />
      </form>
    </div>
  );
}
