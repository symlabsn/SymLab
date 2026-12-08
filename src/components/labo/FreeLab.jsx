'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Copy,
  FileText,
  MessageCircle,
  PencilLine,
  Plus,
  Printer,
  Sparkles,
  Trash2,
} from 'lucide-react';
import DataTable from './DataTable';
import ScatterPlot from './ScatterPlot';
import { Stopwatch } from './Tools';
import { fitEquation } from './AnalysisStep';
import { copyText } from './report';
import { useHydrated, useLabStore, newId } from './useLabStore';
import { fmt, isNum, linearFit, parseNum } from './stats';
import { schoolYearOf } from './cahier';

const IDEAS = [
  {
    title: 'Le rebond d’une balle',
    question: 'La hauteur du rebond d’une balle dépend-elle de la hauteur d’où on la lâche ?',
    x: { name: 'Hauteur de lâcher', unit: 'cm' },
    y: { name: 'Hauteur du rebond', unit: 'cm' },
    constants: 'La même balle, le même sol, lâchée sans élan.',
  },
  {
    title: 'L’ombre d’un bâton',
    question: 'Comment la longueur de l’ombre d’un bâton planté au soleil varie-t-elle au cours de la journée ?',
    x: { name: 'Heure', unit: 'h' },
    y: { name: 'Longueur de l’ombre', unit: 'cm' },
    constants: 'Le même bâton, toujours bien vertical, au même endroit.',
  },
  {
    title: 'L’évaporation de l’eau',
    question: 'À quelle vitesse l’eau d’un verre posé au soleil s’évapore-t-elle ?',
    x: { name: 'Temps', unit: 'jours' },
    y: { name: 'Hauteur d’eau', unit: 'mm' },
    constants: 'Le même verre, au même endroit, sans le toucher.',
  },
  {
    title: 'La germination du niébé',
    question: 'La quantité d’eau donnée chaque jour change-t-elle le nombre de graines de niébé qui germent ?',
    x: { name: 'Eau par jour', unit: 'mL' },
    y: { name: 'Graines germées après 4 jours', unit: '' },
    constants: 'Le même nombre de graines (10), le même coton, la même lumière, la même température.',
  },
];

const STARTERS = ['Mes mesures montrent que ', 'Mon hypothèse est donc ', 'Le graphique montre que ', 'Pour aller plus loin, je pourrais '];

const decimalsOf = (vals) =>
  Math.min(3, Math.max(0, ...vals.filter(isNum).map((v) => (String(v).split('.')[1] || '').length)));

function blank(id, idea) {
  const now = Date.now();
  return {
    id,
    year: schoolYearOf(now),
    title: idea?.title || '',
    question: idea?.question || '',
    hypo: '',
    x: idea?.x || { name: '', unit: '' },
    y: idea?.y || { name: '', unit: '' },
    constants: idea?.constants || '',
    protocol: '',
    rows: [],
    fit: 'none',
    obs: '',
    concl: '',
    createdAt: now,
    updatedAt: now,
  };
}

const varText = (v, fallback) => `${v.name || fallback}${v.unit ? ` (${v.unit})` : ''}`;

function freeText(exp, profile, fit) {
  const L = [];
  L.push(`*Expérience libre — ${exp.title || 'sans titre'}*`);
  L.push('SymLab · Labo d’investigation');
  const who = [profile?.name, profile?.classe].filter(Boolean).join(', ');
  if (who) L.push(`Élève : ${who}`);
  L.push(`Date : ${new Date(exp.updatedAt || Date.now()).toLocaleDateString('fr-FR')}`);
  L.push('');
  if (exp.question) L.push(`*Question* : ${exp.question}`);
  if (exp.hypo) L.push(`*Hypothèse* : ${exp.hypo}`);
  L.push(`*Ce que je fais varier (x)* : ${varText(exp.x, '?')}`);
  L.push(`*Ce que je mesure (y)* : ${varText(exp.y, '?')}`);
  if (exp.constants) L.push(`*Ce que je garde identique* : ${exp.constants}`);
  if (exp.protocol) L.push(`*Protocole* : ${exp.protocol}`);
  L.push('');
  L.push(`*Mes mesures* (${exp.rows.length}) : x | y`);
  exp.rows.forEach((r) => L.push(`${fmt(r.x, decimalsOf([r.x]))} | ${fmt(r.y, decimalsOf([r.y]))}`));
  if (fit) L.push(`Droite modèle : ${fitEquation(fit, 'x', 'y')} (r² = ${fmt(fit.r2, 3)})`);
  if (exp.obs) L.push(`*Observation* : ${exp.obs}`);
  L.push('');
  if (exp.concl) L.push(`*Conclusion* : ${exp.concl}`);
  return L.join('\n');
}

