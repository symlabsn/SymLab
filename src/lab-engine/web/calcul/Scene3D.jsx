'use client';
// Arbre de calcul au tableau noir de la classe : l'expression en plaquettes aimantées (on touche
// le signe de l'opération à faire), et l'arbre tracé à la craie qui descend étape par étape.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { calculFini, disposition, texteNb } from '@/lab-engine/models/calcul/modele';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Craie, H, L, Plaque, TableauNoir, cadrageTableau } from '../figures/tableau';

const signe = (o) => (o === '^' ? 'puiss.' : o);

function Tableau({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const { pos, feuilles } = disposition(c);
  const prof = useMemo(() => disposition(calculFini(c)).profondeur, [c.depart]); // eslint-disable-line react-hooks/exhaustive-deps
  // Arbre : ramené dans la zone sous l'expression.
  const DX = Math.min(1.7, (L - 1.4) / Math.max(1, feuilles - 1 + 0.6));
  const DY = Math.min(0.92, (H - 1.75) / Math.max(1, prof));
  const t = Math.min(1, DX / 1.25, DY / 0.8);
  const haut = H / 2 - 1.42;
  const p3 = (id) => {
    const p = pos.get(id);
    return [(p.x - (feuilles - 1) / 2) * DX, haut - p.y * DY];
  };
  // Expression en ligne.
  const larg = c.ligne.map((x, i) => (x.k === 'n' ? (c.ligne[i - 1]?.k === 'op' && c.ligne[i - 1].o === '^' ? 0.46 : 0.94) : x.k === 'op' ? (x.o === '^' ? 0.78 : 0.56) : 0.36));
  const total = larg.reduce((s, x) => s + x + 0.08, 0);
  const e = Math.min(1, (L - 0.8) / total);
  let x = -total / 2;
  const dernier = c.noeuds[c.noeuds.length - 1];
  return (
    <TableauNoir>
      <group position={[0, H / 2 - 0.55, 0.05]} scale={e}>
        {c.ligne.map((j, i) => {
          const cx = x + larg[i] / 2;
          x += larg[i] + 0.08;
          const expo = j.k === 'n' && c.ligne[i - 1]?.k === 'op' && c.ligne[i - 1].o === '^';
          if (j.k === 'op') return <Plaque key={`${c.etapes.length}-${i}`} position={[cx, j.o === '^' ? 0.05 : 0, 0]} l={larg[i]} h={j.o === '^' ? 0.44 : 0.56} texte={signe(j.o)} fond="#1553c1" encre="#ffffff" refus={c.refus?.i === i} onClick={() => actions.effectuer(i)} />;
          return <Plaque key={`${c.etapes.length}-${i}`} position={[cx, expo ? 0.17 : 0, 0]} l={larg[i]} h={expo ? 0.38 : 0.56} texte={j.k === 'n' ? texteNb(j.v) : j.k} fond={j.k === 'n' ? '#f7f0dc' : '#e6d6b0'} />;
        })}
      </group>
      <Craie a={[-L / 2 + 0.4, H / 2 - 1]} b={[L / 2 - 0.4, H / 2 - 1]} r={0.012} />
      {c.noeuds.map((n) => {
        const p = p3(n.id);
        const final = c.ligne.length === 1 && n === dernier && !!n.op;
        return (
          <group key={n.id}>
            {n.enfants.map((f) => {
              const q = p3(f);
              return <Craie key={f} a={[q[0], q[1] - 0.24 * t]} b={[p[0], p[1] + 0.24 * t]} />;
            })}
            <Plaque position={[p[0], p[1], 0.05]} l={1.02 * t} h={0.5 * t} texte={texteNb(n.v)} fond={!n.op ? '#f7f0dc' : final ? '#2fa84f' : '#f6c75a'} encre={final ? '#ffffff' : '#1b2a44'} entree={!!n.op} />
            {n.op && <Plaque position={[p[0] + 0.62 * t, p[1] + 0.3 * t, 0.09]} l={(n.op === '^' ? 0.52 : 0.32) * t} h={0.3 * t} texte={signe(n.op)} fond="#0a2257" encre="#ffffff" entree />}
          </group>
        );
      })}
    </TableauNoir>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrageTableau} label="Tableau noir : expression en plaquettes et arbre de calcul à la craie" controles={{ min: 2.5, max: 20, polaire: 1.62 }} exposition={1}>
      <Laboratoire table={[8.6, 1.6]} etendueOmbres={6} soleil={[-0.45, 0.62, 0.7]} />
      <Tableau store={store} actions={actions} />
    </SceneSVT>
  );
}
