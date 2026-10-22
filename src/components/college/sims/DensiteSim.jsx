'use client';

import { useState } from 'react';
import { Check, X, FlaskConical, Star } from 'lucide-react';

const MATS = {
  liege: { name: 'Liège', rho: 0.24, art: 'du liège' },
  bois: { name: 'Bois (pin)', rho: 0.5, art: 'du bois' },
  aluminium: { name: 'Aluminium', rho: 2.7, art: 'de l\'aluminium' },
  fer: { name: 'Fer', rho: 7.87, art: 'du fer' },
  cuivre: { name: 'Cuivre', rho: 8.96, art: 'du cuivre' },
  plomb: { name: 'Plomb', rho: 11.34, art: 'du plomb' },
};

const COLOR = {
  liege: 'var(--mat-liege)',
  bois: 'var(--mat-bois)',
  aluminium: 'var(--mat-alu)',
  fer: 'var(--mat-fer)',
  cuivre: 'var(--mat-cuivre)',
  plomb: 'var(--mat-plomb)',
};

const HGT = { cube: 22, bloc: 16, bouchon: 22, planche: 14, caillou: 22 };

const fr = (x, d = 1) => Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const parseFr = s => {
  const v = parseFloat(String(s).trim().replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(v) ? v : NaN;
};

export default function DensiteSim({ onMissionComplete, isDone }) {
  const keys = Object.keys(MATS);
  
  const [objects] = useState(() => [
    { id: 'mystere', label: 'Objet mystère', mat: keys[Math.floor(Math.random() * keys.length)], V: 12, shape: 'caillou' },
    { id: 'fer', label: 'Cube de fer', mat: 'fer', V: 8, shape: 'cube' },
    { id: 'alu', label: 'Bloc d\'aluminium', mat: 'aluminium', V: 12, shape: 'bloc' },
    { id: 'liege', label: 'Bouchon de liège', mat: 'liege', V: 15, shape: 'bouchon' },
    { id: 'bois', label: 'Morceau de bois', mat: 'bois', V: 20, shape: 'planche' },
  ]);

  const [curId, setCurId] = useState('mystere');
  const [where, setWhere] = useState('table'); // 'table' | 'balance' | 'cyl'
  const [level, setLevel] = useState(50);
  const [m, setM] = useState(null);
  const [vol, setVol] = useState(null);
  const [found, setFound] = useState(isDone);
  const [busy, setBusy] = useState(false);

  // Formulaire de calcul
  const [inputRho, setInputRho] = useState('');
  const [fb1, setFb1] = useState(null);
  const [selectedMat, setSelectedMat] = useState('');
  const [fb2, setFb2] = useState(null);
  const [fb3, setFb3] = useState(null);
  const [message, setMessage] = useState(null);

  const cur = objects.find(o => o.id === curId);
  const mass = o => Math.round(MATS[o.mat].rho * o.V * 10) / 10;
  const yv = v => 198 - v * 1.6;
  const floats = o => MATS[o.mat].rho < 1;

  const handleSelectObj = (id) => {
    if (busy) return;
    setCurId(id);
    setWhere('table');
    setLevel(50);
    setM(null);
    setVol(null);
    setInputRho('');
    setFb1(null);
    setSelectedMat('');
    setFb2(null);
    setFb3(null);
    setMessage(null);
  };

  const handlePeser = () => {
    if (busy) return;
    if (where === 'cyl') {
      setMessage({ ok: false, text: "Sors d'abord l'objet de l'éprouvette avec « Tout ranger » : on pèse un objet sec." });
      return;
    }
    setWhere('balance');
    const computedM = mass(cur);
    setM(computedM);
    setMessage({ ok: true, text: `La balance affiche ${fr(computedM)} g.` });
  };

  const handlePlonger = () => {
    if (busy) return;
    if (m === null) {
      setMessage({ ok: false, text: "Pèse d'abord l'objet : mouillé, sa masse serait faussée." });
      return;
    }
    if (where === 'cyl') return;
    setWhere('cyl');
    setBusy(true);
    const target = 50 + cur.V;
    
    // Animation
    let curL = 50;
    const interval = setInterval(() => {
      curL += 1;
      setLevel(curL);
      if (curL >= target) {
        clearInterval(interval);
        setBusy(false);
        setLevel(target);
        setVol(cur.V);
        setMessage({
          ok: true,
          text: floats(cur)
            ? `L'objet flotte : on l'enfonce avec une tige fine. Le niveau passe de 50 à ${target} mL.`
            : `L'objet coule au fond. Le niveau passe de 50 à ${target} mL.`
        });
      }
    }, 40);
  };

  const handleRanger = () => {
    if (busy) return;
    setWhere('table');
    setLevel(50);
    setM(null);
    setVol(null);
    setInputRho('');
    setFb1(null);
    setSelectedMat('');
    setFb2(null);
    setFb3(null);
    setMessage(null);
  };

  const handleCheckRho = () => {
    const x = parseFr(inputRho);
    const exact = m / vol;
    if (!Number.isFinite(x)) {
      setFb1({ ok: false, text: 'Écris un nombre, par exemple 2,7.' });
      return;
    }
    if (Math.abs(x - exact) <= Math.max(0.04 * exact, 0.05)) {
      setFb1({ ok: true, text: `Exact : ρ = ${fr(m)} ÷ ${vol} ≈ ${fr(exact, 2)} g/cm³.` });
    } else {
      setFb1({ ok: false, text: `Pas encore. Divise la masse (${fr(m)} g) par le volume (${vol} cm³).` });
    }
  };

  const handleCheckMat = () => {
    if (!selectedMat) return;
    if (selectedMat === cur.mat) {
      setFb2({ ok: true, text: `Bravo, c'est bien ${MATS[selectedMat].art} : ${fr(MATS[selectedMat].rho, 2)} g/cm³ dans le tableau.` });
      if (cur.id === 'mystere' && !found) {
        setFound(true);
        if (onMissionComplete) onMissionComplete();
      }
    } else {
      setFb2({ ok: false, text: `Ce n'est pas ça : compare ta valeur, ${fr(m / vol, 2)} g/cm³, au tableau de référence.` });
    }
  };

  const handleCheckFlotte = (choice) => {
    const fl = floats(cur);
    if ((choice === 'flotte') === fl) {
      setFb3({ ok: true, text: fl ? "Oui : d < 1, le matériau est moins dense que l'eau, il flotte." : "Oui : d > 1, le matériau est plus dense que l'eau, il coule." });
    } else {
      setFb3({ ok: false, text: "Non : compare sa masse volumique à celle de l'eau, 1,00 g/cm³." });
    }
  };

  // Rendu de la forme géométrique
  const renderShape = (o, cx, bottom) => {
    const fill = (o.id === 'mystere' && !found) ? 'var(--mat-mystere)' : COLOR[o.mat];
    const b = bottom;
    switch (o.shape) {
      case 'cube':
        return (
          <g key="cube">
            <rect x={cx - 11} y={b - 22} width={22} height={22} rx={2} fill={fill} stroke="var(--ink)" strokeOpacity=".35" strokeWidth={1} />
            <path d={`M${cx - 11} ${b - 22} l5 -5 h22 l-5 5 M${cx + 11} ${b} l5 -5 v-22`} fill="none" stroke="var(--ink)" strokeOpacity=".35" />
          </g>
        );
      case 'bloc':
        return <rect key="bloc" x={cx - 15} y={b - 16} width={30} height={16} rx={2} fill={fill} stroke="var(--ink)" strokeOpacity=".35" strokeWidth={1} />;
      case 'bouchon':
        return <path key="bouchon" d={`M${cx - 8} ${b} L${cx - 11} ${b - 22} H${cx + 11} L${cx + 8} ${b} Z`} fill={fill} stroke="var(--ink)" strokeOpacity=".35" strokeWidth={1} />;
      case 'planche':
        return (
          <g key="planche">
            <rect x={cx - 17} y={b - 14} width={34} height={14} rx={2} fill={fill} stroke="var(--ink)" strokeOpacity=".35" strokeWidth={1} />
            <path d={`M${cx - 13} ${b - 9} q8 -3 16 0 t10 0 M${cx - 12} ${b - 4} q9 -2 18 0`} fill="none" stroke="var(--ink)" strokeOpacity=".3" />
          </g>
        );
      default:
        return (
          <g key="caillou">
            <path d={`M${cx - 14} ${b} Q${cx - 18} ${b - 12} ${cx - 8} ${b - 20} Q${cx + 2} ${b - 25} ${cx + 11} ${b - 17} Q${cx + 17} ${b - 8} ${cx + 12} ${b} Z`} fill={fill} stroke="var(--ink)" strokeOpacity=".35" strokeWidth={1} />
            {!found && <text x={cx} y={b - 6} textAnchor="middle" className="svg-mark">?</text>}
          </g>
        );
    }
  };

  const yl = yv(level);

  return (
    <div className="sim">
      {/* Sélecteur d'objet */}
      <div className="chips" role="group" aria-label="Objet à étudier">
        {objects.map(o => (
          <button
            key={o.id}
            type="button"
            className="chip"
            aria-pressed={o.id === curId}
            onClick={() => handleSelectObj(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>

      {/* Banc de TP SVG interactif */}
      <svg className="bench" viewBox="0 0 360 230" role="img" aria-label="Balance électronique et éprouvette graduée">
        {/* Décor fixe arrière */}
        <rect x="0" y="210" width="360" height="20" fill="var(--surface-2)" />
        {/* Balance */}
        <rect x="30" y="166" width="130" height="44" rx="8" fill="var(--device)" />
        <rect x="46" y="176" width="98" height="24" rx="4" fill="var(--screen)" />
        <rect x="86" y="158" width="18" height="10" fill="var(--metal)" />
        <rect x="45" y="152" width="100" height="7" rx="3" fill="var(--metal)" />
        <text x="95" y="224" textAnchor="middle" className="svg-label">balance</text>
        {/* Éprouvette graduée */}
        <text x="272" y="224" textAnchor="middle" className="svg-label">éprouvette graduée</text>
        <rect x="226" y="203" width="92" height="7" rx="2" fill="var(--glass-line)" />
        <rect x="251" y="30" width="42" height="172" fill="var(--glass)" />

        {/* Eau dynamique */}
        <rect x="251" y={yl.toFixed(1)} width="42" height={(201 - yl).toFixed(1)} fill="var(--water)" opacity=".9" />
        <line x1="251" x2="293" y1={yl.toFixed(1)} y2={yl.toFixed(1)} stroke="var(--water-line)" strokeWidth="2" />

        {/* Objet dynamique selon son emplacement */}
        {where === 'balance' && renderShape(cur, 95, 152)}
        {where === 'cyl' && (
          floats(cur) ? (
            <g>
              <line x1="272" x2="272" y1="10" y2={(yl + 30 - HGT[cur.shape]).toFixed(1)} stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
              {renderShape(cur, 272, yl + 30)}
            </g>
          ) : (
            renderShape(cur, 272, 200)
          )
        )}
        {where === 'table' && renderShape(cur, 193, 210)}

        {/* Écran digital balance */}
        <text x="138" y="194" textAnchor="end" className="svg-screen">
          {where === 'balance' ? fr(mass(cur)) : '0,0'} g
        </text>

        {/* Graduations de l'éprouvette (calque avant) */}
        <path d="M250 28 V197 Q250 203 256 203 H288 Q294 203 294 197 V28" fill="none" stroke="var(--glass-line)" strokeWidth="2" />
        <path d="M245 28 H299" stroke="var(--glass-line)" strokeWidth="2.5" strokeLinecap="round" />
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(v => {
          const y = yv(v);
          return (
            <g key={v}>
              <line x1="250" x2="262" y1={y} y2={y} className="grad" />
              {v > 0 && <text x="245" y={y + 3} textAnchor="end" className="grad-label">{v}</text>}
            </g>
          );
        })}
        <text x="245" y="20" textAnchor="end" className="grad-label">mL</text>
      </svg>

      {/* Contrôles du TP */}
      <div className="controls">
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handlePeser}>
          Peser l'objet
        </button>
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handlePlonger}>
          Plonger dans l'éprouvette
        </button>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={handleRanger}>
          Tout ranger
        </button>
      </div>

      {/* Message d'action immédiat */}
      {message && (
        <p className={`feedback flex items-center gap-2 font-bold text-sm ${message.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
          {message.ok ? <Check size={16} /> : <X size={16} />}
          <span>{message.text}</span>
        </p>
      )}

      {/* Relevé de mesures */}
      <dl className="readout">
        <div>
          <dt>Masse m</dt>
          <dd>{m !== null ? `${fr(m)} g` : '—'}</dd>
        </div>
        <div>
          <dt>Volume initial V₁</dt>
          <dd>50 mL</dd>
        </div>
        <div>
          <dt>Volume final V₂</dt>
          <dd>{vol !== null ? `${50 + vol} mL` : '—'}</dd>
        </div>
        <div>
          <dt>V = V₂ − V₁</dt>
          <dd>{vol !== null ? `${vol} cm³` : '—'}</dd>
        </div>
      </dl>

      {/* Tâche de calcul et identification */}
      <div className="task-sym">
        {m === null || vol === null ? (
          <div>
            <div className="task-title text-base font-bold mb-2">
              <FlaskConical size={18} className="text-[var(--lab)] inline" /> Étapes de la manipulation
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--muted)]">
              <li className={m !== null ? 'text-[var(--ok)] font-bold' : ''}>Pèse l'objet sur la balance électronique.</li>
              <li className={vol !== null ? 'text-[var(--ok)] font-bold' : ''}>Plonge-le dans l'éprouvette graduée pour lire V₂.</li>
              <li>Calcule la masse volumique ρ = m / V, puis identifie le matériau.</li>
            </ol>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="task-title text-base font-bold">
              <FlaskConical size={18} className="text-[var(--lab)] inline" /> {cur.label} : m = {fr(m)} g et V = {vol} cm³
            </div>

            {/* Étape 1 : Calcul de rho */}
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="d-rho" className="font-bold text-sm">ρ = m / V =</label>
              <input
                id="d-rho"
                className="input-sym w-28 text-center"
                inputMode="decimal"
                placeholder="0,00"
                value={inputRho}
                onChange={e => setInputRho(e.target.value)}
              />
              <span className="text-sm font-bold">g/cm³</span>
              <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleCheckRho}>
                Vérifier
              </button>
            </div>
            {fb1 && (
              <p className={`text-sm font-bold flex items-center gap-1 ${fb1.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
                {fb1.ok ? <Check size={16} /> : <X size={16} />} {fb1.text}
              </p>
            )}

            {/* Étape 2 : Choix du matériau (si calcul vérifié) */}
            {fb1?.ok && (
              <div className="space-y-2 pt-2 border-t border-[var(--line)]">
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="d-mat" className="font-bold text-sm">Ce matériau est :</label>
                  <select
                    id="d-mat"
                    className="input-sym bg-[var(--surface)] text-[var(--ink)]"
                    value={selectedMat}
                    onChange={e => setSelectedMat(e.target.value)}
                  >
                    <option value="">Choisir dans la liste…</option>
                    {keys.map(k => (
                      <option key={k} value={k}>{MATS[k].name}</option>
                    ))}
                  </select>
                  <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={handleCheckMat}>
                    Valider le matériau
                  </button>
                </div>
                {fb2 && (
                  <p className={`text-sm font-bold flex items-center gap-1 ${fb2.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
                    {fb2.ok ? <Check size={16} /> : <X size={16} />} {fb2.text}
                  </p>
                )}
              </div>
            )}

            {/* Étape 3 : Flottaison */}
            {fb2?.ok && (
              <div className="space-y-2 pt-2 border-t border-[var(--line)]">
                <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                  <span>Posé sur l'eau, cet objet plein :</span>
                  <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => handleCheckFlotte('flotte')}>
                    Flotte
                  </button>
                  <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => handleCheckFlotte('coule')}>
                    Coule
                  </button>
                </div>
                {fb3 && (
                  <p className={`text-sm font-bold flex items-center gap-1 ${fb3.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}`}>
                    {fb3.ok ? <Check size={16} /> : <X size={16} />} {fb3.text}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Victoire mission */}
      {found && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Objet mystère démasqué : {MATS[cur.mat].art} ! Mission accomplie (+50 XP).</span>
        </div>
      )}

      {/* Tableau de référence */}
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer font-bold text-[var(--lab)]">
          Tableau des masses volumiques de référence
        </summary>
        <div className="table-wrap mt-2">
          <table className="sym-table">
            <thead>
              <tr>
                <th>Matériau</th>
                <th className="num">Masse volumique ρ</th>
                <th className="num">Densité d</th>
              </tr>
            </thead>
            <tbody>
              {keys.map(k => (
                <tr key={k}>
                  <td>{MATS[k].name}</td>
                  <td className="num">{fr(MATS[k].rho, 2)} g/cm³</td>
                  <td className="num">{fr(MATS[k].rho, 2)}</td>
                </tr>
              ))}
              <tr>
                <td>Eau pure</td>
                <td className="num">1,00 g/cm³</td>
                <td className="num">1,00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
