'use client';
// Kit « respiration animale » (SVT 5e, L5) : trajet du dioxygène dans six animaux, comptage des
// mouvements, surfaces d'échange géantes, enceinte de mesure avec témoin.
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useStore } from 'zustand';
import { Bird, Bug, Clock, Droplet, Droplets, Eye, Fish, FlaskConical, Footprints, Layers, Plus, RotateCcw, Thermometer, Timer, User, Waves, Wind, Worm } from 'lucide-react';
import { moteurRespiration } from '@/lab-engine/models/respiration/moteur';
import * as R from '@/lab-engine/models/respiration/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { rythme } from '../svt3d/commandes';
import { NOM_MILIEU, fr, indicateurDe, lieuxDe, minutesTexte, phraseSurface, uniteDe } from '../respiration/affichage';
import { creerInteractions } from '../respiration/interactions';
import Vue2D, { Courbes, SchemaAnimal, SchemaSurface } from '../respiration/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../respiration/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des animaux en 3D…</div> });
const ICONE = { enfant: User, pigeon: Bird, grenouille: Droplets, tilapia: Fish, criquet: Bug, ver: Worm };
const ICONE_SURFACE = { branchie: Waves, alveole: Wind, trachee: Bug, peau: Worm };

function Outils({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const postes = (
    <>
      <Bouton id="poste-animaux" label="Animaux" Icon={Fish} onClick={() => actions.poste('animaux')} on={r.poste === 'animaux'} />
      <Bouton id="poste-surfaces" label="Surfaces d’échange" Icon={Layers} onClick={() => actions.poste('surfaces')} on={r.poste === 'surfaces'} />
      <Bouton id="poste-enceinte" label="Enceinte" Icon={FlaskConical} onClick={() => actions.poste('enceinte')} on={r.poste === 'enceinte'} />
    </>
  );
  let gestes;
  if (r.poste === 'animaux')
    gestes = (
      <>
        {R.ANIMAUX.map((a) => (
          <Bouton key={a} id={`animal-${a}`} label={R.INFO[a].nom} Icon={ICONE[a]} onClick={() => actions.animal(a)} on={r.animal === a} />
        ))}
        <Separateur />
        <Bouton id="transparent" label="Peau transparente" Icon={Eye} onClick={actions.transparent} on={r.transparent} />
        <Bouton id="compter" label="Compter 15 s" Icon={Timer} onClick={actions.demarrer} />
        {r.animal === 'enfant' && <Bouton id="effort" label={r.effort ? 'Au repos' : 'Après une course'} Icon={Footprints} onClick={() => actions.effort(!r.effort)} on={r.effort} />}
        <Bouton id="recommencer" label="Refaire le trajet" Icon={RotateCcw} onClick={actions.recommencer} desactive={!r.trajets[r.animal]} />
      </>
    );
  else if (r.poste === 'surfaces') {
    const [normal, autre] = R.INFO_SURFACE[r.surface].milieux;
    const m = r.reglages[r.surface].milieu;
    gestes = (
      <>
        {R.SURFACES.map((s) => (
          <Bouton key={s} id={`surface-${s}`} label={R.INFO_SURFACE[s].nom} Icon={ICONE_SURFACE[s]} onClick={() => actions.surface(s)} on={r.surface === s} />
        ))}
        <Separateur />
        {[normal, autre].map((x) => (
          <Bouton key={x} id={`milieu-${x}`} label={NOM_MILIEU[x]} Icon={x === 'eau' || x === 'humide' ? Droplet : Wind} onClick={() => actions.milieu(x)} on={m === x} />
        ))}
        <Bouton id="remettre" label="Tout remettre" Icon={RotateCcw} onClick={actions.remettre} />
      </>
    );
  } else
    gestes = (
      <>
        <Bouton id="attendre" label="30 min passent" Icon={Clock} onClick={actions.attendre} desactive={r.minutes[r.contenu] >= R.MINUTES_MAX} />
        <Bouton id="aerer" label="Ouvrir et aérer" Icon={Wind} onClick={actions.aerer} desactive={!r.minutes[r.contenu]} />
        <Separateur />
        {R.CONTENUS.map((c) => (
          <Bouton key={c} id={`contenu-${c}`} label={R.INFO_CONTENU[c].nom} Icon={{ criquets: Bug, vers: Worm, tilapia: Fish }[c]} onClick={() => actions.contenu(c)} on={r.contenu === c} />
        ))}
      </>
    );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {gestes}
      <Separateur />
      {postes}
    </div>
  );
}

