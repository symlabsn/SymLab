'use client';
// Kit « diversité des sols » (SVT 5e, L9) : profils, bocaux, texture, infiltration, tableau de comparaison.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ChevronLeft, ChevronRight, CupSoda, Droplet, Droplets, Eye, FlaskConical, Hand, Layers, Leaf, RefreshCw, Table2, Timer } from 'lucide-react';
import { moteurSols, ECHANTILLONS } from '@/lab-engine/models/sols/moteur';
import * as S from '@/lab-engine/models/sols/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { DETAILS, NOM_ECHANTILLON, duree, fr, legende } from '../sols/affichage';
import { OUTILS, creerInteractions } from '../sols/interactions';
import Vue2D, { Schemas } from '../sols/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../sols/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des sols en 3D…</div> });
const OPTIONS_SOLS = S.IDS_SOLS.map((id) => [id, NOM_ECHANTILLON[id]]);
const OPTIONS_ECH = ECHANTILLONS.map((id) => [id, NOM_ECHANTILLON[id]]);

function Outils({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const tableau = useStore(store, (x) => !!x.extra?.tableau);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {s.poste === 'profil' && (
        <>
          {S.IDS_SOLS.map((id) => (
            <Bouton key={id} id={`sol-${id}`} label={S.SOLS[id].nom} Icon={Layers} onClick={() => actions.sol(id)} on={s.sol === id} />
          ))}
          <Bouton id="vue-eau" label="Voir l’eau" Icon={Droplet} onClick={() => actions.vue('eau')} on={s.vue === 'eau'} />
          <Bouton id="vue-humus" label="Voir l’humus" Icon={Leaf} onClick={() => actions.vue('humus')} on={s.vue === 'humus'} />
        </>
      )}
      {s.poste === 'bocal' && (
        <>
          <Bouton id="agiter" label="Agiter" Icon={RefreshCw} onClick={actions.agiter} />
          <Bouton id="instant-suivant" label="Laisser reposer" Icon={Timer} onClick={() => actions.instant(s.instant + 1)} desactive={s.instant >= S.INSTANTS_BOCAL.length - 1} />
        </>
      )}
      {s.poste === 'eau' && (
        <>
          <Bouton id="verser" label="Verser 250 mL" Icon={Droplets} onClick={actions.verser} desactive={s.verse} />
          <Bouton id="temps-avant" label="Revenir" Icon={ChevronLeft} onClick={() => actions.attendre(-1)} desactive={!s.verse || !s.temps} />
          <Bouton id="temps-suivant" label="Attendre" Icon={ChevronRight} onClick={() => actions.attendre(1)} desactive={!s.verse || s.temps >= S.INSTANTS_EAU.length - 1} />
          <Bouton id="vider" label="Terre sèche" Icon={RefreshCw} onClick={actions.vider} desactive={!s.verse} />
        </>
      )}
      <Bouton id="tableau" label="Comparer les sols" Icon={Table2} onClick={actions.ouvrirTableau} on={tableau} />
      <Separateur />
      <Bouton id="poste-profil" label="Les profils" Icon={Layers} onClick={() => actions.poste('profil')} on={s.poste === 'profil'} />
      <Bouton id="poste-bocal" label="Les bocaux" Icon={CupSoda} onClick={() => actions.poste('bocal')} on={s.poste === 'bocal'} />
      <Bouton id="poste-texture" label="La texture" Icon={Hand} onClick={() => actions.poste('texture')} on={s.poste === 'texture'} />
      <Bouton id="poste-eau" label="L’infiltration" Icon={FlaskConical} onClick={() => actions.poste('eau')} on={s.poste === 'eau'} />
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
function PanneauProfil({ s, l }) {
  const t = S.SOLS[s.sol];
  const n = S.vusDuSol(s, s.sol);
  return <Panneau titre={l ? l.nom : t.nom} note={l?.a ? `de ${l.de} à ${l.a} cm` : l ? t.nom : `${n} / ${t.horizons.length} couches`} texte={l ? l.texte : `Un sol ${t.type}, dans ${t.lieu}. Touche chaque couche, du haut vers le bas.`} data-vus={n} />;
}
const texteTerre = (c) => `sable ${c.sable} % · limon ${c.limon} % · argile ${c.argile} % · humus ${c.humus} %`;
function PanneauBocal({ s, res, actions }) {
  const b = res.bocaux[s.echantillon];
  return (
    <Panneau titre={NOM_ECHANTILLON[s.echantillon]} note={S.INSTANTS_BOCAL[s.instant].nom} texte={`Dépôts : sable ${fr(b.sable)} mm, limon ${fr(b.limon)} mm, argile ${fr(b.argile)} mm. Eau ${b.trouble > 0.02 ? 'trouble' : 'claire'}.`} data-instant={s.instant}>
      <div className="rs-curseurs">
        <Curseur id="instant" nom="Temps" valeur={s.instant} min={0} max={S.INSTANTS_BOCAL.length - 1} texte={S.INSTANTS_BOCAL[s.instant].t ? S.INSTANTS_BOCAL[s.instant].nom : 'agité'} onChange={actions.instant} />
      </div>
    </Panneau>
  );
}
function CurseursMelange({ s, actions }) {
  const c = S.composition(s, s.echantillon);
  return (
    <>
      <Curseur id="sable" nom="Sable" valeur={c.sable} min={0} max={100} texte={`${c.sable} %`} onChange={(v) => actions.melange({ sable: v })} />
      <Curseur id="argile" nom="Argile" valeur={c.argile} min={0} max={100} texte={`${c.argile} %`} onChange={(v) => actions.melange({ argile: v })} />
      <Curseur id="humus" nom="Humus" valeur={c.humus} min={0} max={10} texte={`${c.humus} %`} onChange={(v) => actions.melange({ humus: v })} />
    </>
  );
}
function PanneauTexture({ s, res, l, actions }) {
  return (
    <Panneau titre={l ? l.nom : `${NOM_ECHANTILLON[s.echantillon]} : ${res.texture}`} note={l ? 'dans la terre' : S.TOUCHERS[res.toucher].nom.toLowerCase()} texte={l ? l.texte : texteTerre(res.terre)} data-toucher={res.toucher}>
      <div className="rs-curseurs">
        <CurseursMelange s={s} actions={actions} />
      </div>
    </Panneau>
  );
}
function PanneauEau({ s, res, actions }) {
  const k = res.colonnes[s.echantillon];
  return (
    <Panneau titre={`${NOM_ECHANTILLON[s.echantillon]} : ${Math.round(k.becher)} mL recueillis`} note={s.verse ? duree(S.minutes(s)) : 'terre sèche'} texte={s.verse ? `En surface : ${Math.round(k.surface)} mL. Dans la terre : ${Math.round(k.terre)} mL.` : 'Verse 250 mL sur chaque colonne, puis attends.'} data-becher={Math.round(k.becher)}>
      <div className="rs-curseurs">
        <Curseur id="temps" nom="Temps" valeur={s.temps} min={0} max={S.INSTANTS_EAU.length - 1} texte={duree(S.minutes(s))} onChange={actions.temps} />
      </div>
    </Panneau>
  );
}
const CASES = S.LIGNES.flatMap((l) => S.IDS_SOLS.map((q) => [l, q]));
function PanneauTableau({ s, actions }) {
  const suite = CASES.find(([l, q]) => s.tableau[`${l}-${q}`] !== S.TABLEAU[l].reponse[q]);
  if (!suite) return <Panneau titre="Comparaison des sols" note="tableau juste" texte="Le dior laisse filer l’eau, le hollaldé la retient et colle, la terre noire des Niayes la garde et nourrit les légumes." data-tableau="juste" />;
  const [l, q] = suite;
  const c = S.TABLEAU[l];
  return (
    <Panneau titre={S.SOLS[q].nom} note={`case ${CASES.indexOf(suite) + 1} sur ${CASES.length}`} data-tableau="en-cours">
      <div className="pg-choix" role="group" aria-label={`${S.SOLS[q].nom} : ${c.question}`}>
        <span className="pg-question">{`${c.question}…`}</span>
        {c.options.map((o, v) => (
          <button key={o} type="button" className={`pg-bouton${s.tableau[`${l}-${q}`] === v ? ' is-faux' : ''}`} data-compare={`${l}-${q}-${v}`} onClick={() => actions.tableau(l, q, v)}>
            {o}
          </button>
        ))}
      </div>
    </Panneau>
  );
}
const PANNEAUX = { profil: PanneauProfil, bocal: PanneauBocal, texture: PanneauTexture, eau: PanneauEau };
function EnCours({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const P = extra.tableau ? PanneauTableau : PANNEAUX[s.poste];
  return <P s={s} res={res} l={extra.choisi ? legende(s, extra.choisi) : null} actions={actions} />;
}

/** Tableau de comparaison des trois sols, à compléter. */
function TableauSols({ s, actions }) {
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {['', ...S.IDS_SOLS.map((id) => NOM_ECHANTILLON[id])].map((t, i) => (
            <th key={i} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {S.LIGNES.map((l) => (
          <tr key={l} data-ligne={l}>
            <th scope="row">{S.TABLEAU[l].question}</th>
            {S.IDS_SOLS.map((q) => {
              const v = s.tableau[`${l}-${q}`];
              return (
                <td key={q} className={v === undefined ? '' : v === S.TABLEAU[l].reponse[q] ? 'is-juste' : 'is-faux'}>
                  <select aria-label={`${S.SOLS[q].nom} : ${S.TABLEAU[l].question}`} data-tableau={`${l}-${q}`} value={v ?? ''} onChange={(e) => actions.tableau(l, q, Number(e.target.value))}>
                    <option value="" disabled>
                      Choisis…
                    </option>
                    {S.TABLEAU[l].options.map((o, i) => (
                      <option key={o} value={i}>
                        {o}
                      </option>
                    ))}
                  </select>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function TableauMesures({ lignes, colonnes }) {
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
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const n = S.IDS_SOLS.reduce((t, id) => t + S.vusDuSol(s, id), 0);
  if (s.poste === 'profil') return <Carte id="couches" Icon={Eye} titre="Couches observées" source="dans les trois blocs de sol" valeur={`${n} / ${S.HORIZONS.length}`} />;
  if (s.poste === 'bocal') return <TableauMesures colonnes={['Dépôts (mm)', 'Sable', 'Limon', 'Argile']} lignes={ECHANTILLONS.map((id) => [id, NOM_ECHANTILLON[id], fr(res.bocaux[id].sable), fr(res.bocaux[id].limon), fr(res.bocaux[id].argile)])} />;
  if (s.poste === 'texture')
    return (
      <>
        <Carte id="texture" Icon={Hand} titre="Terre mouillée et roulée" source={texteTerre(res.terre)} valeur={S.TOUCHERS[res.toucher].nom} />
        <Carte id="retenue" Icon={Droplet} titre="Eau que 500 g de cette terre peuvent garder" source="calculée par le modèle" valeur={`${Math.round(S.retenue(res.terre))} mL`} />
      </>
    );
  return <TableauMesures colonnes={['Eau (mL)', 'Surface', 'Terre', 'Bécher']} lignes={ECHANTILLONS.map((id) => [id, NOM_ECHANTILLON[id], Math.round(res.colonnes[id].surface), Math.round(res.colonnes[id].terre), Math.round(res.colonnes[id].becher)])} />;
}

function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  const extra = useStore(store, (x) => x.extra ?? {});
  return (
    <div className="rg">
      {s.poste === 'profil' ? (
        <>
          <p className="rg-label">Bloc de sol</p>
          <Puces attribut="bloc" options={OPTIONS_SOLS} valeur={s.sol} onChange={actions.sol} />
          <p className="rg-label">À observer</p>
          <div className="rg-rangee">
            {[...S.SOLS[s.sol].horizons, ...DETAILS[s.sol]].map((h) => (
              <button key={h.id} type="button" className={`rg-puce${s.vus.includes(h.id) || extra.choisi === h.id ? ' rg-puce--on' : ''}`} data-voir={h.id} onClick={() => actions.legende(h.id)}>
                {h.nom}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="rg-label">Échantillon étudié</p>
          <Puces attribut="echantillon" options={OPTIONS_ECH} valeur={s.echantillon} onChange={actions.echantillon} />
          <p className="rg-label">Mon mélange</p>
          <CurseursMelange s={{ ...s, echantillon: 'melange' }} actions={actions} />
          <p className="rg-note">{`Le limon complète jusqu’à 100 % : ${s.melange.limon} %.`}</p>
        </>
      )}
      <p className="rg-label">Comparer les trois sols</p>
      <TableauSols s={s} actions={actions} />
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[s.poste]} />
    </div>
  );
}

const Schema = ({ etat }) => <Schemas s={etat.montage} res={etat.resultat} />;

const kitSols = {
  moteur: moteurSols,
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
  schemaTitre: 'Profil, bocaux, texture ou colonnes observés',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : compose une terre, roule-la, laisse-la se déposer et verse de l’eau dessus.',
};
export default kitSols;
