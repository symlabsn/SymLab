'use client';
// Kit « prisme droit » (Maths 5e, G9) : solide en carton, patron, couches, étal.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Box, Eye, Layers, Package, PackageOpen, RotateCcw, Store, Trash2 } from 'lucide-react';
import { nf } from '@/lab-engine/models/figures/modele';
import { moteurPrisme } from '@/lab-engine/models/prisme/moteur';
import * as P from '@/lab-engine/models/prisme/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../prisme/Vue2D';
import { creerInteractions } from '../prisme/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../prisme/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement du prisme en 3D…</div> });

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
  const p = useStore(store, (s) => s.montage);
  const objet = p.station === 'objet';
  const b = (id, label, Icon, onClick, on = false) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on || undefined}>
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur le prisme">
      {b('station-etabli', 'Établi', Box, () => actions.allerA('etabli'), !objet)}
      {b('station-objet', 'Objet réel : l’étal', Store, () => actions.allerA('objet'), objet)}
      <span className="am-separateur" aria-hidden="true" />
      {!objet && b('deplier', p.depliage === 1 ? 'Replier' : 'Déplier le patron', p.depliage === 1 ? Package : PackageOpen, () => actions.deplier(p.depliage === 1 ? 0 : 1), p.depliage === 1)}
      {!objet && b('poser', p.debout ? 'Poser sur une face latérale' : 'Poser sur une base', RotateCcw, () => actions.poser())}
      {!objet && b('couche', 'Ajouter une couche', Layers, () => actions.couche(1))}
      {!objet && p.couches > 0 && b('vider', 'Vider', Trash2, () => actions.couche(-20))}
      {!objet && b('mesures', 'Longueurs', Eye, () => actions.montrer(), p.montrer)}
    </div>
  );
}

function EnCours({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const face = useStore(store, (s) => s.extra?.face ?? null);
  if (p.station === 'etabli' && face) {
    const role = p.roles[face];
    return (
      <div className="lb-fil pg-panneau" data-face-choisie={face} aria-live="polite">
        <strong className="pg-nom">
          Face choisie
          <small> · {role ? (role === 'base' ? `base : ${nf(r.aireBase)} cm²` : `face latérale : ${nf(r.cotes[Number(face.slice(5)) - 1])} × ${nf(p.h)} cm`) : 'base ou face latérale ?'}</small>
        </strong>
        {!role && (
          <div className="pg-choix" role="group" aria-label="Rôle de la face">
            <button type="button" className="pg-bouton" data-role="base" onClick={() => actions.classer('base')}>
              une base
            </button>
            <button type="button" className="pg-bouton" data-role="laterale" onClick={() => actions.classer('laterale')}>
              une face latérale
            </button>
          </div>
        )}
      </div>
    );
  }
  const total = P.nomsFaces(p).length;
  const faites = Object.keys(p.roles).length;
  const [titre, note] =
    p.station === 'objet'
      ? ['La boîte de la vendeuse', `${nf(r.aireTotale)} cm² de carton pour ${nf(r.volume)} cm³`]
      : p.couches
        ? [`${p.couches} couche${p.couches > 1 ? 's' : ''} de ${nf(r.aireBase)} cm³`, `${nf(p.couches * r.aireBase)} cm³ rangés sur ${nf(r.volume)} cm³`]
        : p.depliage === 1
          ? ['Patron ouvert', `grand rectangle : ${nf(r.perimetre)} cm (périmètre de la base) sur ${nf(p.h)} cm`]
          : [`Prisme droit à base ${P.NOM_BASE[p.base]}`, faites === total ? `${r.faces} faces, ${r.aretes} arêtes, ${r.sommets} sommets` : `touche une face pour dire son rôle (${faites} sur ${total})`];
  return (
    <div className="lb-fil cu-frise fg-nature" aria-live="polite">
      <strong className="cu-frise-texte qs-eau">
        {titre}
        <small>{note}</small>
      </strong>
    </div>
  );
}

const carte = (id, titre, source, valeur) => (
  <div className="md-carte" data-mesure={id} key={id}>
    <span className="md-icone" aria-hidden="true">
      <Box size={18} />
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
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <>
      {carte('perimetre', 'Périmètre de la base', r.cotes.map((c) => nf(c)).join(' + '), `${nf(r.perimetre)} cm`)}
      {carte('aire-base', 'Aire de la base', P.NOM_BASE[p.base], `${nf(r.aireBase)} cm²`)}
      {carte('laterale', 'Aire latérale', `${nf(r.perimetre)} × ${nf(p.h)}`, `${nf(r.aireLaterale)} cm²`)}
      {carte('totale', 'Aire totale', 'avec les deux bases', `${nf(r.aireTotale)} cm²`)}
      {carte('volume', 'Volume', `${nf(r.aireBase)} × ${nf(p.h)}`, `${nf(r.volume)} cm³`)}
    </>
  );
}

