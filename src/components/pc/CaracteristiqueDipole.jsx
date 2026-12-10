'use client';
// Visualisation 3e (P6) : caractéristique U = f(I) d'un conducteur ohmique ou d'une lampe.
// L'élève règle la tension, place lui-même les points, puis compare avec une droite passant
// par l'origine. Calculs : modèle du laboratoire virtuel (src/lab-engine/models/circuit),
// résistances réelles dans la tolérance de 5 %, lampe « 6 V ; 0,3 A » à résistance variable.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { intensiteLampe, resistanceReelle } from '@/lab-engine/models/circuit/modele';
import { droiteOrigine } from '@/lab-engine/core/graphes';
import { decimalesPour, nombreFr } from '@/lab-engine/core/unites';
import '@/components/svt/svt.css';
import './pc.css';

const DIPOLES = {
  R47: { nom: 'Conducteur ohmique 47 Ω', type: 'R', R: 47, Umax: 6 },
  R100: { nom: 'Conducteur ohmique 100 Ω', type: 'R', R: 100, Umax: 12 },
  R220: { nom: 'Conducteur ohmique 220 Ω', type: 'R', R: 220, Umax: 12 },
  L6: { nom: 'Lampe « 6 V ; 0,3 A »', type: 'L', Umax: 7 },
};
const intensite = (d, U) => (d.type === 'R' ? U / resistanceReelle(d.R) : intensiteLampe(U));
const W = 340;
const H = 230;
const G = { l: 46, r: 14, t: 14, b: 36 };

export default function CaracteristiqueDipole({ dipoles = ['R100', 'R220', 'L6'] }) {
  const monte = useMonte();
  const liste = dipoles.filter((d) => DIPOLES[d]);
  const [id, setId] = useState(liste[0]);
  const [U, setU] = useState(0);
  const [points, setPoints] = useState({});
  const [droite, setDroite] = useState(false);
  const d = DIPOLES[id];
  const I = intensite(d, U);
  const pts = points[id] ?? [];
  const Imax = Math.max(0.06, ...Object.entries(points).flatMap(([k, p]) => p.map((x) => x.I)), intensite(d, d.Umax)) * 1.1 * 1000;
  const X = (mA) => G.l + ((W - G.l - G.r) * mA) / Imax;
  const Y = (v) => H - G.b - ((H - G.b - G.t) * v) / 13;
  const ajustement = pts.length >= 2 ? droiteOrigine(pts.map((p) => ({ x: p.I, y: p.U }))) : null;
  const choisir = (k) => {
    setId(k);
    setU(Math.min(U, DIPOLES[k].Umax));
    setDroite(false);
  };
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <div className="geo-options" role="group" aria-label="Dipôle étudié">
        {liste.map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={k === id} onClick={() => choisir(k)}>
            {DIPOLES[k].nom}
          </button>
        ))}
      </div>
      <div className="svt-paillasse">
        <label className="pc-pas">
          Tension U aux bornes du dipôle : <strong>{nombreFr(U, 1)} V</strong>
          <input type="range" min={0} max={d.Umax} step={0.5} value={U} onChange={(e) => setU(Number(e.target.value))} aria-label="Tension U en volts" />
        </label>
        <p className="svt-bilan" aria-live="polite">
          Intensité mesurée : <strong>I = {nombreFr(I * 1000, decimalesPour(I * 1000, 3))} mA</strong>
          {I > 0 ? ` · U ÷ I = ${nombreFr(U / I, 0)} Ω` : ''}
        </p>
        <div className="geo-options">
          <button type="button" className="chip" onClick={() => setPoints({ ...points, [id]: [...pts.filter((p) => p.U !== U), { U, I }].sort((a, b) => a.U - b.U) })}>
            Placer le point ({nombreFr(I * 1000, 1)} mA ; {nombreFr(U, 1)} V)
          </button>
          <button type="button" className="chip" disabled={pts.length < 2} onClick={() => setDroite(!droite)}>
            {droite ? 'Masquer la droite' : 'Tracer la droite qui passe par l’origine'}
          </button>
          <button type="button" className="chip" disabled={!pts.length} onClick={() => setPoints({ ...points, [id]: [] })}>
            Effacer les points
          </button>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Caractéristique U = f(I) : ${pts.length} point(s) placé(s)`} style={{ width: '100%', maxWidth: 520, height: 'auto' }}>
          <rect x={G.l} y={G.t} width={W - G.l - G.r} height={H - G.t - G.b} fill="#fff" stroke="#c9d5e6" />
          {[0, 2, 4, 6, 8, 10, 12].map((v) => (
            <g key={v}>
              <line x1={G.l} x2={W - G.r} y1={Y(v)} y2={Y(v)} stroke="#e3e8ef" />
              <text x={G.l - 6} y={Y(v) + 4} textAnchor="end" className="pc-txt-petit">
                {v}
              </text>
            </g>
          ))}
          {[0.25, 0.5, 0.75, 1].map((k) => (
            <text key={k} x={X(k * Imax)} y={H - G.b + 14} textAnchor="middle" className="pc-txt-petit">
              {nombreFr(k * Imax, 0)}
            </text>
          ))}
          <text x={W - G.r} y={H - 6} textAnchor="end" className="pc-txt">
            I (mA)
          </text>
          <text x={G.l + 4} y={G.t + 12} className="pc-txt">
            U (V)
          </text>
          {droite && ajustement && <line x1={X(0)} y1={Y(0)} x2={X(Imax)} y2={Y((ajustement.a * Imax) / 1000)} stroke="#e8740c" strokeWidth={2} strokeDasharray="6 4" />}
          {pts.length > 1 && <polyline points={pts.map((p) => `${X(p.I * 1000)},${Y(p.U)}`).join(' ')} fill="none" stroke="#1553c1" strokeOpacity={0.35} />}
          {pts.map((p) => (
            <circle key={p.U} cx={X(p.I * 1000)} cy={Y(p.U)} r={4.5} fill="#1553c1" />
          ))}
          <circle cx={X(I * 1000)} cy={Y(U)} r={6} fill="none" stroke="#f5b000" strokeWidth={2.5} />
        </svg>
        {droite && ajustement && (
          <p className="svt-bilan">
            Coefficient directeur de la droite : {nombreFr(ajustement.a, 0)} Ω.{' '}
            {d.type === 'R'
              ? 'Les points sont sur cette droite : U est proportionnelle à I.'
              : 'Les points s’écartent de la droite : le rapport U ÷ I change, la lampe n’est pas un conducteur ohmique.'}
          </p>
        )}
      </div>
      <p className="svt-note">
        Modèle simplifié : résistances dans leur tolérance de 5 %, lampe 6 V au filament qui chauffe (modèle empirique). Pour monter le circuit et lire les appareils toi-même, ouvre l’expérience du laboratoire virtuel.
      </p>
    </div>
  );
}
