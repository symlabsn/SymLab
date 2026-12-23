'use client';
// Kit « carrière de calcaire » (SVT 5e, L12) : usages, carte des sites, exploitation, remise en état, tableau
// multicritère.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Boxes, Droplets, Film, Leaf, Map as Carte2, Mountain, Pickaxe, Recycle, Shovel, Square, Table2, TreePine, Waves, Wheat } from 'lucide-react';
import { moteurCarriere } from '@/lab-engine/models/carriere/moteur';
import * as S from '@/lab-engine/models/carriere/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { LEGENDES, etape, faible, fr, legendesVisibles, motBruit, motPoussiere, tonnes } from '../carriere/affichage';
import { OUTILS, creerInteractions } from '../carriere/interactions';
import Vue2D, { Schemas } from '../carriere/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../carriere/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la carrière en 3D…</div> });
const POSTES = [
  ['usages', 'Les usages', Boxes],
  ['carte', 'La carte', Carte2],
  ['carriere', 'La carrière', Pickaxe],
  ['apres', 'Après', Leaf],
];
const ICONES = { arrosage: Droplets, ecran: TreePine, decantation: Waves, terre: Shovel, recyclage: Recycle, abandon: Mountain, foret: TreePine, eau: Waves, champs: Wheat };

function Outils({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const extra = useStore(store, (x) => x.extra ?? {});
  const film = !!extra.film;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {s.poste === 'carte' && S.SITES.map((q) => <Bouton key={q.id} id={`site-${q.id}`} label={`Site ${q.lettre}`} Icon={Carte2} onClick={() => actions.site(q.id)} on={s.site === q.id} />)}
      {s.poste === 'carriere' && S.MESURES.map((q) => <Bouton key={q.id} id={`mesure-${q.id}`} label={q.nom} Icon={ICONES[q.id]} onClick={() => actions.mesure(q.id)} on={s.mesures.includes(q.id)} />)}
      {s.poste === 'apres' && S.AVENIRS.map((q) => <Bouton key={q.id} id={`avenir-${q.id}`} label={q.nom} Icon={ICONES[q.id]} onClick={() => actions.avenir(q.id)} on={s.avenir === q.id} />)}
      {(s.poste === 'carriere' || s.poste === 'apres') && <Bouton id="film" label={film ? 'Arrêter le film' : 'Film accéléré'} Icon={film ? Square : Film} onClick={actions.film} on={film} />}
      {s.poste !== 'usages' && <Bouton id="tableau" label="Noter mon plan" Icon={Table2} onClick={actions.ouvrirTableau} on={!!extra.tableau} />}
      <Separateur />
      {POSTES.map(([id, nom, Icon]) => (
        <Bouton key={id} id={`poste-${id}`} label={nom} Icon={Icon} onClick={() => actions.poste(id)} on={s.poste === id} />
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
function PanneauUsages({ s, actions }) {
  const n = S.usagesJustes(s);
  if (n === 5) return <Panneau titre="Cinq roches utiles" note="toutes associées" texte={S.rocheDe(s.roche).texte} data-usages={n} />;
  const r = S.rocheDe(s.roche);
  return (
    <div className="lb-fil pg-panneau rs-panneau rp-panneau" aria-live="polite" data-usages={n}>
      <strong className="pg-nom">
        {r.nom}
        <small>{` · ${n} sur 5`}</small>
      </strong>
      <div className="pg-choix" role="group" aria-label="À quoi sert cette roche ?">
        <span className="pg-question">Elle sert à faire…</span>
        {S.OBJETS.filter((o) => !Object.values(s.usages).includes(o.id)).map((o) => (
          <button key={o.id} type="button" className="pg-bouton" data-compare={`objet-${o.id}`} onClick={() => actions.objet(o.id)}>
            {o.nom.replace(/^./, (c) => c.toLowerCase())}
          </button>
        ))}
      </div>
    </div>
  );
}
function PanneauCarte({ s, res }) {
  const q = S.site(s.site);
  return <Panneau titre={`Site ${q.lettre} : ${q.nom.toLowerCase()}`} note={`nappe à ${q.nappe} m`} texte={`${q.texte} En 20 ans : ${fr(res.bilan.champsPerdus)} ha de champs perdus.`} data-site={q.id} />;
}
function CurseursPlan({ s, actions }) {
  return (
    <>
      <Curseur id="extraction" nom="Par an" valeur={s.extraction} min={S.BORNES.extraction[0]} max={S.BORNES.extraction[1]} pas={10} texte={`${s.extraction} 000 t`} onChange={actions.extraction} />
      <Curseur id="profondeur" nom="Profondeur" valeur={s.profondeur} min={S.BORNES.profondeur[0]} max={S.BORNES.profondeur[1]} texte={`${s.profondeur} m`} onChange={actions.profondeur} />
    </>
  );
}
function PanneauCarriere({ s, res, l, actions }) {
  const b = res.bilan;
  return (
    <Panneau titre={l ? l.nom : tonnes(b.extrait + b.recycle)} note={l ? 'couche' : `${fr(b.hectares)} ha creusés`} texte={l ? l.texte : etape(s.ans, b)} data-hectares={fr(b.hectares)} data-ans={s.ans}>
      <Curseur id="ans" nom="Temps" valeur={s.ans} min={0} max={S.ANS_MAX} texte={`${s.ans} an${s.ans > 1 ? 's' : ''}`} onChange={actions.ans} />
      <CurseursPlan s={s} actions={actions} />
    </Panneau>
  );
}
function PanneauApres({ s, res, l, actions }) {
  const r = res.remise;
  const a = S.AVENIRS.find((x) => x.id === s.avenir);
  return (
    <Panneau titre={l ? l.nom : `${Math.round(r.vegetation)} % de plantes`} note={l ? 'couche' : a.nom.toLowerCase()} texte={l ? l.texte : `${r.eau > 0.5 ? `Eau gardée : ${fr(r.eau, 0)} 000 m³. ` : ''}Utilité : ${r.utile}.${r.danger ? ' Falaises dangereuses.' : ''}`} data-vegetation={Math.round(r.vegetation)}>
      <Curseur id="apres" nom="Après la fin" valeur={s.apres} min={0} max={S.APRES_MAX} texte={`${s.apres} an${s.apres > 1 ? 's' : ''}`} onChange={actions.apres} />
    </Panneau>
  );
}
function Etoiles({ n }) {
  return (
    <span className={`cq-note${n >= S.NOTE_MIN ? '' : ' cq-note--bas'}`}>
      <span className="cq-barre" aria-hidden="true">
        <span style={{ width: `${n * 20}%` }} />
      </span>
      {`${fr(n)} / 5`}
    </span>
  );
}
function PanneauTableau({ s, res }) {
  const f = faible(res.notes);
  return (
    <div className="lb-fil pg-panneau rs-panneau rp-panneau" aria-live="polite" data-tableau={f ? f.id : 'raisonne'}>
      <strong className="pg-nom">
        {f ? 'Mon plan' : 'Plan raisonné'}
        <small>{` · site ${S.site(s.site).lettre}, ${S.AVENIRS.find((x) => x.id === s.avenir).nom.toLowerCase()}`}</small>
      </strong>
      <ul className="cq-notes">
        {S.CRITERES.map((c) => (
          <li key={c.id} data-note={c.id}>
            {c.nom}
            <Etoiles n={res.notes[c.id]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
const PANNEAUX = { usages: PanneauUsages, carte: PanneauCarte, carriere: PanneauCarriere, apres: PanneauApres };
function EnCours({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const P = extra.tableau ? PanneauTableau : PANNEAUX[s.poste];
  return <P s={s} res={res} l={extra.choisi && legendesVisibles(s).length ? LEGENDES[extra.choisi] : null} actions={actions} />;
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
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const b = res.bilan;
  if (s.poste === 'usages') return <Tableau colonnes={['Roche', 'Usage']} lignes={S.ROCHES.map((r) => [r.id, r.nom, s.usages[r.id] === r.objet ? S.OBJETS.find((o) => o.id === r.objet).nom : '…'])} />;
  if (s.poste === 'carte') {
    const l = S.SITES.map((q) => [q, S.exploiter({ ...s, site: q.id }, S.ANS_MAX)]);
    return (
      <Tableau
        colonnes={['Plan de 20 ans', 'A', 'B', 'C']}
        lignes={[
          ['sterile', 'Couche à enlever (m)', ...l.map(([q]) => q.sterile)],
          ['nappe', 'Profondeur de la nappe (m)', ...l.map(([q]) => q.nappe)],
          ['village', 'Distance au village (m)', ...l.map(([, x]) => Math.round(x.distance))],
          ['champs', 'Champs perdus (ha)', ...l.map(([, x]) => fr(x.champsPerdus))],
          ['surface', 'Surface creusée (ha)', ...l.map(([, x]) => fr(x.hectares))],
        ]}
      />
    );
  }
  return (
    <>
      <Tableau
        colonnes={['Impact', 'Valeur', '']}
        lignes={[
          ['production', 'Calcaire fourni', tonnes(b.extrait + b.recycle), `besoin ${tonnes(S.BESOIN)}`],
          ['champs', 'Champs perdus', `${fr(b.champsPerdus)} ha`, `sur ${fr(b.hectares)} ha creusés`],
          ['bruit', 'Bruit au village', `${Math.round(b.bruit)} dB`, motBruit(b.bruit)],
          ['poussiere', 'Poussière au village', `${Math.round(b.poussiere)} / 100`, motPoussiere(b.poussiere)],
          ['eau', 'Baisse de l’eau du puits', `${fr(b.baissePuits)} m`, b.boue ? 'marigot boueux' : 'marigot clair'],
          ['cout', 'Coût d’une tonne', `${Math.round(b.cout)}`, 'base 100'],
        ]}
      />
      <p className="rg-label">Tableau multicritère du plan complet</p>
      <Tableau colonnes={['Critère', 'Note']} lignes={S.CRITERES.map((c) => [`note-${c.id}`, c.nom, <Etoiles key="n" n={res.notes[c.id]} />])} />
      <p className="rg-note">Notes pour 20 ans d’exploitation, puis 20 ans de remise en état. Un plan est raisonné quand chaque critère a au moins 3 sur 5.</p>
    </>
  );
}
function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  return (
    <div className="rg">
      {s.poste === 'usages' ? (
        <>
          <p className="rg-label">Roche choisie</p>
          <Puces attribut="roche-choisie" options={S.ROCHES.map((r) => [r.id, r.nom])} valeur={s.roche} onChange={actions.roche} />
        </>
      ) : (
        <>
          <p className="rg-label">Site</p>
          <Puces attribut="site-choisi" options={S.SITES.map((q) => [q.id, `${q.lettre} · ${q.nom}`])} valeur={s.site} onChange={actions.site} />
          <p className="rg-label">Plan d’exploitation</p>
          <CurseursPlan s={s} actions={actions} />
          <p className="rg-note">{s.mesures.length ? `Précautions : ${s.mesures.map((m) => S.MESURES.find((x) => x.id === m).nom.toLowerCase()).join(', ')}.` : 'Aucune précaution pour le moment : elles se choisissent au poste « La carrière ».'}</p>
          <p className="rg-label">Après la carrière</p>
          <Puces attribut="avenir-choisi" options={S.AVENIRS.map((a) => [a.id, a.nom])} valeur={s.avenir} onChange={actions.avenir} />
        </>
      )}
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[s.poste]} />
    </div>
  );
}
const Schema = ({ etat }) => <Schemas s={etat.montage} res={etat.resultat} />;

const kitCarriere = {
  moteur: moteurCarriere,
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
  schemaTitre: 'Roches, carte ou coupe observée',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : joue le rôle du maire, de l’agriculteur, puis du directeur de la cimenterie. Quel plan chacun choisirait-il ?',
};
export default kitCarriere;
