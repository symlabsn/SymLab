'use client';
// Statistique (4e) : tableau des effectifs, fréquences en pourcentage, effectifs cumulés,
// mode et moyenne, diagramme en bâtons ou diagramme circulaire (angle = 360° × n ÷ N).
// Les effectifs se modifient et tout se recalcule. Les séries par défaut sont fictives.
// Calculs : src/lib/maths/statistique.js.
import { useState } from 'react';
import { angles, effectifTotal, effectifsCumules, frequences, modes, moyenne, secteurs } from '@/lib/maths/statistique';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const SERIES = {
  notes: {
    titre: 'Notes sur 20 d’un devoir (classe fictive)',
    caractere: 'quantitatif',
    modalites: [6, 8, 10, 12, 14, 16],
    effectifs: [2, 4, 7, 6, 4, 2],
  },
  transport: {
    titre: 'Moyen de transport pour venir au collège (classe fictive)',
    caractere: 'qualitatif',
    modalites: ['À pied', 'Vélo', 'Car', 'Taxi', 'Moto'],
    effectifs: [14, 3, 8, 4, 1],
  },
};

const TEINTES = ['var(--lab-soft)', 'var(--ok-soft)', 'var(--sun-soft)', 'var(--bad-soft)', 'var(--surface-2)', 'var(--lab)', 'var(--ok)', 'var(--sun)'];
const ecrire = (m) => (typeof m === 'number' ? ecrireFr(m) : m);
// « = » si la valeur arrondie est exacte, « ≈ » sinon.
const egal = (x, d = 1) => (Math.abs(x - Math.round(x * 10 ** d) / 10 ** d) < 1e-9 ? '=' : '≈');

function Batons({ modalites, effectifs }) {
  const W = 380;
  const H = 220;
  const M = { g: 36, b: 40, h: 14, d: 10 };
  const max = Math.max(1, ...effectifs);
  const pasY = max > 20 ? 5 : max > 10 ? 2 : 1;
  const haut = Math.ceil(max / pasY) * pasY;
  const L = W - M.g - M.d;
  const X = (i) => M.g + ((i + 0.5) / modalites.length) * L;
  const Y = (n) => H - M.b - (n / haut) * (H - M.b - M.h);
  const graduations = Array.from({ length: haut / pasY + 1 }, (_, k) => k * pasY);
  return (
    <svg className="nb-stat-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Diagramme en bâtons : ${modalites.map((m, i) => `${ecrire(m)} : ${effectifs[i]}`).join(' ; ')}`}>
      {graduations.map((n) => (
        <g key={n}>
          <line x1={M.g} y1={Y(n)} x2={W - M.d} y2={Y(n)} className="nb-repere-grille" />
          <text x={M.g - 6} y={Y(n)} textAnchor="end" dominantBaseline="central" className="nb-int-grad">
            {n}
          </text>
        </g>
      ))}
      <line x1={M.g} y1={Y(0)} x2={W - M.d} y2={Y(0)} className="nb-int-axe" />
      <line x1={M.g} y1={Y(0)} x2={M.g} y2={M.h - 4} className="nb-int-axe" />
      {modalites.map((m, i) => (
        <g key={i}>
          <line x1={X(i)} y1={Y(0)} x2={X(i)} y2={Y(effectifs[i])} className="nb-stat-baton" />
          <text x={X(i)} y={Y(effectifs[i]) - 6} textAnchor="middle" className="nb-stat-val">
            {effectifs[i]}
          </text>
          <text x={X(i)} y={H - M.b + 16} textAnchor="middle" className="nb-int-grad">
            {ecrire(m)}
          </text>
        </g>
      ))}
      <text x={M.g - 30} y={8} className="nb-int-grad">
        effectif
      </text>
    </svg>
  );
}

