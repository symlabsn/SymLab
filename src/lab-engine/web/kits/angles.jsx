'use client';
// Kit « angles » (Maths 5e, G2) : trois demi-droites autour d'un point, deux droites et une
// sécante, passage à niveau.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Check, Eye, Magnet, RotateCcw, Slash, Sun, TrainFront, Triangle } from 'lucide-react';
import { moteurAngles } from '@/lab-engine/models/angles/moteur';
import * as A from '@/lab-engine/models/angles/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../angles/Vue2D';
import { creerInteractions } from '../angles/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../angles/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des angles en 3D…</div> });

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

function Outils({ store, actions }) {
  const a = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined}>
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les angles">
      {b('station-point', 'Autour d’un point', Sun, () => actions.allerA('point'), a.station === 'point')}
      {b('station-secante', 'Deux droites et une sécante', Slash, () => actions.allerA('secante'), a.station === 'secante')}
      {b('station-objet', 'Objet réel : passage à niveau', TrainFront, () => actions.allerA('objet'), a.station === 'objet')}
      <span className="am-separateur" aria-hidden="true" />
      {a.station !== 'objet' && b('mesures', 'Mesures', Eye, () => actions.montrer(), a.montrer)}
      {a.station !== 'objet' && b('aimant', 'Caler tous les 5°', Magnet, () => actions.aimant(), a.aimant)}
      {a.station !== 'objet' && b('remettre', 'Remettre', RotateCcw, () => actions.remettre())}
    </div>
  );
}

function EnCours({ store, actions }) {
  const a = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (a.station !== 'secante' || a.paire.length < 2) {
    const nom = A.nomSomme(r.aoc);
    const [titre, note] =
      a.station === 'point'
        ? [nom ? `Angles adjacents ${nom}` : 'Angles adjacents', nom ? `leur somme vaut ${r.aoc}°` : 'même sommet O, un côté commun [OB) : fais tourner les baguettes']
        : a.station === 'objet'
          ? ['Passage à niveau', r.paralleles ? 'les angles correspondants sont égaux : les rails sont parallèles' : 'les angles correspondants sont différents : rends les droites parallèles sur la planche']
          : ['Deux droites et une sécante', a.paire.length ? 'touche un deuxième angle' : 'touche deux angles numérotés pour étudier leur relation'];
    return (
      <div className="lb-fil cu-frise fg-nature" aria-live="polite">
        <strong className="cu-frise-texte qs-eau">
          {titre}
          <small>{note}</small>
        </strong>
      </div>
    );
  }
  const vraie = A.relationDe(...a.paire);
  const connue = a.trouvees.includes(vraie);
  return (
    <div className="lb-fil pg-panneau" data-paire={[...a.paire].sort().join('-')} aria-live="polite">
      <strong className="pg-nom">
        Angles {[...a.paire].sort().join(' et ')}
        <small> · {connue ? A.NOM_RELATION[vraie] : 'comment s’appelle cette paire ?'}</small>
      </strong>
      {!connue && vraie !== 'autre' && (
        <div className="pg-choix" role="group" aria-label="Relation entre les deux angles">
          {A.RELATIONS.map((x) => (
            <button key={x} type="button" className="pg-bouton" data-relation={x} onClick={() => actions.nommer(x)}>
              {A.NOM_RELATION[x]}
            </button>
          ))}
        </div>
      )}
      {vraie === 'autre' && <small>Cette paire n’a pas de nom au programme. Essaie une autre paire.</small>}
    </div>
  );
}

