'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Check,
  CircleHelp,
  Clock,
  FileText,
  FlaskConical,
  Home,
  Lightbulb,
  MonitorSmartphone,
  NotebookPen,
  PencilRuler,
  Scale,
  Sparkles,
  Users,
  WifiOff,
} from 'lucide-react';
import { INVESTIGATIONS, STEPS, SUBJECTS } from './investigations';
import { LaboIcon } from './LaboIcon';
import { useHydrated, useLabStore } from './useLabStore';
import { preloadBenches } from './benches/loaders';
import { warmOffline, whenOfflineReady } from './offline';

const STEP_INFO = [
  { Icon: CircleHelp, text: 'Une énigme du quotidien à résoudre.' },
  { Icon: Lightbulb, text: 'Tu prédis la réponse avant de mesurer.' },
  { Icon: FlaskConical, text: 'Sur la paillasse virtuelle ou avec le matériel de la maison.' },
  { Icon: BarChart3, text: 'Tableau de mesures, graphique, droite modèle.' },
  { Icon: Scale, text: 'Tes mesures valident ou réfutent ton hypothèse.' },
  { Icon: FileText, text: 'À imprimer ou à envoyer à ton professeur.' },
];

const LAB_PAGES = ['/labo', '/labo/cahier', '/labo/libre', ...INVESTIGATIONS.map((d) => `/labo/${d.id}`)];

const CYCLES = [
  { id: 'all', label: 'Tout' },
  { id: 'college', label: 'Collège' },
  { id: 'lycee', label: 'Lycée' },
];
const LEVEL_CYCLE = { '6e': 'college', '5e': 'college', '4e': 'college', '3e': 'college', '2nde': 'lycee', '1ère': 'lycee', Tle: 'lycee' };

/** Classe saisie librement par l'élève (« 3e B », « Seconde S »…) → niveau du programme. */
function levelFromClasse(classe) {
  const t = (classe || '').trim().toLowerCase();
  if (/^6/.test(t)) return '6e';
  if (/^5/.test(t)) return '5e';
  if (/^4/.test(t)) return '4e';
  if (/^3/.test(t)) return '3e';
  if (/^(2|sec)/.test(t)) return '2nde';
  if (/^(1|prem)/.test(t)) return '1ère';
  if (/^(t|term)/.test(t)) return 'Tle';
  return null;
}

function statusOf(inv) {
  if (!inv) return { cls: 'new', text: 'Nouvelle', cta: 'Commencer' };
  if (inv.completedAt) {
    return {
      cls: 'ok',
      text: `Terminée le ${new Date(inv.completedAt).toLocaleDateString('fr-FR')}`,
      cta: 'Revoir',
      icon: true,
    };
  }
  const n = (inv.rows || []).length;
  return {
    cls: 'warn',
    text: `En cours · étape ${(inv.step || 0) + 1}/${STEPS.length}${n ? ` · ${n} mesure${n > 1 ? 's' : ''}` : ''}`,
    cta: 'Continuer',
  };
}

