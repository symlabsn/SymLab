'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Copy, Download, FlaskConical, NotebookPen, RotateCcw, Sparkles, Trash2, Upload } from 'lucide-react';
import { INVESTIGATIONS, SKILLS, STEPS, buildContext, enrichRows, getInvestigation, isPublished, publishedInvestigations } from './investigations';
import { computeSkills, copyText, savedReportText } from './report';
import { LaboIcon } from './LaboIcon';
import { archivedYears, isNotebookFile, mergeNotebooks } from './cahier';
import RentreeBanner from './Rentree';
import { useHydrated, useLabStore, useProfile } from './useLabStore';

/** Compte rendu d'une investigation d'une année précédente : à relire, copier ou imprimer. */
function ArchivedReport({ def, inv, profile }) {
  const [copied, setCopied] = useState(false);
  const text = savedReportText(def, inv, profile || {});
  return (
    <details>
      <summary className="labo-link-btn">Lire le compte rendu</summary>
      <pre className="labo-archive-text">{text.replace(/\*/g, '')}</pre>
      <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={async () => setCopied(await copyText(text))}>
        <Copy size={14} /> {copied ? 'Copié' : 'Copier le texte'}
      </button>
    </details>
  );
}

/** Une année scolaire archivée : investigations (avec leur compte rendu) et expériences libres. */
function ArchiveYear({ box, onRestoreFree }) {
  const invs = Object.entries(box.inv || {})
    .map(([id, inv]) => ({ def: getInvestigation(id), inv }))
    .filter((e) => e.def);
  const frees = Object.entries(box.free || {});
  const parts = [
    invs.length > 0 && `${invs.length} investigation${invs.length > 1 ? 's' : ''}`,
    frees.length > 0 && `${frees.length} expérience${frees.length > 1 ? 's' : ''} libre${frees.length > 1 ? 's' : ''}`,
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <details className="labo-card labo-archive">
      <summary>
        <span>
          {box.year}
          {box.profile?.classe ? ` · ${box.profile.classe}` : ''} <span className="labo-note">({parts})</span>
        </span>
      </summary>
      <ul className="labo-nb-list">
        {invs.map(({ def, inv }) => (
          <li key={def.id} className="labo-archive-item">
            <span className="labo-stack-xs">
              <b>{def.title}</b>
              <span className="labo-note">
                {inv.completedAt ? `Terminée le ${new Date(inv.completedAt).toLocaleDateString('fr-FR')}` : 'Non terminée'} ·{' '}
                {(inv.rows || []).length} mesures
              </span>
            </span>
            <ArchivedReport def={def} inv={inv} profile={box.profile} />
          </li>
        ))}
        {frees.map(([id, f]) => (
          <li key={id} className="labo-archive-item">
            <span className="labo-stack-xs">
              <b>{f.title || 'Expérience sans titre'}</b>
              <span className="labo-note">Expérience libre · {(f.rows || []).length} mesures</span>
            </span>
            <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => onRestoreFree(box.year, id)}>
              <RotateCcw size={14} /> Reprendre cette année
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Notebook() {
  const [store, update] = useLabStore();
  const [profile, setProfile] = useProfile();
  const hydrated = useHydrated();
  const [message, setMessage] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileRef = useRef(null);

  const entries = INVESTIGATIONS.filter((def) => isPublished(def) || store.inv[def.id]).map((def) => {
    const inv = store.inv[def.id];
    if (!inv) return { def, inv: null };
    const mode = inv.mode || 'virtual';
    const rows = enrichRows(def, (inv.rows || []).filter((r) => (r.mode || 'virtual') === mode));
    const ctx = buildContext(def, rows, inv, mode);
    return { def, inv, rows, skills: computeSkills(def, inv, rows, ctx) };
  });
  const started = entries.filter((e) => e.inv);
  const done = started.filter((e) => e.inv.completedAt);
  const totalRows = started.reduce((a, e) => a + (e.inv.rows || []).length, 0);
  const free = Object.entries(store.free || {}).sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
  const skillIds = Object.keys(SKILLS);
  const years = archivedYears(store);
  const publishedCount = publishedInvestigations().length;
  const skillCount = Object.fromEntries(
    skillIds.map((id) => [id, done.filter((e) => e.skills.find((s) => s.id === id)?.level === 'ok').length])
  );

  const exportFile = () => {
    const data = JSON.stringify({ app: 'symlab-labo', version: 1, exportedAt: new Date().toISOString(), ...store }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cahier-labo-symlab-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage({ tone: 'ok', text: 'Fichier enregistré. Garde-le précieusement (ou envoie-le-toi) pour retrouver ton cahier sur un autre appareil.' });
  };

  const restoreFree = (year, id) =>
    update((s) => {
      const box = s.archives?.[year];
      const f = box?.free?.[id];
      if (!f) return s;
      const rest = { ...box.free };
      delete rest[id];
      return {
        ...s,
        free: { ...s.free, [id]: { ...f, year: s.year, updatedAt: Date.now() } },
        archives: { ...s.archives, [year]: { ...box, free: rest } },
      };
    });

  const importFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (file.size > 5_000_000) throw new Error('trop gros');
      const data = JSON.parse(await file.text());
      if (!isNotebookFile(data)) throw new Error('format');
      update((cur) => mergeNotebooks(cur, data, INVESTIGATIONS.map((d) => d.id)));
      setMessage({ tone: 'ok', text: 'Cahier importé : tes travaux ont été ajoutés à ceux de cet appareil, années précédentes comprises.' });
    } catch {
      setMessage({ tone: 'bad', text: 'Ce fichier n’est pas un cahier de labo SymLab.' });
    }
  };

  return (
    <div className="labo-page">
      <div className="labo-topbar">
        <div className="labo-wrap labo-topbar-in">
          <Link href="/labo" className="labo-back">
            <ArrowLeft size={16} /> Labo
          </Link>
          <span className="labo-topbar-title">Mon cahier de labo</span>
        </div>
      </div>

      <div className="labo-wrap labo-stack">
        <header className="labo-head">
          <div className="labo-head-ico">
            <NotebookPen size={24} />
          </div>
          <div className="labo-stack-xs">
            <p className="eyebrow">
              {hydrated && store.year ? `Année scolaire ${store.year} · ` : ''}Gardé sur cet appareil, sans compte
            </p>
            <h1 className="labo-h1">Mon cahier de labo</h1>
          </div>
        </header>

        <section className="labo-card labo-profile">
          <label className="labo-field">
            <span className="labo-field-label">Prénom et nom</span>
            <input className="input-sym" value={profile.name} placeholder="Awa Diop" onChange={(e) => setProfile({ name: e.target.value.slice(0, 60) })} />
          </label>
          <label className="labo-field">
            <span className="labo-field-label">Classe</span>
            <input className="input-sym" value={profile.classe} placeholder="3e B" onChange={(e) => {
                const classe = e.target.value.slice(0, 30);
                update((s) => ({ ...s, profile: { ...s.profile, classe }, promotion: null }));
              }}
            />
          </label>
        </section>

        {!hydrated ? (
          <div className="labo-empty">Ouverture du cahier…</div>
        ) : (
          <>
            <RentreeBanner />

            <section className="labo-results">
              <div className="labo-result key">
                <span className="labo-result-label">Investigations terminées</span>
                <span className="labo-result-value">
                  {done.length}
                  <span className="labo-result-unit"> / {publishedCount}</span>
                </span>
              </div>
              <div className="labo-result">
                <span className="labo-result-label">Mesures réalisées</span>
                <span className="labo-result-value">{totalRows}</span>
              </div>
              <div className="labo-result">
                <span className="labo-result-label">Expériences libres</span>
                <span className="labo-result-value">{free.length}</span>
              </div>
            </section>

            {done.length > 0 && (
              <section className="labo-stack-sm" aria-labelledby="competences">
                <h2 id="competences" className="labo-h2">
                  Mes compétences de scientifique
                </h2>
                <ul className="labo-skills">
                  {skillIds.map((id) => (
                    <li key={id} className={`labo-skill ${skillCount[id] > 0 ? 'ok' : 'todo'}`}>
                      <span className="labo-skill-ico" aria-hidden="true">
                        {skillCount[id] > 0 ? <Check size={15} /> : <FlaskConical size={14} />}
                      </span>
                      <b>{SKILLS[id]}</b>
                      <span className="labo-note">
                        {skillCount[id]} / {done.length}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="labo-note">Nombre d’investigations terminées où la compétence est acquise.</p>
              </section>
            )}

            <section className="labo-stack-sm" aria-labelledby="mes-investigations">
              <h2 id="mes-investigations" className="labo-h2">
                Mes investigations
              </h2>
              <ul className="labo-nb-list">
                {entries.map(({ def, inv }) => (
                  <li key={def.id}>
                    <Link href={`/labo/${def.id}`} className="labo-nb-row">
                      <span className={`labo-inv-ico ${def.subj}`}>
                        <LaboIcon name={def.icon} size={18} />
                      </span>
                      <span className="labo-stack-xs">
                        <b>{def.title}</b>
                        <span className="labo-note">
                          {!inv
                            ? 'Pas encore commencée'
                            : inv.completedAt
                              ? `Terminée le ${new Date(inv.completedAt).toLocaleDateString('fr-FR')} · ${(inv.rows || []).length} mesures`
                              : `En cours : ${STEPS[inv.step || 0].label.toLowerCase()} · ${(inv.rows || []).length} mesures`}
                        </span>
                      </span>
                      {!isPublished(def) ? (
                        <span className="pill warn">Retirée</span>
                      ) : inv?.completedAt ? (
                        <span className="pill ok">
                          <Check size={12} /> Fini
                        </span>
                      ) : (
                        <ArrowRight size={16} aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="labo-stack-sm" aria-labelledby="mes-libres">
              <div className="labo-row labo-between">
                <h2 id="mes-libres" className="labo-h2">
                  Mes expériences libres
                </h2>
                <Link href="/labo/libre" className="btn-sym btn-sym-ghost btn-sym-sm">
                  <Sparkles size={15} /> Nouvelle
                </Link>
              </div>
              {free.length === 0 ? (
                <div className="labo-empty">Aucune pour l’instant. Invente ta propre investigation !</div>
              ) : (
                <ul className="labo-nb-list">
                  {free.map(([id, f]) => (
                    <li key={id}>
                      <Link href={`/labo/libre?id=${id}`} className="labo-nb-row">
                        <span className="labo-inv-ico pc">
                          <Sparkles size={18} />
                        </span>
                        <span className="labo-stack-xs">
                          <b>{f.title || 'Expérience sans titre'}</b>
                          <span className="labo-note">
                            {(f.rows || []).length} mesures · modifiée le {new Date(f.updatedAt || f.createdAt || Date.now()).toLocaleDateString('fr-FR')}
                          </span>
                        </span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {years.length > 0 && (
              <section className="labo-stack-sm" aria-labelledby="annees-precedentes">
                <h2 id="annees-precedentes" className="labo-h2">
                  Mes années précédentes
                </h2>
                <p className="labo-note">Tes travaux des années passées restent ici, avec leurs comptes rendus.</p>
                {years.map((box) => (
                  <ArchiveYear key={box.year} box={box} onRestoreFree={restoreFree} />
                ))}
              </section>
            )}

            <section className="labo-card labo-stack-sm" aria-labelledby="sauvegarde">
              <h2 id="sauvegarde" className="labo-h2">
                Sauvegarder ou transférer mon cahier
              </h2>
              <p className="labo-note">
                Ton cahier est rangé dans ce navigateur. Pour ne rien perdre, ou pour le retrouver sur un autre téléphone,
                enregistre-le dans un fichier.
              </p>
              <div className="labo-actions">
                <button type="button" className="btn-sym btn-sym-primary" onClick={exportFile}>
                  <Download size={16} /> Enregistrer dans un fichier
                </button>
                <button type="button" className="btn-sym btn-sym-ghost" onClick={() => fileRef.current?.click()}>
                  <Upload size={16} /> Importer un fichier
                </button>
                <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importFile} />
              </div>
              {message && (
                <p className={`labo-feedback ${message.tone}`} role="status">
                  {message.text}
                </p>
              )}
              <div className="labo-reset">
                {confirmClear ? (
                  <div className="labo-warn">
                    <AlertTriangle size={18} aria-hidden="true" />
                    <div className="labo-stack-xs">
                      <b>Effacer tout le cahier de cet appareil ? Pense à l’enregistrer avant.</b>
                      <div className="labo-row">
                        <button
                          type="button"
                          className="btn-sym btn-sym-danger btn-sym-sm"
                          onClick={() => {
                            update((cur) => ({ ...cur, inv: {}, free: {}, archives: {}, promotion: null }));
                            setConfirmClear(false);
                            setMessage({ tone: 'ok', text: 'Cahier effacé.' });
                          }}
                        >
                          Oui, tout effacer
                        </button>
                        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setConfirmClear(false)}>
                          Annuler
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button type="button" className="labo-link-btn" onClick={() => setConfirmClear(true)}>
                    <Trash2 size={14} /> Effacer tout le cahier
                  </button>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
