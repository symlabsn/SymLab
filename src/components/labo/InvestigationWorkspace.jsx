'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FlaskConical,
  Home,
  Lightbulb,
  Lock,
  MonitorSmartphone,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import {
  COPYRIGHT,
  DEFAULT_CREDITS,
  STEPS,
  SUBJECTS,
  buildContext,
  changesSince,
  compareVersions,
  enrichRows,
  getInvestigation,
  isPublished,
} from '@/modules/lab';
import { useHydrated, useInvestigation } from './useLabStore';
import ExperimentStep from './ExperimentStep';
import AnalysisStep from './AnalysisStep';
import ConclusionStep from './ConclusionStep';
import ReportStep from './ReportStep';
import { LaboIcon } from './LaboIcon';
import { BENCH_LOADERS } from './benches/loaders';
import { whenOfflineReady } from '@/modules/sync';

/** Barre des 6 étapes de la démarche scientifique. */
function Stepper({ step, maxStep, onGo }) {
  return (
    <nav className="labo-steps" aria-label="Étapes de la démarche scientifique">
      {STEPS.map((s, i) => {
        const locked = i > maxStep;
        return (
          <button
            key={s.id}
            type="button"
            className={`labo-step ${i < maxStep && i !== step ? 'done' : ''}`}
            aria-current={i === step ? 'step' : undefined}
            disabled={locked}
            onClick={() => onGo(i)}
            title={locked ? 'Termine d’abord les étapes précédentes' : s.label}
          >
            <span className="n">{locked ? <Lock size={11} /> : i < maxStep && i !== step ? <Check size={13} /> : i + 1}</span>
            <span className="lbl">{s.short}</span>
          </button>
        );
      })}
    </nav>
  );
}

