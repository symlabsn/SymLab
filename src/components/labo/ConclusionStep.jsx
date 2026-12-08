'use client';

import { ArrowLeft, ArrowRight, BookOpen, Check, CircleHelp, Lightbulb, Target, X } from 'lucide-react';
import { evaluateReadings } from '@/modules/experiments';
import { fmt, fmtSig, isNum, parseNum, relGap } from '@/modules/lab';

const STARTERS = [
  'Mes mesures montrent que ',
  'Mon hypothèse est donc ',
  'Le graphique montre que ',
  'Une source d’erreur possible est ',
];

const VERDICT = {
  validee: { cls: 'ok', text: 'validée' },
  refutee: { cls: 'bad', text: 'réfutée' },
  'non-testee': { cls: 'unk', text: 'non testée' },
};

function ResultQuestion({ q, ctx, answer, checked, onAnswer, onCheck }) {
  const expected = q.expected(ctx);
  const ref = typeof q.ref === 'function' ? q.ref(ctx) : q.ref;
  const hint = q.hint ? q.hint(ctx) : null;
  const isChoice = q.type === 'choice';
  let feedback = null;
  if (checked) {
    if (expected === null || expected === undefined) {
      feedback = { ok: null, text: q.missing };
    } else if (isChoice) {
      feedback = answer === expected
        ? { ok: true, text: 'Exact : c’est bien ce que montre ton échelle de teintes.' }
        : { ok: false, text: 'Compare la couleur de la solution mystère à celles de tes repères.' };
    } else {
      const v = parseNum(answer);
      if (!isNum(v)) feedback = { ok: false, text: 'Écris un nombre, par exemple 9,8.' };
      else if (Math.abs(v - expected) <= q.tol * Math.abs(expected) + 1e-9) {
        feedback = { ok: true, text: `Cohérent avec tes mesures (calcul exact : ${fmtSig(expected, 3)} ${q.unit}).` };
      } else {
        feedback = {
          ok: false,
          text: `Ce n’est pas ce que donnent tes mesures. Reprends le calcul à partir de ton graphique (la pente) ou de ton tableau.`,
        };
      }
    }
  }
  const gap = !isChoice && isNum(expected) && isNum(ref) ? relGap(expected, ref) : NaN;

  return (
    <div className="labo-card labo-stack-sm">
      <p className="labo-q">
        <Target size={17} aria-hidden="true" /> {q.label}
      </p>
      {hint && <p className="labo-note">{hint}</p>}
      {isChoice ? (
        <div className="seg" role="group" aria-label={q.label}>
          {q.options.map((o) => (
            <button key={o.id} type="button" aria-pressed={answer === o.id} onClick={() => onAnswer(o.id)}>
              {o.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="labo-row">
          <input
            className="input-sym num labo-answer"
            inputMode="decimal"
            placeholder="?"
            aria-label={q.label}
            value={answer || ''}
            onChange={(e) => onAnswer(e.target.value)}
          />
          <span className="labo-unit">{q.unit}</span>
        </div>
      )}
      <div className="labo-row">
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={onCheck} disabled={!answer}>
          Vérifier
        </button>
      </div>
      {feedback && (
        <p className={`labo-feedback ${feedback.ok === true ? 'ok' : feedback.ok === false ? 'bad' : 'unk'}`}>
          {feedback.ok === true ? <Check size={16} /> : feedback.ok === false ? <X size={16} /> : <CircleHelp size={16} />}
          <span>{feedback.text}</span>
        </p>
      )}
      {feedback?.ok && isNum(gap) && (
        <p className="labo-note">
          {q.refLabel ? `${q.refLabel[0].toUpperCase()}${q.refLabel.slice(1)}` : 'Valeur de référence'} : {fmtSig(ref, 3)} {q.unit}. Écart
          relatif de ton expérience : <b>{fmt(gap, 1)} %</b>.{' '}
          {gap < 5 ? 'Excellent : ton expérience est précise !' : gap < 10 ? 'Bon résultat.' : 'Écart important : cherche les sources d’erreur.'}
        </p>
      )}
    </div>
  );
}

export default function ConclusionStep({ def, inv, setInv, mode, ctx, onPrev, onNext }) {
  const concl = inv.concl || {};
  const readings = concl.readings || {};
  const setConcl = (patch) => setInv((prev) => ({ ...prev, concl: { ...(prev.concl || {}), ...patch } }));
  const evals = evaluateReadings(def, ctx, inv);
  const allRead = def.predictions.every((p) => readings[p.id]);
  const results = def.results.filter((r) => !r.modes || r.modes.includes(mode));
  const answers = concl.answers || {};
  const answersChecked = concl.answersChecked || {};
  const textOk = (concl.text || '').trim().length >= 15;

  return (
    <div className="labo-stack">
      <section className="labo-stack-sm">
        <h3 className="labo-h2">1. Que montrent TES mesures ?</h3>
        <p className="labo-note">
          Relis ton tableau et ton graphique. Réponds d’après tes mesures, pas d’après ce que tu crois savoir.
        </p>
        {evals.map(({ p, ev, reading, hypo, readingOk, hypoVerdict }, i) => (
          <fieldset key={p.id} className="labo-pred">
            <legend>
              <span className="labo-pred-n">{i + 1}</span> {p.text}
            </legend>
            <div className="labo-choices" role="radiogroup" aria-label={p.text}>
              {[...p.options, { id: 'untested', label: 'je ne peux pas conclure' }].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={reading === o.id}
                  className={`labo-choice ${o.id === 'untested' ? 'muted' : ''}`}
                  onClick={() => setConcl({ readings: { ...readings, [p.id]: o.id } })}
                >
                  {o.label}
                </button>
              ))}
            </div>
            {concl.checked && reading && (
              <div className="labo-check-out">
                <p className={`labo-feedback ${readingOk ? 'ok' : 'bad'}`}>
                  {readingOk ? <Check size={16} /> : <X size={16} />}
                  <span>
                    {ev.status === 'ok'
                      ? readingOk
                        ? 'Bonne lecture de tes mesures.'
                        : 'Relis tes mesures : elles disent autre chose.'
                      : readingOk
                        ? 'Exact : tes mesures ne suffisent pas pour conclure.'
                        : 'Attention : tes mesures ne permettent pas encore de conclure sur ce point.'}
                  </span>
                </p>
                {ev.detail && <p className="labo-evidence">{ev.detail}</p>}
                <p className="labo-hypo-verdict">
                  Ton hypothèse de départ (« {p.options.find((o) => o.id === hypo)?.label || '?'} ») est{' '}
                  <span className={`labo-verdict ${VERDICT[hypoVerdict].cls}`}>{VERDICT[hypoVerdict].text}</span>
                  {hypoVerdict === 'refutee' && ' : ce n’est pas un échec, c’est comme ça que la science avance !'}
                  {hypoVerdict === 'non-testee' && ' : il faudrait d’autres mesures.'}
                </p>
              </div>
            )}
          </fieldset>
        ))}
        <button type="button" className="btn-sym btn-sym-primary" disabled={!allRead} onClick={() => setConcl({ checked: true })}>
          Confronter avec mes données
        </button>
        {!allRead && <p className="labo-note">Réponds à chaque point pour confronter tes réponses à tes mesures.</p>}
      </section>

      {results.length > 0 && (
        <section className="labo-stack-sm">
          <h3 className="labo-h2">2. Mon résultat</h3>
          {results.map((q) => (
            <ResultQuestion
              key={q.id}
              q={q}
              ctx={ctx}
              answer={answers[q.id]}
              checked={!!answersChecked[q.id]}
              onAnswer={(v) =>
                setConcl({ answers: { ...answers, [q.id]: v }, answersChecked: { ...answersChecked, [q.id]: false } })
              }
              onCheck={() => setConcl({ answersChecked: { ...answersChecked, [q.id]: true } })}
            />
          ))}
        </section>
      )}

      <section className="labo-stack-sm">
        <h3 className="labo-h2">{results.length > 0 ? '3' : '2'}. Ma conclusion</h3>
        <div className="chips" aria-label="Débuts de phrases">
          {STARTERS.map((s) => (
            <button
              key={s}
              type="button"
              className="chip"
              onClick={() => setConcl({ text: `${(concl.text || '').trimEnd()}${concl.text ? '\n' : ''}${s}` })}
            >
              + {s.trim()}…
            </button>
          ))}
        </div>
        <textarea
          className="input-sym labo-textarea"
          rows={5}
          aria-label="Ma conclusion"
          placeholder="Réponds à la question de départ en t’appuyant sur tes mesures."
          value={concl.text || ''}
          onChange={(e) => setConcl({ text: e.target.value.slice(0, 1500) })}
        />
      </section>

      {concl.checked && (
        <section className="labo-science labo-stack-sm">
          <h3 className="labo-h2">
            <BookOpen size={18} aria-hidden="true" /> Ce que disent les scientifiques
          </h3>
          {def.science.map((s) => (
            <div key={s.title}>
              <b>{s.title}</b>
              <p>{s.text}</p>
            </div>
          ))}
          <div>
            <b>Sources d’erreur possibles</b>
            <ul className="labo-list">
              {def.errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
          <p className="labo-further">
            <Lightbulb size={16} aria-hidden="true" /> {def.further}
          </p>
        </section>
      )}

      <div className="labo-nav">
        <button type="button" className="btn-sym btn-sym-ghost" onClick={onPrev}>
          <ArrowLeft size={16} /> Analyse
        </button>
        <button type="button" className="btn-sym btn-sym-primary" onClick={onNext} disabled={!concl.checked || !textOk}>
          Mon compte rendu <ArrowRight size={16} />
        </button>
      </div>
      {(!concl.checked || !textOk) && (
        <p className="labo-note labo-right">
          {!concl.checked ? 'Confronte d’abord tes réponses à tes mesures.' : 'Écris ta conclusion (au moins une phrase).'}
        </p>
      )}
    </div>
  );
}
