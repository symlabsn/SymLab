'use client';
// Tableau de numération : l'élève écrit un nombre décimal et voit le chiffre de chaque
// rang, sa décomposition et sa fraction décimale. Sur téléphone, la partie décimale
// passe sous la partie entière ; le trait rouge marque toujours la virgule.
import { Fragment, useState } from 'react';
import { decomposer, ecrireFr, fractionDecimale, lireFr, nbDecimales } from '@/lib/maths/nombres';
import Fraction from './Fraction';
import useMonte from '@/components/useMonte';

const UNITES = { dixiemes: 10, centiemes: 100, milliemes: 1000 };

function Bloc({ titre, rangs, decimale }) {
  return (
    <table className={`tn-bloc${decimale ? ' tn-decimale' : ''}`}>
      <caption>{titre}</caption>
      <thead>
        <tr>
          {rangs.map((r) => (
            <th key={r.id} scope="col">
              {r.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {rangs.map((r) => (
            <td key={r.id} className={r.chiffre ? 'tn-plein' : undefined}>
              {r.chiffre}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

export default function TableauNumeration({ nombre = '12,345' }) {
  const [saisie, setSaisie] = useState(nombre);
  const monte = useMonte();
  const x = lireFr(saisie);
  const rangs = x != null && x >= 0 && x < 10000 && nbDecimales(x) <= 3 ? decomposer(x) : null;
  const f = rangs ? fractionDecimale(x) : null;
  const termes = rangs ? rangs.filter((r) => r.chiffre) : [];

  return (
    <div className="grid gap-3" data-pret={monte ? '' : undefined}>
      <label className="grid gap-1" style={{ maxWidth: 280 }}>
        <span className="font-bold">Écris un nombre décimal (jusqu’aux millièmes)</span>
        <input className="input-sym" inputMode="decimal" value={saisie} onChange={(e) => setSaisie(e.target.value)} />
      </label>
      {rangs ? (
        <>
          <div className="tn" aria-label={`Chiffres de ${ecrireFr(x)} par rang`} role="group">
            <Bloc titre="Partie entière" rangs={rangs.slice(0, 4)} />
            <Bloc titre="Partie décimale" rangs={rangs.slice(4)} decimale />
          </div>
          <p className="tn-note">Le trait rouge marque la place de la virgule.</p>
          <ul className="chap-liste">
            <li>
              Le chiffre des unités est <b>{rangs[3].chiffre}</b>, celui des dixièmes <b>{rangs[4].chiffre}</b>, celui des centièmes{' '}
              <b>{rangs[5].chiffre}</b>.
            </li>
            <li>
              Fraction décimale : {ecrireFr(x)} ={' '}
              {f.denominateur === 1 ? f.numerateur.toLocaleString('fr-FR') : <Fraction n={f.numerateur.toLocaleString('fr-FR')} d={f.denominateur.toLocaleString('fr-FR')} />}
            </li>
            <li>
              Décomposition : {ecrireFr(x)} ={' '}
              {termes.length
                ? termes.map((r, i) => (
                    <Fragment key={r.id}>
                      {i ? ' + ' : ''}
                      {r.puissance >= 0 ? String(r.chiffre * 10 ** r.puissance) : <Fraction n={r.chiffre} d={UNITES[r.id].toLocaleString('fr-FR')} />}
                    </Fragment>
                  ))
                : '0'}
            </li>
          </ul>
        </>
      ) : (
        <p className="chap-retour chap-retour-ko" role="status">
          Écris un nombre positif inférieur à 10 000, avec au plus trois chiffres après la virgule (par exemple 12,345).
        </p>
      )}
    </div>
  );
}