const carte = (id, titre, source, valeur) => (
  <div className="md-carte" data-mesure={id} key={id}>
    <span className="md-icone" aria-hidden="true">
      <Triangle size={18} />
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
  const a = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (a.station === 'point')
    return (
      <>
        {carte('aob', 'Angle AOB', 'de [OA) à [OB)', `${r.aob}°`)}
        {carte('boc', 'Angle BOC', 'de [OB) à [OC)', `${r.boc}°`)}
        {carte('aoc', 'Somme', 'angle AOC', `${r.aoc}°`)}
      </>
    );
  return (
    <>
      <table className="qs-table fg-table">
        <tbody>
          {[['En A, sur (d₁)', 0], ['En B, sur (d₂)', 4]].map(([nom, k]) => (
            <tr key={k}>
              <th scope="row">{nom}</th>
              <td>
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} data-angle={n + k}>
                    {n + k} : {r.angles[n + k - 1]}°
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="gf-relations">
        {A.RELATIONS.map((x) => (
          <li key={x} data-trouvee={a.trouvees.includes(x) ? x : undefined} style={a.trouvees.includes(x) ? undefined : { opacity: 0.45 }}>
            {a.trouvees.includes(x) && <Check size={13} aria-hidden="true" />} {A.NOM_RELATION[x]}
          </li>
        ))}
      </ul>
    </>
  );
}

function Curseur({ nom, valeur, min, max, pas, onChange, id }) {
  return (
    <label className="rg-rangee">
      <span style={{ minWidth: 92, fontWeight: 700 }}>{nom}</span>
      <input type="range" min={min} max={max} step={pas} value={valeur} data-reglage={id} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{valeur}°</output>
    </label>
  );
}
function Reglages({ store, actions }) {
  const a = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const pas = a.aimant ? 5 : 1;
  return (
    <div className="rg">
      <div className="rg-bloc">
        {a.station === 'point' ? (
          <>
            <p className="rg-label">Direction des demi-droites</p>
            {a.rayons.map((d, i) => (
              <Curseur key={i} id={`rayon-${'ABC'[i]}`} nom={`[O${'ABC'[i]})`} valeur={d} min={0} max={180} pas={pas} onChange={(v) => actions.rayon(i, v)} />
            ))}
          </>
        ) : (
          <>
            <p className="rg-label">Direction des droites</p>
            <Curseur id="d1" nom="(d₁)" valeur={a.d1} min={-25} max={25} pas={pas} onChange={(v) => actions.droite('d1', v)} />
            <Curseur id="d2" nom="(d₂)" valeur={a.d2} min={-25} max={25} pas={pas} onChange={(v) => actions.droite('d2', v)} />
            <Curseur id="s" nom="sécante (s)" valeur={a.s} min={45} max={135} pas={pas} onChange={(v) => actions.secante(v)} />
          </>
        )}
      </div>
      {a.station === 'secante' && (
        <div className="rg-bloc">
          <p className="rg-label">Choisir deux angles</p>
          <div className="rg-rangee">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button key={n} type="button" className={`rg-puce${a.paire.includes(n) ? ' rg-puce--on' : ''}`} aria-pressed={a.paire.includes(n)} data-angle-choix={n} onClick={() => actions.choisir(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'demi-droites'} />
    </div>
  );
}

function Schema() {
  const t = (x, y, s, c = '#0a2257') => (
    <text x={x} y={y} fontSize="10" fontWeight="700" fill={c} textAnchor="middle">
      {s}
    </text>
  );
  return (
    <>
      <svg viewBox="0 0 220 120" className="gf-schema" role="img" aria-label="Deux droites parallèles coupées par une sécante ; angles 1 à 8">
        <g stroke="#1553c1" strokeWidth="1.8">
          <path d="M10 38 H210 M10 88 H210" />
        </g>
        <path d="M80 118 L142 8" stroke="#c0392b" strokeWidth="1.8" />
        {t(142, 32, '1')}
        {t(112, 32, '2')}
        {t(108, 53, '3', '#17823b')}
        {t(134, 53, '4')}
        {t(113, 82, '5', '#17823b')}
        {t(84, 82, '6')}
        {t(80, 104, '7')}
        {t(106, 104, '8')}
        {t(202, 32, '(d₁)', '#1553c1')}
        {t(202, 82, '(d₂)', '#1553c1')}
        {t(152, 14, '(s)', '#c0392b')}
      </svg>
      <p className="gd-note">3 et 5 : alternes-internes. 1 et 7 : alternes-externes. 1 et 5 : correspondants. 1 et 3 : opposés par le sommet. Si (d₁) et (d₂) sont parallèles, les angles alternes-internes, alternes-externes et correspondants sont égaux ; et réciproquement.</p>
    </>
  );
}

const kitAngles = {
  moteur: moteurAngles,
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
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  libre: 'Mode libre : fais tourner les baguettes, compare les huit angles, puis va voir le passage à niveau.',
};
export default kitAngles;
