'use client';

import { useEffect, useState } from 'react';
import { Droplet, Eraser, Plus, ScrollText } from 'lucide-react';
import { BISSAP_COLORS, BISSAP_SOLUTIONS, MYSTERY_PH, acceptableColors, bissapColor } from '../models';
import { fmt, isNum, parseNum } from '../stats';
import { Flash, useFlash } from './parts';

// Aspect des liquides avant l'ajout de bissap.
const NATURAL = {
  citron: '#F2E9A0',
  vinaigre: '#F3F0E2',
  bouye: '#EEE4CF',
  soow: '#F6F4EC',
  eau: '#DDEFF6',
  bicarbonate: '#EEF1F1',
  savon: '#E4EAEC',
  cendre: '#D3D0C6',
  mystere: '#ECEEE7',
};

// Papier pH universel : teinte de 1 à 14.
const PH_PAPER = ['#E0262D', '#EA4B2A', '#F27A21', '#F6A41D', '#F2CF1B', '#C3D531', '#62B847', '#22A15A', '#139A8C', '#2478BD', '#2E50A0', '#3B3B92', '#4A2F83', '#3B2063'];
const paperColor = (pH) => PH_PAPER[Math.max(0, Math.min(13, Math.round(pH) - 1))];

function Tube({ color, selected, label, title, onClick, tested }) {
  return (
    <button
      type="button"
      className="labo-tube"
      aria-pressed={selected}
      // Le nom lu commence par le texte affiché (« Savon »), puis précise (« eau savonneuse »).
      aria-label={`${label}${title && title !== label ? ` (${title.toLowerCase()})` : ''}${tested ? ', déjà noté' : ''}`}
      title={title}
      onClick={onClick}
    >
      <svg viewBox="0 0 34 96" aria-hidden="true">
        <path d="M5,2 V78 A12,12 0 0 0 29,78 V2" className="labo-sv-glass" />
        <path d="M6.5,30 V78 A10.5,10.5 0 0 0 27.5,78 V30 Z" style={{ fill: color }} className="labo-sv-liquid" />
        <line x1="2" x2="32" y1="2" y2="2" className="labo-sv-glass" />
      </svg>
      <span className="labo-tube-name">{label}</span>
      {tested && <span className="labo-tube-dot-ok" aria-hidden="true" />}
    </button>
  );
}

