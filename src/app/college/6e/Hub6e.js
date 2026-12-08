'use client';

// Parcours 6e : une matière à la fois, les labos 3D en tête, puis chaque
// chapitre du programme officiel avec les simulations qui s'y rattachent.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Box, Clock, Globe2, Leaf, Microscope, Target } from 'lucide-react';
import { programmeById } from '@/modules/academic';
import { SIMULATIONS_6E, lienSimulation, simulationsDuChapitre } from '@/modules/simulations';
import '../college.css';

const SUBJECTS = [
  ['maths', 'Mathématiques', 'maths-6e'],
  ['svt', 'SVT', 'svt-6e'],
];
const ICONS = { 'solides-espace': Box, 'reperage-sphere': Globe2, 'cellule-3d': Microscope, 'photosynthese-3d': Leaf };
const LEVELS = [['6e', true], ['5e', false], ['4e', false], ['3e', false]];

function useProgress() {
  const [p, setP] = useState({});
  useEffect(() => {
    const out = {};
    for (const s of SIMULATIONS_6E) {
      if (s.kind !== 'labo3d') continue;
      try { out[s.id] = JSON.parse(localStorage.getItem(`symlab:labo3d:${s.id}`) || '[]').length; } catch { out[s.id] = 0; }
    }
    setP(out);
  }, []);
  return p;
}

export default function Hub6e({ initialSubject = 'maths' }) {
  const [subject, setSubject] = useState(initialSubject);
  const progress = useProgress();
  const programme = programmeById(SUBJECTS.find(([id]) => id === subject)[2]);
  const labos = SIMULATIONS_6E.filter((s) => s.kind === 'labo3d' && s.subject === subject && s.status === 'publiee');

  const choose = (id) => {
    setSubject(id);
    window.history.replaceState(null, '', `?matiere=${id}`);
  };

  return (
    <main className="clg" data-subject={subject}>
      <header className="clg-head">
        <div className="clg-head-row">
          <Link href="/" className="clg-icon-btn" aria-label="Retour à l’accueil"><ArrowLeft size={20} aria-hidden="true" /></Link>
          <nav className="clg-levels" aria-label="Niveaux du collège">
            {LEVELS.map(([lv, ready]) => (ready
              ? <span key={lv} className="clg-level" aria-current="page">{lv}</span>
              : <span key={lv} className="clg-level" aria-disabled="true" title="Bientôt disponible">{lv}</span>))}
          </nav>
        </div>
        <p className="clg-eyebrow">Collège · programme officiel du Sénégal</p>
        <h1 className="clg-title">Sixième</h1>
        <p className="clg-lead">Manipule en 3D, règle les paramètres et observe le résultat changer en direct. Les sciences physiques commencent en 4e.</p>
        <div className="clg-seg" role="tablist" aria-label="Matière">
          {SUBJECTS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={subject === id} onClick={() => choose(id)}>{label}</button>
          ))}
        </div>
      </header>

      <section className="clg-section" aria-labelledby="labos-titre">
        <h2 id="labos-titre" className="clg-h2">Labos 3D en temps réel</h2>
        <div className="clg-labos">
          {labos.map((s) => {
            const Icon = ICONS[s.id] || Box;
            const done = progress[s.id] || 0;
            return (
              <Link key={s.id} href={lienSimulation(s)} className="clg-labo" data-testid={`labo-${s.id}`}>
                <span className="clg-labo-art" aria-hidden="true"><Icon size={34} strokeWidth={1.6} /></span>
                <span className="clg-labo-body">
                  <span className="clg-labo-refs">{s.refs.map((r) => r.split(':')[1]).join(' · ')}</span>
                  <span className="clg-labo-title">{s.title}</span>
                  <span className="clg-labo-sum">{s.summary}</span>
                  <span className="clg-labo-meta">
                    <span><Clock size={14} aria-hidden="true" /> {s.minutes} min</span>
                    <span><Target size={14} aria-hidden="true" /> {done}/{s.missions.length} missions</span>
                    <span className="clg-go">Ouvrir <ArrowRight size={14} aria-hidden="true" /></span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="clg-section" aria-labelledby="prog-titre">
        <h2 id="prog-titre" className="clg-h2">Le programme, chapitre par chapitre</h2>
        {programme.parts.map((part) => (
          <div key={part.title} className="clg-part">
            <h3 className="clg-part-title">{part.title}</h3>
            <ol className="clg-chapters">
              {part.items.map((item) => {
                const sims = simulationsDuChapitre(item.ref);
                return (
                  <li key={item.ref} className="clg-chapter">
                    <span className="clg-code">{item.code}</span>
                    <div className="clg-chapter-body">
                      <span className="clg-chapter-title">{item.title}</span>
                      {sims.length ? (
                        <span className="clg-sims">
                          {sims.map((s) => (
                            <Link key={s.id} href={lienSimulation(s)} className="clg-sim" data-kind={s.kind}>
                              {s.kind === 'labo3d' && <b>3D</b>} {s.title}
                            </Link>
                          ))}
                        </span>
                      ) : <span className="clg-soon">Simulation en préparation</span>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>
    </main>
  );
}
