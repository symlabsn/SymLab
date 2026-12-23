'use client';
// Kit « origine des roches sédimentaires » (SVT 5e, L11) : rivière, grains, bassin, cinq roches.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ArrowDownToLine, Droplet, Droplets, Film, FlaskConical, Gem, Layers, PenLine, RotateCcw, Search, Shell, Square, Sun, Table2, Trash2, Undo2, Waves, Wind } from 'lucide-react';
import { moteurSediments } from '@/lab-engine/models/sediments/moteur';
import * as S from '@/lab-engine/models/sediments/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { resultatTest } from '@/lib/svt/roches';
import { etapeEnfouissement, fr, legende, legendesVisibles, nomOrigine, nomZoneDe, vitesseTexte } from '../sediments/affichage';
import { OUTILS, creerInteractions } from '../sediments/interactions';
import Vue2D, { Schemas } from '../sediments/Vue2D';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Curseur, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../sediments/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la rivière et du bassin en 3D…</div> });
const POSTES = [
  ['voyage', 'La rivière', Waves],
  ['grains', 'Les grains', Gem],
  ['bassin', 'Le bassin', Layers],
  ['roches', 'Les roches', Search],
];
const DEPOTS = { galets: Waves, sable: Droplets, argile: Droplet, coquilles: Shell, sel: Sun };
const TESTS = { loupe: ['Loupe', Search], acide: ['Acide dilué', FlaskConical], acier: ['Pointe en acier', PenLine], eau: ['Goutte d’eau', Droplet] };

