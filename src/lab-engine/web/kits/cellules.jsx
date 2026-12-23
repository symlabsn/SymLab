'use client';
// Kit « microscope optique » (SVT 6e, L7, fiche SV6-07) : lame, objectif, mise au point,
// coloration, comptages, oculaire ; maquettes de cellules à annoter ; division étape par étape.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Camera, ChevronDown, ChevronLeft, ChevronRight, ChevronsDown, ChevronsUp, ChevronUp, Droplet, Droplets, Eye, Layers, LocateFixed, MoveHorizontal, Play, Square, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCellules } from '@/lab-engine/models/cellules/moteur';
import * as C from '@/lab-engine/models/cellules/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { ReglagesOptiques } from '../cellules/Observation';
import Vue2D from '../cellules/Vue2D';
import { creerInteractions } from '../cellules/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../cellules/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du microscope en 3D…</div> });
const MATERIEL = ['microscope', 'lames', 'bleu-methylene', 'maquette-cellule'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone mc-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const grand = useStore(store, (s) => !!s.extra?.oculaire);
  const lecture = useStore(store, (s) => !!s.extra?.lecture);
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes au microscope et sur la maquette">
      {b('oculaire', 'Oculaire', Eye, () => actions.oculaire(), grand)}
      {b('macro-plus', 'Macro +', ChevronsUp, () => actions.vis(5))}
      {b('macro-moins', 'Macro −', ChevronsDown, () => actions.vis(-5))}
      {b('micro-plus', 'Micro +', ChevronUp, () => actions.vis(1))}
      {b('micro-moins', 'Micro −', ChevronDown, () => actions.vis(-1))}
      {b('colorer', 'Colorer', Droplet, () => actions.colorer())}
      {b('huile', 'Goutte d’huile', Droplets, () => actions.huiler())}
      {b('deplacer', 'Autre zone', MoveHorizontal, () => actions.deplacer())}
      {b('photo', 'Photographier', Camera, () => actions.photographier())}
      <span className="am-separateur" aria-hidden="true" />
      {b('etape-moins', 'Étape précédente', ChevronLeft, () => actions.etape(-1))}
      {b('etape-plus', 'Étape suivante', ChevronRight, () => actions.etape(1))}
      {b('lire', lecture ? 'Arrêter' : 'Lire la division', lecture ? Square : Play, () => actions.lire(), lecture)}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.82))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.2))}
      {b('recentrer', 'Vue d’ensemble', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

/** Bandeau du poste « maquettes » : étiquettes posées ou étape de la division. */
function EnCours({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const station = useStore(store, (s) => s.extra?.station);
  if (station !== 'maquette') return null;
  if (m.maquette === 'division') {
    const e = C.ETAPES_DIVISION[m.etape];
    return (
      <div className="lb-fil cm-bandeau" data-etape={m.etape}>
        <Layers size={15} aria-hidden="true" />
        <span className="cm-frise" aria-hidden="true">
          {C.ETAPES_DIVISION.map((x, i) => (
            <span key={x.id} className={i === m.etape ? 'is-on' : i <= m.etapeMax ? 'is-vu' : ''} />
          ))}
        </span>
        <span>
          <b>
            Étape {m.etape + 1}/{C.ETAPES_DIVISION.length} · {e.nom}.
          </b>{' '}
          {e.texte}
        </span>
      </div>
    );
  }
  return (
    <div className="lb-fil cm-bandeau">
      <Layers size={15} aria-hidden="true" />
      <span>
        {m.maquette === 'vegetale' ? 'Cellule végétale' : 'Cellule animale'} : {r.annotations[m.maquette]}/{C.STRUCTURES[m.maquette].length} étiquettes justes. Touche un numéro.
      </span>
    </div>
  );
}

function carte(id, titre, source, valeur, Icon = ZoomIn) {
  return (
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
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const m = useStore(store, (s) => s.montage);
  return (
    <>
      {carte('grossissement', 'Grossissement', `oculaire ×${C.OCULAIRE} × objectif ×${m.objectif}`, `×${r.grossissement}`)}
      {carte('champ', 'Diamètre du champ', 'indice de champ 18 mm ÷ objectif', C.texteUm(r.champ))}
      {carte('nettete', 'Image', 'mise au point', !m.prep ? '—' : r.nette ? 'nette' : 'floue', Eye)}
      {carte('taille', 'Taille d’une cellule', 'champ ÷ nombre compté sur le diamètre', m.compteDiametre ? C.texteUm(r.champ / m.compteDiametre) : '—')}
      {carte('identification', 'Structures reconnues', m.prep ? C.NOM_PREPARATION[m.prep] : 'pose une lame', m.prep ? `${r.identification.trouvees} / ${r.identification.total}` : '—', Eye)}
      {carte('annotations', 'Étiquettes justes', 'maquettes végétale et animale', `${r.annotations.vegetale + r.annotations.animale} / ${r.annotations.total}`, Layers)}
      {carte('division', 'Division (maquette)', 'étape la plus avancée vue', `${m.etapeMax + 1} / ${C.ETAPES_DIVISION.length}`, Layers)}
    </>
  );
}

function Compte({ id, label, valeur, onChange }) {
  return (
    <label className="gf-angle-cible cm-comptage">
      <span>{label}</span>
      <input type="number" min="0" step="1" inputMode="numeric" value={valeur ?? ''} data-reglage={id} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
    </label>
  );
}

function Choix({ id, nom, options, valeur, onChoisir }) {
  return (
    <div className="am-facteur">
      <span className="am-facteur-nom">{nom}</span>
      <div className="mi-choix" role="radiogroup" aria-label={nom}>
        {options.map(([v, label, titre]) => (
          <button key={v} type="button" role="radio" aria-checked={valeur === v} className={`mi-bouton${valeur === v ? ' is-on' : ''}`} data-reglage={`${id}-${v}`} onClick={() => onChoisir(v)} title={titre ?? label}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Annotations({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  return (
    <div className="rg-bloc cm-annot" data-bloc="annotations">
      <p className="rg-label">Annoter les maquettes</p>
      {['vegetale', 'animale'].map((q) => (
        <fieldset key={q} className="mb-adapt-ligne">
          <legend>{q === 'vegetale' ? 'Cellule végétale' : 'Cellule animale'}</legend>
          {C.STRUCTURES[q].map((s, i) => {
            const ok = C.annotationJuste(m, q, s);
            return (
              <label key={s} className={`mb-adapt-case${ok === true ? ' is-juste' : ok === false ? ' is-faux' : ''}`}>
                <span>Structure {i + 1}</span>
                <select
                  value={m.annotations[q][s] ?? ''}
                  data-annotation={`${q}-${s}`}
                  onChange={(e) => {
                    if (m.maquette !== q) actions.maquette(q);
                    actions.annoter(q, s, e.target.value);
                  }}
                >
                  <option value="">— étiquette —</option>
                  {C.ETIQUETTES.map((x) => (
                    <option key={x} value={x}>
                      {C.NOM_ETIQUETTE[x]}
                    </option>
                  ))}
                </select>
                <span className="mb-adapt-etat" aria-label={ok === true ? 'juste' : ok === false ? 'à revoir' : 'vide'}>
                  {ok === true ? '✓' : ok === false ? '✗' : ''}
                </span>
              </label>
            );
          })}
        </fieldset>
      ))}
      <p className="gd-note">Les numéros sont posés sur la maquette en 3D ; touche un numéro pour l’étiqueter directement. Une étiquette est de trop.</p>
    </div>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const comptable = m.prep === 'levure' || m.prep === 'paramecie' || m.prep === 'racine';
  return (
    <div className="rg">
      {Object.keys(C.NOM_FAMILLE).map((f) => (
        <Choix key={f} id="lame" nom={C.NOM_FAMILLE[f]} options={C.PREPARATIONS.filter((p) => C.FICHE_PREPARATION[p].famille === f).map((p) => [p, C.COURT_PREPARATION[p], C.NOM_PREPARATION[p]])} valeur={m.prep} onChoisir={(p) => actions.placer(p)} />
      ))}
      {m.prep && (
        <div className="cm-fiche-lame" data-fiche-lame={m.prep}>
          <p>
            <b>Préparation.</b> {C.FICHE_PREPARATION[m.prep].montage}
          </p>
          <p>
            <b>Couleur.</b> {C.FICHE_PREPARATION[m.prep].coloration}
          </p>
        </div>
      )}
      <Choix id="objectif" nom="Grossissement" options={C.OBJECTIFS.map((o) => [String(o), `×${o * C.OCULAIRE}`, `oculaire ×${C.OCULAIRE}, objectif ×${o}`])} valeur={String(m.objectif)} onChoisir={(o) => actions.objectif(Number(o))} />
      <ReglagesOptiques m={m} actions={actions} />
      <p className="gd-note">Tes comptages (dans le champ actuel) :</p>
      <Compte id="compte-diametre" label="Cellules sur le trait rouge (diamètre)" valeur={m.compteDiametre} onChange={(n) => actions.noter('compteDiametre', n)} />
      {comptable && (
        <>
          <Compte id="compte-individus" label={m.prep === 'levure' ? 'Levures dans le cadre' : m.prep === 'racine' ? 'Cellules dans le cadre' : 'Paramécies dans le champ'} valeur={m.compteIndividus} onChange={(n) => actions.noter('compteIndividus', n)} />
          <Compte id="compte-division" label={m.prep === 'levure' ? '… dont avec un bourgeon' : '… dont en train de se diviser'} valeur={m.compteDivision} onChange={(n) => actions.noter('compteDivision', n)} />
        </>
      )}
      <Choix id="maquette" nom="Maquette" options={C.MAQUETTES.map((q) => [q, { vegetale: 'Végétale', animale: 'Animale', division: 'Division' }[q], C.NOM_MAQUETTE[q]])} valeur={m.maquette} onChoisir={(q) => actions.maquette(q)} />
      <Annotations store={store} actions={actions} />
      <Presentation type={sel && equipement(sel) ? sel : 'microscope'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 300 120" className="gf-schema cm-schema" role="img" aria-label="Cellule végétale et cellule animale ; une cellule mère donne deux cellules filles">
        <rect x="8" y="22" width="104" height="44" rx="6" fill="#d3dca4" stroke="#8f9a55" strokeWidth="2" />
        <rect x="13" y="27" width="94" height="34" rx="4" fill="#f2e4bd" stroke="#e08f72" strokeWidth="1.5" />
        <rect x="44" y="31" width="58" height="26" rx="10" fill="#b9d6f1" />
        <circle cx="27" cy="44" r="8" fill="#8d6db8" />
        <text x="60" y="80" textAnchor="middle" fontSize="8">cellule végétale</text>
        <path d="M138 44 q8 -22 32 -20 q26 2 26 22 q-2 22 -30 22 q-28 -2 -28 -24z" fill="#f6dccb" stroke="#e59a85" strokeWidth="1.5" />
        <circle cx="166" cy="44" r="7" fill="#8d6db8" />
        <text x="167" y="80" textAnchor="middle" fontSize="8">cellule animale</text>
        <rect x="214" y="26" width="26" height="26" fill="#f1e6c9" stroke="#8f9a55" />
        <circle cx="227" cy="39" r="6" fill="#8d6db8" />
        <path d="M244 39 h8" stroke="#1d3f8a" strokeWidth="1.5" markerEnd="url(#cm-fl)" />
        <defs>
          <marker id="cm-fl" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L6 3 L0 6z" fill="#1d3f8a" />
          </marker>
        </defs>
        <rect x="256" y="26" width="13" height="26" fill="#f1e6c9" stroke="#8f9a55" />
        <rect x="269" y="26" width="13" height="26" fill="#f1e6c9" stroke="#8f9a55" />
        <circle cx="262.5" cy="39" r="4" fill="#8d6db8" />
        <circle cx="275.5" cy="39" r="4" fill="#8d6db8" />
        <text x="248" y="80" textAnchor="middle" fontSize="8">1 cellule mère → 2 cellules filles</text>
        <text x="150" y="104" textAnchor="middle" fontSize="8">membrane, cytoplasme, noyau ; + paroi et vacuole chez les végétaux</text>
      </svg>
      <p className="gd-note">Taille réelle d’une cellule = diamètre du champ ÷ nombre de cellules alignées sur ce diamètre.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitCellules = {
  moteur: moteurCellules,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma de référence',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : observe les neuf lames, de ×40 à ×1000, colore, compte, photographie ; annote les maquettes et fais défiler la division.',
};

export default kitCellules;
