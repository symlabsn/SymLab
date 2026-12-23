'use client';
// Measurement and Observation Engine (vue) : enregistrer une mesure, tableau de mesures tiré
// de l'expérience (exp.analyse), export CSV, observations écrites par l'élève.
import { useMemo, useState } from 'react';
import { useStore } from 'zustand';
import { Download, Save, Trash2 } from 'lucide-react';
import { versCSV } from '@/lab-engine/core/graphes';

export function telecharger(nom, texte, type = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob(['﻿', texte], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function BoutonEnregistrer({ store, apresEnregistrement }) {
  const n = useStore(store, (s) => (s.mesures.at(-1)?.n ?? 0) + 1);
  return (
    <button
      type="button"
      className="lb-btn lb-btn--plein tm-enregistrer"
      onClick={() => {
        const m = store.getState().enregistrerMesure();
        apresEnregistrement?.(m);
      }}
    >
      <Save size={18} aria-hidden="true" /> Enregistrer la mesure n° {n}
    </button>
  );
}

export default function TableauMesures({ exp, store }) {
  const mesures = useStore(store, (s) => s.mesures);
  // Certains ateliers ont un tableau par station (paysages, bac à érosion…).
  const station = useStore(store, (s) => s.montage?.station);
  const analyse = useMemo(() => exp.analyse(store.getState()), [exp, store, mesures, station]); // eslint-disable-line react-hooks/exhaustive-deps
  if (mesures.length === 0) return <p className="tm-vide">Aucune mesure enregistrée. Fais une mesure, lis-la, puis touche « Enregistrer la mesure ».</p>;
  // La première colonne porte le numéro de la mesure : une mesure peut remplir deux lignes, ou aucune.
  const numero = (l, i) => mesures.find((m) => String(m.n) === l[0])?.n ?? mesures[i]?.n;
  return (
    <div className="tm">
      <div className="tm-defile" tabIndex={0} aria-label="Tableau de mesures">
        <table>
          <thead>
            <tr>
              {analyse.colonnes.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
              <th scope="col">
                <span className="sr-only">Supprimer</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {analyse.lignes.map((l, i) => (
              <tr key={`${numero(l, i)}-${i}`}>
                {l.map((v, k) => (
                  <td key={k} className={k === l.length - 1 ? 'tm-remarque' : undefined}>
                    {v}
                  </td>
                ))}
                <td>
                  <button type="button" className="lb-icone" aria-label={`Supprimer la mesure n° ${numero(l, i)}`} onClick={() => store.getState().supprimerMesure(numero(l, i))}>
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className="lb-lien" onClick={() => telecharger(`${exp.id}-mesures.csv`, versCSV(analyse.colonnes, analyse.lignes))}>
        <Download size={15} aria-hidden="true" /> Exporter le tableau (CSV)
      </button>
    </div>
  );
}

export function Observations({ store }) {
  const observations = useStore(store, (s) => s.observations);
  const [texte, setTexte] = useState('');
  return (
    <div className="ob">
      <form
        className="ob-form"
        onSubmit={(e) => {
          e.preventDefault();
          store.getState().ajouterObservation(texte);
          setTexte('');
        }}
      >
        <label htmlFor="ob-texte" className="sr-only">
          Nouvelle observation
        </label>
        <input id="ob-texte" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Ce que tu observes (lampe, écrans, interrupteur…)" maxLength={300} />
        <button type="submit" className="lb-btn" disabled={!texte.trim()}>
          Noter
        </button>
      </form>
      {observations.length > 0 && (
        <ol className="ob-liste">
          {observations.map((o, i) => (
            <li key={`${i}-${o}`}>
              <span>{o}</span>
              <button type="button" className="lb-icone" aria-label={`Supprimer l’observation ${i + 1}`} onClick={() => store.getState().supprimerObservation(i)}>
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
