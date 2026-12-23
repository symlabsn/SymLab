'use client';
// Kit « nutrition » (SVT 5e, L4) : tests des aliments, repas d'une journée comparés aux besoins
// indicatifs d'un personnage fictif, effets d'un manque ou d'un excès vus à la loupe.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Activity, Apple, Bone, ChevronLeft, ChevronRight, Droplet, Droplets, Dumbbell, Eye, FlaskConical, Flame, HeartPulse, Minus, Moon, Plus, Salad, Search, Smile, Sun, Sunrise, Sunset, Trash2, User, Wheat, Zap } from 'lucide-react';
import { moteurNutrition } from '@/lab-engine/models/nutrition/moteur';
import * as N from '@/lab-engine/models/nutrition/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D, { Jauges, Organe, Portoir } from '../nutrition/Vue2D';
import { COURT_ECHANTILLON, COURT_REACTIF, NOM_NIVEAU, NOM_REACTIF, observation, texteJauge } from '../nutrition/affichage';
import { creerInteractions } from '../nutrition/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../nutrition/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des aliments en 3D…</div> });
const ICONE_REPAS = { matin: Sunrise, midi: Sun, gouter: Apple, soir: Sunset };
const ICONE_EFFET = { fer: Droplet, calcium: Bone, iode: User, vitA: Eye, vitC: Smile, protides: Dumbbell, sucre: Zap, graisses: HeartPulse };
const COURT_EFFET = { fer: 'Fer', calcium: 'Calcium', iode: 'Iode', vitA: 'Vitamine A', vitC: 'Vitamine C', protides: 'Protides', sucre: 'Trop de sucre', graisses: 'Trop gras, trop salé' };

