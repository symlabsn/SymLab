'use client';
// Vues à plat : oranges rangées (reste en clair), grille de 1 à 100, arbre de facteurs, plateau
// carrelé (chute hachurée en rouge), frise des départs de cars.
import { useStore } from 'zustand';
import * as D from '@/lab-engine/models/diviseurs/modele';
import { COULEURS_TABLES } from './couleurs';

const { carrelage, rangement } = D;

const W = 520;
const H = 360;

function Jetons({ d }) {
  const r = rangement(d);
  const lignes = r.lignes + (r.reste ? 1 : 0);
  const p = Math.min((W - 40) / d.colonnes, (H - 60) / Math.max(1, lignes), 46);
  const x0 = (W - p * d.colonnes) / 2;
  const y0 = 30;
  return (
    <>
      {Array.from({ length: d.n }, (_, i) => {
        const li = Math.floor(i / d.colonnes);
        const co = i % d.colonnes;
        const restant = li === r.lignes;
        return <circle key={i} cx={x0 + (co + 0.5) * p} cy={y0 + (li + 0.5) * p} r={p * 0.4} fill={restant ? '#fbd9a5' : '#f39a1f'} stroke="#b5651d" strokeWidth="1" data-jeton={restant ? 'reste' : 'ligne'} />;
      })}
      {r.lignes > 0 && <rect x={x0 - 3} y={y0 - 3} width={p * d.colonnes + 6} height={p * r.lignes + 6} fill="none" stroke={r.rectangle ? '#2fa24f' : '#5b7397'} strokeWidth="2" strokeDasharray={r.rectangle ? '' : '6 4'} rx="6" />}
      <text x={W / 2} y={H - 12} textAnchor="middle" className="pv-dim">
        {`${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}`}
      </text>
    </>
  );
}

function Sol({ d }) {
  const k = carrelage(d);
  const s = Math.min((W - 40) / d.L, (H - 60) / d.l);
  const x0 = (W - d.L * s) / 2;
  const y0 = 24;
  const tuiles = [];
  for (let i = 0; i < k.nL; i++) for (let j = 0; j < k.nl; j++) tuiles.push(<rect key={`${i}-${j}`} x={x0 + i * d.c * s} y={y0 + j * d.c * s} width={d.c * s} height={d.c * s} fill={(i + j) % 2 ? '#9cc3f5' : '#d8e7fb'} stroke="#0a2257" strokeWidth="0.6" />);
  return (
    <>
      <defs>
        <pattern id="dv-hachure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#fde8e6" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#c0392b" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={x0} y={y0} width={d.L * s} height={d.l * s} fill="url(#dv-hachure)" stroke="#0a2257" strokeWidth="2" />
      {tuiles}
      <text x={W / 2} y={y0 + d.l * s + 18} textAnchor="middle" className="pv-dim">
        {`${d.L} cm`}
      </text>
      <text x={x0 - 6} y={y0 + (d.l * s) / 2} textAnchor="end" className="pv-dim">
        {`${d.l} cm`}
      </text>
      <text x={W / 2} y={H - 8} textAnchor="middle" className="pv-dim">
        {k.exact ? `${k.nL} × ${k.nl} = ${k.entiers} carreaux de ${d.c} cm, sans coupe` : `${k.entiers} carreaux entiers ; chute ${k.resteL} cm et ${k.restel} cm (hachures)`}
      </text>
    </>
  );
}

function Grille({ d, r, actions }) {
  const p = 32;
  const x0 = (W - 10 * p) / 2;
  return D.grille.map((n) => {
    const i = n - 1;
    const m = D.marques(d, n);
    const barre = D.barre(d, n);
    const retenu = r.retenus.includes(n);
    const fond = d.crible ? (barre ? '#dfe3ea' : '#f6c75a') : retenu && d.tables.length > 1 ? '#2fa84f' : m.length ? COULEURS_TABLES[d.tables.indexOf(m[0])] : '#f7f0dc';
    const [x, y] = [x0 + (i % 10) * p, 14 + Math.floor(i / 10) * p];
    return (
      <g key={n} className="dv-case" data-case={n} onClick={() => actions.regler('choisi', n)}>
        <rect x={x + 1.5} y={y + 1.5} width={p - 3} height={p - 3} rx="5" fill={fond} stroke={d.choisi === n ? '#c0392b' : '#b9a983'} strokeWidth={d.choisi === n ? 3 : 1} />
        <text x={x + p / 2} y={y + p / 2 + 1} fill={barre ? '#8792a5' : !d.crible && m.length ? '#fff' : '#1b2a44'}>{n}</text>
        {barre && <line x1={x + 6} y1={y + p - 6} x2={x + p - 6} y2={y + 6} stroke="#8792a5" strokeWidth="1.5" />}
      </g>
    );
  });
}

