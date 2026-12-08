'use client';

import { useEffect, useRef, useState } from 'react';
import { Activity, Pause, Play, Plus, RotateCcw, Watch } from 'lucide-react';
import { HEART_PROFILES } from '../investigations';
import { fmt } from '../stats';
import { Flash, Lcd, gauss, useFlash } from './parts';

const SPEED = 10; // temps accéléré : 1 s réelle = 10 s simulées
const EFFORT = 1; // min : 30 flexions en une minute
const RISE = 0.35; // min : le cœur s'accélère vite au début de l'effort
const PROFILES = ['sedentaire', 'sportif'];

/** Fréquences cardiaque et respiratoire (par minute) au temps t (min). */
function physiology(p, s, t) {
  const P = HEART_PROFILES[p];
  if (s.effortStart === null || t < s.effortStart) return { fc: P.rest, fr: P.frRest };
  const end = s.effortStart + EFFORT;
  const rise = 1 - Math.exp(-(Math.min(t, end) - s.effortStart) / RISE);
  const fcTop = P.rest + (P.peak - P.rest) * rise;
  const frTop = P.frRest + (P.frPeak - P.frRest) * rise;
  if (t <= end) return { fc: fcTop, fr: frTop };
  const dt = t - end;
  return {
    fc: P.rest + (fcTop - P.rest) * Math.exp(-dt / P.tau),
    fr: P.frRest + (frTop - P.frRest) * Math.exp(-dt / (P.tau * 0.85)),
  };
}

function Person({ squat, fc }) {
  const dy = squat ? 18 : 0;
  const beat = Math.max(0.3, 60 / Math.max(40, fc));
  return (
    <svg viewBox="0 0 200 170" role="img" aria-label={squat ? 'L’élève fait des flexions' : 'L’élève est assis au calme'}>
      <rect x="0" y="150" width="200" height="6" rx="3" className="labo-sv-support" />
      <g className={squat ? 'labo-squat' : ''}>
        <circle cx="70" cy={38 + dy} r="13" className="labo-sv-person" />
        <line x1="70" y1={51 + dy} x2="70" y2={98 + dy * 0.5} className="labo-sv-limb" />
        <line x1="70" y1={64 + dy} x2={squat ? 100 : 54} y2={squat ? 66 + dy : 90} className="labo-sv-limb" />
        <line x1="70" y1={98 + dy * 0.5} x2={squat ? 92 : 58} y2={squat ? 122 : 124} className="labo-sv-limb" />
        <line x1={squat ? 92 : 58} y1={squat ? 122 : 124} x2="72" y2="150" className="labo-sv-limb" />
        <line x1="70" y1={98 + dy * 0.5} x2={squat ? 48 : 84} y2={squat ? 122 : 124} className="labo-sv-limb" />
        <line x1={squat ? 48 : 84} y1={squat ? 122 : 124} x2="66" y2="150" className="labo-sv-limb" />
        <rect x="47" y={84 + (squat ? dy : 0)} width="12" height="8" rx="2" className="labo-sv-watch" />
      </g>
      <g transform="translate(150 60)">
        <path
          d="M0,10 C0,-4 -20,-4 -20,10 C-20,22 0,30 0,38 C0,30 20,22 20,10 C20,-4 0,-4 0,10 Z"
          className="labo-sv-heart"
          style={{ animationDuration: `${beat}s` }}
        />
      </g>
    </svg>
  );
}

const fmtTime = (t) => {
  const m = Math.floor(t);
  const s = Math.floor((t - m) * 60);
  return `${m} min ${String(s).padStart(2, '0')} s`;
};

