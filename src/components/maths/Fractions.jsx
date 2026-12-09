'use client';
// Fractions (5e) : simplifier, comparer, additionner, soustraire et multiplier deux fractions,
// avec des barres partagées en parts égales (et un carré unité pour le produit) et le
// calcul écrit pas à pas. Calculs : src/lib/maths/arithmetique.js.
import { useRef, useState } from 'react';
import { additionner, comparerFractions, facteursPremiers, memeDenominateur, multiplier, pgcd, soustraire } from '@/lib/maths/arithmetique';
import useMonte from '@/components/useMonte';
import Fraction from './Fraction';
import useLargeur from './useLargeur';
import './nombres.css';

const MODES = {
  simplifier: 'Simplifier',
  comparer: 'Comparer',
  additionner: 'Additionner',
  soustraire: 'Soustraire',
  multiplier: 'Multiplier',
};
const MAX_UNITES = 3;
const F = ({ f }) => <Fraction n={f[0]} d={f[1]} />;
const egales = (f, g) => f[0] === g[0] && f[1] === g[1];
/** Nombre d’unités dessinées dans une vue : toutes les barres d’une vue partagent la même unité. */
const unitesVue = (...fs) => Math.min(MAX_UNITES, Math.max(1, ...fs.map(([n, d]) => Math.ceil(n / d))));

/** Barre de fraction : chaque unité partagée en d parts, les n premières colorées. */
function Barre({ f, largeur, echelle = MAX_UNITES, classe = 'nb-part-a', suite = null, libelle }) {
  const [n, d] = f;
  const unites = Math.max(1, Math.ceil(n / d), suite ? Math.ceil((n + suite[0]) / d) : 0);
  const U = (Math.min(560, largeur) - 12) / echelle;
  const w = U / d;
  const H = 30;
  const parts = unites * d;
  return (
    <figure className="nb-barre-fig">
      <svg viewBox={`0 0 ${unites * U + 4} ${H + 4}`} width={unites * U + 4} height={H + 4} role="img" aria-label={libelle}>
        {Array.from({ length: parts }, (_, i) => {
          const cls = i < n ? classe : suite && i < n + suite[0] ? suite[1] : 'nb-part';
          return <rect key={i} x={2 + i * w} y={2} width={w} height={H} className={cls} style={w < 6 ? { strokeWidth: 0 } : undefined} />;
        })}
        {Array.from({ length: unites }, (_, u) => (
          <rect key={`u${u}`} x={2 + u * U} y={2} width={U} height={H} className="nb-unite" />
        ))}
      </svg>
      <figcaption>{libelle}</figcaption>
    </figure>
  );
}

/** Produit a/b × c/d dans le carré unité : b bandes verticales (a colorées), d bandes horizontales (c colorées). */
function CarreProduit({ a, b, largeur }) {
  const S = Math.min(260, largeur - 12);
  const [p, q] = a;
  const [r, s] = b;
  return (
    <figure className="nb-barre-fig">
      <svg viewBox={`0 0 ${S + 4} ${S + 4}`} width={S + 4} height={S + 4} role="img" aria-label={`Carré unité : ${p} bandes sur ${q} et ${r} bandes sur ${s}, ${p * r} cases sur ${q * s} dans les deux couleurs.`}>
        {Array.from({ length: q }, (_, i) =>
          Array.from({ length: s }, (_, j) => {
            const enA = i < p;
            const enB = j >= s - r;
            const cls = enA && enB ? 'nb-part-ab' : enA ? 'nb-part-a' : enB ? 'nb-part-b' : 'nb-part';
            return <rect key={`${i}-${j}`} x={2 + (i * S) / q} y={2 + (j * S) / s} width={S / q} height={S / s} className={cls} />;
          }),
        )}
        <rect x={2} y={2} width={S} height={S} className="nb-unite" />
      </svg>
      <figcaption>
        Le carré est l’unité. La partie foncée représente le produit : {p * r} case{p * r > 1 ? 's' : ''} sur {q * s}.
      </figcaption>
    </figure>
  );
}

