'use client';
// Kit « reproduction animale » (SVT 5e, L6) : mâle et femelle, fécondation, développement de l'œuf,
// du veau et du criquet jour après jour, lignes du temps comparées.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bird, Bug, CalendarDays, Egg, Eye, FastForward, Flashlight, Heart, History, Lightbulb, Merge, Ruler, Shuffle, Split, Sun, Thermometer, Users } from 'lucide-react';
import { moteurReproduction } from '@/lab-engine/models/reproduction/moteur';
import * as R from '@/lab-engine/models/reproduction/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { AVEC, NOM, NOM_DEV, NOM_MODE, NOM_SEXE, dureeTexte, fr, jourTexte } from '../reproduction/affichage';
import { creerInteractions, OUTILS } from '../reproduction/interactions';
import Vue2D, { BandesTemps, Frise2D, SchemaCouple, SchemaDeveloppement, SchemaFecondation } from '../reproduction/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../reproduction/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des animaux en 3D…</div> });
const Vache = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 6C4 6 3 4 3 2.5M17 6c3 0 4-2 4-3.5M7 6h10l1 5-2 7a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3l-2-7Z M10 17h.01M14 17h.01M9.5 11h.01M14.5 11h.01" />
  </svg>
);
const ICONE = { poule: Bird, vache: Vache, criquet: Bug };
const PAS = { poule: 1, vache: 30, criquet: 5 };

function Outils({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const e = r.espece;
  const etape = r.etapes[e];
  const j = r.jours[e];
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {R.ESPECES.map((x) => (
        <Bouton key={x} id={`espece-${x}`} label={NOM[x]} Icon={ICONE[x]} onClick={() => actions.espece(x)} on={e === x} />
      ))}
      <Separateur />
      {r.poste === 'fecondation' && (
        <>
          <Bouton id="rapprocher" label="Laisser nager" Icon={Merge} onClick={actions.rapprocher} desactive={etape !== 1} />
          <Bouton id="diviser" label="La cellule se divise" Icon={Split} onClick={actions.diviser} desactive={etape < 2 || etape >= R.ETAPE_MAX} />
          <Bouton id="refaire" label="Recommencer" Icon={History} onClick={actions.refaire} desactive={!etape} />
        </>
      )}
      {r.poste === 'developpement' && (
        <>
          <Bouton id="avancer" label={PAS[e] === 1 ? '+ 1 jour' : PAS[e] === 30 ? '+ 1 mois' : '+ 5 jours'} Icon={FastForward} onClick={() => actions.avancer(PAS[e])} desactive={j >= R.joursMax[e]} />
          <Bouton id="reculer" label="Revenir au début" Icon={History} onClick={() => actions.jour(0)} desactive={!j} />
          {e === 'poule' && (
            <>
              <Bouton id="vue-dehors" label="Coquille" Icon={Egg} onClick={() => actions.vue('dehors')} on={r.vue === 'dehors'} />
              <Bouton id="vue-mirage" label="Mirer à la lampe" Icon={Flashlight} onClick={() => actions.vue('mirage')} on={r.vue === 'mirage'} />
              <Bouton id="vue-dedans" label="Ouvrir une fenêtre" Icon={Eye} onClick={() => actions.vue('dedans')} on={r.vue === 'dedans'} />
            </>
          )}
          {e === 'vache' && <Bouton id="vue-dedans" label="Voir l’utérus" Icon={Eye} onClick={() => actions.vue(r.vue === 'dedans' ? 'dehors' : 'dedans')} on={r.vue === 'dedans'} />}
        </>
      )}
      {r.poste === 'frise' && (
        <>
          <Bouton id="melanger" label="Mélanger" Icon={Shuffle} onClick={actions.melanger} desactive={!r.ordre[e]} />
          <Bouton id="echelle" label="Même échelle" Icon={Ruler} onClick={actions.echelle} on={r.echelle} />
        </>
      )}
      {r.poste !== 'couples' && <Separateur />}
      <Bouton id="poste-couples" label="Mâle ou femelle" Icon={Users} onClick={() => actions.poste('couples')} on={r.poste === 'couples'} />
      <Bouton id="poste-fecondation" label="Fécondation" Icon={Heart} onClick={() => actions.poste('fecondation')} on={r.poste === 'fecondation'} />
      <Bouton id="poste-developpement" label="Développement" Icon={CalendarDays} onClick={() => actions.poste('developpement')} on={r.poste === 'developpement'} />
      <Bouton id="poste-frise" label="Lignes du temps" Icon={History} onClick={() => actions.poste('frise')} on={r.poste === 'frise'} />
    </div>
  );
}