export default function CoeurBench({ onRecord }) {
  const [profil, setProfil] = useState('sedentaire');
  const [sim, setSim] = useState({ t: 0, running: false, effortStart: null });
  const [watch, setWatch] = useState(() => ({ fc: HEART_PROFILES.sedentaire.rest, fr: HEART_PROFILES.sedentaire.frRest }));
  const [msg, flash] = useFlash();
  // Horloge simulée (accélérée), arrêt automatique à la fin de l'effort.
  useEffect(() => {
    if (!sim.running) return undefined;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dtMin = ((now - last) / 1000) * (SPEED / 60);
      last = now;
      setSim((s) => {
        let t = s.t + dtMin;
        const end = s.effortStart !== null ? s.effortStart + EFFORT : null;
        if (end !== null && s.t < end && t >= end) {
          return { ...s, t: end, running: false, justEnded: true };
        }
        t = Math.min(t, 60);
        return { ...s, t };
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [sim.running]);

  // La montre cardio rafraîchit son affichage toutes les 5 s simulées environ.
  const lastShow = useRef(-1);
  useEffect(() => {
    if (Math.abs(sim.t - lastShow.current) < 0.08 && lastShow.current >= 0) return;
    lastShow.current = sim.t;
    const v = physiology(profil, sim, sim.t);
    setWatch({ fc: Math.round(v.fc + gauss(1.5)), fr: Math.max(6, Math.round(v.fr + gauss(0.8))) });
  }, [sim, profil]);

  const end = sim.effortStart !== null ? sim.effortStart + EFFORT : null;
  const inEffort = sim.effortStart !== null && sim.t < end;
  const after = end !== null && sim.t >= end;
  const phase = sim.effortStart === null ? 'repos' : inEffort || sim.t - end <= 0.25 ? 'effort' : 'recup';

  const switchProfile = (p) => {
    setProfil(p);
    setSim({ t: 0, running: false, effortStart: null });
    lastShow.current = -1;
  };

  const record = () => {
    onRecord({ profil, phase, t: Math.round(sim.t * 10) / 10, fcm: watch.fc, frm: watch.fr });
    flash(
      `Mesure notée : ${HEART_PROFILES[profil].label}, t = ${fmt(sim.t, 1)} min, ${watch.fc} battements/min, ${watch.fr} respirations/min.`
    );
    if (sim.justEnded) setSim((s) => ({ ...s, justEnded: false }));
  };

  return (
    <div className="labo-bench labo-stack">
      <div className="labo-field">
        <span className="labo-field-label">Élève observé·e</span>
        <div className="seg" role="group" aria-label="Élève observé">
          {PROFILES.map((p) => (
            <button key={p} type="button" aria-pressed={profil === p} onClick={() => switchProfile(p)}>
              {HEART_PROFILES[p].label}
            </button>
          ))}
        </div>
      </div>

      <div className="labo-bench-grid">
        <figure className="labo-scene">
          <Person squat={inEffort} fc={watch.fc} />
          <figcaption className="labo-scene-cap">
            <span className="pill new">
              {sim.effortStart === null ? 'Au repos' : inEffort ? '30 flexions en cours…' : 'Récupération, assis'}
            </span>
          </figcaption>
        </figure>

        <div className="labo-stack-sm">
          <div className="labo-lcds">
            <Lcd label="Temps (chronomètre de séance)" value={fmtTime(sim.t)} note={`temps accéléré ×${SPEED}`} />
            <Lcd label="Montre cardio · cœur" value={watch.fc} unit="batt./min" />
            <Lcd label="Montre cardio · respiration" value={watch.fr} unit="resp./min" />
          </div>
          <div className="labo-row">
            {sim.effortStart === null && (
              <button
                type="button"
                className="btn-sym btn-sym-sun"
                onClick={() => setSim((s) => ({ ...s, effortStart: s.t, running: true }))}
              >
                <Activity size={16} /> Faire 30 flexions (1 min)
              </button>
            )}
            {!inEffort && (
              <button
                type="button"
                className="btn-sym btn-sym-ghost"
                onClick={() => setSim((s) => ({ ...s, running: !s.running, justEnded: false }))}
              >
                {sim.running ? <Pause size={16} /> : <Play size={16} />}
                {sim.running ? 'Pause' : after ? 'Laisser récupérer' : 'Laisser le temps passer'}
              </button>
            )}
            <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => switchProfile(profil)}>
              <RotateCcw size={15} /> Recommencer
            </button>
          </div>
          {sim.justEnded && (
            <p className="labo-warn" role="alert">
              <Watch size={16} aria-hidden="true" />
              <span>Effort terminé ! Note la mesure tout de suite : le cœur commence déjà à ralentir.</span>
            </p>
          )}
          <p className="labo-note">
            Mesure au repos, juste après l’effort, puis environ toutes les minutes pendant la récupération (au moins 5 min).
          </p>
        </div>
      </div>

      <div className="labo-stack-xs">
        <button type="button" className="btn-sym btn-sym-primary labo-record" onClick={record} disabled={inEffort}>
          <Plus size={16} /> Noter la mesure de la montre
        </button>
        {inEffort && <p className="labo-note">Pendant les flexions, on ne peut pas lire la montre : attends la fin de l’effort.</p>}
        <Flash msg={msg} />
      </div>
    </div>
  );
}
