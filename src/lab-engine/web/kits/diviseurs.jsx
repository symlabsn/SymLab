'use client';
// Kit « multiples et diviseurs » (Maths 5e, A2) : oranges à ranger, grille des 100 nombres, arbre
// de facteurs, banc à carreler (PGCD) et gare routière (PPCM).
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bus, Citrus, Clock, Grid2x2, Hash, ListTree, Minus, Plus, RotateCcw, Rows3, Sigma } from 'lucide-react';
import { moteurDiviseurs } from '@/lab-engine/models/diviseurs/moteur';
import * as D from '@/lab-engine/models/diviseurs/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../diviseurs/Vue2D';
import { creerInteractions } from '../diviseurs/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../diviseurs/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement des multiples et diviseurs en 3D…</div> });
const OBJET = { jetons: 'jetons', grille: 'grille-nombres', facteurs: 'arbre-facteurs', carrelage: 'sol-carrelage', cars: 'cars-rapides' };

function Outils({ store, actions }) {
  const d = useStore(store, (s) => s.montage);
  const st = (id, label, Icon) => <Bouton id={`scene-${id}`} label={label} Icon={Icon} onClick={() => actions.scene(id)} on={d.scene === id} />;
  const n = d.noeuds[d.noeud];
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
      {st('jetons', 'Oranges', Citrus)}
      {st('grille', 'Grille', Hash)}
      {st('facteurs', 'Facteurs', ListTree)}
      {st('carrelage', 'Carrelage', Grid2x2)}
      {st('cars', 'Cars', Bus)}
      <Separateur />
      {d.scene === 'jetons' && (
        <>
          <Bouton id="moins" label="Une par ligne en moins" Icon={Minus} onClick={() => actions.pas('colonnes', -1)} desactive={d.colonnes <= 1} />
          <Bouton id="plus" label="Une par ligne en plus" Icon={Plus} onClick={() => actions.pas('colonnes', 1)} desactive={d.colonnes >= d.n} />
        </>
      )}
      {d.scene === 'carrelage' && (
        <>
          <Bouton id="moins" label="Carreau plus petit" Icon={Minus} onClick={() => actions.pas('c', -1)} desactive={d.c <= 1} />
          <Bouton id="plus" label="Carreau plus grand" Icon={Plus} onClick={() => actions.pas('c', 1)} />
        </>
      )}
      {d.scene === 'grille' && (
        <>
          <Bouton id="multiples" label="Multiples" onClick={() => actions.crible(false)} on={!d.crible} />
          <Bouton id="crible" label="Crible" onClick={() => actions.crible(true)} on={d.crible} />
          {(d.crible ? D.PREMIERS_CRIBLE : D.TABLES).map((k) => (
            <Bouton key={k} id={`table-${k}`} label={`× ${k}`} onClick={() => actions.table(k)} on={d.tables.includes(k)} />
          ))}
        </>
      )}
      {d.scene === 'facteurs' && (
        <>
          {D.PREMIERS.map((k) => (
            <Bouton key={k} id={`couper-${k}`} label={`÷ ${k}`} onClick={() => actions.couper(k)} desactive={!n || !!n.enfants || k > n.v} />
          ))}
          <Bouton id="recommencer" label="Effacer" Icon={RotateCcw} onClick={() => actions.recommencer()} desactive={d.noeuds.length < 2} />
        </>
      )}
      {d.scene === 'cars' && (
        <>
          <Bouton id="prochain" label="Prochain départ" Icon={Clock} onClick={() => actions.prochain()} />
          <Bouton id="prochain-a" label="Départ A" Icon={Bus} onClick={() => actions.prochain('A')} />
          <Bouton id="prochain-b" label="Départ B" Icon={Bus} onClick={() => actions.prochain('B')} />
          <Bouton id="six-heures" label="6 h 00" Icon={RotateCcw} onClick={() => actions.regler('minute', 0)} desactive={d.minute === 0} />
        </>
      )}
    </div>
  );
}

