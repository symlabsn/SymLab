'use client';
// Kit « bassin versant » (SVT 5e, L2) : quatre sources de pollution et leurs protections, cinq
// stations de prélèvement, une table de cinq analyses et un tableau d'impacts.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bug, CloudRain, Clock, Droplets, Factory, Filter, FishSymbol, FlaskConical, Map as Carte, MapPin, Recycle, RotateCcw, Sprout, Sun, Trash2, Waves, Wind } from 'lucide-react';
import { moteurBassin } from '@/lab-engine/models/bassin/moteur';
import * as B from '@/lab-engine/models/bassin/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D, { Plan } from '../bassin/Vue2D';
import { NOM_IMPACT, TRACEUR, texteImpact, texteValeur } from '../bassin/affichage';
import { creerInteractions } from '../bassin/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte as CarteMesure, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../bassin/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la rivière en 3D…</div> });
const ICONE = { champ: Sprout, quartier: Droplets, usine: Factory, decharge: Trash2 };
const ICONE_P = { champ: Sprout, quartier: Waves, usine: Filter, decharge: Recycle };
const COURT = { champ: 'Engrais', quartier: 'Eaux usées', usine: 'Atelier', decharge: 'Dépôt' };
const COURT_P = { champ: 'Bande de roseaux', quartier: 'Station d’épuration', usine: 'Bassin et filtre', decharge: 'Collecte et tri' };
const COURT_A = { nitrates: 'Nitrates', microbes: 'Microbes', dioxygene: 'Dioxygène', plomb: 'Plomb', plastiques: 'Plastiques' };
const ICONE_A = { nitrates: Sprout, microbes: Bug, dioxygene: FishSymbol, plomb: Factory, plastiques: Trash2 };

function Outils({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const vues = (
    <>
      <Bouton id="vue-bassin" label="Bassin versant" Icon={Carte} onClick={() => actions.vue('bassin')} on={b.vue === 'bassin'} />
      <Bouton id="vue-berge" label="Au bord de l’eau" Icon={Waves} onClick={() => actions.vue('berge')} on={b.vue === 'berge'} />
      <Bouton id="vue-analyses" label="Table d’analyse" Icon={FlaskConical} onClick={() => actions.vue('analyses')} on={b.vue === 'analyses'} />
    </>
  );
  // À la table, la barre montre les cinq analyses ; ailleurs, les gestes sur la rivière.
  if (b.vue === 'analyses')
    return (
      <div className="lb-outils am-gestes" role="toolbar" aria-label="Analyses de l’échantillon">
        {B.ANALYSES.map((a) => (
          <Bouton key={a} id={`analyse-${a}`} label={COURT_A[a]} Icon={ICONE_A[a]} onClick={() => actions.analyser(a)} on={b.faites.includes(a)} />
        ))}
        <Separateur />
        {vues}
      </div>
    );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le bassin versant">
      {B.SOURCES.map((s) => (
        <Bouton key={s} id={`source-${s}`} label={COURT[s]} Icon={ICONE[s]} onClick={() => actions.basculer(s)} on={b.sources[s].active} />
      ))}
      <Separateur />
      <Bouton id="attendre" label={`${B.PAS_HEURES} heures passent`} Icon={Clock} onClick={() => actions.attendre()} />
      <Bouton id="station-suivante" label="Station suivante" Icon={MapPin} onClick={() => actions.stationSuivante()} />
      <Bouton id="prelever" label="Prélever ici" Icon={FlaskConical} onClick={() => actions.prelever()} />
      <Separateur />
      {B.SOURCES.map((s) => (
        <Bouton key={s} id={`protection-${s}`} label={COURT_P[s]} Icon={ICONE_P[s]} onClick={() => actions.proteger(s)} on={b.sources[s].protegee} />
      ))}
      <Separateur />
      <Bouton id="sec" label="Saison sèche" Icon={Sun} onClick={() => actions.temps('sec')} on={b.temps === 'sec'} />
      <Bouton id="pluie" label="Pluie" Icon={CloudRain} onClick={() => actions.temps('pluie')} on={b.temps === 'pluie'} />
      <Bouton id="nettoyer" label="Rivière propre" Icon={RotateCcw} onClick={() => actions.nettoyer()} />
      <Separateur />
      {vues}
    </div>
  );
}