function Outils({ store, actions }) {
  const n = useStore(store, (s) => s.montage);
  const postes = (
    <>
      <Bouton id="poste-tests" label="Tests" Icon={FlaskConical} onClick={() => actions.poste('tests')} on={n.poste === 'tests'} />
      <Bouton id="poste-table" label="Repas" Icon={Salad} onClick={() => actions.poste('table')} on={n.poste === 'table'} />
      <Bouton id="poste-corps" label="Corps à la loupe" Icon={Search} onClick={() => actions.poste('corps')} on={n.poste === 'corps'} />
    </>
  );
  let gestes;
  if (n.poste === 'tests')
    gestes = (
      <>
        {N.REACTIFS.map((r) => (
          <Bouton key={r} id={`reactif-${r}`} label={COURT_REACTIF[r]} Icon={r === 'fehling' ? Flame : r === 'papier' ? Droplets : Droplet} onClick={() => actions.verser(r)} on={n.reactif === r} />
        ))}
        <Separateur />
        {N.ECHANTILLONS.map((e) => (
          <Bouton key={e} id={`echantillon-${e}`} label={COURT_ECHANTILLON[e]} Icon={FlaskConical} onClick={() => actions.echantillon(e)} on={n.echantillon === e} />
        ))}
      </>
    );
  else if (n.poste === 'table')
    gestes = (
      <>
        {N.REPAS.map((r) => (
          <Bouton key={r} id={`repas-${r}`} label={N.NOM_REPAS[r]} Icon={ICONE_REPAS[r]} onClick={() => actions.repas(r)} on={n.repas === r} />
        ))}
        <Bouton id="vider" label="Vider le plat" Icon={Trash2} onClick={() => actions.vider()} desactive={!Object.keys(n.journee[n.repas]).length} />
        <Separateur />
        {N.PERSONNES.map((p) => (
          <Bouton key={p} id={`personne-${p}`} label={N.INFO_PERSONNE[p].nom} Icon={User} onClick={() => actions.personne(p)} on={n.personne === p} />
        ))}
        <Separateur />
        {N.ACTIVITES.map((a) => (
          <Bouton key={a} id={`activite-${a}`} label={{ calme: 'Journée calme', moyenne: 'Journée normale', forte: 'Gros efforts' }[a]} Icon={{ calme: Moon, moyenne: Activity, forte: Dumbbell }[a]} onClick={() => actions.activite(a)} on={n.activite === a} />
        ))}
      </>
    );
  else
    gestes = (
      <>
        <Bouton id="stade-suivant" label="Le temps passe" Icon={ChevronRight} onClick={() => actions.stade(n.stade + 1)} desactive={n.stade >= N.STADES} />
        <Bouton id="stade-precedent" label="Revenir en arrière" Icon={ChevronLeft} onClick={() => actions.stade(n.stade - 1)} desactive={n.stade === 0} />
        <Separateur />
        {N.EFFETS.map((e) => (
          <Bouton key={e} id={`effet-${e}`} label={COURT_EFFET[e]} Icon={ICONE_EFFET[e]} onClick={() => actions.effet(e)} on={n.effet === e} />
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

function PanneauTests({ n, actions }) {
  const { echantillon: e, reactif: r } = n;
  if (!r) return <Frise titre={`${N.INFO_ECHANTILLON[e].nom} : choisis un réactif`} note="Touche un flacon ou le papier. Commence par l’eau distillée, le témoin." />;
  const note = n.notes[e]?.[r];
  const suite = N.REACTIFS.find((x) => n.notes[e]?.[x] === undefined && x !== r);
  return (
    <div className="lb-fil pg-panneau" data-test-ouvert={r} aria-live="polite">
      <strong className="pg-nom">
        {NOM_REACTIF[r]}
        <small> · {N.INFO_ECHANTILLON[e].nom}</small>
      </strong>
      <span className="pg-question">{observation(e, r)}</span>
      <div className="pg-choix" role="group" aria-label="Résultat du test">
        {[[true, `+ Contient : ${{ amidon: 'amidon', sucres: 'glucose ou lactose', protides: 'protides', chlorures: 'chlorures', lipides: 'lipides' }[N.CIBLE[r]]}`, 'plus'], [false, '− Test négatif', 'moins']].map(([v, t, c]) => (
          <button key={c} type="button" data-note={c} aria-pressed={note === v} className={`pg-bouton${note === v ? (N.noteJuste(n, e, r) ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.noter(v)}>
            {t}
          </button>
        ))}
        {suite && N.noteJuste(n, e, r) && (
          <button type="button" className="pg-bouton" data-geste="reactif-suivant" onClick={() => actions.verser(suite)}>
            Réactif suivant
          </button>
        )}
      </div>
    </div>
  );
}
function PanneauCorps({ n, actions }) {
  const i = N.INFO_EFFET[n.effet];
  return (
    <div className="lb-fil pg-panneau" data-stade-ouvert={n.stade} aria-live="polite">
      <strong className="pg-nom">
        {i.nom}
        <small> · {N.NOM_STADE[n.stade].toLowerCase()}</small>
      </strong>
      <span className="pg-question">
        {n.stade ? `${i.signes} Risque : ${i.maladie}, ${i.duree}.` : `${i.normal} Fais passer le temps.`}
      </span>
      {n.stade > 0 && (
        <div className="pg-choix nu-choix" role="group" aria-label="Que changer dans les repas ?">
          {i.choix.map((c) => (
            <button key={c.id} type="button" data-choix={c.id} className="pg-bouton" onClick={() => actions.corriger(c.id)}>
              {c.nom}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function EnCours({ store, actions }) {
  const n = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (n.poste === 'tests') return <PanneauTests n={n} actions={actions} />;
  if (n.poste === 'corps') return <PanneauCorps n={n} actions={actions} />;
  return (
    <div className="lb-fil pg-panneau nu-panneau" aria-live="polite">
      <strong className="pg-nom">
        Journée de {N.INFO_PERSONNE[n.personne].nom}
        <small> · {r.equilibree ? 'ration équilibrée' : 'part du besoin'}</small>
      </strong>
      <Jauges bilan={r.bilan} />
    </div>
  );
}

function TableauTests({ n }) {
  return (
    <table className="qs-table nu-tests">
      <thead>
        <tr>
          <th scope="col">Échantillon</th>
          {N.REACTIFS.map((r) => (
            <th key={r} scope="col">
              {COURT_REACTIF[r]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {N.ECHANTILLONS.map((e) => (
          <tr key={e} data-ligne={e}>
            <th scope="row">{COURT_ECHANTILLON[e]}</th>
            {N.REACTIFS.map((r) => {
              const v = n.notes[e]?.[r];
              return (
                <td key={r} className={v === undefined ? '' : N.noteJuste(n, e, r) ? 'is-juste' : 'is-faux'}>
                  {v === undefined ? '…' : v ? '+' : '−'}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function TableauNutrition() {
  return (
    <div className="tm-defile">
      <table className="qs-table nu-composition">
        <caption>Pour 100 g d’aliment (valeurs arrondies)</caption>
        <thead>
          <tr>
            {['Aliment', 'Glucides (g)', 'Lipides (g)', 'Protides (g)', 'Calcium (mg)', 'Fer (mg)', 'Vit. A (µg)', 'Vit. C (mg)'].map((x) => (
              <th key={x} scope="col">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {N.ALIMENTS.map((a) => {
            const i = N.INFO_ALIMENT[a];
            return (
              <tr key={a}>
                <th scope="row">{i.nom}</th>
                {[i.g, i.l, i.p, i.ca, i.fe, i.va, i.vc].map((v, k) => (
                  <td key={k}>{String(v).replace('.', ',')}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const n = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (n.poste === 'tests') return <TableauTests n={n} />;
  if (n.poste === 'corps')
    return (
      <>
        <Carte id="stade" Icon={ICONE_EFFET[n.effet]} titre={N.INFO_EFFET[n.effet].nom} source={N.INFO_EFFET[n.effet].organe} valeur={N.NOM_STADE[n.stade]} />
        <Carte id="suivis" Icon={Search} titre="Effets suivis, puis corrigés" source="sur 8" valeur={`${n.suivis.length} et ${n.corriges.length}`} />
      </>
    );
  return (
    <>
      <Carte id="energie-repas" Icon={ICONE_REPAS[n.repas]} titre={N.NOM_REPAS[n.repas]} source={`glucides ${r.repas.glucides} g, lipides ${r.repas.lipides} g, protides ${r.repas.protides} g`.replaceAll('.', ',')} valeur={texteJauge('energie', r.repas.energie)} />
      <Carte id="energie-jour" Icon={Flame} titre="Journée entière" source={`besoin indicatif : ${texteJauge('energie', r.besoins.energie)}`} valeur={texteJauge('energie', r.jour.energie)} />
      <Jauges bilan={r.bilan} detail />
      <p className="gd-note">Besoins indicatifs d’un personnage inventé. Ils ne servent pas à juger une vraie personne : pour ta santé, parle à un infirmier ou à un médecin.</p>
    </>
  );
}

function Reglages({ store, actions }) {
  const n = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const pl = n.journee[n.repas];
  return (
    <div className="rg">
      {n.poste === 'table' && (
        <>
          <p className="rg-label">Repas servi</p>
          <Puces attribut="repas" options={N.REPAS.map((r) => [r, N.NOM_REPAS[r]])} valeur={n.repas} onChange={actions.repas} />
          {Object.entries(N.NOM_FAMILLE).map(([f, nom]) => (
            <div key={f}>
              <p className="rg-label">{nom}</p>
              {N.deFamille(f).map((a) => (
                <div key={a} className="nu-ligne" data-aliment={a}>
                  <span>
                    {N.INFO_ALIMENT[a].nom}
                    <small>
                      {N.INFO_ALIMENT[a].portion}, {N.INFO_ALIMENT[a].masse} g
                    </small>
                  </span>
                  <button type="button" data-moins={a} aria-label={`Retirer une portion : ${N.INFO_ALIMENT[a].nom}`} disabled={!pl[a]} onClick={() => actions.portion(a, -1)}>
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <output>{pl[a] ?? 0}</output>
                  <button type="button" data-plus={a} aria-label={`Ajouter une portion : ${N.INFO_ALIMENT[a].nom}`} onClick={() => actions.portion(a, 1)}>
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ))}
          <p className="rg-label">Personnage fictif</p>
          <Puces attribut="personne" options={N.PERSONNES.map((p) => [p, `${N.INFO_PERSONNE[p].nom}, ${N.INFO_PERSONNE[p].qui}`])} valeur={n.personne} onChange={actions.personne} />
          <Puces attribut="activite" options={N.ACTIVITES.map((a) => [a, N.INFO_PERSONNE[n.personne].activites[a]])} valeur={n.activite} onChange={actions.activite} />
          <details className="nu-details">
            <summary>
              <Wheat size={15} aria-hidden="true" /> Tableau nutritionnel
            </summary>
            <TableauNutrition />
          </details>
        </>
      )}
      {n.poste === 'tests' && (
        <>
          <p className="rg-label">Échantillon</p>
          <Puces attribut="echantillon" options={N.ECHANTILLONS.map((e) => [e, N.INFO_ECHANTILLON[e].nom])} valeur={n.echantillon} onChange={actions.echantillon} />
        </>
      )}
      {n.poste === 'corps' && (
        <>
          <p className="rg-label">Manque ou excès</p>
          <Puces attribut="effet" options={N.EFFETS.map((e) => [e, N.INFO_EFFET[e].nom])} valeur={n.effet} onChange={actions.effet} />
          <p className="rg-label">Avancée</p>
          <Puces attribut="stade" options={N.NOM_STADE.map((t, i) => [i, t])} valeur={n.stade} onChange={actions.stade} />
        </>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'coffret-reactifs'} />
    </div>
  );
}

function Schema({ etat }) {
  const n = etat.montage;
  if (n.poste === 'tests') return <Portoir n={n} />;
  if (n.poste === 'corps') return <Organe effet={n.effet} stade={n.stade} />;
  return (
    <>
      {N.REPAS.map((r) => (
        <p key={r} className="gd-note">
          <strong>{N.NOM_REPAS[r]} :</strong> {Object.entries(n.journee[r]).map(([a, k]) => `${N.INFO_ALIMENT[a].nom.toLowerCase()} × ${k}`).join(', ') || 'rien'}
        </p>
      ))}
      <Jauges bilan={etat.resultat.bilan} detail />
      <p className="gd-note">Besoins indicatifs de {N.INFO_PERSONNE[n.personne].nom}, personnage fictif : {NOM_NIVEAU.juste} entre 90 % et 115 % pour l’énergie, dès 90 % pour les autres.</p>
    </>
  );
}

const kitNutrition = {
  moteur: moteurNutrition,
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
  schemaTitre: 'Tests, menu ou organe observé',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : teste les aliments, compose des repas et observe les effets d’un manque ou d’un excès.',
};

export default kitNutrition;
