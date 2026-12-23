'use client';
// Panneau d'observation : l'oculaire en direct (glisser la lame, toucher une structure), la mise au
// point, la lampe et les objectifs ; l'identification des structures ; les photos à légender.
import { useState } from 'react';
import { useStore } from 'zustand';
import { Camera, Check, Crosshair, Droplet, Droplets, Maximize2, Minimize2, Minus, Plus, Trash2, X } from 'lucide-react';
import * as C from '@/lab-engine/models/cellules/modele';
import Champ from './Champ';
import Photo, { titrePhoto } from './Photo';

const ONGLETS = [
  ['observer', 'Observer'],
  ['identifier', 'Identifier'],
  ['photos', 'Photos'],
];

/** Pourquoi une structure ne peut pas encore être trouvée. */
function obstacle(m, s) {
  if (!C.nette(m)) return 'Règle d’abord une image nette et bien éclairée.';
  if (m.objectif < s.des) return `Trop petit à ce grossissement : passe à l’objectif ×${s.des}.`;
  if (s.colore && !m.colorant) return 'Presque invisible sans colorant : colore la préparation.';
  return null;
}

function Curseur({ id, label, valeur, onChange, etat }) {
  return (
    <label className="cm-curseur">
      <span>
        {label} <b>{etat}</b>
      </span>
      <input type="range" min="0" max="100" step="1" value={valeur} data-curseur={id} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={etat} />
    </label>
  );
}

export function ReglagesOptiques({ m, actions }) {
  const f = C.flou(m);
  const e = C.exposition(m);
  return (
    <div className="cm-curseurs">
      <Curseur id="mise-au-point" label="Mise au point" valeur={m.vis} onChange={actions.reglerVis} etat={!m.prep ? '—' : f === 0 ? 'nette' : f < 8 ? 'presque' : 'floue'} />
      <Curseur id="lumiere" label="Lumière" valeur={m.lumiere} onChange={actions.eclairer} etat={e === 'bonne' ? 'bonne' : e === 'sombre' ? 'trop faible' : 'trop forte'} />
    </div>
  );
}

