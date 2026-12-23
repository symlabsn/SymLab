'use client';
// Kit « quartier et santé » (SVT 6e, L9 à L11) : trois stations (quartier, chaîne de transmission,
// observation de près), mesures installées lieu par lieu, temps qui passe, malades comptés, chaîne
// à couper et cycle à remettre dans l'ordre.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ArrowRight, CalendarPlus, Droplets, Filter, Flame, FlaskConical, Link2, Microscope, Moon, Pause, Play, RotateCcw, Shield, ShieldCheck, Sun, Thermometer, Umbrella, Users } from 'lucide-react';
import { moteurQuartier } from '@/lab-engine/models/quartier/moteur';
import * as A from '@/lab-engine/models/quartier/atelier';
import { BARRIERES, ETAPES, ORGANES, PARTIES_ANOPHELE, cartes } from '@/lab-engine/models/quartier/chaine';
import { DUREE, MESURES, NOM_MALADES, PAS, complete } from '@/lab-engine/models/quartier/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../quartier/Vue2D';
import Observation from '../quartier/Observation';
import { STATIONS, creerInteractions } from '../quartier/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../quartier/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du quartier en 3D…</div> });
export const MATERIEL_QUARTIER = {
  paludisme: ['quartier', 'moustiquaire', 'gite-larvaire', 'anophele-geant', 'loupe-sang'],
  ascaridiase: ['quartier', 'latrine', 'savon', 'ascaris', 'oeuf-ascaris', 'corps-transparent'],
  cholera: ['quartier', 'puits', 'latrine', 'savon', 'vibrion-geant', 'filtre-eau', 'eau-javel', 'microscope-eau'],
};
const NOM_STATION = {
  paludisme: { quartier: ['Quartier', Users], chaine: ['Chaîne', Link2], atelier: ['Eau stagnante', Droplets] },
  ascaridiase: { quartier: ['Quartier', Users], chaine: ['Chaîne', Link2], atelier: ['Dans le sol', Microscope] },
  cholera: { quartier: ['Quartier', Users], chaine: ['Chaîne', Link2], atelier: ['Eau à traiter', Droplets] },
};

