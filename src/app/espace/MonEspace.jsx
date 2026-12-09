'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, ChevronRight, LifeBuoy, Lock, Medal, NotebookPen, Settings, TrendingUp } from 'lucide-react';
import { BADGES_LIST, LEVELS_XP } from '@/components/college/collegeData';

// Ce que l'appareil garde de l'élève (pas encore de compte) : progrès du collège et cahier de labo.
function lireAppareil() {
  const lire = (cle) => {
    try {
      return JSON.parse(window.localStorage.getItem(cle) || 'null');
    } catch {
      return null;
    }
  };
  const college = lire('symlab-college-v1') || {};
  const labo = lire('symlab-labo-v1') || {};
  const xp = Number(college.xp) || 0;
  let i = 0;
  while (i + 1 < LEVELS_XP.length && xp >= LEVELS_XP[i + 1][0]) i++;
  return {
    xp,
    niveau: `Niveau ${i + 1} · ${LEVELS_XP[i][1]}`,
    badges: Array.isArray(college.badges) ? college.badges : [],
    chapitres: Object.keys(college.coursesDone || {}).length,
    simulations: Array.isArray(college.explored) ? college.explored.length : 0,
    enquetes: Object.keys(labo.inv || {}).length,
    libres: Object.keys(labo.free || {}).length,
  };
}

export default function MonEspace() {
  const [d, setD] = useState(null);
  useEffect(() => {
    setD(lireAppareil());
  }, []);

  return (
    <>
      <section className="rub-section" aria-labelledby="esp-tableau">
        <h2 id="esp-tableau">Tableau de bord</h2>
        <div className="rub-grille">
          <article className="rub-carte">
            <div className="rub-carte-tete">
              <span className="rub-ico" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>
                <TrendingUp size={22} aria-hidden="true" />
              </span>
            </div>
            <h3>Mes progrès au collège</h3>
            {d ? (
              <p>
                {d.xp} XP · {d.niveau}
                <br />
                {d.chapitres} chapitre{d.chapitres > 1 ? 's' : ''} validé{d.chapitres > 1 ? 's' : ''} ·{' '}
                {d.badges.length} badge
                {d.badges.length > 1 ? 's' : ''} sur {BADGES_LIST.length}
              </p>
            ) : (
              <p>Lecture des données de cet appareil…</p>
            )}
            <Link href="/espace?vue=progres" className="btn-sym btn-sym-primary btn-sym-sm justify-self-start">
              Voir mon parcours
            </Link>
          </article>

          <article className="rub-carte" id="activites">
            <div className="rub-carte-tete">
              <span className="rub-ico">
                <NotebookPen size={22} aria-hidden="true" />
              </span>
            </div>
            <h3>Mes activités</h3>
            {d ? (
              <p>
                {d.enquetes} enquête{d.enquetes > 1 ? 's' : ''} du labo commencée{d.enquetes > 1 ? 's' : ''} ·{' '}
                {d.libres} expérience{d.libres > 1 ? 's' : ''} libre{d.libres > 1 ? 's' : ''} · {d.simulations}{' '}
                simulation
                {d.simulations > 1 ? 's' : ''} 3D ouverte{d.simulations > 1 ? 's' : ''} au collège
              </p>
            ) : (
              <p>Lecture des données de cet appareil…</p>
            )}
            <Link href="/labo/cahier" className="btn-sym btn-sym-primary btn-sym-sm justify-self-start">
              Mon cahier de labo
            </Link>
          </article>
        </div>
      </section>

      <section className="rub-section" id="badges" aria-labelledby="esp-badges">
        <h2 id="esp-badges">Mes badges</h2>
        <p>Ils se gagnent dans les TP guidés et les quiz du collège.</p>
        <ul className="esp-badges">
          {BADGES_LIST.map((b) => {
            const gagne = d?.badges.includes(b.id);
            return (
              <li key={b.id} className={gagne ? 'esp-badge-gagne' : ''}>
                {gagne ? <Award size={22} aria-hidden="true" /> : <Lock size={20} aria-hidden="true" />}
                <span>
                  <b>{b.name}</b>
                  <small>{b.desc}</small>
                  <small className="esp-etat">{gagne ? 'Gagné' : 'À gagner'}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rub-section" aria-label="Certificats, paramètres et aide">
        <div className="rub-grille">
          <article className="rub-carte" id="certificats">
            <div className="rub-carte-tete">
              <span className="rub-ico" style={{ background: 'var(--sun-soft)', color: 'var(--sun-ink)' }}>
                <Medal size={22} aria-hidden="true" />
              </span>
              <span className="pill warn">En préparation</span>
            </div>
            <h3>Mes certificats</h3>
            <p>Les certificats arriveront avec les comptes élèves.</p>
          </article>
          <article className="rub-carte" id="parametres">
            <div className="rub-carte-tete">
              <span className="rub-ico">
                <Settings size={22} aria-hidden="true" />
              </span>
              <span className="pill warn">En préparation</span>
            </div>
            <h3>Paramètres</h3>
            <p>Les réglages du compte arriveront avec les comptes élèves.</p>
          </article>
          <Link href="/aide" className="rub-lien">
            <span>
              <LifeBuoy
                size={18}
                aria-hidden="true"
                style={{ display: 'inline', marginRight: 6, color: 'var(--lab)' }}
              />
              Aide & Support
              <small>Questions courantes, hors connexion, contact</small>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
