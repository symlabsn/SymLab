'use client';
// Kit « puissances et grandeurs » (Maths 5e, A1) : arbre, dalle et cuve, pliage.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Box, Eye, Layers, Minus, Plus, Square, Trees } from 'lucide-react';
import { moteurPuissances } from '@/lab-engine/models/puissances/moteur';
import * as P from '@/lab-engine/models/puissances/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../puissances/Vue2D';
import { creerInteractions } from '../puissances/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../puissances/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des puissances en 3D…</div> });

function Outils({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const st = (id, label, Icon) => <Bouton id={`station-${id}`} label={label} Icon={Icon} onClick={() => actions.allerA(id)} on={p.station === id} />;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les puissances">
      {st('arbre', 'Arbre', Trees)}
      {st('aires', 'Dalle et cuve', Square)}
      {st('pliage', 'Papier plié', Layers)}
      <Separateur />
      {p.station === 'arbre' && (
        <>
          <Bouton id="moins" label="Une division de moins" Icon={Minus} onClick={() => actions.pas('n', -1)} desactive={p.n === 0} />
          <Bouton id="plus" label="Une division de plus" Icon={Plus} onClick={() => actions.pas('n', 1)} />
        </>
      )}
      {p.station === 'aires' && (
        <>
          <Bouton id="carre" label="Carré : a²" Icon={Square} onClick={() => actions.dim(2)} on={p.dim === 2} />
          <Bouton id="cube" label="Cube : a³" Icon={Box} onClick={() => actions.dim(3)} on={p.dim === 3} />
        </>
      )}
      {p.station === 'pliage' && (
        <>
          <Bouton id="deplier" label="Déplier" Icon={Minus} onClick={() => actions.pas('plis', -1)} desactive={p.plis === 0} />
          <Bouton id="plier" label="Plier en deux" Icon={Plus} onClick={() => actions.pas('plis', 1)} desactive={p.plis === P.BORNES.plis[1]} />
        </>
      )}
      {p.station !== 'pliage' && <Bouton id="mesures" label="Nombres" Icon={Eye} onClick={() => actions.montrer()} on={p.montrer} />}
    </div>
  );
}

function EnCours({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (p.station === 'arbre') return <Frise titre={`${P.ecrire(p.a, p.n)} = ${P.developper(p.a, p.n)}`} note={`${P.grand(r.bouts)} bout${r.bouts > 1 ? 's' : ''} de branches ; ${p.a} × ${p.n} vaut ${p.a * p.n}`} />;
  if (p.station === 'aires') return <Frise titre={`${P.ecrire(p.cote, p.dim)} = ${P.developper(p.cote, p.dim)}`} note={`${P.grand(r.mesure)} ${p.dim === 2 ? 'm²' : 'm³'} : ${r.mesure < p.cote ? 'plus petit' : r.mesure > p.cote ? 'plus grand' : 'égal'}${r.mesure === p.cote ? ' au' : ' que le'} nombre ${P.grand(p.cote)}`} />;
  const { dessous, dessus } = P.situer(r.epaisseur);
  return <Frise titre={`0,1 mm × ${P.ecrire(2, p.plis)} = ${P.longueur(r.epaisseur)}`} note={`${dessous ? `plus que : ${dessous.nom}` : 'encore très mince'}${dessus ? ` ; prochain repère : ${dessus.nom}` : ' ; tu as dépassé la Lune'}`} />;
}

function MesuresDirectes({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (p.station === 'arbre')
    return (
      <>
        <Carte id="bouts" Icon={Trees} titre="Bouts de branches" source={P.ecrire(p.a, p.n)} valeur={P.grand(r.bouts)} />
        <Carte id="produit" Icon={Eye} titre="À ne pas confondre" source={`${p.a} × ${p.n}`} valeur={String(p.a * p.n)} />
      </>
    );
  if (p.station === 'aires') return <Carte id="mesure" Icon={p.dim === 2 ? Square : Box} titre={p.dim === 2 ? 'Aire de la dalle' : 'Volume de la cuve'} source={P.developper(p.cote, p.dim)} valeur={`${P.grand(r.mesure)} ${p.dim === 2 ? 'm²' : 'm³'}`} />;
  return (
    <>
      <Carte id="epaisseur" Icon={Layers} titre="Épaisseur" source={`0,1 mm × ${P.ecrire(2, p.plis)}`} valeur={P.longueur(r.epaisseur)} />
      <Carte id="ordre" Icon={Eye} titre="Ordre de grandeur" source={`entre 10${P.exposant(r.ordre)} m et 10${P.exposant(r.ordre + 1)} m`} valeur={`10${P.exposant(r.ordre)} m`} />
    </>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const D = { arbre: 'arbre-puissances', aires: 'dalle-cuve', pliage: 'papier-plie' };
  return (
    <div className="rg">
      <div className="rg-bloc">
        {p.station === 'arbre' && (
          <>
            <p className="rg-label">Base et exposant</p>
            <Curseur id="a" nom="Base a" valeur={p.a} min={2} max={5} onChange={(v) => actions.regler('a', v)} />
            <Curseur id="n" nom="Exposant n" valeur={p.n} min={0} max={P.exposantMax(p.a)} onChange={(v) => actions.regler('n', v)} />
          </>
        )}
        {p.station === 'aires' && (
          <>
            <p className="rg-label">Côté et exposant</p>
            <Curseur id="cote" nom="Côté a" valeur={p.cote} min={0.1} max={2.5} pas={0.1} texte={`${P.grand(p.cote)} m`} onChange={(v) => actions.regler('cote', v)} />
            <Puces options={[[2, 'a² : dalle'], [3, 'a³ : cuve']]} valeur={p.dim} attribut="dim" onChange={actions.dim} />
          </>
        )}
        {p.station === 'pliage' && (
          <>
            <p className="rg-label">Nombre de plis</p>
            <Curseur id="plis" nom="Plis" valeur={p.plis} min={0} max={42} onChange={(v) => actions.regler('plis', v)} />
          </>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : D[p.station]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 96" className="gf-schema" role="img" aria-label="Deux au cube : trois divisions en deux branches, huit bouts">
        <g stroke="#7a4f2c" strokeWidth="2.4" fill="none" strokeLinecap="round">
          <path d="M70 92 V70 M70 70 L38 48 M70 70 L102 48 M38 48 L22 28 M38 48 L54 28 M102 48 L86 28 M102 48 L118 28" />
          <path strokeWidth="1.4" d="M22 28 L14 10 M22 28 L30 10 M54 28 L46 10 M54 28 L62 10 M86 28 L78 10 M86 28 L94 10 M118 28 L110 10 M118 28 L126 10" />
        </g>
        {[14, 30, 46, 62, 78, 94, 110, 126].map((x) => (
          <circle key={x} cx={x} cy="8" r="4" fill="#f0a020" />
        ))}
        <text x="138" y="34" fontSize="13" fontWeight="700" fill="#0a2257">2³ = 2 × 2 × 2</text>
        <text x="138" y="52" fontSize="13" fontWeight="700" fill="#0a2257">= 8</text>
        <text x="138" y="72" fontSize="9" fill="#0a2257">2 : base ; 3 : exposant</text>
      </svg>
      <p className="gd-note">aⁿ est le produit de n facteurs égaux à a. Par convention a⁰ = 1 (a non nul) et a¹ = a.</p>
    </>
  );
}

const kitPuissances = {
  moteur: moteurPuissances,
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
  schemaTitre: 'Lire une puissance',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  libre: 'Mode libre : fais pousser des arbres, compare carrés et cubes, plie la feuille jusqu’à la Lune.',
};
export default kitPuissances;
