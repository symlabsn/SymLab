'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, Plus, Power } from 'lucide-react';
import { OHM_DIPOLES } from '../investigations';
import { fmt } from '../stats';
import { ChipGroup, Flash, Lcd, Slider, gauss, useFlash } from './parts';

// Valeurs réelles des composants : proches des valeurs du fabricant, jamais exactes.
const ACTUAL = { R1: 101.3, R2: 218.4, R3: 466.8 };
const X_VALUES = [150, 330, 680];
const CALIBERS = [
  { id: '2A', label: '2 A', max: 2, ra: 0.1, unit: 'A', dec: 3 },
  { id: '200mA', label: '200 mA', max: 0.2, ra: 1, unit: 'mA', dec: 1 },
  { id: '20mA', label: '20 mA', max: 0.02, ra: 10, unit: 'mA', dec: 2 },
];
const SHORT = { R1: 'R₁', R2: 'R₂', R3: 'R₃', X: 'X' };
const LAMP_MAX = 7.2; // V : au-delà, le filament de la lampe 6 V casse

/** Intensité (A) dans le filament de la lampe sous la tension U (V). */
const lampI = (U) => (U <= 0 ? 0 : 0.3 * (U / 6) ** 0.55);

function solve({ dipole, UG, closed, burnt, ra, xR }) {
  if (!closed || UG <= 0 || (dipole === 'lampe' && burnt)) return { U: 0, I: 0 };
  if (dipole === 'lampe') {
    let U = UG;
    let I = 0;
    for (let k = 0; k < 40; k += 1) {
      I = lampI(U);
      U = 0.5 * U + 0.5 * (UG - I * ra);
    }
    return { U, I };
  }
  const R = dipole === 'X' ? xR * 1.008 : ACTUAL[dipole];
  const I = UG / (R + ra);
  return { U: UG - I * ra, I };
}

function Schematic({ dipole, closed, I, U, burnt, onToggle }) {
  const lamp = dipole === 'lampe';
  const glow = lamp && !burnt ? Math.min(1, (U * I) / 1.8) : 0;
  const flow = closed && I > 1e-6;
  const dur = flow ? Math.max(0.35, Math.min(4, 0.012 / I)) : 0;
  return (
    <svg viewBox="0 0 340 210" role="img" aria-label={`Circuit : générateur, interrupteur ${closed ? 'fermé' : 'ouvert'}, ampèremètre, ${OHM_DIPOLES.find((d) => d.id === dipole)?.label}, voltmètre en dérivation`}>
      {/* Fils */}
      <path d="M40,150 V40 H120" className={`labo-sv-wire ${flow ? 'on' : ''}`} style={{ animationDuration: `${dur}s` }} />
      <path d="M160,40 H190" className={`labo-sv-wire ${flow ? 'on' : ''}`} style={{ animationDuration: `${dur}s` }} />
      <path d="M230,40 H260 V80" className={`labo-sv-wire ${flow ? 'on' : ''}`} style={{ animationDuration: `${dur}s` }} />
      <path d="M260,130 V170 H40 V150" className={`labo-sv-wire ${flow ? 'on' : ''}`} style={{ animationDuration: `${dur}s` }} />
      {/* Voltmètre en dérivation */}
      <path d="M260,62 H312 V86" className="labo-sv-wire thin" />
      <path d="M312,124 V150 H260" className="labo-sv-wire thin" />
      <circle cx="312" cy="105" r="18" className="labo-sv-meter" />
      <text x="312" y="105" dy="0.35em" textAnchor="middle" className="labo-sv-meter-t">V</text>
      {/* Générateur */}
      <circle cx="40" cy="105" r="22" className="labo-sv-meter" />
      <text x="40" y="105" dy="0.35em" textAnchor="middle" className="labo-sv-meter-t">G</text>
      <text x="58" y="72" className="labo-sv-small">+</text>
      <text x="58" y="146" className="labo-sv-small">−</text>
      {/* Interrupteur (cliquable) */}
      {/* Interrupteur cliquable au doigt ; au clavier et au lecteur d'écran, c'est le bouton sous le schéma. */}
      <g className="labo-sv-switch" aria-hidden="true" onClick={onToggle}>
        <rect x="112" y="18" width="56" height="44" fill="transparent" />
        <circle cx="122" cy="40" r="3" className="labo-sv-node" />
        <circle cx="158" cy="40" r="3" className="labo-sv-node" />
        <line x1="122" y1="40" x2={closed ? 158 : 152} y2={closed ? 40 : 22} className="labo-sv-lever" />
      </g>
      {/* Ampèremètre */}
      <circle cx="210" cy="40" r="18" className="labo-sv-meter" />
      <text x="210" y="40" dy="0.35em" textAnchor="middle" className="labo-sv-meter-t">A</text>
      {/* Dipôle */}
      {lamp ? (
        <g>
          <circle cx="260" cy="105" r="22" className="labo-sv-glow" style={{ opacity: glow }} />
          <circle cx="260" cy="105" r="15" className="labo-sv-dipole" />
          <path d={burnt ? 'M251,96 L257,103 M263,107 L269,114 M269,96 L263,103 M257,107 L251,114' : 'M249,94 L271,116 M271,94 L249,116'} className="labo-sv-cross" />
          <path d="M260,80 V90 M260,120 V130" className="labo-sv-wire" />
        </g>
      ) : (
        <g>
          <rect x="249" y="80" width="22" height="50" rx="3" className="labo-sv-dipole" />
          <text x="260" y="105" dy="0.35em" textAnchor="middle" className="labo-sv-small">{SHORT[dipole]}</text>
        </g>
      )}
      <text x="120" y="80" className="labo-sv-label">{closed ? 'interrupteur fermé' : 'interrupteur ouvert'}</text>
    </svg>
  );
}

