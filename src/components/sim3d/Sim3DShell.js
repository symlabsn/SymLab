'use client';

// Coque commune des labos 3D : en-tête, scène, onglets Réglages / Missions /
// Retenir. Les missions sont réévaluées à chaque changement de réglage : l'élève
// voit tout de suite qu'il a réussi. Les réussites sont gardées sur l'appareil.

import { Component, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { findItem } from '@/modules/academic';
import { simulation6e } from '@/modules/simulations';
import './sim3d.css';

const SUBJECT_LABEL = { maths: 'Maths', svt: 'SVT' };
const storageKey = (id) => `symlab:labo3d:${id}`;

function loadDone(id) {
  try {
    return new Set(JSON.parse(localStorage.getItem(storageKey(id)) || '[]'));
  } catch {
    return new Set();
  }
}

export function useMissions(fiche, state) {
  const [done, setDone] = useState(() => new Set());
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDone(loadDone(fiche.id));
    setReady(true);
  }, [fiche.id]);

  const live = useMemo(() => fiche.missions.map((m) => {
    try { return !!m.reussie(state); } catch { return false; }
  }), [fiche, state]);

  useEffect(() => {
    if (!ready) return;
    const fresh = fiche.missions.filter((m, i) => live[i] && !done.has(m.id));
    if (!fresh.length) return;
    const next = new Set(done);
    fresh.forEach((m) => next.add(m.id));
    setDone(next);
    try { localStorage.setItem(storageKey(fiche.id), JSON.stringify([...next])); } catch { /* stockage indisponible */ }
    setToast(`Mission réussie : ${fresh[0].texte}`);
  }, [ready, live, done, fiche]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return { live, done, toast, ready };
}

/** Sans WebGL (vieux téléphone, pilote bloqué), le labo reste utilisable sans la scène. */
class StageBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="s3d-stage-loading" role="note" style={{ padding: '1rem', textAlign: 'center' }}>
          La vue 3D n’est pas disponible sur cet appareil. Les réglages, les mesures et les missions fonctionnent toujours.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Sim3DShell({ simId, state, stage, hud, controls, retenir, hint = 'Glisse pour tourner · pince pour zoomer' }) {
  const fiche = simulation6e(simId);
  const [tab, setTab] = useState('reglages');
  const [hintOn, setHintOn] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setHintOn(false), 6000);
    return () => clearTimeout(t);
  }, []);
  const { live, done, toast, ready } = useMissions(fiche, state);
  const chapters = fiche.refs.map((r) => findItem(r)).filter(Boolean);
  const nDone = fiche.missions.filter((m) => done.has(m.id)).length;

  const tabs = [
    ['reglages', 'Réglages'],
    ['missions', 'Missions'],
    ['retenir', 'Retenir'],
  ];

  return (
    // data-ready passe à « true » une fois la page hydratée : avant, un curseur déplacé
    // n'atteint pas React (les tests de bout en bout attendent ce signal).
    <main className="s3d" data-subject={fiche.subject} data-ready={ready ? 'true' : 'false'}>
      <header className="s3d-top">
        <Link href={`/college/6e?matiere=${fiche.subject}`} className="s3d-back" aria-label="Retour au parcours 6e">
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <div className="s3d-titles">
          <div className="s3d-eyebrow">6e · {SUBJECT_LABEL[fiche.subject]} · {chapters.map((c) => c.item.code).join(' · ')}</div>
          <h1 className="s3d-title">{fiche.title}</h1>
        </div>
      </header>

      <div className="s3d-layout">
        <section className="s3d-stage" aria-label="Scène 3D interactive" onPointerDown={() => setHintOn(false)}>
          <StageBoundary>{stage}</StageBoundary>
          <div className="s3d-hud" aria-live="polite">{hud}</div>
          <div className="s3d-hint" aria-hidden="true" data-hidden={!hintOn}>{hint}</div>
        </section>

        <section className="s3d-panel">
          <div className="s3d-tabs" role="tablist" aria-label="Panneau du labo">
            {tabs.map(([id, text]) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                className="s3d-tab"
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
              >
                {text}
                {id === 'missions' && <span className="s3d-count">{nDone}/{fiche.missions.length}</span>}
              </button>
            ))}
          </div>

          <div id="panel-reglages" role="tabpanel" aria-labelledby="tab-reglages" hidden={tab !== 'reglages'}>
            {controls}
          </div>

          <div id="panel-missions" role="tabpanel" aria-labelledby="tab-missions" hidden={tab !== 'missions'}>
            <p className="s3d-label" style={{ marginBottom: 0 }}>
              <span>Progression</span>
              <output>{nDone}/{fiche.missions.length}</output>
            </p>
            <div className="s3d-progress" aria-hidden="true">
              <span style={{ width: `${(nDone / fiche.missions.length) * 100}%` }} />
            </div>
            <ol className="s3d-missions">
              {fiche.missions.map((m, i) => (
                <li key={m.id} className="s3d-mission" data-done={done.has(m.id)} data-testid={`mission-${m.id}`}>
                  <span className="s3d-mission-ico" aria-hidden="true">{done.has(m.id) && <Check size={16} strokeWidth={3} />}</span>
                  <div>
                    <div>{m.texte}</div>
                    {live[i] && <div className="s3d-mission-live">✓ Réussie avec les réglages actuels</div>}
                    {!live[i] && done.has(m.id) && <div className="s3d-mission-live">Déjà réussie</div>}
                  </div>
                </li>
              ))}
            </ol>
            <p style={{ marginTop: '.75rem', fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
              Les missions se valident toutes seules pendant que tu manipules, dans l’onglet Réglages.
            </p>
          </div>

          <div id="panel-retenir" role="tabpanel" aria-labelledby="tab-retenir" hidden={tab !== 'retenir'}>
            <div className="s3d-group">{retenir}</div>
            <div className="s3d-refs">
              {chapters.map((c) => (
                <span key={c.item.ref} className="s3d-ref">{c.item.code} · {c.item.title}</span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {toast && <div className="s3d-toast" role="status">{toast}</div>}
    </main>
  );
}
