'use client';
// Kit « figures mobiles » (Maths 5e, G1 et G3 à G8) : planche aimantée dont on déplace les
// sommets, mesures en direct, propriétés à juger, constructions, objet réel de même forme.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useStore } from 'zustand';
import { Circle, Compass, Grid3x3, Home, Magnet, PenLine, RefreshCw, RotateCcw, RotateCw, Ruler, Shapes, Slash, Square, Triangle } from 'lucide-react';
import { moteurFigures } from '@/lab-engine/models/figures/moteur';
import * as F from '@/lab-engine/models/figures/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../figures/Vue2D';
import { creerInteractions } from '../figures/interactions';
import { OBJETS } from '../figures/objets-noms';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../figures/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la planche en 3D…</div> });

function Materiel({ exp, store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {exp.materiel.map(({ equipement: m }) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone fg-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

const QUADRI = [['longueurs', 'Longueurs', Ruler], ['angles', 'Angles', PenLine], ['diagonales', 'Diagonales', Slash], ['aire', 'Aire', Square]];
const AFFICHAGES = {
  libre: QUADRI,
  parallelogramme: [...QUADRI, ['hauteurs', 'Hauteur', Triangle]],
  trapeze: [...QUADRI, ['hauteurs', 'Hauteur', Triangle]],
  rectangle: QUADRI,
  losange: QUADRI,
  carre: QUADRI,
  triangle: [['longueurs', 'Longueurs', Ruler], ['angles', 'Angles', PenLine], ['hauteurs', 'Hauteurs', Triangle], ['mediatrices', 'Médiatrices', Slash], ['bissectrices', 'Bissectrices', Compass], ['cercle', 'Cercle circonscrit', Circle], ['aire', 'Aire', Square]],
  symetrie: [],
};
const VARIANTES = {
  trapeze: [['quelconque', 'Quelconque'], ['isocele', 'Isocèle'], ['rectangle', 'Rectangle']],
  triangle: [['quelconque', 'Quelconque'], ['isocele', 'Isocèle'], ['equilateral', 'Équilatéral'], ['rectangle', 'Rectangle']],
};

function Outils({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const objet = m.lieu === 'objet';
  const b = (id, label, Icon, onClick, { on = false } = {}) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  const sep = (k) => <span key={k} className="am-separateur" aria-hidden="true" />;
  const sym = m.famille === 'symetrie';
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la figure">
      {b('lieu-planche', 'Planche', Grid3x3, () => actions.allerA('planche'), { on: !objet })}
      {OBJETS[m.famille] && m.famille !== 'libre' && b('lieu-objet', `Objet réel : ${OBJETS[m.famille].court.toLowerCase()}`, Home, () => actions.allerA('objet'), { on: objet })}
      {sep('a')}
      {(!objet || m.famille === 'carre') && AFFICHAGES[m.famille].map(([a, nom, Icon]) => b(a, nom, Icon, () => actions.basculer(a), { on: m.montrer.includes(a) }))}
      {sym && !objet && b('image', m.image ? 'Effacer l’image' : 'Tracer l’image', PenLine, () => actions.tracerImage(), { on: m.image })}
      {sym && b('demi-tour', m.tour ? 'Revenir' : 'Demi-tour', RefreshCw, () => actions.demiTour(), { on: m.tour })}
      {!objet && !sym && (
        <>
          {sep('b')}
          {b('tourner', 'Tourner de 15°', RotateCw, () => actions.tourner())}
          {m.famille === 'losange' && b('rigide', 'Barres rigides', Shapes, () => actions.rigide(), { on: m.rigide })}
        </>
      )}
      {!objet && b('aimant', 'Caler sur le quadrillage', Magnet, () => actions.aimant(), { on: m.aimant })}
      {!objet && b('remettre', 'Remettre', RotateCcw, () => (sym ? actions.figure(m.figure) : VARIANTES[m.famille] ? actions.variante(m.variante) : actions.famille(m.famille)))}
    </div>
  );
}

/** Panneau posé sur la scène : le nom de la figure et ce qu'il faut remarquer. */
function EnCours({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const raison = useStore(store, (s) => s.extra?.raison ?? null);
  let titre = r.nature;
  let note = 'fais glisser un aimant ; touche un côté ou un sommet pour le mesurer';
  if (m.lieu === 'objet') {
    titre = OBJETS[m.famille].nom;
    note = `1 cm sur la planche représente ${OBJETS[m.famille].unite}`;
  } else if (raison) {
    titre = 'Construction impossible';
    note = raison;
  } else if (m.famille === 'symetrie') {
    const juste = F.essaiJuste(m);
    titre = juste ? 'A′ est le symétrique de A' : 'A′ n’est pas encore bien placé';
    note = juste ? (m.image ? 'touche « Demi-tour » pour faire tourner le calque' : 'tu peux tracer l’image de toute la figure') : 'O doit être le milieu de [AA′]';
  } else if (r.presque) note = r.presque;
  else if (r.quadri?.natures.includes('carre') && m.famille !== 'carre') note = 'c’est un cas particulier : un carré est aussi un rectangle et un losange';
  return (
    <div className="lb-fil cu-frise fg-nature" data-nature={r.nature} aria-live="polite">
      <strong className="cu-frise-texte qs-eau">
        {titre.charAt(0).toUpperCase() + titre.slice(1)}
        <small>{note}</small>
      </strong>
    </div>
  );
}

const carte = (id, titre, source, valeur, Icon = Ruler) => (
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
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (m.famille === 'symetrie')
    return (
      <>
        {carte('oa', 'OA', 'du centre au point A', F.cm(F.distance(m.centre, m.points[0])))}
        {carte('oa2', 'OA′', 'du centre au point placé', F.cm(F.distance(m.centre, m.essai)))}
        {m.image && carte('perimetre', 'Périmètre', 'le même pour la figure et son image', F.cm(r.perimetre), Shapes)}
        {m.image && carte('aire', 'Aire', 'la même pour la figure et son image', `${F.nf(r.aire, 2)} cm²`, Square)}
      </>
    );
  return (
    <>
      <table className="qs-table fg-table">
        <tbody>
          <tr>
            <th scope="row">Côtés</th>
            <td>
              {r.cotes.map((c) => (
                <span key={c.nom} data-cote={c.nom}>
                  {c.nom} = {F.cm(c.valeur)}
                </span>
              ))}
            </td>
          </tr>
          <tr>
            <th scope="row">Angles</th>
            <td>
              {r.angles.map((a) => (
                <span key={a.nom} data-angle={a.nom}>
                  {a.nom} = {F.deg(a.valeur)}
                </span>
              ))}
            </td>
          </tr>
          {r.diagonales.length > 0 && m.montrer.includes('diagonales') && (
            <tr>
              <th scope="row">Diagonales</th>
              <td>
                {r.diagonales.map((d) => (
                  <span key={d.nom} data-diagonale={d.nom}>
                    {d.nom} = {F.cm(d.valeur)}
                  </span>
                ))}
              </td>
            </tr>
          )}
          {r.hauteur !== null && m.montrer.includes('hauteurs') && (
            <tr>
              <th scope="row">Hauteur</th>
              <td data-hauteur>{F.cm(r.hauteur)}</td>
            </tr>
          )}
        </tbody>
      </table>
      {carte('perimetre', 'Périmètre', 'longueur du contour', F.cm(r.perimetre), Shapes)}
      {m.montrer.includes('aire') && carte('aire', 'Aire', 'surface recouverte', `${F.nf(r.aire, 2)} cm²`, Square)}
    </>
  );
}

function Proprietes({ m, actions }) {
  const l = F.A_JUGER[m.famille];
  if (!l.length) return null;
  const nom = m.famille === 'symetrie' ? 'une figure et son symétrique' : `un ${F.NOM_FAMILLE[m.famille]}`;
  return (
    <div className="rg-bloc">
      <p className="rg-label">Pour {nom}, est-ce toujours vrai ?</p>
      <ul className="fg-proprietes">
        {l.map(([id]) => {
          const juste = F.avisJuste(m, id);
          const ici = F.PROPRIETES[id].verifie(m.points, m.centre);
          return (
            <li key={id} data-propriete={id} className={juste === null ? '' : juste ? 'is-juste' : 'is-faux'}>
              <span>
                {F.PROPRIETES[id].texte} <small>{ici ? 'vrai sur ta figure' : 'faux sur ta figure'}</small>
              </span>
              <span className="pg-choix" role="group" aria-label={F.PROPRIETES[id].texte}>
                {[['toujours', 'Toujours'], ['pas-toujours', 'Pas toujours']].map(([a, t]) => (
                  <button key={a} type="button" data-avis={a} aria-pressed={m.avis[id] === a} className={`pg-bouton${m.avis[id] === a ? (juste ? ' is-juste' : ' is-faux') : ''}`} onClick={() => actions.juger(id, a)}>
                    {t}
                  </button>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const DONNEES = {
  ccc: { nom: 'Trois longueurs', champs: [['ab', 'AB', 'cm'], ['ac', 'AC', 'cm'], ['bc', 'BC', 'cm']] },
  cac: { nom: 'Deux longueurs et l’angle entre elles', champs: [['ab', 'AB', 'cm'], ['ac', 'AC', 'cm'], ['a', 'angle A', '°']] },
  aca: { nom: 'Une longueur et deux angles', champs: [['ab', 'AB', 'cm'], ['a', 'angle A', '°'], ['b', 'angle B', '°']] },
};
function Construction({ actions, raison }) {
  const [type, setType] = useState('ccc');
  const [v, setV] = useState({ ab: '8', ac: '6', bc: '5', a: '50', b: '60' });
  const nb = (x) => Number(String(x).replace(',', '.'));
  const { champs } = DONNEES[type];
  const pret = champs.every(([k]) => nb(v[k]) > 0);
  return (
    <form
      className="rg-bloc"
      onSubmit={(e) => {
        e.preventDefault();
        if (pret) actions.construire({ type, ...Object.fromEntries(champs.map(([k]) => [k, nb(v[k])])) });
      }}
    >
      <p className="rg-label">Construire avec trois données</p>
      <select value={type} onChange={(e) => setType(e.target.value)} data-reglage="donnees" aria-label="Type de données">
        {Object.entries(DONNEES).map(([k, d]) => (
          <option key={k} value={k}>
            {d.nom}
          </option>
        ))}
      </select>
      <div className="fg-champs">
        {champs.map(([k, nom, unite]) => (
          <label className="gf-angle-cible" key={k}>
            <span>{nom}</span>
            <input type="text" inputMode="decimal" value={v[k]} data-reglage={`donnee-${k}`} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
            <span>{unite}</span>
          </label>
        ))}
      </div>
      <button type="submit" className="lb-btn lb-btn--plein" disabled={!pret} data-geste="construire">
        <Compass size={16} aria-hidden="true" /> Construire le triangle
      </button>
      {raison && <p className="rg-alerte">{raison}</p>}
    </form>
  );
}

function Reglages({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const mode = useStore(store, (s) => s.mode);
  const sel = useStore(store, (s) => s.selection);
  const raison = useStore(store, (s) => s.extra?.raison ?? null);
  const puces = (titre, l, val, onClick, prefixe) => (
    <div className="rg-bloc">
      <p className="rg-label">{titre}</p>
      <div className="rg-rangee" role="group" aria-label={titre}>
        {l.map(([id, nom]) => (
          <button key={id} type="button" className={`rg-puce${val === id ? ' rg-puce--on' : ''}`} aria-pressed={val === id} data-reglage={`${prefixe}-${id}`} onClick={() => onClick(id)}>
            {nom}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <div className="rg">
      {m.famille === 'symetrie' && puces('Figure de départ', [['triangle', 'Triangle'], ['drapeau', 'Drapeau'], ['quadrilatere', 'Quadrilatère']], m.figure, actions.figure, 'figure')}
      {VARIANTES[m.famille] && puces(m.famille === 'trapeze' ? 'Sorte de trapèze' : 'Sorte de triangle', VARIANTES[m.famille], m.variante, actions.variante, 'variante')}
      {mode === 'libre' && !['symetrie', 'triangle'].includes(m.famille) && puces('Figure', ['parallelogramme', 'trapeze', 'rectangle', 'losange', 'carre', 'libre'].map((f) => [f, f === 'libre' ? 'Sommets libres' : F.NOM_FAMILLE[f]]), m.famille, actions.famille, 'famille')}
      {m.famille === 'triangle' && <Construction actions={actions} raison={raison} />}
      <Proprietes m={m} actions={actions} />
      <Presentation type={sel && equipement(sel) ? sel : 'planche-aimantee'} />
    </div>
  );
}

// ——— Schémas de référence, codés comme au tableau —————————————————————————————————————————————

const S = {
  parallelogramme: { pts: '40,90 150,90 185,25 75,25', note: 'Côtés opposés parallèles et égaux, angles opposés égaux, diagonales de même milieu O.', diag: true },
  trapeze: { pts: '25,90 195,90 150,25 70,25', note: 'Bases (AB) et (DC) parallèles ; hauteur h entre les bases ; aire ((B + b) × h) : 2.', h: true },
  rectangle: { pts: '35,90 185,90 185,25 35,25', note: 'Quatre angles droits, diagonales égales et de même milieu.', diag: true, droit: true },
  losange: { pts: '40,57 110,95 180,57 110,19', note: 'Quatre côtés égaux, diagonales perpendiculaires et de même milieu ; aire (D × d) : 2.', diag: true },
  carre: { pts: '75,92 145,92 145,22 75,22', note: 'Rectangle et losange à la fois : quatre axes de symétrie et un centre.', diag: true, droit: true },
  libre: { pts: '35,85 170,95 180,30 70,20', note: 'Quadrilatère quelconque : regarde côtés, angles et diagonales pour trouver son nom.', diag: true },
};
function Schema({ etat }) {
  const f = etat.montage.famille;
  const bleu = '#0a2257';
  if (f === 'triangle')
    return (
      <>
        <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Triangle ABC, ses médiatrices et son cercle circonscrit">
          <circle cx="110" cy="66" r="47" fill="none" stroke="#c0392b" strokeWidth="1.2" />
          <polygon points="69,89 151,89 95,21.5" fill="#1553c1" fillOpacity="0.15" stroke={bleu} strokeWidth="1.6" />
          <g stroke="#0e7490" strokeDasharray="4 3">
            <path d="M110 112 V30" />
            <path d="M110 66 L66 49.5" />
            <path d="M110 66 L140 41" />
          </g>
          <circle cx="110" cy="66" r="2.4" fill="#0e7490" />
          <g fontSize="10" fontWeight="700" fill={bleu}>
            <text x="56" y="97">A</text>
            <text x="156" y="97">B</text>
            <text x="86" y="17">C</text>
            <text x="114" y="64">O</text>
          </g>
        </svg>
        <p className="gd-note">Somme des angles : 180°. Les médiatrices se coupent en O, centre du cercle qui passe par A, B et C.</p>
      </>
    );
  if (f === 'symetrie')
    return (
      <>
        <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Un triangle et son symétrique par rapport à O">
          <polygon points="25,75 65,95 45,45" fill="#1553c1" fillOpacity="0.2" stroke="#1553c1" strokeWidth="1.5" />
          <polygon points="195,45 155,25 175,75" fill="#c0392b" fillOpacity="0.2" stroke="#c0392b" strokeWidth="1.5" />
          <path d="M25 75 L195 45" stroke="#17823b" strokeDasharray="4 3" />
          <path d="M65 63 l3 9 M150 48 l3 9" stroke="#17823b" strokeWidth="1.4" />
          <circle cx="110" cy="60" r="3" fill={bleu} />
          <path d="M96 40 A24 24 0 0 1 132 50" fill="none" stroke="#b9650b" strokeWidth="1.5" />
          <path d="M133 55 l-7 -5 l8 -4 Z" fill="#b9650b" />
          <g fontSize="10" fontWeight="700" fill={bleu}>
            <text x="12" y="78">A</text>
            <text x="200" y="44">A′</text>
            <text x="106" y="76">O</text>
          </g>
        </svg>
        <p className="gd-note">O est le milieu de [AA′]. Un demi-tour autour de O amène la figure bleue sur la figure rouge.</p>
      </>
    );
  const s = S[f] ?? S.libre;
  const p = s.pts.split(' ').map((x) => x.split(',').map(Number));
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label={`Schéma : ${F.NOM_FAMILLE[f]}`}>
        <polygon points={s.pts} fill="#1553c1" fillOpacity="0.15" stroke={bleu} strokeWidth="1.6" />
        {s.diag && (
          <>
            <path d={`M${p[0]} L${p[2]}`} stroke="#c2255c" strokeWidth="1.2" />
            <path d={`M${p[1]} L${p[3]}`} stroke="#17823b" strokeWidth="1.2" />
          </>
        )}
        {s.droit && <path d={`M${p[0][0] + 9} ${p[0][1]} v-9 h-9`} fill="none" stroke="#c0392b" />}
        {s.h && <path d={`M${p[3]} V${p[0][1]}`} stroke="#c2255c" strokeDasharray="4 3" />}
        <g fontSize="10" fontWeight="700" fill={bleu} textAnchor="middle">
          {p.map(([x, y], i) => (
            <text key={i} x={x + (x < 110 ? -8 : x > 110 ? 8 : 0)} y={y + (y > 60 ? 11 : -4)}>
              {F.NOMS[i]}
            </text>
          ))}
          {s.h && (
            <text x={p[3][0] + 8} y="62" fill="#c2255c">
              h
            </text>
          )}
        </g>
      </svg>
      <p className="gd-note">{s.note}</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`);
}

const kitFigures = {
  moteur: moteurFigures,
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
  schemaTitre: 'Schéma de référence',
  apresEnregistrement,
  graphique: false,
  libre: 'Mode libre : choisis une figure, déforme-la, cherche des contre-exemples et regarde l’objet réel changer de forme.',
};
export default kitFigures;