const useStation = (store) => useStore(store, (s) => s.extra?.station ?? 'quartier');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  const maladie = useStore(store, (s) => s.montage.maladie);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL_QUARTIER[maladie].map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone qs-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const station = useStation(store);
  const { maladie, atelier } = q;
  const pas = PAS[maladie];
  const b = (id, label, Icon, onClick, { on = false, off = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={off} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const fini = q.jour >= DUREE[maladie];
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le quartier">
      {STATIONS[maladie].length > 1 && (
        <>
          {STATIONS[maladie].map((s) => b(`station-${s}`, ...NOM_STATION[maladie][s], () => actions.allerA(s), { on: station === s }))}
          <span className="am-separateur" aria-hidden="true" />
        </>
      )}
      {station === 'quartier' && (
        <>
          {b('jour', '+1 jour', CalendarPlus, () => actions.avancer(1), { off: fini })}
          {b('pas', pas === 7 ? '+1 semaine' : `+${pas} jours`, CalendarPlus, () => actions.avancer(pas), { off: fini })}
          {b('recommencer', 'Recommencer', RotateCcw, () => actions.recommencer())}
          {maladie === 'paludisme' && b('nuit', extra.nuit ? 'Jour' : 'Nuit', extra.nuit ? Sun : Moon, () => actions.basculerNuit(), { on: Boolean(extra.nuit) })}
        </>
      )}
      {station === 'chaine' && b('etape', 'Étape suivante', ArrowRight, () => actions.etapeSuivante())}
      {station === 'chaine' && BARRIERES[maladie].map((x) => b(`barriere-${x.id}`, x.nom, q.chaine.barrieres.includes(x.id) ? ShieldCheck : Shield, () => actions.basculerBarriere(x.id), { on: q.chaine.barrieres.includes(x.id) }))}
      {station === 'atelier' && atelier.type === 'gite' && (
        <>
          {b('gite-jour', '+1 jour', CalendarPlus, () => actions.avancerGite(1), { off: atelier.jour >= A.JOURS_GITE })}
          {b('gite-couvrir', 'Couvrir', Umbrella, () => actions.agirGite('couverte'), { on: atelier.eau === 'couverte', off: atelier.eau !== 'libre' })}
          {b('gite-vider', 'Vider', Droplets, () => actions.agirGite('videe'), { on: atelier.eau === 'videe', off: atelier.eau === 'videe' })}
          {b('gite-recommencer', 'Recommencer', RotateCcw, () => actions.recommencerGite())}
        </>
      )}
      {station === 'atelier' && atelier.type === 'sol' && (
        <>
          {b('sol-jour', '+1 jour', CalendarPlus, () => actions.avancerSol(1), { off: atelier.jour >= A.JOURS_SOL })}
          {b('sol-semaine', '+1 semaine', CalendarPlus, () => actions.avancerSol(7), { off: atelier.jour >= A.JOURS_SOL })}
          {b('sol-recommencer', 'Nouvel œuf', RotateCcw, () => actions.recommencerSol())}
          {b('sol-humide', atelier.humide ? 'Humide' : 'Sec', Droplets, () => actions.reglerSol('humide'), { on: atelier.humide, off: atelier.jour > 0 })}
          {b('sol-chaud', atelier.chaud ? 'Chaud' : 'Frais', Thermometer, () => actions.reglerSol('chaud'), { on: atelier.chaud, off: atelier.jour > 0 })}
          {b('sol-ombre', atelier.ombre ? 'Ombre' : 'Soleil', atelier.ombre ? Umbrella : Sun, () => actions.reglerSol('ombre'), { on: atelier.ombre, off: atelier.jour > 0 })}
        </>
      )}
      {station === 'atelier' && atelier.type === 'eau' && (
        <>
          {Object.entries(A.SOURCES_EAU).map(([k, x]) => b(`source-${k}`, x.court[0].toUpperCase() + x.court.slice(1), Droplets, () => actions.choisirSource(k), { on: atelier.source === k }))}
          <span className="am-separateur" aria-hidden="true" />
          {Object.entries(A.TRAITEMENTS).map(([k, x]) => b(`eau-${k}`, x.geste, { filtre: Filter, javel: FlaskConical, ebullition: Flame }[k], () => actions.traiterEau(k), { on: atelier.traitements.includes(k), off: atelier.traitements.includes(k) }))}
          {b('eau-examiner', 'Microscope', Microscope, () => actions.examinerEau(null), { off: atelier.vu })}
        </>
      )}
    </div>
  );
}

