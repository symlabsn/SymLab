'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Circle,
  CircleDashed,
  Copy,
  FlaskConical,
  Home,
  MessageCircle,
  MonitorSmartphone,
  NotebookPen,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import DataTable from './DataTable';
import { AnalysisChart, ResultCards, computeXY } from './AnalysisStep';
import { CLASSES, bissapItems } from './analyses/BissapAnalysis';
import { ReactionStatsTable, reactionGroups } from './analyses/ReactionAnalysis';
import { BISSAP_COLORS, SUBJECTS, columnsFor } from './investigations';
import { computeSkills, copyText, evaluateReadings, reportText } from './report';
import { useProfile } from './useLabStore';
import { fmt, fmtSig, isNum, parseNum, relGap } from './stats';

const VERDICT = {
  validee: { cls: 'ok', text: 'validée' },
  refutee: { cls: 'bad', text: 'réfutée' },
  'non-testee': { cls: 'unk', text: 'non testée' },
};

const LEVEL = {
  ok: { cls: 'ok', text: 'Acquis', Icon: Check },
  partial: { cls: 'warn', text: 'En cours', Icon: CircleDashed },
  todo: { cls: 'todo', text: 'À travailler', Icon: Circle },
};

/** Résultats chiffrés : réponse de l'élève, calcul exact à partir de ses mesures, référence. */
function resultSummaries(def, ctx, inv, mode) {
  const concl = inv.concl || {};
  return def.results
    .filter((q) => !q.modes || q.modes.includes(mode))
    .map((q) => {
      const expected = q.expected(ctx);
      const ref = typeof q.ref === 'function' ? q.ref(ctx) : q.ref;
      const answer = concl.answers?.[q.id];
      const checked = !!concl.answersChecked?.[q.id];
      if (q.type === 'choice') {
        const label = q.options.find((o) => o.id === answer)?.label;
        const ok = checked && expected ? answer === expected : null;
        return {
          q,
          answerText: label || 'pas de réponse',
          ok,
          expectedText: null,
          refText: null,
          text: `${q.name} : ${label || 'pas de réponse'}${ok === true ? ' (vérifié)' : ''}`,
        };
      }
      const v = parseNum(answer);
      const ok = checked && isNum(expected) && isNum(v) ? Math.abs(v - expected) <= q.tol * Math.abs(expected) + 1e-9 : null;
      const gap = isNum(expected) && isNum(ref) ? relGap(expected, ref) : NaN;
      const answerText = isNum(v) ? `${String(answer).trim().replace('.', ',')} ${q.unit}` : 'pas de réponse';
      const expectedText = isNum(expected) ? `${fmtSig(expected, 3)} ${q.unit}` : null;
      const refText = isNum(ref) ? `${q.refLabel || 'référence'} : ${fmtSig(ref, 3)} ${q.unit}${isNum(gap) ? `, écart ${fmt(gap, 1)} %` : ''}` : null;
      const extra = [expectedText && `calcul d’après mes mesures : ${expectedText}`, refText].filter(Boolean).join(' ; ');
      return { q, answerText, ok, expectedText, refText, text: `${q.name} : ${answerText}${extra ? ` (${extra})` : ''}` };
    });
}

function ReportAnalysis({ def, inv, rows, mode }) {
  const obs = inv.analysis?.[mode]?.obs?.trim();
  if (def.analysis.type === 'custom' && def.analysis.component === 'bissap') {
    const items = bissapItems(inv, rows, mode);
    return (
      <div className="labo-stack-sm">
        <ul className="labo-report-liquids">
          {items.map((it) => (
            <li key={it.r.id}>
              <span className="labo-swatch" style={{ background: it.hex }} aria-hidden="true" />
              <b>{it.name}</b>
              <span>
                {BISSAP_COLORS.find((c) => c.id === it.r.couleur)?.label.toLowerCase()}
                {it.cls ? ` → classé ${CLASSES.find((c) => c.id === it.cls)?.label.toLowerCase()}` : ''}
                {isNum(it.truePH) && !it.isMystery ? ` (pH ≈ ${fmt(it.truePH, 1)})` : ''}
              </span>
            </li>
          ))}
        </ul>
        {obs && <p className="labo-report-quote">{obs}</p>}
      </div>
    );
  }
  if (def.analysis.type === 'custom' && def.analysis.component === 'reaction') {
    return (
      <div className="labo-stack-sm">
        <ReactionStatsTable groups={reactionGroups(rows)} />
        {obs && <p className="labo-report-quote">{obs}</p>}
      </div>
    );
  }
  const xy = computeXY(def, inv, rows, mode);
  return (
    <div className="labo-stack-sm">
      <div className="labo-report-chart">
        <AnalysisChart xy={xy} />
      </div>
      <ResultCards items={xy.items} />
      {obs && <p className="labo-report-quote">{obs}</p>}
    </div>
  );
}

