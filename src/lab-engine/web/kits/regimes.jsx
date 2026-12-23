'use client';
// Kit « régimes alimentaires » (SVT 5e, L3) : sept animaux, leur bouche, leur tube digestif, la
// longueur de leur intestin, et le tableau qui relie l'outil au régime.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ArrowLeftRight, ArrowUpDown, Beef, Bird, Bone, Bug, ChevronLeft, ChevronRight, Droplet, Equal, GitCompare, Leaf, PersonStanding, PawPrint, Ruler, Scale, Smile, Soup, Syringe, Wheat } from 'lucide-react';
import { moteurRegimes } from '@/lab-engine/models/regimes/moteur';
import * as R from '@/lab-engine/models/regimes/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D, { Barres, Tete } from '../regimes/Vue2D';
import Morceaux from '../regimes/Morceaux';
import { VERDICT, metres, mm, nombre } from '../regimes/affichage';
import { creerInteractions } from '../regimes/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../regimes/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des animaux en 3D…</div> });
const { INFO } = R;
const ICONE = { vache: Leaf, lion: PawPrint, homme: PersonStanding, poule: Bird, epervier: Bird, criquet: Bug, moustique: Syringe };
const ICONE_AL = { herbe: Leaf, viande: Beef, graines: Wheat, insecte: Bug, sang: Droplet };
const COURT_AL = { herbe: 'Herbe', viande: 'Viande', graines: 'Graines', insecte: 'Criquet', sang: 'Sang' };
const COURT = { moustique: 'Moustique' };

function Outils({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const regle = useStore(store, (s) => s.extra?.regle ?? 'reelle');
  const postes = (
    <>
      <Bouton id="poste-bouche" label="Bouche" Icon={Smile} onClick={() => actions.poste('bouche')} on={r.poste === 'bouche'} />
      <Bouton id="poste-digestion" label="Tube digestif" Icon={Soup} onClick={() => actions.poste('digestion')} on={r.poste === 'digestion'} />
      <Bouton id="poste-piste" label="Piste" Icon={Ruler} onClick={() => actions.poste('piste')} on={r.poste === 'piste'} />
      <Bouton id="poste-duo" label="Face à face" Icon={GitCompare} onClick={() => actions.poste('duo')} on={r.poste === 'duo'} />
    </>
  );
  const animaux = R.ANIMAUX.map((a) => <Bouton key={a} id={`animal-${a}`} label={COURT[a] ?? INFO[a].nom} Icon={ICONE[a]} onClick={() => actions.animal(a)} on={r.animal === a} />);
  let gestes;
  if (r.poste === 'bouche')
    gestes = (
      <>
        <Bouton id="bouche" label={r.ouverture > 0.4 ? 'Fermer la bouche' : 'Ouvrir la bouche'} Icon={Smile} onClick={() => actions.basculerBouche()} on={r.ouverture > 0.4} />
        <Bouton id="crane" label={r.couche === 'crane' ? 'Avec la peau' : 'Voir le crâne'} Icon={Bone} onClick={() => actions.couche()} on={r.couche === 'crane'} />
        <Separateur />
        {R.ALIMENTS.map((a) => (
          <Bouton key={a} id={`aliment-${a}`} label={COURT_AL[a]} Icon={ICONE_AL[a]} onClick={() => actions.donner(a)} on={r.aliment === a} />
        ))}
        <Separateur />
        <Bouton id="macher-vertical" label="Mâcher de haut en bas" Icon={ArrowUpDown} onClick={() => actions.macher('vertical')} on={r.mouvement === 'vertical'} />
        <Bouton id="macher-lateral" label="Mâcher de côté" Icon={ArrowLeftRight} onClick={() => actions.macher('lateral')} on={r.mouvement === 'lateral'} />
        <Separateur />
        {animaux}
      </>
    );
  else if (r.poste === 'digestion')
    gestes = (
      <>
        <Bouton id="organe-suivant" label="Avancer la bouchée" Icon={ChevronRight} onClick={() => actions.avancer(1)} desactive={r.etape >= INFO[r.animal].digestion.length - 1} />
        <Bouton id="organe-precedent" label="Reculer" Icon={ChevronLeft} onClick={() => actions.avancer(-1)} desactive={r.etape === 0} />
        <Separateur />
        {animaux}
      </>
    );
  else if (r.poste === 'piste')
    gestes = (
      <>
        {R.PISTE.map((a) => (
          <Bouton key={a} id={`derouler-${a}`} label={INFO[a].nom} Icon={ICONE[a]} onClick={() => actions.derouler(a)} on={R.estDeroule(r, a)} />
        ))}
        <Bouton id="tout-derouler" label="Tout dérouler" Icon={Ruler} onClick={() => actions.toutDerouler()} />
        <Separateur />
        <Bouton id="regle-reelle" label="Longueurs réelles" Icon={Scale} onClick={() => actions.regle('reelle')} on={regle === 'reelle'} />
        <Bouton id="regle-corps" label="Corps égaux" Icon={Equal} onClick={() => actions.regle('corps')} on={regle === 'corps'} />
      </>
    );
  else
    gestes = (
      <>
        <Bouton id="converger" label="C’est une convergence" Icon={GitCompare} onClick={() => actions.converger()} on={R.convergenceNotee(r, r.animal, r.second)} />
        <Bouton id="bouche" label={r.ouverture > 0.4 ? 'Fermer les bouches' : 'Ouvrir les bouches'} Icon={Smile} onClick={() => actions.basculerBouche()} on={r.ouverture > 0.4} />
        <Bouton id="crane" label={r.couche === 'crane' ? 'Avec la peau' : 'Voir les crânes'} Icon={Bone} onClick={() => actions.couche()} on={r.couche === 'crane'} />
        <Separateur />
        {animaux}
        <Separateur />
        {R.ANIMAUX.filter((a) => a !== r.animal).map((a) => (
          <Bouton key={a} id={`second-${a}`} label={`Avec : ${INFO[a].nom.toLowerCase()}`} Icon={ICONE[a]} onClick={() => actions.second(a)} on={r.second === a} />
        ))}
      </>
    );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les animaux">
      {gestes}
      <Separateur />
      {postes}
    </div>
  );
}