const PHASES = {
  paludisme: [[0, 'début'], [14, 'nouveaux cas'], [35, 'installation']],
  ascaridiase: [[0, 'œufs déposés'], [21, 'œufs mûrs'], [49, 'réinfestation']],
  cholera: [[0, 'premiers cas'], [5, 'propagation'], [17, 'fin de vague']],
};
const phasesSol = (s) => {
  const d = A.dureeMaturation(s);
  if (d === Infinity) return [[0, 'l’œuf ne mûrit pas']];
  return [[0, 'cellule'], [0.35 * d, 'division'], [0.7 * d, 'larve'], ...(d < A.JOURS_SOL ? [[d, 'œuf mûr']] : [])];
};
/** Ligne du temps : quartier, ou stades du moustique dans le seau ; lecture continue. */
function LigneDuTemps({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => Boolean(s.extra?.lecture));
  const station = useStation(store);
  if (station === 'chaine') {
    const l = ETAPES[q.maladie];
    return (
      <div className="lb-fil cu-frise" data-etape={q.chaine.etape + 1}>
        <div className="cu-frise-piste qs-etapes" role="group" aria-label={`Étape ${q.chaine.etape + 1} sur ${l.length}`}>
          {l.map((e, k) => (
            <button key={e.id} type="button" title={e.titre} aria-current={k === q.chaine.etape ? 'step' : undefined} className={`cu-stade${q.chaine.vues.includes(e.id) ? ' is-passe' : ''}${k === q.chaine.etape ? ' is-ici' : ''}`} style={{ left: `${(k / l.length) * 100}%`, width: `${100 / l.length}%` }} onClick={() => actions.allerEtape(k)}>
              {k + 1}
            </button>
          ))}
        </div>
        <strong className="cu-frise-texte">
          Étape {q.chaine.etape + 1}
          <small>{l[q.chaine.etape].titre}</small>
        </strong>
      </div>
    );
  }
  const type = station === 'atelier' ? q.atelier.type : 'quartier';
  if (type === 'eau')
    return (
      <div className="lb-fil cu-frise">
        <strong className="cu-frise-texte qs-eau">
          {A.nomEau(q.atelier)}
          <small>{q.atelier.vu ? (A.qualiteEau(q.atelier).vibrions ? 'vibrions vivants : non potable' : 'aucun vibrion vivant') : 'pas encore regardée au microscope'}</small>
        </strong>
      </div>
    );
  const jour = type === 'quartier' ? q.jour : q.atelier.jour;
  const max = { gite: A.JOURS_GITE, sol: A.JOURS_SOL, quartier: DUREE[q.maladie] }[type];
  const phases = type === 'gite' ? A.STADES_MOUSTIQUE.map((s) => [s.debut, s.nom]) : type === 'sol' ? phasesSol(q.atelier) : PHASES[q.maladie];
  const pos = (j) => `${(j / max) * 100}%`;
  return (
    <div className="lb-fil cu-frise" data-jour={jour}>
      <button type="button" className="lb-btn lb-btn--clair" data-geste="lancer" onClick={() => actions.lancer()} disabled={jour >= max && !lecture} aria-label={lecture ? 'Pause' : 'Faire passer les jours'}>
        {lecture ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
      <div className="cu-frise-piste" role="img" aria-label={`Jour ${jour} sur ${max}`}>
        {phases.map(([de, nom], i) => (
          <span key={nom} title={nom} className={`cu-stade${jour >= de && jour > 0 ? ' is-passe' : ''}`} style={{ left: pos(de), width: pos((phases[i + 1]?.[0] ?? max) - de) }}>
            {nom}
          </span>
        ))}
        <span className="cu-curseur" style={{ left: pos(jour) }} />
      </div>
      <strong className="cu-frise-texte">
        Jour {jour}
        <small>{{ gite: 'seau d’eau oublié', sol: 'œuf dans le sol', quartier: 'quartier' }[type]}</small>
      </strong>
    </div>
  );
}

const carte = (id, titre, source, valeur, Icon = Users) => (
  <div className="md-carte" data-mesure={id} key={id}>
    <span className="md-icone" aria-hidden="true">
      <Icon size={18} />
    </span>
    <div className="md-texte">
      <span className="md-titre">{titre}</span>
      <span className="md-source">{source}</span>
    </div>
    <output className="md-valeur" aria-live="polite">
      {valeur}
    </output>
  </div>
);
function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const q = useStore(store, (s) => s.montage);
  const station = useStation(store);
  if (station === 'chaine')
    return (
      <>
        {carte('etape', 'Étape', ETAPES[q.maladie][q.chaine.etape].titre, `${q.chaine.etape + 1}/${ETAPES[q.maladie].length}`, Link2)}
        {carte('barrieres', 'Barrières essayées', 'elles ont arrêté la chaîne', `${q.chaine.arrets.length}/${BARRIERES[q.maladie].length}`, ShieldCheck)}
      </>
    );
  if (station === 'atelier' && q.atelier.type === 'gite') {
    const p = A.peuplement(q.atelier);
    return (
      <>
        {carte('gite-jour', 'Durée', 'depuis la ponte', `jour ${q.atelier.jour}`, CalendarPlus)}
        {A.STADES_MOUSTIQUE.map((s) => carte(`gite-${s.id}`, s.nom[0].toUpperCase() + s.nom.slice(1), s.id === 'adulte' ? (p.prisonniers ? 'enfermés sous le couvercle' : 'envolés hors du seau') : 'dans le seau', String(s.id === 'adulte' && p.prisonniers ? p.prisonniers : p[s.id]), Droplets))}
      </>
    );
  }
  if (station === 'atelier' && q.atelier.type === 'sol') {
    const s = q.atelier;
    return (
      <>
        {carte('sol-jour', 'Durée', 'depuis que l’œuf est dans le sol', `jour ${s.jour}`, CalendarPlus)}
        {carte('sol-maturation', 'Maturation', A.stadeOeuf(A.maturation(s)), `${Math.round(A.maturation(s) * 100)} %`, Droplets)}
        {carte('sol-infestant', 'Œuf infestant ?', 'peut-il donner un ver si on l’avale ?', A.maturation(s) >= 1 ? 'oui' : 'non', ShieldCheck)}
      </>
    );
  }
  if (station === 'atelier' && q.atelier.type === 'eau') {
    const x = A.qualiteEau(q.atelier);
    return (
      <>
        {carte('eau-aspect', 'Aspect', 'à l’œil nu', x.claire ? 'claire' : 'trouble', Droplets)}
        {carte('eau-vibrions', 'Vibrions vivants', 'dans le champ du microscope', q.atelier.vu ? String(x.vibrions) : '?', Microscope)}
        {carte('eau-essais', 'Échantillons regardés', 'notés dans « Réglages »', String(q.atelier.essais.length), ShieldCheck)}
      </>
    );
  }
  return (
    <>
      {carte('jour', 'Durée', 'depuis le début de l’observation', `jour ${r.jour}`, CalendarPlus)}
      {carte('malades', 'Aujourd’hui', NOM_MALADES[q.maladie], String(r.malades))}
      {carte('cas', 'Cas depuis le début', 'sur 60 habitants', String(r.cas))}
      <p className="gd-note">
        <span className="qs-pastille" style={{ background: '#e2572b' }} /> {q.maladie === 'ascaridiase' ? 'porte des vers' : 'malade'} <span className="qs-pastille" style={{ background: '#2f9e5b' }} /> guéri · sans repère : sain
      </p>
    </>
  );
}