function Editor({ exp, setExp, onClose, onDelete, profile }) {
  const [xIn, setXIn] = useState('');
  const [yIn, setYIn] = useState('');
  const [err, setErr] = useState(null);
  const [view, setView] = useState('edit');
  const [copied, setCopied] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const xd = decimalsOf(exp.rows.map((r) => r.x));
  const yd = decimalsOf(exp.rows.map((r) => r.y));
  const columns = [
    { key: 'x', label: exp.x.name || 'Facteur', sym: 'x', unit: exp.x.unit, decimals: xd },
    { key: 'y', label: exp.y.name || 'Mesure', sym: 'y', unit: exp.y.unit, decimals: yd },
  ];
  const points = exp.rows.map((r) => ({ id: r.id, x: r.x, y: r.y }));
  const fit = exp.fit !== 'none' && points.length >= 2 ? linearFit(points, { origin: exp.fit === 'origin' }) : null;
  const text = freeText(exp, profile, fit);
  const xName = exp.x.name || 'x';
  const yName = exp.y.name || 'y';
  const fitLine = fit && (
    <p className="labo-fit">
      <span className="labo-fit-eq">{fitEquation(fit, 'x', 'y')}</span>
      <span className="labo-fit-r2">r² = {fmt(fit.r2, 3)}</span>
      <span className="labo-fit-r2">
        avec x : {varText(exp.x, 'facteur')} et y : {varText(exp.y, 'mesure')}
      </span>
    </p>
  );

  const add = (e) => {
    e.preventDefault();
    const x = parseNum(xIn);
    const y = parseNum(yIn);
    if (!isNum(x) || !isNum(y)) {
      setErr('Écris deux nombres (par exemple 12,5).');
      return;
    }
    setErr(null);
    setExp((p) => ({ ...p, rows: [...p.rows, { id: newId(), x, y }] }));
    setYIn('');
  };

  const copy = async () => {
    const ok = await copyText(text);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 3000);
  };

  const chart = (
    <ScatterPlot
      series={[{ key: 'm', label: null, points }]}
      fit={fit}
      includeOrigin={exp.fit === 'origin'}
      xTitle={varText(exp.x, 'Facteur')}
      yTitle={varText(exp.y, 'Mesure')}
      xName={xName}
      yName={yName}
      xDecimals={xd}
      yDecimals={yd}
    />
  );

  if (view === 'report') {
    return (
      <div className="labo-stack">
        <div className="labo-actions no-print">
          <button type="button" className="btn-sym btn-sym-ghost" onClick={() => setView('edit')}>
            <PencilLine size={16} /> Modifier
          </button>
          <button type="button" className="btn-sym btn-sym-primary" onClick={() => window.print()}>
            <Printer size={16} /> Imprimer ou PDF
          </button>
          <a className="btn-sym btn-sym-ghost" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <button type="button" className="btn-sym btn-sym-ghost" onClick={copy}>
            <Copy size={16} /> {copied ? 'Texte copié !' : 'Copier le texte'}
          </button>
        </div>
        <article className="labo-report">
          <header className="labo-report-head">
            <div className="labo-stack-xs">
              <p className="eyebrow">Compte rendu · expérience libre</p>
              <h2 className="labo-report-title">{exp.title || 'Expérience sans titre'}</h2>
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
                <dd>{new Date(exp.updatedAt).toLocaleDateString('fr-FR')}</dd>
              </div>
            </dl>
          </header>
          {[
            ['Question', exp.question],
            ['Hypothèse', exp.hypo],
            [
              'Variables',
              `Je fais varier : ${varText(exp.x, '?')}. Je mesure : ${varText(exp.y, '?')}.${exp.constants ? ` Je garde identique : ${exp.constants}` : ''}`,
            ],
            ['Protocole', exp.protocol],
          ].map(([h, t], i) => (
            <section key={h} className="labo-report-sec">
              <h3 className="labo-report-h">
                <span>{i + 1}</span> {h}
              </h3>
              <p className="labo-report-text">{t || '—'}</p>
            </section>
          ))}
          <section className="labo-report-sec">
            <h3 className="labo-report-h">
              <span>5</span> Mesures et graphique
            </h3>
            <DataTable columns={columns} rows={exp.rows} />
            <div className="labo-report-chart">{chart}</div>
            {fitLine}
            {exp.obs && <p className="labo-report-quote">{exp.obs}</p>}
          </section>
          <section className="labo-report-sec">
            <h3 className="labo-report-h">
              <span>6</span> Conclusion
            </h3>
            <p className="labo-report-text">{exp.concl || '—'}</p>
          </section>
          <footer className="labo-report-foot">SymLab · Labo d’investigation · Expérience libre</footer>
        </article>
      </div>
    );
  }

  const field = (label, key, placeholder, rows = 2) => (
    <label className="labo-field">
      <span className="labo-field-label">{label}</span>
      <textarea
        className="input-sym labo-textarea"
        rows={rows}
        placeholder={placeholder}
        value={exp[key]}
        onChange={(e) => setExp({ [key]: e.target.value.slice(0, 1200) })}
      />
    </label>
  );

  return (
    <div className="labo-stack">
      <div className="labo-row labo-between no-print">
        <button type="button" className="labo-link-btn" onClick={onClose}>
          <ArrowLeft size={15} /> Mes expériences libres
        </button>
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setView('report')}>
          <FileText size={15} /> Mon compte rendu
        </button>
      </div>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">1. Ma question</h2>
        <label className="labo-field">
          <span className="labo-field-label">Titre</span>
          <input className="input-sym" value={exp.title} placeholder="Le rebond d’une balle" onChange={(e) => setExp({ title: e.target.value.slice(0, 80) })} />
        </label>
        {field('Ma question de départ', 'question', 'Est-ce que… dépend de… ?')}
      </section>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">2. Mon hypothèse</h2>
        <p className="labo-note">Écris-la avant de mesurer : c’est l’expérience qui dira si elle est juste.</p>
        {field('Je pense que… parce que…', 'hypo', 'Je pense que plus on lâche la balle de haut, plus elle rebondit haut, parce que…')}
      </section>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">3. Mes variables</h2>
        <div className="labo-vars">
          <label className="labo-field">
            <span className="labo-field-label">Ce que je fais varier (x)</span>
            <input className="input-sym" value={exp.x.name} placeholder="Hauteur de lâcher" onChange={(e) => setExp((p) => ({ ...p, x: { ...p.x, name: e.target.value.slice(0, 40) } }))} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Unité</span>
            <input className="input-sym" value={exp.x.unit} placeholder="cm" onChange={(e) => setExp((p) => ({ ...p, x: { ...p.x, unit: e.target.value.slice(0, 12) } }))} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Ce que je mesure (y)</span>
            <input className="input-sym" value={exp.y.name} placeholder="Hauteur du rebond" onChange={(e) => setExp((p) => ({ ...p, y: { ...p.y, name: e.target.value.slice(0, 40) } }))} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Unité</span>
            <input className="input-sym" value={exp.y.unit} placeholder="cm" onChange={(e) => setExp((p) => ({ ...p, y: { ...p.y, unit: e.target.value.slice(0, 12) } }))} />
          </label>
        </div>
        {field('Ce que je garde identique (pour que le test soit juste)', 'constants', 'La même balle, le même sol…')}
        {field('Mon protocole (les étapes)', 'protocol', '1. Je lâche la balle de 50 cm… 2. Je mesure…', 3)}
      </section>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">4. Mes mesures</h2>
        <Stopwatch onUse={(s) => setYIn(fmt(s, 2))} useLabel="Utiliser comme mesure" compact />
        <form className="labo-entry-grid" onSubmit={add} noValidate>
          <label className="labo-field">
            <span className="labo-field-label">x : {varText(exp.x, 'facteur')}</span>
            <input className="input-sym num" inputMode="decimal" value={xIn} onChange={(e) => setXIn(e.target.value)} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">y : {varText(exp.y, 'mesure')}</span>
            <input className="input-sym num" inputMode="decimal" value={yIn} onChange={(e) => setYIn(e.target.value)} />
          </label>
          <button type="submit" className="btn-sym btn-sym-primary labo-field-wide">
            <Plus size={16} /> Noter cette mesure
          </button>
        </form>
        {err && (
          <p className="labo-error" role="alert">
            {err}
          </p>
        )}
        <DataTable columns={columns} rows={exp.rows} onDelete={(rid) => setExp((p) => ({ ...p, rows: p.rows.filter((r) => r.id !== rid) }))} />
      </section>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">5. Mon graphique</h2>
        <div className="seg" role="group" aria-label="Droite modèle">
          {[
            ['none', 'Pas de droite'],
            ['origin', 'Par l’origine'],
            ['affine', 'Affine'],
          ].map(([k, l]) => (
            <button key={k} type="button" aria-pressed={exp.fit === k} onClick={() => setExp({ fit: k })}>
              {l}
            </button>
          ))}
        </div>
        {chart}
        {fitLine}
        {exp.fit !== 'none' && points.length < 2 && <p className="labo-note">Il faut au moins deux mesures pour tracer une droite.</p>}
        {field('Ce que j’observe sur le graphique', 'obs', 'Les points sont… Quand … augmente, …')}
      </section>

      <section className="labo-card labo-stack-sm">
        <h2 className="labo-h2">6. Ma conclusion</h2>
        <div className="chips" role="group" aria-label="Débuts de phrases">
          {STARTERS.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => setExp((p) => ({ ...p, concl: `${p.concl.trimEnd()}${p.concl ? '\n' : ''}${s}` }))}>
              + {s.trim()}…
            </button>
          ))}
        </div>
        {field('Réponds à ta question en t’appuyant sur tes mesures', 'concl', 'Mes mesures montrent que…', 4)}
      </section>

      <div className="labo-nav no-print">
        {confirmDel ? (
          <div className="labo-warn">
            <AlertTriangle size={18} aria-hidden="true" />
            <div className="labo-row">
              <b>Supprimer cette expérience ?</b>
              <button type="button" className="btn-sym btn-sym-danger btn-sym-sm" onClick={onDelete}>
                Supprimer
              </button>
              <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setConfirmDel(false)}>
                Annuler
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="labo-link-btn" onClick={() => setConfirmDel(true)}>
            <Trash2 size={14} /> Supprimer cette expérience
          </button>
        )}
        <button type="button" className="btn-sym btn-sym-primary" onClick={() => setView('report')}>
          <FileText size={16} /> Mon compte rendu
        </button>
      </div>
    </div>
  );
}

