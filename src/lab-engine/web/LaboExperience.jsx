'use client';
// Laboratory Dashboard : l'écran d'une expérience, organisé comme la maquette SymLab.
// Barre latérale (chapitre, cours, exemples, TP, exercices, évaluation, mes expériences),
// barre de titre (mode, niveau, durée, statut), paillasse 3D ou 2D avec la boîte à matériel
// et les outils, panneau de droite (mesures en temps réel, réglages, graphique, tableau,
// observations), bandeau du bas (guide, schéma, analyse, fiche de TP, suite du chapitre).
// Sur téléphone : la barre latérale devient un tiroir et les panneaux des onglets.
import Link from 'next/link';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Box,
  ClipboardList,
  Clock,
  Download,
  FlaskConical,
  Gauge,
  Info,
  Lightbulb,
  ListChecks,
  LocateFixed,
  Maximize2,
  Menu,
  Minimize2,
  Move,
  NotebookPen,
  RotateCcw,
  RotateCw,
  Ruler,
  ScanLine,
  Leaf,
  Settings2,
  Square,
  Table2,
  Trash2,
  TriangleAlert,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { creerSession } from '@/lab-engine/core/session';
import { stockageNavigateur } from '@/lab-engine/core/stockage';
import { progression } from '@/lab-engine/core/evaluation';
import { MODES } from '@/lab-engine/core/types';
import { experienceDe } from '@/lab-engine/experiences';
import { KITS } from './kits';
import TableauMesures, { BoutonEnregistrer, Observations } from './panneaux/TableauMesures';
import Graphique from './panneaux/Graphique';
import Guide from './panneaux/Guide';
import Analyse from './panneaux/Analyse';
import Commandes from './Commandes';
import useMonte from '@/components/useMonte';
import './labo.css';

const ONGLETS = [
  { id: 'guide', label: 'Guide', Icon: ListChecks },
  { id: 'reglages', label: 'Réglages', Icon: Settings2 },
  { id: 'mesures', label: 'Mesures', Icon: Gauge },
  { id: 'graphique', label: 'Graphique', Icon: BarChart3 },
  { id: 'schema', label: 'Schéma', Icon: ScanLine },
  { id: 'analyse', label: 'Analyse', Icon: NotebookPen },
];

const nf = (x, d = 1) => x.toFixed(d).replace('.', ',');

function Panneau({ id, titre, Icon, onglet, actif, children, className = '' }) {
  return (
    <section className={`lb-panneau ${className}${onglet && onglet !== actif ? ' is-cache-mobile' : ''}`} aria-labelledby={`lb-p-${id}`} id={`lb-${id}`}>
      <h2 id={`lb-p-${id}`} className="lb-panneau-titre">
        {Icon && <Icon size={18} aria-hidden="true" />} {titre}
      </h2>
      <div className="lb-panneau-corps">{children}</div>
    </section>
  );
}

function Anneau({ pourcent }) {
  const r = 38;
  const l = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 96 96" className="lb-anneau" role="img" aria-label={`Progression : ${pourcent} %`}>
      <circle cx="48" cy="48" r={r} className="lb-anneau-fond" />
      <circle cx="48" cy="48" r={r} className="lb-anneau-plein" strokeDasharray={`${(l * pourcent) / 100} ${l}`} transform="rotate(-90 48 48)" />
      <text x="48" y="55" textAnchor="middle">
        {pourcent} %
      </text>
    </svg>
  );
}

const Vue = memo(function Vue({ kit, vue, store, actions, api }) {
  const V = vue === '3d' && kit.Vue3D ? kit.Vue3D : kit.Vue2D;
  return <V store={store} actions={actions} api={api} />;
});

