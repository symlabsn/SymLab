'use client';
// Kit « Atelier d'anatomie animale » (SVT 6e, L6) : cheval, poule, pigeon, tilapia et grenouille
// en 3D ; couches corps, transparent, squelette, muscles, organes ; fiches des parties ; cœur à
// compter ; quiz d'identification.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Activity, Bird, Bone, Check, Dumbbell, Egg, Eye, EyeOff, Fish, Focus, HeartPulse, PawPrint, PersonStanding, Play, RotateCw, ScanLine, Square, Thermometer, Volume2, VolumeX, Wind, X } from 'lucide-react';
import { moteurAnatomie } from '@/lab-engine/models/anatomie/moteur';
import * as M from '@/lab-engine/models/anatomie/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../anatomie/Vue2D';
import { creerInteractions } from '../anatomie/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../anatomie/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de l’atelier d’anatomie en 3D…</div> });
const MATERIEL = ['modeles-anatomie', 'calques-anatomie', 'stethoscope', 'quiz-anatomie'];
const ICONE_ANIMAL = { cheval: PawPrint, poule: Egg, pigeon: Bird, tilapia: Fish, grenouille: PersonStanding };
const COURT = { cheval: 'Cheval', poule: 'Poule', pigeon: 'Pigeon', tilapia: 'Tilapia', grenouille: 'Grenouille' };
const ICONE_COUCHE = { entier: Eye, transparent: ScanLine, squelette: Bone, muscles: Dumbbell, organes: HeartPulse };
const VERBE = { cheval: 'Galoper', poule: 'Marcher', pigeon: 'Voler', tilapia: 'Nager', grenouille: 'Sauter' };

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone ${m === 'calques-anatomie' ? 'mb' : 'an'}-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const tourne = useStore(store, (x) => !!x.extra?.tourne);
  const compte = useStore(store, (x) => !!x.extra?.compte && !x.extra.compte.fini);
  const bouge = s.etat === 'mouvement';
  const b = (id, label, Icon, onClick, { on = false, disabled = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined} disabled={disabled}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Animal et affichage">
      {M.ANIMAUX_IDS.map((id) => b(`animal-${id}`, COURT[id], ICONE_ANIMAL[id], () => actions.animal(id), { on: s.animal === id }))}
      <span className="am-separateur" aria-hidden="true" />
      {M.COUCHES.map((c) => b(`couche-${c}`, M.NOM_COUCHE[c], ICONE_COUCHE[c], () => actions.couche(c), { on: s.couche === c }))}
      <span className="am-separateur" aria-hidden="true" />
      {b('mouvement', bouge ? 'Au repos' : VERBE[s.animal], bouge ? Square : Play, () => actions.mouvement(), { on: bouge })}
      {b('compter', compte ? 'Je compte…' : 'Compter le cœur', Activity, () => actions.compter(), { disabled: compte })}
      {b('tourner', 'Tourner', RotateCw, () => actions.tourner(), { on: tourne })}
    </div>
  );
}

/** Tracé du pouls : un pic par battement compté, au fil du temps. */
function Pouls({ t, duree, n }) {
  const L = 220;
  const x1 = (t / duree) * L;
  let d = 'M0 16';
  for (let k = 0; k < n; k++) {
    const x = ((k + 0.5) / Math.max(n, 1)) * x1;
    const e = Math.min(5, (x1 / Math.max(n, 1)) * 0.4);
    d += `L${(x - e).toFixed(1)} 16L${(x - e * 0.4).toFixed(1)} 3L${(x + e * 0.3).toFixed(1)} 24L${(x + e).toFixed(1)} 16`;
  }
  return (
    <svg className="an-pouls" viewBox={`0 0 ${L} 28`} aria-hidden="true" preserveAspectRatio="none">
      <path d={`${d}L${x1.toFixed(1)} 16`} />
    </svg>
  );
}

