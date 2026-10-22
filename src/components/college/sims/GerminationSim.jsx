'use client';

import { useState, useRef, useEffect } from 'react';
import { Check, X, Sprout, Star } from 'lucide-react';

const START_POTS = [
  { id: 'A', note: 'Témoin', eau: true, air: true, chaud: true, lum: true },
  { id: 'B', note: 'Coton sec', eau: false, air: true, chaud: true, lum: true },
  { id: 'C', note: 'Noyé sous l\'huile', eau: true, air: false, chaud: true, lum: true },
  { id: 'D', note: 'Au réfrigérateur', eau: true, air: true, chaud: false, lum: true },
  { id: 'E', note: 'Dans un placard', eau: true, air: true, chaud: true, lum: false },
];

const LBL = {
  eau: ['Eau', 'Sans eau'],
  air: ['Air', 'Sans air'],
  chaud: ['25 °C', '4 °C'],
  lum: ['Lumière', 'Obscurité']
};

export default function GerminationSim({ onMissionComplete, isDone }) {
  const [pots, setPots] = useState(START_POTS);
  const [day, setDay] = useState(0);
  const [ran, setRan] = useState(false);
  const [pick, setPick] = useState(new Set());
  const [feedback, setFeedback] = useState(null);
  const [reported, setReported] = useState(isDone);
  const timerRef = useRef(null);

  const grows = p => p.eau && p.air && p.chaud;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleToggle = (potIndex, key) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPots(prev => {
      const next = [...prev];
      next[potIndex] = { ...next[potIndex], [key]: !next[potIndex][key], note: 'Montage modifié' };
      return next;
    });
    setRan(false);
    setDay(0);
  };

  const handleRun = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setDay(0);
    setRan(false);

    let curDay = 0;
    timerRef.current = setInterval(() => {
      curDay++;
      setDay(curDay);
      if (curDay >= 7) {
        clearInterval(timerRef.current);
        setRan(true);
      }
    }, 380);
  };

  const handleReset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPots(START_POTS);
    setDay(0);
    setRan(false);
    setPick(new Set());
    setFeedback(null);
  };

  const togglePick = (key) => {
    setPick(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleCheckConclusion = () => {
    const want = ['eau', 'air', 'chaud'];
    const ok = want.every(k => pick.has(k)) && pick.size === 3;

    if (ok) {
      setFeedback({
        ok: true,
        text: "Exact : de l'eau, de l'air et une température favorable ! La lumière et la terre ne sont pas indispensables au réveil de la graine : observe le pot E."
      });
      if (!reported) {
        setReported(true);
        if (onMissionComplete) onMissionComplete();
      }
    } else if (pick.has('lum')) {
      setFeedback({ ok: false, text: "Regarde le pot E : même à l'obscurité complète dans le placard, les graines germent très bien !" });
    } else if (pick.has('terre')) {
      setFeedback({ ok: false, text: "Il n'y a pas un gramme de terre dans nos pots : du coton propre et humide suffit pour germer." });
    } else {
      setFeedback({ ok: false, text: "Il en manque ! Compare le pot témoin A aux pots B, C et D : chacun a été privé d'un seul élément." });
    }
  };

  const renderPotSvg = (p) => {
    const gr = grows(p) && day > 1 ? Math.min(1, (day - 1) / 6) : 0;
    const bg = !p.lum ? 'var(--night)' : !p.chaud ? 'var(--frost)' : 'var(--surface-2)';

    return (
      <svg className="pot-art" viewBox="0 0 120 120" aria-hidden="true">
        <rect width="120" height="120" rx="10" fill={bg} />
        {!p.chaud && (
          <g stroke="var(--pc)" strokeWidth="1.6" strokeLinecap="round">
            <path d="M103 8v16M95 12l16 8M95 20l16-8" />
          </g>
        )}
        {!p.lum && (
          <path d="M106 8a8 8 0 1 0 6 13 6.5 6.5 0 1 1-6-13z" fill="var(--coton)" />
        )}
        {/* Coton */}
        <rect x="24" y="57" width="72" height="12" rx="6" fill={p.eau ? 'var(--coton-humide)' : 'var(--coton)'} />

        {/* Graines et tiges germées */}
        {[40, 60, 80].map((x, i) => {
          const h = 6 + gr * (30 + i * 4);
          const col = p.lum ? 'var(--pousse)' : 'var(--pousse-pale)';
          const top = 60 - h;
          return (
            <g key={i}>
              {gr > 0 && (
                <path
                  d={`M${x} 60 C${x - 3} ${(60 - h * 0.4).toFixed(1)} ${x + 3} ${(60 - h * 0.7).toFixed(1)} ${x} ${top.toFixed(1)}`}
                  stroke={col}
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              )}
              {gr > 0.45 && (
                <g>
                  <ellipse cx={x - 6} cy={top.toFixed(1)} rx={6} ry={3} transform={`rotate(-28 ${x - 6} ${top.toFixed(1)})`} fill={col} />
                  <ellipse cx={x + 6} cy={top.toFixed(1)} rx={6} ry={3} transform={`rotate(28 ${x + 6} ${top.toFixed(1)})`} fill={col} />
                </g>
              )}
              <ellipse cx={x} cy={60} rx={6.5} ry={4.5} fill="var(--graine)" stroke="var(--pot-rim)" strokeWidth=".8" />
            </g>
          );
        })}

        {/* Huile si sans air */}
        {!p.air && p.eau && (
          <g>
            <rect x="24" y="34" width="72" height="34" fill="var(--water)" opacity=".6" />
            <rect x="24" y="30" width="72" height="5" fill="var(--huile)" />
          </g>
        )}

        {/* Pot en terre cuite */}
        <rect x="18" y="68" width="84" height="9" rx="2" fill="var(--pot-rim)" />
        <path d="M22 77 H98 L90 114 H30 Z" fill="var(--pot)" />
      </svg>
    );
  };

  return (
    <div className="sim">
      {/* Contrôles du temps */}
      <div className="controls flex items-center gap-3">
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleRun}>
          Lancer l'expérience · 7 jours
        </button>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={handleReset}>
          Montage témoin de départ
        </button>
        <span className="num font-bold text-sm text-[var(--muted)]">
          Jour {day} / 7
        </span>
      </div>

      <p className="text-xs text-[var(--muted)]">
        Graines de niébé posées sur du coton, sans terre. Touche une condition d'un pot pour modifier son environnement.
      </p>

      {/* Grille des 5 pots */}
      <div className="pots">
        {pots.map((p, i) => (
          <div key={p.id} className="pot">
            <div className="pot-head">
              <b>Pot {p.id}</b>
              <span className="muted text-xs">{p.note}</span>
            </div>
            {renderPotSvg(p)}
            <div className="toggles">
              {Object.keys(LBL).map(k => (
                <button
                  key={k}
                  type="button"
                  className="tgl"
                  aria-pressed={p[k]}
                  onClick={() => handleToggle(i, k)}
                >
                  {LBL[k][p[k] ? 0 : 1]}
                </button>
              ))}
            </div>
            <p className="pot-res text-xs">
              {ran ? (
                grows(p) ? (
                  <span className="ok flex items-center gap-1">
                    <Check size={14} /> Germination {p.lum ? '' : '· pâles'}
                  </span>
                ) : (
                  <span className="bad flex items-center gap-1">
                    <X size={14} /> Pas de germination
                  </span>
                )
              ) : (
                <span className="muted">En attente</span>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Conclusion & Choix des conditions */}
      <div className="task-sym">
        <div className="task-title text-base font-bold">
          <Sprout size={18} className="text-[var(--lab)] inline" /> Conclusion de l'expérience
        </div>
        {!ran ? (
          <p className="text-sm text-[var(--muted)]">
            Lance d'abord l'expérience sur 7 jours pour observer le résultat de chaque pot.
          </p>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-bold">
              Quelles conditions sont indispensables à la germination d'une graine ?
            </p>
            <div className="chips">
              {[
                ['eau', "De l'eau"],
                ['air', "De l'air (dioxygène)"],
                ['chaud', 'Une température favorable'],
                ['lum', 'De la lumière'],
                ['terre', 'De la terre']
              ].map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  className="chip"
                  aria-pressed={pick.has(k)}
                  onClick={() => togglePick(k)}
                >
                  {l}
                </button>
              ))}
            </div>

            <div>
              <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleCheckConclusion}>
                Valider ma conclusion
              </button>
            </div>

            {feedback && (
              <p className={`text-sm font-bold flex items-center gap-1 ${feedback.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
                {feedback.ok ? <Check size={16} /> : <X size={16} />} {feedback.text}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Victoire */}
      {reported && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Félicitations ! Tu as identifié les facteurs clés de la germination (+50 XP).</span>
        </div>
      )}
    </div>
  );
}
