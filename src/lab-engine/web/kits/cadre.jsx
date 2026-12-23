'use client';
// Kit « cadre de vie » (SVT 5e, L1) : trois maquettes à observer avec une grille de huit critères,
// à aménager ou à dégrader, puis à suivre mois après mois.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Axe, Bird, Building, Building2, CalendarDays, ChevronRight, CloudRain, Droplet, Droplets, Eye, Hospital, House, Map as Carte, Mountain, RotateCcw, Route, Sprout, Trash2, Trees, Truck, Volume2, Waves, Wind } from 'lucide-react';
import { moteurCadre } from '@/lab-engine/models/cadre/moteur';
import * as C from '@/lab-engine/models/cadre/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D, { Plan } from '../cadre/Vue2D';
import { texteMesure } from '../cadre/affichage';
import { creerInteractions } from '../cadre/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte as CarteMesure, Materiel, Separateur } from './commun';

const Scene3D = dynamic(() => import('../cadre/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des maquettes en 3D…</div> });
const ICONE_LIEU = { ville: Building2, village: House, foret: Trees };
const ICONE = { collecte: Truck, eau: Droplet, canal: Waves, services: Hospital, route: Route, depot: Trash2, coupe: Axe };
const ICONE_CRITERE = { proprete: Trash2, eau: Droplet, evacuation: Droplets, vegetation: Trees, air: Wind, calme: Volume2, services: Building, faune: Bird };
const COURT = { collecte: 'Collecte', eau: 'Borne-fontaine', canal: 'Canal', services: 'École et santé', route: 'Route', depot: 'Dépôt d’ordures', coupe: 'Coupe de bois' };
const NOM_NIVEAU = { bon: 'Bon', moyen: 'Moyen', mauvais: 'Mauvais' };

function Outils({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const e = m.etats[m.lieu];
  const el = (x) => <Bouton key={x} id={x} label={COURT[x]} Icon={ICONE[x]} onClick={() => actions.basculer(x)} on={e.actifs.includes(x)} />;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les maquettes">
      {C.LIEUX.map((l) => (
        <Bouton key={l} id={`lieu-${l}`} label={C.NOM_LIEU[l].court} Icon={ICONE_LIEU[l]} onClick={() => actions.lieu(l)} on={m.lieu === l} />
      ))}
      <Separateur />
      <Bouton id="mois" label="Un mois passe" Icon={CalendarDays} onClick={() => actions.mois()} />
      <Bouton id="hivernage" label="Aller en août" Icon={CloudRain} onClick={() => actions.hivernage()} />
      <Bouton id="recommencer" label="Recommencer" Icon={RotateCcw} onClick={() => actions.recommencer()} />
      <Separateur />
      {C.AMENAGEMENTS.map(el)}
      <Bouton id="planter" label={`Planter ${C.PLANTS_PAR_GESTE} arbres`} Icon={Sprout} onClick={() => actions.planter()} />
      <Separateur />
      {C.DEGRADATIONS.map(el)}
      <Separateur />
      <Bouton id="point-maquette" label="Maquette" Icon={Mountain} onClick={() => actions.point('maquette')} on={m.point === 'maquette'} />
      <Bouton id="point-sol" label="Au sol" Icon={Eye} onClick={() => actions.point('sol')} on={m.point === 'sol'} />
      <Bouton id="point-ciel" label="Vu du ciel" Icon={Carte} onClick={() => actions.point('ciel')} on={m.point === 'ciel'} />
    </div>
  );
}

function EnCours({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const c = useStore(store, (s) => s.extra?.critere ?? null);
  const e = m.etats[m.lieu];
  if (!c)
    return (
      <div className="lb-fil cu-frise fg-nature" aria-live="polite">
        <strong className="cu-frise-texte qs-eau">
          {C.NOM_LIEU[m.lieu].nom}, {C.NOMS_MOIS[C.moisCalendrier(e)]} de l’année {C.annee(e)}
          <small>{C.notesJustes(m, m.lieu)} critère(s) bien noté(s) sur 8 : touche une épingle</small>
        </strong>
      </div>
    );
  const b = C.bilan(m.lieu, e);
  const note = m.grille[m.lieu][c];
  const juste = C.noteJuste(m, m.lieu, c);
  return (
    <div className="lb-fil pg-panneau" data-critere-ouvert={c} aria-live="polite">
      <strong className="pg-nom">
        {C.REGLES[c].nom}
        <small> · {texteMesure(c, b.valeurs[c])}</small>
      </strong>
      <span className="pg-question">{C.texteRegle(c)}</span>
      <div className="pg-choix" role="group" aria-label={`Niveau : ${C.REGLES[c].nom}`}>
        {[...C.NIVEAUX].reverse().map((n) => (
          <button key={n} type="button" data-niveau={n} aria-pressed={note?.choix === n} className={`pg-bouton cv-bouton--${n}${note?.choix === n ? (juste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.noter(n)}>
            {NOM_NIVEAU[n]}
          </button>
        ))}
        <button type="button" data-geste="critere-suivant" className="pg-bouton" onClick={() => actions.critereSuivant()} aria-label="Critère suivant">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Grille d'observation : les trois milieux côte à côte, avec les notes de l'élève. */
function Grille({ m }) {
  return (
    <table className="qs-table cv-grille" data-grille="">
      <thead>
        <tr>
          <th scope="col">Critère</th>
          {C.LIEUX.map((l) => (
            <th key={l} scope="col">
              {C.NOM_LIEU[l].court}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {C.CRITERES.map((c) => (
          <tr key={c}>
            <th scope="row">{C.REGLES[c].nom}</th>
            {C.LIEUX.map((l) => {
              const n = m.grille[l][c];
              return (
                <td key={l} className={n ? `cv-note cv-note--${n.choix}` : ''}>
                  {n ? NOM_NIVEAU[n.choix] : '…'}
                  {n && !C.noteJuste(m, l, c) && <small>à revoir</small>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MesuresDirectes({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <CarteMesure id="points" Icon={Mountain} titre="Qualité du cadre de vie" source="bon : 2 points, moyen : 1, mauvais : 0" valeur={`${r.points} / ${C.POINTS_MAX}`} />
      <CarteMesure id="pluie" Icon={CloudRain} titre="Pluie du mois" source={C.NOMS_MOIS[C.moisCalendrier(m.etats[m.lieu])]} valeur={`${r.pluie} mm`} />
      {C.CRITERES.map((c) => (
        <CarteMesure key={c} id={c} Icon={ICONE_CRITERE[c]} titre={C.REGLES[c].nom} source={C.REGLES[c].mesure} valeur={`${String(r.valeurs[c])} ${C.REGLES[c].unite}`.trim()} />
      ))}
      <Grille m={m} />
    </>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const choisi = useStore(store, (s) => s.extra?.critere ?? null);
  const e = m.etats[m.lieu];
  return (
    <div className="rg">
      <p className="gd-note">
        <strong>{C.NOM_LIEU[m.lieu].nom}</strong> ({C.NOM_LIEU[m.lieu].type}). {C.NOM_LIEU[m.lieu].resume}
      </p>
      <ul className="pg-liste" aria-label="Critères de la grille">
        {C.CRITERES.map((c, i) => (
          <li key={c}>
            <button type="button" data-critere={c} aria-pressed={choisi === c} className={`pg-ligne${choisi === c ? ' is-on' : ''}`} onClick={() => actions.choisirCritere(c)}>
              <span className="pg-pastille">{i + 1}</span>
              <span>{C.REGLES[c].nom}</span>
              <small>{m.grille[m.lieu][c] ? (C.noteJuste(m, m.lieu, c) ? NOM_NIVEAU[m.grille[m.lieu][c].choix] : 'à revoir') : 'à noter'}</small>
            </button>
          </li>
        ))}
      </ul>
      <p className="rg-label">Aménagements et dégradations en place</p>
      {[...C.AMENAGEMENTS, ...C.DEGRADATIONS].map((x) => (
        <label className="qs-mesure" key={x}>
          <input type="checkbox" checked={e.actifs.includes(x)} data-reglage={x} onChange={() => actions.basculer(x)} />
          <span>
            {C.NOM_ELEMENT[x].nom} : {C.NOM_ELEMENT[x].effet}
          </span>
        </label>
      ))}
      <Presentation type={sel && equipement(sel) ? sel : 'maquettes-cadre'} />
    </div>
  );
}

function Schema({ etat }) {
  return (
    <>
      <Plan m={etat.montage} />
      <p className="gd-note">Le plan montre le lieu vu du ciel, au mois choisi. Les numéros sont ceux de la grille ; ils prennent la couleur de ta note.</p>
    </>
  );
}

const kitCadre = {
  moteur: moteurCadre,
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
  schemaTitre: 'Plan du lieu',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : aménage chaque lieu à ta façon et regarde ce qu’il devient en trois ans.',
};

export default kitCadre;