/** Carte posée sur la scène : question du quiz, comptage du cœur ou fiche de la partie touchée. */
function EnCours({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const extra = useStore(store, (x) => x.extra ?? {});
  const a = M.animal(s.animal);
  const q = s.quiz.question;
  if (q) {
    const nom = (id) => M.partie(q.animal, q.couche, id)?.nom ?? id;
    const juste = q.reponse === q.partie;
    const fiche = M.partie(q.animal, q.couche, q.partie);
    return (
      <div className="an-carte an-quiz" data-quiz={q.reponse ? (juste ? 'juste' : 'faux') : 'question'}>
        <p className="an-carte-titre">Quelle est la partie éclairée en bleu ?</p>
        <div className="an-options">
          {q.options.map((id) => (
            <button key={id} type="button" className={`an-option${q.reponse && id === q.partie ? ' is-juste' : ''}${q.reponse === id && !juste ? ' is-faux' : ''}`} data-option={id} disabled={!!q.reponse} onClick={() => actions.repondre(id)}>
              {nom(id)}
            </button>
          ))}
        </div>
        {q.reponse && (
          <p className={`an-retour${juste ? ' is-juste' : ' is-faux'}`} role="status">
            {juste ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />} {juste ? 'Exact' : `C’est : ${fiche.nom}`}. Rôle : {fiche.role}.
          </p>
        )}
        <div className="an-actions">
          {q.reponse && (
            <button type="button" className="an-bouton is-principal" data-quiz-suivante onClick={() => actions.question()}>
              Question suivante
            </button>
          )}
          <button type="button" className="an-bouton" data-quiz-fin onClick={() => actions.finQuiz()}>
            Arrêter le quiz
          </button>
        </div>
      </div>
    );
  }
  const c = extra.compte;
  if (c) {
    return (
      <div className="an-carte an-compte" data-compte={c.fini ? 'fini' : 'en-cours'}>
        <p className="an-carte-titre">
          <HeartPulse size={17} aria-hidden="true" /> {a.nom} {s.etat === 'repos' ? 'au repos' : a.coeur.quand}
        </p>
        <Pouls t={c.t} duree={c.duree} n={c.n} />
        <p className="an-compte-ligne">
          <output data-battements>{c.n}</output> battements en <output>{M.texteNombre(Math.floor(c.t))} s</output>
          {!c.fini && ` sur ${c.duree} s`}
        </p>
        {c.fini && <p className="an-note">{c.duree === 60 ? 'C’est directement le nombre de battements par minute.' : `Une minute compte ${60 / c.duree} fois ${c.duree} s : multiplie par ${60 / c.duree}, puis enregistre la mesure.`}</p>}
        <div className="an-actions">
          <button type="button" className="an-bouton" onClick={() => actions.son()} aria-pressed={!extra.muet}>
            {extra.muet ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />} {extra.muet ? 'Remettre le son' : 'Couper le son'}
          </button>
          <button type="button" className="an-bouton" data-compte-fermer onClick={() => actions.arreterCompte()}>
            {c.fini ? 'Fermer' : 'Arrêter'}
          </button>
        </div>
      </div>
    );
  }
  const p = M.partie(s.animal, s.couche, s.selection);
  if (!p) return null;
  return (
    <div className="an-carte an-fiche" data-fiche={p.id}>
      <p className="an-carte-titre">{p.nom}</p>
      <p className="an-role">
        <span className={`an-puce an-puce--${p.systeme}`}>{M.NOM_SYSTEME[p.systeme]}</span> {p.role}
      </p>
      <p className="an-texte">{p.texte}</p>
      <div className="an-actions">
        {s.couche !== 'entier' && (
          <button type="button" className={`an-bouton${extra.isoler ? ' is-on' : ''}`} data-isoler aria-pressed={!!extra.isoler} onClick={() => actions.isoler()}>
            <Focus size={15} aria-hidden="true" /> {extra.isoler ? 'Tout montrer' : 'Isoler'}
          </button>
        )}
        <button type="button" className="an-bouton" onClick={() => actions.toucher(p.id)}>
          <EyeOff size={15} aria-hidden="true" /> Fermer
        </button>
      </div>
    </div>
  );
}

function carte(id, titre, source, valeur, Icon) {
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

/** Bilan des fréquences mesurées : une barre par animal et par état. */
function Bilan({ store }) {
  const mesures = useStore(store, (s) => s.mesures);
  const l = new Map();
  for (const m of mesures) if (m.donnees?.parMinute != null) l.set(`${m.donnees.animal}|${m.donnees.etat}`, m.donnees);
  if (!l.size) return <p className="gd-note">Compte le cœur d’un animal, puis enregistre : la comparaison s’affichera ici.</p>;
  const max = Math.max(...[...l.values()].map((d) => d.parMinute));
  return (
    <div className="an-bilan" data-bilan="coeur">
      <p className="mb-matrice-titre">Battements par minute</p>
      {[...l.values()]
        .sort((x, y) => x.parMinute - y.parMinute)
        .map((d) => (
          <div key={`${d.animal}${d.etat}`} className="an-barre" data-frequence={`${d.animal}-${d.etat}`}>
            <span>
              {d.nom}
              {d.etat === 'mouvement' ? ` ${M.animal(d.animal).coeur.quand}` : ''}
            </span>
            <span className="an-barre-piste" aria-hidden="true">
              <span className={d.etat === 'mouvement' ? 'is-effort' : undefined} style={{ width: `${Math.max(3, (d.parMinute / max) * 100)}%` }} />
            </span>
            <b>{d.parMinute}</b>
          </div>
        ))}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const s = useStore(store, (x) => x.montage);
  const a = M.animal(s.animal);
  return (
    <>
      {carte('animal', a.nom, `${a.groupe} · ${a.espece}`, a.masse, ICONE_ANIMAL[a.id])}
      {carte('battements', 'Battements comptés', r.duree ? `pendant ${r.duree} s, ${s.etat === 'repos' ? 'au repos' : a.coeur.quand}` : 'geste « Compter le cœur »', r.battements ?? '—', Activity)}
      {carte('par-minute', 'Par minute', r.duree ? `${r.battements} × ${60 / r.duree}` : 'battements × (60 ÷ durée)', r.parMinute ?? '—', HeartPulse)}
      <Bilan store={store} />
    </>
  );
}

const ONGLETS = [
  ['anatomie', 'Anatomie'],
  ['fonctions', 'Fonctions'],
  ['quiz', 'Quiz'],
];

function Liste({ parties, s, actions, rang = 0 }) {
  return (
    <ul className="an-liste">
      {parties.map((p) => {
        const c = s.couche === 'transparent' ? (M.PARTIES[s.animal].organes.some((x) => x.id === p.id) ? 'organes' : 'squelette') : s.couche;
        const vu = M.vu(s, s.animal, c, p.id);
        return (
          <li key={`${rang}${p.id}`}>
            <button type="button" className={`an-ligne${s.selection === p.id ? ' is-choisi' : ''}${vu ? ' is-vu' : ''}`} data-partie={p.id} onClick={() => actions.toucher(p.id)}>
              <span className="an-coche" aria-hidden="true">
                {vu && <Check size={13} />}
              </span>
              <span>
                <b>{p.nom}</b> : {p.role}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const onglet = useStore(store, (x) => x.extra?.onglet ?? 'anatomie');
  const sel = useStore(store, (x) => x.selection);
  const a = M.animal(s.animal);
  const parties = M.partiesDe(s.animal, s.couche);
  const systemes = Object.keys(M.NOM_SYSTEME).filter((k) => parties.some((p) => p.systeme === k));
  const infos = [
    ['Milieu', a.milieu],
    ['Poids', a.masse],
    ['Taille', a.taille],
    ['Déplacement', a.deplacement],
    ['Respire', a.respire],
    ['Température', a.temperature],
    ['Durée de vie', a.vie],
  ];
  return (
    <div className="rg an-panneau">
      <dl className="an-infos" data-infos={a.id}>
        <div className="an-infos-titre">
          <b>{a.nom}</b> <i>{a.espece}</i> <span>{a.groupe}{a.echelle > 1 ? ` · modèle agrandi ${M.texteNombre(a.echelle, 1)} fois` : ' · taille réelle'}</span>
        </div>
        {infos.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="am-facteur">
        <span className="am-facteur-nom">Durée du comptage</span>
        <div className="mi-choix" role="radiogroup" aria-label="Durée du comptage">
          {M.DUREES.map((d) => (
            <button key={d} type="button" role="radio" aria-checked={s.duree === d} className={`mi-bouton${s.duree === d ? ' is-on' : ''}`} data-reglage={`duree-${d}`} onClick={() => actions.duree(d)}>
              {d} s
            </button>
          ))}
        </div>
      </div>
      <div className="an-onglets" role="tablist" aria-label="Fiches">
        {ONGLETS.map(([id, nom]) => (
          <button key={id} type="button" role="tab" id={`an-tab-${id}`} aria-selected={onglet === id} aria-controls="an-fiches" className={onglet === id ? 'is-on' : undefined} data-onglet-fiche={id} onClick={() => actions.onglet(id)}>
            {nom}
          </button>
        ))}
      </div>
      <div id="an-fiches" role="tabpanel" aria-labelledby={`an-tab-${onglet}`}>
        {onglet === 'anatomie' && <Liste parties={parties} s={s} actions={actions} />}
        {onglet === 'fonctions' &&
          systemes.map((k, i) => (
            <div key={k} className="an-systeme">
              <p className={`an-puce an-puce--${k}`}>{M.NOM_SYSTEME[k]}</p>
              <Liste parties={parties.filter((p) => p.systeme === k)} s={s} actions={actions} rang={i} />
            </div>
          ))}
        {onglet === 'quiz' && (
          <div className="an-score" data-score={s.quiz.justes.length}>
            <p>
              <b>{s.quiz.justes.length}</b> partie(s) reconnue(s) en {s.quiz.essais} réponse(s).
            </p>
            <p className="gd-note">Une partie s’éclaire en bleu sur le modèle affiché ({a.nom.toLowerCase()}, {M.NOM_COUCHE[M.coucheFiche(s.couche)].toLowerCase()}) : trouve son nom. Change d’animal ou de couche pour d’autres questions.</p>
            <button type="button" className="an-bouton is-principal" data-quiz-debut onClick={() => actions.question()}>
              {s.quiz.question ? 'Autre question' : 'Commencer le quiz'}
            </button>
          </div>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'modeles-anatomie'} />
    </div>
  );
}

/** Schéma de référence : quatre façons de prendre du dioxygène. */
function Schema() {
  const cases = [
    ['Cheval', 'poumons', 'air', Wind],
    ['Poule, pigeon', 'poumons et sacs aériens', 'air', Bird],
    ['Tilapia', 'branchies', 'eau', Fish],
    ['Grenouille', 'poumons et peau humide', 'air et eau', Thermometer],
  ];
  return (
    <>
      <ul className="an-schema">
        {cases.map(([q, o, m, Icon]) => (
          <li key={q}>
            <Icon size={18} aria-hidden="true" />
            <span>
              <b>{q}</b> : {o}
            </span>
            <em>{m}</em>
          </li>
        ))}
      </ul>
      <p className="gd-note">Tous ces animaux ont une colonne vertébrale, un cœur et un tube digestif. L’organe qui prend le dioxygène, lui, dépend du milieu de vie.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitAnatomie = {
  moteur: moteurAnatomie,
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
  schemaTitre: 'Respirer selon le milieu',
  apresEnregistrement,
  graphique: false,
  evolution: false,
  libre: 'Mode libre : ouvre chaque animal, compare le même organe d’un animal à l’autre, isole une partie et regarde-la bouger.',
};

export default kitAnatomie;
