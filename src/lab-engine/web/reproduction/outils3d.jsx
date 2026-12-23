'use client';
// Petits outils des scènes de reproduction : déplacement et taille qui rejoignent leur cible en
// douceur, légendes des structures reliées à un groupe de la scène.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import { Suiveur } from '../anatomie/pieces';
import { useAmbiance } from '../svt3d/Ambiance';

/** Groupe dont la place et la taille rejoignent doucement les valeurs demandées. */
export function Doux({ position = [0, 0, 0], taille = 1, vitesse = 2.6, arc = 0, refGroupe = null, children, ...props }) {
  const ref = useRef();
  const pret = useRef(false);
  const depart = useRef(null);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = pret.current && anime ? 1 - Math.exp(-Math.min(dt, 0.05) * vitesse) : 1;
    pret.current = true;
    const [x, y, z] = position;
    const d = Math.hypot(g.position.x - x, g.position.z - z);
    if (!depart.current || depart.current.cle !== position.join()) depart.current = { cle: position.join(), d: Math.max(d, 1e-4) };
    // `arc` : la pièce se soulève pendant un long déplacement.
    const h = arc * Math.min(1, depart.current.d) * Math.sin(Math.PI * Math.min(1, d / depart.current.d));
    g.position.x += (x - g.position.x) * k;
    g.position.z += (z - g.position.z) * k;
    g.position.y += (y + (k < 1 ? h : 0) - g.position.y) * k;
    const s = g.scale.x + (taille - g.scale.x) * k;
    if (Math.abs(taille - g.scale.x) > 1e-4 * taille || d > 1e-4) invalidate();
    g.scale.setScalar(Math.max(1e-5, s));
  });
  return (
    <group
      ref={(g) => {
        ref.current = g;
        if (refGroupe) refGroupe.current = g;
      }}
      {...props}
    >
      {children}
    </group>
  );
}

/** Légendes des structures : `lieux` donne pour chaque id un point du groupe `repere`. */
export function Legendes({ calque, repere, lieux, ids, choisi }) {
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      if (!repere.current || !lieux[id]) return false;
      repere.current.localToWorld(sortie.set(...lieux[id]));
      return true;
    },
    [repere, lieux],
  );
  return <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />;
}
