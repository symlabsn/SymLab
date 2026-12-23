'use client';
// La cour de l'école : les élèves portent une ardoise avec leur réponse. Ils se rangent en colonnes
// (diagramme en bâtons) ou en cercle (diagramme circulaire) sur des tracés à la craie.
import { useCallback, useMemo, useRef, useState } from 'react';
import { useCursor } from '@react-three/drei';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { angle, total } from '@/lab-engine/models/enquete/modele';
import { Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse, MurEnceinte } from '../svt3d/objets';
import { bois, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';
import { TEINTES } from './teintes';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const brun = () => mat('brun', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 1, 1.5), roughness: 0.8 }));

// ——— Places ———————————————————————————————————————————————————————————————————————————————————

const PAS = 0.66;
const LARG = 1.34;
const AVANT = 2.9;
const RC = 3.05;
/** Place et orientation de l'élève i selon la forme demandée. */
function places(m) {
  const n = m.donnees.length;
  const r = alea(12);
  const k = m.effectifs.length;
  const rang = m.effectifs.map(() => 0);
  const debut = m.effectifs.map((_, j) => total(m.effectifs.slice(0, j)));
  return m.donnees.map((d, i) => {
    const j = rang[d]++;
    if (m.forme === 'colonnes') return [(d - (k - 1) / 2) * LARG, AVANT - 0.4 - j * PAS, -Math.PI / 2];
    if (m.forme === 'cercle') {
      const a = -Math.PI / 2 + ((debut[d] + j + 0.5) / n) * Math.PI * 2;
      return [Math.cos(a) * RC, Math.sin(a) * RC, Math.PI - a];
    }
    const c = i % 6;
    const l = Math.floor(i / 6);
    return [(c - 2.5) * 1.18 + (r() - 0.5) * 0.5, 2 - l * 1.35 + (r() - 0.5) * 0.5, -Math.PI / 2 + (r() - 0.5) * 1.1];
  });
}

/** Ardoise au-dessus de la tête : « ? » tant que l'élève n'a pas été interrogé. */
function matArdoise(texte, couleur) {
  return mat(`ard-${texte}${couleur}`, () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = couleur;
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = 'rgba(255,255,255,.95)';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = `800 ${texte.length > 3 ? 46 : 100}px system-ui, sans-serif`;
    x.fillText(texte, 128, 68, 240);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
  });
}
const geoArdoise = () => mat('g-ard', () => new THREE.PlaneGeometry(0.46, 0.23));
const geoCadre = () => mat('g-cad', () => new THREE.BoxGeometry(0.5, 0.27, 0.02));

function Eleve({ i, place, vu, texte, couleur, onTouche }) {
  const { anime } = useAmbiance();
  const [survol, setSurvol] = useState(false);
  useCursor(survol);
  const pos = useRef(null);
  const ard = useRef();
  const dernier = useRef(0);
  const suivre = useCallback(
    (g, t) => {
      const [x, z, ry] = place;
      if (!pos.current || !anime) pos.current = [x, z, ry];
      const p = pos.current;
      const dt = Math.min(0.1, Math.max(0, t - dernier.current));
      dernier.current = t;
      const [dx, dz] = [x - p[0], z - p[1]];
      const d = Math.hypot(dx, dz);
      let v = 0;
      let cap = ry;
      if (d > 0.03) {
        v = Math.min(2.6, 0.5 + d * 1.6);
        const k = Math.min(1, (v * dt) / d);
        p[0] += dx * k;
        p[1] += dz * k;
        cap = Math.atan2(-dz, dx);
      }
      const e = Math.atan2(Math.sin(cap - p[2]), Math.cos(cap - p[2]));
      p[2] += e * Math.min(1, dt * 7);
      g.position.set(p[0], 0, p[1]);
      g.rotation.y = p[2];
      // L'ardoise reste tournée vers l'observateur.
      if (ard.current) ard.current.rotation.y = -Math.PI / 2 + (-Math.PI / 2 - p[2]) + Math.PI;
      return v;
    },
    [place, anime],
  );
  return (
    <group
      onClick={(e) => (e.stopPropagation(), onTouche(i))}
      onPointerOver={(e) => (e.stopPropagation(), setSurvol(true))}
      onPointerOut={() => setSurvol(false)}
    >
      <Habitant qui="enfant" allure={i} teint={i * 2 + 1} taille={0.96 + ((i * 7) % 5) * 0.03} phase={i * 0.37} detail="loin" suivre={suivre}>
        <mesh position={[0, 0.72, 0]} visible={false}>
          <boxGeometry args={[0.45, 1.5, 0.5]} />
        </mesh>
        <group ref={ard} position={[0, 1.62, 0]} scale={survol ? 1.2 : 1}>
          <mesh geometry={geoCadre()} material={brun()} position={[0, 0, -0.014]} castShadow />
          <mesh geometry={geoArdoise()} material={vu ? matArdoise(texte, couleur) : matArdoise('?', '#33413c')} />
        </group>
      </Habitant>
    </group>
  );
}

