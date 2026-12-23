'use client';
// Le tableau graphique en 2D : toucher le quadrillage pose la droite.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { nombre } from '@/lab-engine/models/lineaire/moteur';
import { valeur } from '@/lab-engine/models/rationnels/fraction';
import Graphique2D from '../commun/Graphique2D';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const p = r.poste;
  const k = m.trace;
  const bout = k ? Math.min(p.axeX.max, Math.abs((k > 0 ? p.axeY.max : p.axeY.min) / k)) : p.axeX.max;
  return (
    <Graphique2D
      axeX={p.axeX}
      axeY={p.axeY}
      titreX={`${p.nomX} (${p.ux})`}
      titreY={`${p.nomY} (${p.uy})`}
      label={`Représentation graphique, ${p.nom}`}
      points={[...m.points.map((o) => ({ x: valeur(o.x), y: valeur(o.y), couleur: o.source === 'somme' ? '#8e44ad' : '#1553c1', label: `(${nombre(o.x)} ; ${nombre(o.y)})` })), { x: m.x, y: valeur(r.y), couleur: '#f07b22', r: 1 }]}
      droites={k === null ? [] : [{ de: [0, 0], vers: [bout, k * bout], couleur: m.traceJuste ? '#1f9d4d' : '#d2422f' }]}
      onPoint={(x, y) => x > 0.5 && actions.tracer((y / x) * p.poignee)}
      pied={`${fr(m.x)} ${p.ux} : ${nombre(r.y)} ${p.uy}`}
    />
  );
}
