'use client';
// Série regroupée en classes (3e) : tableau (centres, effectifs cumulés), histogramme et
// polygone des effectifs, ou polygone des effectifs cumulés avec la médiane et les quartiles.
// Les effectifs se modifient. Séries fictives. Calculs : src/lib/maths/classes.js.
import { useState } from 'react';
import { centre, classesModales, cumulesCroissants, cumulesDecroissants, hauteurs, mediane, moyenneClasses, quartile, total } from '@/lib/maths/classes';
import { valeurFr } from '@/lib/maths/droites';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const W = 420;
const H = 250;
const M = { g: 40, d: 14, h: 16, b: 34 };
const nom = ([a, b]) => `[${ecrireFr(a)} ; ${ecrireFr(b)}[`;

function Axes({ classes, haut, pas, children, label }) {
  const min = classes[0][0];
  const max = classes[classes.length - 1][1];
  const X = (x) => M.g + ((x - min) / (max - min)) * (W - M.g - M.d);
  const Y = (n) => H - M.b - (n / haut) * (H - M.b - M.h);
  const bornes = [min, ...classes.map((c) => c[1])];
  return (
    <svg className="nb-stat-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {Array.from({ length: Math.floor(haut / pas) + 1 }, (_, k) => k * pas).map((n) => (
        <g key={n}>
          <line x1={M.g} y1={Y(n)} x2={W - M.d} y2={Y(n)} className="nb-repere-grille" />
          <text x={M.g - 6} y={Y(n)} textAnchor="end" dominantBaseline="central" className="nb-int-grad">
            {n}
          </text>
        </g>
      ))}
      {children(X, Y)}
      <line x1={M.g} y1={Y(0)} x2={W - M.d} y2={Y(0)} className="nb-int-axe" />
      <line x1={M.g} y1={Y(0)} x2={M.g} y2={M.h - 6} className="nb-int-axe" />
      {bornes.map((b) => (
        <text key={b} x={X(b)} y={H - M.b + 16} textAnchor="middle" className="nb-int-grad">
          {ecrireFr(b)}
        </text>
      ))}
    </svg>
  );
}

const echelle = (max) => {
  const pas = max > 60 ? 20 : max > 30 ? 10 : max > 12 ? 5 : max > 6 ? 2 : 1;
  return [Math.max(pas, Math.ceil(max / pas) * pas), pas];
};

