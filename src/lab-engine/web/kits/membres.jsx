'use client';
// Kit « Courir, voler, nager » (SVT 6e, L6) : cheval, pigeon et tilapia articulés dans une berge
// du fleuve en 3D ; couches d'anatomie, essais chronométrés dans chaque milieu, comparaison des
// vitesses, tableau d'adaptation.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bird, Fish, Gauge, Layers, LocateFixed, PawPrint, RotateCw, Snail, Timer, Users, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurMembres } from '@/lab-engine/models/membres/moteur';
import * as M from '@/lab-engine/models/membres/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../membres/Vue2D';
import { creerInteractions } from '../membres/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../membres/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la berge du fleuve en 3D…</div> });
const MATERIEL = ['modele-cheval', 'modele-pigeon', 'modele-tilapia', 'piste-essais', 'chronometre-piste', 'calques-anatomie'];
const ICONE_ANIMAL = { cheval: PawPrint, pigeon: Bird, tilapia: Fish };
const COURT_ANIMAL = { cheval: 'Cheval', pigeon: 'Pigeon', tilapia: 'Tilapia' };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone mb-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const animal = useStore(store, (s) => s.montage.animal);
  const ralenti = useStore(store, (s) => !!s.extra?.ralenti);
  const comparer = useStore(store, (s) => !!s.extra?.comparer);
  const enCours = useStore(store, (s) => !!s.extra?.chrono && !s.extra.chrono.fini);
  const b = (id, label, Icon, onClick, { on = false, disabled = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined} disabled={disabled}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les animaux">
      {M.ANIMAUX_IDS.map((id) => b(`animal-${id}`, COURT_ANIMAL[id], ICONE_ANIMAL[id], () => actions.choisirAnimal(id), { on: animal === id }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('chronometrer', enCours ? 'Chrono…' : 'Chronométrer', Timer, () => actions.chronometrer(), { disabled: enCours })}
      {b('ralenti', 'Ralenti', Snail, () => actions.ralenti(), { on: ralenti })}
      {b('comparer', 'Les trois', Users, () => actions.comparer(), { on: comparer })}
      {b('tourner', 'Tourner', RotateCw, () => actions.tourner(1))}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.8))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.25))}
      {b('recentrer', 'Vue d’ensemble', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

/** Chronomètre de l'essai en cours (affiché sur la scène). */
function Chrono({ store }) {
  const c = useStore(store, (s) => s.extra?.chrono);
  const s = useStore(store, (x) => x.montage);
  const a = M.animal(s.animal);
  const al = M.allureDe(a, s.milieu, s.allure);
  if (!c) {
    return (
      <div className="lb-fil mb-bandeau" data-chrono="attente">
        <Timer size={15} aria-hidden="true" />
        <span>
          {a.nom} · {M.COURT_MILIEU[s.milieu].toLowerCase()} · {al ? al.nom.toLowerCase() : M.possible(a, s.milieu) ? 'au repos' : 'impossible'} · piste de {M.texteM(s.distance, 0)}
        </span>
      </div>
    );
  }
  const part = c.t ? Math.min(1, c.ecoule / c.t) : 0;
  return (
    <div className="lb-fil mb-bandeau mb-chrono" data-chrono={c.fini ? 'fini' : 'en-cours'}>
      <Timer size={15} aria-hidden="true" />
      <output className="mb-chrono-temps">{M.texteS(c.ecoule)}</output>
      <span className="mb-chrono-piste" aria-hidden="true">
        <span style={{ width: `${part * 100}%` }} />
      </span>
      <span>
        {M.texteNombre(Math.round(c.d * part * 10) / 10)} m sur {M.texteM(c.d, 0)} · {M.texteNombre(Math.floor(c.ecoule * c.cadence * 10) / 10)} cycles
      </span>
      {c.acceleration > 1.05 && !c.fini && <span className="mb-acc">accéléré ×{M.texteNombre(c.acceleration)}</span>}
    </div>
  );
}

function carte(id, titre, source, valeur, Icon = Gauge) {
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

/** Meilleure vitesse enregistrée pour chaque animal dans chaque milieu (km/h ou « impossible »). */
function Matrice({ store }) {
  const mesures = useStore(store, (s) => s.mesures);
  const best = {};
  for (const m of mesures) {
    const d = m.donnees;
    if (!d) continue;
    const k = `${d.animal}-${d.milieu}`;
    if (!d.possible) best[k] = best[k] ?? 'impossible';
    else if (d.kmh != null && (typeof best[k] !== 'number' || d.kmh > best[k])) best[k] = d.kmh;
  }
  const max = Math.max(1, ...Object.values(best).filter((x) => typeof x === 'number'));
  return (
    <div className="mb-matrice" data-bilan="vitesses">
      <p className="mb-matrice-titre">Meilleures vitesses enregistrées</p>
      <table className="mb-table">
        <thead>
          <tr>
            <th scope="col">Animal</th>
            {M.MILIEUX.map((m) => (
              <th key={m} scope="col">
                {M.COURT_MILIEU[m]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {M.ANIMAUX_IDS.map((id) => (
            <tr key={id}>
              <th scope="row">{COURT_ANIMAL[id]}</th>
              {M.MILIEUX.map((m) => {
                const v = best[`${id}-${m}`];
                const natif = M.animal(id).milieu === m;
                return (
                  <td key={m} data-vitesse={`${id}-${m}`} className={`${natif ? 'is-natif' : ''}${v === 'impossible' ? ' is-impossible' : ''}`}>
                    {typeof v === 'number' ? (
                      <>
                        <span className="mb-barre" style={{ width: `${Math.max(6, (v / max) * 100)}%` }} aria-hidden="true" />
                        <span className="mb-val">{M.texteKmh(v)}</span>
                      </>
                    ) : v === 'impossible' ? (
                      'impossible'
                    ) : (
                      '—'
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="gd-note">Case colorée : le milieu de l’animal. L’eau est environ {M.texteNombre(M.rapportMilieux())} fois plus dense que l’air.</p>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const s = useStore(store, (x) => x.montage);
  const a = M.animal(s.animal);
  const v = r.temps ? Math.round((r.distance / r.temps) * 100) / 100 : null;
  const membre = a.membre ? a.membre.segments.map((x) => `${x.nom} ${M.texteCm(x.longueur)}`).join(' + ') : a.nageoires.map((n) => n.nom).join(', ');
  return (
    <>
      {carte('animal', a.nom, `${a.groupe} · ${M.texteKg(a.masse)} · ${M.texteCm(a.longueur)}${a.envergure ? ` · envergure ${M.texteCm(a.envergure)}` : ''}`, M.COURT_MILIEU[a.milieu], ICONE_ANIMAL[a.id])}
      {carte('membre', a.membre ? a.membre.nom : 'Nageoires', membre, a.membre ? M.texteCm(M.longueurMembre(a)) : `${a.nageoires.length} sortes`, Layers)}
      {carte('temps', 'Temps chronométré', `pour ${M.texteM(r.distance, 0)}`, r.temps != null ? M.texteS(r.temps) : '—', Timer)}
      {carte('cycles', 'Cycles comptés', r.allure ? M.allureDe(a, s.milieu, r.allure)?.cycle ?? 'cycles' : 'foulées, battements…', r.cycles != null ? M.texteNombre(r.cycles) : '—')}
      {carte('vitesse', 'Vitesse = distance ÷ temps', v != null ? M.texteMs(v) : 'après le chronométrage', v != null ? M.texteKmh(M.kmh(v)) : '—')}
      {carte('par-cycle', 'Distance par cycle', 'distance ÷ cycles', r.cycles ? M.texteM(Math.round((r.distance / r.cycles) * 100) / 100) : '—')}
      <Matrice store={store} />
    </>
  );
}

function Choix({ id, nom, options, valeur, onChoisir, desactives = [] }) {
  return (
    <div className="am-facteur">
      <span className="am-facteur-nom">{nom}</span>
      <div className="mi-choix" role="radiogroup" aria-label={nom}>
        {options.map(([v, label, titre]) => (
          <button key={v} type="button" role="radio" aria-checked={valeur === v} disabled={desactives.includes(v)} className={`mi-bouton${valeur === v ? ' is-on' : ''}`} data-reglage={`${id}-${v}`} onClick={() => onChoisir(v)} title={titre ?? label}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Tableau({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const justes = M.casesJustes(s);
  const remplies = M.casesRemplies(s);
  return (
    <div className="rg-bloc mb-adapt" data-bloc="tableau" data-justes={justes}>
      <p className="rg-label">Tableau d’adaptation</p>
      {M.ANIMAUX_IDS.map((id) => (
        <fieldset key={id} className="mb-adapt-ligne">
          <legend>{M.animal(id).nom}</legend>
          {M.CHAMPS.map((ch) => {
            const ok = M.caseJuste(s, id, ch);
            return (
              <label key={ch} className={`mb-adapt-case${ok === true ? ' is-juste' : ok === false ? ' is-faux' : ''}`}>
                <span>{M.NOM_CHAMP[ch]}</span>
                <select value={s.tableau[id][ch] ?? ''} data-tableau={`${id}-${ch}`} onChange={(e) => actions.remplir(id, ch, e.target.value)}>
                  <option value="">— à choisir —</option>
                  {Object.entries(M.OPTIONS_TABLEAU[ch]).map(([k, t]) => (
                    <option key={k} value={k}>
                      {t}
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
      <p className="gd-note" data-tableau-bilan={justes}>
        {justes} case(s) juste(s) sur 9{remplies > justes ? ` · ${remplies - justes} à revoir` : ''}.
      </p>
    </div>
  );
}

function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  const a = M.animal(s.animal);
  const allures = M.alluresDe(a, s.milieu);
  const impossibles = M.MILIEUX.filter((m) => !M.possible(a, m));
  return (
    <div className="rg">
      <Choix id="animal" nom="Animal" options={M.ANIMAUX_IDS.map((id) => [id, COURT_ANIMAL[id], M.animal(id).nom])} valeur={s.animal} onChoisir={(v) => actions.choisirAnimal(v)} />
      <Choix id="couche" nom="Couche" options={M.COUCHES.map((c) => [c, { entier: 'Corps', locomoteur: 'Organes', squelette: 'Squelette' }[c], M.NOM_COUCHE[c]])} valeur={s.couche} onChoisir={(v) => actions.couche(v)} />
      <Choix id="milieu" nom="Milieu de l’essai" options={M.MILIEUX.map((m) => [m, M.COURT_MILIEU[m], M.NOM_MILIEU[m]])} valeur={s.milieu} onChoisir={(v) => actions.milieu(v)} />
      {impossibles.includes(s.milieu) ? (
        <p className="gd-note mb-impossible" data-impossible={s.milieu}>
          {a.impossible[s.milieu]}
        </p>
      ) : (
        <Choix id="allure" nom="Allure" options={[['repos', 'Repos', 'Immobile'], ...allures.map((x) => [x.id, x.nom, x.description])]} valeur={s.allure ?? 'repos'} onChoisir={(v) => actions.allure(v === 'repos' ? null : v)} />
      )}
      <Choix id="distance" nom="Piste" options={M.DISTANCES.map((d) => [String(d), `${d} m`])} valeur={String(s.distance)} onChoisir={(v) => actions.distance(v)} />
      <Tableau store={store} actions={actions} />
      <Presentation type={sel && equipement(sel) ? sel : `modele-${s.animal}`} />
    </div>
  );
}

/** Schéma de référence : le même membre à trois segments, du cheval au pigeon ; la nageoire. */
function Schema() {
  const seg = (pts, k) => <polyline points={pts.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={['#2f6fe0', '#22a447', '#f08a1c'][k]} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <>
      <svg viewBox="0 0 300 130" className="gf-schema mb-schema" role="img" aria-label="Membre antérieur du cheval, aile du pigeon et nageoire du tilapia">
        <g transform="translate(30 12)">
          {seg([[10, 0], [0, 28]], 0)}
          {seg([[0, 28], [2, 62]], 1)}
          {seg([[2, 62], [2, 92], [8, 106]], 2)}
          <rect x="3" y="104" width="12" height="6" fill="#3a332c" />
          <text x="8" y="122" textAnchor="middle" fontSize="9">cheval</text>
        </g>
        <g transform="translate(78 50)">
          {seg([[0, 10], [28, 0]], 0)}
          {seg([[28, 0], [62, 6]], 1)}
          {seg([[62, 6], [96, 2]], 2)}
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <line key={k} x1={40 + k * 9} y1={8} x2={30 + k * 12} y2={44 - Math.abs(k - 5) * 2} stroke="#8d949d" strokeWidth="3" />
          ))}
          <text x="50" y="72" textAnchor="middle" fontSize="9">pigeon : aile</text>
        </g>
        <g transform="translate(222 30)">
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <line key={k} x1={0} y1={30 + k * 3} x2={46} y2={4 + k * 12} stroke="#f08a1c" strokeWidth="2" />
          ))}
          <path d="M0 30 L46 4 Q56 40 46 76 L0 48 Z" fill="#f08a1c" opacity="0.18" />
          <text x="24" y="94" textAnchor="middle" fontSize="9">tilapia : nageoire</text>
        </g>
        <g fontSize="8">
          <rect x="70" y="112" width="8" height="5" fill="#2f6fe0" />
          <text x="81" y="117">bras</text>
          <rect x="105" y="112" width="8" height="5" fill="#22a447" />
          <text x="116" y="117">avant-bras</text>
          <rect x="160" y="112" width="8" height="5" fill="#f08a1c" />
          <text x="171" y="117">main</text>
        </g>
      </svg>
      <p className="gd-note">La patte avant du cheval et l’aile du pigeon ont les mêmes trois segments : bras, avant-bras, main. La nageoire du poisson est faite de rayons fins.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitMembres = {
  moteur: moteurMembres,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: Chrono,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Un même plan de membre',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : place chaque animal dans chaque milieu, compare les allures, isole les organes locomoteurs et le squelette.',
};

export default kitMembres;
