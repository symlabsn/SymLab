'use client';
// Pièces communes aux kits de mathématiques : boîte à matériel, bouton de geste, frise d'état,
// carte de mesure, curseur et puces de choix.
import { useStore } from 'zustand';
import { equipement } from '@/lab-engine/equipement/catalogue';

export function Materiel({ exp, store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {exp.materiel.map(({ equipement: m }) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone fg-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

export function Bouton({ id, label, Icon, onClick, on, desactive = false }) {
  return (
    <button type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id} aria-pressed={on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
}
export const Separateur = () => <span className="am-separateur" aria-hidden="true" />;

export function Frise({ titre, note, children }) {
  return (
    <div className="lb-fil cu-frise fg-nature" aria-live="polite">
      <strong className="cu-frise-texte qs-eau">
        {titre}
        <small>{note}</small>
      </strong>
      {children}
    </div>
  );
}

export function Carte({ id, Icon, titre, source, valeur }) {
  return (
    <div className="md-carte" data-mesure={id}>
      <span className="md-icone" aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className="md-texte">
        <span className="md-titre">{titre}</span>
        <span className="md-source">{source}</span>
      </div>
      <output className="md-valeur" aria-live="polite">
        {valeur}
      </output>
    </div>
  );
}

export function Curseur({ id, nom, valeur, min, max, pas = 1, texte, onChange }) {
  return (
    <label className="rg-rangee">
      <span style={{ minWidth: 112, fontWeight: 700 }}>{nom}</span>
      <input type="range" min={min} max={max} step={pas} value={valeur} data-reglage={id} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{texte ?? String(valeur).replace('.', ',')}</output>
    </label>
  );
}

/** Choix exclusif : `options` = [[valeur, libellé], …] ; `attribut` : nom de l'attribut data-…. */
export function Puces({ options, valeur, attribut, onChange }) {
  return (
    <div className="rg-rangee">
      {options.map(([v, l]) => (
        <button key={v} type="button" className={`rg-puce${v === valeur ? ' rg-puce--on' : ''}`} aria-pressed={v === valeur} {...{ [`data-${attribut}`]: v }} onClick={() => onChange(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}
