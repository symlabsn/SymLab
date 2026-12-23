'use client';
// Kit « cycle de la fougère » (SVT 5e, L8) : plante, sore, semis, fécondation dans l'eau, cycle à ranger
// et comparaison spore/graine.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ChevronLeft, ChevronRight, CircleDot, Droplet, Droplets, Eye, FlipVertical2, Leaf, RefreshCw, Ruler, Shuffle, Sprout, Sun, Wind } from 'lucide-react';
import { moteurFougere } from '@/lab-engine/models/fougere/moteur';
import * as F from '@/lab-engine/models/fougere/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { NOM_QUI, legende, longueur, pl } from '../fougere/affichage';
import { OUTILS, creerInteractions } from '../fougere/interactions';
import Vue2D, { Schemas } from '../fougere/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Materiel, Separateur } from './commun';

const Scene3D = dynamic(() => import('../fougere/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la fougère en 3D…</div> });

function Outils({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {f.poste === 'plante' && <Bouton id="retourner" label="Retourner la fronde" Icon={FlipVertical2} onClick={actions.retourner} on={f.retournee} />}
      {f.poste === 'sore' && (
        <>
          <Bouton id="secher" label="Air sec (45 %)" Icon={Sun} onClick={() => actions.air(45)} on={f.air === 45} />
          <Bouton id="humidifier" label="Air humide (95 %)" Icon={Droplets} onClick={() => actions.air(95)} on={f.air === 95} />
          <Bouton id="nouveau-sore" label="Un autre sore" Icon={RefreshCw} onClick={actions.nouveauSore} desactive={f.airMin === 95} />
        </>
      )}
      {f.poste === 'prothalle' && (
        <>
          <Bouton id="etape-avant" label="Étape précédente" Icon={ChevronLeft} onClick={() => actions.etape(-1)} desactive={!f.jour} />
          <Bouton id="etape-suivante" label="Étape suivante" Icon={ChevronRight} onClick={() => actions.etape(1)} desactive={f.jour >= F.JOURS_MAX} />
          <Bouton id="dessous" label="Retourner le prothalle" Icon={FlipVertical2} onClick={actions.dessous} on={f.dessous} desactive={!['coeur', 'mur', 'oeuf'].includes(F.stade(f).id)} />
        </>
      )}
      {f.poste === 'fecondation' && (
        <>
          <Bouton id="goutte" label="Ajouter une goutte" Icon={Droplet} onClick={() => actions.gouttes(f.gouttes + 1)} desactive={f.gouttes >= F.GOUTTES_MAX} />
          <Bouton id="secher-prothalle" label="Retirer l’eau" Icon={Wind} onClick={() => actions.gouttes(0)} desactive={!f.gouttes} />
          {F.mature(f) ? <Bouton id="nouveau-prothalle" label="Autre prothalle" Icon={RefreshCw} onClick={actions.nouveauProthalle} desactive={!F.feconde(f) && !f.gouttes} /> : <Bouton id="murir" label="Aller au jour 60" Icon={ChevronRight} onClick={actions.murir} />}
        </>
      )}
      {f.poste === 'cycle' && <Bouton id="melanger" label="Recommencer" Icon={Shuffle} onClick={actions.melanger} desactive={!f.ordre && !f.erreurs} />}
      <Separateur />
      <Bouton id="poste-plante" label="La fougère" Icon={Leaf} onClick={() => actions.poste('plante')} on={f.poste === 'plante'} />
      <Bouton id="poste-sore" label="Sores et spores" Icon={CircleDot} onClick={() => actions.poste('sore')} on={f.poste === 'sore'} />
      <Bouton id="poste-prothalle" label="Le semis" Icon={Sprout} onClick={() => actions.poste('prothalle')} on={f.poste === 'prothalle'} />
      <Bouton id="poste-fecondation" label="La fécondation" Icon={Droplets} onClick={() => actions.poste('fecondation')} on={f.poste === 'fecondation'} />
      <Bouton id="poste-cycle" label="Le cycle" Icon={RefreshCw} onClick={() => actions.poste('cycle')} on={f.poste === 'cycle'} />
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
const vusDe = (f) => F.STRUCTURES.filter((s) => f.vus.includes(s.id)).length;
function PanneauPlante({ f, extra }) {
  const l = legende('plante', extra.choisi);
  return <Panneau titre={l ? l.nom : f.retournee ? 'Fronde retournée' : 'Fougère et mousse'} note={`${vusDe(f)} structures sur ${F.STRUCTURES.length}`} texte={l ? l.texte : f.retournee ? 'Touche les amas bruns rangés sous les lobes.' : 'Touche les noms pour reconnaître les organes. Cherche une fleur : il n’y en a pas.'} data-vus={vusDe(f)} />;
}
function PanneauSore({ f, res, extra, actions }) {
  const l = legende('sore', extra.choisi);
  return (
    <Panneau titre={l ? l.nom : pl(res.spores, 'spore').replace('spores', 'spores libérées').replace(/spore$/, 'spore libérée')} note={`${res.ouverts} sporanges ouverts sur ${F.SPORANGES}`} texte={l ? l.texte : f.air < f.airMin + 1 ? 'Baisse l’humidité de l’air et observe les sporanges.' : 'Un sporange ouvert le reste, même si l’air redevient humide.'} data-spores={res.spores}>
      <div className="rs-curseurs">
        <Curseur id="air" nom="Air" valeur={f.air} min={20} max={100} texte={`${f.air} % d’eau`} onChange={actions.air} />
      </div>
    </Panneau>
  );
}
function PanneauProthalle({ f, res, extra, actions }) {
  const l = legende('prothalle', extra.choisi);
  const t = res.fougere > 0 ? `fougère : ${longueur(res.fougere)}` : `largeur : ${longueur(res.prothalle)}`;
  return (
    <Panneau titre={l ? l.nom : res.stade.nom} note={`jour ${f.jour} · ${t}`} texte={l ? l.texte : res.stade.texte} data-stade={res.stade.id}>
      <div className="rs-curseurs">
        <Curseur id="jour" nom="Jour" valeur={f.jour} min={0} max={F.JOURS_MAX} texte={f.jour} onChange={actions.jour} />
        <Curseur id="sol" nom="Sol" valeur={f.sol} min={0} max={100} pas={5} texte={`${f.sol} % d’eau`} onChange={actions.sol} />
      </div>
    </Panneau>
  );
}
function PanneauFecondation({ f, res, extra, actions }) {
  const l = legende('fecondation', extra.choisi);
  const texte = l ? l.texte : !res.mature ? 'Les organes ne sont pas mûrs. Laisse d’abord grandir le prothalle jusqu’au jour 60.' : res.feconde ? 'Un gamète mâle s’est uni au gamète femelle. Retourne au poste « Le semis » pour voir la suite.' : f.gouttes === 1 ? 'Les gamètes mâles nagent dans la goutte, mais elle n’atteint pas l’organe femelle.' : 'Sans eau, rien ne bouge. Ajoute des gouttes.';
  return (
    <Panneau titre={l ? l.nom : res.feconde ? 'Cellule-œuf formée' : 'Pas de fécondation'} note={pl(f.gouttes, 'goutte')} texte={texte} data-feconde={res.feconde ? 'oui' : 'non'}>
      <div className="rs-curseurs">
        <Curseur id="gouttes" nom="Eau" valeur={f.gouttes} min={0} max={F.GOUTTES_MAX} texte={pl(f.gouttes, 'goutte')} onChange={actions.gouttes} />
      </div>
    </Panneau>
  );
}
const cases = F.LIGNES.flatMap((l) => ['spore', 'graine'].map((q) => [l, q]));
function PanneauCycle({ f, actions }) {
  const complet = F.cycleComplet(f);
  const suite = complet ? cases.find(([l, q]) => f.tableau[`${l}-${q}`] !== F.COMPARAISON[l][q]) : null;
  if (!complet) return <Panneau titre={f.ordre ? `${f.ordre} étape${f.ordre > 1 ? 's' : ''} sur ${F.CYCLE.length}` : 'Range le cycle'} note={pl(f.erreurs, 'erreur')} texte={f.ordre ? F.CYCLE[f.ordre - 1].nom + '. Et ensuite ?' : 'Touche les maquettes dans l’ordre, en partant de la fougère adulte et de ses sores.'} data-ordre={f.ordre} />;
  if (!suite) return <Panneau titre="Cycle complet" note="tableau juste" texte="La spore est une cellule sans réserves. La graine contient un embryon et des réserves." data-ordre={f.ordre} />;
  const [l, q] = suite;
  const c = F.COMPARAISON[l];
  return (
    <Panneau titre="Spore ou graine ?" note={NOM_QUI[q]} texte={null} data-ordre={f.ordre}>
      <div className="pg-choix" role="group" aria-label={`${NOM_QUI[q]} : ${c.question}`}>
        <span className="pg-question">{`${c.question}…`}</span>
        {c.options.map((o, v) => (
          <button key={o} type="button" className={`pg-bouton${f.tableau[`${l}-${q}`] === v ? ' is-faux' : ''}`} data-compare={`${l}-${q}-${v}`} onClick={() => actions.tableau(l, q, v)}>
            {o}
          </button>
        ))}
      </div>
    </Panneau>
  );
}
const PANNEAUX = { plante: PanneauPlante, sore: PanneauSore, prothalle: PanneauProthalle, fecondation: PanneauFecondation, cycle: PanneauCycle };
function EnCours({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  const P = PANNEAUX[f.poste];
  return <P f={f} res={res} extra={extra} actions={actions} />;
}

/** Tableau « spore ou graine », à compléter. */
function TableauSpore({ f, actions }) {
  return (
    <table className="qs-table rs-fiche">
      <thead>
        <tr>
          {['', 'Spore', 'Graine'].map((t, i) => (
            <th key={i} scope="col">
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {F.LIGNES.map((l) => (
          <tr key={l} data-ligne={l}>
            <th scope="row">{F.COMPARAISON[l].question}</th>
            {['spore', 'graine'].map((q) => {
              const v = f.tableau[`${l}-${q}`];
              return (
                <td key={q} className={v === undefined ? '' : v === F.COMPARAISON[l][q] ? 'is-juste' : 'is-faux'}>
                  <select aria-label={`${NOM_QUI[q]} : ${F.COMPARAISON[l].question}`} data-tableau={`${l}-${q}`} value={v ?? ''} onChange={(e) => actions.tableau(l, q, Number(e.target.value))}>
                    <option value="" disabled>
                      Choisis…
                    </option>
                    {F.COMPARAISON[l].options.map((o, i) => (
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
function MesuresDirectes({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  if (f.poste === 'plante') return <Carte id="structures" Icon={Eye} titre="Structures reconnues" source="touche leurs noms dans la scène" valeur={`${vusDe(f)} / ${F.STRUCTURES.length}`} />;
  if (f.poste === 'sore')
    return (
      <>
        <Carte id="ouverts" Icon={CircleDot} titre="Sporanges ouverts" source={`sur ${F.SPORANGES} dans ce sore`} valeur={res.ouverts} />
        <Carte id="spores" Icon={Wind} titre="Spores libérées" source={`${F.SPORES_PAR_SPORANGE} spores par sporange`} valeur={res.spores.toLocaleString('fr-FR')} />
      </>
    );
  if (f.poste === 'prothalle')
    return (
      <>
        <Carte id="prothalle" Icon={Ruler} titre="Largeur du prothalle" source={`jour ${f.jour}, sol humide à ${f.sol} %`} valeur={longueur(res.prothalle)} />
        <Carte id="fougere" Icon={Sprout} titre="Hauteur de la jeune fougère" source={f.fecondeLe === null ? 'il faut d’abord une fécondation' : `fécondation au jour ${Math.round(f.fecondeLe / F.vitesse(f.sol))}`} valeur={longueur(res.fougere)} />
      </>
    );
  if (f.poste === 'fecondation') return <Carte id="eau" Icon={Droplets} titre="Fécondation" source={pl(f.gouttes, 'goutte') + ' d’eau sous le prothalle'} valeur={res.feconde ? 'oui' : 'non'} />;
  return <TableauSpore f={f} actions={actions} />;
}

function Reglages({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const liste = f.poste === 'plante' ? F.STRUCTURES : f.poste === 'fecondation' ? F.ORGANES : [];
  return (
    <div className="rg">
      {liste.length > 0 && (
        <>
          <p className="rg-label">Structures à reconnaître</p>
          <div className="rg-rangee">
            {liste.map((o) => (
              <button key={o.id} type="button" className={`rg-puce${f.vus.includes(o.id) ? ' rg-puce--on' : ''}`} data-voir={o.id} disabled={!F.visible(f, o.id)} onClick={() => actions.legende(o.id)}>
                {o.nom}
              </button>
            ))}
          </div>
        </>
      )}
      {f.poste === 'cycle' && (
        <>
          <p className="rg-label">Spore ou graine</p>
          <TableauSpore f={f} actions={actions} />
        </>
      )}
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[f.poste]} />
    </div>
  );
}

const Schema = ({ etat }) => <Schemas f={etat.montage} />;

const kitFougere = {
  moteur: moteurFougere,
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
  schemaTitre: 'Fougère, sore, semis, fécondation ou cycle observés',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : disperse des spores, fais pousser un prothalle et cherche ce qui empêche la fougère de se reproduire.',
};

export default kitFougere;