/** Compteur : le temps suit la vitesse de la scène (au ralenti, le chronomètre ralentit aussi). */
function Compteur({ r, c, actions }) {
  const court = c.reste > 0;
  useEffect(() => {
    if (!court) return undefined;
    let avant = performance.now();
    const t = setInterval(() => {
      const n = performance.now();
      actions.avancer(((n - avant) / 1000) * rythme());
      avant = n;
    }, 100);
    return () => clearInterval(t);
  }, [court, actions]);
  const juste = !court && R.rythmeNote(r, R.cleCompte(r)) !== null;
  return (
    <div className="lb-fil pg-panneau rs-compteur" data-compteur={court ? 'marche' : juste ? 'juste' : 'faux'}>
      <strong className="pg-nom">
        {R.INFO[r.animal].nom}
        <small> · {R.INFO[r.animal].mouvement}</small>
      </strong>
      <div className="rs-chrono">
        <output>{fr(Math.ceil(c.reste * 10) / 10, 1)} s</output>
        <button type="button" className="rs-plus" data-geste="plus-un" disabled={!court} onClick={actions.plusUn}>
          <Plus size={18} aria-hidden="true" /> 1 mouvement
        </button>
        <output data-compte={c.n}>{c.n}</output>
      </div>
      {!court && (
        <div className="pg-choix">
          <span className="pg-question">{juste ? `${c.n} × 4 = ${c.n * 4} mouvements par minute.` : 'Le compte ne va pas : recommence.'}</span>
          <button type="button" className="pg-bouton" data-geste="recompter" onClick={actions.demarrer}>
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}
function PanneauAnimal({ r, extra, actions }) {
  const i = R.INFO[r.animal];
  if (extra.compteur) return <Compteur r={r} c={extra.compteur} actions={actions} />;
  const n = r.trajets[r.animal];
  const complet = R.trajetComplet(r, r.animal);
  const lieu = [...i.trajet, ...i.pieges].find((l) => l.id === extra.lieu);
  const note = r.fiches[r.animal];
  const juste = R.ficheJuste(r, r.animal);
  return (
    <div className="lb-fil pg-panneau rs-panneau" data-trajet={`${n}/${i.trajet.length}`} aria-live="polite">
      <strong className="pg-nom">
        {i.nom}
        <small> · {complet ? 'trajet complet' : `trajet du dioxygène : ${n} sur ${i.trajet.length}`}</small>
      </strong>
      <span className="pg-question">{complet ? (juste ? i.bilan : 'Quel est son organe respiratoire ?') : lieu ? lieu.texte : 'Où entre le dioxygène ? Touche le lieu, puis le suivant.'}</span>
      {complet ? (
        <div className="pg-choix" role="group" aria-label="Organe respiratoire">
          {R.ORGANES.map((o) => (
            <button key={o} type="button" data-organe={o} aria-pressed={note === o} className={`pg-bouton${note === o ? (juste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.noter(o)}>
              {R.NOM_ORGANE[o]}
            </button>
          ))}
        </div>
      ) : (
        <div className="pg-choix rs-lieux" role="group" aria-label="Lieux du corps">
          {lieuxDe(r.animal).map((l) => {
            const rang = i.trajet.findIndex((x) => x.id === l.id);
            const trouve = rang >= 0 && rang < n;
            return (
              <button key={l.id} type="button" data-lieu={l.id} disabled={trouve} className={`pg-bouton${trouve ? ' is-juste' : ''}`} onClick={() => actions.lieu(l.id)}>
                {trouve ? `${rang + 1}. ${l.nom}` : l.nom}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
function EnCours({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  if (r.poste === 'animaux') return <PanneauAnimal r={r} extra={extra} actions={actions} />;
  if (r.poste === 'surfaces') {
    const g = r.reglages[r.surface];
    const alerte = phraseSurface(r.surface, g);
    return (
      <div className="lb-fil pg-panneau rs-panneau" data-passage={res.passage} aria-live="polite">
        <strong className="pg-nom">
          {R.INFO_SURFACE[r.surface].nom}
          <small> · {NOM_MILIEU[g.milieu].toLowerCase()}</small>
        </strong>
        <div className="rs-passage">
          <span className="nu-barre" aria-hidden="true">
            <i style={{ width: `${res.passage}%`, background: res.passage >= 60 ? '#1f7a43' : res.passage >= 25 ? '#c07a12' : '#b3261e' }} />
          </span>
          <b>{res.passage} %</b>
        </div>
        <span className={`pg-question${alerte ? ' is-alerte' : ''}`}>{alerte ?? 'Part du dioxygène maximal qui traverse la paroi.'}</span>
        <div className="rs-curseurs">
          <Curseur id="replis" nom={R.INFO_SURFACE[r.surface].replis} valeur={g.replis} min={10} max={100} pas={5} texte={`${g.replis} %`} onChange={(v) => actions.regler({ replis: v })} />
          <Curseur id="epaisseur" nom="Épaisseur de la paroi" valeur={g.epaisseur} min={1} max={10} texte={`× ${g.epaisseur}`} onChange={(v) => actions.regler({ epaisseur: v })} />
          <Curseur id="courant" nom={R.INFO_SURFACE[r.surface].courant} valeur={g.courant} min={0} max={100} pas={5} texte={`${g.courant} %`} onChange={(v) => actions.regler({ courant: v })} />
        </div>
      </div>
    );
  }
  const u = uniteDe(r.contenu);
  return (
    <div className="lb-fil pg-panneau rs-panneau" data-minutes={r.minutes[r.contenu]} aria-live="polite">
      <strong className="pg-nom">
        {R.INFO_CONTENU[r.contenu].nom}
        <small> · {minutesTexte(r.minutes[r.contenu])}</small>
      </strong>
      <table className="rs-lectures">
        <thead>
          <tr>
            <th />
            <th scope="col">O₂</th>
            <th scope="col">CO₂</th>
            <th scope="col">Indicateur</th>
          </tr>
        </thead>
        <tbody>
          {[['Animaux', res.enceinte], ['Témoin', res.temoin]].map(([t, v]) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              <td>
                {fr(v.o2, 2)} {u}
              </td>
              <td>
                {u === '%' ? '' : '+ '}
                {fr(v.co2, 2)} {u}
              </td>
              <td>{indicateurDe(r.contenu, v.indicateur)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  if (r.poste === 'surfaces') return <Carte id="passage" Icon={Layers} titre="Dioxygène qui traverse" source={`${R.INFO_SURFACE[r.surface].nom}, ${NOM_MILIEU[r.reglages[r.surface].milieu].toLowerCase()}`} valeur={`${res.passage} %`} />;
  if (r.poste === 'enceinte')
    return (
      <>
        <Carte id="o2" Icon={Droplet} titre="Dioxygène" source={`témoin : ${fr(res.temoin.o2)} ${uniteDe(r.contenu)}`} valeur={`${fr(res.enceinte.o2)} ${uniteDe(r.contenu)}`} />
        <Courbes r={r} />
      </>
    );
  return (
    <>
      <table className="qs-table rs-fiche">
        <thead>
          <tr>
            {['Animal', 'Milieu', 'Organe noté', 'Par minute'].map((t) => (
              <th key={t} scope="col">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {R.ANIMAUX.map((a) => {
            const o = r.fiches[a];
            const cles = Object.keys(r.comptes).filter((k) => k === a || k.startsWith(`${a}-`));
            return (
              <tr key={a} data-ligne={a}>
                <th scope="row">{R.INFO[a].nom}</th>
                <td>{R.INFO[a].milieu}</td>
                <td className={o ? (R.ficheJuste(r, a) ? 'is-juste' : 'is-faux') : ''}>{o ? R.NOM_ORGANE[o] : '…'}</td>
                <td>{cles.map((k) => { const n = R.rythmeNote(r, k); return n === null ? null : `${n}${k.startsWith('tilapia') ? ` (${k.split('-')[1]} °C)` : k === 'enfant-effort' ? ' (course)' : ''}`; }).filter(Boolean).join(', ') || (R.INFO[a].mouvement ? '…' : 'aucun')}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {r.animal === 'tilapia' && <Carte id="o2-eau" Icon={Thermometer} titre={`Dioxygène dans l’eau à ${r.temperature} °C`} source={`dans un litre d’air : ${fr(res.o2Air, 0)} mg`} valeur={`${fr(res.o2Eau, 1)} mg/L`} />}
    </>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const eau = (r.poste === 'animaux' && r.animal === 'tilapia') || (r.poste === 'enceinte' && r.contenu === 'tilapia');
  return (
    <div className="rg">
      {r.poste === 'animaux' && (
        <>
          <p className="rg-label">Animal observé</p>
          <Puces attribut="animal" options={R.ANIMAUX.map((a) => [a, R.INFO[a].nom])} valeur={r.animal} onChange={actions.animal} />
          <Puces attribut="peau" options={[['vivante', 'Peau vivante'], ['transparente', 'Peau transparente']]} valeur={r.transparent ? 'transparente' : 'vivante'} onChange={(v) => (v === 'transparente') !== r.transparent && actions.transparent()} />
        </>
      )}
      {r.poste === 'enceinte' && (
        <>
          <p className="rg-label">Dans l’enceinte</p>
          <Puces attribut="contenu" options={R.CONTENUS.map((c) => [c, R.INFO_CONTENU[c].nom])} valeur={r.contenu} onChange={actions.contenu} />
          <p className="gd-note">{R.INFO_CONTENU[r.contenu].texte}</p>
        </>
      )}
      {eau && <Curseur id="temperature" nom="Température de l’eau" valeur={r.temperature} min={R.TEMPERATURE_MIN} max={R.TEMPERATURE_MAX} texte={`${r.temperature} °C`} onChange={actions.temperature} />}
      <Presentation type={sel && equipement(sel) ? sel : 'animaux-transparents'} />
    </div>
  );
}

function Schema({ etat }) {
  const r = etat.montage;
  if (r.poste === 'surfaces') return <SchemaSurface r={r} passage={etat.resultat.passage} />;
  if (r.poste === 'enceinte') return <Courbes r={r} />;
  return <SchemaAnimal r={{ ...r, transparent: true }} />;
}

const kitRespiration = {
  moteur: moteurRespiration,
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
  schemaTitre: 'Animal, surface ou courbes observés',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : explore les six animaux, règle les surfaces d’échange et mesure dans l’enceinte.',
};

export default kitRespiration;