function Circulaire({ modalites, effectifs }) {
  const W = 380;
  const H = 240;
  const [cx, cy, r] = [112, 120, 100];
  const s = secteurs(effectifs);
  const a = angles(effectifs);
  const point = (deg, rr = r) => [cx + rr * Math.sin((deg * Math.PI) / 180), cy - rr * Math.cos((deg * Math.PI) / 180)];
  return (
    <svg className="nb-stat-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Diagramme circulaire : ${modalites.map((m, i) => `${ecrire(m)} : ${ecrireFr(a[i])}°`).join(' ; ')}`}>
      {s.map((x, i) => {
        if (x.fin - x.debut <= 0) return null;
        const teinte = TEINTES[i % TEINTES.length];
        if (x.fin - x.debut >= 359.999) return <circle key={i} cx={cx} cy={cy} r={r} style={{ fill: teinte }} className="nb-stat-secteur" />;
        const [x1, y1] = point(x.debut);
        const [x2, y2] = point(x.fin);
        const grand = x.fin - x.debut > 180 ? 1 : 0;
        return <path key={i} d={`M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${grand} 1 ${x2} ${y2} Z`} style={{ fill: teinte }} className="nb-stat-secteur" />;
      })}
      {s.map((x, i) => {
        if (x.fin - x.debut < 40) return null;
        const [tx, ty] = point((x.debut + x.fin) / 2, r * 0.62);
        return (
          <text key={i} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" className="nb-stat-val">
            {ecrireFr(a[i])}°
          </text>
        );
      })}
      {modalites.map((m, i) => (
        <g key={i} transform={`translate(${cx + r + 30} ${24 + i * 24})`}>
          <rect width={14} height={14} y={-7} rx={3} style={{ fill: TEINTES[i % TEINTES.length] }} className="nb-stat-secteur" />
          <text x={20} dominantBaseline="central" className="nb-stat-leg">
            {ecrire(m)} : {ecrireFr(a[i])}°
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Statistique({ serie = 'notes', titre, caractere, modalites: m0, effectifs: e0, graphique = 'batons', modifiable = true }) {
  const monte = useMonte();
  const base = SERIES[serie] || SERIES.notes;
  const modalites = m0 || base.modalites;
  const nature = caractere || (m0 ? (m0.every((x) => typeof x === 'number') ? 'quantitatif' : 'qualitatif') : base.caractere);
  const [effectifs, setEffectifs] = useState(() => (e0 && e0.length === modalites.length ? e0 : base.effectifs).slice());
  const [vue, setVue] = useState(graphique === 'circulaire' ? 'circulaire' : 'batons');
  const N = effectifTotal(effectifs);
  const f = frequences(effectifs);
  const cumul = effectifsCumules(effectifs);
  const ang = angles(effectifs);
  const lesModes = modes(modalites, effectifs);
  const quanti = nature === 'quantitatif';
  const moy = quanti && N ? moyenne(modalites, effectifs) : null;
  const changer = (i, t) => {
    const n = Math.max(0, Math.min(99, Number(String(t).replace(/\D/g, '').slice(0, 2)) || 0));
    setEffectifs((e) => e.map((x, j) => (j === i ? n : x)));
  };

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      <p className="nb-phrase">
        <b>{titre || base.titre}</b> : caractère {quanti ? 'quantitatif' : 'qualitatif'}, effectif total N = {N}.
      </p>
      <div className="nb-cadre">
        <table className="nb-tableau nb-stat-tableau">
          <thead>
            <tr>
              <th scope="col">{quanti ? 'Valeur' : 'Modalité'}</th>
              <th scope="col">Effectif</th>
              <th scope="col">Fréquence (%)</th>
              {quanti ? <th scope="col">Effectif cumulé</th> : null}
              <th scope="col">Angle (°)</th>
            </tr>
          </thead>
          <tbody>
            {modalites.map((m, i) => (
              <tr key={i}>
                <th scope="row">{ecrire(m)}</th>
                <td>
                  {modifiable ? (
                    <input className="input-sym" inputMode="numeric" value={effectifs[i]} aria-label={`Effectif de ${ecrire(m)}`} onChange={(e) => changer(i, e.target.value)} />
                  ) : (
                    effectifs[i]
                  )}
                </td>
                <td>{ecrireFr(f[i])}</td>
                {quanti ? <td>{cumul[i]}</td> : null}
                <td>{ecrireFr(ang[i])}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">Total</th>
              <td>{N}</td>
              <td>100</td>
              {quanti ? <td /> : null}
              <td>360</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="geo-options" role="group" aria-label="Diagramme">
        <button type="button" className="chip" aria-pressed={vue === 'batons'} onClick={() => setVue('batons')}>
          Diagramme en bâtons
        </button>
        <button type="button" className="chip" aria-pressed={vue === 'circulaire'} onClick={() => setVue('circulaire')}>
          Diagramme circulaire
        </button>
      </div>
      {N ? vue === 'batons' ? <Batons modalites={modalites} effectifs={effectifs} /> : <Circulaire modalites={modalites} effectifs={effectifs} /> : null}
      {N ? (
        <ul className="nb-legende" aria-live="polite">
          <li>
            Fréquence d’une modalité = effectif ÷ effectif total × 100. Par exemple : {effectifs[0]} ÷ {N} × 100 {egal((100 * effectifs[0]) / N)} {ecrireFr(f[0])} %.
          </li>
          <li>
            Angle du secteur = 360° × effectif ÷ effectif total. Par exemple : 360 × {effectifs[0]} ÷ {N} {egal((360 * effectifs[0]) / N)} {ecrireFr(ang[0])}°.
          </li>
          <li>
            Mode : {lesModes.map(ecrire).join(' et ')} (la modalité de plus grand effectif{lesModes.length > 1 ? ' ; ici il y en a plusieurs' : ''}).
          </li>
          {quanti ? (
            <li>
              <span>
                Moyenne = ({modalites.map((m, i) => `${effectifs[i]} × ${ecrire(m)}`).join(' + ')}) ÷ {N} {egal(modalites.reduce((t, m, i) => t + m * effectifs[i], 0) / N, 2)} <b>{ecrireFr(moy)}</b>.
              </span>
            </li>
          ) : null}
        </ul>
      ) : (
        <p className="nb-erreur" role="alert">
          L’effectif total est nul : écris au moins un effectif.
        </p>
      )}
    </div>
  );
}
