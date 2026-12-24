'use client';
// Miroir et vitre : le reflet est calculé en temps réel à partir de la scène (three.js Reflector).
import { useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

const SHADER = {
  name: 'Glace',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, part: { value: 1 } },
  vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; void main(){ vUv = textureMatrix * vec4(position,1.0); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; uniform float part; varying vec4 vUv;
void main(){ gl_FragColor = vec4(texture2DProj(tDiffuse, vUv).rgb * color * part, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
};
/** Glace plane l × h, face tournée vers +z. `part` < 1 : vitre, le reflet s'ajoute à ce qu'on voit derrière. */
export function Glace({ l, h, part = 1, definition = 768 }) {
  const { invalidate } = useThree();
  const objet = useMemo(() => {
    const r = new Reflector(new THREE.PlaneGeometry(l, h), { textureWidth: definition, textureHeight: Math.round((definition * h) / l), clipBias: 0.002, color: '#ffffff', shader: SHADER, multisample: 4 });
    r.material.transparent = part < 1;
    r.material.blending = part < 1 ? THREE.AdditiveBlending : THREE.NormalBlending;
    r.material.depthWrite = part >= 1;
    r.material.uniforms.part.value = part;
    r.renderOrder = 6;
    return r;
  }, [l, h, part, definition]);
  useEffect(() => {
    invalidate();
    return () => {
      objet.dispose();
      objet.geometry.dispose();
    };
  }, [objet, invalidate]);
  return <primitive object={objet} />;
}
