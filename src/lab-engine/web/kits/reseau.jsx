'use client';
// Kit « réseau alimentaire » (SVT 6e, L3) : relier les êtres vivants par des flèches « est mangé
// par », puis perturber le milieu.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Eraser, GitFork, LocateFixed, Network, Skull, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurReseau } from '@/lab-engine/models/reseau/moteur';
import { ETRES, NOM_ROLE, PERTURBATIONS, RELATIONS_TOTALES, nom, texteChaine } from '@/lab-engine/models/reseau/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../reseau/Vue2D';
import { creerInteractions } from '../reseau/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../reseau/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la savane en 3D…</div> });
const MATERIEL = ['cartes-savane', 'fleches'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone rs-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Êtres vivants : touche le mangé, puis le mangeur">
      {ETRES.map((x) => (
        <button key={x.id} type="button" className={`lb-outil${r.selection === x.id ? ' is-on' : ''}`} data-etre={x.id} aria-pressed={r.selection === x.id} onClick={() => actions.toucher(x.id)}>
          <span className={`rs-pastille rs-pastille--${x.role}`} aria-hidden="true" />
          <span>{x.nom}</span>
        </button>
      ))}
      <span className="am-separateur" aria-hidden="true" />
      <button type="button" className="lb-outil" data-geste="effacer" onClick={() => actions.effacer()}>
        <Eraser size={17} aria-hidden="true" />
        <span>Effacer les flèches</span>
      </button>
      <button type="button" className="lb-outil" data-geste="zoom+" onClick={() => api.current?.zoom(0.85)}>
        <ZoomIn size={17} aria-hidden="true" />
        <span>Zoomer</span>
      </button>
      <button type="button" className="lb-outil" data-geste="zoom-" onClick={() => api.current?.zoom(1.18)}>
        <ZoomOut size={17} aria-hidden="true" />
        <span>Dézoomer</span>
      </button>
      <button type="button" className="lb-outil" data-geste="recentrer" onClick={() => api.current?.recentrer()}>
        <LocateFixed size={17} aria-hidden="true" />
        <span>Recentrer</span>
      </button>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const carte = (id, Icon, titre, source, valeur) => (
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
  return (
    <>
      {carte('fleches', Network, 'Relations trouvées', `sur ${RELATIONS_TOTALES} dans cette savane`, String(res.fleches))}
      {carte('chaine', GitFork, 'Plus longue chaîne', res.chaine.length ? texteChaine(res.chaine) : 'commence par un végétal', `${res.chaine.length} maillons`)}
      {carte('prives', Skull, 'Privés de nourriture', r.perturbation ? PERTURBATIONS[r.perturbation].titre : 'aucune perturbation', r.perturbation ? (res.prives.map(nom).join(', ') || 'aucun') : '—')}
    </>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="gd-note">Perturber le milieu (les flèches restent) :</p>
        <div className="mi-choix">
          <button type="button" className={`mi-bouton${!r.perturbation ? ' is-on' : ''}`} data-geste="perturbation-aucune" onClick={() => actions.perturber(null)}>
            aucune
          </button>
          {Object.entries(PERTURBATIONS).map(([id, p]) => (
            <button key={id} type="button" className={`mi-bouton${r.perturbation === id ? ' is-on' : ''}`} data-geste={`perturbation-${id}`} onClick={() => actions.perturber(id)}>
              {p.titre}
            </button>
          ))}
        </div>
        <ul className="rs-legende">
          {['producteur', 'herbivore', 'omnivore', 'carnivore'].map((x) => (
            <li key={x}>
              <span className={`rs-pastille rs-pastille--${x}`} aria-hidden="true" /> {NOM_ROLE[x]}
            </li>
          ))}
        </ul>
      </div>
      <Presentation type={sel && equipement(sel) ? sel : 'cartes-savane'} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 60" className="gf-schema" role="img" aria-label="Chaîne alimentaire : herbe, criquet, margouillat, serpent">
        {['Herbe', 'Criquet', 'Margouillat', 'Serpent'].map((t, i) => (
          <g key={t}>
            <rect x={4 + i * 54} y="18" width="46" height="20" rx="10" fill={['#3f9a4a', '#e0a400', '#c0392b', '#c0392b'][i]} />
            <text x={27 + i * 54} y="32" textAnchor="middle" fontSize="7.5" fill="#fff">
              {t}
            </text>
            {i < 3 && (
              <text x={53 + i * 54} y="31" textAnchor="middle" fontSize="9" fill="#0a2257">
                →
              </text>
            )}
          </g>
        ))}
        <text x="110" y="54" textAnchor="middle" fontSize="8">→ se lit « est mangé par »</text>
      </svg>
      <p className="gd-note">Une chaîne alimentaire commence toujours par un végétal chlorophyllien (producteur). Les chaînes d’un milieu se croisent en réseau : quand un maillon disparaît, ceux qui ne mangeaient que lui n’ont plus de nourriture.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitReseau = {
  moteur: moteurReseau,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma de référence',
  apresEnregistrement,
  libre: 'Mode libre : construis tout le réseau et teste chaque perturbation.',
};

export default kitReseau;
