'use client';
// Kit « plante à fleurs » (SVT 5e, L7) : fleur démontable, transport du pollen, tubes polliniques,
// fruit semaine après semaine, comparaison de deux lots de fleurs.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bird, Brush, Clock, Expand, Eye, FastForward, Flower2, FlaskConical, Hand, History, Leaf, Ruler, Scissors, ShoppingBasket, Sprout, Undo2, ZoomIn } from 'lucide-react';
import { moteurFleur } from '@/lab-engine/models/fleur/moteur';
import * as F from '@/lab-engine/models/fleur/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { LES_PIECES, NOM_APPORT, NOM_FLEUR, NOM_ORIGINE, NOM_PIECE, NOM_REGLAGE, NOM_ROLE, NOM_TRANSPORT, TEXTE_TRANSPORT, legende, nomFecondes, pl } from '../fleur/affichage';
import { OUTILS, creerInteractions } from '../fleur/interactions';
import Vue2D, { Schemas } from '../fleur/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../fleur/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la fleur en 3D…</div> });

function Outils({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const pres = useStore(store, (s) => !!s.extra?.pres);
  const t = F.tourSuivant(f);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {f.poste === 'fleur' && (
        <>
          <Bouton id="eclater" label="Éclater la fleur" Icon={Expand} onClick={actions.eclater} on={f.eclat > 25} desactive={f.detachees.sepale > 0} />
          <Bouton id="detacher" label={t ? `Détacher ${LES_PIECES[t]}` : 'Tout est détaché'} Icon={Hand} onClick={actions.detacherTour} desactive={!t} />
          <Bouton id="ouvrir" label="Ouvrir l’ovaire" Icon={Scissors} onClick={actions.ouvrir} on={f.ouvert} desactive={!F.demontee(f)} />
          <Bouton id="remonter" label="Remonter" Icon={Undo2} onClick={actions.remonter} desactive={!f.detachees.sepale && !f.eclat} />
        </>
      )}
      {f.poste === 'pollen' && (
        <>
          <Bouton id="souimanga" label="Appeler le souimanga" Icon={Bird} onClick={actions.visiter} />
          <Bouton id="nettoyer" label="Nettoyer le pinceau" Icon={Brush} onClick={actions.nettoyer} desactive={!f.pinceau} />
        </>
      )}
      {f.poste === 'tube' && (
        <>
          <Bouton id="avancer" label="+ 1 heure" Icon={FastForward} onClick={() => actions.avancerHeures(1)} desactive={f.heures >= F.HEURES_MAX} />
          <Bouton id="avancer-5" label="+ 5 heures" Icon={Clock} onClick={() => actions.avancerHeures(5)} desactive={f.heures >= F.HEURES_MAX} />
          <Bouton id="pres" label="Un ovule de près" Icon={ZoomIn} onClick={actions.pres} on={pres} />
          <Bouton id="reculer" label="Revenir au début" Icon={History} onClick={() => actions.heures(0)} desactive={!f.heures} />
        </>
      )}
      {f.poste === 'fruit' && (
        <>
          <Bouton id="avancer" label="+ 1 semaine" Icon={FastForward} onClick={() => actions.avancerSemaines(1)} desactive={f.semaine >= F.SEMAINES_MAX} />
          <Bouton id="coupe" label="Ouvrir le fruit" Icon={Scissors} onClick={actions.coupe} on={f.coupe} desactive={!f.graines || f.semaine < 1} />
          <Bouton id="reculer" label="Revenir à la fleur" Icon={History} onClick={() => actions.semaine(0)} desactive={!f.semaine} />
        </>
      )}
      {f.poste === 'essai' && (
        <>
          <Bouton id="recolter" label="Attendre 5 semaines" Icon={ShoppingBasket} onClick={actions.recolter} desactive={!!f.recolte} />
          <Bouton id="refleurir" label="Nouvelles fleurs" Icon={Flower2} onClick={actions.refleurir} desactive={!f.recolte} />
        </>
      )}
      <Separateur />
      <Bouton id="poste-fleur" label="La fleur" Icon={Flower2} onClick={() => actions.poste('fleur')} on={f.poste === 'fleur'} />
      <Bouton id="poste-pollen" label="Le pollen" Icon={Brush} onClick={() => actions.poste('pollen')} on={f.poste === 'pollen'} />
      <Bouton id="poste-tube" label="Tube pollinique" Icon={Sprout} onClick={() => actions.poste('tube')} on={f.poste === 'tube'} />
      <Bouton id="poste-fruit" label="Le fruit" Icon={Leaf} onClick={() => actions.poste('fruit')} on={f.poste === 'fruit'} />
      <Bouton id="poste-essai" label="Lots de fleurs" Icon={FlaskConical} onClick={() => actions.poste('essai')} on={f.poste === 'essai'} />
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
/** Question à choix courts dans le panneau. */
function Question({ texte, options, attribut, prefixe, valeur, juste, onChange }) {
  return (
    <div className="pg-choix" role="group" aria-label={texte}>
      <span className="pg-question">{texte}</span>
      {options.map(([v, l]) => (
        <button key={v} type="button" className={`pg-bouton${valeur === v && !juste ? ' is-faux' : ''}`} {...{ [`data-${attribut}`]: `${prefixe}-${v}` }} onClick={() => onChange(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}
const roleSuivant = (f) => F.PIECES.find((p) => f.roles[p] !== F.ROLE[p]);
const devenirSuivant = (f) => ['ovaire', 'ovule', 'petales'].find((o) => f.devenirs[o] !== F.DEVENIR[o]);

function PanneauFleur({ f, extra, actions }) {
  const o = legende('fleur', extra.choisi);
  const p = F.demontee(f) ? roleSuivant(f) : null;
  const total = F.PIECES.slice(0, 3).reduce((n, x) => n + f.detachees[x], 0);
  return (
    <Panneau
      titre={o ? o.nom : 'Fleur de flamboyant'}
      note={F.rolesJustes(f) ? 'rôles trouvés' : total ? `${total} pièces détachées sur 20` : 'grandeur réelle : environ 11 cm'}
      texte={o ? o.texte : 'Touche les organes pour les reconnaître, puis démonte la fleur de l’extérieur vers l’intérieur.'}
      data-pieces={total}
    >
      {p && <Question texte={`${NOM_PIECE[p]} : quel rôle ?`} options={[['enveloppe', 'Enveloppe'], ['male', 'Mâle'], ['femelle', 'Femelle']]} attribut="role" prefixe={p} valeur={f.roles[p]} onChange={(r) => actions.role(p, r)} />}
    </Panneau>
  );
}
function PanneauPollen({ f }) {
  const d = f.depots.at(-1);
  const t = d && F.typeDepot(d);
  const vus = F.transports(f);
  return (
    <Panneau
      titre={f.pinceau ? `Pinceau chargé : ${NOM_FLEUR[f.pinceau]}` : d ? NOM_TRANSPORT[t] : 'Transporte le pollen'}
      note={`${vus.length} cas sur 3`}
      texte={f.pinceau ? 'Touche maintenant le stigmate, au centre d’une fleur.' : d ? `${d.agent === 'souimanga' ? 'Le souimanga a transporté le pollen de A à B. ' : ''}${TEXTE_TRANSPORT[t]}` : 'Touche les étamines d’une fleur : le pinceau se charge de pollen. Touche ensuite un stigmate.'}
      data-transports={vus.length}
    />
  );
}
function PanneauTube({ f, res, extra, actions }) {
  const l = legende('tube', extra.choisi);
  const texte = l ? l.texte : !f.grains ? 'Dépose des grains sur le stigmate, puis fais passer les heures.' : f.etranger ? 'Ces grains viennent du gombo.' : f.heures < 2 ? 'Les grains se gonflent. Ils vont germer.' : res.fecondes ? 'Chaque tube apporte un gamète mâle à un seul ovule.' : 'Les tubes s’allongent dans le style.';
  return (
    <Panneau titre={l ? l.nom : nomFecondes(res.fecondes)} note={l ? 'pistil géant' : `${f.heures} h · 40 ovules`} texte={texte} data-fecondes={res.fecondes}>
      <div className="rs-curseurs">
        <Curseur id="grains" nom="Grains" valeur={f.grains} min={0} max={F.GRAINS_MAX} texte={f.grains} onChange={actions.grains} />
        <Curseur id="heures" nom="Heures" valeur={f.heures} min={0} max={F.HEURES_MAX} texte={`${f.heures} h`} onChange={actions.heures} />
      </div>
      <Puces attribut="origine" options={[['meme', 'Pollen de flamboyant'], ['autre', 'Pollen de gombo']]} valeur={f.etranger ? 'autre' : 'meme'} onChange={(v) => actions.etranger(v === 'autre')} />
    </Panneau>
  );
}
function PanneauFruit({ f, res, extra, actions }) {
  const l = legende('fruit', extra.choisi);
  const o = f.semaine >= 20 && f.graines ? devenirSuivant(f) : null;
  return (
    <Panneau titre={l ? l.nom : res.stade.nom} note={`semaine ${f.semaine} · ${nomFecondes(f.graines)}`} texte={l ? l.texte : res.stade.texte} data-stade={res.stade.id}>
      <div className="rs-curseurs">
        <Curseur id="semaine" nom="Semaine" valeur={f.semaine} min={0} max={F.SEMAINES_MAX} texte={f.semaine} onChange={actions.semaine} />
      </div>
      {o && <Question texte={`${NOM_ORIGINE[o]} ${o === 'petales' ? ': que deviennent-ils ?' : 'devient…'}`} options={[['fruit', 'le fruit'], ['graine', 'une graine'], ['tombe', o === 'petales' ? 'ils tombent' : 'il tombe']]} attribut="devenir" prefixe={o} valeur={f.devenirs[o]} onChange={(d) => actions.devenir(o, d)} />}
    </Panneau>
  );
}
/** Lecture de la récolte : on ne conclut que si un seul réglage change. */
function lecture(f, res) {
  const [a, b] = f.recolte;
  const d = res.differences;
  if (!d.length) return 'Les deux lots sont identiques : cette expérience ne prouve rien.';
  if (d.length > 1) return `Les lots diffèrent par ${d.map((k) => NOM_REGLAGE[k]).join(' et ')} : on ne peut pas conclure.`;
  return `Seul change ${d[0] === 'castre' ? 'la présence des étamines' : NOM_REGLAGE[d[0]]} : ${a.fruits === b.fruits ? 'il n’a pas changé le résultat.' : 'c’est ce qui explique la différence.'}`;
}
function PanneauEssai({ f, res, extra, actions }) {
  const i = extra.lot ?? 0;
  const l = f.lots[i];
  if (f.recolte)
    return (
      <Panneau titre={`Lot 1 : ${pl(f.recolte[0].fruits, 'fruit')} · Lot 2 : ${pl(f.recolte[1].fruits, 'fruit')}`} note="pour 10 fleurs" texte={lecture(f, res)} data-differences={res.differences.length} />
    );
  return (
    <Panneau titre="Prépare deux lots" note={`${pl(res.differences.length, 'différence')}`} texte={null} data-differences={res.differences.length}>
      <div className="rg-rangee">
        {[0, 1].map((k) => (
          <button key={k} type="button" className={`rg-puce${k === i ? ' rg-puce--on' : ''}`} aria-pressed={k === i} data-lot={k} onClick={() => actions.choisirLot(k)}>
            Lot {k + 1}
          </button>
        ))}
        <select className="fl-apport" aria-label={`Lot ${i + 1} : pollen apporté au pinceau`} data-apport={i} value={l.apport} onChange={(e) => actions.lot(i, { apport: e.target.value })}>
          {[['aucun', 'Pas de pollen apporté'], ['meme', 'Pollen de flamboyant'], ['autre', 'Pollen de gombo']].map(([k, n]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div className="rg-rangee">
        <button type="button" className={`rg-puce${l.castre ? ' rg-puce--on' : ''}`} aria-pressed={l.castre} data-castre={i} onClick={() => actions.lot(i, { castre: !l.castre })}>
          Étamines enlevées
        </button>
        <button type="button" className={`rg-puce${l.sachet ? ' rg-puce--on' : ''}`} aria-pressed={l.sachet} data-sachet={i} onClick={() => actions.lot(i, { sachet: !l.sachet })}>
          Sous un sachet
        </button>
      </div>
    </Panneau>
  );
}
const PANNEAUX = { fleur: PanneauFleur, pollen: PanneauPollen, tube: PanneauTube, fruit: PanneauFruit, essai: PanneauEssai };
function EnCours({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  const P = PANNEAUX[f.poste];
  return <P f={f} res={res} extra={extra} actions={actions} />;
}

/** Fiche de la fleur : nombre de pièces et rôle, à compléter. */
function FicheFleur({ f, actions }) {
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {['Pièces', 'Nombre', 'Rôle'].map((t) => (
            <th key={t} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {F.PIECES.map((p) => (
          <tr key={p} data-ligne={p}>
            <th scope="row">{NOM_PIECE[p]}</th>
            <td>{p === 'pistil' ? (F.demontee(f) ? 1 : '?') : f.detachees[p] === F.NOMBRE[p] ? F.NOMBRE[p] : '?'}</td>
            <td className={f.roles[p] ? (f.roles[p] === F.ROLE[p] ? 'is-juste' : 'is-faux') : ''}>
              <select aria-label={`Rôle : ${NOM_PIECE[p]}`} data-role-fiche={p} value={f.roles[p] ?? ''} onChange={(e) => actions.role(p, e.target.value)}>
                <option value="" disabled>
                  Choisis…
                </option>
                {Object.entries(NOM_ROLE).map(([k, n]) => (
                  <option key={k} value={k}>
                    {n}
                  </option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function MesuresDirectes({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  if (f.poste === 'fleur')
    return (
      <>
        <FicheFleur f={f} actions={actions} />
        <Carte id="organes" Icon={Eye} titre="Organes reconnus" source="touche-les dans la scène" valeur={`${f.vus.length} / ${F.ORGANES.length}`} />
      </>
    );
  if (f.poste === 'pollen') return ['directe', 'croisee', 'etrangere'].map((t) => <Carte key={t} id={t} Icon={Brush} titre={NOM_TRANSPORT[t]} source={TEXTE_TRANSPORT[t]} valeur={f.depots.filter((d) => F.typeDepot(d) === t).length} />);
  if (f.poste === 'tube')
    return (
      <>
        <Carte id="fecondes" Icon={Sprout} titre="Ovules fécondés" source={`sur ${F.OVULES} ovules, après ${f.heures} h`} valeur={res.fecondes} />
        <Carte id="longueur-tube" Icon={Ruler} titre="Tube le plus long" source="mesuré depuis le stigmate" valeur={`${f.grains && !f.etranger ? Math.round(F.longueurTube(Math.max(0, f.grains - 1), f.heures)) : 0} mm`} />
      </>
    );
  if (f.poste === 'fruit')
    return (
      <>
        <Carte id="longueur" Icon={Ruler} titre="Longueur de l’ovaire ou du fruit" source="lis-la sur la règle de la scène" valeur={f.coupe || f.semaine >= 20 ? `${String(Math.round(res.longueur * 10) / 10).replace('.', ',')} cm` : 'à lire'} />
        <Carte id="graines" Icon={Leaf} titre="Graines" source="ovules fécondés de cette fleur" valeur={f.graines} />
      </>
    );
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {['Lot', 'Étamines', 'Sachet', 'Pollen apporté', 'Fruits'].map((t) => (
            <th key={t} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {f.lots.map((l, i) => (
          <tr key={i} data-ligne={i}>
            <th scope="row">{i + 1}</th>
            <td>{l.castre ? 'enlevées' : 'gardées'}</td>
            <td>{l.sachet ? 'oui' : 'non'}</td>
            <td>{NOM_APPORT[l.apport].toLowerCase()}</td>
            <td>{f.recolte ? `${f.recolte[i].fruits} / 10` : '…'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Reglages({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  return (
    <div className="rg">
      {f.poste === 'fleur' && (
        <>
          <p className="rg-label">Écarter les pièces</p>
          <Curseur id="eclat" nom="Écart" valeur={f.eclat} min={0} max={100} pas={5} texte={`${f.eclat} %`} onChange={actions.ecart} />
          <p className="rg-label">Organes à reconnaître</p>
          <div className="rg-rangee">
            {F.ORGANES.map((o) => (
              <button key={o.id} type="button" className={`rg-puce${f.vus.includes(o.id) ? ' rg-puce--on' : ''}`} data-voir={o.id} disabled={o.id === 'ovule' && !f.ouvert} onClick={() => actions.organe(o.id)}>
                {o.nom}
              </button>
            ))}
          </div>
        </>
      )}
      {f.poste === 'pollen' && (
        <>
          <p className="rg-label">Prendre du pollen sur</p>
          <div className="rg-rangee">
            {F.FLEURS.map((x) => (
              <button key={x} type="button" className={`rg-puce${f.pinceau === x ? ' rg-puce--on' : ''}`} data-prendre={x} onClick={() => actions.prendre(x)}>
                {x} · {F.ESPECE[x]}
              </button>
            ))}
          </div>
          <p className="rg-label">Déposer sur le stigmate de</p>
          <div className="rg-rangee">
            {F.FLEURS.map((x) => (
              <button key={x} type="button" className="rg-puce" data-deposer={x} disabled={!f.pinceau} onClick={() => actions.stigmate(x)}>
                {x} · {F.ESPECE[x]}
              </button>
            ))}
          </div>
        </>
      )}
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[f.poste]} />
    </div>
  );
}

const Schema = ({ etat }) => <Schemas f={etat.montage} />;

const kitFleur = {
  moteur: moteurFleur,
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
  schemaTitre: 'Fleur, pollen, pistil, fruit ou lots observés',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : démonte la fleur, pollinise, suis les tubes et compare tes propres lots.',
};

export default kitFleur;
