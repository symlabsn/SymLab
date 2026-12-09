'use client';
// Mise en ordre d'étapes (cycle de vie, protocole, chaîne alimentaire) avec les flèches
// ↑ ↓, au doigt comme au clavier. La solution ne s'affiche qu'après un essai.
import { useMemo, useState } from 'react';
import useMonte from '@/components/useMonte';
import { deplacer, melanger, verifierOrdre } from '@/lib/svt/activites';
import './svt.css';

export default function OrdreEtapes({ etapes = [], lien = null, cycle = false, graine = 2 }) {
  const monte = useMonte();
  const depart = useMemo(() => melanger(etapes, graine), [etapes, graine]);
  const [ordre, setOrdre] = useState(depart);
  const [verifie, setVerifie] = useState(null);
  const [essais, setEssais] = useState(0);
  const bouger = (i, s) => {
    setOrdre(deplacer(ordre, i, s));
    setVerifie(null);
  };
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <ol className="svt-ordre">
        {ordre.map((e, i) => (
          <li key={e} data-etat={verifie ? (verifie.justes[i] ? 'juste' : 'faux') : undefined}>
            <span>{e}</span>
            <span className="svt-ordre-fleches">
              <button type="button" aria-label={`Monter : ${e}`} disabled={i === 0} onClick={() => bouger(i, -1)}>
                ↑
              </button>
              <button type="button" aria-label={`Descendre : ${e}`} disabled={i === ordre.length - 1} onClick={() => bouger(i, 1)}>
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      {lien ? <p className="svt-note">Chaque étape mène à la suivante ({lien}){cycle ? ' ; la dernière ramène à la première : c’est un cycle.' : '.'}</p> : null}
      <div className="svt-barre">
        <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={() => { setVerifie(verifierOrdre(ordre, etapes)); setEssais(essais + 1); }}>
          Vérifier l’ordre
        </button>
        {essais > 0 && !verifie?.reussi ? (
          <button type="button" className="btn-sym btn-sym-sm" onClick={() => { setOrdre(etapes); setVerifie(verifierOrdre(etapes, etapes)); }}>
            Montrer la solution
          </button>
        ) : null}
        <button type="button" className="btn-sym btn-sym-sm" onClick={() => { setOrdre(depart); setVerifie(null); }}>
          Mélanger à nouveau
        </button>
      </div>
      {verifie ? (
        <p className="svt-bilan" role="status" data-ok={verifie.reussi ? 'oui' : 'non'}>
          {verifie.reussi ? 'Bon ordre !' : `${verifie.nombre} étape${verifie.nombre > 1 ? 's' : ''} sur ${etapes.length} à la bonne place.`}
        </p>
      ) : null}
    </div>
  );
}
