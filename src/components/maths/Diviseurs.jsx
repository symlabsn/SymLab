'use client';
// Multiples et diviseurs (5e). Mode « diviseurs » : les diviseurs d'un nombre rangés par
// paires (n jetons rangés en rectangle), s'il est premier, et les critères de divisibilité
// avec leur raison. Mode « crible » : le crible d'Ératosthène jusqu'à 100.
// Calculs : src/lib/maths/arithmetique.js.
import { useMemo, useRef, useState } from 'react';
import { MAX_DIVISEURS, criteres, diviseurs, estPremier, pairesDiviseurs } from '@/lib/maths/arithmetique';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import './nombres.css';

const fr = (n) => n.toLocaleString('fr-FR');

function Jetons({ rangees, colonnes, largeur }) {
  const total = rangees * colonnes;
  const W = Math.min(520, largeur);
  if (colonnes > 40 || total > 400) {
    return (
      <p className="nb-compteur">
        {fr(total)} jetons en {rangees} rangée{rangees > 1 ? 's' : ''} de {fr(colonnes)} : le dessin serait trop serré, choisis une autre paire.
      </p>
    );
  }
  const pas = Math.max(6, Math.min(26, (W - 8) / colonnes));
  const r = pas * 0.36;
  const H = rangees * pas + 8;
  return (
    <div className="nb-cadre">
      <svg viewBox={`0 0 ${colonnes * pas + 8} ${H}`} width={colonnes * pas + 8} height={H} role="img" aria-label={`${total} jetons rangés en ${rangees} rangées de ${colonnes}`}>
        {Array.from({ length: rangees }, (_, i) =>
          Array.from({ length: colonnes }, (_, j) => <circle key={`${i}-${j}`} cx={4 + (j + 0.5) * pas} cy={4 + (i + 0.5) * pas} r={r} className="nb-jeton" />),
        )}
      </svg>
    </div>
  );
}

