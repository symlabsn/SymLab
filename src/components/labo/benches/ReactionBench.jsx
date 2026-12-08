'use client';

import { useEffect, useRef, useState } from 'react';
import { REACTION_CONDITIONS } from '../investigations';
import { fmt } from '../stats';
import { ChipGroup, Flash, useFlash } from './parts';

const MIN_DELAY = 1500;
const MAX_DELAY = 4000;
const ANTICIPATION = 100; // ms : plus rapide que ça, ce n'est pas une réaction, c'est une anticipation
const TOO_SLOW = 3000;

const randomSum = () => {
  const a = 23 + Math.floor(Math.random() * 60);
  const b = 12 + Math.floor(Math.random() * 40);
  return `${a} + ${b}`;
};

export default function ReactionBench({ rows, onRecord }) {
  const [condition, setCondition] = useState('dominante');
  const [phase, setPhase] = useState('idle'); // idle | wait | go | early | result | void
  const [last, setLast] = useState(null);
  const [sum, setSum] = useState(randomSum);
  const [msg, flash] = useFlash();
  const timer = useRef(0);
  const goAt = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    setPhase('wait');
    setSum(randomSum());
    goAt.current = 0;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setPhase('go');
      // Instant où le vert est réellement affiché : juste avant le dessin de l'image suivante.
      requestAnimationFrame((ts) => {
        goAt.current = ts;
      });
    }, MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY));
  };

  const hit = (stamp) => {
    if (phase === 'idle' || phase === 'result' || phase === 'early' || phase === 'void') {
      start();
      return;
    }
    if (phase === 'wait') {
      window.clearTimeout(timer.current);
      setPhase('early');
      return;
    }
    if (phase === 'go') {
      const rt = goAt.current ? stamp - goAt.current : 0;
      if (rt < ANTICIPATION) {
        setPhase('void');
        flash('Trop rapide pour être une vraie réaction : tu as anticipé. Essai non compté.', 'bad');
        return;
      }
      if (rt > TOO_SLOW) {
        setPhase('void');
        flash('Plus de 3 secondes : essai non compté. Reste concentré·e sur l’écran.', 'bad');
        return;
      }
      const tm = Math.round(rt);
      setLast(tm);
      setPhase('result');
      onRecord({ condition, tm });
      flash(`Essai noté : ${tm} ms (${REACTION_CONDITIONS.find((c) => c.id === condition).label.toLowerCase()}).`);
    }
  };

  const now = (e) => {
    const p = performance.now();
    // e.timeStamp est précis (même origine que performance.now) dans les navigateurs récents.
    return e && e.timeStamp > 0 && e.timeStamp <= p + 1 && p - e.timeStamp < 1000 ? e.timeStamp : p;
  };

  const counts = Object.fromEntries(REACTION_CONDITIONS.map((c) => [c.id, rows.filter((r) => r.condition === c.id).length]));
  const label = {
    idle: 'Touche ici pour commencer',
    wait: 'Attends le vert…',
    go: 'TOUCHE !',
    early: 'Trop tôt ! Faux départ. Touche pour recommencer.',
    result: `${fmt(last, 0)} ms`,
    void: 'Touche pour un nouvel essai',
  }[phase];

  return (
    <div className="labo-bench labo-stack">
      <ChipGroup
        label="Condition de l’essai"
        options={REACTION_CONDITIONS.map((c) => ({ id: c.id, label: `${c.label} (${counts[c.id]})` }))}
        value={condition}
        onChange={(v) => {
          window.clearTimeout(timer.current);
          setCondition(v);
          setPhase('idle');
        }}
        disabled={phase === 'wait' || phase === 'go'}
      />
      <p className="labo-note">
        {condition === 'dominante' && 'Utilise ta main habituelle (celle qui écrit).'}
        {condition === 'autre' && 'Utilise ton autre main, celle qui n’écrit pas.'}
        {condition === 'distrait' &&
          'Main habituelle, mais pendant l’attente calcule de tête l’addition affichée, à voix haute.'}
      </p>

      <button
        type="button"
        className={`labo-reaction ${phase}`}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          hit(now(e));
        }}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault();
            hit(now(e));
          }
        }}
        aria-live="assertive"
      >
        <span className="labo-reaction-main">{label}</span>
        {phase === 'wait' && condition === 'distrait' && <span className="labo-reaction-sub">Calcule : {sum} = ?</span>}
        {phase === 'result' && <span className="labo-reaction-sub">Touche pour l’essai suivant</span>}
        {phase === 'idle' && <span className="labo-reaction-sub">Puis attends que l’écran devienne vert</span>}
      </button>

      <p className="labo-note">
        Fais au moins 3 essais dans chaque condition (5, c’est mieux). Chaque essai réussi s’ajoute à ton tableau.
      </p>
      <Flash msg={msg} />
    </div>
  );
}