function ChampFraction({ nom, f, setF }) {
  const lire = (x, min) => Math.max(min, Math.min(99, Number(String(x).replace(/\D/g, '').slice(0, 2)) || min));
  return (
    <fieldset className="nb-fraction-champ">
      <legend>{nom}</legend>
      <label>
        Numérateur
        <input className="input-sym" inputMode="numeric" value={f[0]} onChange={(e) => setF([lire(e.target.value, 0), f[1]])} />
      </label>
      <label>
        Dénominateur
        <input className="input-sym" inputMode="numeric" value={f[1]} onChange={(e) => setF([f[0], lire(e.target.value, 1)])} />
      </label>
    </fieldset>
  );
}

function Simplification({ f, largeur }) {
  const [n, d] = f;
  if (n === 0) return <p className="nb-phrase">Le numérateur est 0 : la fraction est égale à 0.</p>;
  const facteurs = facteursPremiers(pgcd(n, d));
  if (!facteurs.length || pgcd(n, d) === 1) {
    return (
      <p className="nb-conclusion">
        <F f={f} /> est irréductible : son numérateur et son dénominateur n’ont pas d’autre diviseur commun que 1.
      </p>
    );
  }
  const etapes = [];
  let g = f;
  for (const p of facteurs) {
    const h = [g[0] / p, g[1] / p];
    etapes.push({ p, avant: g, apres: h });
    g = h;
  }
  return (
    <>
      <ol className="nb-calcul" aria-label="Simplification pas à pas">
        {etapes.map((e, i) => (
          <li key={i}>
            <F f={e.avant} /> = <Fraction n={`${e.avant[0]} : ${e.p}`} d={`${e.avant[1]} : ${e.p}`} /> = <F f={e.apres} />
          </li>
        ))}
      </ol>
      <p className="nb-conclusion">
        On divise le numérateur et le dénominateur par un même diviseur commun, jusqu’à ce qu’il n’y en ait plus : <F f={f} /> = <F f={g} />, et <F f={g} /> est irréductible.
      </p>
      {n / d <= MAX_UNITES ? (
        <>
          <Barre f={f} largeur={largeur} echelle={unitesVue(f)} libelle={`${n} parts sur ${d}`} />
          <Barre f={g} largeur={largeur} echelle={unitesVue(f)} classe="nb-part-b" libelle={`${g[0]} parts sur ${g[1]} : la même longueur`} />
        </>
      ) : null}
    </>
  );
}

function Comparaison({ a, b, largeur }) {
  const c = comparerFractions(a, b);
  const signe = ['<', '=', '>'][c + 1];
  const [x, y] = memeDenominateur(a, b);
  const meme = a[1] === b[1];
  return (
    <>
      {meme ? (
        <p className="nb-phrase">Les deux fractions ont le même dénominateur : on compare les numérateurs.</p>
      ) : (
        <p className="nb-phrase">
          On écrit les deux fractions avec le même dénominateur, {x[1]} : <F f={a} /> = <F f={x} /> et <F f={b} /> = <F f={y} />. On compare ensuite les numérateurs {x[0]} et {y[0]}.
        </p>
      )}
      {a[0] === b[0] && !meme && a[0] > 0 ? (
        <p className="nb-phrase">Remarque : les numérateurs sont égaux, la plus grande fraction est celle qui a le plus petit dénominateur.</p>
      ) : null}
      <p className="nb-conclusion">
        <F f={a} /> {signe} <F f={b} />
      </p>
      {Math.max(a[0] / a[1], b[0] / b[1]) <= MAX_UNITES ? (
        <>
          <Barre f={x} largeur={largeur} echelle={unitesVue(x, y)} libelle={`Première fraction : ${x[0]} parts sur ${x[1]}`} />
          <Barre f={y} largeur={largeur} echelle={unitesVue(x, y)} classe="nb-part-b" libelle={`Seconde fraction : ${y[0]} parts sur ${y[1]}`} />
        </>
      ) : null}
    </>
  );
}

