'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, RefreshCw, Search, Trash2, Undo2 } from 'lucide-react';
import { G_SCOLAIRE, SPRINGS } from '../investigations';
import { fmt, isNum, parseNum } from '../stats';
import { Flash, useFlash, useFrame } from './parts';

const MASS_SET = [10, 20, 50, 100, 200];
const MAX_FACTOR = 1.4; // masse maximale accrochable = 1,4 × limite d'élasticité

// Dessin : la règle commence (0 cm) au point d'attache du ressort.
const Y0 = 26;
const S = 4.8; // px par cm
const RULER_MAX = 60;
const SX = 112; // axe du ressort
const RX = 176; // bord gauche de la règle

/** Longueur d'équilibre (cm) d'un ressort chargé de m grammes. */
function eqLength(sp, m, extra) {
  const s = SPRINGS[sp];
  const elastic = Math.min(m, s.limit);
  let dl = ((elastic / 1000) * G_SCOLAIRE * 100) / s.k;
  // Au-delà de la limite d'élasticité, le ressort « cède » : il s'allonge davantage.
  if (m > s.limit) dl += (((m - s.limit) / 1000) * G_SCOLAIRE * 100 * 1.8) / s.k;
  return s.l0 + extra + dl;
}

function springPath(yTop, yBottom, coils = 15, amp = 9) {
  const a = yTop + 6;
  const b = yBottom - 6;
  const step = (b - a) / (coils * 2);
  let d = `M${SX},${yTop} L${SX},${a}`;
  for (let i = 0; i < coils * 2; i += 1) {
    d += ` L${SX + (i % 2 === 0 ? amp : -amp)},${a + step * (i + 0.5)}`;
  }
  return `${d} L${SX},${b} L${SX},${yBottom}`;
}

function Ruler() {
  const ticks = [];
  for (let c = 0; c <= RULER_MAX; c += 1) {
    const y = Y0 + c * S;
    const big = c % 5 === 0;
    ticks.push(<line key={c} x1={RX} x2={RX + (big ? 12 : 6)} y1={y} y2={y} className="labo-sv-tick" />);
    if (c % 10 === 0) {
      ticks.push(
        <text key={`t${c}`} x={RX + 15} y={y} dy="0.32em" className="labo-sv-small">
          {c}
        </text>
      );
    }
  }
  return (
    <g aria-hidden="true">
      <rect x={RX} y={Y0 - 4} width="30" height={RULER_MAX * S + 8} rx="2" className="labo-sv-ruler" />
      {ticks}
      <text x={RX + 15} y={Y0 + RULER_MAX * S + 16} className="labo-sv-small">cm</text>
    </g>
  );
}

/** Loupe sur la règle, centrée sur l'index : on y lit les millimètres. */
function Loupe({ l }) {
  const Z = 30; // px par cm dans la loupe
  const H = 132;
  const cy = H / 2;
  const items = [];
  const from = Math.floor((l - 2.4) * 10);
  const to = Math.ceil((l + 2.4) * 10);
  for (let mm = from; mm <= to; mm += 1) {
    if (mm < 0) continue;
    const y = cy + (mm / 10 - l) * Z;
    const len = mm % 10 === 0 ? 30 : mm % 5 === 0 ? 20 : 11;
    items.push(<line key={mm} x1="40" x2={40 + len} y1={y} y2={y} className="labo-sv-tick" />);
    if (mm % 10 === 0) {
      items.push(
        <text key={`t${mm}`} x="76" y={y} dy="0.34em" className="labo-sv-loupe-n">
          {mm / 10}
        </text>
      );
    }
  }
  return (
    <svg viewBox={`0 0 120 ${H}`} className="labo-loupe" role="img" aria-label="Loupe sur la règle graduée, autour de l’index">
      <rect x="36" y="0" width="80" height={H} className="labo-sv-ruler" />
      {items}
      <line x1="2" x2="64" y1={cy} y2={cy} className="labo-sv-index" />
      <text x="4" y={cy - 6} className="labo-sv-small">index</text>
    </svg>
  );
}

