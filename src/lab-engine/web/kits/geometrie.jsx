'use client';
// Kit « constructions géométriques » : feuille 2D, trousse d'instruments, lecture de
// l'instrument posé, mode d'emploi de l'instrument choisi, figure attendue.
import { useStore } from 'zustand';
import { Eraser, LocateFixed, Ruler, X, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurGeometrie } from '@/lab-engine/models/geometrie/moteur';
import Feuille2D from '../geometrie/Feuille2D';
import { creerInteractions, OUTILS_GEO } from '../geometrie/interactions';
import { Presentation } from '../circuit/Reglages';
import { nombreFr } from '@/lab-engine/core/unites';

/** Sélection vide partagée : un nouveau tableau à chaque lecture ferait boucler React. */
const AUCUNE = [];
const ICONES = { point: '×', regle: '📏', equerre: '📐', parallele: '∥', compas: '⌒', longueur: '↔', rapporteur: '◠', distance: '⊥', angle3: '∠', compasMesure: '◎', construireAngle: '∡', gomme: '⌫' };

function Trousse({ exp, store, actions }) {
  const mode = useStore(store, (s) => s.mode);
  const defiId = useStore(store, (s) => s.defiId);
  const outil = useStore(store, (s) => s.extra.outilGeo ?? 'point');
  const ajoutables = exp.boite ? exp.boite(mode, defiId).ajoutables : Object.keys(OUTILS_GEO);
  return (
    <div className="lb-boite" role="radiogroup" aria-label="Trousse de géométrie">
      {[...ajoutables, 'gomme'].map((o) => (
        <button key={o} type="button" role="radio" aria-checked={outil === o} className={`lb-boite-item gf-outil${outil === o ? ' is-on' : ''}`} onClick={() => actions.outil(o)} title={OUTILS_GEO[o].aide}>
          <span className="gf-outil-icone" aria-hidden="true">
            {ICONES[o]}
          </span>
          <span>{OUTILS_GEO[o].nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const instrument = useStore(store, (s) => s.montage.instrument);
  const b = (id, label, Icon, onClick) => (
    <button key={id} type="button" className="lb-outil lb-outil--icone" onClick={onClick} title={label}>
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils" role="toolbar" aria-label="Outils de la feuille">
      {instrument && (
        <button type="button" className="lb-outil" onClick={() => actions.retirerInstrument()}>
          <Ruler size={17} aria-hidden="true" />
          <span>Ranger l’instrument</span>
        </button>
      )}
      <button type="button" className="lb-outil" onClick={() => actions.outil('gomme')}>
        <Eraser size={17} aria-hidden="true" />
        <span>Gomme</span>
      </button>
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.8))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.25))}
      {b('recentrer', 'Recentrer la feuille', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

const ATTENDU = { point: 'un point', droite: 'une droite', objet: 'un objet' };

function EnCours({ store, actions }) {
  const outil = useStore(store, (s) => s.extra.outilGeo ?? 'point');
  const attente = useStore(store, (s) => s.extra.attente ?? AUCUNE);
  const f = useStore(store, (s) => s.montage);
  const ouverture = useStore(store, (s) => s.extra.ouverture ?? null);
  const def = OUTILS_GEO[outil];
  const nom = (a) => (a.type === 'point' ? f.points.find((p) => p.id === a.id)?.nom : f.droites.find((d) => d.id === a.id)?.nom) ?? '';
  if (!attente.length) return null;
  const reste = [...def.attend];
  for (const a of attente) reste.splice(reste.indexOf(a.type), 1);
  return (
    <div className="lb-fil" role="status">
      <span>
        <strong>{def.nom}</strong>
        {` : ${attente.map(nom).join(', ')} choisi(s), touche ${ATTENDU[reste[0]] ?? 'la suite'}.`}
        {outil === 'compas' && ouverture ? ` Ou touche encore ${nom(attente[0])} pour garder l’ouverture (${nombreFr(ouverture, 1)} cm).` : ''}
      </span>
      <button type="button" className="lb-lien" onClick={() => actions.annuler()}>
        <X size={13} aria-hidden="true" /> Annuler
      </button>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const lecture = useStore(store, (s) => s.resultat.lecture);
  const relations = useStore(store, (s) => s.resultat.relations);
  const f = useStore(store, (s) => s.montage);
  const nom = (id) => f.droites.find((d) => d.id === id)?.nom ?? id;
  return (
    <>
      <div className="md-carte" data-mesure="lecture">
        <span className="md-icone gf-outil-icone" aria-hidden="true">
          {lecture?.type === 'angle' ? '◠' : '↔'}
        </span>
        <div className="md-texte">
          <span className="md-titre">{lecture ? (lecture.type === 'angle' ? 'Angle (rapporteur)' : lecture.type === 'distance' ? 'Distance (équerre et règle)' : 'Longueur (règle graduée)') : 'Instrument'}</span>
          <span className="md-source">{lecture ? lecture.objets : 'Choisis Mesurer, Rapporteur ou Distance dans la trousse.'}</span>
        </div>
        <output className="md-valeur" aria-live="polite">
          {lecture ? (lecture.valeur === null ? '—' : nombreFr(lecture.valeur, lecture.unite === '°' ? 0 : 1)) : '—'}
          {lecture?.valeur !== null && lecture ? <small> {lecture.unite}</small> : null}
        </output>
      </div>
      {relations.length > 0 && (
        <ul className="gf-relations" aria-label="Relations reconnues entre les droites">
          {relations.slice(0, 6).map((r) => (
            <li key={`${r.a}-${r.b}`}>
              {nom(r.a)} {r.type === 'perpendiculaires' ? '⊥' : '//'} {nom(r.b)}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Reglages({ store }) {
  const outil = useStore(store, (s) => s.extra.outilGeo ?? 'point');
  const angleCible = useStore(store, (s) => s.extra.angleCible ?? 40);
  const rayonCible = useStore(store, (s) => s.extra.rayonCible ?? 3);
  const def = OUTILS_GEO[outil];
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">
          {def.nom} · {def.aide}
        </p>
        {outil === 'compasMesure' && (
          <label className="gf-angle-cible">
            <span>Écartement du compas</span>
            <input type="number" min="0.1" max="12" step="0.1" inputMode="decimal" value={rayonCible} data-reglage="rayon-cible" onChange={(e) => store.getState().ui({ extra: { ...store.getState().extra, rayonCible: e.target.value } })} />
            <span>cm</span>
          </label>
        )}
        {outil === 'construireAngle' && (
          <label className="gf-angle-cible">
            <span>Mesure de l’angle à construire</span>
            <input type="number" min="1" max="180" step="1" inputMode="numeric" value={angleCible} data-reglage="angle-cible" onChange={(e) => store.getState().ui({ extra: { ...store.getState().extra, angleCible: e.target.value } })} />
            <span>°</span>
          </label>
        )}
      </div>
      {def.equipement ? <Presentation type={def.equipement} /> : <p className="gd-note">Choisis un instrument dans la trousse pour lire son mode d’emploi.</p>}
    </div>
  );
}

/** Figure attendue décrite par l'expérience (repère 220 × 120) : cercles, lignes, points, textes. */
function FigureDecrite({ fig }) {
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label={fig.label}>
        <g fill="none" stroke="#0a2257" strokeWidth="1.6">
          {fig.elements.map((e, i) => {
            if (e.t === 'cercle') return <circle key={i} cx={e.cx} cy={e.cy} r={e.r} stroke={e.couleur ?? '#1553c1'} strokeDasharray={e.pointille ? '4 3' : undefined} />;
            if (e.t === 'ligne') return <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.couleur ?? '#0a2257'} strokeDasharray={e.pointille ? '4 3' : undefined} />;
            if (e.t === 'chemin') return <path key={i} d={e.d} stroke={e.couleur ?? '#0a2257'} fill={e.remplissage ?? 'none'} />;
            if (e.t === 'point') return <circle key={i} cx={e.x} cy={e.y} r="2.2" fill="#0a2257" stroke="none" />;
            return (
              <text key={i} x={e.x} y={e.y} fill={e.couleur ?? '#0a2257'} stroke="none" fontSize="10">
                {e.s}
              </text>
            );
          })}
        </g>
      </svg>
      {fig.note && <p className="gd-note">{fig.note}</p>}
    </>
  );
}

function Schema({ etat, exp }) {
  const defi = etat.mode === 'defi' ? etat.defiId : null;
  if (exp?.figureAttendue) return <FigureDecrite fig={exp.figureAttendue(etat.mode, defi)} />;
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label={defi === 'mediatrice' ? 'Figure attendue : deux cercles de même rayon centrés en E et F, et la droite qui passe par leurs points communs' : 'Figure attendue : (d), sa perpendiculaire passant par A avec le codage de l’angle droit, et la parallèle à (d) passant par B'}>
        {defi === 'mediatrice' ? (
          <g fill="none" stroke="#1553c1" strokeWidth="1.5">
            <circle cx="85" cy="60" r="45" strokeDasharray="4 3" />
            <circle cx="135" cy="60" r="45" strokeDasharray="4 3" />
            <line x1="110" y1="5" x2="110" y2="115" stroke="#0a2257" strokeWidth="2" />
            <line x1="85" y1="60" x2="135" y2="60" stroke="#c0392b" />
            <text x="78" y="74" fill="#0a2257" stroke="none" fontSize="11">E</text>
            <text x="137" y="74" fill="#0a2257" stroke="none" fontSize="11">F</text>
          </g>
        ) : (
          <g fill="none" stroke="#0a2257" strokeWidth="1.8">
            <line x1="10" y1="95" x2="210" y2="75" />
            <line x1="10" y1="45" x2="210" y2="25" stroke="#1f9d4c" />
            <line x1="96" y1="5" x2="108" y2="118" stroke="#1553c1" />
            <path d="M104 86 L112 85 L113 93" stroke="#1553c1" strokeWidth="1.2" />
            <text x="190" y="72" fill="#0a2257" stroke="none" fontSize="11">(d)</text>
            <text x="88" y="16" fill="#1553c1" stroke="none" fontSize="11">A</text>
          </g>
        )}
      </svg>
      <p className="gd-note">{defi === 'mediatrice' ? 'Les points communs des deux cercles sont à égale distance de E et de F : la droite qui les relie est la médiatrice de [EF].' : 'La perpendiculaire est codée par un petit carré. Deux droites parallèles ne se coupent jamais.'}</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => {
    const d = m.donnees;
    store.getState().annoncer(d ? 'succes' : 'info', d ? `Mesure n° ${m.n} enregistrée : ${d.texte}.` : `Mesure n° ${m.n} : aucun instrument n’est posé. Choisis Mesurer, Rapporteur ou Distance.`);
  };
}

const kitGeometrie = {
  moteur: moteurGeometrie,
  Vue3D: null,
  Vue2D: Feuille2D,
  creerInteractions,
  Boite: Trousse,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Figure attendue',
  apresEnregistrement,
  graphique: false,
  libre: 'Mode libre : construis tes propres figures avec la trousse.',
};

export default kitGeometrie;