function Facteurs({ d, actions }) {
  const { pos, largeur, etages } = D.placer(d);
  const dx = Math.min(110, (W - 60) / Math.max(1, largeur));
  const dy = Math.min(70, (H - 60) / Math.max(1, etages));
  const q = (id) => {
    const p = pos.get(id);
    return [W / 2 + (p.x - (largeur - 1) / 2) * dx, 34 + p.y * dy];
  };
  return (
    <>
      <rect width={W} height={H} rx="14" fill="#1d4234" />
      {d.noeuds.filter((n) => n.parent !== null).map((n) => {
        const [a, b] = [q(n.parent), q(n.id)];
        return <line key={n.id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#eef3ea" strokeWidth="2" />;
      })}
      {d.noeuds.map((n) => {
        const [x, y] = q(n.id);
        const bout = !n.enfants;
        const premier = D.estPremier(n.v);
        return (
          <g key={n.id} className="dv-case" data-noeud={n.v} onClick={() => actions.choisirNoeud(n.id)}>
            <rect x={x - 24} y={y - 14} width="48" height="28" rx="7" fill={!bout ? '#f7f0dc' : premier ? '#2fa84f' : '#f6c75a'} stroke={bout && !premier && d.noeud === n.id ? '#ffffff' : 'none'} strokeWidth="3" />
            <text x={x} y={y + 1} fill={bout && premier ? '#fff' : '#1b2a44'}>{n.v}</text>
          </g>
        );
      })}
    </>
  );
}

function Cars({ d }) {
  const p = D.ppcm(d.a, d.b);
  const pas = Math.max(60, Math.min(p, 240));
  const t0 = Math.floor(Math.max(0, d.minute - 1) / pas) * pas;
  const X = (t) => 40 + ((t - t0) / pas) * (W - 80);
  const ligne = (nom, k, y, coul) => (
    <g>
      <text x="8" y={y + 5} className="pv-dim">{nom}</text>
      <line x1="40" x2={W - 40} y1={y} y2={y} stroke={coul} strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: Math.floor(pas / k) + 2 }, (_, i) => (Math.ceil(t0 / k) + i) * k).filter((t) => t <= t0 + pas).map((t) => (
        <g key={t} data-depart={`${nom}-${t}`}>
          <circle cx={X(t)} cy={y} r={t % p === 0 ? 11 : 7} fill={t % p === 0 ? '#2fa84f' : '#fff'} stroke={coul} strokeWidth="3" />
          {(pas / k <= 14 || t % p === 0) && <text x={X(t)} y={nom === 'A' ? y - 18 : y + 28} className="pv-dim" textAnchor="middle">{t}</text>}
        </g>
      ))}
    </g>
  );
  return (
    <>
      <text x={W / 2} y="34" textAnchor="middle" className="pv-dim">{`${D.heure(d.minute)} · minute ${d.minute}`}</text>
      {ligne('A', d.a, 140, '#1553c1')}
      {ligne('B', d.b, 220, '#d98a00')}
      <line x1={X(d.minute)} x2={X(d.minute)} y1="70" y2="280" stroke="#c0392b" strokeWidth="3" />
      <text x={W / 2} y={H - 14} textAnchor="middle" className="pv-dim">Rond vert : les deux cars partent ensemble</text>
    </>
  );
}

const NOM = { jetons: 'Oranges rangées en lignes, vues de dessus', grille: 'Grille des nombres de 1 à 100', facteurs: 'Arbre de facteurs au tableau', carrelage: 'Plateau carrelé vu de dessus', cars: 'Frise des départs des lignes A et B' };

export default function Vue2D({ store, actions }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="am-paillasse" role="img" aria-label={NOM[d.scene]}>
      {d.scene === 'jetons' && <Jetons d={d} />}
      {d.scene === 'grille' && <Grille d={d} r={r} actions={actions} />}
      {d.scene === 'facteurs' && <Facteurs d={d} actions={actions} />}
      {d.scene === 'carrelage' && <Sol d={d} />}
      {d.scene === 'cars' && <Cars d={d} />}
    </svg>
  );
}