function ModeDiviseurs({ depart }) {
  const cadre = useRef(null);
  const largeur = useLargeur(cadre);
  const [saisie, setSaisie] = useState(String(depart));
  const n = Number(saisie);
  const valide = Number.isInteger(n) && n >= 1 && n <= MAX_DIVISEURS;
  const paires = useMemo(() => (valide ? pairesDiviseurs(n) : []), [n, valide]);
  const [choix, setChoix] = useState(null);
  const paire = paires.find(([a]) => a === choix) ?? paires[Math.floor((paires.length - 1) / 2)] ?? null;
  const liste = valide ? diviseurs(n) : [];
  const changer = (x) => {
    setSaisie(String(x));
    setChoix(null);
  };

  return (
    <div className="nb" ref={cadre}>
      <div className="nb-champs">
        <label>
          Nombre (1 à {fr(MAX_DIVISEURS)})
          <input className="input-sym" inputMode="numeric" value={saisie} onChange={(e) => changer(e.target.value.replace(/\D/g, '').slice(0, 4))} />
        </label>
        <div className="nb-boutons">
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => changer(Math.max(1, (valide ? n : 2) - 1))} aria-label="Nombre précédent">
            − 1
          </button>
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => changer(Math.min(MAX_DIVISEURS, (valide ? n : 0) + 1))} aria-label="Nombre suivant">
            + 1
          </button>
        </div>
      </div>
      {!valide ? (
        <p className="nb-erreur" role="alert">
          Écris un nombre entier de 1 à {fr(MAX_DIVISEURS)}.
        </p>
      ) : (
        <>
          <div className="geo-options" role="group" aria-label="Paires de diviseurs">
            {paires.map(([a, b]) => (
              <button key={a} type="button" className="chip" aria-pressed={paire?.[0] === a} onClick={() => setChoix(a)}>
                {fr(a)} × {fr(b)}
              </button>
            ))}
          </div>
          {paire ? (
            <>
              <p className="nb-phrase" aria-live="polite">
                {fr(n)} = {fr(paire[0])} × {fr(paire[1])} : {fr(n)} jetons se rangent en {fr(paire[0])} rangée{paire[0] > 1 ? 's' : ''} de {fr(paire[1])}. Donc{' '}
                <b>{fr(paire[0])}</b> et <b>{fr(paire[1])}</b> sont des diviseurs de {fr(n)}, et {fr(n)} est un multiple de {fr(paire[0])}
                {paire[0] === paire[1] ? '' : ` et de ${fr(paire[1])}`}.
              </p>
              <Jetons rangees={paire[0]} colonnes={paire[1]} largeur={largeur} />
            </>
          ) : null}
          <p className="nb-phrase">
            Diviseurs de {fr(n)} : <b>{liste.map(fr).join(' ; ')}</b> ({liste.length} diviseur{liste.length > 1 ? 's' : ''}).
          </p>
          <p className={estPremier(n) ? 'nb-conclusion' : 'nb-phrase'}>
            {n === 1
              ? '1 n’a qu’un seul diviseur, lui-même : ce n’est pas un nombre premier.'
              : estPremier(n)
                ? `${fr(n)} est un nombre premier : il a exactement deux diviseurs, 1 et ${fr(n)}.`
                : `${fr(n)} n’est pas un nombre premier : il a plus de deux diviseurs.`}
          </p>
          <table className="nb-tableau nb-criteres">
            <caption>Critères de divisibilité</caption>
            <thead>
              <tr>
                <th scope="col">Divisible par</th>
                <th scope="col">Réponse</th>
                <th scope="col">Pourquoi</th>
              </tr>
            </thead>
            <tbody>
              {criteres(n).map((c) => (
                <tr key={c.par}>
                  <th scope="row">{c.par}</th>
                  <td className={c.ok ? 'nb-oui' : 'nb-non'}>{c.ok ? 'oui' : 'non'}</td>
                  <td>{c.raison.charAt(0).toUpperCase() + c.raison.slice(1)}.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

const PREMIERS_CRIBLE = [2, 3, 5, 7];

function ModeCrible() {
  const [faits, setFaits] = useState([]);
  const barres = useMemo(() => {
    const s = new Set([1]);
    for (const p of faits) for (let m = 2 * p; m <= 100; m += p) s.add(m);
    return s;
  }, [faits]);
  const restants = 100 - barres.size;
  const fini = faits.length === PREMIERS_CRIBLE.length;
  const dernier = faits[faits.length - 1];
  return (
    <div className="nb">
      <div className="nb-boutons">
        {PREMIERS_CRIBLE.map((p) => (
          <button key={p} type="button" className="btn-sym btn-sym-sm btn-sym-primary" disabled={p !== PREMIERS_CRIBLE[faits.length]} onClick={() => setFaits((f) => [...f, p])}>
            Barrer les multiples de {p}
          </button>
        ))}
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" disabled={!faits.length} onClick={() => setFaits([])}>
          Recommencer
        </button>
      </div>
      <div className="nb-cadre">
        <table className="nb-crible" aria-label="Nombres de 1 à 100">
          <tbody>
            {Array.from({ length: 10 }, (_, i) => (
              <tr key={i}>
                {Array.from({ length: 10 }, (_, j) => {
                  const x = i * 10 + j + 1;
                  const barre = barres.has(x);
                  const premierGarde = !barre && faits.includes(x);
                  return (
                    <td key={x} className={barre ? 'nb-barre' : premierGarde ? 'nb-garde' : undefined} aria-label={barre ? `${x}, barré` : String(x)}>
                      {x}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={fini ? 'nb-conclusion' : 'nb-phrase'} aria-live="polite">
        {!faits.length
          ? '1 est déjà barré : il n’a qu’un seul diviseur, ce n’est pas un nombre premier. Commence par barrer les multiples de 2, sauf 2 lui-même.'
          : fini
            ? `Il reste ${restants} nombres non barrés : ce sont les nombres premiers inférieurs à 100. On peut s’arrêter à 7, car 11 × 11 = 121 dépasse 100 : un multiple de 11 inférieur à 100 s’écrit 11 × k avec k entre 2 et 9, il a donc déjà été barré comme multiple de 2, 3, 5 ou 7.`
            : `On a barré les multiples de ${dernier} (sauf ${dernier}). Il reste ${restants} nombres non barrés. Le plus petit nombre non barré après ${dernier} est premier : barre ses multiples.`}
      </p>
    </div>
  );
}

export default function Diviseurs({ mode = 'diviseurs', nombre = 36 }) {
  const monte = useMonte();
  return <div data-pret={monte ? '' : undefined}>{mode === 'crible' ? <ModeCrible /> : <ModeDiviseurs depart={nombre} />}</div>;
}