function Curseur({ nom, valeur, bornes, onChange, id }) {
  return (
    <label className="rg-rangee">
      <span style={{ minWidth: 112, fontWeight: 700 }}>{nom}</span>
      <input type="range" min={bornes[0]} max={bornes[1]} step={P.PAS} value={valeur} data-reglage={id} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{nf(valeur)} cm</output>
    </label>
  );
}
function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const nomA = p.base === 'trapeze' ? 'Grande base' : p.base === 'triangle' ? 'Côté posé' : 'Côté';
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="rg-label">Forme de la base</p>
        <div className="rg-rangee">
          {P.BASES.map((b) => (
            <button key={b} type="button" className={`rg-puce${p.base === b ? ' rg-puce--on' : ''}`} aria-pressed={p.base === b} data-base={b} onClick={() => actions.base(b)}>
              {P.NOM_BASE[b]}
            </button>
          ))}
        </div>
      </div>
      <div className="rg-bloc">
        <p className="rg-label">Dimensions</p>
        <Curseur id="a" nom={nomA} valeur={p.a} bornes={P.BORNES.a} onChange={(v) => actions.regler('a', v)} />
        {p.base !== 'hexagone' && <Curseur id="b" nom={p.base === 'rectangle' || p.base === 'triangle-rectangle' ? 'Autre côté' : 'Hauteur de la base'} valeur={p.b} bornes={p.base === 'losange' ? [3, p.a] : P.BORNES.b} onChange={(v) => actions.regler('b', v)} />}
        <Curseur id="h" nom="Hauteur du prisme" valeur={p.h} bornes={P.BORNES.h} onChange={(v) => actions.regler('h', v)} />
      </div>
      {p.station === 'etabli' && (
        <div className="rg-bloc">
          <label className="rg-rangee">
            <span style={{ minWidth: 112, fontWeight: 700 }}>Ouverture</span>
            <input type="range" min={0} max={100} step={5} value={Math.round(p.depliage * 100)} data-reglage="depliage" onChange={(e) => actions.deplier(Number(e.target.value) / 100)} />
            <output>{Math.round(p.depliage * 100)} %</output>
          </label>
        </div>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'prisme-carton'} />
    </div>
  );
}

function Schema() {
  const t = (x, y, s, c = '#0a2257') => (
    <text x={x} y={y} fontSize="9" fontWeight="700" fill={c} textAnchor="middle">
      {s}
    </text>
  );
  return (
    <>
      <svg viewBox="0 0 230 120" className="gf-schema" role="img" aria-label="Prisme droit à base triangulaire et son patron">
        <g stroke="#0a2257" strokeWidth="1.2" strokeLinejoin="round">
          <polygon points="12,88 52,88 24,56" fill="#8db8ea" />
          <polygon points="52,88 84,62 56,30 24,56" fill="#f0b56a" />
          <polygon points="116,40 214,40 214,80 116,80" fill="#f0b56a" />
          <path d="M148 40 V80 M184 40 V80" />
          <polygon points="148,40 184,40 160,14" fill="#8db8ea" />
          <polygon points="148,80 184,80 160,106" fill="#8db8ea" />
        </g>
        {t(30, 80, 'base')}
        {t(56, 62, 'face')}
        {t(74, 84, 'h', '#17823b')}
        {t(106, 63, 'h', '#17823b')}
        {t(165, 63, 'périmètre × h')}
        {t(166, 118, 'base')}
      </svg>
      <p className="gd-note">Aire latérale = périmètre de la base × hauteur. Aire totale = aire latérale + 2 × aire de la base. Volume = aire de la base × hauteur.</p>
    </>
  );
}

const kitPrisme = {
  moteur: moteurPrisme,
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
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : volume ${nf(m.donnees?.volume ?? 0)} cm³, aire totale ${nf(m.donnees?.aireTotale ?? 0)} cm².`),
  graphique: false,
  libre: 'Mode libre : change la base et les dimensions, déplie, remplis, puis va voir ta boîte chez la vendeuse.',
};
export default kitPrisme;