export default function Histogramme({
  titre = 'Durée du trajet de 40 élèves (minutes, série fictive)',
  classes = [[0, 10], [10, 20], [20, 30], [30, 40], [40, 50]],
  effectifs: e0 = [6, 12, 10, 8, 4],
  vue: v0 = 'histogramme',
  modifiable = true,
  quartiles = true,
}) {
  const monte = useMonte();
  const [eff, setEff] = useState(e0);
  const [vue, setVue] = useState(v0);
  const [polygone, setPolygone] = useState(false);
  const N = total(eff);
  const cc = cumulesCroissants(eff);
  const cd = cumulesDecroissants(eff);
  const h = hauteurs(classes, eff);
  const modales = classesModales(classes, eff);
  const me = mediane(classes, eff);
  const q = quartiles ? [1, 3].map((k) => quartile(classes, eff, k)) : [];
  const changer = (i, t) => {
    const n = Math.max(0, Math.min(99, Number(String(t).replace(/\D/g, '').slice(0, 2)) || 0));
    setEff((l) => l.map((x, j) => (j === i ? n : x)));
  };
  const [haut, pas] = echelle(vue === 'histogramme' ? Math.max(1, ...h) : Math.max(1, N));

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      <p className="nb-phrase">
        <b>{titre}</b> : effectif total N = {N}.
      </p>
      <div className="nb-cadre">
        <table className="nb-tableau nb-stat-tableau">
          <thead>
            <tr>
              <th scope="col">Classe</th>
              <th scope="col">Centre</th>
              <th scope="col">Effectif</th>
              <th scope="col">Cumulé croissant</th>
              <th scope="col">Cumulé décroissant</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c, i) => (
              <tr key={i}>
                <th scope="row">{nom(c)}</th>
                <td>{ecrireFr(centre(c))}</td>
                <td>{modifiable ? <input className="input-sym" inputMode="numeric" value={eff[i]} aria-label={`Effectif de la classe ${nom(c)}`} onChange={(e) => changer(i, e.target.value)} /> : eff[i]}</td>
                <td>{cc[i]}</td>
                <td>{cd[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="geo-options" role="group" aria-label="Graphique">
        <button type="button" className="chip" aria-pressed={vue === 'histogramme'} onClick={() => setVue('histogramme')}>
          Histogramme
        </button>
        <button type="button" className="chip" aria-pressed={vue === 'cumules'} onClick={() => setVue('cumules')}>
          Effectifs cumulés croissants
        </button>
        {vue === 'histogramme' ? (
          <button type="button" className="chip" aria-pressed={polygone} onClick={() => setPolygone((p) => !p)}>
            Polygone des effectifs
          </button>
        ) : null}
      </div>
      {!N ? (
        <p className="nb-erreur" role="alert">
          L’effectif total est nul : écris au moins un effectif.
        </p>
      ) : vue === 'histogramme' ? (
        <Axes classes={classes} haut={haut} pas={pas} label={`Histogramme : ${classes.map((c, i) => `${nom(c)} : ${eff[i]}`).join(' ; ')}`}>
          {(X, Y) => (
            <>
              {classes.map((c, i) => (
                <g key={i}>
                  <rect x={X(c[0])} y={Y(h[i])} width={X(c[1]) - X(c[0])} height={Y(0) - Y(h[i])} className={`nb-histo${modales.includes(c) ? ' nb-histo-mode' : ''}`} />
                  <text x={X(centre(c))} y={Y(h[i]) - 6} textAnchor="middle" className="nb-stat-val">
                    {eff[i]}
                  </text>
                </g>
              ))}
              {polygone ? <polyline points={classes.map((c, i) => `${X(centre(c))},${Y(h[i])}`).join(' ')} className="nb-histo-ligne" /> : null}
            </>
          )}
        </Axes>
      ) : (
        <Axes classes={classes} haut={haut} pas={pas} label="Polygone des effectifs cumulés croissants">
          {(X, Y) => (
            <>
              <polyline points={[[classes[0][0], 0], ...classes.map((c, i) => [c[1], cc[i]])].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} className="nb-histo-ligne" />
              {[['Me', me, N / 2], ...q.map((x, i) => [`Q${i ? '₃' : '₁'}`, x, ((i ? 3 : 1) * N) / 4])].map(([t, x, r]) => (
                <g key={t}>
                  <path d={`M${X(classes[0][0])} ${Y(r)}H${X(x.valeur)}V${Y(0)}`} fill="none" className="nb-repere-guide" />
                  <circle cx={X(x.valeur)} cy={Y(r)} r={4.5} className="nb-repere-point" />
                  <text x={X(x.valeur) + 6} y={Y(0) - 7} className="nb-stat-val">
                    {t}
                  </text>
                </g>
              ))}
            </>
          )}
        </Axes>
      )}
      {N ? (
        <ul className="nb-legende" aria-live="polite">
          <li>
            Classe modale : {modales.map(nom).join(' et ')} (le rectangle le plus haut).
          </li>
          <li>
            Moyenne, avec les centres des classes : ({classes.map((c, i) => `${eff[i]} × ${ecrireFr(centre(c))}`).join(' + ')}) ÷ {N} {valeurFr(moyenneClasses(classes, eff), 1)}.
          </li>
          <li>
            Médiane : {ecrireFr(N / 2)} individus sont au-dessous de Me {valeurFr(me.valeur, 1)}, dans la classe {nom(me.classe)}.
          </li>
          {q.length ? (
            <li>
              Quartiles : Q₁ {valeurFr(q[0].valeur, 1)} et Q₃ {valeurFr(q[1].valeur, 1)}. La moitié centrale de la série est entre ces deux valeurs.
            </li>
          ) : null}
        </ul>
      ) : null}
    </div>
  );
}