// ——— Tracés à la craie ————————————————————————————————————————————————————————————————————————

function Colonnes({ m, s, max }) {
  const k = m.effectifs.length;
  const [L, P] = [k * LARG + 1.3, max * PAS + 1.3];
  const tex = useEcran(
    (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const u = w / L;
      const X = (j) => w / 2 + (j - (k - 1) / 2) * LARG * u;
      const Y = (n) => h - 0.72 * u - n * PAS * u;
      for (let j = 0; j < k; j++) {
        c.fillStyle = `${TEINTES[j]}88`;
        c.fillRect(X(j) - 0.45 * u, Y(m.effectifs[j]), 0.9 * u, Y(0) - Y(m.effectifs[j]));
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = `800 ${Math.round(u * (s.modalites[j].length > 4 ? 0.27 : 0.42))}px system-ui, sans-serif`;
        c.fillText(s.modalites[j], X(j), Y(0) + 0.36 * u);
      }
      c.strokeStyle = 'rgba(255,255,255,.9)';
      c.fillStyle = '#ffffff';
      c.textAlign = 'right';
      c.font = `800 ${Math.round(u * 0.32)}px system-ui, sans-serif`;
      const x0 = X(0) - 0.62 * u;
      for (let n = 0; n <= max; n++) {
        c.globalAlpha = n % 2 ? 0.3 : 0.75;
        c.lineWidth = n ? 3 : 8;
        c.beginPath();
        c.moveTo(x0, Y(n));
        c.lineTo(w - 0.12 * u, Y(n));
        c.stroke();
        c.globalAlpha = 1;
        if (n % 2 === 0) c.fillText(String(n), x0 - 0.1 * u, Y(n));
      }
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(x0, Y(0));
      c.lineTo(x0, Y(max) - 0.3 * u);
      c.stroke();
    },
    `${m.serie}${m.effectifs}`,
    { largeur: 1024, hauteur: Math.round((1024 * P) / L) },
  );
  return (
    <mesh position={[0, 0.012, AVANT + 0.72 - P / 2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[L, P]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}
function Cercle({ m, s }) {
  const N = total(m.effectifs);
  const R = 2.75;
  let a0 = -Math.PI / 2;
  const secteurs = m.effectifs.map((n, k) => {
    const a = (n / N) * Math.PI * 2;
    const o = { k, a0, a, n };
    a0 += a;
    return o;
  });
  const connu = m.reponses.angle?.juste;
  return (
    <group position={[0, 0.014, 0]}>
      {secteurs
        .filter((o) => o.n)
        .map((o) => {
          const milieu = o.a0 + o.a / 2;
          return (
            <group key={o.k}>
              <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <circleGeometry args={[R, 64, -o.a0 - o.a, o.a]} />
                <meshStandardMaterial color={TEINTES[o.k]} transparent opacity={0.62} roughness={1} />
              </mesh>
              {/* Corde blanche tendue du centre au bord. */}
              <mesh position={[(Math.cos(o.a0) * R) / 2, 0.02, (Math.sin(o.a0) * R) / 2]} rotation={[0, -o.a0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.022, 0.022, R, 8]} />
                <meshStandardMaterial color="#f6f0de" roughness={0.9} />
              </mesh>
              <Etiquette position={[Math.cos(milieu) * R * 0.6, 0.15, Math.sin(milieu) * R * 0.6]} variante={connu ? 'fg-aire' : 'fg-mesure'}>
                {connu ? `${s.modalites[o.k]} : ${fr(angle(m.effectifs, o.k), 1)}°` : s.modalites[o.k]}
              </Etiquette>
            </group>
          );
        })}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[R - 0.03, R + 0.04, 80]} />
        <meshBasicMaterial color="#fffaf0" />
      </mesh>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.14, 20]} />
        <meshStandardMaterial color="#7b4c20" />
      </mesh>
    </group>
  );
}