function Outils({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const extra = useStore(store, (x) => x.extra ?? {});
  const film = !!extra.film;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {s.poste === 'voyage' && (
        <>
          <Bouton id="lacher" label="Lâcher les grains" Icon={ArrowDownToLine} onClick={actions.lacher} on={s.lache} />
          <Bouton id="depart" label="Réglages de départ" Icon={RotateCcw} onClick={actions.commeDepart} />
        </>
      )}
      {s.poste === 'grains' && (
        <>
          <Bouton id="agent-eau" label="Dans l’eau" Icon={Waves} onClick={() => actions.agent('eau')} on={s.agent === 'eau'} />
          <Bouton id="agent-vent" label="Avec le vent" Icon={Wind} onClick={() => actions.agent('vent')} on={s.agent === 'vent'} />
        </>
      )}
      {s.poste === 'bassin' && (
        <>
          {S.COUCHES.map((c) => (
            <Bouton key={c.id} id={`depot-${c.id}`} label={c.situation} Icon={DEPOTS[c.id]} onClick={() => actions.deposer(c.id)} desactive={s.enfoui > 0 || s.pile.length >= S.COUCHES_MAX} />
          ))}
          <Bouton id="retirer" label="Enlever la dernière" Icon={Undo2} onClick={actions.retirer} desactive={!s.pile.length || s.enfoui > 0} />
          <Bouton id="vider" label="Vider le bassin" Icon={Trash2} onClick={actions.vider} desactive={!s.pile.length} />
        </>
      )}
      {s.poste === 'roches' && S.TESTS.map((t) => <Bouton key={t} id={`test-${t}`} label={TESTS[t][0]} Icon={TESTS[t][1]} onClick={() => actions.test(t)} on={!!extra.joue && s.test === t} />)}
      {(s.poste === 'grains' || s.poste === 'bassin') && <Bouton id="film" label={film ? 'Arrêter le film' : s.poste === 'bassin' ? 'Enfouir en accéléré' : 'Film accéléré'} Icon={film ? Square : Film} onClick={actions.film} on={film} />}
      {s.poste === 'roches' && <Bouton id="tableau" label="Trouver les origines" Icon={Table2} onClick={actions.ouvrirTableau} on={!!extra.tableau} />}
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
      {children}
    </div>
  );
}
function Choix({ question, options, reponse, faux, attribut, onChoix }) {
  return (
    <div className="pg-choix" role="group" aria-label={question}>
      <span className="pg-question">{question}</span>
      {options.map(([v, nom]) => (
        <button key={v} type="button" className={`pg-bouton${reponse === v && faux ? ' is-faux' : ''}`} data-compare={`${attribut}-${v}`} onClick={() => onChoix(v)}>
          {nom}
        </button>
      ))}
    </div>
  );
}
function PanneauVoyage({ s, res, actions }) {
  const g = S.GRAINS.find((x) => x.id === s.suivi);
  const d = res.depots[g.id];
  return (
    <Panneau
      titre={s.lache ? `${g.nom} : ${nomZoneDe(d.s)}` : 'Rivière prête'}
      note={s.lache ? g.taille : 'aucun grain lâché'}
      texte={s.lache ? `Ces grains tombent quand l’eau passe sous ${vitesseTexte(g.seuil)}.` : 'Règle le débit et la pente, puis lâche les grains depuis la montagne.'}
      data-zone={s.lache ? d.zone : ''}
    >
      <div className="rs-curseurs">
        <Curseur id="debit" nom="Débit" valeur={s.debit} min={S.BORNES.debit[0]} max={S.BORNES.debit[1]} pas={10} texte={`${s.debit} m³/s`} onChange={(debit) => actions.riviere({ debit })} />
        <Curseur id="pente" nom="Pente" valeur={s.pente} min={S.BORNES.pente[0]} max={S.BORNES.pente[1]} pas={0.1} texte={`${fr(s.pente)} %`} onChange={(pente) => actions.riviere({ pente })} />
      </div>
    </Panneau>
  );
}
function PanneauGrains({ s, res, extra, actions }) {
  const q = S.SABLES.find((x) => x.id === extra.sable);
  if (q) {
    const r = s.sables[q.id];
    const juste = r === q.reponse;
    return (
      <Panneau titre={juste ? q.nom : `Sable ${q.numero}`} note={juste ? S.TYPES_GRAIN[r].nom.toLowerCase() : 'à reconnaître'} texte={juste ? S.TYPES_GRAIN[r].texte : null} data-sable={juste ? 'juste' : 'a-nommer'}>
        {!juste && <Choix question="Ses grains sont…" options={S.REPONSES_SABLE.map((t) => [t, S.TYPES_GRAIN[t].nom.toLowerCase()])} reponse={r} faux={!juste} attribut="grain" onChoix={(t) => actions.nommer(q.id, t)} />}
      </Panneau>
    );
  }
  const t = S.TYPES_GRAIN[res.type];
  return (
    <Panneau titre={`Grain ${t.nom.toLowerCase()}`} note={`${s.km.toLocaleString('fr-FR')} km ${s.agent === 'eau' ? 'dans l’eau' : 'avec le vent'}`} texte={t.texte} data-type={res.type}>
      <div className="rs-curseurs">
        <Curseur id="km" nom="Trajet" valeur={s.km} min={0} max={S.DISTANCE_MAX} pas={10} texte={`${s.km} km`} onChange={actions.km} />
      </div>
    </Panneau>
  );
}
function PanneauBassin({ s, res, l, actions }) {
  const h = res.strates.at(-1)?.a ?? 0;
  return (
    <Panneau
      titre={l ? l.nom : s.pile.length ? `${s.pile.length} couche${s.pile.length > 1 ? 's' : ''}, ${fr(h)} m` : 'Bassin vide'}
      note={l ? `${fr(l.epaisseur)} m d’épaisseur` : s.enfoui ? `sous ${s.enfoui.toLocaleString('fr-FR')} m` : 'au fond de l’eau'}
      texte={l ? l.texte : s.pile.length ? etapeEnfouissement(s.enfoui) : 'Choisis une situation : chaque dépôt recouvre le précédent.'}
      data-couches={s.pile.length}
      data-roche={res.roche}
    >
      <div className="rs-curseurs">
        <Curseur id="enfoui" nom="Profondeur" valeur={s.enfoui} min={0} max={S.ENFOUISSEMENT_MAX} pas={100} texte={`${s.enfoui.toLocaleString('fr-FR')} m`} onChange={actions.enfouir} />
      </div>
    </Panneau>
  );
}
function PanneauRoches({ s, extra, actions }) {
  if (extra.tableau) {
    const r = S.ROCHES.find((x) => s.origines[x.id] !== x.origine);
    if (!r) return <Panneau titre="Origines" note="toutes justes" texte="Grès et argile : débris d’autres roches. Calcaire coquillier et craie : restes d’êtres vivants. Sel gemme : substance dissoute, déposée quand l’eau s’évapore." data-tableau="juste" />;
    return (
      <Panneau titre={r.nom} note={`roche ${S.ROCHES.indexOf(r) + 1} sur 5`} data-tableau={r.id}>
        <Choix question="Elle vient…" options={S.ORIGINES.map((o) => [o.id, o.texte])} reponse={s.origines[r.id]} faux attribut={`origine-${r.id}`} onChoix={(o) => actions.dire(r.id, o)} />
      </Panneau>
    );
  }
  const q = S.roche(s.roche);
  const t = extra.joue ? resultatTest(s.roche, s.test) : null;
  // À la loupe, l'origine reste à trouver : on ne montre que l'observation.
  return <Panneau titre={q.nom} note={t ? TESTS[s.test][0].toLowerCase() : `${S.testsDe(s, s.roche).length} test(s) sur 4`} texte={t ? `${t.observation}${s.test === 'loupe' || s.test === 'eau' ? '' : ` ${t.interpretation}`}` : 'Choisis un test : loupe, acide dilué, pointe en acier ou goutte d’eau.'} data-tests={s.faits.length} />;
}
const PANNEAUX = { voyage: PanneauVoyage, grains: PanneauGrains, bassin: PanneauBassin, roches: PanneauRoches };
function EnCours({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const P = PANNEAUX[s.poste];
  return <P s={s} res={res} extra={extra} l={extra.choisi ? legende(s, res, extra.choisi) : null} actions={actions} />;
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
  if (s.poste === 'voyage')
    return (
      <>
        <Tableau colonnes={['Zone', 'Vitesse de l’eau']} lignes={S.ZONES.map((z, i) => [z.id, z.nom, vitesseTexte(res.vitesses[i])])} />
        <Tableau colonnes={['Grains', 'Se déposent sous', 'Lieu']} lignes={S.GRAINS.map((g) => [g.id, g.nom, vitesseTexte(g.seuil), s.lache ? nomZoneDe(res.depots[g.id].s) : '…'])} />
      </>
    );
  if (s.poste === 'grains') return <Tableau colonnes={['Grain suivi', 'Trajet', 'Aspect']} lignes={[['grain', s.agent === 'eau' ? 'dans l’eau' : 'avec le vent', `${s.km} km`, S.TYPES_GRAIN[res.type].nom]]} />;
  if (s.poste === 'bassin')
    return s.pile.length ? (
      <Tableau colonnes={['Du sommet à la base', 'Épaisseur (m)', 'Origine']} lignes={[...legendesVisibles(s, res)].reverse().map((l) => [l.id, l.nom, fr(l.epaisseur), nomOrigine(l.origine)])} />
    ) : (
      <p className="rg-note">Le bassin est encore vide.</p>
    );
  return <Tableau colonnes={['Roche', 'Tests faits', 'Bulles avec l’acide']} lignes={S.ROCHES.map((r) => [r.id, r.nom, `${S.testsDe(s, r.id).length} / 4`, s.faits.includes(`${r.id}-acide`) ? (resultatTest(r.id, 'acide').observation.startsWith('Eff') ? 'oui' : 'non') : '…'])} />;
}
function Reglages({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const sel = useStore(store, (x) => x.selection);
  const extra = useStore(store, (x) => x.extra ?? {});
  const res = useStore(store, (x) => x.resultat);
  return (
    <div className="rg">
      {s.poste === 'voyage' && (
        <>
          <p className="rg-label">Grains à suivre</p>
          <Puces attribut="suivre" options={S.GRAINS.map((g) => [g.id, g.nom])} valeur={s.suivi} onChange={actions.suivre} />
        </>
      )}
      {s.poste === 'grains' && (
        <>
          <p className="rg-label">Sable sous la loupe</p>
          <Puces attribut="sable-choisi" options={S.SABLES.map((q) => [q.id, `Sable ${q.numero}`])} valeur={extra.sable ?? ''} onChange={actions.sable} />
        </>
      )}
      {s.poste === 'bassin' && s.pile.length > 0 && (
        <>
          <p className="rg-label">Couches à observer, du sommet à la base</p>
          <div className="rg-rangee">
            {[...legendesVisibles(s, res)].reverse().map((h) => (
              <button key={h.id} type="button" className={`rg-puce${extra.choisi === h.id ? ' rg-puce--on' : ''}`} data-voir={h.id} onClick={() => actions.legende(h.id)}>
                {h.nom}
              </button>
            ))}
          </div>
        </>
      )}
      {s.poste === 'roches' && (
        <>
          <p className="rg-label">Roche examinée</p>
          <Puces attribut="roche-choisie" options={S.ROCHES.map((r) => [r.id, r.nom])} valeur={s.roche} onChange={actions.roche} />
        </>
      )}
      <p className="rg-label">Bilan : origine des roches</p>
      <table className="qs-table rs-fiche">
        <tbody>
          {S.ROCHES.map((r) => {
            const v = s.origines[r.id];
            return (
              <tr key={r.id} data-ligne={r.id}>
                <th scope="row">{r.nom}</th>
                <td className={!v ? '' : v === r.origine ? 'is-juste' : 'is-faux'}>
                  <select aria-label={`Origine : ${r.nom}`} data-tableau={r.id} value={v ?? ''} onChange={(e) => actions.dire(r.id, e.target.value)}>
                    <option value="" disabled>
                      Choisis…
                    </option>
                    {S.ORIGINES.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.nom}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Presentation type={sel && equipement(sel) ? sel : OUTILS[s.poste]} />
    </div>
  );
}
const Schema = ({ etat }) => <Schemas s={etat.montage} res={etat.resultat} />;

const kitSediments = {
  moteur: moteurSediments,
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
  schemaTitre: 'Rivière, grain, bassin ou roche observée',
  apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${x.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : invente l’histoire d’un bassin, puis demande à un camarade de la raconter à partir de la coupe.',
};
export default kitSediments;