export default function LaboHome() {
  const [store] = useLabStore();
  const hydrated = useHydrated();
  const [cycle, setCycle] = useState('all');
  const [subj, setSubj] = useState('all');
  const [level, setLevel] = useState(null);

  // Filtre venu d'un lien (ex. /labo?niveau=4e depuis l'espace collège), sinon la classe de l'élève.
  const filterSet = useRef(false);
  useEffect(() => {
    if (!hydrated || filterSet.current) return;
    filterSet.current = true;
    const p = new URLSearchParams(window.location.search);
    const niveau = p.get('niveau');
    const c = p.get('cycle');
    const lv = niveau && LEVEL_CYCLE[niveau] ? niveau : !c ? levelFromClasse(store.profile.classe) : null;
    if (lv) {
      setLevel(lv);
      setCycle(LEVEL_CYCLE[lv]);
    } else if (c === 'college' || c === 'lycee') setCycle(c);
  }, [hydrated, store.profile.classe]);

  // Les pages et les paillasses du labo sont enregistrées en arrière-plan sur l'appareil :
  // l'élève pourra ensuite expérimenter sans connexion.
  const [offlineReady, setOfflineReady] = useState(false);
  useEffect(() => {
    let stopWait = () => {};
    let stopWarm = () => {};
    const t = window.setTimeout(() => {
      stopWait = whenOfflineReady(() => {
        preloadBenches();
        stopWarm = warmOffline(LAB_PAGES, (r) => setOfflineReady(!r.skipped && r.pages > 0));
      });
    }, 2000);
    return () => {
      window.clearTimeout(t);
      stopWait();
      stopWarm();
    };
  }, []);

  // Une investigation appartient à un cycle dès qu'une de ses classes en fait partie ;
  // celles de la classe de l'élève passent en premier.
  const inCycle = (d) => cycle === 'all' || d.levels.some((l) => LEVEL_CYCLE[l] === cycle);
  const list = INVESTIGATIONS.filter((d) => inCycle(d) && (subj === 'all' || d.subj === subj)).sort(
    (a, b) => (level ? Number(b.levels.includes(level)) - Number(a.levels.includes(level)) : 0)
  );
  const done = hydrated ? INVESTIGATIONS.filter((d) => store.inv[d.id]?.completedAt).length : 0;
  const freeCount = hydrated ? Object.keys(store.free || {}).length : 0;

  return (
    <div className="labo-page">
      <div className="labo-wrap wide labo-stack labo-home">
        <section className="labo-hero">
          <p className="eyebrow">Labo d’investigation · SymLab</p>
          <h1 className="labo-hero-title">Fais des sciences, pas seulement des cours.</h1>
          <p className="labo-hero-text">
            Pose une question, formule une hypothèse, mesure, trace ton graphique et conclus à partir de <b>tes</b>{' '}
            résultats. Sur la paillasse virtuelle, ou pour de vrai avec une ficelle, des fleurs de bissap ou ton propre
            cœur. Sans compte, et même sans connexion.
          </p>
          <div className="labo-actions">
            <a href="#investigations" className="btn-sym btn-sym-sun">
              <FlaskConical size={18} /> Choisir une investigation
            </a>
            <Link href="/labo/libre" className="btn-sym btn-sym-onink">
              <PencilRuler size={18} /> Inventer mon expérience
            </Link>
          </div>
          <ul className="labo-hero-facts">
            <li>
              <MonitorSmartphone size={16} aria-hidden="true" /> Paillasses virtuelles réalistes
            </li>
            <li>
              <Home size={16} aria-hidden="true" /> Expériences avec le matériel de la maison
            </li>
            <li aria-live="polite">
              {offlineReady ? <Check size={16} aria-hidden="true" /> : <WifiOff size={16} aria-hidden="true" />}
              {offlineReady ? 'Prêt à fonctionner hors connexion sur cet appareil' : 'Fonctionne hors connexion'}
            </li>
          </ul>
        </section>

        <section className="labo-stack-sm" aria-labelledby="demarche">
          <h2 id="demarche" className="labo-h2">
            La démarche scientifique, en 6 étapes
          </h2>
          <ol className="labo-demarche">
            {STEPS.map((s, i) => {
              const { Icon, text } = STEP_INFO[i];
              return (
                <li key={s.id}>
                  <span className="labo-demarche-n">{i + 1}</span>
                  <span className="labo-demarche-ico" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <b>{s.label}</b>
                  <span className="labo-note">{text}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="investigations" className="labo-stack-sm labo-anchor" aria-labelledby="titre-investigations">
          <div className="labo-row labo-between">
            <h2 id="titre-investigations" className="labo-h2">
              Les investigations
            </h2>
            {done > 0 && (
              <span className="pill ok">
                <Check size={13} /> {done} terminée{done > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="labo-filters">
            <div className="chips" role="group" aria-label="Cycle">
              {CYCLES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip"
                  aria-pressed={cycle === c.id}
                  onClick={() => {
                    setCycle(c.id);
                    setLevel(null);
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="chips" role="group" aria-label="Matière">
              {[{ id: 'all', label: 'Toutes matières' }, ...Object.entries(SUBJECTS).filter(([k]) => k !== 'ma').map(([id, s]) => ({ id, label: s.label }))].map((s) => (
                <button key={s.id} type="button" className="chip" aria-pressed={subj === s.id} onClick={() => setSubj(s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="labo-inv-grid">
            {list.map((d) => {
              const st = hydrated ? statusOf(store.inv[d.id]) : statusOf(null);
              const recommended = level && d.levels.includes(level);
              return (
                <Link key={d.id} href={`/labo/${d.id}`} className="labo-inv-card">
                  <span className="labo-inv-top">
                    <span className={`labo-inv-ico ${d.subj}`}>
                      <LaboIcon name={d.icon} size={22} />
                    </span>
                    <span className="labo-tags">
                      <span className={`tag ${d.subj}`}>{SUBJECTS[d.subj].short}</span>
                      <span className="tag neutral">{d.levels.join(' · ')}</span>
                      {recommended && <span className="pill new">Recommandé en {level}</span>}
                    </span>
                  </span>
                  <span className="labo-inv-title">{d.title}</span>
                  <span className="labo-inv-sum">{d.summary}</span>
                  <span className="labo-inv-modes">
                    <span>
                      <MonitorSmartphone size={14} aria-hidden="true" /> {d.modes.virtual.label}
                    </span>
                    <span>
                      <Home size={14} aria-hidden="true" /> {d.modes.real.label}
                    </span>
                  </span>
                  <span className="labo-inv-foot">
                    <span className={`pill ${st.cls}`}>
                      {st.icon && <Check size={12} />} {st.text}
                    </span>
                    <span className="labo-meta">
                      <Clock size={13} aria-hidden="true" /> {d.duration} min
                    </span>
                    <span className="labo-inv-cta">
                      {st.cta} <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="labo-duo">
          <Link href="/labo/libre" className="labo-card labo-duo-card">
            <span className="labo-duo-ico">
              <Sparkles size={22} />
            </span>
            <span className="labo-stack-xs">
              <b>Expérience libre</b>
              <span className="labo-note">
                Ta question, ton protocole, tes mesures : le chronomètre, le tableau et le graphique sont à toi.
                {freeCount > 0 && ` ${freeCount} expérience${freeCount > 1 ? 's' : ''} en cours.`}
              </span>
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/labo/cahier" className="labo-card labo-duo-card">
            <span className="labo-duo-ico">
              <NotebookPen size={22} />
            </span>
            <span className="labo-stack-xs">
              <b>Mon cahier de labo</b>
              <span className="labo-note">Toutes tes investigations, tes compétences et la sauvegarde de ton travail.</span>
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section className="labo-card labo-teachers labo-stack-sm" aria-labelledby="profs">
          <h2 id="profs" className="labo-h2">
            <Users size={18} aria-hidden="true" /> Professeurs : un TP même sans salle de TP
          </h2>
          <ul className="labo-list">
            <li>En classe, projetez une paillasse virtuelle ou faites travailler les élèves par groupes sur un téléphone.</li>
            <li>
              Chaque investigation propose une version « pour de vrai » avec du matériel peu coûteux : ficelle, ressort,
              bissap, règle, chronomètre du téléphone.
            </li>
            <li>
              L’élève écrit son hypothèse avant de mesurer ; sa conclusion est confrontée à ses propres mesures, pas à une
              réponse toute faite.
            </li>
            <li>Le compte rendu se partage par WhatsApp ou s’imprime : vous le corrigez comme un compte rendu de TP.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