export default function FreeLab() {
  const [store, update] = useLabStore();
  const hydrated = useHydrated();
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) setOpenId(id);
  }, []);

  const go = (id) => {
    setOpenId(id);
    window.history.replaceState(null, '', id ? `/labo/libre?id=${encodeURIComponent(id)}` : '/labo/libre');
    window.scrollTo({ top: 0 });
  };

  const create = (idea) => {
    const id = newId();
    update((s) => ({ ...s, free: { ...(s.free || {}), [id]: blank(id, idea) } }));
    go(id);
  };

  const exp = openId ? store.free?.[openId] : null;
  const setExp = (patch) =>
    update((s) => {
      const cur = s.free?.[openId];
      if (!cur) return s;
      const next = typeof patch === 'function' ? patch(cur) : { ...cur, ...patch };
      return { ...s, free: { ...s.free, [openId]: { ...next, updatedAt: Date.now() } } };
    });

  const list = Object.values(store.free || {}).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

  return (
    <div className="labo-page">
      <div className="labo-topbar no-print">
        <div className="labo-wrap labo-topbar-in">
          <Link href="/labo" className="labo-back">
            <ArrowLeft size={16} /> Labo
          </Link>
          <span className="labo-topbar-title">{exp ? exp.title || 'Expérience libre' : 'Expérience libre'}</span>
        </div>
      </div>
      <div className="labo-wrap labo-stack">
        <header className="labo-head no-print">
          <div className="labo-head-ico">
            <Sparkles size={24} />
          </div>
          <div className="labo-stack-xs">
            <p className="eyebrow">Ta propre investigation</p>
            <h1 className="labo-h1">Expérience libre</h1>
          </div>
        </header>

        {!hydrated ? (
          <div className="labo-empty">Ouverture de ton cahier…</div>
        ) : exp ? (
          <Editor
            exp={exp}
            setExp={setExp}
            profile={store.profile}
            onClose={() => go(null)}
            onDelete={() => {
              update((s) => {
                const free = { ...s.free };
                delete free[openId];
                return { ...s, free };
              });
              go(null);
            }}
          />
        ) : (
          <>
            <p className="labo-hook">
              Un vrai scientifique choisit lui-même sa question. Invente la tienne, garde tout identique sauf un seul
              paramètre, mesure, trace ton graphique et conclus. Le chronomètre, le tableau et le graphique sont prêts.
            </p>
            <button type="button" className="btn-sym btn-sym-primary" onClick={() => create(null)}>
              <Plus size={16} /> Nouvelle expérience vierge
            </button>

            {list.length > 0 && (
              <section className="labo-stack-sm">
                <h2 className="labo-h2">Mes expériences</h2>
                <ul className="labo-nb-list">
                  {list.map((f) => (
                    <li key={f.id}>
                      <button type="button" className="labo-nb-row" onClick={() => go(f.id)}>
                        <span className="labo-inv-ico pc">
                          <Sparkles size={18} />
                        </span>
                        <span className="labo-stack-xs">
                          <b>{f.title || 'Expérience sans titre'}</b>
                          <span className="labo-note">{(f.rows || []).length} mesures</span>
                        </span>
                        <PencilLine size={16} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="labo-stack-sm">
              <h2 className="labo-h2">Besoin d’une idée ?</h2>
              <div className="labo-ideas">
                {IDEAS.map((idea) => (
                  <button key={idea.title} type="button" className="labo-card labo-idea" onClick={() => create(idea)}>
                    <b>{idea.title}</b>
                    <span className="labo-note">{idea.question}</span>
                    <span className="labo-inv-cta">
                      Commencer <Plus size={14} aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
