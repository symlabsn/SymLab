'use client';
// Faire glisser un objet de la scène 3D dans un plan, au doigt ou à la souris. La caméra est
// bloquée pendant le geste ; un simple toucher (sans bouger) reste un toucher.
import { useCursor } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';

/** Renvoie viser(evenement, plan) : point du plan sous le pointeur, ou null. */
export function useViseur() {
  const { camera, gl } = useThree();
  return (e, plan) => {
    const r = gl.domElement.getBoundingClientRect();
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    return rc.ray.intersectPlane(plan, new THREE.Vector3());
  };
}
export const planHorizontal = (y) => new THREE.Plane(new THREE.Vector3(0, 1, 0), -y);
export const planVertical = (z) => new THREE.Plane(new THREE.Vector3(0, 0, 1), -z);

/**
 * Objet que l'on fait glisser dans `plan`. `onGlisse(point)` pendant le geste, `onFin(point)` à la
 * fin, `onTouche()` si on n'a pas bougé. `taille` : rayon de la zone de prise pour les doigts.
 */
export function Glisser({ plan, onGlisse, onFin, onTouche, children, curseur = 'grab', desactive = false, ...props }) {
  const { controls, invalidate } = useThree();
  const viser = useViseur();
  const [survol, setSurvol] = useState(false);
  const dernier = useRef(null);
  useCursor(survol && !desactive, curseur);
  const debut = (e) => {
    if (desactive) return;
    e.stopPropagation();
    const d0 = [e.nativeEvent.clientX, e.nativeEvent.clientY];
    let bouge = false;
    if (controls) controls.enabled = false;
    const suivre = (ev) => {
      if (!bouge && Math.hypot(ev.clientX - d0[0], ev.clientY - d0[1]) < 5) return;
      const p = viser(ev, plan);
      if (!p) return;
      bouge = true;
      dernier.current = p;
      onGlisse?.(p);
      invalidate();
    };
    const fin = () => {
      window.removeEventListener('pointermove', suivre);
      window.removeEventListener('pointerup', fin);
      window.removeEventListener('pointercancel', fin);
      if (controls) controls.enabled = true;
      if (bouge) onFin?.(dernier.current);
      else onTouche?.();
    };
    window.addEventListener('pointermove', suivre);
    window.addEventListener('pointerup', fin);
    window.addEventListener('pointercancel', fin);
  };
  return (
    <group
      {...props}
      onPointerDown={debut}
      onPointerOver={(e) => {
        e.stopPropagation();
        setSurvol(true);
      }}
      onPointerOut={() => setSurvol(false)}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </group>
  );
}