function EnCours({ store }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (d.scene === 'jetons') return <Frise titre={`${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}`} note={r.rectangle ? `${d.colonnes} divise ${d.n}, et ${d.n} est un multiple de ${d.colonnes}` : `reste ${r.reste} : ${d.colonnes} ne divise pas ${d.n}`} />;
  if (d.scene === 'carrelage') return <Frise titre={r.exact ? `${r.nL} × ${r.nl} = ${r.entiers} carreaux, sans coupe` : `Il manque ${[r.resteL && `${r.resteL} cm en longueur`, r.restel && `${r.restel} cm en largeur`].filter(Boolean).join(' et ')}`} note={r.exact ? `${d.c} divise ${d.L} et ${d.l}` : `carreau de ${d.c} cm sur un plateau de ${d.L} cm × ${d.l} cm`} />;
  if (d.scene === 'facteurs') return <Frise titre={r.ecriture} note={r.complet ? 'tous les facteurs sont premiers' : `à couper : ${d.noeuds[d.noeud]?.v ?? '…'}`} />;
  if (d.scene === 'cars') return <Frise titre={`${D.heure(d.minute)} · minute ${d.minute}`} note={r.ensemble ? (d.minute ? `multiple commun de ${d.a} et ${d.b}` : 'premier départ, les deux cars ensemble') : r.departA ? `${d.minute} est un multiple de ${d.a}` : r.departB ? `${d.minute} est un multiple de ${d.b}` : 'aucun départ à cette minute'} />;
  if (!d.tables.length) return <Frise titre={d.crible ? 'Crible d’Ératosthène' : 'Choisis un nombre'} note={d.crible ? 'barre les multiples de 2, puis de 3, de 5 et de 7' : 'ses multiples vont monter'} />;
  return <Frise titre={d.crible ? `Il reste ${r.retenus.length} nombres` : `Multiples de ${d.tables.join(' et de ')}`} note={d.crible ? `multiples de ${d.tables.join(', ')} barrés` : r.retenus.length ? `${r.retenus.slice(0, 6).join(', ')}${r.retenus.length > 6 ? '…' : ''}` : 'aucun jusqu’à 100'} />;
}

function MesuresDirectes({ store }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (d.scene === 'jetons')
    return (
      <>
        <Carte id="lignes" Icon={Rows3} titre="Lignes complètes" source={`${d.n} oranges, ${d.colonnes} par ligne`} valeur={String(r.lignes)} />
        <Carte id="reste" Icon={Minus} titre="Oranges restantes" source="dans la bassine" valeur={String(r.reste)} />
      </>
    );
  if (d.scene === 'carrelage')
    return (
      <>
        <Carte id="entiers" Icon={Grid2x2} titre="Carreaux entiers" source={`${r.nL} sur la longueur × ${r.nl} sur la largeur`} valeur={String(r.entiers)} />
        <Carte id="chute-L" Icon={Minus} titre="Chute sur la longueur" source={`plateau de ${d.L} cm`} valeur={`${r.resteL} cm`} />
        <Carte id="chute-l" Icon={Minus} titre="Chute sur la largeur" source={`plateau de ${d.l} cm`} valeur={`${r.restel} cm`} />
      </>
    );
  if (d.scene === 'grille') return <Carte id="retenus" Icon={Hash} titre={d.crible ? 'Nombres restants' : 'Multiples communs'} source={d.tables.length ? `tables : ${d.tables.join(', ')}` : 'aucune table'} valeur={String(r.retenus.length)} />;
  if (d.scene === 'facteurs') return <Carte id="ecriture" Icon={Sigma} titre="Écriture" source={r.complet ? 'facteurs premiers' : 'à continuer'} valeur={r.ecriture} />;
  return (
    <>
      <Carte id="heure" Icon={Clock} titre="Heure" source={`minute ${d.minute}`} valeur={D.heure(d.minute)} />
      <Carte id="depart" Icon={Bus} titre="Au départ" source={`A : ${d.a} min ; B : ${d.b} min`} valeur={r.ensemble ? 'A et B' : r.departA ? 'A' : r.departB ? 'B' : 'aucun'} />
    </>
  );
}

function Criteres({ n }) {
  return (
    <div className="rg-bloc" data-criteres={n}>
      <p className="rg-label">{n} est-il divisible par… ?</p>
      <ul className="dv-criteres">
        {D.criteres(n).map((c) => (
          <li key={c.k} data-ok={c.ok ? 'oui' : 'non'}>
            <strong>{c.k}</strong>
            <span>{c.ok ? 'oui' : 'non'}</span>
            <small>{c.raison}</small>
          </li>
        ))}
      </ul>
      <p className="gd-note">{D.estPremier(n) ? `${n} est un nombre premier.` : `Diviseurs : ${D.diviseurs(n).join(', ')}.`}</p>
    </div>
  );
}

