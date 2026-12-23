'use client';
// Kit « genèse d'un sol » (SVT 5e, L10) : altération, litière, formation du sol, facteurs, protection.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CloudRain, Copy, Film, Flame, Layers, Leaf, Mountain, Recycle, Scale, Shield, Sprout, Square, Table2, TreePine, Wheat } from 'lucide-react';
import { moteurGenese } from '@/lab-engine/models/genese/moteur';
import * as S from '@/lab-engine/models/genese/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { NOMS_MILIEU, annees, etape, fr, legende, legendesVisibles, valeurMilieu } from '../genese/affichage';
import { OUTILS, creerInteractions } from '../genese/interactions';
import Vue2D, { Schemas } from '../genese/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../genese/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du sol en 3D…</div> });
const ICONES = { chaleur: Flame, eau: CloudRain, racines: Sprout, paille: Wheat, cordons: Mountain, arbres: TreePine, compost: Recycle };
const POSTES = [
  ['roche', 'La roche', Mountain],
  ['litiere', 'Les feuilles', Leaf],
  ['temps', 'Le sol se forme', Layers],
  ['facteurs', 'Le milieu', Scale],
  ['proteger', 'Le champ', Shield],
];

function Outils({ store, actions }) {
  const g = useStore(store, (x) => x.montage);
  const tableau = useStore(store, (x) => !!x.extra?.tableau);
  const film = useStore(store, (x) => !!x.extra?.film);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {g.poste === 'roche' && S.AGENTS.map((a) => <Bouton key={a.id} id={`agent-${a.id}`} label={a.nom} Icon={ICONES[a.id]} onClick={() => actions.agent(a.id)} on={g.agents.includes(a.id)} />)}
      {g.poste === 'proteger' && S.PRATIQUES.map((p) => <Bouton key={p.id} id={`pratique-${p.id}`} label={p.nom} Icon={ICONES[p.id]} onClick={() => actions.pratique(p.id)} on={g.pratiques.includes(p.id)} />)}
      <Bouton id="film" label={film ? 'Arrêter le film' : 'Film accéléré'} Icon={film ? Square : Film} onClick={actions.film} on={film} />
      {g.poste === 'facteurs' && <Bouton id="comme-temoin" label="Comme le témoin" Icon={Copy} onClick={actions.commeTemoin} desactive={!S.ecarts(g.milieu).length} />}
      <Bouton id="tableau" label="Faire le bilan" Icon={Table2} onClick={actions.ouvrirTableau} on={tableau} />
      <Separateur />
      {POSTES.map(([id, nom, Icon]) => (
        <Bouton key={id} id={`poste-${id}`} label={nom} Icon={Icon} onClick={() => actions.poste(id)} on={g.poste === id} />
      ))}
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
      {children && <div className="rs-curseurs">{children}</div>}
    </div>
  );
}
const CurseurTemps = ({ g, actions }) => <Curseur id="temps" nom="Temps" valeur={g.temps} min={0} max={S.INSTANTS.length - 1} texte={annees(S.ans(g))} onChange={actions.temps} />;
function PanneauRoche({ g, res, actions }) {
  const r = res.roche;
  return (
    <Panneau titre={`${Math.round(r.blocs)} % de la roche en blocs`} note={annees(g.ansRoche)} texte={g.agents.length ? `Sable : ${Math.round(r.sable)} %. Argile : ${Math.round(r.argile)} %.` : 'Choisis ce qui attaque la roche, puis avance dans le temps.'} data-blocs={Math.round(r.blocs)}>
      <Curseur id="ans-roche" nom="Temps" valeur={g.ansRoche} min={0} max={S.ANS_ROCHE_MAX} pas={100} texte={annees(g.ansRoche)} onChange={actions.ansRoche} />
    </Panneau>
  );
}
function PanneauLitiere({ g, res, actions }) {
  const s = S.SACS.find((x) => x.id === g.sac);
  return (
    <Panneau titre={`${s.nom} : ${fr(res.sacs[g.sac])} g`} note={`semaine ${g.semaines}`} texte={s.texte} data-semaines={g.semaines}>
      <Curseur id="semaines" nom="Temps" valeur={g.semaines} min={0} max={S.SEMAINES_MAX} texte={`${g.semaines} sem.`} onChange={actions.semaines} />
      <Curseur id="humidite" nom="Eau de la terre" valeur={g.humidite} min={0} max={100} pas={5} texte={`${g.humidite} %`} onChange={actions.humidite} />
    </Panneau>
  );
}
function PanneauTemps({ g, res, l, actions }) {
  const e = res.temoin;
  return (
    <Panneau titre={l ? l.nom : `${Math.round(e.epaisseur)} cm de sol`} note={l ? (l.id === 'mere' ? `sous ${l.de} cm` : `de ${l.de} à ${l.a} cm`) : annees(S.ans(g))} texte={l ? l.texte : etape(S.ans(g))} data-epaisseur={Math.round(e.epaisseur)} data-vus={g.vus.length}>
      <CurseurTemps g={g} actions={actions} />
    </Panneau>
  );
}
const CurseursMilieu = ({ g, actions }) => ['pluie', 'vegetation', 'pente'].map((k) => <Curseur key={k} id={k} nom={NOMS_MILIEU[k]} valeur={g.milieu[k]} min={S.BORNES[k][0]} max={S.BORNES[k][1]} pas={{ pluie: 100, vegetation: 10, pente: 2 }[k]} texte={valeurMilieu[k](g.milieu[k])} onChange={(v) => actions.milieu({ [k]: v })} />);
function PanneauFacteurs({ g, res, actions }) {
  return (
    <Panneau titre={`Essai ${Math.round(res.essai.epaisseur)} cm, témoin ${Math.round(res.temoin.epaisseur)} cm`} note={annees(S.ans(g))} data-essai={Math.round(res.essai.epaisseur)}>
      <CurseurTemps g={g} actions={actions} />
      <CurseursMilieu g={g} actions={actions} />
    </Panneau>
  );
}
function PanneauProteger({ g, res, actions }) {
  const c = res.champ;
  return (
    <Panneau titre={`${fr(c.perdu)} cm de terre perdus`} note={annees(g.annees)} texte={g.annees ? `Il faudrait environ ${Math.round(c.siecles)} siècles pour les refaire. Humus : ${fr(c.humus)}\u00a0%.` : 'Le trait rouge marque la surface de départ. Avance dans le temps.'} data-perdu={fr(c.perdu)}>
      <Curseur id="annees" nom="Temps" valeur={g.annees} min={0} max={S.ANNEES_MAX} pas={5} texte={annees(g.annees)} onChange={actions.annees} />
    </Panneau>
  );
}
function PanneauTableau({ g, actions }) {
  const f = S.LIGNES.find((x) => g.tableau[x] !== S.FACTEURS[x].reponse);
  if (!f) return <Panneau titre="Bilan" note="juste" texte="La pluie attaque la roche et entraîne l’argile. Les plantes donnent l’humus et retiennent la terre. La pente l’emporte. Et il faut des milliers d’années." data-tableau="juste" />;
  const c = S.FACTEURS[f];
  return (
    <div className="lb-fil pg-panneau rs-panneau rp-panneau" aria-live="polite" data-tableau="en-cours">
      <strong className="pg-nom">
        Bilan<small>{` · question ${S.LIGNES.indexOf(f) + 1} sur ${S.LIGNES.length}`}</small>
      </strong>
      <div className="pg-choix" role="group" aria-label={c.question}>
        <span className="pg-question">{`${c.question}…`}</span>
        {c.options.map((o, v) => (
          <button key={o} type="button" className={`pg-bouton${g.tableau[f] === v ? ' is-faux' : ''}`} data-compare={`${f}-${v}`} onClick={() => actions.tableau(f, v)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
const PANNEAUX = { roche: PanneauRoche, litiere: PanneauLitiere, temps: PanneauTemps, facteurs: PanneauFacteurs, proteger: PanneauProteger };
function EnCours({ store, actions }) {
  const g = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const P = extra.tableau ? PanneauTableau : PANNEAUX[g.poste];
  return <P g={g} res={res} l={extra.choisi ? legende(g, extra.choisi) : null} actions={actions} />;
}
function Tableau({ colonnes, lignes }) {
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {colonnes.map((t, i) => (
            <th key={i} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {lignes.map(([id, nom, ...v]) => (
          <tr key={id} data-ligne={id}>
            <th scope="row">{nom}</th>
            {v.map((x, i) => (
              <td key={i}>{x}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function MesuresDirectes({ store }) {
  const g = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  if (g.poste === 'roche') return <Tableau colonnes={['Part (%)', 'Blocs', 'Sable', 'Argile']} lignes={[['roche', annees(g.ansRoche), ...['blocs', 'sable', 'argile'].map((k) => Math.round(res.roche[k]))]]} />;
  if (g.poste === 'litiere') return <Tableau colonnes={['Sac', 'Feuilles (g)', 'Décomposé']} lignes={S.SACS.map((s) => [s.id, s.nom, fr(res.sacs[s.id]), `${Math.round(100 * (1 - res.sacs[s.id] / S.MASSE_FEUILLES))} %`])} />;
  if (g.poste === 'temps') return <Tableau colonnes={['Couche', 'De (cm)', 'À (cm)']} lignes={legendesVisibles(g).map((l) => [l.id, l.nom, l.de, l.id === 'mere' ? '…' : l.a])} />;
  if (g.poste === 'facteurs')
    return (
      <Tableau
        colonnes={['', 'Témoin', 'Essai']}
        lignes={[
          ['epaisseur', 'Sol (cm)', Math.round(res.temoin.epaisseur), Math.round(res.essai.epaisseur)],
          ['humus', 'Humus (%)', fr(res.temoin.humus), fr(res.essai.humus)],
          ['erode', 'Terre emportée (cm)', Math.round(res.temoin.erode), Math.round(res.essai.erode)],
        ]}
      />
    );
  return (
    <>
      <Tableau
        colonnes={['', 'Mon champ', 'Champ nu']}
        lignes={[
          ['perdu', 'Terre perdue (cm)', fr(res.champ.perdu), fr(res.champNu.perdu)],
          ['humus', 'Humus (%)', fr(res.champ.humus), fr(res.champNu.humus)],
        ]}
      />
      <Carte id="siecles" Icon={Layers} titre="Temps pour refaire la terre perdue" source="2 siècles pour 1 cm" valeur={`${Math.round(res.champ.siecles)} siècles`} />
    </>
  );
}
function Reglages({ store, actions }) {
  const g = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  const extra = useStore(store, (x) => x.extra ?? {});
  return (
    <div className="rg">
      {g.poste === 'litiere' && (
        <>
          <p className="rg-label">Sac observé</p>
          <Puces attribut="sac-choisi" options={S.SACS.map((s) => [s.id, s.nom])} valeur={g.sac} onChange={actions.sac} />
        </>
      )}
      {g.poste === 'temps' && (
        <>
          <p className="rg-label">Couches à observer</p>
          <div className="rg-rangee">
            {legendesVisibles(g).map((h) => (
              <button key={h.id} type="button" className={`rg-puce${g.vus.includes(h.id) || extra.choisi === h.id ? ' rg-puce--on' : ''}`} data-voir={h.id} onClick={() => actions.legende(h.id)}>
                {h.nom}
              </button>
            ))}
          </div>
        </>
      )}
      {g.poste === 'facteurs' && (
        <>
          <p className="rg-label">Milieu de l’essai</p>
          <CurseursMilieu g={g} actions={actions} />
          <p className="rg-note">{`Témoin : pluie ${valeurMilieu.pluie(S.TEMOIN.pluie)}, végétation ${S.TEMOIN.vegetation} %, pente ${S.TEMOIN.pente} %.`}</p>
        </>
      )}
      <p className="rg-label">Bilan : ce qui fait un sol</p>
      <table className="qs-table rs-fiche">
        <tbody>
          {S.LIGNES.map((f) => {
            const v = g.tableau[f];
            return (
              <tr key={f} data-ligne={f}>
                <th scope="row">{S.FACTEURS[f].question}</th>
                <td className={v === undefined ? '' : v === S.FACTEURS[f].reponse ? 'is-juste' : 'is-faux'}>
                  <select aria-label={S.FACTEURS[f].question} data-tableau={f} value={v ?? ''} onChange={(e) => actions.tableau(f, Number(e.target.value))}>
                    <option value="" disabled>
                      Choisis…
                    </option>
                    {S.FACTEURS[f].options.map((o, i) => (
                      <option key={o} value={i}>
                        {o}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[g.poste]} />
    </div>
  );
}
const Schema = ({ etat }) => <Schemas g={etat.montage} res={etat.resultat} />;

const kitGenese = {
  moteur: moteurGenese,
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
  schemaTitre: 'Roche, litière, sol ou champ observé',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : invente un climat, une pente et une végétation, puis regarde quel sol se forme en 20 000 ans.',
};
export default kitGenese;