function EnCours({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const choisie = useStore(store, (s) => s.extra?.analyse ?? null);
  if (b.vue !== 'analyses')
    return (
      <Frise titre={`Heure ${b.heure} · ${b.temps === 'pluie' ? 'hivernage' : 'saison sèche'} · eau : ${B.VITESSE[b.temps]} km par heure`} note={`${B.INFO_STATION[b.station].nom}, km ${B.INFO_STATION[b.station].km} · points colorés = traceurs`}>
        <span className="bv-traceurs">
          {B.SOURCES.map((s) => (
            <span key={s}>
              <i style={{ background: TRACEUR[s].couleur }} aria-hidden="true" />
              {TRACEUR[s].nom}
            </span>
          ))}
        </span>
      </Frise>
    );
  const a = b.faites.includes(choisie) ? choisie : b.faites.at(-1);
  if (!a) return <Frise titre={b.echantillon ? 'Touche un matériel entouré de jaune pour faire l’analyse' : 'Prélève d’abord un échantillon'} note={`${b.faites.length} analyse(s) sur 5`} />;
  const i = B.INFO_ANALYSE[a];
  const juste = B.avisJuste(b, a);
  const suite = B.ANALYSES.find((x) => !b.faites.includes(x));
  return (
    <div className="lb-fil pg-panneau" data-avis-ouvert={a} aria-live="polite">
      <strong className="pg-nom">
        {i.nom}
        <small> · {texteValeur(a, b.echantillon.valeurs[a])}</small>
      </strong>
      <span className="pg-question">Règle : {i.regle}.</span>
      <div className="pg-choix" role="group" aria-label={`Avis : ${i.nom}`}>
        {[[false, 'Limite respectée', 'bon'], [true, 'Limite dépassée', 'mauvais']].map(([v, t, c]) => (
          <button key={t} type="button" data-avis={c} aria-pressed={b.avis[a] === v} className={`pg-bouton cv-bouton--${c}${b.avis[a] === v ? (juste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.juger(a, v)}>
            {t}
          </button>
        ))}
        {suite && juste && (
          <button type="button" className="pg-bouton" data-geste="analyse-suivante" onClick={() => actions.analyser(suite)}>
            Analyse suivante
          </button>
        )}
      </div>
    </div>
  );
}

/** Tableau d'impacts : la dernière mesure complète de chaque station. */
function Impacts({ store }) {
  const mesures = useStore(store, (s) => s.mesures);
  const l = B.STATIONS.map((s) => [s, mesures.map((m) => m.donnees).filter((d) => d?.station === s && d.impact).at(-1)]);
  return (
    <table className="qs-table cv-grille" data-impacts="">
      <thead>
        <tr>
          <th scope="col">Station</th>
          {Object.values(NOM_IMPACT).map((n) => (
            <th key={n} scope="col">
              {n}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {l.map(([s, d], i) => {
          const t = d && texteImpact(d.impact);
          const mauvais = d && { poissons: d.impact.poissons !== 'nombreux', baignade: !d.impact.baignade, boisson: d.impact.boisson === 'dangereuse', algues: d.impact.algues };
          return (
            <tr key={s}>
              <th scope="row">
                {i + 1}. {B.INFO_STATION[s].nom.split(',')[0]}
                {d && <small className="bv-heure">heure {d.heure}</small>}
              </th>
              {Object.keys(NOM_IMPACT).map((k) => (
                <td key={k} className={d ? `cv-note cv-note--${mauvais[k] ? 'mauvais' : 'bon'}` : ''}>
                  {d ? t[k] : '…'}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function MesuresDirectes({ store }) {
  const b = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <p className="gd-note">
        <strong>Échantillon :</strong> {b.echantillon ? `${B.INFO_STATION[b.echantillon.station].nom}, heure ${b.echantillon.heure}` : 'aucun'}
      </p>
      {B.ANALYSES.map((a) => (
        <CarteMesure key={a} id={a} Icon={ICONE_A[a]} titre={B.INFO_ANALYSE[a].nom} source={B.INFO_ANALYSE[a].regle} valeur={b.faites.includes(a) ? texteValeur(a, b.echantillon.valeurs[a]) : '…'} />
      ))}
      <CarteMesure id="fumees" Icon={Wind} titre="Fumées à l’école" source={`sous le vent ; au plus ${B.FUMEE_LIMITE} sur 100`} valeur={`${Math.round(r.fumees)} sur 100`} />
      <Impacts store={store} />
    </>
  );
}

function Reglages({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      <p className="rg-label">Station de prélèvement</p>
      <ul className="pg-liste" aria-label="Stations">
        {B.STATIONS.map((s, i) => (
          <li key={s}>
            <button type="button" data-station-choix={s} aria-pressed={b.station === s} className={`pg-ligne${b.station === s ? ' is-on' : ''}`} onClick={() => actions.station(s)}>
              <span className="pg-pastille">{i + 1}</span>
              <span>{B.INFO_STATION[s].nom}</span>
              <small>km {B.INFO_STATION[s].km}</small>
            </button>
          </li>
        ))}
      </ul>
      <p className="rg-label">Temps</p>
      <Puces attribut="temps" options={[['sec', 'Saison sèche'], ['pluie', 'Hivernage']]} valeur={b.temps} onChange={actions.temps} />
      <p className="rg-label">Sources et protections</p>
      {B.SOURCES.map((s) => {
        const i = B.INFO_SOURCE[s];
        return (
          <div key={s}>
            <label className="qs-mesure">
              <input type="checkbox" checked={b.sources[s].active} data-reglage={`source-${s}`} onChange={() => actions.basculer(s)} />
              <span>
                {i.nom} (km {i.km}) : {i.rejet}
              </span>
            </label>
            <label className="qs-mesure bv-protection">
              <input type="checkbox" checked={b.sources[s].protegee} data-reglage={`protection-${s}`} onChange={() => actions.proteger(s)} />
              <span>
                {i.protection} : {i.effet}
              </span>
            </label>
          </div>
        );
      })}
      <Presentation type={sel && equipement(sel) ? sel : 'maquette-bassin'} />
    </div>
  );
}

function Schema({ etat }) {
  return (
    <>
      <Plan b={etat.montage} />
      <p className="gd-note">La rivière coule de gauche à droite. Carrés : sources (rouge : rejet sans protection, vert : protégé). Ronds numérotés : stations. Les points colorés montrent jusqu’où chaque polluant est arrivé.</p>
    </>
  );
}

const kitBassin = {
  moteur: moteurBassin,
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
  schemaTitre: 'Carte du bassin versant',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis les sources, les protections et le temps, puis suis la pollution jusqu’à la lagune.',
};

export default kitBassin;