function Panneau({ titre, note, texte, children, ...props }) {
  return (
    <div className="lb-fil pg-panneau rs-panneau rp-panneau" aria-live="polite" {...props}>
      <strong className="pg-nom">
        {titre}
        <small> · {note}</small>
      </strong>
      {texte && <span className="pg-question">{texte}</span>}
      {children}
    </div>
  );
}
function PanneauCouple({ r, extra, actions }) {
  const e = r.espece;
  const c = R.COUPLES[e];
  const ind = c.indices.find((x) => x.id === extra.choisi);
  const ok = R.coupleReconnu(r, e);
  return (
    <Panneau titre={NOM[e]} note={ok ? 'couple reconnu' : `${R.indicesUtiles(r, e)} caractère${R.indicesUtiles(r, e) > 1 ? 's' : ''} utile${R.indicesUtiles(r, e) > 1 ? 's' : ''}`} texte={ind ? ind.texte : ok ? `Tu as reconnu ${c.noms.male} et ${c.noms.femelle}.` : 'Touche les caractères des deux animaux, puis décide du sexe de chacun.'} data-couple={ok ? 'reconnu' : 'cherche'}>
      <div className="rp-sexes">
        {['a', 'b'].map((i, k) => {
          const note = r.sexes[`${e}-${i}`];
          return (
            <div key={i} className="pg-choix" role="group" aria-label={`Animal ${k + 1}`}>
              <b>Animal {k + 1}</b>
              {['male', 'femelle'].map((s) => (
                <button key={s} type="button" data-sexe={`${i}-${s}`} aria-pressed={note === s} className={`pg-bouton${note === s ? (R.sexeJuste(r, e, i) ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.sexe(i, s)}>
                  {NOM_SEXE[s]}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </Panneau>
  );
}
function PanneauFecondation({ r, extra, actions }) {
  const e = r.espece;
  const etape = r.etapes[e];
  const n = R.CELLULES(etape);
  const vu = extra.nommes?.[e] ?? {};
  const g = R.GAMETES[e];
  const note = etape === 0 ? 'gamètes à reconnaître' : etape === 1 ? 'gamètes reconnus' : n === 1 ? 'cellule-œuf' : `${n} cellules`;
  const texte = etape === 0 ? null : etape === 1 ? `${g.ovule} ${g.spermatozoide}` : n === 1 ? `Un seul spermatozoïde est entré ${g.lieu}. Une nouvelle vie commence par cette cellule-œuf.` : 'La cellule-œuf se divise : 2, puis 4, puis 8 cellules. Elles formeront l’embryon.';
  return (
    <Panneau titre={NOM[e]} note={note} texte={texte} data-etape={etape}>
      {etape === 0 && (
        <div className="rp-sexes">
          {[['ovule', 'Cellule A'], ['spermatozoide', 'Cellules B']].map(([id, t]) => (
            <div key={id} className={`pg-choix${extra.nommer === id ? ' is-vise' : ''}`} role="group" aria-label={t}>
              <b>{t}</b>
              {[['ovule', 'Ovule'], ['spermatozoide', 'Spermatozoïdes']].map(([v, l]) => (
                <button key={v} type="button" data-gamete={`${id}-${v}`} className={`pg-bouton${vu[id] && id === v ? ' is-juste' : ''}`} disabled={!!vu[id]} onClick={() => actions.nommer(id, v)}>
                  {l}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      {etape === 1 && (
        <button type="button" className="pg-bouton" data-geste="rapprocher-panneau" onClick={actions.rapprocher}>
          Laisser nager les spermatozoïdes
        </button>
      )}
    </Panneau>
  );
}
const tailleTexte = (t) => (t ? `${t.quoi} : ${fr(t.valeur, t.valeur < 1 ? 2 : 1)} ${t.unite}` : null);
function PanneauDeveloppement({ r, res, extra, actions }) {
  const e = r.espece;
  const j = r.jours[e];
  const st = R.STRUCTURES[e].find((s) => s.id === extra.choisi && res.visibles.includes(s.id));
  return (
    <Panneau titre={st ? st.nom : res.stade.nom} note={st ? 'structure' : `${jourTexte(e, j)}${res.taille ? ` · ${fr(res.taille.valeur, res.taille.valeur < 1 ? 2 : 1)} ${res.taille.unite}` : ''}`} texte={st ? st.role : res.stade.texte} data-jour={j} data-stade={res.stade.id}>
      <div className="rs-curseurs">
        <Curseur id="jour" nom="Jour" valeur={j} min={0} max={R.joursMax[e]} texte={`${j}`} onChange={actions.jour} />
        {e === 'poule' && <Curseur id="temperature" nom="Couveuse" valeur={r.temperature} min={R.COUVEUSE.min} max={R.COUVEUSE.max} pas={0.5} texte={`${fr(r.temperature)} °C`} onChange={actions.temperature} />}
        {e === 'criquet' && <Curseur id="sol" nom="Sol" valeur={r.sol} min={R.SOL_CRIQUET.min} max={R.SOL_CRIQUET.max} texte={`${r.sol} °C`} onChange={actions.sol} />}
      </div>
      {e === 'poule' && r.vue !== 'dehors' && R.mirageLisible(r) && r.designe !== 2 && (
        <div className="pg-choix" role="group" aria-label="Quel œuf n’est pas fécondé ?">
          <span className="pg-question">Quel œuf n’est pas fécondé ?</span>
          {[1, 2].map((n) => (
            <button key={n} type="button" data-designer={n} className={`pg-bouton${r.designe === n ? ' is-faux' : ''}`} onClick={() => actions.designer(n)}>
              Œuf {n}
            </button>
          ))}
        </div>
      )}
    </Panneau>
  );
}
function PanneauFrise({ r, actions }) {
  const e = r.espece;
  const n = r.ordre[e];
  const l = R.CYCLES[e];
  if (r.echelle)
    return (
      <Panneau titre="Même échelle de temps" note="du plus long au plus court" texte="Durée d’un cycle, de la fécondation à l’adulte capable de se reproduire. Rose : dans la mère ; jaune : dans l’œuf pondu ; vert : jeune." data-echelle="oui" />
    );
  return (
    <Panneau titre={NOM[e]} note={n === 6 ? 'cycle complet' : `étape ${n + 1} sur 6`} texte={n === 6 ? 'Range les autres cycles, puis touche « Même échelle » pour les comparer.' : n ? `Que se passe-t-il après « ${l[n - 1].nom.toLowerCase()} » ?` : 'Par quoi commence la vie d’un nouvel animal ?'} data-ordre={n}>
      {n < 6 && (
        <div className="pg-choix rs-lieux" role="group" aria-label="Étapes à ranger">
          {R.MELANGE[e]
            .filter((i) => i >= n)
            .map((i) => (
              <button key={l[i].id} type="button" data-carte={l[i].id} className="pg-bouton" onClick={() => actions.carte(l[i].id)}>
                {l[i].nom}
              </button>
            ))}
        </div>
      )}
    </Panneau>
  );
}
function EnCours({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  if (r.poste === 'couples') return <PanneauCouple r={r} extra={extra} actions={actions} />;
  if (r.poste === 'fecondation') return <PanneauFecondation r={r} extra={extra} actions={actions} />;
  if (r.poste === 'developpement') return <PanneauDeveloppement r={r} res={res} extra={extra} actions={actions} />;
  return <PanneauFrise r={r} actions={actions} />;
}

/** Tableau de comparaison à remplir : mode de reproduction, type de développement, durée du cycle. */
function Bilan({ r, actions }) {
  const choix = (e, quoi, noms) => {
    const v = r.bilan[`${e}-${quoi}`] ?? '';
    return (
      <td className={v ? (R.BILAN[e][quoi] === v ? 'is-juste' : 'is-faux') : ''}>
        <select aria-label={`${NOM[e]} : ${quoi === 'mode' ? 'mode de reproduction' : 'développement'}`} data-bilan={`${e}-${quoi}`} value={v} onChange={(x) => actions.bilan(e, quoi, x.target.value)}>
          <option value="" disabled>
            Choisis…
          </option>
          {Object.entries(noms).map(([k, l]) => (
            <option key={k} value={k}>
              {l}
            </option>
          ))}
        </select>
      </td>
    );
  };
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {['Animal', 'Mode', 'Développement', 'Cycle'].map((t) => (
            <th key={t} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {R.ESPECES.map((e) => (
          <tr key={e} data-ligne={e}>
            <th scope="row">{NOM[e]}</th>
            {choix(e, 'mode', NOM_MODE)}
            {choix(e, 'developpement', NOM_DEV)}
            <td>{R.cycleComplet(r, e) ? dureeTexte(R.dureeCycle(e)) : 'à ranger'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function MesuresDirectes({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const e = r.espece;
  if (r.poste === 'developpement')
    return (
      <>
        <Carte id="stade" Icon={CalendarDays} titre={res.stade.nom} source={`${NOM[e]}, ${jourTexte(e, r.jours[e])}`} valeur={`${Math.min(100, Math.round((100 * r.jours[e]) / { poule: R.COUVAISON, vache: R.GESTATION, criquet: (res.eclosion ?? 99) + R.DUREE_LARVE }[e]))} %`} />
        {res.taille && <Carte id="taille" Icon={Ruler} titre={tailleTexte(res.taille).split(' : ')[0]} source={e === 'poule' ? 'pesée' : 'mesurée à la règle'} valeur={`${fr(res.taille.valeur, res.taille.valeur < 1 ? 2 : 1)} ${res.taille.unite}`} />}
        {e === 'poule' && <Carte id="couveuse" Icon={Thermometer} titre="Couveuse" source={R.couveuseBonne(r.temperature) ? 'bonne température' : 'l’embryon s’arrête'} valeur={`${fr(r.temperature)} °C`} />}
        {e === 'criquet' && <Carte id="eclosion" Icon={Sun} titre="Éclosion des œufs" source={`sol à ${r.sol} °C`} valeur={res.eclosion ? `jour ${res.eclosion}` : 'jamais'} />}
      </>
    );
  return (
    <>
      <Bilan r={r} actions={actions} />
      {r.poste === 'fecondation' && <Carte id="cellules" Icon={Split} titre="Cellules" source={NOM[e]} valeur={res.cellules || '…'} />}
      {r.poste === 'couples' && <Carte id="couples" Icon={Users} titre="Couples reconnus" source="sexes justes et deux caractères utiles" valeur={`${R.ESPECES.filter((x) => R.coupleReconnu(r, x)).length} / 3`} />}
      {r.poste === 'frise' && <Carte id="erreurs" Icon={Lightbulb} titre="Essais à refaire" source={NOM[e]} valeur={r.erreurs[e]} />}
    </>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const res = useStore(store, (s) => s.resultat);
  const defaut = r.poste === 'developpement' ? OUTILS.developpement[r.espece] : OUTILS[r.poste];
  return (
    <div className="rg">
      <p className="rg-label">Animal étudié</p>
      <Puces attribut="espece" options={R.ESPECES.map((e) => [e, NOM[e]])} valeur={r.espece} onChange={actions.espece} />
      {r.poste === 'developpement' && (
        <>
          <p className="rg-label">Structures à voir</p>
          <div className="rg-rangee">
            {R.STRUCTURES[r.espece].map((s) => (
              <button key={s.id} type="button" className={`rg-puce${r.structures.includes(`${r.espece}:${s.id}`) ? ' rg-puce--on' : ''}`} disabled={!res.visibles.includes(s.id)} data-voir={s.id} onClick={() => actions.structure(s.id)}>
                {s.nom}
              </button>
            ))}
          </div>
        </>
      )}
      {r.poste === 'frise' && !r.echelle && r.ordre[r.espece] < 6 && (
        <>
          <p className="rg-label">Étape suivante du cycle</p>
          <div className="rg-rangee">
            {R.MELANGE[r.espece]
              .filter((i) => i >= r.ordre[r.espece])
              .map((i) => R.CYCLES[r.espece][i])
              .map((c) => (
                <button key={c.id} type="button" className="rg-puce" data-etape-cycle={c.id} onClick={() => actions.carte(c.id)}>
                  {c.nom}
                </button>
              ))}
          </div>
        </>
      )}
      {r.poste === 'frise' && <Bilan r={r} actions={actions} />}
      <Presentation type={sel && equipement(sel) ? sel : defaut} />
    </div>
  );
}

function Schema({ etat }) {
  const r = etat.montage;
  if (r.poste === 'fecondation') return <SchemaFecondation r={r} />;
  if (r.poste === 'developpement') return <SchemaDeveloppement r={r} id="fiche" />;
  if (r.poste === 'frise') return r.echelle ? <BandesTemps /> : <Frise2D r={r} />;
  return <SchemaCouple r={r} />;
}

const kitReproduction = {
  moteur: moteurReproduction,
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
  schemaTitre: 'Animaux, gamètes, développement ou cycle observés',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: `Mode libre : compare ${AVEC.poule}, ${AVEC.vache} et ${AVEC.criquet} à ton rythme.`,
};

export default kitReproduction;