function SpringScene({ sp, masses, target }) {
  const [l, setL] = useState(target);
  const [anim, setAnim] = useState(null);
  const lRef = useRef(target);
  const m = masses.reduce((a, b) => a + b, 0);
  const k = SPRINGS[sp].k;

  useEffect(() => {
    if (Math.abs(target - lRef.current) < 1e-6) return;
    const Tosc = 2 * Math.PI * Math.sqrt(Math.max(m, 20) / 1000 / k);
    setAnim({ from: lRef.current, to: target, Tosc, key: performance.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useFrame(
    !!anim,
    (el) => {
      if (!anim) return;
      const v = anim.to + (anim.from - anim.to) * Math.exp(-el / 0.45) * Math.cos((2 * Math.PI * el) / anim.Tosc);
      lRef.current = el > 2.6 ? anim.to : v;
      setL(lRef.current);
      if (el > 2.6) setAnim(null);
    },
    anim?.key
  );

  const yIdx = Y0 + l * S;
  let y = yIdx + 10;
  const blocks = masses.map((mm, i) => {
    const h = 6 + 4 * Math.cbrt(mm / 10);
    const w = 16 + 5 * Math.cbrt(mm / 10);
    const b = (
      <g key={i}>
        <rect x={SX - w / 2} y={y} width={w} height={h} rx="2" className="labo-sv-mass" />
        {h > 11 && (
          <text x={SX} y={y + h / 2} dy="0.34em" textAnchor="middle" className="labo-sv-mass-t">
            {mm}
          </text>
        )}
      </g>
    );
    y += h + 1;
    return b;
  });

  return (
    <div className="labo-spring">
      <svg viewBox={`0 0 260 ${Y0 + RULER_MAX * S + 40}`} role="img" aria-label={`${SPRINGS[sp].label} avec ${m} g accrochés`}>
        <rect x="40" y="8" width="180" height="10" rx="3" className="labo-sv-support" />
        <Ruler />
        <path d={springPath(Y0 - 8, yIdx)} className="labo-sv-spring" />
        <line x1={SX - 10} x2={RX} y1={yIdx} y2={yIdx} className="labo-sv-index" />
        <line x1={SX} x2={SX} y1={yIdx} y2={yIdx + 10} className="labo-sv-string" />
        {blocks}
        <text x="8" y={Y0 + 12} className="labo-sv-label">
          m = {m} g
        </text>
      </svg>
      <div className="labo-loupe-box">
        <span className="labo-field-label">
          <Search size={14} aria-hidden="true" /> Loupe
        </span>
        <Loupe l={l} />
        <span className={`labo-note ${anim ? 'labo-moving' : ''}`}>{anim ? 'Le ressort oscille…' : 'Immobile : tu peux lire.'}</span>
      </div>
    </div>
  );
}

export default function RessortBench({ rows, onRecord, bench, setBench }) {
  const [sp, setSp] = useState('A');
  const [masses, setMasses] = useState([]);
  const [reading, setReading] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [msg, flash] = useFlash();
  const deformed = bench.deformed || {};
  const extra = deformed[sp] || 0;
  const m = masses.reduce((a, b) => a + b, 0);
  const target = eqLength(sp, m, extra);
  const maxMass = SPRINGS[sp].limit * MAX_FACTOR;
  const hasZero = rows.some((r) => r.ressort === sp && r.m === 0);

  const add = (mm) => {
    if (m + mm > maxMass) {
      flash(`Pas plus de ${maxMass} g sur le ${SPRINGS[sp].label.toLowerCase()} : il pourrait casser.`, 'bad');
      return;
    }
    const next = m + mm;
    setMasses((p) => [...p, mm]);
    setConfirm(false);
    const s = SPRINGS[sp];
    if (next > s.limit) {
      // Déformation permanente : le ressort ne reviendra plus à sa longueur à vide.
      const set = Math.min(10, 2 + (8 * (next - s.limit)) / s.limit);
      if (set > extra) setBench((b) => ({ deformed: { ...(b.deformed || {}), [sp]: Math.round(set * 10) / 10 }, deformedOnce: sp }));
    }
  };

  const changeSpring = (v) => {
    setSp(v);
    setMasses([]);
    setReading('');
    setConfirm(false);
  };

  const submit = (e, force = false) => {
    e?.preventDefault();
    const v = parseNum(reading);
    if (!isNum(v) || v <= 0) {
      flash('Écris la longueur lue sur la règle, en cm (par exemple 14,5).', 'bad');
      return;
    }
    if (!force && Math.abs(v - target) > 0.25) {
      setConfirm(true);
      return;
    }
    onRecord({ ressort: sp, m, l: v });
    setConfirm(false);
    setReading('');
    flash(`Mesure notée : ${SPRINGS[sp].label}, m = ${m} g, ℓ = ${fmt(v, 1)} cm.`);
  };

  return (
    <div className="labo-bench labo-stack">
      <div className="labo-bench-grid">
        <figure className="labo-scene">
          <SpringScene sp={sp} masses={masses} target={target} />
        </figure>

        <div className="labo-stack-sm">
          <div className="labo-field">
            <span className="labo-field-label">Ressort</span>
            <div className="seg" role="group" aria-label="Choix du ressort">
              {['A', 'B'].map((id) => (
                <button key={id} type="button" aria-pressed={sp === id} onClick={() => changeSpring(id)}>
                  {SPRINGS[id].label}
                </button>
              ))}
            </div>
          </div>
          <div className="labo-field">
            <span className="labo-field-label">Accrocher une masse marquée</span>
            <div className="chips" role="group" aria-label="Masses marquées">
              {MASS_SET.map((mm) => (
                <button key={mm} type="button" className="chip" onClick={() => add(mm)}>
                  + {mm} g
                </button>
              ))}
            </div>
          </div>
          <div className="labo-row">
            <button
              type="button"
              className="btn-sym btn-sym-ghost btn-sym-sm"
              disabled={!masses.length}
              onClick={() => {
                setMasses((p) => p.slice(0, -1));
                setConfirm(false);
              }}
            >
              <Undo2 size={15} /> Enlever la dernière
            </button>
            <button
              type="button"
              className="btn-sym btn-sym-ghost btn-sym-sm"
              disabled={!masses.length}
              onClick={() => {
                setMasses([]);
                setConfirm(false);
              }}
            >
              <Trash2 size={15} /> Tout décrocher
            </button>
          </div>
          {!hasZero && (
            <p className="labo-tip-box">
              <span>
                Commence par la <b>longueur à vide</b> ℓ₀ : sans aucune masse (m = 0 g), lis la position de l’index.
              </span>
            </p>
          )}
          {extra > 0 && m === 0 && (
            <p className="labo-warn">
              <span>
                Observe la longueur à vide maintenant, et compare-la avec ta toute première mesure.{' '}
                <button
                  type="button"
                  className="labo-link-btn"
                  onClick={() => setBench((b) => ({ deformed: { ...(b.deformed || {}), [sp]: 0 } }))}
                >
                  <RefreshCw size={14} /> Remplacer par un ressort neuf
                </button>
              </span>
            </p>
          )}
        </div>
      </div>

      <form className="labo-card labo-entry" onSubmit={submit} noValidate>
        <label className="labo-field">
          <span className="labo-field-label">
            Longueur ℓ lue sur la règle (cm), avec m = {m} g
          </span>
          <input
            className="input-sym num"
            inputMode="decimal"
            placeholder="ex. 14,5"
            value={reading}
            onChange={(e) => {
              setReading(e.target.value);
              setConfirm(false);
            }}
          />
        </label>
        <p className="labo-note">Place ton œil bien en face de l’index (utilise la loupe) et lis au millimètre près.</p>
        {confirm && (
          <div className="labo-warn" role="alert">
            <span>
              Ta lecture semble loin de la position de l’index. Relis la règle avec la loupe, puis corrige ou{' '}
              <button type="button" className="labo-link-btn" onClick={() => submit(null, true)}>
                confirme {reading} cm
              </button>
              .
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