export default function OhmBench({ onRecord, bench, setBench }) {
  const [dipole, setDipole] = useState('R1');
  const [UG, setUG] = useState(3);
  const [closed, setClosed] = useState(false);
  const [cal, setCal] = useState('2A');
  const [burnt, setBurnt] = useState(false);
  const [noise, setNoise] = useState({ u: 0, i: 0 });
  const [msg, flash] = useFlash();
  const xR = bench.xR || X_VALUES[0];

  // La résistance inconnue est tirée au sort une fois pour toutes.
  useEffect(() => {
    if (!bench.xR) setBench({ xR: X_VALUES[Math.floor(Math.random() * X_VALUES.length)] });
  }, [bench.xR, setBench]);

  // Le dernier chiffre des appareils « bouge » légèrement, comme en vrai.
  useEffect(() => {
    if (!closed) return undefined;
    const id = window.setInterval(() => setNoise({ u: gauss(0.6), i: gauss(0.6) }), 900);
    return () => window.clearInterval(id);
  }, [closed]);

  const caliber = CALIBERS.find((c) => c.id === cal);
  const { U, I } = solve({ dipole, UG, closed, burnt, ra: caliber.ra, xR });

  // La lampe grille si on dépasse nettement sa tension nominale.
  useEffect(() => {
    if (dipole === 'lampe' && closed && !burnt && U > LAMP_MAX) setBurnt(true);
  }, [dipole, closed, burnt, U]);

  const uStep = 0.01;
  const uShown = closed ? Math.max(0, Math.round((U + noise.u * uStep * 0.8) / uStep) * uStep) : 0;
  const over = I > caliber.max * 1.0;
  const iRes = caliber.unit === 'A' ? 0.001 : caliber.dec === 1 ? 0.1 : 0.01; // dans l'unité affichée
  const iUnitVal = caliber.unit === 'A' ? I : I * 1000;
  const iShown = closed ? Math.max(0, Math.round((iUnitVal + noise.i * iRes * 0.8) / iRes) * iRes) : 0;
  const iText = over ? 'OL' : fmt(iShown, caliber.dec);
  const P = U * I;
  const hot = dipole !== 'lampe' && closed && P > 0.5;

  const record = () => {
    if (!closed) {
      flash('Ferme d’abord l’interrupteur pour faire passer le courant.', 'bad');
      return;
    }
    if (over) {
      flash('L’ampèremètre affiche OL (surcharge) : choisis un calibre plus grand.', 'bad');
      return;
    }
    const ImA = caliber.unit === 'A' ? iShown * 1000 : iShown;
    onRecord({ dipole, UG, U: Number(uShown.toFixed(2)), I: Number(ImA.toFixed(caliber.unit === 'A' ? 0 : caliber.dec)), cal });
    flash(`Mesure notée : ${OHM_DIPOLES.find((d) => d.id === dipole).label}, U = ${fmt(uShown, 2)} V, I = ${fmt(ImA, caliber.unit === 'A' ? 0 : caliber.dec)} mA.`);
  };

  return (
    <div className="labo-bench labo-stack">
      <div className="labo-bench-grid">
        <figure className="labo-scene">
          <Schematic dipole={dipole} closed={closed} I={I} U={U} burnt={burnt} onToggle={() => setClosed((c) => !c)} />
          <div className="labo-lcds">
            <Lcd label="Voltmètre · calibre 20 V" value={fmt(uShown, 2)} unit="V" off={!closed} />
            <Lcd label={`Ampèremètre · calibre ${caliber.label}`} value={iText} unit={over ? '' : caliber.unit} off={!closed} />
          </div>
        </figure>

        <div className="labo-stack-sm">
          <ChipGroup
            label="Dipôle étudié"
            options={OHM_DIPOLES.map((d) => ({ id: d.id, label: d.label.replace('Résistance ', '') }))}
            value={dipole}
            onChange={(v) => {
              setDipole(v);
              setClosed(false);
            }}
          />
          <Slider label="Tension du générateur" value={UG} min={0} max={12} step={0.1} decimals={1} unit="V" onChange={setUG} />
          <div className="labo-field">
            <span className="labo-field-label">Calibre de l’ampèremètre</span>
            <div className="seg" role="group" aria-label="Calibre de l’ampèremètre">
              {CALIBERS.map((c) => (
                <button key={c.id} type="button" aria-pressed={cal === c.id} onClick={() => setCal(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className={`btn-sym ${closed ? 'btn-sym-ghost' : 'btn-sym-sun'}`} onClick={() => setClosed((c) => !c)}>
            <Power size={16} /> {closed ? 'Ouvrir l’interrupteur' : 'Fermer l’interrupteur'}
          </button>
          {hot && (
            <p className="labo-warn" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>
                La résistance chauffe : P = U × I ≈ {fmt(P, 2)} W, plus que les 0,5 W qu’elle supporte. Ouvre l’interrupteur
                entre deux mesures.
              </span>
            </p>
          )}
          {burnt && dipole === 'lampe' && (
            <div className="labo-warn" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>
                La lampe a grillé : c’est une lampe 6 V, et tu l’as soumise à plus de 7 V.{' '}
                <button
                  type="button"
                  className="labo-link-btn"
                  onClick={() => {
                    setBurnt(false);
                    setClosed(false);
                    setUG(Math.min(UG, 6));
                  }}
                >
                  Remplacer la lampe
                </button>
              </span>
            </div>
          )}
          <p className="labo-note">
            Commence avec le plus grand calibre, puis descends si la valeur affichée est petite : tu gagnes des chiffres.
          </p>
        </div>
      </div>

      <div className="labo-stack-xs">
        <button type="button" className="btn-sym btn-sym-primary labo-record" onClick={record}>
          <Plus size={16} /> Noter U et I dans mon tableau
        </button>
        <Flash msg={msg} />
      </div>
    </div>
  );
}
