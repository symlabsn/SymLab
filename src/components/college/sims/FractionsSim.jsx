'use client';

import { useState } from 'react';
import { Check, PieChart, Star } from 'lucide-react';

const frAuto = (x, max = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: max });

export default function FractionsSim({ onMissionComplete, isDone }) {
  const [st, setSt] = useState({
    L: { d: 4, n: 0 },
    R: { d: 6, n: 0 }
  });
  const [reported, setReported] = useState(isDone);

  const updateSide = (sd, key, delta) => {
    setSt(prev => {
      const next = { ...prev, [sd]: { ...prev[sd] } };
      const o = next[sd];
      if (key === 'd') {
        o.d = Math.max(2, Math.min(12, o.d + delta));
        o.n = Math.min(o.n, o.d);
      } else {
        o.n = Math.max(0, Math.min(o.d, o.n + delta));
      }

      // Vérification mission
      const m1 = next.L.d === 4 && next.L.n === 3;
      const m2 = m1 && next.R.d === 8 && next.R.n === 6;
      if (m2 && !reported) {
        setReported(true);
        if (onMissionComplete) onMissionComplete();
      }

      return next;
    });
  };

  const togglePart = (sd, idx) => {
    setSt(prev => {
      const next = { ...prev, [sd]: { ...prev[sd] } };
      const o = next[sd];
      o.n = idx === o.n - 1 ? idx : idx + 1;

      const m1 = next.L.d === 4 && next.L.n === 3;
      const m2 = m1 && next.R.d === 8 && next.R.n === 6;
      if (m2 && !reported) {
        setReported(true);
        if (onMissionComplete) onMissionComplete();
      }

      return next;
    });
  };

  const renderDisk = (cx, cy, r, o, sd) => {
    const parts = [];
    if (o.d === 1) {
      parts.push(
        <circle
          key="part-0"
          cx={cx}
          cy={cy}
          r={r}
          className={`part ${o.n ? 'on' : ''}`}
          onClick={() => togglePart(sd, 0)}
        />
      );
    } else {
      for (let i = 0; i < o.d; i++) {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / o.d;
        const a1 = a0 + (2 * Math.PI) / o.d;
        const p0x = (cx + r * Math.cos(a0)).toFixed(2);
        const p0y = (cy + r * Math.sin(a0)).toFixed(2);
        const p1x = (cx + r * Math.cos(a1)).toFixed(2);
        const p1y = (cy + r * Math.sin(a1)).toFixed(2);
        parts.push(
          <path
            key={`part-${i}`}
            d={`M${cx} ${cy} L${p0x} ${p0y} A${r} ${r} 0 0 1 ${p1x} ${p1y} Z`}
            className={`part ${i < o.n ? 'on' : ''}`}
            onClick={() => togglePart(sd, i)}
          />
        );
      }
    }

    return (
      <g key={sd}>
        {parts}
        <circle cx={cx} cy={cy} r={r} className="rim" />
      </g>
    );
  };

  const fL = st.L.n / st.L.d;
  const fR = st.R.n / st.R.d;
  const cmp = Math.abs(fL - fR) < 1e-9 ? '=' : fL < fR ? '<' : '>';

  const m1 = st.L.d === 4 && st.L.n === 3;
  const m2 = m1 && st.R.d === 8 && st.R.n === 6;

  return (
    <div className="sim">
      {/* SVG des deux gâteaux */}
      <svg className="bench" viewBox="0 0 360 200" role="img" aria-label="Deux gâteaux découpés en fractions égales">
        {renderDisk(92, 86, 66, st.L, 'L')}
        {renderDisk(268, 86, 66, st.R, 'R')}
        <text x="180" y="100" textAnchor="middle" className="cmp">
          {cmp}
        </text>
        <text x="92" y="186" textAnchor="middle" className="frac">
          {st.L.n}/{st.L.d} ≈ {frAuto(fL, 2)}
        </text>
        <text x="268" y="186" textAnchor="middle" className="frac">
          {st.R.n}/{st.R.d} ≈ {frAuto(fR, 2)}
        </text>
      </svg>

      {/* Contrôleurs des fractions */}
      <div className="fr-ctrls">
        {['L', 'R'].map(sd => (
          <div key={sd} className="fr-ctrl">
            <span className="eyebrow">{sd === 'L' ? 'Gâteau de gauche' : 'Gâteau de droite'}</span>
            <div className="count">
              <span>Parts</span>
              <button
                type="button"
                className="btn-sym btn-sym-ghost btn-sym-sm"
                onClick={() => updateSide(sd, 'd', -1)}
                aria-label="Moins de parts"
              >
                −
              </button>
              <b className="num">{st[sd].d}</b>
              <button
                type="button"
                className="btn-sym btn-sym-ghost btn-sym-sm"
                onClick={() => updateSide(sd, 'd', 1)}
                aria-label="Plus de parts"
              >
                +
              </button>
            </div>
            <div className="count">
              <span>Coloriées</span>
              <button
                type="button"
                className="btn-sym btn-sym-ghost btn-sym-sm"
                onClick={() => updateSide(sd, 'n', -1)}
                aria-label="Moins de parts coloriées"
              >
                −
              </button>
              <b className="num">{st[sd].n}</b>
              <button
                type="button"
                className="btn-sym btn-sym-ghost btn-sym-sm"
                onClick={() => updateSide(sd, 'n', 1)}
                aria-label="Plus de parts coloriées"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[var(--muted)]">
        💡 Astuce : tu peux aussi toucher directement les parts de gâteau pour les colorier.
      </p>

      {/* Défi fractions */}
      <div className="task-sym">
        <div className="task-title text-base font-bold">
          <PieChart size={18} className="text-[var(--lab)] inline" /> Mission Fractions Égales
        </div>
        <ul className="space-y-2 text-sm font-bold">
          <li className={`flex items-center gap-2 ${m1 ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}`}>
            <span className={`w-5 h-5 rounded-md border flex items-center justify-center ${m1 ? 'bg-[var(--ok)] text-white border-[var(--ok)]' : 'border-[var(--line)]'}`}>
              {m1 && <Check size={14} />}
            </span>
            <span>Étape 1 : Colorie 3/4 du gâteau de gauche (3 parts sur 4)</span>
          </li>
          <li className={`flex items-center gap-2 ${m2 ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}`}>
            <span className={`w-5 h-5 rounded-md border flex items-center justify-center ${m2 ? 'bg-[var(--ok)] text-white border-[var(--ok)]' : 'border-[var(--line)]'}`}>
              {m2 && <Check size={14} />}
            </span>
            <span>Étape 2 : Découpe le gâteau de droite en 8 parts et colorie la même quantité (6/8)</span>
          </li>
        </ul>
      </div>

      {/* Message de victoire */}
      {reported && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Bravo ! 3/4 = 6/8 : c'est la même proportion, découpée 2 fois plus finement (+50 XP).</span>
        </div>
      )}
    </div>
  );
}
