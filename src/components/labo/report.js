// Auto-évaluation des compétences de la démarche scientifique et
// texte du compte rendu à partager (WhatsApp, SMS, e-mail…).

import { SKILLS, buildContext, columnsFor, enrichRows } from './investigations';
import { cellText } from './DataTable';
import { fmt, fmtSig, isNum, oneAtATimeRatio, parseNum, relGap } from './stats';

/** Vérifie la lecture des résultats faite par l'élève, prédiction par prédiction. */
export function evaluateReadings(def, ctx, inv) {
  return def.predictions.map((p) => {
    const ev = p.evaluate(ctx) || { status: 'untested' };
    const reading = inv?.concl?.readings?.[p.id] ?? null;
    const hypo = inv?.hypo?.[p.id] ?? null;
    return {
      p,
      ev,
      reading,
      hypo,
      readingOk: ev.status === 'ok' ? reading === ev.answer : reading === 'untested',
      hypoVerdict: ev.status === 'ok' ? (hypo === ev.answer ? 'validee' : 'refutee') : 'non-testee',
    };
  });
}

/** Compétences : 'ok' (acquise), 'partial' (en cours), 'todo' (pas encore). */
export function computeSkills(def, inv, rows, ctx) {
  const hypoCount = def.predictions.filter((p) => inv?.hypo?.[p.id]).length;
  const multiFactor = (def.factors || []).length > 1;
  const ratio = multiFactor ? oneAtATimeRatio(rows, def.factors) : 1;
  const configs = new Map();
  rows.forEach((r) => {
    const k = (def.factors || []).map((f) => String(r[f])).join('|');
    configs.set(k, (configs.get(k) || 0) + 1);
  });
  const repeated = [...configs.values()].some((n) => n > 1);
  const readings = inv?.concl?.checked ? evaluateReadings(def, ctx, inv) : [];
  const okReadings = readings.filter((r) => r.readingOk).length;

  return [
    {
      id: 'hypo',
      label: SKILLS.hypo,
      level: hypoCount === def.predictions.length ? (inv?.hypoWhy?.trim().length > 10 ? 'ok' : 'partial') : 'todo',
      note: inv?.hypoWhy?.trim().length > 10 ? 'Hypothèse formulée et justifiée.' : 'Pense à justifier ton hypothèse (« parce que… »).',
    },
    {
      id: 'vars',
      label: SKILLS.vars,
      level: ratio === null ? 'todo' : ratio >= 0.8 ? 'ok' : ratio >= 0.5 ? 'partial' : 'todo',
      note:
        ratio === null
          ? 'Pas encore assez de mesures.'
          : `${Math.round(ratio * 100)} % de tes mesures successives ne changent qu’un seul paramètre.`,
    },
    {
      id: 'mesure',
      label: SKILLS.mesure,
      level: rows.length >= def.minRows ? (repeated ? 'ok' : 'partial') : 'todo',
      note: `${rows.length} mesure${rows.length > 1 ? 's' : ''}${repeated ? ', dont des mesures répétées.' : ' ; répéter une même mesure rend le résultat plus sûr.'}`,
    },
    {
      id: 'graph',
      label: SKILLS.graph,
      level: inv?.analysisDone ? 'ok' : 'todo',
      note: inv?.analysisDone ? 'Graphique tracé et exploité.' : 'Termine l’étape Analyse.',
    },
    {
      id: 'concl',
      label: SKILLS.concl,
      level: !readings.length ? 'todo' : okReadings === readings.length ? 'ok' : okReadings >= readings.length / 2 ? 'partial' : 'todo',
      note: readings.length ? `${okReadings} lecture${okReadings > 1 ? 's' : ''} sur ${readings.length} conforme${okReadings > 1 ? 's' : ''} à tes mesures.` : 'Termine l’étape Conclusion.',
    },
    {
      id: 'comm',
      label: SKILLS.comm,
      level: inv?.completedAt ? 'ok' : 'partial',
      note: inv?.completedAt ? 'Compte rendu rédigé.' : 'Partage ton compte rendu avec ton professeur.',
    },
  ];
}

/** Résultats chiffrés : réponse de l'élève, calcul exact à partir de ses mesures, référence. */
export function resultSummaries(def, ctx, inv, mode) {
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

const VERDICT_TEXT = { validee: 'validée', refutee: 'réfutée', 'non-testee': 'non testée' };

/** Compte rendu en texte brut, lisible dans WhatsApp (gras avec *…*). */
export function reportText({ def, inv, rows, ctx, profile, results }) {
  const mode = inv.mode || 'virtual';
  const cols = columnsFor(def, mode);
  const lines = [];
  lines.push(`*Compte rendu de TP — ${def.title}*`);
  lines.push(`SymLab · Labo d’investigation · protocole version ${inv.version || def.version}`);
  const who = [profile?.name, profile?.classe].filter(Boolean).join(', ');
  if (who) lines.push(`Élève : ${who}`);
  lines.push(`Date : ${new Date(inv.completedAt || Date.now()).toLocaleDateString('fr-FR')}`);
  lines.push(`Expérience : ${def.modes[mode].label}`);
  lines.push('');
  lines.push(`*Question* : ${def.question}`);
  lines.push('');
  lines.push('*Mon hypothèse*');
  def.predictions.forEach((p) => {
    const o = p.options.find((x) => x.id === inv.hypo?.[p.id]);
    lines.push(`- ${p.text} ${o ? o.label : '?'}`);
  });
  if (inv.hypoWhy?.trim()) lines.push(`Justification : ${inv.hypoWhy.trim()}`);
  lines.push('');
  lines.push(`*Mes mesures* (${rows.length})`);
  lines.push(cols.map((c) => `${c.sym || c.label}${c.unit ? ` (${c.unit})` : ''}`).join(' | '));
  rows.forEach((r) => lines.push(cols.map((c) => cellText(c, r)).join(' | ')));
  lines.push('');
  if (results?.length) {
    lines.push('*Résultats*');
    results.forEach((r) => lines.push(`- ${r}`));
    lines.push('');
  }
  if (inv.concl?.checked) {
    lines.push('*Mon hypothèse face à mes mesures*');
    evaluateReadings(def, ctx, inv).forEach((r) => {
      lines.push(`- ${r.p.text} → hypothèse ${VERDICT_TEXT[r.hypoVerdict]}`);
    });
    lines.push('');
  }
  if (inv.concl?.text?.trim()) {
    lines.push('*Conclusion*');
    lines.push(inv.concl.text.trim());
  }
  return lines.join('\n');
}

/** Compte rendu texte d'une investigation enregistrée (par exemple archivée d'une année précédente). */
export function savedReportText(def, inv, profile) {
  const mode = inv.mode || 'virtual';
  const rows = enrichRows(def, (inv.rows || []).filter((r) => (r.mode || 'virtual') === mode));
  const ctx = buildContext(def, rows, inv, mode);
  const results = resultSummaries(def, ctx, inv, mode).map((x) => x.text);
  return reportText({ def, inv, rows, ctx, profile, results });
}

/** Copie un texte (presse-papiers, ou ancienne méthode si le navigateur la refuse). */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}