/** Tableau de dépouillement : un bâton par réponse, groupés par cinq. */
function Tableau({ s, r, actif, onSelect }) {
  const tex = useEcran(
    (c, w, h) => {
      c.fillStyle = '#1f3a30';
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.9)';
      c.textBaseline = 'middle';
      c.font = '700 40px system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText(s.question, w / 2, 44, w - 40);
      const H = (h - 90) / s.modalites.length;
      s.modalites.forEach((t, k) => {
        const y = 90 + H * (k + 0.5);
        c.fillStyle = TEINTES[k];
        c.fillRect(22, y - 18, 16, 36);
        c.fillStyle = '#ffffff';
        c.textAlign = 'left';
        c.font = '700 44px system-ui, sans-serif';
        c.fillText(t, 54, y, 240);
        c.strokeStyle = '#ffe9a8';
        c.lineWidth = 6;
        for (let i = 0; i < r.comptes[k]; i++) {
          const x = 320 + Math.floor(i / 5) * 128 + (i % 5) * 20;
          c.beginPath();
          if (i % 5 === 4) (c.moveTo(x - 92, y + 20), c.lineTo(x - 6, y - 20));
          else (c.moveTo(x, y - 22), c.lineTo(x, y + 22));
          c.stroke();
        }
        if (r.complet) {
          c.fillStyle = '#ffe08a';
          c.textAlign = 'right';
          c.font = '800 52px system-ui, sans-serif';
          c.fillText(String(r.comptes[k]), w - 26, y);
        }
      });
    },
    `${s.id}${r.comptes}${r.complet}`,
    { largeur: 860, hauteur: 520 },
  );
  return (
    <Interactif position={[-3.1, 0, -6.1]} rotation={[0, 0.16, 0]} nom="Tableau de dépouillement" hauteurNom={3.2} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, 1.95, 0]} material={brun()} castShadow>
        <boxGeometry args={[3.7, 2.3, 0.08]} />
      </mesh>
      <mesh position={[0, 1.95, 0.05]}>
        <planeGeometry args={[3.5, 2.1]} />
        <meshStandardMaterial map={tex} roughness={0.9} />
      </mesh>
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 0.45, -0.02]} material={brun()} castShadow>
          <boxGeometry args={[0.12, 0.9, 0.1]} />
        </mesh>
      ))}
    </Interactif>
  );
}

const VUES = {
  cour: (a) => ({ position: [0.2, 4.6, Math.max(9.6, 9.4 / a)], cible: [0, 0.9, -0.6] }),
  colonnes: (a) => ({ position: [0.1, 7.6, Math.max(9.2, 9.6 / a)], cible: [0, 0.2, -0.6] }),
  cercle: (a) => ({ position: [0, Math.max(9.4, 9.4 / a), Math.max(6.6, 6.8 / a)], cible: [0, 0.3, 0.2] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const s = r.serie;
  const pl = useMemo(() => places(m), [m.donnees, m.forme]); // eslint-disable-line react-hooks/exhaustive-deps
  const max = Math.max(...m.effectifs);
  const touche = useCallback((i) => actions.interroger(i), [actions]);
  return (
    <SceneSVT api={api} cadrage={VUES[m.forme]} label="Cour de l’école, enquête auprès de 24 élèves" controles={{ min: 3, max: 24, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.45]} etendueOmbres={8} brume={[30, 110]} />
      <BatimentClasse position={[1.5, 0, -12]} largeur={16} />
      <MurEnceinte position={[0, 0, -17]} longueur={44} />
      <Neem position={[6.4, 0, -6.2]} />
      <Neem position={[-8.4, 0, -4.2]} graine={6} />
      <Tableau s={s} r={r} actif={sel === 'tableau-depouillement'} onSelect={() => actions.voir('tableau-depouillement')} />
      {m.forme === 'colonnes' && <Colonnes m={m} s={s} max={max} />}
      {m.forme === 'cercle' && <Cercle m={m} s={s} />}
      {pl.map((p, i) => (
        <Eleve key={i} i={i} place={p} vu={m.vus[i]} texte={s.modalites[m.donnees[i]]} couleur={TEINTES[m.donnees[i]]} onTouche={touche} />
      ))}
    </SceneSVT>
  );
}
