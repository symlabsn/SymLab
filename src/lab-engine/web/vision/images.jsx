'use client';
// Ce que voit l'œil : images dessinées et flou de mise au point, différent en largeur et en hauteur.
import { useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { alea } from '../svt3d/bruit';
import { toile } from '../optique/Projection';

const [L, H] = [1024, 640];
const baobab = (g, x, y, k) => {
  g.fillStyle = '#6b5444';
  g.beginPath();
  g.moveTo(x - 34 * k, y);
  g.bezierCurveTo(x - 22 * k, y - 60 * k, x - 30 * k, y - 100 * k, x - 20 * k, y - 130 * k);
  g.lineTo(x + 20 * k, y - 130 * k);
  g.bezierCurveTo(x + 30 * k, y - 100 * k, x + 22 * k, y - 60 * k, x + 36 * k, y);
  g.fill();
  g.strokeStyle = '#6b5444';
  g.lineCap = 'round';
  const r = alea(5);
  const branche = (a, b, t, l, w) => {
    const [c, d] = [a + Math.cos(t) * l, b + Math.sin(t) * l];
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(a, b);
    g.lineTo(c, d);
    g.stroke();
    if (w > 2) for (const s of [-0.5, 0.05, 0.55]) branche(c, d, t + s + (r() - 0.5) * 0.3, l * 0.68, w * 0.55);
    else { g.fillStyle = r() > 0.5 ? '#4f7a35' : '#6a9444'; g.beginPath(); g.ellipse(c, d, 15 * k, 10 * k, 0, 0, 7); g.fill(); }
  };
  for (const t of [-2.6, -2.1, -1.57, -1.0, -0.5]) branche(x + (t + 1.57) * 14 * k, y - 122 * k, t, 48 * k, 13 * k);
};
export const vueDe = (quoi) =>
  quoi === 'paysage'
    ? toile('vue-paysage', L, H, (g) => {
        const c = g.createLinearGradient(0, 0, 0, 430);
        c.addColorStop(0, '#5fa4e0');
        c.addColorStop(1, '#eaf1ee');
        g.fillStyle = c;
        g.fillRect(0, 0, L, H);
        const s = g.createLinearGradient(0, 410, 0, H);
        s.addColorStop(0, '#d9bf86');
        s.addColorStop(1, '#b98d52');
        g.fillStyle = s;
        g.fillRect(0, 410, L, H - 410);
        baobab(g, 330, 440, 1.9);
        baobab(g, 890, 416, 0.8);
        for (const [x, y, k] of [[620, 440, 1], [735, 448, 1.15]]) {
          g.fillStyle = '#c79b63';
          g.fillRect(x - 42 * k, y - 46 * k, 84 * k, 50 * k);
          g.fillStyle = '#5c3b20';
          g.fillRect(x - 11 * k, y - 32 * k, 22 * k, 36 * k);
          g.fillStyle = '#8d7440';
          g.beginPath();
          g.moveTo(x - 60 * k, y - 42 * k);
          g.lineTo(x, y - 108 * k);
          g.lineTo(x + 60 * k, y - 42 * k);
          g.fill();
          g.strokeStyle = '#6d5830';
          g.lineWidth = 2;
          for (let i = -5; i < 6; i++) { g.beginPath(); g.moveTo(x, y - 106 * k); g.lineTo(x + i * 11 * k, y - 43 * k); g.stroke(); }
        }
        g.fillStyle = '#f7f4ea';
        for (const [x, y] of [[520, 500], [556, 512], [486, 520]]) { g.beginPath(); g.ellipse(x, y, 17, 9, 0, 0, 7); g.fill(); g.fillRect(x - 11, y + 4, 3, 13); g.fillRect(x + 8, y + 4, 3, 13); g.beginPath(); g.arc(x + 19, y - 8, 6, 0, 7); g.fill(); }
      })
    : quoi === 'message'
      ? toile('vue-message', L, H, (g) => {
          g.fillStyle = '#d8c7a4';
          g.fillRect(0, 0, L, H);
          g.fillStyle = '#14181f';
          g.beginPath();
          g.roundRect(212, -60, 600, 760, 46);
          g.fill();
          g.fillStyle = '#eef3f8';
          g.fillRect(236, 0, 552, H);
          g.fillStyle = '#1d5fd1';
          g.fillRect(236, 0, 552, 78);
          g.fillStyle = '#fff';
          g.font = '700 36px system-ui';
          g.fillText('Tata Astou', 262, 52);
          for (const [t, y, moi] of [['Salam ! Tu viens dimanche ?', 118, 0], ['On prépare le thiéboudienne.', 200, 0], ['Oui, j’apporte le bissap !', 296, 1], ['Prends le car de 9 h 30.', 392, 0], ['N’oublie pas tes lunettes.', 474, 0]]) {
            g.fillStyle = moi ? '#cdeccd' : '#ffffff';
            g.beginPath();
            g.roundRect(moi ? 330 : 256, y, 436, 62, 16);
            g.fill();
            g.fillStyle = '#16203a';
            g.font = '500 30px system-ui';
            g.fillText(t, moi ? 350 : 276, y + 41);
          }
        })
      : quoi === 'cadran'
        ? toile('vue-cadran', L, H, (g) => {
            g.fillStyle = '#fbfaf4';
            g.fillRect(0, 0, L, H);
            g.strokeStyle = '#141a24';
            for (let i = 0; i < 12; i++) {
              const a = (i * Math.PI) / 12;
              for (const e of [-13, 0, 13]) {
                g.lineWidth = 6;
                const [c, s] = [Math.cos(a), Math.sin(a)];
                for (const q of [1, -1]) { g.beginPath(); g.moveTo(L / 2 + q * c * 105 - s * e, H / 2 + q * s * 105 + c * e); g.lineTo(L / 2 + q * c * 275 - s * e, H / 2 + q * s * 275 + c * e); g.stroke(); }
              }
            }
          })
        : toile('vue-tableau', L, H, (g) => {
            g.fillStyle = '#e6d8ba';
            g.fillRect(0, 0, L, H);
            g.fillStyle = '#7a4d26';
            g.fillRect(50, 50, 924, 500);
            g.fillStyle = '#1f4a3b';
            g.fillRect(70, 70, 884, 460);
            g.fillStyle = '#f6f4e8';
            g.font = '700 62px Georgia, serif';
            g.fillText('SVT : la vision', 116, 158);
            g.font = '500 44px Georgia, serif';
            ['1. La cornée et le cristallin', '2. La rétine et le nerf optique', '3. Exercice 4, page 18'].forEach((t, i) => g.fillText(t, 116, 246 + i * 74));
            g.font = '700 74px Georgia, serif';
            g.fillText('H N E Z', 560, 490);
          });
const FS = `varying vec2 vUv; uniform sampler2D map; uniform vec2 flou; uniform float lum;
float hasard(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec3 s = vec3(0.0);
  float a0 = max(flou.x, flou.y) > 0.0006 ? hasard(gl_FragCoord.xy)*6.2832 : 0.0;
  for (int i = 0; i < 48; i++) {
    float r = sqrt((float(i) + 0.5)/48.0);
    float a = a0 + float(i)*2.399963;
    s += texture2D(map, clamp(vUv + r*vec2(cos(a), sin(a))*flou, 0.002, 0.998)).rgb;
  }
  gl_FragColor = vec4(s/48.0*lum, 1.0);
  #include <colorspace_fragment>
}`;
/** Image reçue ; `ex`, `ey` : écarts de mise au point (δ) en largeur et en hauteur. */
export function VueNette({ l, h, quoi, ex = 0, ey = ex, lum = 1, ...props }) {
  const { invalidate } = useThree();
  const u = useMemo(() => ({ map: { value: null }, flou: { value: new THREE.Vector2() }, lum: { value: 1 } }), []);
  useEffect(() => {
    u.map.value = vueDe(quoi);
    const k = (e) => (Math.abs(e) < 0.31 ? 0 : 0.0082 * Math.min(5, Math.abs(e)));
    u.flou.value.set(k(ex), k(ey) * 1.6);
    u.lum.value = lum;
    invalidate();
  });
  return (
    <mesh {...props}>
      <planeGeometry args={[l, h]} />
      <shaderMaterial vertexShader="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }" fragmentShader={FS} uniforms={u} toneMapped={false} />
    </mesh>
  );
}
