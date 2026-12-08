'use client';

import { Check, Lightbulb, X } from 'lucide-react';
import { BISSAP_COLORS, BISSAP_SOLUTIONS, bissapColor, phClass, typicalPH } from '../investigations';
import { fmt, isNum } from '../stats';

export const CLASSES = [
  { id: 'acide', label: 'Acide' },
  { id: 'neutre', label: 'Neutre' },
  { id: 'basique', label: 'Basique' },
];

/**
 * Liquides testés, avec la teinte à afficher, le pH connu (vrai pH en virtuel,
 * pH mesuré ou typique en réel) et le classement choisi par l'élève.
 */
export function bissapItems(inv, rows, mode) {
  const classes = inv.analysis?.[mode]?.classes || {};
  return rows
    .filter((r) => r.couleur)
    .map((r) => {
      const sol = BISSAP_SOLUTIONS.find((s) => s.id === r.solution);
      const name = r.solutionName || sol?.label || r.solution || 'Liquide';
      const isMystery = r.solution === 'mystere';
      const truePH = mode === 'virtual' ? (isMystery ? null : sol?.pH) : isNum(r.pH) ? r.pH : typicalPH(name);
      const hex =
        mode === 'virtual'
          ? bissapColor(isMystery ? inv.bench?.mysteryPH : truePH)
          : BISSAP_COLORS.find((c) => c.id === r.couleur)?.hex;
      return { r, name, isMystery, truePH, hex, cls: classes[r.id] || null, trueCls: phClass(truePH) };
    });
}

/**
 * Analyse qualitative : l'élève classe chaque liquide d'après la couleur
 * du bissap, vérifie avec le pH, puis construit sa propre échelle de teintes.
 */
export default function BissapAnalysis({ inv, setInv, rows, mode }) {
  const saved = inv.analysis?.[mode] || {};
  const classes = saved.classes || {};
  const save = (patch) =>
    setInv((prev) => ({
      ...prev,
      analysis: { ...(prev.analysis || {}), [mode]: { ...(prev.analysis?.[mode] || {}), ...patch } },
    }));

  const items = bissapItems(inv, rows, mode);

  const checkable = items.filter((it) => it.trueCls && it.cls);
  const good = checkable.filter((it) => it.cls === it.trueCls).length;
  const allClassed = items.length > 0 && items.every((it) => it.cls);
  const scale = items.filter((it) => isNum(it.truePH)).sort((a, b) => a.truePH - b.truePH);

  return (
    <div className="labo-stack">
      <div className="labo-tip-box">
        <Lightbulb size={18} aria-hidden="true" />
        <p>
          Classe chaque liquide d’après la couleur prise par le bissap. Commence par ceux que tu connais : le jus de citron
          est acide, l’eau savonneuse est basique. Ce sont tes <b>repères</b>, comme un étalon au laboratoire.
        </p>
      </div>

      <div className="labo-classify">
        {items.map((it) => {
          const verdict = saved.checked && it.cls && it.trueCls ? it.cls === it.trueCls : null;
          return (
            <div key={it.r.id} className="labo-classify-row">
              <span className="labo-tube-dot" style={{ background: it.hex }} aria-hidden="true" />
              <div className="labo-classify-name">
                <b>{it.name}</b>
                <span className="labo-note">
                  Couleur notée : {BISSAP_COLORS.find((c) => c.id === it.r.couleur)?.label.toLowerCase()}
                  {saved.checked && isNum(it.truePH) && !it.isMystery ? ` · pH ≈ ${fmt(it.truePH, 1)}` : ''}
                  {it.isMystery ? ' · vérification dans la conclusion' : ''}
                </span>
              </div>
              <div className="seg labo-seg-sm" role="group" aria-label={`Classement de ${it.name}`}>
                {CLASSES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={it.cls === c.id}
                    onClick={() => save({ classes: { ...classes, [it.r.id]: c.id }, checked: false })}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <span className="labo-verdict-ico" aria-label={verdict === null ? undefined : verdict ? 'bien classé' : 'mal classé'}>
                {verdict === true && <Check size={18} className="ok" />}
                {verdict === false && <X size={18} className="bad" />}
              </span>
            </div>
          );
        })}
      </div>

      <div className="labo-row">
        <button type="button" className="btn-sym btn-sym-primary" disabled={!allClassed} onClick={() => save({ checked: true })}>
          Vérifier mon classement avec le pH
        </button>
        {!allClassed && <span className="labo-note">Classe tous les liquides pour vérifier.</span>}
      </div>

      {saved.checked && (
        <div className="labo-stack-sm">
          <p className={`labo-banner ${good === checkable.length ? 'ok' : 'warn'}`}>
            {checkable.length
              ? `${good} liquide${good > 1 ? 's' : ''} sur ${checkable.length} bien classé${good > 1 ? 's' : ''}.`
              : 'Aucun pH connu pour vérifier : mesure le pH avec du papier pH si tu peux.'}
            {good < checkable.length && ' Regarde les couleurs de tes repères et corrige si besoin.'}
          </p>

          {scale.length >= 2 && (
            <section className="labo-card labo-stack-sm">
              <h3 className="labo-h2">Mon échelle de teintes du bissap</h3>
              <div className="labo-scale" role="list">
                {scale.map((it) => (
                  <div key={it.r.id} className="labo-scale-item" role="listitem">
                    <span className="labo-scale-sw" style={{ background: it.hex }} />
                    <b className="num">pH {fmt(it.truePH, 1)}</b>
                    <span>{it.name}</span>
                  </div>
                ))}
              </div>
              <div className="labo-scale-legend" aria-hidden="true">
                <span>← plus acide</span>
                <span>plus basique →</span>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
