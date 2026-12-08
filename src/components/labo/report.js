// Auto-évaluation des compétences de la démarche scientifique et
// texte du compte rendu à partager (WhatsApp, SMS, e-mail…).

import { SKILLS, columnsFor } from './investigations';
import { cellText } from './DataTable';
import { oneAtATimeRatio } from './stats';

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

const VERDICT_TEXT = { validee: 'validée', refutee: 'réfutée', 'non-testee': 'non testée' };

/** Compte rendu en texte brut, lisible dans WhatsApp (gras avec *…*). */
export function reportText({ def, inv, rows, ctx, profile, results }) {
  const mode = inv.mode || 'virtual';
  const cols = columnsFor(def, mode);
  const lines = [];
  lines.push(`*Compte rendu de TP — ${def.title}*`);
  lines.push(`SymLab · Labo d’investigation`);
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