function Annonces({ store }) {
  const annonces = useStore(store, (s) => s.annonces);
  useEffect(() => {
    const douces = annonces.filter((a) => a.niveau !== 'danger');
    if (!douces.length) return undefined;
    const id = setTimeout(() => douces.forEach((a) => store.getState().fermerAnnonce(a.id)), 6000);
    return () => clearTimeout(id);
  }, [annonces, store]);
  if (!annonces.length) return null;
  return (
    <div className="lb-annonces" aria-live="assertive">
      {annonces.slice(-2).map((a) => (
        <p key={a.id} className={`lb-annonce lb-annonce--${a.niveau}`}>
          {/* Espace insécable : le point d’interrogation ne part pas seul à la ligne. */}
          <span>{a.texte.replace(/ ([?!:;»])/g, '\u00a0$1')}</span>
          <button type="button" className="lb-icone" aria-label="Fermer le message" onClick={() => store.getState().fermerAnnonce(a.id)}>
            <X size={14} aria-hidden="true" />
          </button>
        </p>
      ))}
    </div>
  );
}

function Assistant({ store }) {
  const diagnostics = useStore(store, (s) => s.resultat.diagnostics);
  const [replie, setReplie] = useState(false);
  if (!diagnostics.length) return null;
  const tries = [...diagnostics].sort((a, b) => ['danger', 'attention', 'info'].indexOf(a.niveau) - ['danger', 'attention', 'info'].indexOf(b.niveau));
  return (
    <div className={`lb-assistant${replie ? ' is-replie' : ''}`} role="status">
      <button type="button" className="lb-assistant-tete" onClick={() => setReplie(!replie)} aria-expanded={!replie}>
        <Info size={15} aria-hidden="true" /> Assistant de laboratoire ({diagnostics.length})
      </button>
      {!replie && (
        <ul>
          {tries.slice(0, 3).map((d) => (
            <li key={`${d.code}-${d.composants.join('-')}`} className={`lb-diag lb-diag--${d.niveau}`} data-diagnostic={d.code}>
              {d.niveau === 'danger' && <TriangleAlert size={14} aria-hidden="true" />} {d.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Bulle({ exp, store, prog, libre }) {
  const mode = useStore(store, (s) => s.mode);
  const defiId = useStore(store, (s) => s.defiId);
  let texte;
  if (mode === 'guide') {
    const e = exp.protocole[prog.courante];
    texte = e ? (
      <>
        <strong>
          Étape {prog.courante + 1}/{exp.protocole.length} · {e.titre}.
        </strong>{' '}
        <span className="lb-bulle-detail">{e.consigne}</span>
      </>
    ) : (
      <strong>Protocole terminé : relis tes réponses puis ouvre ta fiche de TP.</strong>
    );
  } else if (mode === 'defi') {
    const d = exp.defis.find((x) => x.id === defiId);
    texte = (
      <>
        <strong>Défi · {d?.titre}.</strong> L’énoncé et la vérification sont dans le panneau Guide.
      </>
    );
  } else texte = <strong>{libre}</strong>;
  return (
    <div className="lb-bulle">
      <Lightbulb size={26} aria-hidden="true" className="lb-bulle-icone" />
      <p>{texte}</p>
    </div>
  );
}

function Recommencer({ store }) {
  const [confirmer, setConfirmer] = useState(false);
  return confirmer ? (
    <div className="lb-confirmer" role="group" aria-label="Confirmer la remise à zéro">
      <span>Effacer le montage, les mesures et les réponses de ce mode ?</span>
      <button
        type="button"
        className="lb-btn lb-btn--danger"
        onClick={() => {
          store.getState().reinitialiser();
          setConfirmer(false);
        }}
      >
        Oui, recommencer
      </button>
      <button type="button" className="lb-lien" onClick={() => setConfirmer(false)}>
        Annuler
      </button>
    </div>
  ) : (
    <button type="button" className="lb-btn lb-btn--clair" onClick={() => setConfirmer(true)}>
      <RotateCcw size={16} aria-hidden="true" /> Recommencer ce mode
    </button>
  );
}

export default function LaboExperience({ id }) {
  const exp = experienceDe(id);
  const kit = KITS[exp.moteur];
  const store = useMemo(() => creerSession(exp, kit.moteur, stockageNavigateur), [exp, kit]);
  const actions = useMemo(() => kit.creerInteractions(store), [store, kit]);
  const api = useRef(null);
  const monte = useMonte();
  const etat = useStore(store);
  const prog = progression(exp, etat);
  const [onglet, setOnglet] = useState('guide');
  const [tiroir, setTiroir] = useState(false);
  const [plein, setPlein] = useState(false);
  const [note3d, setNote3d] = useState(null);
  const [panneaux, setPanneaux] = useState(false);
  const scene = useRef(null);
  const enregistrer = useMemo(() => kit.apresEnregistrement(store), [store, kit]);
  const restrictions = exp.boite ? exp.boite(etat.mode, etat.defiId).restrictions : [];

  // 2D d'office si l'appareil n'a pas WebGL ou demande d'économiser les données.
  useEffect(() => {
    if (!kit.Vue3D) {
      store.getState().ui({ vue: '2d' });
      return;
    }
    const c = document.createElement('canvas');
    const webgl = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    const econome = navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2);
    if (!webgl || econome) {
      store.getState().ui({ vue: '2d' });
      setNote3d(webgl ? 'Vue 2D choisie pour économiser ton appareil. Tu peux passer en 3D.' : 'Ton navigateur n’affiche pas la 3D : la paillasse est en vue 2D.');
    }
  }, [store, kit]);

  // Sur téléphone, toucher un appareil ouvre ses réglages.
  useEffect(() => {
    if (etat.selection && window.matchMedia('(max-width: 899px)').matches) setOnglet('reglages');
  }, [etat.selection]);

  useEffect(() => {
    const sortie = () => {
      if (!document.fullscreenElement) setPlein(false);
    };
    document.addEventListener('fullscreenchange', sortie);
    return () => document.removeEventListener('fullscreenchange', sortie);
  }, []);

  const basculerPleinEcran = () => {
    if (plein) {
      if (document.fullscreenElement) document.exitFullscreen?.();
      setPlein(false);
      setPanneaux(false);
    } else {
      scene.current?.requestFullscreen?.().catch(() => {});
      setPlein(true);
    }
  };

  const changerMode = (m) => store.getState().changerMode(m, m === 'defi' ? (etat.defiId ?? exp.defis[0]?.id) : null);
  const ch = exp.chapitreUrl;
  const majLe = new Date(etat.majLe);

  return (
    <div className="lb" data-pret={monte ? 'oui' : undefined} data-mode={etat.mode} data-vue={etat.vue}>
      <aside className={`lb-cote${tiroir ? ' is-ouvert' : ''}`} aria-label="Chapitre et navigation">
        <button type="button" className="lb-cote-fermer lb-icone" onClick={() => setTiroir(false)} aria-label="Fermer le menu du chapitre">
          <X size={18} aria-hidden="true" />
        </button>
        <Link href={ch} className="lb-retour" prefetch={false}>
          <ArrowLeft size={17} aria-hidden="true" /> Retour au chapitre
        </Link>
        <div className="lb-matiere">
          {exp.discipline === 'maths' ? <Ruler size={30} aria-hidden="true" /> : exp.discipline === 'svt' ? <Leaf size={30} aria-hidden="true" /> : <Zap size={30} aria-hidden="true" />}
          <div>
            <strong>{exp.disciplineLabel}</strong>
            <span>{exp.classe}</span>
          </div>
        </div>
        <nav className="lb-nav" aria-label="Le chapitre">
          <p className="lb-chapitre">Chapitre {exp.chapitreTitre.replace(' · ', ' : ')}</p>
          <Link href={`${ch}#cours`} prefetch={false}>
            <BookOpen size={16} aria-hidden="true" /> Cours
          </Link>
          <Link href={`${ch}#exemples`} prefetch={false}>
            <Lightbulb size={16} aria-hidden="true" /> Exemples
          </Link>
          <span className="lb-nav-actif" aria-current="page">
            <Box size={16} aria-hidden="true" /> Simulations 2D/3D
          </span>
          <Link href={`/laboratoire/experiences/${exp.id}/fiche`} prefetch={false}>
            <ClipboardList size={16} aria-hidden="true" /> Fiche de TP
          </Link>
          <Link href={`${ch}#exercices`} prefetch={false}>
            <ListChecks size={16} aria-hidden="true" /> Exercices
          </Link>
          <Link href={`${ch}#quiz`} prefetch={false}>
            <FlaskConical size={16} aria-hidden="true" /> Quiz
          </Link>
          <a href="#lb-analyse" onClick={() => setOnglet('analyse')}>
            <NotebookPen size={16} aria-hidden="true" /> Évaluation
          </a>
          <Link href="/laboratoire/mes-experiences" prefetch={false}>
            <Table2 size={16} aria-hidden="true" /> Mes expériences et rapports
          </Link>
        </nav>
        <div className="lb-progression">
          <p>Ma progression</p>
          <Anneau pourcent={prog.pourcent} />
          <p className="lb-progression-note">{etat.mode === 'guide' ? `${prog.etapes.filter((e) => e.fait).length} étape(s) sur ${prog.etapes.length}` : etat.mode === 'defi' ? 'Défi en cours' : `${prog.questionsJustes} réponse(s) juste(s) sur ${prog.questionsTotal}`}</p>
        </div>
      </aside>
      {tiroir && <button type="button" className="lb-voile" aria-label="Fermer le menu" onClick={() => setTiroir(false)} />}

      <div ref={scene} className={`lb-principal${plein ? ' is-plein' : ''}${panneaux ? ' is-panneaux' : ''}`}>
        <header className="lb-titre">
          <button type="button" className="lb-menu lb-icone" onClick={() => setTiroir(true)} aria-label="Ouvrir le menu du chapitre">
            <Menu size={20} aria-hidden="true" />
          </button>
          <h1>
            Simulation {etat.vue === '3d' ? '3D' : '2D'} : {exp.titre}
          </h1>
          <div className="lb-titre-infos">
            <div className="lb-modes" role="radiogroup" aria-label="Mode de l’expérience">
              {MODES.filter((m) => exp.modes.includes(m.id)).map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={etat.mode === m.id} className={`lb-mode${etat.mode === m.id ? ' is-on' : ''}`} onClick={() => changerMode(m.id)} title={m.description}>
                  Mode {m.label}
                </button>
              ))}
            </div>
            <span className="lb-info">
              <BarChart3 size={16} aria-hidden="true" /> Niveau : {exp.classe}
            </span>
            <span className="lb-info">
              <Clock size={16} aria-hidden="true" /> {exp.dureeMinutes} min
            </span>
          </div>
          <div className="lb-barre-progression" aria-hidden="true">
            <span style={{ width: `${prog.pourcent}%` }} />
          </div>
        </header>

        <section className={`lb-scene${plein ? ' is-plein' : ''}`} aria-label="Paillasse virtuelle">
          <div className="lb-vue">
            <div className="lb-rendu">
              <Vue kit={kit} vue={etat.vue} store={store} actions={actions} api={api} />
            </div>
            <Bulle exp={exp} store={store} prog={prog} libre={kit.libre} />
            <div className="lb-coin">
              {kit.Vue3D && (
              <button
                type="button"
                className="lb-coin-btn"
                onClick={() => {
                  setNote3d(null);
                  store.getState().ui({ vue: etat.vue === '3d' ? '2d' : '3d' });
                }}
                aria-label={etat.vue === '3d' ? 'Passer en vue 2D' : 'Passer en vue 3D'}
              >
                {etat.vue === '3d' ? '2D' : '3D'}
              </button>
              )}
              {plein && (
                <button type="button" className={`lb-coin-btn${panneaux ? ' is-on' : ''}`} onClick={() => setPanneaux(!panneaux)} aria-label={panneaux ? 'Cacher les réglages et mesures' : 'Afficher les réglages et mesures'} aria-pressed={panneaux} data-panneaux>
                  <Settings2 size={18} aria-hidden="true" />
                </button>
              )}
              <button type="button" className="lb-coin-btn" onClick={basculerPleinEcran} aria-label={plein ? 'Quitter le plein écran' : 'Plein écran'}>
                {plein ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
              </button>
            </div>
            {kit.commandes && etat.vue === '3d' && <Commandes api={api} />}
            <div className="lb-pile-messages">
              {kit.EnCours && <kit.EnCours store={store} actions={actions} />}
              <Annonces store={store} />
              <Assistant store={store} />
              {note3d && <p className="lb-annonce lb-annonce--info">{note3d}</p>}
            </div>
          </div>
          <kit.Boite exp={exp} store={store} actions={actions} />
          <kit.Outils store={store} actions={actions} api={api} vue={etat.vue} />
        </section>

        <nav className="lb-onglets" role="tablist" aria-label="Panneaux de l’expérience">
          {ONGLETS.filter((o) => kit.graphique || o.id !== 'graphique').map(({ id: o, label, Icon }) => (
            <button key={o} type="button" role="tab" aria-selected={onglet === o} className={onglet === o ? 'is-on' : ''} onClick={() => setOnglet(o)}>
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <aside className="lb-droite" aria-label="Mesures, réglages et graphique">
          <Panneau id="mesures" titre="Mesures en temps réel" Icon={Gauge} onglet="mesures" actif={onglet} className="lb-panneau--bleu">
            <kit.MesuresDirectes store={store} actions={actions} />
            <BoutonEnregistrer store={store} apresEnregistrement={enregistrer} />
          </Panneau>
          <Panneau id="reglages" titre="Réglages" Icon={Settings2} onglet="reglages" actif={onglet}>
            <kit.Reglages store={store} actions={actions} restrictions={restrictions} />
          </Panneau>
          {kit.graphique && (
            <Panneau id="graphique" titre="Graphique dynamique" Icon={BarChart3} onglet="graphique" actif={onglet} className="lb-panneau--bleu">
              <Graphique exp={exp} store={store} evolution={kit.evolution !== false} />
            </Panneau>
          )}
          <Panneau id="tableau" titre={`Tableau de mesures (${etat.mesures.length})`} Icon={Table2} onglet="mesures" actif={onglet}>
            <TableauMesures exp={exp} store={store} />
          </Panneau>
          <Panneau id="observations" titre="Observations" Icon={NotebookPen} onglet="mesures" actif={onglet}>
            <Observations store={store} />
          </Panneau>
        </aside>

        <div className="lb-bas">
          <Panneau id="guide" titre={etat.mode === 'defi' ? 'Défi' : etat.mode === 'libre' ? 'Mode libre' : 'Guide pas à pas'} Icon={ListChecks} onglet="guide" actif={onglet}>
            <Guide exp={exp} store={store} prog={prog} />
          </Panneau>
          <Panneau id="schema" titre={kit.schemaTitre ?? 'Schéma de référence'} Icon={ScanLine} onglet="schema" actif={onglet}>
            <kit.Schema etat={etat} exp={exp} />
          </Panneau>
          <Panneau id="analyse" titre="Analyse et conclusion" Icon={Lightbulb} onglet="analyse" actif={onglet}>
            <Analyse exp={exp} store={store} />
          </Panneau>
          <div className={`lb-suite${onglet !== 'analyse' ? ' is-cache-mobile' : ''}`}>
            <Link href={`/laboratoire/experiences/${exp.id}/fiche`} className="lb-btn lb-btn--plein lb-btn--grand" prefetch={false}>
              <Download size={18} aria-hidden="true" /> Ouvrir ma fiche de TP
            </Link>
            <div className="lb-continuer">
              <p>Continuer vers :</p>
              <Link href={`${ch}#exercices`} className="lb-btn lb-btn--vert" prefetch={false}>
                Exercices associés <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <Recommencer store={store} />
            <p className="gd-note">
              Enregistré sur cet appareil à {majLe.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}. Modèle {exp.modele.id} v{exp.modele.version}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
