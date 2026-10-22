'use client';

import { useState } from 'react';
import { Check, X, Droplets, Star } from 'lucide-react';

const SOL = [
  { name: 'Jus de citron', short: 'Citron', pH: 2, color: '#F1E6A0' },
  { name: 'Vinaigre blanc', short: 'Vinaigre', pH: 3, color: '#EEF2F1' },
  { name: 'Jus de bissap', short: 'Bissap', pH: 3, color: '#8E1B3A', masks: true },
  { name: 'Eau du robinet', short: 'Robinet', pH: 7, color: '#E6F0F4' },
  { name: 'Eau salée', short: 'Eau salée', pH: 7, color: '#ECF2F4' },
  { name: 'Eau savonneuse', short: 'Savon', pH: 10, color: '#E1E6EA' },
  { name: 'Eau de chaux', short: 'Chaux', pH: 12, color: '#EDF2F4' },
];

const UIC = [
  '#D7263D', '#E8502F', '#F07F2A', '#F4A92C', '#EFCB35', '#C3CF45',
  '#7DBA4C', '#3E9F69', '#25878A', '#2A6BAA', '#3550A0', '#4A3D94',
  '#5A3189', '#46246B'
];

const UIN = [
  'rouge', 'rouge orangé', 'orange', 'orange jaune', 'jaune', 'jaune-vert',
  'verte', 'vert foncé', 'bleu-vert', 'bleue', 'bleu foncé', 'indigo', 'violette', 'violet foncé'
];

const bbtColor = p => p < 6 ? ['var(--bbt-a)', 'jaune'] : p <= 7.6 ? ['var(--bbt-n)', 'verte'] : ['var(--bbt-b)', 'bleue'];
const familyOf = p => p < 7 ? 'acide' : p === 7 ? 'neutre' : 'basique';

export default function PhSim({ onMissionComplete, isDone }) {
  const [sel, setSel] = useState(0);
  const [liq, setLiq] = useState(() => SOL.map(s => s.color));
  const [cls, setCls] = useState(() => SOL.map(() => null));
  const [obsText, setObsText] = useState(`<b>${SOL[0].name}</b> · choisis un indicateur coloré pour tester.`);
  const [hitCell, setHitCell] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [marks, setMarks] = useState(() => SOL.map(() => null));
  const [reported, setReported] = useState(isDone);

  const curSol = SOL[sel];

  const handleSelectTube = (i) => {
    setSel(i);
    setHitCell(null);
    setObsText(`<b>${SOL[i].name}</b> · choisis un indicateur coloré.`);
  };

  const handleBBT = () => {
    if (curSol.masks) {
      setObsText(`<b>${curSol.name} + BBT</b> · le rouge intense du bissap masque la couleur du BBT ! Utilise plutôt le papier pH.`);
      return;
    }
    const [color, label] = bbtColor(curSol.pH);
    setLiq(prev => {
      const next = [...prev];
      next[sel] = color;
      return next;
    });
    setObsText(`<b>${curSol.name} + BBT</b> · la solution prend une couleur <b>${label}</b>.`);
  };

  const handlePaper = () => {
    setHitCell(curSol.pH);
    setObsText(`<b>Papier pH dans : ${curSol.name.toLowerCase()}</b> · couleur ${UIN[curSol.pH - 1]}, donc pH ≈ ${curSol.pH}.`);
  };

  const handleClean = () => {
    setLiq(SOL.map(s => s.color));
    setHitCell(null);
    setObsText(`Tubes rincés à l'eau distillée. <b>${curSol.name}</b> · choisis un indicateur.`);
  };

  const handleSetClass = (idx, fam) => {
    setCls(prev => {
      const next = [...prev];
      next[idx] = fam;
      return next;
    });
    setMarks(prev => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
  };

  const handleCheckClassification = () => {
    let good = 0;
    const newMarks = SOL.map((s, i) => {
      const ok = cls[i] === familyOf(s.pH);
      if (ok) good++;
      return cls[i] ? ok : null;
    });
    setMarks(newMarks);

    if (good === SOL.length) {
      setFeedback({ ok: true, text: 'Classement sans faute : 3 acides, 2 neutres, 2 basiques !' });
      if (!reported) {
        setReported(true);
        if (onMissionComplete) onMissionComplete();
      }
    } else {
      setFeedback({
        ok: false,
        text: `${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur 7. Rappel : pH < 7 acide, pH = 7 neutre, pH > 7 basique.`
      });
    }
  };

  return (
    <div className="sim">
      {/* Portoir de tubes à essais */}
      <div className="rack" role="group" aria-label="Solutions à tester">
        {SOL.map((s, i) => (
          <button
            key={i}
            type="button"
            className="tube-btn"
            aria-pressed={i === sel}
            onClick={() => handleSelectTube(i)}
          >
            <span className="tube">
              <span className="liq" style={{ backgroundColor: liq[i] }} />
            </span>
            <span className="tube-name">{s.short}</span>
          </button>
        ))}
      </div>

      {/* Boutons d'indicateurs colorés */}
      <div className="controls">
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleBBT}>
          Ajouter 2 gouttes de BBT
        </button>
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handlePaper}>
          Tremper le papier pH
        </button>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={handleClean}>
          Rincer les tubes
        </button>
      </div>

      {/* Observation */}
      <div className="obs" dangerouslySetInnerHTML={{ __html: obsText }} />

      {/* Nuancier échelle universelle 1-14 */}
      <div className="space-y-1">
        <div className="scale" aria-hidden="true">
          {UIC.map((c, i) => (
            <span
              key={i}
              className={hitCell === i + 1 ? 'hit' : ''}
              style={{ backgroundColor: c }}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div className="scale-legend">
          <span>Acide (pH &lt; 7)</span>
          <span>Neutre (7)</span>
          <span>Basique (pH &gt; 7)</span>
        </div>
      </div>

      {/* Tâche de classification */}
      <div className="task-sym">
        <div className="task-title text-base font-bold">
          <Droplets size={18} className="text-[var(--lab)] inline" /> Classe les sept solutions du quotidien
        </div>

        <div className="space-y-2">
          {SOL.map((s, i) => (
            <div key={i} className="cls-row">
              <span className="cls-name">{s.name}</span>
              <span className="seg seg-sm" role="group" aria-label={s.name}>
                {['acide', 'neutre', 'basique'].map(k => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={cls[i] === k}
                    onClick={() => handleSetClass(i, k)}
                  >
                    {k}
                  </button>
                ))}
              </span>
              <span className="cls-mark">
                {marks[i] !== null && (
                  marks[i] ? <Check size={16} className="text-[var(--ok)] inline" /> : <X size={16} className="text-[var(--bad)] inline" />
                )}
              </span>
            </div>
          ))}
        </div>

        <button type="button" className="btn-sym btn-sym-primary" onClick={handleCheckClassification}>
          Vérifier mon classement
        </button>

        {feedback && (
          <p className={`text-sm font-bold flex items-center gap-1 ${feedback.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
            {feedback.ok ? <Check size={16} /> : <X size={16} />} {feedback.text}
          </p>
        )}
      </div>

      {/* Message victoire */}
      {reported && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Bravo ! Tu maîtrises parfaitement la classification acide/base et la mesure du pH (+50 XP).</span>
        </div>
      )}
    </div>
  );
}