function Somme({ a, b, signe, largeur }) {
  if (signe === '−' && comparerFractions(a, b) < 0) {
    return <p className="nb-erreur">Choisis une première fraction plus grande que la seconde (les nombres relatifs viennent plus tard dans l’année).</p>;
  }
  const [x, y] = memeDenominateur(a, b);
  const brut = [signe === '+' ? x[0] + y[0] : x[0] - y[0], x[1]];
  const r = signe === '+' ? additionner(a, b) : soustraire(a, b);
  const meme = a[1] === b[1];
  return (
    <>
      <ol className="nb-calcul" aria-label="Calcul pas à pas">
        <li>
          <F f={a} /> {signe} <F f={b} />
        </li>
        {meme ? null : (
          <li>
            = <F f={x} /> {signe} <F f={y} />
          </li>
        )}
        <li>
          = <Fraction n={`${x[0]} ${signe} ${y[0]}`} d={x[1]} />
        </li>
        <li>
          = <F f={brut} />
          {egales(brut, r) ? null : (
            <>
              {' '}
              = <F f={r} />
            </>
          )}
        </li>
      </ol>
      <p className="nb-phrase">
        {meme ? 'Même dénominateur : ' : `On met d’abord les deux fractions au même dénominateur, ${x[1]}. Ensuite, `}
        on {signe === '+' ? 'additionne' : 'soustrait'} les numérateurs et on garde le dénominateur.
        {egales(brut, r) ? '' : ' Pour finir, on simplifie.'}
      </p>
      {signe === '+' && brut[0] / brut[1] <= MAX_UNITES ? (
        <Barre f={x} suite={[y[0], 'nb-part-b']} largeur={largeur} echelle={unitesVue(brut)} libelle={`${x[0]} parts puis ${y[0]} parts, chaque part valant 1 sur ${x[1]}`} />
      ) : null}
      {signe === '−' && x[0] / x[1] <= MAX_UNITES ? (
        <>
          <Barre f={x} largeur={largeur} echelle={unitesVue(x)} libelle={`On part de ${x[0]} parts sur ${x[1]}`} />
          <Barre f={brut} largeur={largeur} echelle={unitesVue(x)} classe="nb-part-b" libelle={`On en retire ${y[0]} : il en reste ${brut[0]}`} />
        </>
      ) : null}
    </>
  );
}

function Produit({ a, b, largeur }) {
  const brut = [a[0] * b[0], a[1] * b[1]];
  const r = multiplier(a, b);
  const dessin = a[0] <= a[1] && b[0] <= b[1] && a[1] <= 12 && b[1] <= 12;
  return (
    <>
      <ol className="nb-calcul" aria-label="Calcul pas à pas">
        <li>
          <F f={a} /> × <F f={b} /> = <Fraction n={`${a[0]} × ${b[0]}`} d={`${a[1]} × ${b[1]}`} /> = <F f={brut} />
          {egales(brut, r) ? null : (
            <>
              {' '}
              = <F f={r} />
            </>
          )}
        </li>
      </ol>
      <p className="nb-phrase">On multiplie les numérateurs entre eux et les dénominateurs entre eux{egales(brut, r) ? '.' : ', puis on simplifie.'}</p>
      {dessin ? <CarreProduit a={a} b={b} largeur={largeur} /> : <p className="nb-compteur">Le carré unité n’est dessiné que pour deux fractions inférieures ou égales à 1, de dénominateurs 12 au plus.</p>}
    </>
  );
}

export default function Fractions({ mode = 'comparer', a = [2, 3], b = [3, 4], modes = Object.keys(MODES) }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const largeur = useLargeur(cadre);
  const [m, setM] = useState(MODES[mode] ? mode : 'comparer');
  const [f, setF] = useState(a);
  const [g, setG] = useState(b);
  return (
    <div className="nb" ref={cadre} data-pret={monte ? '' : undefined}>
      {modes.length > 1 ? (
        <div className="geo-options" role="group" aria-label="Opération">
          {modes.map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={m === id} onClick={() => setM(id)}>
              {MODES[id]}
            </button>
          ))}
        </div>
      ) : null}
      <div className="nb-champs">
        <ChampFraction nom={m === 'simplifier' ? 'Fraction' : 'Première fraction'} f={f} setF={setF} />
        {m === 'simplifier' ? null : <ChampFraction nom="Seconde fraction" f={g} setF={setG} />}
      </div>
      {m === 'simplifier' ? <Simplification f={f} largeur={largeur} /> : null}
      {m === 'comparer' ? <Comparaison a={f} b={g} largeur={largeur} /> : null}
      {m === 'additionner' ? <Somme a={f} b={g} signe="+" largeur={largeur} /> : null}
      {m === 'soustraire' ? <Somme a={f} b={g} signe="−" largeur={largeur} /> : null}
      {m === 'multiplier' ? <Produit a={f} b={g} largeur={largeur} /> : null}
    </div>
  );
}
