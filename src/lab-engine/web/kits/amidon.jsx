'use client';
// Kit « amidon d'une feuille » (SVT 6e) : paillasse 3D et 2D, matériel à découvrir, gestes de
// l'expérience (obscurité, lampe, temps, cache, prélèvement, test à l'eau iodée), couleurs lues
// sur la feuille en test, schéma du montage.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Clock, Lamp, LocateFixed, Moon, Scissors, Shield, Undo2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurAmidon, texteCouleur } from '@/lab-engine/models/amidon/moteur';
import { ORDRE_TEST, ZONES } from '@/lab-engine/models/amidon/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Paillasse2D, { Feuille } from '../amidon/Paillasse2D';
import { creerInteractions, NOMS_ETAPES } from '../amidon/interactions';
import { TEINTES } from '../amidon/couleurs';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../amidon/Scene3D'), {
  ssr: false,
  loading: () => <div className="lb-chargement">Chargement de la paillasse 3D…</div>,
});

const COURTS = { 'plante-panachee': 'Plante panachée', 'lampe-eclairage': 'Lampe', 'cache-aluminium': 'Cache aluminium', 'bain-alcool': 'Eau bouillante et alcool', 'eau-iodee': 'Eau iodée' };
const MATERIEL = ['plante-panachee', 'lampe-eclairage', 'cache-aluminium', 'bain-alcool', 'eau-iodee'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel de l’expérience">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} onClick={() => actions.voir(m)} data-materiel={m} title={`Découvrir : ${equipement(m)?.nom}`}>
          <span className={`am-icone am-icone--${m}`} aria-hidden="true" />
          <span>{COURTS[m]}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const selection = useStore(store, (s) => s.selection);
  const feuille = p.feuilles.find((f) => f.id === selection && !f.prelevee);
  const b = (id, label, Icon, onClick, on = false, desactive = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’expérience">
      {b('obscurite', '48 h à l’obscurité', Moon, () => actions.obscurite())}
      {b('lampe', p.plante.lampe ? 'Éteindre la lampe' : 'Allumer la lampe', Lamp, () => actions.lampe(), p.plante.lampe)}
      {b('h1', '+ 1 h', Clock, () => actions.attendre(1))}
      {b('h4', '+ 4 h', Clock, () => actions.attendre(4))}
      <span className="am-separateur" aria-hidden="true" />
      {p.feuilles.map((f) => b(`feuille-${f.id}`, f.prelevee ? `${f.id} cueillie` : f.id, null, () => actions.choisirFeuille(f.id), selection === f.id, f.prelevee))}
      {b('cache', feuille?.cache ? 'Retirer le cache' : 'Poser le cache', Shield, () => actions.cache(feuille.id), false, !feuille)}
      {b('prelever', 'Prélever', Scissors, () => actions.prelever(feuille.id), false, !feuille || Boolean(p.enTest))}
      <span className="am-separateur" aria-hidden="true" />
      {ORDRE_TEST.map((e) => b(e, NOMS_ETAPES[e], null, () => actions.traiter(e), false, !p.enTest))}
      {b('ranger', 'Ranger la feuille', Undo2, () => actions.ranger(), false, !p.enTest)}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const p = useStore(store, (s) => s.montage);
  const couleurs = useStore(store, (s) => s.resultat.couleurs);
  const f = p.feuilles.find((x) => x.id === p.enTest);
  return (
    <>
      <div className="md-carte" data-mesure="horloge">
        <span className="md-icone" aria-hidden="true">
          <Clock size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Horloge et lumière</span>
          <span className="md-source">
            {p.plante.obscurite48h ? '48 h d’obscurité faites' : 'pas d’obscurité préalable'} · lampe {p.plante.lampe ? 'allumée' : 'éteinte'}
          </span>
        </div>
        <output className="md-valeur">
          {p.plante.heures}
          <small> h</small>
        </output>
      </div>
      {f ? (
        <div className="am-lecture" data-mesure="feuille-en-test">
          <p className="md-titre">
            Feuille {f.id} · {f.heuresLumiere} h de lumière{f.cache ? ' · avait un cache' : ''}
          </p>
          <ul>
            {ZONES.filter((z) => z.id !== 'verte-cachee' || f.cache).map((z) => (
              <li key={z.id} data-zone={z.id}>
                <span className="am-pastille" style={{ background: TEINTES[couleurs[f.id][z.id]] }} aria-hidden="true" />
                <span>{z.nom}</span>
                <strong>{texteCouleur(couleurs[f.id][z.id])}</strong>
              </li>
            ))}
          </ul>
          <p className="gd-note">Traitements : {f.test.length ? f.test.map((e) => NOMS_ETAPES[e].toLowerCase()).join(', ') : 'aucun'}.</p>
        </div>
      ) : (
        <p className="gd-note">Aucune feuille dans la zone de test : prélève une feuille pour observer ses couleurs.</p>
      )}
    </>
  );
}

function Reglages({ store, actions }) {
  const selection = useStore(store, (s) => s.selection);
  const p = useStore(store, (s) => s.montage);
  const f = p.feuilles.find((x) => x.id === selection);
  if (f) {
    return (
      <div className="rg">
        <div className="rg-bloc">
          <p className="rg-label">
            Feuille {f.id} · {f.prelevee ? 'cueillie' : 'sur la plante'} · {f.heuresLumiere} h de lumière{f.cache ? ' · cache posé' : ''}
          </p>
          {!f.prelevee && (
            <div className="am-actions">
              <button type="button" className="lb-btn lb-btn--clair" onClick={() => actions.cache(f.id)}>
                {f.cache ? 'Retirer le cache' : 'Poser le cache'}
              </button>
              <button type="button" className="lb-btn lb-btn--plein" onClick={() => actions.prelever(f.id)} disabled={Boolean(p.enTest)}>
                Prélever
              </button>
            </div>
          )}
        </div>
        <Presentation type="plante-panachee" />
      </div>
    );
  }
  if (selection && equipement(selection)) return <Presentation type={selection} />;
  return <p className="gd-note">Touche un objet de la paillasse ou du matériel pour lire son rôle et son mode d’emploi.</p>;
}

const NEUTRES = { 'verte-eclairee': 'verte', 'verte-cachee': 'verte', blanche: 'blanche' };

function Schema() {
  return (
    <>
      <svg viewBox="0 0 240 120" className="am-schema" role="img" aria-label="Schéma du montage : feuille panachée avec un cache en aluminium sur sa partie verte ; les trois parties à comparer">
        <Feuille id="" couleurs={NEUTRES} cache montrerCache x={90} y={60} echelle={1.6} />
        <g className="am-schema-legende">
          <line x1="70" y1="58" x2="20" y2="20" />
          <text x="4" y="14">partie verte éclairée</text>
          <line x1="90" y1="34" x2="150" y2="14" />
          <text x="152" y="16">cache (aluminium)</text>
          <line x1="140" y1="66" x2="170" y2="96" />
          <text x="150" y="108">partie blanche</text>
        </g>
      </svg>
      <p className="gd-note">Une seule différence entre deux parties vertes : la lumière (le cache sert de témoin). Une seule différence entre la partie verte éclairée et la partie blanche : la chlorophylle.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => {
    const d = m.donnees;
    if (!d) store.getState().annoncer('info', `Mesure n° ${m.n} : aucune feuille dans la zone de test.`);
    else if (!d.lisible) store.getState().annoncer('info', `Observation n° ${m.n} enregistrée, mais illisible : la feuille ${d.feuille} n’a pas été décolorée puis traitée à l’eau iodée.`);
    else store.getState().annoncer('succes', `Observation n° ${m.n} enregistrée : feuille ${d.feuille}, partie verte éclairée ${texteCouleur(d.zones['verte-eclairee'])}.`);
  };
}

const kitAmidon = {
  moteur: moteurAmidon,
  Vue3D: Scene3D,
  Vue2D: Paillasse2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma du montage',
  apresEnregistrement,
  graphique: false,
  libre: 'Mode libre : choisis tes conditions (obscurité, cache, durée d’éclairement) et teste les feuilles.',
};

export default kitAmidon;