function ReglagesQuartier({ q, extra, actions }) {
  return (
    <>
      <p className="gd-note">{q.jour > 0 ? 'Observation lancée : mesures verrouillées jusqu’à « Recommencer ».' : 'Installe une mesure partout avec la case, ou lieu par lieu avec « Poser », en touchant le quartier.'}</p>
      {MESURES[q.maladie].map((m) => {
        const n = q.poses[m.id].length;
        return (
          <div key={m.id} className="qs-ligne">
            <label className="qs-mesure">
              <input type="checkbox" checked={complete(q, m.id)} disabled={q.jour > 0} data-reglage={m.id} onChange={() => actions.basculer(m.id)} />
              <span>
                {m.nom}
                <small data-poses={m.id}>
                  {n} {m.unite} sur {m.lieux}
                </small>
              </span>
            </label>
            <button type="button" className={`mi-bouton${extra.outil === m.id ? ' is-on' : ''}`} aria-pressed={extra.outil === m.id} disabled={q.jour > 0} data-reglage={`poser-${m.id}`} onClick={() => actions.choisirOutil(m.id)}>
              {m.id === 'eaux' ? 'Vider' : 'Poser'}
            </button>
          </div>
        );
      })}
    </>
  );
}

function ReglagesChaine({ q, actions }) {
  const e = ETAPES[q.maladie][q.chaine.etape];
  const tout = q.chaine.vues.length === ETAPES[q.maladie].length;
  const fait = q.chaine.ordre;
  return (
    <>
      <div className="qs-etape">
        <p className="rg-label">
          Étape {q.chaine.etape + 1} · {e.titre}
        </p>
        <p>{e.texte}</p>
      </div>
      <p className="rg-label">Barrières</p>
      {BARRIERES[q.maladie].map((b) => (
        <label key={b.id} className="qs-mesure">
          <input type="checkbox" checked={q.chaine.barrieres.includes(b.id)} data-reglage={`barriere-${b.id}`} onChange={() => actions.basculerBarriere(b.id)} />
          <span>
            {b.nom}
            {q.chaine.arrets.includes(b.id) && <small>{b.texte}</small>}
          </span>
        </label>
      ))}
      <p className="rg-label">Remets le cycle dans l’ordre</p>
      {tout ? (
        <div className="qs-cartes" data-ordre={fait}>
          {cartes(q.maladie).map((c) => {
            const k = ETAPES[q.maladie].indexOf(c);
            return (
              <button key={c.id} type="button" className={`qs-carte${k < fait ? ' is-juste' : ''}`} disabled={k < fait} data-carte={c.id} onClick={() => actions.ranger(c.id)}>
                <span>{k < fait ? k + 1 : '?'}</span>
                {c.titre}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="gd-note">
          Suis d’abord toute la chaîne sans barrière ({q.chaine.vues.length}/{ETAPES[q.maladie].length} étapes vues).
        </p>
      )}
    </>
  );
}

function ReglagesGite({ q, extra, actions }) {
  const g = q.atelier;
  const s = A.stadeMoustique(g.jour);
  return (
    <>
      <div className="qs-etape">
        <p className="rg-label">
          Jour {g.jour} · {s.nom}
        </p>
        <p>{s.texte}</p>
      </div>
      <p className="gd-note">Un seau d’eau oublié, agrandi 50 fois. Laisse-le ouvert, puis recommence en le couvrant ou en le vidant : à quel moment faut-il agir ?</p>
      <p className="rg-label">
        L’anophèle femelle ({g.parties.length}/{Object.keys(PARTIES_ANOPHELE).length})
      </p>
      <div className="mi-choix" role="group" aria-label="Parties de l’anophèle">
        {Object.entries(PARTIES_ANOPHELE).map(([k, p]) => (
          <button key={k} type="button" className={`mi-bouton${extra.partie === k ? ' is-on' : ''}`} data-partie={k} onClick={() => { actions.regarder('moustique'); actions.partie(k); }}>
            {p.nom}
          </button>
        ))}
      </div>
      {extra.partie && <p className="gd-note">{PARTIES_ANOPHELE[extra.partie].role}</p>}
    </>
  );
}

function ReglagesSol({ q, extra, actions }) {
  const s = q.atelier;
  const bloque = A.dureeMaturation(s) === Infinity;
  return (
    <>
      <div className="qs-etape">
        <p className="rg-label">
          Jour {s.jour} · {bloque && s.jour ? 'l’œuf ne mûrit pas' : A.stadeOeuf(A.maturation(s))}
        </p>
        <p>Un œuf d’ascaris est invisible à l’œil nu : une quinzaine d’œufs côte à côte font à peu près un millimètre. Ici, il est ouvert pour montrer l’intérieur.</p>
      </div>
      <p className="rg-label">Le sol</p>
      {[['humide', 'Sol humide'], ['chaud', 'Sol chaud'], ['ombre', 'À l’ombre']].map(([k, nom]) => (
        <label key={k} className="qs-mesure">
          <input type="checkbox" checked={s[k]} disabled={s.jour > 0} data-reglage={`sol-${k}`} onChange={() => actions.reglerSol(k)} />
          <span>{nom}</span>
        </label>
      ))}
      <p className="gd-note">{s.jour > 0 ? '« Nouvel œuf » pour changer les conditions.' : 'Change une seule condition à la fois, puis fais passer les semaines.'}</p>
      <p className="rg-label">
        Le trajet dans le corps ({s.parties.length}/{Object.keys(ORGANES).length})
      </p>
      <div className="mi-choix" role="group" aria-label="Organes traversés par la larve">
        {Object.entries(ORGANES).map(([k, p]) => (
          <button key={k} type="button" className={`mi-bouton${extra.partie === k ? ' is-on' : ''}`} data-partie={k} onClick={() => { actions.regarder('corps'); actions.partie(k); }}>
            {p.nom}
          </button>
        ))}
      </div>
      {extra.partie && <p className="gd-note">{ORGANES[extra.partie]?.role}</p>}
    </>
  );
}

function ReglagesEau({ q, actions }) {
  const e = q.atelier;
  return (
    <>
      <div className="qs-etape">
        <p className="rg-label">Échantillon : {A.nomEau(e)}</p>
        <p>À ton avis, cette eau est-elle potable ? Réponds, puis le microscope te montre l’eau de près.</p>
      </div>
      <div className="mi-choix" role="group" aria-label="Cette eau est-elle potable ?">
        <button type="button" className="mi-bouton" disabled={e.vu} data-reglage="avis-oui" onClick={() => actions.examinerEau(true)}>
          Potable
        </button>
        <button type="button" className="mi-bouton" disabled={e.vu} data-reglage="avis-non" onClick={() => actions.examinerEau(false)}>
          Pas potable
        </button>
      </div>
      <p className="rg-label">Eaux déjà regardées</p>
      {e.essais.length === 0 ? (
        <p className="gd-note">Aucune pour l’instant. Compare l’eau brute, filtrée, javellisée et bouillie.</p>
      ) : (
        <div className="tm-defile">
          <table className="qs-table" data-essais={e.essais.length}>
            <thead>
              <tr>
                <th>Eau</th>
                <th>Aspect</th>
                <th>Vibrions</th>
                <th>Ton avis</th>
              </tr>
            </thead>
            <tbody>
              {e.essais.slice(-8).map((x, i) => (
                <tr key={i}>
                  <td>{A.nomEau(x)}</td>
                  <td>{x.trouble <= 0.2 ? 'claire' : 'trouble'}</td>
                  <td>{x.vibrions}</td>
                  <td>{x.avis === null ? '—' : x.avis === A.potable(x) ? 'juste' : 'à revoir'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="gd-note">L’eau de Javel est un produit dangereux : seul un adulte la dose, selon les consignes de l’agent de santé.</p>
    </>
  );
}

function Reglages({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const sel = useStore(store, (s) => s.selection);
  const station = useStation(store);
  return (
    <div className="rg">
      {station === 'quartier' && <ReglagesQuartier q={q} extra={extra} actions={actions} />}
      {station === 'chaine' && <ReglagesChaine q={q} actions={actions} />}
      {station === 'atelier' && q.atelier.type === 'gite' && <ReglagesGite q={q} extra={extra} actions={actions} />}
      {station === 'atelier' && q.atelier.type === 'sol' && <ReglagesSol q={q} extra={extra} actions={actions} />}
      {station === 'atelier' && q.atelier.type === 'eau' && <ReglagesEau q={q} actions={actions} />}
      <Presentation type={sel && equipement(sel) ? sel : 'quartier'} />
    </div>
  );
}

function Schema({ etat }) {
  const maladie = etat.montage.maladie;
  const texte = {
    paludisme: 'Le moustique (anophèle femelle) est le vecteur ; ses œufs, larves et nymphes vivent dans l’eau stagnante. Le plasmodium, agent pathogène, vit dans le sang.',
    ascaridiase: 'Les œufs sortent avec les selles et mûrissent dans le sol ; on avale les œufs mûrs avec des mains sales ou des légumes mal lavés.',
    cholera: 'Le vibrion sort avec les selles des malades ; il contamine l’eau de boisson et les aliments, puis entre par la bouche.',
  }[maladie];
  return (
    <>
      <Observation maladie={maladie} />
      <p className="gd-note">{texte}</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitQuartier = {
  moteur: moteurQuartier,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: LigneDuTemps,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Agent pathogène et cycle',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : combine les mesures comme tu veux, maison par maison, et compare l’évolution des malades.',
};

export default kitQuartier;
