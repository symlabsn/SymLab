'use client';

import { useState } from 'react';
import { Check, X, Triangle, Star } from 'lucide-react';

const frAuto = (x, max = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: max });
const parseFr = s => {
  const v = parseFloat(String(s).trim().replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(v) ? v : NaN;
};

export default function PythagoreSim({ onMissionComplete, isDone }) {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [inputH, setInputH] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [reported, setReported] = useState(isDone);

  const n = x => frAuto(x, 2);

  const handleCheck = () => {
    const h = parseFr(inputH);
    if (!Number.isFinite(h)) {
      setFeedback({ ok: false, text: 'Écris un nombre de mètres.' });
      return;
    }
    if (Math.abs(h - 4) <= 0.05) {
      setFeedback({ ok: true, text: 'Exact : 3² + h² = 5², donc h² = 25 − 9 = 16 et h = √16 = 4 mètres !' });
      if (!reported) {
        setReported(true);
        if (onMissionComplete) onMissionComplete();
      }
    } else {
      setFeedback({ ok: false, text: "Pas tout à fait : l'échelle est l'hypoténuse (5 m). Écris 3² + h² = 5² et isole h²." });
    }
  };

  // Dimensions SVG et projection
  const W = 360;
  const Hh = 300;
  const pad = 14;
  const s = Math.min((W - 2 * pad) / (a + 2 * b), (Hh - 2 * pad) / (2 * a + b), 30);

  const C = [0, 0];
  const A = [a * s, 0];
  const B = [0, -b * s];
  const p2 = [b * s, -a * s];

  const sqA = [C, A, [a * s, a * s], [0, a * s]];
  const sqB = [C, B, [-b * s, -b * s], [-b * s, 0]];
  const sqC = [A, B, [B[0] + p2[0], B[1] + p2[1]], [A[0] + p2[0], A[1] + p2[1]]];

  const all = [...sqA, ...sqB, ...sqC];
  const minX = Math.min(...all.map(p => p[0]));
  const maxX = Math.max(...all.map(p => p[0]));
  const minY = Math.min(...all.map(p => p[1]));
  const maxY = Math.max(...all.map(p => p[1]));

  const ox = (W - (maxX - minX)) / 2 - minX;
  const oy = (Hh - (maxY - minY)) / 2 - minY;

  const X = p => (p[0] + ox).toFixed(1);
  const Y = p => (p[1] + oy).toFixed(1);
  const PT = p => `${X(p)},${Y(p)}`;

  const center = pts => [pts.reduce((t, p) => t + p[0], 0) / 4, pts.reduce((t, p) => t + p[1], 0) / 4];

  const c2 = a * a + b * b;
  const c = Math.sqrt(c2);
  const exact = Math.abs(c - Math.round(c * 100) / 100) < 1e-9;
  const L = Math.hypot(p2[0], p2[1]);
  const mk = Math.min(10, s * 0.6);

  return (
    <div className="sim">
      {/* SVG géométrique interactif */}
      <svg className="bench" viewBox="0 0 360 300" role="img" aria-label="Théorème de Pythagore géométrique">
        {/* Carré sur le côté a */}
        <polygon points={sqA.map(PT).join(' ')} fill="var(--pc-soft)" className="sq" />
        {Number.isInteger(a) && Array.from({ length: a - 1 }).map((_, i) => (
          <g key={`grid-a-${i}`}>
            <line x1={X([(i + 1) * s, 0])} y1={Y([0, 0])} x2={X([(i + 1) * s, 0])} y2={Y([0, a * s])} className="grid-u" />
            <line x1={X([0, 0])} y1={Y([0, (i + 1) * s])} x2={X([a * s, 0])} y2={Y([0, (i + 1) * s])} className="grid-u" />
          </g>
        ))}

        {/* Carré sur le côté b */}
        <polygon points={sqB.map(PT).join(' ')} fill="var(--sun-soft)" className="sq" />
        {Number.isInteger(b) && Array.from({ length: b - 1 }).map((_, i) => (
          <g key={`grid-b-${i}`}>
            <line x1={X([-(i + 1) * s, 0])} y1={Y([0, -b * s])} x2={X([-(i + 1) * s, 0])} y2={Y([0, 0])} className="grid-u" />
            <line x1={X([-b * s, 0])} y1={Y([0, -(i + 1) * s])} x2={X([0, 0])} y2={Y([0, -(i + 1) * s])} className="grid-u" />
          </g>
        ))}

        {/* Carré sur l'hypoténuse c */}
        <polygon points={sqC.map(PT).join(' ')} fill="var(--ma-soft)" className="sq" />

        {/* Triangle rectangle ABC */}
        <polygon points={[C, A, B].map(PT).join(' ')} className="tri" />

        {/* Symbole angle droit */}
        <polyline points={`${PT([mk, 0])} ${PT([mk, -mk])} ${PT([0, -mk])}`} className="ra" />

        {/* Étiquettes d'aires */}
        {(() => {
          const cA = center(sqA);
          return (
            <text x={X(cA)} y={(cA[1] + oy + 4).toFixed(1)} textAnchor="middle" className="area text-xs">
              a² = {n(a * a)}
            </text>
          );
        })()}
        {(() => {
          const cB = center(sqB);
          return (
            <text x={X(cB)} y={(cB[1] + oy + 4).toFixed(1)} textAnchor="middle" className="area text-xs">
              b² = {n(b * b)}
            </text>
          );
        })()}
        {(() => {
          const cC = center(sqC);
          return (
            <text x={X(cC)} y={(cC[1] + oy + 4).toFixed(1)} textAnchor="middle" className="area text-xs">
              c² = {n(c2)}
            </text>
          );
        })()}

        {/* Noms des côtés */}
        <text x={X([a * s / 2, -6])} y={Y([0, -6])} textAnchor="middle" className="side">a</text>
        <text x={X([8, 0])} y={Y([0, -b * s / 2 + 4])} className="side">b</text>
        {(() => {
          const mid = [(A[0] + B[0]) / 2 - (p2[0] / L) * 12, (A[1] + B[1]) / 2 - (p2[1] / L) * 12];
          return (
            <text x={X(mid)} y={Y(mid)} textAnchor="middle" className="side">c</text>
          );
        })()}
      </svg>

      {/* Curseurs interactifs a et b */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm font-bold mb-1">
            <label htmlFor="py-a">Côté horizontal a</label>
            <span className="num">{n(a)}</span>
          </div>
          <input
            type="range"
            id="py-a"
            min="1"
            max="8"
            step="0.5"
            value={a}
            onChange={e => setA(parseFloat(e.target.value))}
            className="w-full accent-[var(--lab)]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-bold mb-1">
            <label htmlFor="py-b">Côté vertical b</label>
            <span className="num">{n(b)}</span>
          </div>
          <input
            type="range"
            id="py-b"
            min="1"
            max="8"
            step="0.5"
            value={b}
            onChange={e => setB(parseFloat(e.target.value))}
            className="w-full accent-[var(--lab)]"
          />
        </div>
      </div>

      {/* Équation en direct */}
      <div className="equation flex flex-wrap gap-4 text-sm font-bold p-3 bg-[var(--surface)] border border-[var(--line)] rounded-xl">
        <span>a² + b² = {n(a * a)} + {n(b * b)} = <b>{n(c2)}</b></span>
        <span>c = √{n(c2)} {exact ? '=' : '≈'} <b>{n(c)}</b></span>
      </div>

      {/* Problème à résoudre */}
      <div className="task-sym">
        <div className="task-title text-base font-bold">
          <Triangle size={18} className="text-[var(--lab)] inline" /> Le problème de l'échelle
        </div>
        <p className="text-sm">
          Une échelle de 5 m est appuyée contre le mur vertical de la classe. Son pied est posé à 3 m du mur. À quelle hauteur touche-t-elle le mur ?
        </p>
        <p className="text-xs text-[var(--muted)]">
          💡 Indice : règle a = 3 et ajuste b jusqu'à ce que l'hypoténuse c vaille 5.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="py-h" className="font-bold text-sm">Hauteur =</label>
          <input
            id="py-h"
            className="input-sym w-24 text-center"
            inputMode="decimal"
            placeholder="0"
            value={inputH}
            onChange={e => setInputH(e.target.value)}
          />
          <span className="text-sm font-bold">mètres</span>
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleCheck}>
            Vérifier
          </button>
        </div>

        {feedback && (
          <p className={`text-sm font-bold flex items-center gap-1 ${feedback.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
            {feedback.ok ? <Check size={16} /> : <X size={16} />} {feedback.text}
          </p>
        )}
      </div>

      {/* Message de victoire */}
      {reported && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Félicitations ! Problème de l'échelle résolu avec Pythagore (+50 XP).</span>
        </div>
      )}
    </div>
  );
}
