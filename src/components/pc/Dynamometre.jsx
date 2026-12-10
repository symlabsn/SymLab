'use client';
// Matériel virtuel : dynamomètre de calibre 10 N et masses marquées, sur la Terre, la Lune
// ou Mars. On note m et P, puis on compare le quotient P/m à l'intensité de la pesanteur g.
// Modèle : src/lib/pc/poids.js.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ASTRES, mesure } from '@/lib/pc/poids';
import { ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import './pc.css';

const CALIBRE = 10;

function Schema({ P, depasse, masse }) {
  const y0 = 44; // zéro de la graduation
  const k = 12; // pixels par newton
  const bas = 180; // bas du tube
  const yIndex = y0 + Math.min(P, CALIBRE) * k;
  // La tige, solidaire de l'index, sort par le bas du tube : le crochet descend avec l'index.
  const yCrochet = yIndex + (bas - y0) + 12;
  const cote = 16 + Math.sqrt(masse) * 0.9;
  return (
    <svg className="svt-schema" viewBox="0 0 200 384" style={{ maxWidth: 230, marginInline: 'auto' }} role="img" aria-label={depasse ? 'Le ressort est étiré au-delà du calibre : mesure impossible' : `Dynamomètre : l’index est sur ${ecrireFr(P)} N`}>
      <rect x={20} y={8} width={160} height={10} rx={3} fill="#9aa3ad" />
      <line x1={100} y1={18} x2={100} y2={30} stroke="#1d2433" strokeWidth={2} />
      <rect x={78} y={30} width={44} height={bas - 30} rx={8} fill="#f3f6fa" stroke="#5b6472" strokeWidth={2} />
      {Array.from({ length: 51 }, (_, i) => i / 5).map((g) => (
        <line key={g} x1={g % 1 ? 108 : 104} x2={120} y1={y0 + g * k} y2={y0 + g * k} stroke="#5b6472" strokeWidth={g % 1 ? 0.6 : 1.2} />
      ))}
      {Array.from({ length: 11 }, (_, i) => i).map((g) => (
        <text key={g} x={128} y={y0 + g * k + 4} className="pc-txt-petit">
          {g}
        </text>
      ))}
      <text x={150} y={36} className="pc-txt-petit">
        N
      </text>
      <path d={`M90 34 ${Array.from({ length: 10 }, (_, i) => `L${i % 2 ? 84 : 96} ${34 + ((yIndex - 34) * (i + 1)) / 10}`).join(' ')}`} className="pc-fil" />
      <rect x={82} y={yIndex - 2} width={36} height={4} fill={depasse ? '#d64545' : '#0b5bd3'} />
      <line x1={100} y1={yIndex} x2={100} y2={yCrochet} stroke="#1d2433" strokeWidth={2} />
      <path d={`M100 ${yCrochet} q-8 6 0 12`} fill="none" stroke="#1d2433" strokeWidth={2} />
      {masse ? (
        <g>
          <rect x={100 - cote / 2} y={yCrochet + 14} width={cote} height={cote * 1.1} rx={3} fill="#7d8a99" stroke="#1d2433" />
          <text x={100} y={yCrochet + 14 + cote * 0.62} textAnchor="middle" className="pc-txt" style={{ fill: '#fff' }}>
            {masse >= 1000 ? `${masse / 1000} kg` : `${masse} g`}
          </text>
        </g>
      ) : null}
    </svg>
  );
}

export default function Dynamometre({ astres = ['terre', 'lune'], masses = [50, 100, 200, 300, 500, 700, 1000] }) {
  const monte = useMonte();
  const [astre, setAstre] = useState(astres[0]);
  const [masse, setMasse] = useState(masses[2] ?? masses[0]);
  const [lignes, setLignes] = useState([]);
  const r = mesure(masse, astre);
  const noter = () => setLignes((l) => [...l.filter((x) => !(x.astre === astre && x.masse === masse)), { astre, masse, ...r }]);
  const ici = lignes.filter((l) => l.astre === astre && !l.depasse);
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <div className="svt-paillasse">
        <Schema P={r.P} depasse={r.depasse} masse={masse} />
        <div className="svt">
          <div className="geo-options" role="group" aria-label="Lieu de la mesure">
            {astres.map((a) => (
              <button key={a} type="button" className="chip" aria-pressed={astre === a} onClick={() => setAstre(a)}>
                {ASTRES[a].nom}
              </button>
            ))}
          </div>
          <div className="geo-options" role="group" aria-label="Masse accrochée">
            {masses.map((m) => (
              <button key={m} type="button" className="chip" aria-pressed={masse === m} onClick={() => setMasse(m)}>
                {m >= 1000 ? `${ecrireFr(m / 1000)} kg` : `${m} g`}
              </button>
            ))}
          </div>
          <p className="svt-bilan" data-ok={r.depasse ? 'non' : 'oui'} aria-live="polite">
            {r.depasse ? `Le poids dépasse le calibre de ${CALIBRE} N : la mesure est impossible et le ressort risque d’être abîmé.` : `Le dynamomètre indique P = ${ecrireFr(r.P)} N pour m = ${ecrireFr(r.m)} kg (${ASTRES[astre].nom}).`}
          </p>
          <div className="svt-barre">
            <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={noter} disabled={r.depasse}>
              Noter la mesure
            </button>
            {lignes.length ? (
              <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setLignes([])}>
                Effacer le tableau
              </button>
            ) : null}
          </div>
          {lignes.length ? (
            <div className="svt-tableau-defile">
              <table className="svt-tableau" style={{ minWidth: 0 }}>
                <caption className="svt-note">Tes mesures</caption>
                <thead>
                  <tr>
                    <th scope="col">Lieu</th>
                    <th scope="col">m (kg)</th>
                    <th scope="col">P (N)</th>
                    <th scope="col">P ÷ m (N/kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {lignes.map((l) => (
                    <tr key={`${l.astre}-${l.masse}`}>
                      <th scope="row">{ASTRES[l.astre].nom}</th>
                      <td>{ecrireFr(l.m)}</td>
                      <td>{ecrireFr(l.P)}</td>
                      <td>{l.quotient === null ? '—' : ecrireFr(l.quotient)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {ici.length >= 3 ? (
            <p className="svt-bilan" data-ok="oui">
              {ASTRES[astre].nom} : P ÷ m reste voisin de {ecrireFr(ASTRES[astre].g)} N/kg. Le poids est proportionnel à la masse, P = m × g, et ce coefficient g est l’intensité de la pesanteur.
            </p>
          ) : (
            <p className="svt-note">Note au moins trois mesures au même endroit, puis compare les quotients P ÷ m.</p>
          )}
        </div>
      </div>
      <p className="svt-note">
        Dynamomètre de calibre {CALIBRE} N gradué tous les 0,1 N. Valeurs usuelles de g : {Object.values(ASTRES)
          .map((a) => `${a.nom} ${ecrireFr(a.g)} N/kg`)
          .join(', ')}{' '}
        (9,78 N/kg à Dakar). La masse d’un objet est la même partout ; son poids change.
      </p>
    </div>
  );
}