function EnCours({ store }) {
  const r = useStore(store, (s) => s.montage);
  const regle = useStore(store, (s) => s.extra?.regle ?? 'reelle');
  const res = useStore(store, (s) => s.resultat);
  const i = INFO[r.animal];
  if (r.poste === 'digestion') {
    const e = i.digestion[r.etape];
    return (
      <Frise titre={`${r.etape + 1} sur ${i.digestion.length} · ${e.nom}`} note={e.role}>
        <span className="ra-duree">Trajet complet : {i.duree}</span>
      </Frise>
    );
  }
  if (r.poste === 'piste') {
    const n = R.PISTE.filter((a) => R.estDeroule(r, a)).length;
    return <Frise titre={`${n} intestin${n > 1 ? 's' : ''} déroulé${n > 1 ? 's' : ''} sur 6`} note={regle === 'corps' ? 'corps égaux : on compte les longueurs de corps' : 'touche un animal pour dérouler son intestin'} />;
  }
  if (r.poste === 'duo')
    return (
      <Frise titre={`${i.nom} et ${INFO[r.second].nom.toLowerCase()}`} note="même régime et groupes différents ? alors c’est une convergence">
        <span className="ra-duree">{r.convergences.length} convergence(s) trouvée(s)</span>
      </Frise>
    );
  if (!r.aliment) {
    const n = (r.reperes[r.animal] ?? []).length;
    return <Frise titre={`${i.nom} · ${n} outil${n > 1 ? 's' : ''} sur ${i.outils.length}`} note={n < i.outils.length ? 'ouvre la bouche et touche les « ? »' : 'donne-lui maintenant un aliment'} />;
  }
  const v = VERDICT[res.verdict];
  return (
    <div className="lb-fil pg-panneau ra-panneau" aria-live="polite" data-verdict={res.verdict}>
      <strong className="pg-nom">
        {res.taille === null ? R.INFO_ALIMENT[r.aliment].nom : `Morceaux : ${mm(res.taille)}`}
        <small> · {r.coups} coups</small>
        <span className={`ra-verdict ra-verdict--${v.ton}`}>{v.titre}</span>
      </strong>
      {res.taille !== null && <Morceaux r={r} />}
    </div>
  );
}