export default function ReportStep({ def, inv, setInv, rows, mode, ctx, onPrev }) {
  const [profile, setProfile] = useProfile();
  const [copied, setCopied] = useState(null);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    if (!inv.completedAt) setInv({ completedAt: Date.now() });
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    // Une seule fois, à l'ouverture du compte rendu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cols = columnsFor(def, mode);
  const readings = evaluateReadings(def, ctx, inv);
  const results = resultSummaries(def, ctx, inv, mode);
  const skills = computeSkills(def, inv, rows, ctx);
  const date = new Date(inv.completedAt || Date.now()).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const text = reportText({ def, inv, rows, ctx, profile, results: results.map((r) => r.text) });
  const real = def.modes.real;
  const other = mode === 'virtual' ? 'real' : 'virtual';
  let n = 0;
  const num = () => {
    n += 1;
    return n;
  };

  const share = async () => {
    if (canShare) {
      try {
        await navigator.share({ title: `Compte rendu : ${def.title}`, text });
        return;
      } catch (e) {
        if (e?.name === 'AbortError') return;
      }
    }
    const ok = await copyText(text);
    setCopied(ok ? 'ok' : 'fail');
  };

  const copy = async () => {
    const ok = await copyText(text);
    setCopied(ok ? 'ok' : 'fail');
    window.setTimeout(() => setCopied(null), 4000);
  };

  return (
    <div className="labo-stack">
      <section className="labo-card labo-stack-sm no-print">
        <p className="labo-done">
          <FlaskConical size={20} aria-hidden="true" /> Bravo, tu as mené une investigation scientifique complète !
        </p>
        <div className="labo-profile">
          <label className="labo-field">
            <span className="labo-field-label">Prénom et nom</span>
            <input
              className="input-sym"
              autoComplete="name"
              value={profile.name}
              placeholder="Awa Diop"
              onChange={(e) => setProfile({ name: e.target.value.slice(0, 60) })}
            />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Classe</span>
            <input
              className="input-sym"
              value={profile.classe}
              placeholder="3e B"
              onChange={(e) => setProfile({ classe: e.target.value.slice(0, 30) })}
            />
          </label>
        </div>
        <p className="labo-note">Ton nom reste sur cet appareil : il apparaît seulement sur ton compte rendu.</p>
        <div className="labo-actions">
          <button type="button" className="btn-sym btn-sym-primary" onClick={() => window.print()}>
            <Printer size={16} /> Imprimer ou PDF
          </button>
          <a
            className="btn-sym btn-sym-ghost"
            href={`https://wa.me/?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
          {canShare && (
            <button type="button" className="btn-sym btn-sym-ghost" onClick={share}>
              <Share2 size={16} /> Partager
            </button>
          )}
          <button type="button" className="btn-sym btn-sym-ghost" onClick={copy}>
            <Copy size={16} /> {copied === 'ok' ? 'Texte copié !' : 'Copier le texte'}
          </button>
        </div>
        {copied === 'fail' && (
          <p className="labo-error" role="alert">
            Copie impossible sur cet appareil : utilise « Imprimer ou PDF ».
          </p>
        )}
        <p className="labo-note" role="status" aria-live="polite">
          {copied === 'ok' ? 'Colle-le dans un message pour ton professeur ou ta classe.' : ''}
        </p>
      </section>

      <article className="labo-report" aria-label={`Compte rendu : ${def.title}`}>
        <header className="labo-report-head">
          <div className="labo-stack-xs">
            <p className="eyebrow">Compte rendu de travaux pratiques · {SUBJECTS[def.subj].label}</p>
            <h2 className="labo-report-title">{def.title}</h2>
          </div>
          <dl className="labo-report-meta">
            <div>
              <dt>Élève</dt>
              <dd>{profile.name || '……………………'}</dd>
            </div>
            <div>
              <dt>Classe</dt>
              <dd>{profile.classe || '………'}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{date}</dd>
            </div>
            <div>
              <dt>Expérience</dt>
              <dd>{def.modes[mode].label}</dd>
            </div>
          </dl>
        </header>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Question
          </h3>
          <p>{def.question}</p>
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Mon hypothèse (écrite avant de mesurer)
          </h3>
          <ul className="labo-list">
            {def.predictions.map((p) => (
              <li key={p.id}>
                {p.text} <b>{p.options.find((o) => o.id === inv.hypo?.[p.id])?.label || '?'}</b>
              </li>
            ))}
          </ul>
          {inv.hypoWhy?.trim() && <p className="labo-report-quote">{inv.hypoWhy.trim()}</p>}
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Protocole
          </h3>
          {mode === 'real' ? (
            <>
              <p>
                <b>Matériel :</b> {real.materials.join(' ; ')}.
              </p>
              <ol className="labo-list labo-ol">
                {real.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          ) : (
            <p>
              Expérience réalisée sur la paillasse virtuelle de SymLab : {def.modes.virtual.desc.charAt(0).toLowerCase()}
              {def.modes.virtual.desc.slice(1)}
            </p>
          )}
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Mes mesures ({rows.length})
          </h3>
          <DataTable columns={cols} rows={rows} caption={`Mesures : ${def.title}`} />
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Analyse
          </h3>
          <ReportAnalysis def={def} inv={inv} rows={rows} mode={mode} />
        </section>

        {results.length > 0 && (
          <section className="labo-report-sec">
            <h3 className="labo-report-h">
              <span>{num()}</span> Résultat
            </h3>
            <dl className="labo-report-results">
              {results.map((r) => (
                <div key={r.q.id}>
                  <dt>{r.q.name}</dt>
                  <dd>
                    <b>{r.answerText}</b>
                    {r.ok === true && (
                      <span className="pill ok">
                        <Check size={12} /> vérifié
                      </span>
                    )}
                    {r.ok === false && (
                      <span className="pill bad">
                        <X size={12} /> à revoir
                      </span>
                    )}
                    {r.expectedText && <span className="labo-note">Calcul exact d’après mes mesures : {r.expectedText}</span>}
                    {r.refText && <span className="labo-note">{r.refText.charAt(0).toUpperCase() + r.refText.slice(1)}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Mon hypothèse face à mes mesures
          </h3>
          <div className="table-wrap">
            <table className="sym-table labo-report-table">
              <caption className="sr-only">Confrontation de l’hypothèse avec les mesures</caption>
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Je pensais</th>
                  <th scope="col">Mes mesures montrent</th>
                  <th scope="col">Hypothèse</th>
                </tr>
              </thead>
              <tbody>
                {readings.map(({ p, ev, hypo, hypoVerdict }) => (
                  <tr key={p.id}>
                    <td>{p.text}</td>
                    <td>{p.options.find((o) => o.id === hypo)?.label || '?'}</td>
                    <td>{ev.status === 'ok' ? p.options.find((o) => o.id === ev.answer)?.label : 'pas assez de mesures'}</td>
                    <td>
                      <span className={`labo-verdict ${VERDICT[hypoVerdict].cls}`}>{VERDICT[hypoVerdict].text}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Conclusion
          </h3>
          {inv.concl?.text?.trim() ? (
            <p className="labo-report-text">{inv.concl.text.trim()}</p>
          ) : (
            <p className="labo-note">Pas encore de conclusion écrite.</p>
          )}
        </section>

        <section className="labo-report-sec">
          <h3 className="labo-report-h">
            <span>{num()}</span> Mes compétences (auto-évaluation)
          </h3>
          <ul className="labo-skills">
            {skills.map((s) => {
              const L = LEVEL[s.level];
              return (
                <li key={s.id} className={`labo-skill ${L.cls}`}>
                  <span className="labo-skill-ico" aria-hidden="true">
                    <L.Icon size={15} />
                  </span>
                  <span className="labo-stack-xs">
                    <b>{s.label}</b>
                    <span className="labo-note">{s.note}</span>
                  </span>
                  <span className={`pill ${L.cls === 'todo' ? '' : L.cls}`}>{L.text}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <footer className="labo-report-foot">SymLab · Labo d’investigation · Faire des sciences, pas seulement les apprendre.</footer>
      </article>

      <section className="labo-card labo-stack-sm no-print">
        <h3 className="labo-h2">Et maintenant ?</h3>
        <div className="labo-actions">
          <button
            type="button"
            className="btn-sym btn-sym-ghost"
            onClick={() => setInv((prev) => ({ ...prev, mode: other, step: 2, maxStep: Math.max(prev.maxStep || 0, 2) }))}
          >
            {other === 'real' ? <Home size={16} /> : <MonitorSmartphone size={16} />}
            {other === 'real' ? 'Refaire l’expérience pour de vrai' : 'Comparer avec la paillasse virtuelle'}
          </button>
          <Link href="/labo" className="btn-sym btn-sym-ghost">
            <FlaskConical size={16} /> Une autre investigation
          </Link>
          <Link href="/labo/cahier" className="btn-sym btn-sym-ghost">
            <NotebookPen size={16} /> Mon cahier de labo
          </Link>
        </div>
      </section>

      <div className="labo-nav no-print">
        <button type="button" className="btn-sym btn-sym-ghost" onClick={onPrev}>
          <ArrowLeft size={16} /> Conclusion
        </button>
        <span />
      </div>
    </div>
  );
}
