'use client';
// Clé de détermination : l'élève choisit un être vivant, lit sa description et répond aux
// questions de la clé ; à la fin, la clé donne un groupe, comparé au groupe attendu.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { parcourir } from '@/lib/svt/activites';
import './svt.css';

export default function CleDetermination({ cle, especes = [] }) {
  const monte = useMonte();
  const [choisie, setChoisie] = useState(especes[0]?.nom || '');
  const [reponses, setReponses] = useState([]);
  const espece = especes.find((e) => e.nom === choisie);
  const { chemin, noeud } = parcourir(cle, reponses);
  const fini = Boolean(noeud?.groupe);
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <label className="svt-barre" style={{ fontWeight: 700 }}>
        Être vivant à classer :
        <select className="svt-tri-select" value={choisie} onChange={(e) => { setChoisie(e.target.value); setReponses([]); }} style={{ minHeight: 40, borderRadius: 10, border: '1px solid var(--line)', padding: '0 8px' }}>
          {especes.map((e) => (
            <option key={e.nom}>{e.nom}</option>
          ))}
        </select>
      </label>
      {espece ? (
        <div className="svt-carte">
          <b>{espece.nom}</b>
          {espece.description}
        </div>
      ) : null}
      {chemin.length ? (
        <ol className="svt-chemin">
          {chemin.map((c, i) => (
            <li key={i}>
              {c.question} {c.reponse ? 'Oui.' : 'Non.'}
            </li>
          ))}
        </ol>
      ) : null}
      {!fini ? (
        <div className="svt-carte" aria-live="polite">
          <b>{noeud.question}</b>
          <div className="svt-barre">
            <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={() => setReponses([...reponses, true])}>
              Oui
            </button>
            <button type="button" className="btn-sym btn-sym-sm" onClick={() => setReponses([...reponses, false])}>
              Non
            </button>
          </div>
        </div>
      ) : (
        <p className="svt-bilan" role="status" data-ok={noeud.groupe === espece?.groupe ? 'oui' : 'non'}>
          La clé mène aux {noeud.groupe.toLowerCase()}.{' '}
          {noeud.groupe === espece?.groupe ? `C’est juste : ${espece.nom.toLowerCase()} fait partie des ${noeud.groupe.toLowerCase()}.` : 'Ce n’est pas le groupe attendu : relis la description et recommence.'}
        </p>
      )}
      <div className="svt-barre">
        <button type="button" className="btn-sym btn-sym-sm" onClick={() => setReponses([])} disabled={!reponses.length}>
          Recommencer
        </button>
      </div>
    </div>
  );
}