function Reglages({ store, actions }) {
  const d = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const champ = (k, label, unite = '', valeur = d[k]) => (
    <label className="gf-angle-cible" key={k}>
      <span>{label}</span>
      <input type="number" min={D.LIMITES[k][0]} max={D.LIMITES[k][1]} step="1" inputMode="numeric" value={valeur} data-reglage={k} onChange={(e) => e.target.value !== '' && actions.regler(k, Number(e.target.value))} />
      {unite && <span>{unite}</span>}
    </label>
  );
  const iSol = D.SOLS.findIndex(([L, l]) => L === d.L && l === d.l);
  const n = d.noeuds[0].v;
  return (
    <div className="rg">
      <div className="rg-bloc">
        {d.scene === 'jetons' && (
          <>
            <p className="rg-label">Oranges (de 1 à 60)</p>
            {champ('n', 'Nombre d’oranges')}
            {champ('colonnes', 'Oranges par ligne')}
          </>
        )}
        {d.scene === 'carrelage' && (
          <>
            <p className="rg-label">Plateau et carreaux (en cm)</p>
            <label className="gf-angle-cible">
              <span>Plateau</span>
              <select value={iSol >= 0 ? String(iSol) : ''} data-reglage="sol" onChange={(e) => e.target.value !== '' && actions.sol(Number(e.target.value))}>
                <option value="">(le mien)</option>
                {D.SOLS.map(([L, l], i) => (
                  <option key={i} value={String(i)}>{`${L} cm × ${l} cm`}</option>
                ))}
              </select>
            </label>
            {champ('L', 'Longueur', 'cm')}
            {champ('l', 'Largeur', 'cm')}
            {champ('c', 'Côté du carreau', 'cm')}
          </>
        )}
        {d.scene === 'grille' && (
          <>
            <p className="rg-label">Nombre regardé</p>
            {champ('choisi', 'Nombre (1 à 100)')}
          </>
        )}
        {d.scene === 'facteurs' && (
          <>
            <p className="rg-label">Nombre à décomposer</p>
            <Puces options={D.NOMBRES.map((x) => [x, String(x)])} valeur={n} attribut="nombre" onChange={(v) => actions.regler('nombre', v)} />
            {champ('nombre', 'Un autre (2 à 400)', '', n)}
          </>
        )}
        {d.scene === 'cars' && (
          <>
            <p className="rg-label">Intervalles entre deux départs</p>
            <Curseur id="a" nom="Ligne A" valeur={d.a} min={4} max={30} texte={`${d.a} min`} onChange={(v) => actions.regler('a', v)} />
            <Curseur id="b" nom="Ligne B" valeur={d.b} min={4} max={30} texte={`${d.b} min`} onChange={(v) => actions.regler('b', v)} />
            <Puces options={D.LIGNES.map(([a, b], i) => [i, `${a} et ${b}`])} valeur={D.LIGNES.findIndex(([a, b]) => a === d.a && b === d.b)} attribut="lignes" onChange={actions.lignes} />
            <Curseur id="minute" nom="Minute" valeur={d.minute} min={0} max={Math.max(180, 3 * D.ppcm(d.a, d.b) > 900 ? 900 : 3 * D.ppcm(d.a, d.b))} texte={D.heure(d.minute)} onChange={(v) => actions.regler('minute', v)} />
          </>
        )}
      </div>
      {d.scene === 'grille' && <Criteres n={d.choisi} />}
      {d.scene === 'facteurs' && <Criteres n={(d.noeuds[d.noeud] ?? d.noeuds[0]).v} />}
      <Presentation type={sel && equipement(sel) ? sel : OBJET[d.scene]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 100" className="gf-schema" role="img" aria-label="14 oranges rangées par 4 : 3 lignes et 2 oranges restantes">
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={20 + (i % 4) * 18} cy={18 + Math.floor(i / 4) * 18} r="7" fill={i >= 12 ? '#fbd9a5' : '#f39a1f'} stroke="#b5651d" />
        ))}
        <text x="100" y="40" fontSize="11" fill="#0a2257">14 = 4 × 3 + 2</text>
        <text x="100" y="58" fontSize="9" fill="#0a2257">dividende = diviseur × quotient + reste</text>
        <text x="100" y="74" fontSize="9" fill="#0a2257">reste plus petit que le diviseur</text>
      </svg>
      <p className="gd-note">c divise n quand le reste est 0. Un nombre premier a exactement deux diviseurs : 1 et lui-même. PGCD : plus grand diviseur commun ; PPCM : plus petit multiple commun non nul.</p>
    </>
  );
}

const kitDiviseurs = {
  moteur: moteurDiviseurs,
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
  schemaTitre: 'Division euclidienne',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : range, marque, coupe, carrelle et synchronise avec tes propres nombres.',
};

export default kitDiviseurs;
