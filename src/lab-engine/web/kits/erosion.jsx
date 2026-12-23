'use client';
// Kit « paysages et érosion » (SVT 6e, L12) : quatre paysages en relief à relever, à comparer et à
// dater, puis le bac à érosion (roches, végétation, averses, vent, hauteurs mesurées).
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Building2, CloudRain, Columns2, Eye, History, Layers, Map as Carte, Mountain, RotateCcw, Ruler, Sprout, Trees, Waves, Wind } from 'lucide-react';
import { moteurErosion } from '@/lab-engine/models/erosion/moteur';
import { BANDES, NOM_ROCHE, commencee, texteCm } from '@/lab-engine/models/erosion/modele';
import * as P from '@/lab-engine/models/erosion/paysages';
import { equipement } from '@/lab-engine/equipement/catalogue';
import CarteObservation from '../erosion/CarteObservation';
import Vue2D from '../erosion/Vue2D';
import { creerInteractions } from '../erosion/interactions';
import { NOM_COUCHES } from '../erosion/terrains';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../erosion/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des paysages en 3D…</div> });
const MATERIEL = ['diorama-paysages', 'carte-observation', 'bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants'];
const ICONE_LIEU = { littoral: Waves, vallee: Sprout, savane: Trees, ville: Building2 };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone er-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, { on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const sep = (k) => <span key={k} className="am-separateur" aria-hidden="true" />;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les paysages">
      {b('station-paysages', 'Paysages', Mountain, () => actions.allerA('paysages'), { on: m.station === 'paysages' })}
      {b('station-comparer', 'Comparer', Columns2, () => actions.allerA('comparer'), { on: m.station === 'comparer' })}
      {b('station-bac', 'Érosion', Layers, () => actions.allerA('bac'), { on: m.station === 'bac' })}
      {sep('a')}
      {m.station !== 'bac' && P.EPOQUES.map((e) => b(`epoque-${e}`, P.NOM_EPOQUE[e], History, () => actions.choisirEpoque(e), { on: m.epoque === e }))}
      {m.station === 'paysages' && (
        <>
          {sep('b')}
          {P.LIEUX.map((l) => b(`lieu-${l}`, P.PAYSAGES[l].court, ICONE_LIEU[l], () => actions.choisirLieu(l), { on: m.lieu === l }))}
          {sep('c')}
          {P.POINTS.map((p) => b(`point-${p}`, P.NOM_POINT[p], p === 'ciel' ? Carte : Eye, () => actions.choisirPoint(p), { on: m.point === p }))}
        </>
      )}
      {m.station === 'bac' && (
        <>
          {b('averse', 'Une averse', CloudRain, () => actions.averse(1))}
          {b('averses-5', '5 averses', CloudRain, () => actions.averse(5))}
          {b('vent', 'Coup de vent', Wind, () => actions.vent())}
          {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
        </>
      )}
    </div>
  );
}

