'use client';
// Kit « mini-ferme » (SVT 6e, SV6-05) : pratiques des quatre parcelles de mil et des deux enclos
// d'embouche, ligne du temps de la saison (12 semaines), jalons et bascule, récolte et pesée des
// grains, tableau comparatif des rendements et courbe de poids des moutons.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { CalendarPlus, LocateFixed, Pause, Play, RotateCcw, Scale, Sprout, Wheat, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurCulture } from '@/lab-engine/models/culture/moteur';
import * as C from '@/lab-engine/models/culture/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../culture/Vue2D';
import { creerInteractions } from '../culture/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../culture/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la mini-ferme en 3D…</div> });

const COURTS = {
  'parcelles-mil': 'Parcelles de mil',
  'goutte-a-goutte': 'Goutte-à-goutte',
  compost: 'Compost, fumier',
  'engrais-microdose': 'Engrais (microdose)',
  'semences-ameliorees': 'Semence améliorée',
  ombriere: 'Ombrière',
  'jalon-gradue': 'Jalon gradué',
  'moutons-embouche': 'Moutons',
  'ration-embouche': 'Ration d’embouche',
  'bascule-betail': 'Bascule',
  'balance-recolte': 'Balance',
};
const MATERIEL = Object.keys(COURTS);
const COULEURS = { A: '#5c6b7a', B: '#2f8f3a', C: '#1d6ff2', D: '#d9480f', 1: '#7a5c3a', 2: '#c2410c' };
const CHOIX_PARCELLE = [
  ['eau', 'Eau', C.EAU, ['aucun', 'peu', 'suffisant', 'goutte', 'exces']],
  ['fumure', 'Sol', C.FUMURE, ['aucune', 'compost', 'engrais']],
  ['lumiere', 'Lumière', C.LUMIERE, ['soleil', 'ombre']],
  ['semence', 'Semence', C.SEMENCE, ['locale', 'amelioree']],
];
const CHOIX_ENCLOS = [
  ['alimentation', 'Aliment', C.ALIMENTATION, ['paturage', 'fane', 'ration']],
  ['abreuvement', 'Eau', C.ABREUVEMENT, ['libre', 'limite']],
  ['soins', 'Soins', C.SOINS, ['oui', 'non']],
  ['abri', 'Abri', C.ABRI, ['ombre', 'soleil']],
];
const ETIQUETTE_STADE = { tallage: 'tallage', montaison: 'montaison', épiaison: 'épiaison', 'remplissage des grains': 'grains' };
const pct = (x, ref) => (ref ? `${x >= ref ? '+' : '−'}${Math.round(Math.abs(x / ref - 1) * 100)} %` : '—');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel de la mini-ferme">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)} title={`Découvrir : ${equipement(m)?.nom}`}>
          <span className={`am-icone cu-icone--${m}`} aria-hidden="true" />
          <span>{COURTS[m]}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const b = (id, label, Icon, onClick, on = false, desactive = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const fini = f.recolte || f.semaine >= C.SEMAINES;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de la mini-ferme">
      {b('lancer', extra?.lecture ? 'Pause' : 'Lancer la saison', extra?.lecture ? Pause : Play, () => actions.lancer(), Boolean(extra?.lecture), fini && !extra?.lecture)}
      {b('semaine', '+1 semaine', CalendarPlus, () => actions.avancer(1), false, fini)}
      {b('recolter', 'Récolter et peser', Wheat, () => actions.recolter(), false, f.recolte || f.semaine < C.SEMAINES)}
      {b('peser-recolte', 'Peser une parcelle', Scale, () => actions.peserParcelle(C.PARCELLES[(C.PARCELLES.indexOf(extra?.pesee ?? 'D') + 1) % 4]), false, !f.recolte)}
      {b('nouvelle', 'Nouvelle saison', RotateCcw, () => actions.nouvelle())}
      <span className="am-separateur" aria-hidden="true" />
      {C.PARCELLES.map((p) => b(`parcelle-${p}`, `Parcelle ${p}`, Sprout, () => actions.choisirParcelle(p), sel === `parcelle-${p}`))}
      {C.ENCLOS.map((e) => b(`enclos-${e}`, `Enclos ${e}`, null, () => actions.choisirEnclos(e), sel === `enclos-${e}`))}
      {C.ENCLOS.map((e) => b(`peser-${e}`, `Peser l’enclos ${e}`, Scale, () => actions.peserEnclos(e), extra?.bascule === e))}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Vue d’ensemble', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

/** Ligne du temps de la saison, posée sur la vue : stades du mil, semaine en cours, lecture. */
function LigneDuTemps({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => s.extra?.lecture);
  const pos = (w) => `${(w / C.SEMAINES) * 100}%`;
  return (
    <div className="lb-fil cu-frise" data-semaine={f.semaine}>
      <button type="button" className="lb-btn lb-btn--clair" onClick={() => actions.lancer()} disabled={(f.recolte || f.semaine >= C.SEMAINES) && !lecture} aria-label={lecture ? 'Pause' : 'Lancer la saison'}>
        {lecture ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
      <div className="cu-frise-piste" role="img" aria-label={`Semaine ${f.semaine} sur ${C.SEMAINES} : ${f.recolte ? 'récolte faite' : C.stade(f.semaine)}`}>
        {C.STADES.slice(1).map((s, i, t) => (
          <span key={s.nom} title={s.nom} className={`cu-stade${f.semaine >= s.de ? ' is-passe' : ''}`} style={{ left: pos(s.de), width: pos((t[i + 1]?.de ?? C.SEMAINES + 0.6) - s.de) }}>
            {ETIQUETTE_STADE[s.nom] ?? ''}
          </span>
        ))}
        <span className="cu-curseur" style={{ left: pos(f.semaine) }} />
      </div>
      <strong className="cu-frise-texte">
        Semaine {f.semaine}
        <small>{f.recolte ? 'récolte pesée' : C.stade(f.semaine)}</small>
      </strong>
    </div>
  );
}

function CourbePoids({ f }) {
  const W = 260;
  const H = 120;
  const x = (w) => 30 + (w / C.SEMAINES) * (W - 40);
  const y = (kg) => H - 18 - ((kg - 20) / 22) * (H - 30);
  const semaines = Array.from({ length: f.semaine + 1 }, (_, w) => w);
  return (
    <figure className="am-courbes cu-courbe" aria-label="Courbe de poids moyen des moutons">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Poids moyen des moutons de la semaine 0 à la semaine ${f.semaine}`}>
        {[20, 25, 30, 35, 40].map((kg) => (
          <g key={kg}>
            <line x1="30" x2={W - 10} y1={y(kg)} y2={y(kg)} stroke="#e3e9f4" />
            <text x="26" y={y(kg) + 3} textAnchor="end" className="am-legende">
              {kg}
            </text>
          </g>
        ))}
        {[0, 4, 8, 12].map((w) => (
          <text key={w} x={x(w)} y={H - 4} textAnchor="middle" className="am-legende">
            {w}
          </text>
        ))}
        {C.ENCLOS.map((e) => (
          <polyline key={e} fill="none" stroke={COULEURS[e]} strokeWidth="2.4" strokeLinejoin="round" points={semaines.map((w) => `${x(w)},${y(C.moyenne(C.poids({ ...f, semaine: w }, e)))}`).join(' ')} />
        ))}
      </svg>
      <figcaption className="am-courbes-legende">
        {C.ENCLOS.map((e) => (
          <span key={e}>
            <i style={{ background: COULEURS[e] }} />
            Enclos {e} (kg)
          </span>
        ))}
        <span>semaines →</span>
      </figcaption>
    </figure>
  );
}

function TableauRendements({ f }) {
  const t = C.rendement(f, 'A') ?? 0;
  return (
    <div className="cu-bilan" data-bilan="rendements">
      <p className="rg-label">Tableau comparatif des rendements</p>
      <table className="cu-table">
        <thead>
          <tr>
            <th>Parcelle</th>
            <th>Pratique</th>
            <th>Grains</th>
            <th>Rendement</th>
            <th>/ témoin</th>
            <th>Eau</th>
          </tr>
        </thead>
        <tbody>
          {C.PARCELLES.map((p) => {
            const kg = C.rendement(f, p) ?? 0;
            const d = C.differencesParcelles(f.parcelles[p], f.parcelles.A);
            return (
              <tr key={p} data-rendement={p}>
                <th style={{ color: COULEURS[p] }}>{p}</th>
                <td>{p === 'A' ? 'témoin' : d.length ? d.map((k) => ({ eau: C.EAU, fumure: C.FUMURE, lumiere: C.LUMIERE, semence: C.SEMENCE })[k][f.parcelles[p][k]].court).join(' + ') : 'comme A'}</td>
                <td>{C.texteGrammes(C.grainsParcelle(kg))}</td>
                <td>
                  <strong>{C.texteRendement(kg)}</strong>
                </td>
                <td>{p === 'A' ? '—' : pct(kg, t)}</td>
                <td>{C.texteLitres(C.eauApportee(f, p))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="gd-note">Repère : au Sénégal, le mil cultivé sans engrais donne en moyenne de l’ordre de 750 kg de grains par hectare. Parcelle de {String(C.SURFACE_PARCELLE).replace('.', ',')} m² : 1 g de grains ≈ 3 kg/ha.</p>
    </div>
  );
}

function MesuresDirectes({ store }) {
  const f = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      <div className="md-carte" data-mesure="semaine">
        <span className="md-icone" aria-hidden="true">
          <Sprout size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Saison {f.saison}</span>
          <span className="md-source">{f.recolte ? 'récolte pesée' : `stade : ${r.stade}`}</span>
        </div>
        <output className="md-valeur">sem. {f.semaine}</output>
      </div>
      <div className="am-capteurs cu-parcelles">
        {C.PARCELLES.map((p) => (
          <div key={p} className="am-capteur" style={{ '--am-cloche': COULEURS[p] }} data-parcelle={p}>
            <p className="am-capteur-titre">Parcelle {p}</p>
            <output className="am-capteur-valeur" data-mesure={`parcelle-${p}`}>
              {f.recolte ? (
                <>
                  {C.texteRendement(r.rendements[p] ?? 0).replace(' kg/ha', '')} <small>kg/ha</small>
                </>
              ) : f.semaine ? (
                <>
                  {C.texteCm(r.hauteurs[p]).replace(' cm', '')} <small>cm (jalon)</small>
                </>
              ) : (
                <small>semis à faire</small>
              )}
            </output>
            <span className="am-capteur-ligne am-capteur-cond">{C.texteParcelle(f.parcelles[p])}</span>
          </div>
        ))}
      </div>
      <div className="am-capteurs cu-enclos">
        {C.ENCLOS.map((e) => (
          <div key={e} className="am-capteur" style={{ '--am-cloche': COULEURS[e] }} data-enclos={e}>
            <p className="am-capteur-titre">Enclos {e}</p>
            <output className="am-capteur-valeur" data-mesure={`enclos-${e}`}>
              {C.texteKg(r.poids[e]).replace(' kg', '')} <small>kg en moyenne</small>
            </output>
            <span className="am-capteur-ligne">Gain moyen : {r.gmq[e] == null ? '—' : `${r.gmq[e]} g par jour`}</span>
            <span className="am-capteur-ligne am-capteur-cond">{C.texteEnclos(f.enclos[e])}</span>
          </div>
        ))}
      </div>
      <CourbePoids f={f} />
      {f.recolte && <TableauRendements f={f} />}
    </>
  );
}

function Choix({ id, nom, valeurs, ordre, valeur, onChoisir, desactive }) {
  return (
    <div className="am-facteur">
      <span className="am-facteur-nom">{nom}</span>
      <div className="mi-choix" role="radiogroup" aria-label={nom}>
        {ordre.map((v) => (
          <button key={v} type="button" role="radio" aria-checked={valeur === v} disabled={desactive} className={`mi-bouton${valeur === v ? ' is-on' : ''}`} data-reglage={`${id}-${v}`} onClick={() => onChoisir(v)} title={valeurs[v].nom}>
            {valeurs[v].court}
          </button>
        ))}
      </div>
    </div>
  );
}

function Reglages({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const verrou = f.semaine > 0;
  const diag = useStore(store, (s) => s.resultat.diagnostics);
  const avertis = diag.filter((d) => d.niveau === 'attention');
  return (
    <div className="rg am-cloches">
      {verrou && <p className="gd-note">Saison commencée : les pratiques sont verrouillées. « Nouvelle saison » pour en changer.</p>}
      {C.PARCELLES.map((p) => (
        <div key={p} className={`rg-bloc am-cloche${sel === `parcelle-${p}` ? ' is-choisi' : ''}`} style={{ '--am-cloche': COULEURS[p] }} data-bloc={`parcelle-${p}`}>
          <p className="rg-label">
            Parcelle {p}
            {p === 'A' ? ' · témoin' : ''}
          </p>
          {CHOIX_PARCELLE.map(([k, nom, valeurs, ordre]) => (
            <Choix key={k} id={`${p}-${k}`} nom={nom} valeurs={valeurs} ordre={ordre} valeur={f.parcelles[p][k]} desactive={verrou} onChoisir={(v) => actions.reglerParcelle(p, { [k]: v })} />
          ))}
        </div>
      ))}
      {C.ENCLOS.map((e) => (
        <div key={e} className={`rg-bloc am-cloche${sel === `enclos-${e}` ? ' is-choisi' : ''}`} style={{ '--am-cloche': COULEURS[e] }} data-bloc={`enclos-${e}`}>
          <p className="rg-label">
            Enclos {e}
            {e === '1' ? ' · témoin' : ''} (3 moutons)
          </p>
          {CHOIX_ENCLOS.map(([k, nom, valeurs, ordre]) => (
            <Choix key={k} id={`E${e}-${k}`} nom={nom} valeurs={valeurs} ordre={ordre} valeur={f.enclos[e][k]} desactive={verrou} onChoisir={(v) => actions.reglerEnclos(e, { [k]: v })} />
          ))}
        </div>
      ))}
      <p className={avertis.length ? 'rg-alerte' : 'rg-note'} data-avertissements={avertis.length}>
        {avertis.length ? avertis.map((d) => d.message).join(' ') : 'Chaque parcelle (ou enclos) ne diffère du témoin que par une seule pratique au plus : la comparaison est possible.'}
      </p>
      <Presentation type={sel && equipement(sel) ? sel : sel?.startsWith('enclos') ? 'moutons-embouche' : 'parcelles-mil'} />
    </div>
  );
}

function Schema({ etat }) {
  const f = etat?.montage ?? C.fermeDepart();
  const parcelle = (p, x, y) => {
    const d = C.differencesParcelles(f.parcelles[p], f.parcelles.A);
    const pr = f.parcelles[p];
    return (
      <g key={p} transform={`translate(${x} ${y})`}>
        <rect width="62" height="44" rx="4" fill={pr.fumure === 'compost' ? '#6b4f36' : pr.eau === 'aucun' ? '#e8d3a8' : '#d9be8c'} stroke={COULEURS[p]} strokeWidth="2" />
        {pr.lumiere === 'ombre' && <rect width="62" height="44" rx="4" fill="#1f5130" opacity="0.35" />}
        {[0, 1, 2].map((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={12 + i * 19} cy={9 + j * 13} r="3.2" fill="#3f8f3a" />))}
        <text x="31" y="56" textAnchor="middle" className="am-schema-titre">
          {p} : {p === 'A' ? 'témoin' : d.length ? d.map((k) => ({ eau: C.EAU, fumure: C.FUMURE, lumiere: C.LUMIERE, semence: C.SEMENCE })[k][pr[k]].court).join(' + ') : 'comme A'}
        </text>
      </g>
    );
  };
  return (
    <>
      <svg viewBox="0 0 320 170" className="am-schema" role="img" aria-label="Plan de la mini-ferme : un témoin, des parcelles qui ne diffèrent que par une pratique, deux enclos">
        {parcelle('A', 10, 10)}
        {parcelle('B', 92, 10)}
        {parcelle('C', 10, 92)}
        {parcelle('D', 92, 92)}
        {C.ENCLOS.map((e, i) => (
          <g key={e} transform={`translate(196 ${10 + i * 82})`}>
            <rect width="110" height="56" rx="4" fill="#efe4cc" stroke={COULEURS[e]} strokeWidth="2" strokeDasharray="5 3" />
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx={26 + k * 30} cy="30" rx={9 + C.moyenne(C.poids(f, e)) * 0.12} ry="7" fill="#f8f4ea" stroke="#7a6a55" />
            ))}
            <text x="55" y="68" textAnchor="middle" className="am-schema-titre">
              Enclos {e} : {C.ALIMENTATION[f.enclos[e].alimentation].court}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Pour savoir si une pratique améliore la production, on la compare à un témoin identique en tout le reste : un seul facteur change à la fois. On mesure plusieurs pieds (moyenne au jalon), on pèse la récolte et on calcule le rendement : masse de grains ÷ surface.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitCulture = {
  moteur: moteurCulture,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: LigneDuTemps,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Plan de l’essai',
  apresEnregistrement,
  graphique: true,
  evolution: false,
  libre: 'Mode libre : combine les pratiques comme tu veux dans les parcelles et les enclos, puis suis la saison jusqu’à la récolte.',
};

export default kitCulture;
