'use client';
// Kit « plantes sous cloche » (SVT 6e, SV6-04) : deux plantes panachées sous cloche, chacune avec
// sa lampe, son arrosage et son air (normal, potasse, enrichi en CO₂), des capteurs de CO₂ qui
// tracent leur courbe, l'observation des racines, puis le test des feuilles à l'eau iodée.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Clock, FlaskConical, Lamp, LocateFixed, Moon, Pause, Play, Scissors, Shield, Sprout, Undo2, Wind, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurAmidon, texteCouleur } from '@/lab-engine/models/amidon/moteur';
import { CLOCHES, LUMIERES, NOM_AIR, ORDRE_TEST, ZONES, nomLumiere } from '@/lab-engine/models/amidon/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Paillasse2D, { Feuille } from '../amidon/Paillasse2D';
import { creerInteractions, NOMS_ETAPES } from '../amidon/interactions';
import { COULEUR_CLOCHE, TEINTES, VUE_POSTE_TEST } from '../amidon/couleurs';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../amidon/Scene3D'), {
  ssr: false,
  loading: () => <div className="lb-chargement">Chargement de la paillasse 3D…</div>,
});

const COURTS = {
  'plante-panachee': 'Plante panachée',
  'cloche-verre': 'Cloche en verre',
  'lampe-eclairage': 'Lampe',
  potasse: 'Potasse',
  'bicarbonate-co2': 'Bicarbonate',
  'capteur-co2': 'Capteur de CO₂',
  'cache-aluminium': 'Cache aluminium',
  'bain-alcool': 'Eau bouillante et alcool',
  'eau-iodee': 'Eau iodée',
};
const MATERIEL = Object.keys(COURTS);
const FACTEUR = { lumiere: 'la lumière', arrosage: 'l’eau', air: 'l’air (CO₂)' };
const virgule = (x, n = 0) => x.toFixed(n).replace('.', ',');

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel de l’expérience">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} onClick={() => actions.voir(m)} data-materiel={m} title={`Découvrir : ${equipement(m)?.nom}`}>
          <span className={`am-icone am-icone--${m}`} aria-hidden="true" />
          <span>{COURTS[m]}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const selection = useStore(store, (s) => s.selection);
  const extra = useStore(store, (s) => s.extra);
  const feuille = p.feuilles.find((f) => f.id === selection && !f.prelevee);
  const allumees = CLOCHES.some((c) => p.cloches[c].lumiere > 0);
  const b = (id, label, Icon, onClick, on = false, desactive = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} disabled={desactive} data-geste={id}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’expérience">
      {b('obscurite', '48 h à l’obscurité', Moon, () => actions.obscurite())}
      {b('lampes', allumees ? 'Éteindre les lampes' : 'Allumer les lampes', Lamp, () => actions.lampes(), allumees)}
      {b('h1', '+ 1 h', Clock, () => actions.attendre(1))}
      {b('h4', '+ 4 h', Clock, () => actions.attendre(4))}
      {b('lancer', extra?.lecture ? 'Pause' : 'Lancer l’horloge', extra?.lecture ? Pause : Play, () => actions.lancer(), Boolean(extra?.lecture))}
      <span className="am-separateur" aria-hidden="true" />
      {p.feuilles.map((f) => b(`feuille-${f.id}`, f.prelevee ? `${f.id} cueillie` : f.id, null, () => actions.choisirFeuille(f.id), selection === f.id, f.prelevee))}
      {b('cache', feuille?.cache ? 'Retirer le cache' : 'Poser le cache', Shield, () => actions.cache(feuille.id), false, !feuille)}
      {b('prelever', 'Prélever', Scissors, () => actions.prelever(feuille.id), false, !feuille || Boolean(p.enTest))}
      <span className="am-separateur" aria-hidden="true" />
      {ORDRE_TEST.map((e) => b(e, NOMS_ETAPES[e], null, () => actions.traiter(e), false, !p.enTest))}
      {b('ranger', 'Ranger la feuille', Undo2, () => actions.ranger(), false, !p.enTest)}
      <span className="am-separateur" aria-hidden="true" />
      {CLOCHES.map((c) => b(`racines-${c}`, `Racines ${c}`, Sprout, () => actions.racines(c), extra?.racines === c))}
      {b('echanges', 'Échanges gazeux', Wind, () => actions.echanges(), Boolean(extra?.echanges))}
      {b('voir-test', 'Poste du test', FlaskConical, () => api.current?.viser?.(VUE_POSTE_TEST, 0.75))}
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