const AVIS = [['homme', 'Oui, par l’Homme'], ['nature', 'Oui, par la nature'], ['inchange', 'Non']];
/** Panneau posé sur la scène : l'élément touché, sa catégorie, ce qui a changé. */
function EnCours({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const id = useStore(store, (s) => s.extra?.element ?? null);
  if (m.station === 'bac')
    return (
      <div className="lb-fil cu-frise">
        <strong className="cu-frise-texte qs-eau">
          {m.averses} averse(s), {m.coupsDeVent} coup(s) de vent
          <small>hauteur de départ de chaque bande : 10 cm</small>
        </strong>
      </div>
    );
  if (m.station === 'comparer')
    return (
      <div className="lb-fil cu-frise">
        <strong className="cu-frise-texte qs-eau">
          {m.comparaison.map((l) => P.PAYSAGES[l].court).join(' et ')}, {P.NOM_EPOQUE[m.epoque].toLowerCase()}
          <small>choisis les deux paysages dans « Réglages »</small>
        </strong>
      </div>
    );
  const b = P.bilan(m, m.lieu);
  const e = id ? P.element(m.lieu, id) : null;
  if (!e)
    return (
      <div className="lb-fil cu-frise">
        <strong className="cu-frise-texte qs-eau">
          {P.PAYSAGES[m.lieu].nom}, {P.NOM_EPOQUE[m.epoque].toLowerCase()}
          <small>
            {b.justes} élément(s) relevé(s) sur {b.total} : touche une épingle
          </small>
        </strong>
      </div>
    );
  const choix = m.releves[m.lieu]?.[id];
  const juste = P.releveJuste(m, m.lieu, id);
  const avis = m.changements[m.lieu]?.[id];
  const avisJuste = P.changementJuste(m, m.lieu, id);
  return (
    <div className="lb-fil pg-panneau" data-element={id} aria-live="polite">
      <strong className="pg-nom">
        {e.nom}
        {m.point === 'sol' && <small> · {P.planDe(e)}</small>}
      </strong>
      <div className="pg-choix" role="group" aria-label={`Catégorie : ${e.nom}`}>
        {P.CATEGORIES.map((c) => (
          <button key={c} type="button" data-categorie={c} aria-pressed={choix === c} className={`pg-bouton pg-bouton--${c}${choix === c ? (juste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.annoter(c)}>
            {c === 'humain' ? 'Humain' : P.NOM_CATEGORIE[c]}
          </button>
        ))}
      </div>
      {juste && (
        <>
          <span className="pg-question">A-t-il changé depuis autrefois ?</span>
          <div className="pg-choix" role="group" aria-label="Changement">
            {AVIS.map(([a, nom]) => (
              <button key={a} type="button" data-avis={a} aria-pressed={avis === a} className={`pg-bouton${avis === a ? (avisJuste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.juger(a)}>
                {nom}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const carte = (id, titre, source, valeur, Icon = Ruler) => (
  <div className="md-carte" data-mesure={id} key={id}>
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
const ICONE_CATEGORIE = { relief: Mountain, eau: Waves, vegetation: Trees, humain: Building2 };

/** Tableau de comparaison : seulement ce que l'élève a relevé. */
function TableauComparaison({ m }) {
  const [a, b] = m.comparaison.map((l) => P.bilan(m, l));
  const cellule = (l) => (l.length ? l.join(', ') : 'à relever');
  return (
    <table className="qs-table" data-comparaison={m.comparaison.join('-')}>
      <thead>
        <tr>
          <th scope="col"> </th>
          <th scope="col">{P.PAYSAGES[a.lieu].court}</th>
          <th scope="col">{P.PAYSAGES[b.lieu].court}</th>
        </tr>
      </thead>
      <tbody>
        {P.CATEGORIES.map((c) => (
          <tr key={c}>
            <th scope="row">{P.NOM_CATEGORIE[c]}</th>
            <td>{cellule(a.parCategorie[c])}</td>
            <td>{cellule(b.parCategorie[c])}</td>
          </tr>
        ))}
        <tr>
          <th scope="row">Transformations</th>
          {[a, b].map((x) => (
            <td key={x.lieu}>
              {x.transformations} trouvée(s) sur {P.nombreTransformations(x.lieu)}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const m = useStore(store, (s) => s.montage);
  if (m.station === 'comparer') return <TableauComparaison m={m} />;
  if (m.station === 'paysages') {
    const b = P.bilan(m, m.lieu);
    const total = (c) => P.PAYSAGES[m.lieu].elements.filter((e) => e.categorie === c).length;
    return (
      <>
        {P.CATEGORIES.map((c) => carte(`releve-${c}`, P.NOM_CATEGORIE[c], b.parCategorie[c].join(', ') || 'rien de relevé', `${b.parCategorie[c].length} / ${total(c)}`, ICONE_CATEGORIE[c]))}
        {carte('transformations', 'Transformations', 'éléments qui ont changé, avec la bonne cause', `${b.transformations} / ${P.nombreTransformations(m.lieu)}`, History)}
      </>
    );
  }
  return (
    <>
      {BANDES.map((b) => carte(`bande-${b}`, `Bande ${b}`, 'hauteur à la règle (au départ 10 cm)', texteCm(r.hauteurs[b])))}
      {carte('bassin', 'Bassin', 'épaisseur des dépôts', texteCm(r.bassin))}
      {carte('dune', 'Dune', 'hauteur du sable poussé par le vent', texteCm(r.dune))}
    </>
  );
}

/** Fiche d'observation : tous les éléments du paysage, à relever sans passer par la 3D. */
function FicheObservation({ m, actions, choisi }) {
  const p = P.PAYSAGES[m.lieu];
  return (
    <>
      <p className="gd-note">
        <strong>{p.nom}</strong> ({p.lieu}). {p.resume}
      </p>
      <ul className="pg-liste" aria-label="Éléments du paysage">
        {p.elements.map((e, i) => {
          const la = P.visible(e, m.epoque);
          const c = m.releves[m.lieu]?.[e.id];
          return (
            <li key={e.id}>
              <button type="button" data-element-liste={e.id} disabled={!la} aria-pressed={choisi === e.id} className={`pg-ligne${choisi === e.id ? ' is-on' : ''}`} onClick={() => actions.choisirElement(e.id)}>
                <span className={`pg-pastille${c ? ` pg-pastille--${c}` : ''}`}>{i + 1}</span>
                <span>{e.nom}</span>
                <small>{!la ? 'absent à cette époque' : c ? (P.releveJuste(m, m.lieu, e.id) ? P.NOM_CATEGORIE[c] : 'à revoir') : 'à relever'}</small>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="gd-note">Sous le sol de la maquette : {NOM_COUCHES[m.lieu].join(', puis ')}.</p>
    </>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const element = useStore(store, (s) => s.extra?.element ?? null);
  const fige = commencee(m);
  const fiche = sel && equipement(sel) ? sel : m.station === 'bac' ? 'bac-erosion' : 'diorama-paysages';
  if (m.station === 'paysages')
    return (
      <div className="rg">
        <FicheObservation m={m} actions={actions} choisi={element} />
        <Presentation type={fiche} />
      </div>
    );
  if (m.station === 'comparer')
    return (
      <div className="rg">
        {[0, 1].map((k) => (
          <label className="gf-angle-cible" key={k}>
            <span>{k ? 'Paysage 2' : 'Paysage 1'}</span>
            <select value={m.comparaison[k]} data-reglage={`comparer-${k + 1}`} onChange={(e) => actions.choisirComparaison(k, e.target.value)}>
              {P.LIEUX.map((l) => (
                <option key={l} value={l}>
                  {P.PAYSAGES[l].nom}
                </option>
              ))}
            </select>
          </label>
        ))}
        <p className="gd-note">Le tableau de « Mesures » se remplit avec les éléments que tu as déjà relevés dans « Paysages ».</p>
        <Presentation type={fiche} />
      </div>
    );
  return (
    <div className="rg">
      <label className="qs-mesure">
        <input type="checkbox" checked={m.pluieForte} data-reglage="pluie-forte" onChange={(e) => actions.pluieForte(e.target.checked)} />
        <span>Averses fortes (arrosoir à gros débit)</span>
      </label>
      {fige && <p className="gd-note">Érosion commencée : les bandes sont verrouillées jusqu’à « Recommencer ».</p>}
      {BANDES.map((b) => (
        <div className="rg-bloc" key={b}>
          <p className="gd-note">
            <strong>Bande {b}</strong>
          </p>
          <label className="gf-angle-cible">
            <span>Roche</span>
            <select value={m.bandes[b].roche} disabled={fige} data-reglage={`${b}-roche`} onChange={(e) => actions.regler(b, { roche: e.target.value })}>
              {Object.entries(NOM_ROCHE).map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="qs-mesure">
            <input type="checkbox" checked={m.bandes[b].vegetation} disabled={fige} data-reglage={`${b}-vegetation`} onChange={(e) => actions.regler(b, { vegetation: e.target.checked })} />
            <span>Végétation</span>
          </label>
        </div>
      ))}
      <Presentation type={fiche} />
    </div>
  );
}

function Schema({ etat }) {
  const m = etat.montage;
  if (m.station !== 'bac')
    return (
      <>
        <CarteObservation m={m} lieu={m.station === 'comparer' ? m.comparaison[0] : m.lieu} />
        <p className="gd-note">La carte se colore quand tu relèves un élément. Les numéros sont ceux de la fiche d’observation.</p>
      </>
    );
  return (
    <>
      <svg viewBox="0 0 240 90" className="gf-schema" role="img" aria-label="Roche dure en relief, roche tendre en creux">
        <path d="M10 70 L60 70 L70 30 L110 30 L120 70 L150 70 Q 175 80 200 70 L230 70 L230 85 L10 85 Z" fill="#e2c98f" />
        <rect x="70" y="30" width="40" height="55" fill="#4b4f58" />
        <text x="90" y="24" textAnchor="middle" fontSize="8">
          roche dure : relief
        </text>
        <text x="175" y="62" textAnchor="middle" fontSize="8">
          roche tendre : creux
        </text>
      </svg>
      <p className="gd-note">L’eau, le vent, les variations de température et les êtres vivants usent les roches. Les roches dures résistent et forment les reliefs ; la végétation protège le sol.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitErosion = {
  moteur: moteurErosion,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Carte et schéma',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : explore les quatre paysages à deux époques, compare-les, puis compose ta maquette et observe l’érosion.',
};

export default kitErosion;
