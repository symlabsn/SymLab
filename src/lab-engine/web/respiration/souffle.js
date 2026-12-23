// Corps qui respire : des zones de la peau (deux points, deux rayons, position de repos) se
// déplacent selon leur normale ou selon une direction donnée. L'amplitude, en mètres de l'animal,
// change à chaque image ; à zéro, la peau est inchangée.
import * as THREE from 'three';
import { retoucher } from '../svt3d/anatomie';

const N = 3;
/** `zones` : [{ a, b, ra, rb, dir }] (au plus trois ; `dir` absent : selon la normale). */
export function soufflant(m, zones) {
  if (m.userData.souffle) return m;
  const v4 = (f) => Array.from({ length: N }, (_, i) => (zones[i] ? f(zones[i]) : new THREE.Vector4(0, -99, 0, 1)));
  const u = {
    uSoA: { value: v4((z) => new THREE.Vector4(...z.a, z.ra)) },
    uSoB: { value: v4((z) => new THREE.Vector4(...z.b, z.rb)) },
    uSoD: { value: v4((z) => new THREE.Vector4(...(z.dir ?? [0, 0, 0]), z.dir ? 1 : 0)) },
    uSoK: { value: [0, 0, 0] },
  };
  m.userData.souffle = u;
  retoucher(m, 'souffle', (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
uniform vec4 uSoA[${N}], uSoB[${N}], uSoD[${N}];
uniform float uSoK[${N}];
vec3 soufflePeau(vec3 p, vec3 n) {
  vec3 d = vec3(0.0);
  vec3 q = vec3(p.xy, abs(p.z));
  for (int i = 0; i < ${N}; i++) {
    vec3 ba = uSoB[i].xyz - uSoA[i].xyz;
    vec3 pa = q - uSoA[i].xyz;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-12), 0.0, 1.0);
    float r = mix(uSoA[i].w, uSoB[i].w, h);
    float k = smoothstep(1.0, 0.25, length(pa - ba * h) / r) * uSoK[i];
    vec3 dir = uSoD[i].w > 0.5 ? vec3(uSoD[i].xy, uSoD[i].z * (p.z < 0.0 ? -1.0 : 1.0)) : n;
    d += dir * k;
  }
  return d;
}`,
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += soufflePeau(position, normal);');
  });
  m.needsUpdate = true;
  return m;
}
export const regler = (m, ...k) => {
  const u = m?.userData.souffle;
  if (u) u.uSoK.value = [k[0] ?? 0, k[1] ?? 0, k[2] ?? 0];
};