/** Courbes des capteurs de CO₂ des deux cloches (relevés du modèle, toutes les demi-heures). */
export function CourbesCO2({ releves, compact = false }) {
  const W = 300;
  const H = compact ? 110 : 150;
  const g = 32;
  const t0 = releves[0]?.h ?? 0;
  const duree = Math.max(6, (releves[releves.length - 1]?.h ?? t0) - t0);
  const max = Math.max(500, ...releves.flatMap((r) => [r.A, r.B]));
  const pasY = max > 1000 ? 400 : 100;
  const X = (h) => g + ((h - t0) / duree) * (W - g - 8);
  const Y = (v) => H - 18 - (v / max) * (H - 30);
  const graduations = [];
  for (let v = 0; v <= max; v += pasY) graduations.push(v);
  const pasX = duree > 24 ? 6 : duree > 12 ? 4 : 1;
  const heures = [];
  for (let k = 0; k <= duree; k += pasX) heures.push(k);
  return (
    <figure className="am-courbes">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Courbes du CO₂ dans les cloches A et B depuis leur fermeture ; dernière valeur : A ${releves[releves.length - 1]?.A} ppm, B ${releves[releves.length - 1]?.B} ppm`}>
        {graduations.map((v) => (
          <g key={v}>
            <line x1={g} x2={W - 8} y1={Y(v)} y2={Y(v)} stroke="#e3e9f4" />
            <text x={g - 4} y={Y(v) + 3} textAnchor="end" fontSize="8" fill="#51607a">
              {v}
            </text>
          </g>
        ))}
        <line x1={g} x2={W - 8} y1={Y(420)} y2={Y(420)} stroke="#9fb3d6" strokeDasharray="4 3" />
        {heures.map((k) => (
          <text key={k} x={X(t0 + k)} y={H - 5} textAnchor="middle" fontSize="7.5" fill="#51607a">
            {k}
          </text>
        ))}
        <text x={W - 8} y={H - 13} textAnchor="end" fontSize="7.5" fill="#51607a">
          heures depuis la fermeture
        </text>
        <text x={4} y={9} fontSize="7.5" fill="#51607a">
          CO₂ (ppm)
        </text>
        {CLOCHES.map((c) => (
          <polyline key={c} data-courbe={c} points={releves.map((r) => `${X(r.h).toFixed(1)},${Y(r[c]).toFixed(1)}`).join(' ')} fill="none" stroke={COULEUR_CLOCHE[c]} strokeWidth="2.2" strokeLinejoin="round" />
        ))}
      </svg>
      <figcaption className="am-courbes-legende">
        {CLOCHES.map((c) => (
          <span key={c}>
            <i style={{ background: COULEUR_CLOCHE[c] }} aria-hidden="true" /> Cloche {c}
          </span>
        ))}
        <span>
          <i className="am-tirets" aria-hidden="true" /> air de la salle (420 ppm)
        </span>
      </figcaption>
    </figure>
  );
}

function MesuresDirectes({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = p.feuilles.find((x) => x.id === p.enTest);
  const couleurs = r.couleurs;
  return (
    <>
      <div className="md-carte" data-mesure="horloge">
        <span className="md-icone" aria-hidden="true">
          <Clock size={18} />
        </span>
        <div className="md-texte">
          <span className="md-titre">Horloge</span>
          <span className="md-source">{p.obscurite48h ? '48 h d’obscurité faites' : 'pas d’obscurité préalable'}</span>
        </div>
        <output className="md-valeur">
          {virgule(p.heures, p.heures % 1 ? 1 : 0)}
          <small> h</small>
        </output>
      </div>
      <div className="am-capteurs">
        {CLOCHES.map((c) => {
          const k = p.cloches[c];
          return (
            <div key={c} className="am-capteur" data-capteur={c} style={{ '--am-cloche': COULEUR_CLOCHE[c] }}>
              <p className="am-capteur-titre">Cloche {c}</p>
              <output className="am-capteur-valeur" data-mesure={`co2-${c}`}>
                {Math.round(k.co2)} <small>ppm de CO₂</small>
              </output>
              <span className="am-capteur-ligne" data-mesure={`o2-${c}`}>
                Dioxygène : {k.o2 >= 0 ? '+' : '−'}
                {virgule(Math.abs(k.o2), 1)} mL
              </span>
              <span className="am-capteur-ligne">Matière fabriquée ≈ {virgule(r.matiere[c], 1)} mg</span>
              <span className="am-capteur-ligne am-capteur-cond">
                {nomLumiere(k.lumiere)} · {k.arrosage === 'seche' ? 'sol sec' : 'arrosée'} · {NOM_AIR[k.air]}
              </span>
            </div>
          );
        })}
      </div>
      <CourbesCO2 releves={p.releves} />
      {f ? (
        <div className="am-lecture" data-mesure="feuille-en-test">
          <p className="md-titre">
            Feuille {f.id} (cloche {f.cloche}) · {virgule(f.heuresLumiere, f.heuresLumiere % 1 ? 1 : 0)} h de lumière{f.cache ? ' · avait un cache' : ''}
          </p>
          <ul>
            {ZONES.filter((z) => z.id !== 'verte-cachee' || f.cache).map((z) => (
              <li key={z.id} data-zone={z.id}>
                <span className="am-pastille" style={{ background: TEINTES[couleurs[f.id][z.id]] }} aria-hidden="true" />
                <span>{z.nom}</span>
                <strong>{texteCouleur(couleurs[f.id][z.id])}</strong>
              </li>
            ))}
          </ul>
          <p className="gd-note">Traitements : {f.test.length ? f.test.map((e) => NOMS_ETAPES[e].toLowerCase()).join(', ') : 'aucun'}.</p>
        </div>
      ) : (
        <p className="gd-note">Aucune feuille dans la zone de test : prélève une feuille pour observer ses couleurs.</p>
      )}
    </>
  );
}

/** Réglage d'un facteur pour une cloche : une rangée de boutons radio. */
function Facteur({ cloche, nom, valeurs, valeur, libelle, onChoisir }) {
  return (
    <div className="am-facteur">
      <span className="am-facteur-nom">{nom}</span>
      <div className="mi-choix" role="radiogroup" aria-label={`${nom}, cloche ${cloche}`}>
        {valeurs.map((v) => (
          <button key={v} type="button" role="radio" aria-checked={valeur === v} className={`mi-bouton${valeur === v ? ' is-on' : ''}`} data-reglage={`${cloche}-${nom === 'Lumière' ? 'lumiere' : nom === 'Eau' ? 'arrosage' : 'air'}-${v}`} onClick={() => onChoisir(v)}>
            {libelle(v)}
          </button>
        ))}
      </div>
    </div>
  );
}

function ReglagesCloches({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const diff = useStore(store, (s) => s.resultat.differences);
  return (
    <div className="am-cloches">
      {CLOCHES.map((c) => {
        const k = p.cloches[c];
        return (
          <div key={c} className="rg-bloc am-cloche" data-cloche={c} style={{ '--am-cloche': COULEUR_CLOCHE[c] }}>
            <p className="rg-label">Cloche {c}</p>
            <Facteur cloche={c} nom="Lumière" valeurs={LUMIERES} valeur={k.lumiere} libelle={(v) => (v === 0 ? 'éteinte' : `${v} %`)} onChoisir={(v) => actions.lumiere(c, v)} />
            <Facteur cloche={c} nom="Eau" valeurs={['arrosee', 'seche']} valeur={k.arrosage} libelle={(v) => (v === 'seche' ? 'sol sec' : 'arrosée')} onChoisir={(v) => actions.arrosage(c, v)} />
            <Facteur cloche={c} nom="Air" valeurs={['normal', 'potasse', 'enrichi']} valeur={k.air} libelle={(v) => ({ normal: 'normal', potasse: 'potasse', enrichi: 'enrichi CO₂' })[v]} onChoisir={(v) => actions.air(c, v)} />
          </div>
        );
      })}
      <p className={diff.length > 1 ? 'rg-alerte' : 'rg-note'} data-differences={diff.length}>
        {diff.length === 0 ? 'Les deux cloches sont identiques.' : diff.length === 1 ? `Un seul facteur diffère : ${FACTEUR[diff[0]]}. La comparaison est possible.` : `Plusieurs facteurs diffèrent (${diff.map((d) => FACTEUR[d]).join(', ')}) : tu ne pourras pas conclure.`}
      </p>
    </div>
  );
}

function Reglages({ store, actions }) {
  const selection = useStore(store, (s) => s.selection);
  const p = useStore(store, (s) => s.montage);
  const f = p.feuilles.find((x) => x.id === selection);
  return (
    <div className="rg">
      {f && (
        <div className="rg-bloc">
          <p className="rg-label">
            Feuille {f.id} · {f.prelevee ? 'cueillie' : `sur la plante ${f.cloche}`} · {virgule(f.heuresLumiere, f.heuresLumiere % 1 ? 1 : 0)} h de lumière{f.cache ? ' · cache posé' : ''}
          </p>
          {!f.prelevee && (
            <div className="am-actions">
              <button type="button" className="lb-btn lb-btn--clair" onClick={() => actions.cache(f.id)}>
                {f.cache ? 'Retirer le cache' : 'Poser le cache'}
              </button>
              <button type="button" className="lb-btn lb-btn--plein" onClick={() => actions.prelever(f.id)} disabled={Boolean(p.enTest)}>
                Prélever
              </button>
            </div>
          )}
        </div>
      )}
      <ReglagesCloches store={store} actions={actions} />
      {selection && equipement(selection) ? <Presentation type={selection} /> : <Presentation type={f ? 'plante-panachee' : 'cloche-verre'} />}
    </div>
  );
}

/** Bandeau sur la vue pendant que l'horloge tourne. */
function HorlogeEnCours({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => s.extra?.lecture);
  if (!lecture) return null;
  return (
    <div className="lb-fil am-fil">
      <Clock size={16} aria-hidden="true" />
      <strong>{virgule(p.heures, p.heures % 1 ? 1 : 0)} h</strong>
      <span>
        CO₂ : A {Math.round(p.cloches.A.co2)} ppm · B {Math.round(p.cloches.B.co2)} ppm
      </span>
      <button type="button" className="lb-btn lb-btn--clair" data-geste="pause" onClick={() => actions.lancer()}>
        <Pause size={15} aria-hidden="true" /> Pause
      </button>
    </div>
  );
}

const NEUTRES = { 'verte-eclairee': 'verte', 'verte-cachee': 'verte', blanche: 'blanche' };

function Schema({ etat }) {
  const p = etat?.montage;
  const cl = (c) => p?.cloches[c] ?? { lumiere: 100, arrosage: 'arrosee', air: c === 'B' ? 'potasse' : 'normal' };
  const cloche = (c, x) => {
    const k = cl(c);
    return (
      <g key={c} transform={`translate(${x} 0)`}>
        <path d="M-12 18 L12 18 L8 26 L-8 26 Z" fill={k.lumiere ? '#ffd23f' : '#7d8794'} stroke="#3e4550" />
        {k.lumiere > 0 && <path d="M-8 26 L8 26 L30 70 L-30 70 Z" fill="#ffe680" opacity={0.15 + k.lumiere / 300} />}
        <path d="M-32 112 L-32 62 Q-32 34 0 34 Q32 34 32 62 L32 112" fill="#e8f3fb" fillOpacity="0.5" stroke="#6f8fb0" strokeWidth="1.4" />
        <rect x="-38" y="112" width="76" height="4" fill="#b8c8d8" />
        <path d="M-10 112 L-12 94 L12 94 L10 112 Z" fill={k.arrosage === 'seche' ? '#c98d5a' : '#a65a33'} />
        <path d="M0 94 C0 80 1 70 0 58" stroke="#4b7d2c" strokeWidth="1.8" fill="none" />
        <g transform={`rotate(${k.arrosage === 'seche' ? 25 : 0} 0 62)`}>
          <Feuille id="" couleurs={NEUTRES} x={-11} y={66} rot={-20} echelle={0.32} />
          <Feuille id="" couleurs={NEUTRES} x={11} y={60} rot={20} echelle={0.32} />
        </g>
        {k.air === 'potasse' && <ellipse cx="21" cy="109" rx="7" ry="2.6" fill="#f4f6f8" stroke="#8a96a8" />}
        {k.air === 'enrichi' && <rect x="16" y="100" width="9" height="11" fill="#e9f3fb" stroke="#8a96a8" />}
        <line x1="-6" y1="36" x2="-6" y2="52" stroke="#2c3440" strokeWidth="2" />
        <text x="0" y="128" textAnchor="middle" className="am-schema-titre">
          Cloche {c}
        </text>
      </g>
    );
  };
  return (
    <>
      <svg viewBox="0 0 240 136" className="am-schema" role="img" aria-label="Schéma du montage : deux plantes panachées sous cloche, chacune sous sa lampe, avec un capteur de CO₂ ; la cloche B contient la coupelle de potasse ou le bécher de bicarbonate s'ils sont choisis">
        {cloche('A', 64)}
        {cloche('B', 176)}
        <g className="am-schema-legende">
          <line x1="58" y1="44" x2="12" y2="30" />
          <text x="2" y="26">capteur CO₂</text>
          <line x1="96" y1="70" x2="120" y2="52" />
          <text x="104" y="48">cloche</text>
          <line x1="76" y1="22" x2="114" y2="12" />
          <text x="108" y="9">lampe</text>
        </g>
      </svg>
      <p className="gd-note">Le témoin (cloche A) et l’expérience (cloche B) ne doivent différer que par un seul facteur : la lumière, l’eau ou l’air. Sur une même feuille, le cache compare une partie éclairée et une partie à l’ombre ; la bordure blanche compare avec et sans chlorophylle.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => {
    const d = m.donnees;
    const f = d?.feuille;
    if (!f) store.getState().annoncer('info', `Mesure n° ${m.n} : capteurs relevés à ${virgule(d.heure, d.heure % 1 ? 1 : 0)} h (A ${d.co2.A} ppm, B ${d.co2.B} ppm). Aucune feuille dans la zone de test.`);
    else if (!f.lisible) store.getState().annoncer('info', `Observation n° ${m.n} enregistrée, mais illisible : la feuille ${f.id} n’a pas été décolorée puis traitée à l’eau iodée.`);
    else store.getState().annoncer('succes', `Observation n° ${m.n} enregistrée : feuille ${f.id}, partie verte éclairée ${texteCouleur(f.zones['verte-eclairee'])}.`);
  };
}

const kitAmidon = {
  moteur: moteurAmidon,
  Vue3D: Scene3D,
  Vue2D: Paillasse2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: HorlogeEnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Schéma du montage',
  apresEnregistrement,
  graphique: false,
  libre: 'Mode libre : règle la lumière, l’eau et l’air de chaque cloche, fais passer le temps, lis les capteurs et teste les feuilles.',
};

export default kitAmidon;
