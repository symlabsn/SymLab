'use client';
// Kit « jardin expérimental » (SVT 6e, L8) : trois stations (germoir, graine ouverte, jardin),
// conditions de chaque boîte et de chaque bac, ligne du temps, journal d'observation avec courbe de
// croissance, graine à légender.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CalendarPlus, Flower2, NotebookPen, Pause, Play, RotateCcw, Scissors, Sprout, Wheat } from 'lucide-react';
import { moteurGermination } from '@/lab-engine/models/germination/moteur';
import { BOITES, JOURS_MAX, NOM_EAU, NOM_ETAT, NOM_LUMIERE, NOM_TEMP } from '@/lab-engine/models/germination/modele';
import * as J from '@/lab-engine/models/germination/jardin';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../germination/Vue2D';
import GraineOuverte from '../germination/GraineOuverte';
import { creerInteractions } from '../germination/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../germination/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du jardin en 3D…</div> });
const MATERIEL = ['boites-petri', 'graines-niebe', 'refrigerateur', 'scalpel', 'bacs-vitres', 'bouture-manioc', 'arrosoir', 'carnet-observation'];
export const COULEUR_BAC = { 1: '#1553c1', 2: '#b3261e', 3: '#2f7d3a' };
const virgule = (x) => String(x).replace('.', ',');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)} title={`Découvrir : ${equipement(m)?.nom}`}>
          <span className={`am-icone gm-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

const useStation = (store) => useStore(store, (s) => s.extra?.station ?? 'germoir');

function Outils({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const station = useStation(store);
  const b = (id, label, Icon, onClick, on = false, desactive = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const jd = g.jardin;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes du jardin expérimental">
      {b('station-germoir', 'Germoir', Sprout, () => actions.allerA('germoir'), station === 'germoir')}
      {b('ouvrir-graine', g.grainOuverte ? 'Refermer la graine' : 'Ouvrir une graine', Scissors, () => actions.ouvrir(), station === 'graine')}
      {b('station-jardin', 'Jardin', Flower2, () => actions.allerA('jardin'), station === 'jardin')}
      <span className="am-separateur" aria-hidden="true" />
      {station === 'jardin' ? (
        <>
          {b('jardin-jour', '+ 1 jour', CalendarPlus, () => actions.avancerJardin(1), false, jd.jour >= J.JOURS_JARDIN)}
          {b('jardin-5', '+ 5 jours', CalendarPlus, () => actions.avancerJardin(5), false, jd.jour >= J.JOURS_JARDIN)}
          {b('noter', 'Noter', NotebookPen, () => actions.noter())}
          {b('recolter', 'Récolter', Wheat, () => actions.recolter(), false, !J.BACS.some((n) => J.grainesMures(jd, n)) || Object.keys(jd.recolte).length > 0)}
          {b('replanter', 'Replanter', RotateCcw, () => actions.replanter())}
          {J.BACS.map((n) => b(`bac-${n}`, `Bac ${n}`, null, () => actions.choisirBac(n), sel === `bac-${n}`))}
        </>
      ) : (
        <>
          {b('jour', '+ 1 jour', CalendarPlus, () => actions.avancer(1))}
          {b('jours-2', '+ 2 jours', CalendarPlus, () => actions.avancer(2))}
          {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
          {BOITES.map((n) => b(`boite-${n}`, `Boîte ${n}`, null, () => actions.choisirBoite(n), sel === `boite-${n}`))}
        </>
      )}
    </div>
  );
}

const PHASES = {
  germoir: [
    [0, 'gonflement'],
    [2, 'radicule'],
    [4, 'tigelle, premières feuilles'],
  ],
  jardin: [
    [0, 'levée'],
    [12, 'croissance'],
    [45, 'fleurs'],
    [57, 'gousses'],
  ],
};
/** Ligne du temps de la station : jour en cours, repères du niébé, lecture continue. */
function LigneDuTemps({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => Boolean(s.extra?.lecture));
  const jardin = useStation(store) === 'jardin';
  const jour = jardin ? g.jardin.jour : g.jour;
  const max = jardin ? J.JOURS_JARDIN : JOURS_MAX;
  const phases = PHASES[jardin ? 'jardin' : 'germoir'];
  const pos = (j) => `${(j / max) * 100}%`;
  return (
    <div className="lb-fil cu-frise" data-jour={jour}>
      <button type="button" className="lb-btn lb-btn--clair" data-geste="lancer" onClick={() => actions.lancer()} disabled={jour >= max && !lecture} aria-label={lecture ? 'Pause' : 'Faire passer les jours'}>
        {lecture ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
      <div className="cu-frise-piste" role="img" aria-label={`Jour ${jour} sur ${max}`}>
        {phases.map(([de, nom], i) => (
          <span key={nom} title={nom} className={`cu-stade${jour >= de && jour > 0 ? ' is-passe' : ''}`} style={{ left: pos(de), width: pos((phases[i + 1]?.[0] ?? max) - de) }}>
            {nom}
          </span>
        ))}
        <span className="cu-curseur" style={{ left: pos(jour) }} />
      </div>
      <strong className="cu-frise-texte">
        Jour {jour}
        <small>{jardin ? 'niébé, repères' : 'germoir'}</small>
      </strong>
    </div>
  );
}

function CourbeCroissance({ jd }) {
  const W = 260;
  const H = 130;
  const x = (j) => 30 + (j / J.JOURS_JARDIN) * (W - 40);
  const y = (cm) => H - 20 - (cm / 65) * (H - 32);
  const l = jd.journal.filter((p) => p.essai === jd.essai);
  return (
    <figure className="am-courbes" aria-label="Courbe de croissance tirée du journal">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Hauteur des plantes notée dans le journal, en centimètres">
        {[0, 20, 40, 60].map((cm) => (
          <g key={cm}>
            <line x1="30" x2={W - 10} y1={y(cm)} y2={y(cm)} stroke="#e3e9f4" />
            <text x="26" y={y(cm) + 3} textAnchor="end" className="am-legende">
              {cm}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50, 60, 70].map((j) => (
          <text key={j} x={x(j)} y={H - 5} textAnchor="middle" className="am-legende">
            {j}
          </text>
        ))}
        {J.BACS.map((n) => {
          const pts = l.filter((p) => p.bac === n).sort((a, b) => a.jour - b.jour);
          return (
            <g key={n} stroke={COULEUR_BAC[n]} fill={COULEUR_BAC[n]}>
              <polyline fill="none" strokeWidth="2" points={pts.map((p) => `${x(p.jour)},${y(p.hauteur)}`).join(' ')} />
              {pts.map((p) => (
                <circle key={p.jour} cx={x(p.jour)} cy={y(p.hauteur)} r="2.8" stroke="none" />
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption className="am-courbes-legende">
        {J.BACS.map((n) => (
          <span key={n}>
            <i style={{ background: COULEUR_BAC[n] }} />
            Bac {n} (cm)
          </span>
        ))}
        <span>jours →</span>
      </figcaption>
    </figure>
  );
}

function Journal({ jd }) {
  const jours = J.joursNotes(jd);
  if (!jours.length) return <p className="gd-note">Journal vide : fais passer des jours, puis touche « Noter » (ou le carnet posé sur la table).</p>;
  return (
    <div className="gm-journal" data-journal={jours.length}>
      <p className="rg-label">Journal d’observation</p>
      <CourbeCroissance jd={jd} />
      <table className="cu-table">
        <thead>
          <tr>
            <th>Jour</th>
            <th>Bac</th>
            <th>Ce que l’on voit</th>
            <th>Hauteur</th>
            <th>Feuilles</th>
            <th>Racines</th>
          </tr>
        </thead>
        <tbody>
          {jours.flatMap((j) =>
            jd.journal
              .filter((p) => p.essai === jd.essai && p.jour === j)
              .map((p) => (
                <tr key={`${j}-${p.bac}`}>
                  <td>{p.bac === '1' ? j : ''}</td>
                  <th style={{ color: COULEUR_BAC[p.bac] }}>{p.bac}</th>
                  <td>{p.stade}</td>
                  <td>{virgule(p.hauteur)} cm</td>
                  <td>{p.feuilles}</td>
                  <td>{virgule(p.racines)} cm</td>
                </tr>
              )),
          )}
        </tbody>
      </table>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const jd = useStore(store, (s) => s.montage.jardin);
  const jardin = useStation(store) === 'jardin';
  const temps = (
    <div className="md-carte" data-mesure={jardin ? 'jour-jardin' : 'jour'}>
      <span className="md-icone" aria-hidden="true">
        <CalendarPlus size={18} />
      </span>
      <div className="md-texte">
        <span className="md-titre">Durée</span>
        <span className="md-source">{jardin ? `depuis la plantation (culture ${jd.essai})` : 'depuis la mise en germoir'}</span>
      </div>
      <output className="md-valeur">jour {jardin ? jd.jour : r.jour}</output>
    </div>
  );
  if (jardin)
    return (
      <>
        {temps}
        {J.BACS.map((n) => {
          const p = r.plantes[n];
          return (
            <div className="am-capteur gm-plante" key={n} style={{ '--am-cloche': COULEUR_BAC[n] }} data-mesure={`bac-${n}`}>
              <p className="am-capteur-titre">
                Bac {n} · {J.DEPART[p.depart].court}
              </p>
              <output className="am-capteur-valeur">
                {virgule(p.hauteur)} <small>cm {p.depart === 'bouture' ? '(pousse)' : 'de haut'}</small>
              </output>
              <span className="am-capteur-ligne">{p.stade}</span>
              <span className="am-capteur-ligne">
                {p.feuilles} feuille{p.feuilles > 1 ? 's' : ''} · racines {virgule(p.racines)} cm
                {p.gousses ? ` · ${p.gousses} gousse${p.gousses > 1 ? 's' : ''}` : p.fleurs ? ` · ${p.fleurs} fleur${p.fleurs > 1 ? 's' : ''}` : ''}
              </span>
              {jd.recolte[n] ? <span className="am-capteur-ligne">Récolte : environ {jd.recolte[n]} graines</span> : null}
              <span className="am-capteur-ligne am-capteur-cond">{J.texteBac(jd.bacs[n])}</span>
            </div>
          );
        })}
        <Journal jd={jd} />
      </>
    );
  return (
    <>
      {temps}
      {BOITES.map((b) => (
        <div className="md-carte" data-mesure={`boite-${b}`} key={b}>
          <span className="md-icone" aria-hidden="true">
            <Sprout size={18} />
          </span>
          <div className="md-texte">
            <span className="md-titre">Boîte {b}</span>
            <span className="md-source">graines germées sur 10</span>
          </div>
          <output className="md-valeur" aria-live="polite">
            {r.jour ? `${r.germees[b]}/10` : '—'}
          </output>
        </div>
      ))}
    </>
  );
}

const COURTS = {
  eau: { sec: 'sec', humide: 'humide', noye: 'noyé' },
  temperature: { piece: 'pièce, 28 °C', frigo: 'froid, 5 °C' },
  lumiere: { lumiere: 'lumière', obscurite: 'obscurité' },
  etat: { vivantes: 'vivantes', bouillies: 'bouillies' },
};
const LONGS = { eau: NOM_EAU, temperature: NOM_TEMP, lumiere: NOM_LUMIERE, etat: NOM_ETAT };

function Choix({ id, nom, courts, longs, valeur, onChoisir, inactif }) {
  return (
    <div className="am-facteur">
      <span className="am-facteur-nom">{nom}</span>
      <div className="mi-choix" role="radiogroup" aria-label={nom}>
        {Object.keys(courts).map((v) => (
          <button key={v} type="button" role="radio" aria-checked={valeur === v} disabled={inactif} className={`mi-bouton${valeur === v ? ' is-on' : ''}`} data-reglage={`${id}-${v}`} title={longs[v]} onClick={() => onChoisir(v)}>
            {courts[v]}
          </button>
        ))}
      </div>
    </div>
  );
}
const tables = (o) => [Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.court])), Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.nom]))];
const CHOIX_BAC = [
  ['depart', 'Je plante', ...tables(J.DEPART)],
  ['substrat', 'Sol', ...tables(J.SUBSTRAT)],
  ['arrosage', 'Eau', ...tables(J.ARROSAGE)],
  ['eclairement', 'Lumière', ...tables(J.ECLAIREMENT)],
];

function Reglages({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const station = useStation(store);
  if (station === 'jardin') {
    const fige = g.jardin.jour > 0;
    const paires = [['1', '2'], ['1', '3'], ['2', '3']].map(([a, b]) => [a, b, J.differences(g.jardin.bacs[a], g.jardin.bacs[b])]).filter(([, , d]) => d.length === 1 && d[0] !== 'depart');
    const noms = { substrat: 'le sol', arrosage: 'l’eau', eclairement: 'la lumière' };
    return (
      <div className="rg am-cloches">
        {fige && <p className="gd-note">Culture commencée : les conditions sont verrouillées jusqu’à « Replanter ».</p>}
        {J.BACS.map((n) => (
          <div className={`rg-bloc am-cloche${sel === `bac-${n}` ? ' is-choisi' : ''}`} key={n} style={{ '--am-cloche': COULEUR_BAC[n] }}>
            <p className="rg-label">Bac {n}</p>
            {CHOIX_BAC.map(([k, nom, courts, longs]) => (
              <Choix key={k} id={`bac${n}-${k}`} nom={nom} courts={courts} longs={longs} valeur={g.jardin.bacs[n][k]} inactif={fige} onChoisir={(v) => actions.reglerBac(n, { [k]: v })} />
            ))}
          </div>
        ))}
        <p className="rg-note" data-comparaisons={paires.length}>
          {paires.length ? `Comparaison possible : ${paires.map(([a, b, d]) => `bacs ${a} et ${b}, seul ${noms[d[0]]} change`).join(' ; ')}.` : 'Pour comparer deux bacs, plante la même chose et ne change qu’une seule condition.'}
        </p>
        <Presentation type={sel && equipement(sel) ? sel : 'bacs-vitres'} />
      </div>
    );
  }
  const fige = g.jour > 0;
  return (
    <div className="rg am-cloches">
      {g.grainOuverte && (
        <div className="gm-ouverte">
          <p className="gd-note">Graine gonflée ouverte : touche chaque partie pour la nommer ({g.partiesVues.length}/5).</p>
          <GraineOuverte vues={g.partiesVues} onPartie={actions.partie} />
        </div>
      )}
      {fige && <p className="gd-note">Expérience lancée : les conditions sont verrouillées jusqu’à « Recommencer ».</p>}
      {BOITES.map((b) => (
        <div className={`rg-bloc am-cloche${sel === `boite-${b}` ? ' is-choisi' : ''}`} key={b}>
          <p className="rg-label">
            Boîte {b}
            {b === 'A' ? ' · témoin' : ''}
          </p>
          {[
            ['eau', 'Eau'],
            ['temperature', 'Chaleur'],
            ['lumiere', 'Lumière'],
            ['etat', 'Graines'],
          ].map(([k, nom]) => (
            <Choix key={k} id={`${b}-${k}`} nom={nom} courts={COURTS[k]} longs={LONGS[k]} valeur={g.boites[b][k]} inactif={fige} onChoisir={(v) => actions.regler(b, { [k]: v })} />
          ))}
        </div>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'boites-petri'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 300 100" className="gf-schema" role="img" aria-label="Étapes : de la graine à la plante, et de la bouture à la plante">
        {[0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${28 + k * 48} 58)`}>
            <ellipse cx="0" cy="0" rx={k ? 11 : 8} ry={k ? 7 : 5.5} fill="#e9d6b0" stroke="#8b5a2b" />
            {k >= 1 && <line x1="4" y1="4" x2={7 + k * 2} y2={12 + k * 4} stroke="#d9c9a0" strokeWidth="3" />}
            {k >= 2 && <line x1="0" y1="-6" x2="0" y2={-14 - (k - 2) * 12} stroke={k === 3 ? '#3f8f3a' : '#e6d27a'} strokeWidth="3" />}
            {k === 3 && <ellipse cx="7" cy="-28" rx="8" ry="3.4" fill="#3f8f3a" />}
            {k === 3 && <ellipse cx="-7" cy="-28" rx="8" ry="3.4" fill="#3f8f3a" />}
            <text x="0" y="36" textAnchor="middle" fontSize="7">
              {['graine', 'radicule', 'tigelle', 'feuilles'][k]}
            </text>
          </g>
        ))}
        <line x1="212" x2="212" y1="10" y2="92" stroke="#c9d4e6" />
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${234 + k * 42} 58)`}>
            <rect x="-3.5" y="-16" width="7" height="34" rx="2" fill="#97826a" stroke="#64523f" />
            {k === 1 && (
              <>
                {[-1, 1].map((s) => (
                  <path key={s} d={`M0 18 q ${s * 6} 4 ${s * 11} 9 M0 10 q ${s * 8} 2 ${s * 13} 8`} fill="none" stroke="#d9c9a0" strokeWidth="2" />
                ))}
                <path d="M2 -14 q 8 -6 6 -20" fill="none" stroke="#3f8f3a" strokeWidth="2.4" />
                {[-50, -20, 10, 40].map((a) => (
                  <ellipse key={a} cx="8" cy="-42" rx="2.4" ry="8" fill="#2f6b34" transform={`rotate(${a} 8 -34)`} />
                ))}
              </>
            )}
            <text x="0" y="36" textAnchor="middle" fontSize="7">
              {['bouture', 'reprise'][k]}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Une graine vivante germe avec de l’eau, de l’air et une température convenable. Un morceau de tige peut aussi donner une plante : il fait d’abord des racines, puis des pousses. On compare toujours au témoin, une seule condition à la fois.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n}, germoir : ${m.donnees?.texte ?? ''}.`);
}

const kitGermination = {
  moteur: moteurGermination,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: LigneDuTemps,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'De la graine ou de la bouture à la plante',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : combine les conditions comme tu veux au germoir et au jardin, et suis les plantes jour après jour.',
};

export default kitGermination;
