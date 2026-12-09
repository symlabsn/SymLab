'use client';
// Matériel virtuel : deux expériences sur le sol.
// - Sédimentation : un échantillon de sol agité dans une éprouvette d'eau, observé à
//   plusieurs moments ; les grains se déposent du plus gros au plus fin (loi de Stokes).
// - Perméabilité : 100 mL d'eau versés sur trois sols dans des entonnoirs ; on lit le
//   volume recueilli au fil des minutes.
// Modèle : src/lib/svt/sol.js (compositions et valeurs indicatives).
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { FRACTIONS_SOL, PERMEABILITE, REPERES_SEDIMENTATION, SOLS, sedimentation, volumeRecueilli, volumeRetenu } from '@/lib/svt/sol';
import { ecrireFr } from '@/lib/maths/nombres';
import './svt.css';

function Eprouvette({ sol, t }) {
  const r = sedimentation(sol, t);
  const H = 110; // hauteur (px) des dépôts quand tout le sol s'est déposé
  const bas = 230;
  let y = bas;
  const couches = r.couches.map((c) => {
    const h = (c.part / 100) * H;
    y -= h;
    return { ...c, y, h };
  });
  const trouble = Math.min(0.85, r.suspension / 50);
  return (
    <svg className="svt-schema" viewBox="0 0 200 260" role="img" aria-label={`Éprouvette, ${SOLS[sol].nom.toLowerCase()} : ${r.couches.length ? `dépôts du fond vers le haut : ${r.couches.map((c) => c.nom.toLowerCase()).join(', ')}` : 'rien n’est encore déposé'} ; eau ${r.eau}${r.flottants ? ', débris végétaux qui flottent' : ''}`}>
      <rect x={60} y={20} width={80} height={212} rx={6} fill="#eaf4fb" stroke="#5b6472" strokeWidth={2} />
      <rect x={62} y={40} width={76} height={bas - 40} fill="#9c6b4e" opacity={trouble} />
      {couches.map((c) => (
        <rect key={c.id} x={62} y={c.y} width={76} height={c.h} fill={c.couleur} />
      ))}
      {r.flottants
        ? Array.from({ length: Math.min(8, r.flottants) }, (_, i) => <rect key={i} x={66 + i * 9} y={38 + (i % 2) * 3} width={7} height={2.5} rx={1} fill="#4f6b2c" />)
        : null}
      {couches.map((c) => (
        <text key={c.id} x={146} y={c.y + c.h / 2 + 4} className="svt-txt">
          {c.nom}
        </text>
      ))}
      {r.flottants ? (
        <text x={146} y={44} className="svt-txt">
          débris
        </text>
      ) : null}
    </svg>
  );
}

function Sedimentation({ sols }) {
  const [sol, setSol] = useState(sols[0]);
  const [k, setK] = useState(0);
  const repere = REPERES_SEDIMENTATION[k];
  const r = sedimentation(sol, repere.t);
  return (
    <div className="svt-paillasse">
      <Eprouvette sol={sol} t={repere.t} />
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Échantillon de sol">
          {sols.map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={sol === s} onClick={() => setSol(s)}>
              {SOLS[s].nom}
            </button>
          ))}
        </div>
        <div className="geo-options" role="group" aria-label="Moment de l’observation">
          {REPERES_SEDIMENTATION.map((x, i) => (
            <button key={x.t} type="button" className="chip" aria-pressed={k === i} onClick={() => setK(i)}>
              {x.nom}
            </button>
          ))}
        </div>
        <p className="svt-bilan" data-ok={r.eau === 'claire' ? 'oui' : 'non'} aria-live="polite">
          {repere.nom} : {r.couches.length ? `déposés au fond, du bas vers le haut : ${r.couches.map((c) => c.nom.toLowerCase()).join(', ')}` : 'rien n’est encore déposé'}. Eau {r.eau}
          {r.suspension ? ` (${r.suspension} % du sol encore en suspension)` : ''}.
        </p>
        <ul className="svt-etapes">
          {FRACTIONS_SOL.map((f) => (
            <li key={f.id}>
              {f.nom} : {SOLS[sol].composition[f.id]} % de l’échantillon
            </li>
          ))}
          <li>Débris végétaux et humus : {SOLS[sol].composition.organique} %</li>
        </ul>
        <p className="svt-note">Composition d’exemple, pas une analyse. Les plus gros grains tombent en premier ; les argiles, très fines, restent plus d’un jour en suspension.</p>
      </div>
    </div>
  );
}

const MINUTES = [0, 1, 2, 5, 10, 20, 30];

function Permeabilite({ sols }) {
  const [k, setK] = useState(0);
  const t = MINUTES[k];
  return (
    <div className="svt">
      <label className="svt-reglages" style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>
        Temps depuis qu’on a versé l’eau : {t} min
        <input className="svt-curseur" type="range" min={0} max={MINUTES.length - 1} value={k} onChange={(e) => setK(Number(e.target.value))} aria-valuetext={`${t} minutes`} />
      </label>
      <div className="svt-pots">
        {sols.map((s) => {
          const v = volumeRecueilli(s, t);
          return (
            <section key={s} className="svt-pot" aria-label={PERMEABILITE[s].nom}>
              <b>{PERMEABILITE[s].nom}</b>
              <svg viewBox="0 0 150 200" role="img" aria-label={`${PERMEABILITE[s].nom} : ${ecrireFr(v)} mL recueillis après ${t} min`}>
                <path d="M30 20 H120 L82 80 V100 H68 V80 Z" fill={s === 'sableux' ? '#e2c48a' : s === 'argileux' ? '#a8735a' : '#6b4f35'} stroke="#5b6472" strokeWidth={2} />
                <rect x={50} y={110} width={50} height={84} rx={4} fill="#fff" stroke="#5b6472" strokeWidth={2} />
                <rect x={52} y={192 - (v / 100) * 80} width={46} height={(v / 100) * 80} fill="#8ec3ea" />
                {[25, 50, 75].map((g) => (
                  <line key={g} x1={88} x2={98} y1={192 - (g / 100) * 80} y2={192 - (g / 100) * 80} stroke="#5b6472" />
                ))}
                {t > 0 && v < 100 - PERMEABILITE[s].retenue - 0.5 ? <circle cx={75} cy={106} r={2.5} fill="#8ec3ea" /> : null}
              </svg>
              <p className="svt-note">
                Recueilli : <b>{ecrireFr(v)} mL</b> ; encore dans le sol : {ecrireFr(volumeRetenu(s, t))} mL
              </p>
            </section>
          );
        })}
      </div>
      <p className="svt-note">100 mL d’eau versés sur 100 g de sol sec. Valeurs indicatives qui respectent le classement observé en classe : refais l’expérience avec de vrais sols et note tes propres mesures.</p>
    </div>
  );
}

export default function SolLabo({ mode = 'sedimentation', sols = null }) {
  const monte = useMonte();
  const liste = (sols || (mode === 'permeabilite' ? ['sableux', 'jardin', 'argileux'] : ['jardin', 'sableux', 'argileux'])).filter((s) => (mode === 'permeabilite' ? PERMEABILITE[s] : SOLS[s]));
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'permeabilite' ? <Permeabilite sols={liste} /> : <Sedimentation sols={liste} />}
    </div>
  );
}
