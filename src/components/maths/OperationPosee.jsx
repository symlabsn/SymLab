'use client';
// Opération posée : addition, soustraction (méthode par compensation) ou multiplication de
// deux nombres décimaux. L'élève change les nombres et suit le calcul colonne par colonne,
// de droite à gauche, avec une phrase par étape. Calculs : src/lib/maths/operations.js.
import { useMemo, useState } from 'react';
import { poserAddition, poserMultiplication, poserSoustraction } from '@/lib/maths/operations';
import useMonte from '@/components/useMonte';
import { BoutonsPasAPas, Case, lireLigne, visible } from './pose';
import './nombres.css';

const POSER = { addition: poserAddition, soustraction: poserSoustraction, multiplication: poserMultiplication };
const NOMS = { addition: 'Addition posée', soustraction: 'Soustraction posée', multiplication: 'Multiplication posée' };
const DEPART = {
  addition: 'Les nombres sont écrits l’un sous l’autre, virgule sous virgule : unités sous unités, dixièmes sous dixièmes… Les 0 en gris complètent les colonnes vides.',
  soustraction: 'Le plus grand nombre est en haut, virgule sous virgule. Les 0 en gris complètent les colonnes vides.',
  multiplication: 'On multiplie le nombre du haut par chaque chiffre du nombre du bas, en commençant par la droite.',
};

function Pose({ pose, k }) {
  const etape = k > 0 ? pose.etapes[k - 1] : null;
  const actifs = new Set((etape?.surligne || []).map(([l, c]) => `${l}:${c}`));
  const n = pose.colonnes;
  return (
    <div className="nb-cadre">
      <table className="nb-pose" aria-label={NOMS[pose.operation]}>
        <tbody>
          {pose.lignes.map((ligne, l) => {
            if (ligne.type === 'trait') {
              return (
                <tr key={l} className="nb-ligne-trait" aria-hidden="true">
                  <td className="nb-signe" />
                  <td colSpan={n} />
                </tr>
              );
            }
            if (ligne.type === 'retenues') {
              const cases = Array.from({ length: n }, () => []);
              for (const m of ligne.marques) {
                if (m.col >= 0 && visible(m.de, k) && (m.a == null || k <= m.a)) cases[m.col].push(m.texte);
              }
              return (
                <tr key={l} className="nb-ligne-retenues">
                  <td className="nb-signe" />
                  {cases.map((t, c) => (
                    <td key={c}>{t.length ? <span aria-label={`retenue ${t.join(' ')}`}>{t.join(' ')}</span> : null}</td>
                  ))}
                </tr>
              );
            }
            const vide = ligne.cellules.every((cel) => cel.c === '' || !visible(cel.etape, k));
            if (vide && ligne.cellules.some((cel) => cel.etape != null)) {
              return (
                <tr key={l} aria-hidden="true">
                  <td className="nb-signe" />
                  <td colSpan={n} />
                </tr>
              );
            }
            return (
              <tr key={l} className={ligne.resultat ? 'nb-ligne-resultat' : undefined} aria-label={`${ligne.signe ? `${ligne.signe} ` : ''}${lireLigne(ligne.cellules, k)}`}>
                <td className="nb-signe">{ligne.signe}</td>
                {ligne.cellules.map((cel, c) => (
                  <Case key={c} cel={cel} k={k} actif={actifs.has(`${l}:${c}`)} />
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function OperationPosee({ operation = 'addition', a = '125,7', b = '38,45', modifiable = true, pasAPas = true }) {
  const monte = useMonte();
  const [x, setX] = useState(String(a));
  const [y, setY] = useState(String(b));
  const [k, setK] = useState(pasAPas ? 0 : Infinity);
  const poser = POSER[operation] || poserAddition;
  const pose = useMemo(() => poser(x, y), [poser, x, y]);
  const total = pose.ok ? pose.etapes.length : 0;
  const kk = Math.min(k, total);
  const changer = (fixer) => (e) => {
    fixer(e.target.value);
    setK(pasAPas ? 0 : Infinity);
  };

  let phrase;
  if (!pose.ok) phrase = null;
  else if (kk === 0) phrase = pose.intro || DEPART[pose.operation];
  else phrase = pose.etapes[kk - 1].texte;

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-champs">
          <label>
            {operation === 'multiplication' ? 'Premier facteur' : 'Premier nombre'}
            <input className="input-sym" inputMode="decimal" value={x} onChange={changer(setX)} />
          </label>
          <label>
            {operation === 'multiplication' ? 'Second facteur' : 'Second nombre'}
            <input className="input-sym" inputMode="decimal" value={y} onChange={changer(setY)} />
          </label>
        </div>
      ) : null}
      {pose.ok ? (
        <>
          <Pose pose={pose} k={kk} />
          {pasAPas ? <BoutonsPasAPas k={kk} total={total} setK={setK} /> : null}
          <p className="nb-phrase" aria-live="polite">
            {phrase}
          </p>
          {kk >= total ? <p className="nb-conclusion">{pose.conclusion}</p> : null}
        </>
      ) : (
        <p className="nb-erreur" role="alert">
          {pose.erreur}
        </p>
      )}
    </div>
  );
}
