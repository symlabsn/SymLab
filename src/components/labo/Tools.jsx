'use client';

// Instruments du labo utilisables partout, y compris pour une expérience réelle :
// le téléphone de l'élève devient chronomètre et minuteur.

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { fmt } from '@/modules/lab';

function fmtClock(s) {
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  const sec = Math.floor(rest);
  const cs = Math.floor((rest - sec) * 100);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(cs).padStart(2, '0')}`;
}

let audioCtx = null;
function beep(freq = 880, dur = 0.15) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur + 0.02);
  } catch {
    // Pas de son disponible : le minuteur reste visuel.
  }
}

function buzz(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch {
    // Vibration non prise en charge.
  }
}

/**
 * Chronomètre au centième. Un seul grand bouton Démarrer/Arrêter, comme un vrai
 * chronomètre : le temps de réaction de l'élève fait partie de la mesure.
 */
export function Stopwatch({ onStop, onReset, onUse, useLabel = 'Utiliser cette durée', title = 'Chronomètre', compact = false }) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const baseRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const tick = () => {
    setElapsed(baseRef.current + (performance.now() - startRef.current) / 1000);
    rafRef.current = requestAnimationFrame(tick);
  };

  const toggle = () => {
    if (running) {
      cancelAnimationFrame(rafRef.current);
      const total = baseRef.current + (performance.now() - startRef.current) / 1000;
      baseRef.current = total;
      setElapsed(total);
      setRunning(false);
      if (onStop) onStop(Math.round(total * 100) / 100);
    } else {
      startRef.current = performance.now();
      setRunning(true);
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  // Un vrai chronomètre réagit à l'appui, pas au relâchement : le doigt ou la souris
  // déclenchent sur « pointerdown ». Le clic du clavier ou d'un lecteur d'écran
  // (detail = 0) reste pris en compte ; celui qui suit un appui est ignoré.
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    toggle();
  };
  const onClick = (e) => {
    if (e.detail === 0) toggle();
  };

  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    baseRef.current = 0;
    setElapsed(0);
    setRunning(false);
    if (onReset) onReset();
  };

  return (
    <div className={`labo-tool ${compact ? 'compact' : ''}`}>
      <div className="labo-tool-head">
        <Timer size={16} aria-hidden="true" /> {title}
      </div>
      <div className={`labo-clock ${running ? 'running' : ''}`} aria-live="off">
        {fmtClock(elapsed)}
      </div>
      <div className="labo-tool-actions">
        <button
          type="button"
          className={`btn-sym ${running ? 'btn-sym-sun' : 'btn-sym-primary'} labo-big-btn`}
          onPointerDown={onPointerDown}
          onClick={onClick}
        >
          {running ? <Pause size={18} /> : <Play size={18} />}
          {running ? 'Arrêter' : elapsed > 0 ? 'Reprendre' : 'Démarrer'}
        </button>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={reset} disabled={running || elapsed === 0}>
          <RotateCcw size={15} /> Zéro
        </button>
        {onUse && !running && elapsed > 0 && (
          <button
            type="button"
            className="btn-sym btn-sym-ghost btn-sym-sm"
            onClick={() => onUse(Math.round(elapsed * 100) / 100)}
          >
            {useLabel}
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Minuteur avec signal sonore et vibration au début et à la fin
 * (ex. compter ses battements de cœur pendant 15 s).
 */
export function Countdown({ seconds = 15, title, onDone }) {
  const [phase, setPhase] = useState('idle'); // idle | ready | run | done
  const [left, setLeft] = useState(seconds);
  const timers = useRef([]);
  const rafRef = useRef(0);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(rafRef.current);
    },
    []
  );

  const start = () => {
    timers.current.forEach(clearTimeout);
    cancelAnimationFrame(rafRef.current);
    setPhase('ready');
    setLeft(3);
    beep(660, 0.08);
    [1, 2].forEach((k) =>
      timers.current.push(
        setTimeout(() => {
          setLeft(3 - k);
          beep(660, 0.08);
        }, k * 1000)
      )
    );
    timers.current.push(
      setTimeout(() => {
        setPhase('run');
        beep(990, 0.25);
        buzz(120);
        const t0 = performance.now();
        const loop = () => {
          const rest = seconds - (performance.now() - t0) / 1000;
          if (rest <= 0) {
            setLeft(0);
            setPhase('done');
            beep(520, 0.45);
            buzz([200, 100, 200]);
            if (onDone) onDone();
            return;
          }
          setLeft(rest);
          rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);
      }, 3000)
    );
  };

  const label =
    phase === 'ready' ? `Prépare-toi… ${Math.ceil(left)}` : phase === 'run' ? 'Compte !' : phase === 'done' ? 'Stop ! Note ton résultat.' : `Minuteur ${seconds} s`;

  return (
    <div className="labo-tool">
      <div className="labo-tool-head">
        <Timer size={16} aria-hidden="true" /> {title || `Minuteur ${seconds} s`}
      </div>
      <div className={`labo-clock ${phase === 'run' ? 'running' : ''}`} aria-live="polite">
        {phase === 'run' ? fmt(left, 1) : phase === 'done' ? '0,0' : phase === 'ready' ? Math.ceil(left) : fmt(seconds, 1)}
        <span className="labo-clock-unit"> s</span>
      </div>
      <p className="labo-tool-state">{label}</p>
      <div className="labo-tool-actions">
        <button type="button" className="btn-sym btn-sym-primary labo-big-btn" onClick={start} disabled={phase === 'ready' || phase === 'run'}>
          <Play size={18} /> {phase === 'done' ? 'Recommencer' : 'Lancer'}
        </button>
      </div>
    </div>
  );
}