export default function BissapBench({ rows, onRecord, bench, setBench }) {
  const [sel, setSel] = useState('citron');
  const [added, setAdded] = useState({});
  const [paper, setPaper] = useState({});
  const [color, setColor] = useState(null);
  const [phText, setPhText] = useState('');
  const [msg, flash] = useFlash(4200);

  useEffect(() => {
    if (!isNum(bench.mysteryPH)) setBench({ mysteryPH: MYSTERY_PH[Math.floor(Math.random() * MYSTERY_PH.length)] });
  }, [bench.mysteryPH, setBench]);

  const sol = BISSAP_SOLUTIONS.find((s) => s.id === sel);
  const pH = sel === 'mystere' ? bench.mysteryPH : sol.pH;
  const tubeColor = (id) => {
    if (!added[id]) return NATURAL[id];
    const p = id === 'mystere' ? bench.mysteryPH : BISSAP_SOLUTIONS.find((s) => s.id === id).pH;
    return bissapColor(p);
  };
  const tested = new Set(rows.map((r) => r.solution));

  const choose = (id) => {
    setSel(id);
    setColor(null);
    setPhText('');
  };

  const record = () => {
    if (!added[sel]) {
      flash('Ajoute d’abord quelques gouttes de bissap dans le tube.', 'bad');
      return;
    }
    if (!color) {
      flash('Choisis la couleur que tu observes.', 'bad');
      return;
    }
    if (!acceptableColors(pH).includes(color)) {
      flash('Regarde encore le tube : sa teinte ne correspond pas vraiment à cette couleur. Compare avec les pastilles.', 'bad');
      return;
    }
    let pv = null;
    if (paper[sel] && phText.trim()) {
      pv = parseNum(phText);
      if (!isNum(pv) || pv < 0 || pv > 14) {
        flash('Le pH est un nombre entre 0 et 14.', 'bad');
        return;
      }
      if (Math.abs(pv - Math.round(pH)) > 1) {
        flash('Compare encore la couleur du papier pH avec l’échelle imprimée sur la boîte.', 'bad');
        return;
      }
    }
    onRecord({ solution: sel, couleur: color, pH: pv });
    flash(`Observation notée : ${sol.label}, ${BISSAP_COLORS.find((c) => c.id === color).label.toLowerCase()}${pv !== null ? `, pH ${fmt(pv, 0)}` : ''}.`);
    setColor(null);
    setPhText('');
  };

  return (
    <div className="labo-bench labo-stack">
      <div className="labo-rack" role="group" aria-label="Portoir de tubes à essai">
        {BISSAP_SOLUTIONS.map((s) => (
          <Tube
            key={s.id}
            label={s.short || s.label}
            title={s.label}
            color={tubeColor(s.id)}
            selected={sel === s.id}
            tested={tested.has(s.id)}
            onClick={() => choose(s.id)}
          />
        ))}
      </div>

      <div className="labo-card labo-stack-sm">
        <p className="labo-q">
          <Droplet size={17} aria-hidden="true" /> Tube choisi : {sol.label}
        </p>
        <div className="labo-row">
          {!added[sel] ? (
            <button type="button" className="btn-sym btn-sym-sun" onClick={() => setAdded((a) => ({ ...a, [sel]: true }))}>
              <Droplet size={16} /> Verser 5 gouttes de bissap
            </button>
          ) : (
            <button
              type="button"
              className="btn-sym btn-sym-ghost btn-sym-sm"
              onClick={() => {
                setAdded((a) => ({ ...a, [sel]: false }));
                setPaper((p) => ({ ...p, [sel]: false }));
                setColor(null);
              }}
            >
              <Eraser size={15} /> Rincer et recommencer
            </button>
          )}
          {sel !== 'mystere' && !paper[sel] && (
            <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setPaper((p) => ({ ...p, [sel]: true }))}>
              <ScrollText size={15} /> Tremper un papier pH
            </button>
          )}
        </div>
        {sel === 'mystere' && (
          <p className="labo-note">Pas de papier pH pour la solution mystère : c’est ton échelle de teintes qui doit parler !</p>
        )}

        {added[sel] && (
          <div className="labo-field">
            <span className="labo-field-label">Quelle couleur observes-tu dans le tube ?</span>
            <div className="labo-colors" role="radiogroup" aria-label="Couleur observée">
              {BISSAP_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={color === c.id}
                  className="labo-color"
                  onClick={() => setColor(c.id)}
                >
                  <span className="labo-swatch" style={{ background: c.hex }} />
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {paper[sel] && (
          <div className="labo-ph">
            <span className="labo-field-label">Papier pH trempé dans le liquide (sans bissap)</span>
            <div className="labo-ph-row">
              <span className="labo-ph-strip" style={{ background: paperColor(pH) }} aria-label="Couleur du papier pH" role="img" />
              <div className="labo-ph-scale" aria-hidden="true">
                {PH_PAPER.map((c, i) => (
                  <span key={c} style={{ background: c }}>
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
            <label className="labo-field labo-ph-input">
              <span className="labo-field-label">pH lu sur l’échelle</span>
              <input className="input-sym num" inputMode="numeric" placeholder="?" value={phText} onChange={(e) => setPhText(e.target.value)} />
            </label>
          </div>
        )}
      </div>

      <div className="labo-stack-xs">
        <button type="button" className="btn-sym btn-sym-primary labo-record" onClick={record}>
          <Plus size={16} /> Noter cette observation
        </button>
        <Flash msg={msg} />
      </div>
    </div>
  );
}
