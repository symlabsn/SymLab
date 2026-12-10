'use client';
// Guided Laboratory Assistant : hypothèse, protocole pas à pas (chaque étape est validée par
// ce que l'élève a réellement fait sur la paillasse), pistes du mode libre, défis.
import { useState } from 'react';
import { useStore } from 'zustand';
import { Check, CircleHelp, Trophy } from 'lucide-react';
import { defiReussi } from '@/lab-engine/core/evaluation';

function Hypothese({ exp, store }) {
  const hypothese = useStore(store, (s) => s.hypothese);
  return (
    <fieldset className="gd-hypothese">
      <legend>Ton hypothèse</legend>
      <p>{exp.hypothese.question}</p>
      {exp.hypothese.propositions.map((p) => (
        <label key={p} className="gd-choix">
          <input type="radio" name="hypothese" checked={hypothese === p} onChange={() => store.getState().ecrire('hypothese', p)} />
          <span>{p}</span>
        </label>
      ))}
      <p className="gd-note">Tu la confronteras à tes mesures à la fin.</p>
    </fieldset>
  );
}

function Etapes({ exp, prog }) {
  const [ouverte, setOuverte] = useState(null);
  const [aide, setAide] = useState(null);
  return (
    <ol className="gd-etapes">
      {exp.protocole.map((e, i) => {
        const fait = prog.etapes[i].fait;
        const courante = i === prog.courante;
        const visible = ouverte === null ? courante : ouverte === e.id;
        return (
          <li key={e.id} className={`gd-etape${fait ? ' is-fait' : ''}${courante ? ' is-courante' : ''}`} aria-current={courante ? 'step' : undefined}>
            <button type="button" className="gd-etape-tete" aria-expanded={visible} onClick={() => setOuverte(visible ? '' : e.id)}>
              <span className="gd-num" aria-hidden="true">
                {fait ? <Check size={14} /> : i + 1}
              </span>
              <span>{e.titre}</span>
              <span className="sr-only">{fait ? ' (fait)' : courante ? ' (étape en cours)' : ''}</span>
            </button>
            {visible && (
              <div className="gd-etape-corps">
                <p>{e.consigne}</p>
                {aide === e.id ? (
                  <p className="gd-aide">{e.aide}</p>
                ) : (
                  <button type="button" className="lb-lien" onClick={() => setAide(e.id)}>
                    <CircleHelp size={15} aria-hidden="true" /> Besoin d’aide ?
                  </button>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Defi({ exp, store }) {
  const defiId = useStore(store, (s) => s.defiId);
  const reponseDefi = useStore(store, (s) => s.reponseDefi);
  const [verdict, setVerdict] = useState(null);
  const d = exp.defis.find((x) => x.id === defiId) ?? exp.defis[0];
  return (
    <div className="gd-defi">
      <div className="gd-defis" role="radiogroup" aria-label="Choix du défi">
        {exp.defis.map((x) => (
          <button
            key={x.id}
            type="button"
            role="radio"
            aria-checked={x.id === d.id}
            className={`rg-puce${x.id === d.id ? ' rg-puce--on' : ''}`}
            onClick={() => {
              setVerdict(null);
              store.getState().changerMode('defi', x.id);
            }}
          >
            {x.titre}
          </button>
        ))}
      </div>
      <p className="gd-enonce">{d.enonce}</p>
      {d.reponse && (
        <label className="gd-reponse">
          <span>{d.reponse.label}</span>
          <input inputMode="decimal" value={reponseDefi} onChange={(e) => store.getState().ecrire('reponseDefi', e.target.value)} placeholder="ex. 220" />
          <span>{d.reponse.unite}</span>
        </label>
      )}
      <button type="button" className="lb-btn lb-btn--plein" onClick={() => setVerdict(defiReussi(exp, store.getState()))}>
        <Trophy size={16} aria-hidden="true" /> Vérifier
      </button>
      {verdict && (
        <p className={verdict.ok ? 'gd-ok' : 'gd-pasencore'} role="status">
          {verdict.message}
        </p>
      )}
    </div>
  );
}

export default function Guide({ exp, store, prog }) {
  const mode = useStore(store, (s) => s.mode);
  if (mode === 'defi') return <Defi exp={exp} store={store} />;
  if (mode === 'libre') {
    return (
      <div className="gd-libre">
        <p>Mode libre : ajoute du matériel, réalise tes propres montages et vérifie tes idées. Les calculs restent ceux du modèle, avec ses limites.</p>
        {exp.pistesLibres?.length > 0 && (
          <ul>
            {exp.pistesLibres.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  return (
    <div className="gd">
      <p className="gd-problematique">
        <strong>Problématique : </strong>
        {exp.problematique}
      </p>
      <Hypothese exp={exp} store={store} />
      <Etapes exp={exp} prog={prog} />
    </div>
  );
}