const CHAMPS = [
  ['regime', 'Régime', R.REGIMES.map((x) => [x, R.NOM_REGIME[x]])],
  ['outil', 'Outil principal', [['molaires', 'Molaires larges'], ['carnassieres', 'Carnassières'], ['bec', 'Bec'], ['mandibules', 'Mandibules'], ['trompe', 'Trompe piqueuse']]],
  ['mouvement', 'Mouvement', [['lateral', R.NOM_MOUVEMENT.lateral], ['vertical', R.NOM_MOUVEMENT.vertical], ['aucun', R.NOM_MOUVEMENT.aucun]]],
];
function Tableau({ r, actions }) {
  return (
    <table className="qs-table ra-tableau" data-tableau="">
      <thead>
        <tr>
          <th scope="col">Animal</th>
          {CHAMPS.map(([k, n]) => (
            <th key={k} scope="col">
              {n}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {R.LIGNES.map((a) => (
          <tr key={a}>
            <th scope="row">{INFO[a].nom}</th>
            {CHAMPS.map(([k, n, options]) => {
              const v = r.tableau[a]?.[k] ?? '';
              return (
                <td key={k} className={v ? `cv-note cv-note--${R.juste(a, k, v) ? 'bon' : 'mauvais'}` : ''}>
                  <select value={v} aria-label={`${n} : ${INFO[a].nom}`} data-case={`${a}-${k}`} onChange={(e) => actions.remplir(a, k, e.target.value)}>
                    <option value="" disabled>
                      choisir
                    </option>
                    {options.map(([id, t]) => (
                      <option key={id} value={id}>
                        {t}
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

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const i = INFO[r.animal];
  const ecart = (t) => (t === null ? 'non' : mm(t));
  return (
    <>
      <Carte id="regime" Icon={ICONE[r.animal]} titre={i.nom} source={i.groupe} valeur={i.regime === 'liquide' ? 'liquides' : i.regime} />
      <Carte id="morceaux" Icon={Bone} titre="Taille des morceaux" source={r.aliment ? `${R.INFO_ALIMENT[r.aliment].nom}, ${r.coups} coups de mâchoire` : 'aucun aliment'} valeur={r.aliment ? ecart(res.taille) : '…'} />
      <Carte id="etape" Icon={Soup} titre="Bouchée" source={`étape ${r.etape + 1} sur ${i.digestion.length}`} valeur={i.digestion[r.etape].nom} />
      {R.PISTE.map((a) => (
        <Carte key={a} id={`intestin-${a}`} Icon={ICONE[a]} titre={`Intestin : ${INFO[a].nom.toLowerCase()}`} source={`corps : ${metres(INFO[a].corps)}`} valeur={R.estDeroule(r, a) ? `${metres(INFO[a].intestin)} (${nombre(R.rapport(a))} fois)` : '…'} />
      ))}
    </>
  );
}

function Reglages({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const i = INFO[r.animal];
  const vus = r.reperes[r.animal] ?? [];
  return (
    <div className="rg">
      <p className="rg-label">
        Tableau d’adaptation · {R.lignesJustes(r)} ligne(s) juste(s) sur {R.LIGNES.length}
      </p>
      <Tableau r={r} actions={actions} />
      <p className="rg-label">Mâchoire</p>
      {i.mouvements.length > 0 ? (
        <>
          <Curseur id="ouverture" nom="Ouverture" valeur={r.ouverture} min={0} max={1} pas={0.05} texte={`${Math.round(r.ouverture * 100)} %`} onChange={actions.ouvrir} />
          <Curseur id="lateral" nom="Côté" valeur={r.lateral} min={-1} max={1} pas={0.1} texte={r.lateral === 0 ? 'milieu' : r.lateral < 0 ? 'droite' : 'gauche'} onChange={actions.glisser} />
        </>
      ) : (
        <p className="gd-note">Le moustique n’a pas de mâchoire mobile.</p>
      )}
      <p className="rg-label">Outils de {i.article}</p>
      <ul className="pg-liste" aria-label="Outils de la bouche">
        {i.outils.map((o) => (
          <li key={o.id}>
            <button type="button" className={`pg-ligne${vus.includes(o.id) ? ' is-on' : ''}`} data-outil-choix={o.id} onClick={() => actions.reperer(o.id)}>
              <span className="pg-pastille">{vus.includes(o.id) ? '✓' : '?'}</span>
              <span>{o.nom}</span>
            </button>
            {vus.includes(o.id) && <small className="ra-role">{o.role}</small>}
          </li>
        ))}
      </ul>
      {r.poste === 'duo' && (
        <>
          <p className="rg-label">Comparer avec</p>
          <Puces attribut="second" options={R.ANIMAUX.filter((a) => a !== r.animal).map((a) => [a, INFO[a].nom])} valeur={r.second} onChange={actions.second} />
        </>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'cranes-animaux'} />
    </div>
  );
}

function Schema({ etat }) {
  const r = etat.montage;
  return (
    <>
      {r.poste === 'piste' ? <Barres r={r} regle={etat.extra?.regle ?? 'reelle'} /> : <Tete id={r.animal} ouverture={0.6} />}
      <p className="gd-note">{r.poste === 'piste' ? 'Longueur de l’intestin de chaque animal.' : `${INFO[r.animal].nom} : ${INFO[r.animal].outils.map((o) => o.nom.toLowerCase()).join(', ')}.`}</p>
    </>
  );
}

const kitRegimes = {
  moteur: moteurRegimes,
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
  schemaTitre: 'Bouche ou intestins',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis un animal, donne-lui l’aliment que tu veux et cherche les outils qui se ressemblent.',
};

export default kitRegimes;
