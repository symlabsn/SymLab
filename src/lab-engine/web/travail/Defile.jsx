'use client';
// Film d'un essai et décor qui défile : le mobile reste devant la caméra, le sol, les bornes et les
// arbres passent à sa vitesse. Un seul état partagé (`film`), lu à chaque image par le décor.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { position } from '@/lab-engine/models/travail/modele';
import { une } from '../commun/mesures';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { fabriquer, repeter, sol } from '../svt3d/textures';
import { alea } from '../svt3d/bruit';

const mod = (x, n) => ((x % n) + n) % n;
/**
 * `duree` : durée du film (s). `film.current` : t (temps de l'essai), d (distance de l'essai), v (vitesse
 * affichée), avance (mètres défilés à l'écran). Renvoie aussi `actif` : l'essai est en cours.
 */
export function useFilm(m, r, duree) {
  const film = useRef({ t: 0, d: 0, v: 0, avance: 0, u: 0, marche: false });
  const [actif, setActif] = useState(false);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    const f = film.current;
    const joue = m.lance && !r.limite;
    f.u = joue && !anime ? duree : 0;
    f.marche = joue && anime;
    f.t = joue && !anime ? r.t : 0;
    f.d = joue && !anime ? r.l : 0;
    f.v = 0;
    setActif(f.marche);
    invalidate();
  }, [m.lance, m.essai, m.poste, anime]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    const f = film.current;
    if (!f.marche) return;
    const d = Math.min(dt, 0.1) * rythme();
    f.u = Math.min(duree, f.u + d);
    f.t = (f.u / duree) * r.t;
    f.d = position(r, f.t);
    f.v = r.v1 + r.a * f.t;
    f.avance += f.v * d;
    if (f.u >= duree) {
      f.marche = false;
      f.v = 0;
      setActif(false);
    }
    invalidate();
  });
  return { film, actif };
}
/** `n` objets espacés de `pas` mètres, qui passent en boucle ; `champ` : 'avance' ou 'd'. */
export function Defilant({ film, champ = 'avance', pas, n, decal = 0, children }) {
  const refs = useRef([]);
  const L = n * pas;
  useFrame(() => refs.current.forEach((g, i) => g && (g.position.x = mod(i * pas + decal - film.current[champ] + L / 2, L) - L / 2)));
  return Array.from({ length: n }, (_, i) => (
    <group key={i} ref={(g) => (refs.current[i] = g)}>
      {children(i)}
    </group>
  ));
}
/** Objets fixés au sol à une position donnée, qui reculent quand le mobile avance. */
export function Recule({ film, champ = 'd', children }) {
  const ref = useRef();
  useFrame(() => ref.current && (ref.current.position.x = -film.current[champ]));
  return <group ref={ref}>{children}</group>;
}
const goudron = () =>
  fabriquer('goudron', (() => {
    const r = alea(12);
    const bruit = Float32Array.from({ length: 4096 }, r);
    return (u, v, o) => {
      const g = bruit[(Math.floor(u * 64) + Math.floor(v * 64) * 64) % 4096];
      const p = bruit[(Math.floor(u * 160) * 31 + Math.floor(v * 160) * 17) % 4096];
      const c = 0.2 + g * 0.05 + (p > 0.86 ? 0.13 : 0);
      o.c = [c, c, c * 1.02];
      o.h = 0.4 + p * 0.4;
      o.r = 0.85;
    };
  })());
/** Bande de sol texturée qui défile. */
export function SolDefilant({ film, champ = 'avance', type = 'sable', l = 120, p = 90, tuile = 4, y = 0, z = 0, teinte = '#ffffff' }) {
  const tex = useMemo(() => repeter(type === 'goudron' ? goudron() : sol(type), l / tuile, p / tuile), [type, l, p, tuile]);
  useEffect(() => () => Object.values(tex).forEach((t) => t.dispose()), [tex]);
  useFrame(() => {
    const o = (film.current[champ] / tuile) % 1;
    for (const t of Object.values(tex)) t.offset.x = o;
  });
  return (
    <mesh position={[0, y, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[l, p]} />
      <meshStandardMaterial {...tex} color={teinte} normalScale={une('ns-sol', () => new THREE.Vector2(0.8, 0.8))} />
    </mesh>
  );
}
/** Afficheur à cristaux : `texte(film)` renvoie des lignes [nom, valeur]. Redessiné seulement s'il change. */
export function Afficheur({ film, texte, titre, l = 1, h = 0.46, ...props }) {
  const { c, t } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = Math.round((640 * h) / l);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { c, t };
  }, [l, h]);
  useEffect(() => () => t.dispose(), [t]);
  const dernier = useRef('');
  const dessiner = () => {
    const lignes = texte(film.current);
    const cle = titre + lignes.join('|');
    if (cle === dernier.current) return;
    dernier.current = cle;
    const g = c.getContext('2d');
    const [L, H] = [c.width, c.height];
    g.fillStyle = '#0c1a14';
    g.fillRect(0, 0, L, H);
    const n = lignes.length + 1;
    g.textBaseline = 'middle';
    g.fillStyle = '#1d3b2e';
    g.fillRect(0, 0, L, H / n);
    g.fillStyle = '#d8f5e4';
    g.font = `700 ${(H / n) * 0.52}px system-ui`;
    g.textAlign = 'center';
    g.fillText(titre, L / 2, (H / n) * 0.54);
    lignes.forEach(([a, b], i) => {
      const y = (H / n) * (i + 1.54);
      g.font = `600 ${(H / n) * 0.5}px system-ui`;
      g.fillStyle = '#9fd8b8';
      g.textAlign = 'left';
      g.fillText(a, L * 0.05, y);
      g.font = `800 ${(H / n) * 0.72}px ui-monospace, monospace`;
      g.fillStyle = '#7dff9a';
      g.textAlign = 'right';
      g.fillText(b, L * 0.95, y);
    });
    t.needsUpdate = true;
  };
  useFrame(dessiner);
  return (
    <group {...props}>
      <mesh castShadow position={[0, 0, -0.03]}>
        <boxGeometry args={[l + 0.08, h + 0.08, 0.05]} />
        <meshStandardMaterial color="#20262d" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh>
        <planeGeometry args={[l, h]} />
        <meshBasicMaterial map={t} toneMapped={false} />
      </mesh>
    </group>
  );
}