/** Choix de la lame, colorant et huile : pour travailler en plein écran sans les panneaux voisins. */
function Lame({ m, actions }) {
  return (
    <div className="cm-lame">
      <select value={m.prep ?? ''} onChange={(e) => actions.placer(e.target.value)} aria-label="Lame à observer" data-choix-lame>
        <option value="">Choisir une lame…</option>
        {Object.entries(C.NOM_FAMILLE).map(([f, nom]) => (
          <optgroup key={f} label={nom}>
            {C.PREPARATIONS.filter((p) => C.FICHE_PREPARATION[p].famille === f).map((p) => (
              <option key={p} value={p}>
                {C.COURT_PREPARATION[p]}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <button type="button" className="cm-puce" onClick={() => actions.colorer()}>
        <Droplet size={14} aria-hidden="true" /> Colorer
      </button>
      <button type="button" className="cm-puce" onClick={() => actions.huiler()}>
        <Droplets size={14} aria-hidden="true" /> Huile
      </button>
    </div>
  );
}

function Observer({ m, actions }) {
  return (
    <>
      <Lame m={m} actions={actions} />
      <div className="cm-objectifs" role="radiogroup" aria-label="Objectif">
        {C.OBJECTIFS.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={m.objectif === o} aria-disabled={!C.objectifPermis(m, o)} className={`cm-objectif cm-objectif--${o}${m.objectif === o ? ' is-on' : ''}${C.objectifPermis(m, o) ? '' : ' is-inutile'}`} data-objectif={o} onClick={() => actions.objectif(o)}>
            ×{o * C.OCULAIRE}
          </button>
        ))}
      </div>
      <ReglagesOptiques m={m} actions={actions} />
    </>
  );
}

function Identifier({ m, cible, actions }) {
  if (!m.prep) return <p className="cm-aide">Pose une lame pour chercher ses structures.</p>;
  const liste = C.STRUCTURES_LAME[m.prep];
  const trouvees = m.identifiees[m.prep] ?? [];
  const s = liste.find((x) => x.id === cible) ?? liste.find((x) => !trouvees.includes(x.id)) ?? null;
  const gene = s && !trouvees.includes(s.id) ? obstacle(m, s) : null;
  return (
    <div className="cm-identifier">
      <p className="cm-aide" aria-live="polite">
        {!s || trouvees.length === liste.length ? (
          <b>Tout est trouvé sur cette lame : {liste.length} sur {liste.length}.</b>
        ) : (
          <>
            Touche dans l’image : <b>{s.nom}</b>. {gene ?? ''}
          </>
        )}
      </p>
      <div className="cm-puces">
        {liste.map((x) => {
          const ok = trouvees.includes(x.id);
          return (
            <button key={x.id} type="button" className={`cm-puce${ok ? ' is-ok' : ''}${s?.id === x.id && !ok ? ' is-on' : ''}`} data-structure={x.id} onClick={() => actions.chercher(x.id)}>
              {ok && <Check size={13} aria-hidden="true" />} {x.nom}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Photos({ m, n, brouillon, actions }) {
  const [texte, setTexte] = useState('');
  const c = m.captures.find((x) => x.n === n) ?? m.captures.at(-1) ?? null;
  if (!c) return <p className="cm-aide">Aucune photo pour l’instant. Règle une belle image, puis « Capturer l’image ».</p>;
  const poser = () => {
    if (brouillon && texte.trim()) {
      actions.legender(c.n, brouillon.x, brouillon.y, texte);
      setTexte('');
    }
  };
  return (
    <div className="cm-photos">
      <div className="cm-vignettes">
        {m.captures.map((x) => (
          <button key={x.n} type="button" className={`cm-vignette${x.n === c.n ? ' is-on' : ''}`} onClick={() => actions.voirPhoto(x.n)} aria-label={titrePhoto(x)} aria-pressed={x.n === c.n}>
            <Photo c={x} petit />
          </button>
        ))}
      </div>
      {brouillon ? (
        <form
          className="cm-legender"
          onSubmit={(e) => {
            e.preventDefault();
            poser();
          }}
        >
          <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Nom de la structure" aria-label="Texte de la légende" maxLength={40} data-champ-legende autoFocus />
          <button type="submit" className="lb-btn lb-btn--plein">
            Poser
          </button>
        </form>
      ) : (
        <p className="cm-aide">{c.legendes.length >= C.LEGENDES_MAX ? 'Cette photo a déjà toutes ses légendes.' : 'Touche la photo à l’endroit à légender.'}</p>
      )}
      <ol className="cm-legendes">
        {c.legendes.map((l, i) => (
          <li key={i}>
            {l.texte}
            <button type="button" onClick={() => actions.retirerLegende(c.n, i)} aria-label={`Retirer la légende ${i + 1}`}>
              <X size={12} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <textarea value={c.commentaire} onChange={(e) => actions.commenter(c.n, e.target.value)} placeholder="Ce que j’observe…" aria-label="Commentaire de la photo" rows={2} />
      <button type="button" className="cm-lien" onClick={() => actions.supprimerPhoto(c.n)}>
        <Trash2 size={13} aria-hidden="true" /> Supprimer cette photo
      </button>
    </div>
  );
}

/** `mode` : 'cote' (posé à droite de la scène), 'grand' (plein cadre), 'rond' (vignette). */
export default function Observation({ store, actions, fixe = false }) {
  const m = useStore(store, (s) => s.montage);
  const grand = useStore(store, (s) => !!s.extra?.oculaire);
  const onglet = useStore(store, (s) => s.extra?.onglet ?? 'observer');
  const cible = useStore(store, (s) => s.extra?.cible ?? null);
  const touche = useStore(store, (s) => s.extra?.touche ?? null);
  const n = useStore(store, (s) => s.extra?.photo ?? null);
  const brouillon = useStore(store, (s) => s.extra?.brouillon ?? null);
  const maquette = useStore(store, (s) => s.extra?.station === 'maquette');
  const photo = onglet === 'photos' ? (m.captures.find((x) => x.n === n) ?? m.captures.at(-1) ?? null) : null;
  const info = touche && m.prep && touche.id ? C.structureLame(m.prep, touche.id) : null;
  return (
    <section className={`cm-obs${grand ? ' is-grand' : ''}${fixe ? ' is-fixe' : ''}${maquette && !grand ? ' is-retire' : ''}`} aria-label="Observation au microscope" data-observation={grand ? 'grand' : 'cote'}>
      <header className="cm-obs-tete">
        <div className="cm-obs-onglets" role="tablist" aria-label="Observation">
          {ONGLETS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={onglet === id} className={onglet === id ? 'is-on' : ''} data-obs={id} onClick={() => actions.ongletObs(id)}>
              {label}
              {id === 'photos' && m.captures.length > 0 && <i>{m.captures.length}</i>}
              {id === 'identifier' && m.prep && (
                <i>
                  {m.identifiees[m.prep]?.length ?? 0}/{C.STRUCTURES_LAME[m.prep].length}
                </i>
              )}
            </button>
          ))}
        </div>
        {!fixe && (
          <button type="button" className="cm-obs-taille" onClick={() => actions.oculaire()} aria-label={grand ? 'Réduire la vue de l’oculaire' : 'Regarder dans l’oculaire'} data-oculaire={grand ? 'grand' : 'petit'}>
            {grand ? <Minimize2 size={17} aria-hidden="true" /> : <Maximize2 size={17} aria-hidden="true" />}
          </button>
        )}
      </header>
      <div className="cm-obs-corps">
        <div className="cm-obs-image">
          {photo ? (
            <Photo key={photo.n} c={photo} onToucher={actions.pointerPhoto} brouillon={brouillon} />
          ) : (
            <Champ m={m} onCentrer={actions.centrer} onToucher={actions.toucher}>
              {touche && (
                <span className={`cm-touche${touche.ok === false ? ' is-faux' : ' is-juste'}`} style={{ left: `${touche.x * 100}%`, top: `${touche.y * 100}%` }} aria-hidden="true" />
              )}
            </Champ>
          )}
          <span className="cm-gross" data-grossissement>
            {photo ? titrePhoto(photo) : `×${C.OCULAIRE * m.objectif}`}
          </span>
          {!photo && (
            <div className="cm-obs-boutons">
              <button type="button" onClick={() => actions.grossir(1)} aria-label="Objectif plus fort">
                <Plus size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => actions.grossir(-1)} aria-label="Objectif plus faible">
                <Minus size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => actions.centrer(0, 0)} aria-label="Recentrer la lame">
                <Crosshair size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <div className="cm-obs-suite">
          {onglet !== 'photos' && (
            <p className="cm-info" aria-live="polite" data-info={touche?.id ?? ''}>
              {touche?.message ? <b>{touche.message} </b> : null}
              {info ? (
                <>
                  <b>{info.nom}.</b> {info.role}
                </>
              ) : !touche?.message ? (
                m.prep ? C.FICHE_PREPARATION[m.prep].aVoir : 'Choisis une lame, puis règle la mise au point et la lumière.'
              ) : null}
            </p>
          )}
          {onglet === 'observer' && <Observer m={m} actions={actions} />}
          {onglet === 'identifier' && <Identifier m={m} cible={cible} actions={actions} />}
          {onglet === 'photos' && <Photos m={m} n={n} brouillon={brouillon} actions={actions} />}
          {onglet !== 'photos' && (
            <button type="button" className="cm-capturer" onClick={actions.photographier} data-capturer>
              <Camera size={18} aria-hidden="true" /> Capturer l’image
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
