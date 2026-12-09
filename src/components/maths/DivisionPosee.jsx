'use client';
// Division posée à la française (potence) : dividende à gauche, diviseur en haut à droite,
// quotient en dessous, soustractions et restes successifs, pas à pas. Diviseur décimal :
// on multiplie d'abord dividende et diviseur par 10 ou 100. Calculs : poserDivision.
import { useMemo, useState } from 'react';
import { poserDivision } from '@/lib/maths/operations';
import useMonte from '@/components/useMonte';
import { BoutonsPasAPas, Case, lireLigne, visible } from './pose';
import './nombres.css';

const PRECISIONS = [
  'Quotient entier (division euclidienne)',
  'Quotient au dixième',
  'Quotient au centième',
  'Quotient au millième',
];

function Potence({ pose, k }) {
  const etape = k > 0 ? pose.etapes[k - 1] : null;
  const p = etape?.partiel;
  const n = pose.colonnes;
  const lignes = pose.lignes.filter((l, i) => i === 0 || l.cellules.some((cel) => cel.c !== '' && visible(cel.etape, k)));
  const index = pose.lignes.map((l, i) => i).filter((i) => i === 0 || pose.lignes[i].cellules.some((cel) => cel.c !== '' && visible(cel.etape, k)));
  const quotient = pose.quotientCellules.filter((cel) => visible(cel.etape, k));
  return (
    <div className="nb-cadre">
      <div className="nb-potence" role="group" aria-label={`Division posée de ${pose.dividendePose} par ${pose.diviseurPose}`}>
        <table className="nb-pose">
          <tbody>
            {lignes.map((ligne, j) => {
              const l = index[j];
              return (
                <tr key={l} aria-label={`${ligne.signe === '−' ? 'moins ' : ''}${lireLigne(ligne.cellules, k)}`}>
                  <td className="nb-signe">{ligne.signe}</td>
                  {ligne.cellules.map((cel, c) => (
                    <Case
                      key={c}
                      cel={cel}
                      k={k}
                      actif={Boolean(p && p.ligne === l && c >= p.de && c <= p.a)}
                      souligne={Boolean(cel.trait && visible(cel.etape, k))}
                    />
                  ))}
                </tr>
              );
            })}
            {Array.from({ length: Math.max(0, 2 - lignes.length) }, (_, i) => (
              <tr key={`v${i}`} aria-hidden="true">
                <td className="nb-signe" />
                <td colSpan={n} />
              </tr>
            ))}
          </tbody>
        </table>
        <div className="nb-potence-droite">
          <table className="nb-pose">
            <tbody>
              <tr className="nb-ligne-diviseur" aria-label={`diviseur ${pose.diviseurPose}`}>
                {pose.diviseurCellules.map((cel, c) => (
                  <Case key={c} cel={cel} k={k} />
                ))}
                <td />
              </tr>
              <tr className="nb-ligne-resultat" aria-label={`quotient ${lireLigne(quotient, k) || 'pas encore écrit'}`}>
                {quotient.map((cel, c) => (
                  <Case key={c} cel={cel} k={k} actif={etape?.quotient === c} />
                ))}
                {quotient.length < pose.diviseurCellules.length + 1
                  ? Array.from({ length: pose.diviseurCellules.length + 1 - quotient.length }, (_, i) => <td key={`q${i}`} />)
                  : null}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function DivisionPosee({ dividende = '127', diviseur = '4', decimales = 0, modifiable = true, pasAPas = true }) {
  const monte = useMonte();
  const [x, setX] = useState(String(dividende));
  const [y, setY] = useState(String(diviseur));
  const [d, setD] = useState(Number(decimales) || 0);
  const [k, setK] = useState(pasAPas ? 0 : Infinity);
  const pose = useMemo(() => poserDivision(x, y, d), [x, y, d]);
  const total = pose.ok ? pose.etapes.length : 0;
  const kk = Math.min(k, total);
  const remettre = () => setK(pasAPas ? 0 : Infinity);

  let phrase = null;
  if (pose.ok) {
    phrase = kk === 0 ? 'On cherche combien de fois le diviseur est contenu dans le début du dividende, puis on abaisse les chiffres un par un.' : pose.etapes[kk - 1].texte;
  }

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-champs">
          <label>
            Dividende
            <input
              className="input-sym"
              inputMode="decimal"
              value={x}
              onChange={(e) => {
                setX(e.target.value);
                remettre();
              }}
            />
          </label>
          <label>
            Diviseur
            <input
              className="input-sym"
              inputMode="decimal"
              value={y}
              onChange={(e) => {
                setY(e.target.value);
                remettre();
              }}
            />
          </label>
          <label>
            Précision
            <select
              className="input-sym"
              value={d}
              onChange={(e) => {
                setD(Number(e.target.value));
                remettre();
              }}
            >
              {PRECISIONS.map((t, i) => (
                <option key={t} value={i}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      ) : null}
      {pose.ok ? (
        <>
          {pose.initiale ? (
            <p className="nb-initiale">
              Division demandée : <b>{pose.dividende} : {pose.diviseur}</b>. On pose <b>{pose.dividendePose} : {pose.diviseurPose}</b> (dividende et diviseur multipliés par {pose.multiplicateur}).
            </p>
          ) : null}
          <Potence pose={pose} k={kk} />
          {pasAPas ? <BoutonsPasAPas k={kk} total={total} setK={setK} /> : null}
          <p className="nb-phrase" aria-live="polite">
            {phrase}
          </p>
          {kk >= total ? (
            <div className="nb-conclusion">
              <p style={{ margin: 0 }}>{pose.conclusion}</p>
              {pose.egalite ? (
                <p style={{ margin: '0.35rem 0 0', fontFamily: 'var(--mono)' }}>
                  {pose.egalite} et {pose.comparaison}
                </p>
              ) : null}
            </div>
          ) : null}
        </>
      ) : (
        <p className="nb-erreur" role="alert">
          {pose.erreur}
        </p>
      )}
    </div>
  );
}