function QuestionStep({ def, inv, setInv, onNext }) {
  const mode = inv.mode || 'virtual';
  const real = def.modes.real;
  return (
    <div className="labo-stack">
      <section className="labo-hook">
        <p>{def.hook}</p>
      </section>

      <section className="labo-question">
        <p className="eyebrow">La question de l’enquête</p>
        <p className="labo-question-text">{def.question}</p>
      </section>

      <section className="labo-stack-sm">
        <h2 className="labo-h2">Comment veux-tu expérimenter ?</h2>
        <div className="labo-modes" role="radiogroup" aria-label="Façon d’expérimenter">
          {['virtual', 'real'].map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              className="labo-mode"
              onClick={() => setInv({ mode: m })}
            >
              <span className="labo-mode-ico">{m === 'virtual' ? <MonitorSmartphone size={20} /> : <Home size={20} />}</span>
              <span>
                <b>{def.modes[m].label}</b>
                <span className="labo-mode-desc">{def.modes[m].desc}</span>
              </span>
              <span className="labo-mode-check" aria-hidden="true">
                {mode === m && <Check size={16} />}
              </span>
            </button>
          ))}
        </div>
        <p className="labo-note">
          Tu pourras changer plus tard. Les mesures virtuelles et les mesures réelles sont rangées séparément.
        </p>
      </section>

      {mode === 'real' && (
        <section className="labo-card labo-stack-sm">
          <h2 className="labo-h2">Matériel</h2>
          <ul className="labo-list">
            {real.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h2 className="labo-h2">Protocole</h2>
          <ol className="labo-list labo-ol">
            {real.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {real.safety?.length > 0 && (
            <div className="labo-warn" role="note">
              <AlertTriangle size={18} aria-hidden="true" />
              <div>
                <b>Sécurité</b>
                <ul className="labo-list">
                  {real.safety.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      )}

      <div className="labo-nav">
        <span />
        <button type="button" className="btn-sym btn-sym-primary" onClick={onNext}>
          Je formule mon hypothèse <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function HypothesisStep({ def, inv, setInv, locked, onPrev, onNext }) {
  const hypo = inv.hypo || {};
  const complete = def.predictions.every((p) => hypo[p.id]);
  return (
    <div className="labo-stack">
      <div className="labo-tip-box">
        <Lightbulb size={18} aria-hidden="true" />
        <p>
          Une <b>hypothèse</b> est une réponse possible à la question, que l’expérience va tester. Elle a le droit d’être
          fausse : c’est l’expérience qui tranchera. Les scientifiques l’écrivent <b>avant</b> de mesurer.
        </p>
      </div>

      {locked && (
        <p className="labo-locked">
          <Lock size={15} aria-hidden="true" /> Ton hypothèse est enregistrée : tu as déjà commencé à mesurer. On ne
          change pas son hypothèse en cours d’expérience !
        </p>
      )}

      {def.predictions.map((p, i) => (
        <fieldset key={p.id} className="labo-pred" disabled={locked}>
          <legend>
            <span className="labo-pred-n">{i + 1}</span> {p.text}
          </legend>
          <div className="labo-choices" role="radiogroup" aria-label={p.text}>
            {p.options.map((o) => (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={hypo[p.id] === o.id}
                className="labo-choice"
                disabled={locked}
                onClick={() => setInv((prev) => ({ ...prev, hypo: { ...(prev.hypo || {}), [p.id]: o.id } }))}
              >
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <label className="labo-field">
        <span className="labo-field-label">Pourquoi penses-tu cela ? (facultatif, mais les scientifiques justifient toujours)</span>
        <textarea
          className="input-sym labo-textarea"
          rows={3}
          disabled={locked}
          placeholder="Je pense que… parce que…"
          value={inv.hypoWhy || ''}
          onChange={(e) => setInv({ hypoWhy: e.target.value.slice(0, 600) })}
        />
      </label>

      <div className="labo-nav">
        <button type="button" className="btn-sym btn-sym-ghost" onClick={onPrev}>
          <ArrowLeft size={16} /> Question
        </button>
        <button type="button" className="btn-sym btn-sym-primary" onClick={onNext} disabled={!complete}>
          Je teste mon hypothèse <ArrowRight size={16} />
        </button>
      </div>
      {!complete && <p className="labo-note labo-right">Réponds aux {def.predictions.length} questions pour continuer.</p>}
    </div>
  );
}

const DEFAULT_INV = { step: 0, maxStep: 0, mode: 'virtual', rows: [] };

const longDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Version, historique des corrections, crédits et droits d'auteur de l'investigation. */
function EditionFooter({ def }) {
  const credits = { ...DEFAULT_CREDITS, ...(def.credits || {}) };
  const history = [...(def.changelog || [])].sort((a, b) => compareVersions(b.version, a.version));
  return (
    <footer className="labo-edition no-print">
      <p>
        Investigation SymLab · version {def.version}
        {history[0] ? ` du ${longDate(history[0].date)}` : ''} · conception : {credits.conception} · illustrations :{' '}
        {credits.illustrations}.
      </p>
      {history.length > 0 && (
        <details>
          <summary>Historique des versions</summary>
          <ul>
            {history.map((c) => (
              <li key={c.version}>
                Version {c.version} ({longDate(c.date)}) : {c.note}
              </li>
            ))}
          </ul>
        </details>
      )}
      <p>{COPYRIGHT}</p>
    </footer>
  );
}

/** Investigation retirée (par exemple après une erreur scientifique signalée) : on explique, sans rien effacer. */
function RetiredNotice({ def, hasWork }) {
  return (
    <div className="labo-page">
      <div className="labo-wrap labo-stack">
        <div className="labo-warn labo-card labo-update" role="alert">
          <AlertTriangle size={18} aria-hidden="true" />
          <div className="labo-stack-sm">
            <h1 className="labo-h2">« {def.title} » est momentanément retirée</h1>
            <p>{def.statusNote || 'Notre équipe corrige cette investigation : elle reviendra bientôt.'}</p>
            {hasWork && <p>Ton travail reste enregistré dans ton cahier de labo : tu le retrouveras à son retour.</p>}
            <div className="labo-actions">
              <Link href="/labo" className="btn-sym btn-sym-primary">
                Voir les autres investigations
              </Link>
              <Link href="/labo/cahier" className="btn-sym btn-sym-ghost">
                Mon cahier de labo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InvestigationWorkspace({ id }) {
  const def = getInvestigation(id);
  const hydrated = useHydrated();
  const { inv: stored, setInv, reset } = useInvestigation(id, def?.version);
  const inv = stored || DEFAULT_INV;
  const mode = inv.mode || 'virtual';
  const step = Math.min(inv.step || 0, STEPS.length - 1);
  const maxStep = Math.max(inv.maxStep || 0, step);
  const [confirmReset, setConfirmReset] = useState(false);
  const topRef = useRef(null);

  const rows = useMemo(
    () => (def ? enrichRows(def, (inv.rows || []).filter((r) => (r.mode || 'virtual') === mode)) : []),
    [def, inv.rows, mode]
  );
  const ctx = useMemo(() => (def ? buildContext(def, rows, inv, mode) : null), [def, rows, inv, mode]);
  const otherModeCount = (inv.rows || []).filter((r) => (r.mode || 'virtual') !== mode).length;

  // La paillasse de cette investigation est téléchargée dès l'ouverture : l'élève pourra
  // ensuite expérimenter même si la connexion coupe entre-temps.
  useEffect(() => {
    let stop = () => {};
    const t = window.setTimeout(() => {
      stop = whenOfflineReady(() => BENCH_LOADERS[id]?.().catch(() => {}));
    }, 1500);
    return () => {
      window.clearTimeout(t);
      stop();
    };
  }, [id]);

  useEffect(() => {
    if (topRef.current && hydrated) topRef.current.scrollIntoView({ block: 'start' });
    // Défile en haut à chaque changement d'étape ; l'animation vient de globals.css, qui respecte « réduire les animations ».
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  if (!def) return null;
  if (!isPublished(def)) return <RetiredNotice def={def} hasWork={!!stored} />;

  // Corrections publiées depuis que l'élève a commencé (les travaux sans version datent de la 1.0).
  const updates = stored ? changesSince(def, stored.version || '1.0') : [];

  const go = (i) => {
    const target = Math.max(0, Math.min(STEPS.length - 1, i));
    setInv((prev) => ({ ...prev, step: target, maxStep: Math.max(prev.maxStep || 0, target) }));
  };

  const subj = SUBJECTS[def.subj];

  return (
    <div className="labo-page" ref={topRef}>
      <div className="labo-topbar no-print">
        <div className="labo-wrap labo-topbar-in">
          <Link href="/labo" className="labo-back">
            <ArrowLeft size={16} /> Labo
          </Link>
          <span className="labo-topbar-title">{def.title}</span>
          <span className={`pill ${mode === 'real' ? 'warn' : 'new'}`}>{mode === 'real' ? 'Expérience réelle' : 'Virtuel'}</span>
        </div>
      </div>

      <div className="labo-wrap labo-stack">
        <header className="labo-head no-print">
          <div className="labo-head-ico">
            <LaboIcon name={def.icon} size={24} />
          </div>
          <div className="labo-stack-xs">
            <div className="labo-tags">
              <span className={`tag ${def.subj}`}>{subj.label}</span>
              <span className="tag neutral">{def.levels.join(' · ')}</span>
              <span className="labo-meta">
                <Clock size={13} aria-hidden="true" /> {def.duration} min
              </span>
            </div>
            <h1 className="labo-h1">{def.title}</h1>
          </div>
        </header>

        {hydrated && updates.length > 0 && (
          <div className="labo-card labo-update no-print" role="status">
            <RefreshCw size={18} aria-hidden="true" />
            <div className="labo-stack-xs">
              <b>Cette investigation a été mise à jour depuis que tu l’as commencée.</b>
              <ul>
                {updates.map((c) => (
                  <li key={c.version}>
                    Version {c.version} : {c.note}
                  </li>
                ))}
              </ul>
              <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setInv({ version: def.version })}>
                J’ai compris
              </button>
            </div>
          </div>
        )}

        <div className="no-print">
          <Stepper step={step} maxStep={maxStep} onGo={go} />
        </div>

        {!hydrated ? (
          <div className="labo-empty">
            <FlaskConical size={18} /> Ouverture de ton cahier de labo…
          </div>
        ) : (
          <>
            <h2 className="labo-step-title no-print">
              Étape {step + 1} · {STEPS[step].label}
            </h2>

            {step === 0 && <QuestionStep def={def} inv={inv} setInv={setInv} onNext={() => go(1)} />}
            {step === 1 && (
              <HypothesisStep
                def={def}
                inv={inv}
                setInv={setInv}
                locked={(inv.rows || []).length > 0}
                onPrev={() => go(0)}
                onNext={() => go(2)}
              />
            )}
            {step === 2 && (
              <ExperimentStep
                def={def}
                inv={inv}
                setInv={setInv}
                rows={rows}
                mode={mode}
                otherModeCount={otherModeCount}
                onPrev={() => go(1)}
                onNext={() => go(3)}
              />
            )}
            {step === 3 && (
              <AnalysisStep def={def} inv={inv} setInv={setInv} rows={rows} mode={mode} ctx={ctx} onPrev={() => go(2)} onNext={() => go(4)} />
            )}
            {step === 4 && (
              <ConclusionStep def={def} inv={inv} setInv={setInv} rows={rows} mode={mode} ctx={ctx} onPrev={() => go(3)} onNext={() => go(5)} />
            )}
            {step === 5 && <ReportStep def={def} inv={inv} setInv={setInv} rows={rows} mode={mode} ctx={ctx} onPrev={() => go(4)} />}

            <div className="labo-reset no-print">
              {confirmReset ? (
                <div className="labo-warn">
                  <AlertTriangle size={18} aria-hidden="true" />
                  <div className="labo-stack-xs">
                    <b>Effacer cette investigation (hypothèse, mesures, conclusion) ?</b>
                    <div className="labo-row">
                      <button
                        type="button"
                        className="btn-sym btn-sym-danger btn-sym-sm"
                        onClick={() => {
                          reset();
                          setConfirmReset(false);
                        }}
                      >
                        Oui, tout recommencer
                      </button>
                      <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setConfirmReset(false)}>
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                stored && (
                  <button type="button" className="labo-link-btn" onClick={() => setConfirmReset(true)}>
                    <RotateCcw size={14} /> Recommencer l’investigation à zéro
                  </button>
                )
              )}
            </div>
          </>
        )}

        <EditionFooter def={def} />
      </div>
    </div>
  );
}
