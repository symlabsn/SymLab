'use client';
// Le même pays aux trois derniers postes : la carte des sites, la carrière en activité, puis sa remise en état.
// La maquette est coupée par le milieu de la carrière : on voit les gradins, les couches et la nappe.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SITES } from '@/lab-engine/models/carriere/modele';
import { Suiveur } from '../anatomie/pieces';
import { Apparait, Oiseaux, Panache } from '../cadre/pieces';
import { FondFlou } from '../respiration/decors';
import { Chevalet } from '../sols/pieces';
import { Exterieur, Interactif, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, fbm2, lisse } from '../svt3d/bruit';
import { Batiments, Epingle, Peuplement, Touffes, matBati } from '../svt3d/diorama';
import { rocher } from '../svt3d/geometrie';
import { repeter, rgb, sol, vaguelettes } from '../svt3d/textures';
import { fondre } from '../svt3d/village';
import { matiere } from '../sediments/matieres';
import { BAS, CH, KY, L, NIVEAU_MARIGOT, P, VX, VZ, ajout, base, hauteur, lieux, nappeY, sterileEn, trou, xSite, zMarigot } from './relief';

const DZ = P / 2; // la maquette est centrée sur l'origine
export const cadrageCarte = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 19 * (etroit ? 0.99 / aspect : 1);
  const cible = [etroit ? 0 : 0.85, -0.2 - (aspect < 0.9 ? d * 0.06 : 1.0), 0.3];
  return { position: [cible[0], cible[1] + d * 0.62, cible[2] + d * 0.78], cible };
};
/** La vue se centre sur la carrière, en gardant le village ou le bord de la maquette dans le champ. */
const CENTRE = { village: -1.5, champs: 1, plateau: 3 };
export const cadrageCarriere = (id) => (aspect) => {
  const etroit = aspect < 0.95;
  const d = 12.6 * (etroit ? 0.99 / aspect : 1);
  const cible = [etroit ? CENTRE[id] * 1.12 - 0.15 : CENTRE[id], -0.62 - (aspect < 0.9 ? d * 0.065 : 0.55), 0.6];
  return { position: [cible[0] + d * 0.05, cible[1] + d * 0.4, cible[2] + d * 0.915], cible };
};
export const LIMITES_PAYSAGE = { min: 2, max: 40, polaire: 1.52 };

const T = Object.fromEntries(Object.entries({ herbe: '#a3a05a', sec: '#c4a76a', champ: '#a77b4a', cour: '#cdb083', piste: '#d9b98a', calcaire: '#efe6cf', calcaire2: '#d8c9a6', sterile: '#b17f50', terre: '#4a3220', vert: '#6f9540', eau: '#7d6f4c', gris: '#cfc9bb' }).map(([k, v]) => [k, rgb(v)]));
const mel = (a, b, t) => a.map((x, i) => x + (b[i] - x) * clamp(t));
const [NX, NZ] = [256, 92];

/** Couleur du sol : prairie sèche, champs, village, pistes, roche mise à nu, remise en état. */
function teinter(x, z, v, creux) {
  const f = fbm2(x * 2.4, z * 2.4);
  let k = mel(T.herbe, T.sec, 0.45 + 0.9 * f);
  const champ = lisse(CH.x0 - 0.06, CH.x0 + 0.04, x) * lisse(CH.x1 + 0.06, CH.x1 - 0.04, x) * lisse(CH.z0 - 0.06, CH.z0 + 0.04, z);
  k = mel(k, T.champ, champ * (0.75 + 0.25 * Math.sin(z * 42)));
  k = mel(k, T.cour, lisse(1.35, 0.7, Math.hypot(x - VX, (z - VZ) * 0.9)));
  k = mel(k, T.piste, 0.85 * lisse(0.13, 0.08, Math.abs(z + 3.72 + 0.05 * Math.sin(x * 1.3))));
  k = mel(k, T.eau, lisse(0.5, 0.2, Math.abs(z - zMarigot(x))) * 0.7);
  if (v.demi > 0.02) {
    const autour = Math.max(Math.abs(x - v.x), -z) - v.demi;
    k = mel(k, T.gris, 0.75 * lisse(0.5, 0.0, autour) * (1 - v.doux));
    const [cx, cz] = v.lieux.concasseur;
    k = mel(k, T.gris, 0.9 * lisse(0.75, 0.35, Math.hypot(x - cx, z - cz)) * (1 - v.doux) * v.actif);
  }
  if (v.butte > 0.01) k = mel(k, T.vert, v.butte * lisse(0.3, 0.12, Math.abs(x - v.lieux.butte)) * lisse(-2.5, -2.2, z));
  if (v.terre > 0.01) k = mel(k, T.terre, v.terre * (1 - v.doux) * lisse(0.52, 0.42, Math.hypot(x - v.lieux.terre[0], z - v.lieux.terre[1])));
  if (creux > 0.2) {
    // Roche mise à nu : stérile puis bancs de calcaire.
    const s = sterileEn(x);
    let r = mel(T.calcaire, T.calcaire2, 0.5 + 0.5 * Math.sin(creux * 2.6 + f));
    r = mel(r, T.sterile, lisse(s + 0.6, s - 0.4, creux));
    r = mel(r, T.calcaire, 0.7 * lisse(v.prof - 0.8, v.prof - 0.2, creux) * lisse(s, s + 1, creux));
    // Fronts de taille plus sombres et rayés de bancs, banquettes et fond clairs.
    const pas = creux < v.prof - 0.3 ? creux % 10 : 0;
    const front = lisse(0.25, 1.2, pas) * lisse(9.8, 9, pas);
    r = r.map((c, i) => c * (1 - front * (0.3 + 0.1 * Math.sin(creux * 4.2) + [0, 0.03, 0.09][i])) * (creux > v.prof - 0.3 ? 0.86 + 0.16 * f : 1));
    k = mel(k, r, lisse(0.2, 0.9, creux));
    const remis = v.doux * lisse(0.3, 0.8, creux);
    k = mel(k, v.terreau > 0.5 ? T.terre : T.sterile, remis * 0.85);
    k = mel(k, T.vert, clamp(v.vert * 1.15 - 0.25 * (f + 0.4)) * lisse(0.3, 0.8, creux) * (v.doux > 0.05 ? 1 : 0.6 * lisse(0.1, -0.3, f)));
  }
  return k.map((c) => c * (0.93 + 0.18 * f));
}
/** Bande de la face coupée : fonctions haut(i) et bas(i), une valeur par colonne. */
function creerBande(m) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array((NX + 1) * m * 3);
  const uv = new Float32Array((NX + 1) * m * 2);
  const nor = new Float32Array((NX + 1) * m * 3);
  const idx = [];
  for (let i = 0; i <= NX; i++)
    for (let j = 0; j < m; j++) {
      const k = i * m + j;
      pos[k * 3] = (i / NX - 0.5) * L;
      nor[k * 3 + 2] = 1;
      if (i < NX && j < m - 1) idx.push(k, k + 1, k + m, k + m, k + 1, k + m + 1);
    }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
function poserBande(g, m, haut, bas, z = 0) {
  const p = g.attributes.position;
  const u = g.attributes.uv;
  for (let i = 0; i <= NX; i++) {
    const [h, b] = [haut(i), bas(i)];
    for (let j = 0; j < m; j++) {
      const y = h + ((Math.min(h, b) - h) * j) / (m - 1);
      const k = i * m + j;
      p.setY(k, y);
      p.setZ(k, z);
      u.setXY(k, p.getX(k) * 0.42, y * 0.42);
    }
  }
  p.needsUpdate = true;
  u.needsUpdate = true;
}
/** État affiché de la maquette, qui rejoint peu à peu l'état calculé. */
function cibles(s, res) {
  const actif = s.poste === 'carriere' && s.ans > 0;
  const apres = s.poste === 'apres' && s.avenir !== 'abandon' ? clamp(s.apres / 3) : 0;
  const creuse = s.poste !== 'carte' && res.bilan.extrait > 0;
  const a = (m) => (s.poste !== 'carte' && (s.ans > 0 || s.poste === 'carriere') && s.mesures.includes(m) ? 1 : 0);
  const sec = Math.min(1, (s.ans || 0) / 1);
  const fond = s.profondeur * (1 - res.remise.comble);
  const lame = s.poste === 'apres' && s.apres > 0 && res.bilan.hectares ? (res.remise.eau * 1000) / (res.bilan.hectares * 1e4) : 0;
  return {
    demi: creuse ? res.bilan.cote / 200 : 0,
    prof: creuse ? s.profondeur * sec : 0,
    comble: s.poste === 'apres' ? res.remise.comble * apres : 0,
    doux: apres,
    vert: s.poste === 'apres' ? res.remise.vegetation / 100 : 0,
    terreau: s.mesures.includes('terre') ? 1 : 0,
    butte: a('ecran'),
    terre: a('terre') && s.ans > 0 ? 1 : 0,
    bassin: a('decantation'),
    pompe: actif ? res.bilan.sousNappe : 0,
    actif: actif ? 1 : 0,
    lame,
    fond: s.poste === 'apres' ? s.profondeur + (fond - s.profondeur) * apres : s.profondeur,
    boue: (actif && res.bilan.boue) || (s.poste === 'apres' && s.avenir === 'abandon') ? 1 : 0,
  };
}
const LENT = ['demi', 'prof', 'comble', 'doux', 'vert', 'terreau', 'butte', 'terre', 'bassin', 'pompe', 'actif', 'lame', 'fond', 'boue'];
function useEtat(s, res) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const v = useRef(null);
  const n = useRef(0);
  const but = cibles(s, res);
  const id = s.site;
  if (!v.current || v.current.site !== id) {
    v.current = { ...but, ...(v.current && s.poste !== 'apres' ? { demi: 0, prof: 0 } : {}), site: id, x: xSite(id), lieux: lieux(id) };
    n.current++;
  }
  useFrame((_, dt) => {
    const f = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3.2) : 1;
    let bouge = false;
    for (const k of LENT) {
      const e = but[k] - v.current[k];
      if (e === 0) continue;
      v.current[k] = Math.abs(e) < 0.002 * Math.max(1, Math.abs(but[k])) ? but[k] : v.current[k] + e * f;
      bouge = true;
    }
    if (bouge) {
      n.current++;
      invalidate();
    }
  });
  return { v, n };
}
function Terrain({ etat }) {
  const { v, n } = etat;
  const d = useMemo(() => {
    const g = new THREE.PlaneGeometry(L, P, NX, NZ).rotateX(-Math.PI / 2).translate(0, 0, -P / 2);
    // Lignes resserrées vers la carrière, à l'avant.
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    const B = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      uv.setXY(i, p.getX(i) * 0.9, p.getZ(i) * 0.9);
      B[i] = base(p.getX(i), p.getZ(i));
    }
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
    return { g, B, bandes: { terre: creerBande(3), sterile: creerBande(6), calcaire: creerBande(18), marne: creerBande(6), remblai: creerBande(8), nappe: creerBande(4), lac: creerBande(4) } };
  }, []);
  useEffect(
    () => () => {
      d.g.dispose();
      Object.values(d.bandes).forEach((b) => b.dispose());
    },
    [d],
  );
  const m = useMemo(() => {
    const t = repeter(sol('sable'), 1);
    const cal = matiere('craie');
    const bord = (type, couleur, k) => new THREE.MeshStandardMaterial({ ...repeter(sol(type), k), color: couleur, roughness: 0.95, side: THREE.DoubleSide });
    return {
      haut: new THREE.MeshStandardMaterial({ normalMap: t.normalMap, vertexColors: true, roughness: 0.96, normalScale: new THREE.Vector2(0.5, 0.5) }),
      terre: bord('terreau', '#9c7a58', 1.6),
      sterile: bord('laterite', '#e0b184', 1.2),
      calcaire: new THREE.MeshStandardMaterial({ map: bancs(), normalMap: cal.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.95, side: THREE.DoubleSide }),
      marne: bord('argile', '#8d9a96', 1),
      remblai: bord('savane', '#c79a6c', 1.3),
      nappe: new THREE.MeshPhysicalMaterial({ color: '#2f8fd0', transparent: true, opacity: 0.34, roughness: 0.1, clearcoat: 1, depthWrite: false }),
      lac: new THREE.MeshPhysicalMaterial({ color: '#3f9cc0', transparent: true, opacity: 0.7, roughness: 0.1, clearcoat: 1, depthWrite: false }),
    };
  }, []);
  useEffect(() => () => Object.values(m).forEach((q) => q.dispose()), [m]);
  // Sur les parois raides de la carrière, les bancs de calcaire suivent la hauteur : lignes nettes à toute distance.
  const u = useMemo(() => ({ uTrou: { value: new THREE.Vector4() }, uSterile: { value: 0 } }), []);
  useMemo(() => {
    m.haut.onBeforeCompile = (q) => {
      Object.assign(q.uniforms, u);
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLieu;\nvarying float vPlat;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLieu = position;\nvPlat = normal.y;');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLieu;\nvarying float vPlat;\nuniform vec4 uTrou;\nuniform float uSterile;').replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float dedans = smoothstep(0.06, 0.0, max(abs(vLieu.x - uTrou.x), -vLieu.z) - uTrou.y) * (1.0 - uTrou.w);
        float raide = smoothstep(0.82, 0.5, vPlat) * dedans;
        float h = vLieu.y + 0.012 * sin(vLieu.x * 9.0 + vLieu.z * 7.0) + 0.006 * sin(vLieu.x * 31.0 - vLieu.z * 23.0);
        float banc = smoothstep(0.12, 0.3, abs(fract(h * 13.0) - 0.5) * 2.0);
        float teinte = 0.5 + 0.5 * sin(floor(h * 13.0) * 2.4);
        float fente = smoothstep(0.03, 0.09, abs(fract((vLieu.x - vLieu.z) * 3.1 + floor(h * 13.0) * 0.37) - 0.5));
        vec3 paroi = mix(vec3(0.68, 0.56, 0.38), vec3(0.83, 0.74, 0.55), teinte) * mix(0.62, 1.0, banc) * mix(0.8, 1.0, fente);
        paroi = mix(paroi, vec3(0.44, 0.21, 0.08), smoothstep(uSterile - 0.02, uSterile + 0.03, h));
        diffuseColor.rgb = mix(diffuseColor.rgb, paroi, raide * 0.92);`,
      );
    };
  }, [m, u]);
  const vu = useRef(-1);
  useFrame(() => {
    if (vu.current === n.current) return;
    vu.current = n.current;
    const e = v.current;
    u.uTrou.value.set(e.x, e.demi, e.prof, e.doux);
    u.uSterile.value = base(e.x, -0.6) - sterileEn(e.x) * KY;
    const p = d.g.attributes.position;
    const col = d.g.attributes.color;
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const [creux, ici] = trou(x, z, e);
      const y = d.B[i] + ajout(x, z, e) - ici * KY;
      p.setY(i, y);
      const k = teinter(x, z, e, creux);
      c.setRGB(k[0], k[1], k[2], THREE.SRGBColorSpace);
      col.setXYZ(i, c.r, c.g, c.b);
    }
    p.needsUpdate = true;
    col.needsUpdate = true;
    d.g.computeVertexNormals();
    d.g.computeBoundingSphere();
    const F = Array.from({ length: NX + 1 }, (_, i) => {
      const x = (i / NX - 0.5) * L;
      const b = base(x, 0);
      const [creux, ici] = trou(x, 0, e);
      const surf = b + ajout(x, 0, e) - ici * KY;
      const coupe = Math.min(surf, b - creux * KY);
      return { surf, coupe, t: b - 0.055, s: b - sterileEn(x) * KY - 0.03, c: b - 42 * KY, n: nappeY(x, e), eau: e.x !== undefined && Math.abs(x - e.x) < e.demi ? base(e.x, 0) - e.fond * KY + e.lame * KY : -9 };
    });
    const B = d.bandes;
    const min = Math.min;
    poserBande(B.terre, 3, (i) => F[i].coupe, (i) => min(F[i].coupe, F[i].t));
    poserBande(B.sterile, 6, (i) => min(F[i].coupe, F[i].t), (i) => min(F[i].coupe, F[i].s));
    poserBande(B.calcaire, 18, (i) => min(F[i].coupe, F[i].s), (i) => min(F[i].coupe, F[i].c));
    poserBande(B.marne, 6, (i) => min(F[i].coupe, F[i].c), () => BAS);
    poserBande(B.remblai, 8, (i) => F[i].surf, (i) => F[i].coupe, 0.002);
    poserBande(B.nappe, 4, (i) => min(F[i].n, F[i].surf), () => BAS, 0.006);
    poserBande(B.lac, 4, (i) => Math.max(F[i].surf, e.lame > 0.05 ? F[i].eau : -9), (i) => F[i].surf, 0.004);
  });
  const cotes = useMemo(() => {
    const cote = (x) => {
      const pos = [];
      const uv = [];
      const idx = [];
      for (let i = 0; i <= 50; i++) {
        const z = -(i / 50) * P;
        const h = base(x, z);
        pos.push(x, h, z, x, BAS, z);
        uv.push(z * 0.4, h * 0.4, z * 0.4, BAS * 0.4);
        if (i < 50) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    return [cote(-L / 2), cote(L / 2)];
  }, []);
  useEffect(() => () => cotes.forEach((g) => g.dispose()), [cotes]);
  return (
    <>
      <mesh geometry={d.g} material={m.haut} castShadow receiveShadow frustumCulled={false} />
      {['terre', 'sterile', 'calcaire', 'marne', 'remblai', 'nappe', 'lac'].map((k) => (
        <mesh key={k} geometry={d.bandes[k]} material={m[k]} receiveShadow={k !== 'nappe' && k !== 'lac'} frustumCulled={false} renderOrder={k === 'nappe' ? 2 : k === 'lac' ? 3 : 0} />
      ))}
      {cotes.map((g, i) => (
        <mesh key={i} geometry={g} material={m.sterile} />
      ))}
      <mesh position={[0, BAS - 0.1, -P / 2]} castShadow receiveShadow>
        <boxGeometry args={[L + 0.4, 0.2, P + 0.4]} />
        <meshStandardMaterial color="#5a3f28" roughness={0.6} />
      </mesh>
    </>
  );
}
let toileBancs = null;
/** Bancs de calcaire clair, séparés par des joints plus sombres. */
function bancs() {
  if (toileBancs) return toileBancs;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  const r = alea(8);
  x.fillStyle = '#e9dcbd';
  x.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; ) {
    const h = 26 + r() * 34;
    x.fillStyle = ['#f0e6cb', '#e3d4b0', '#eadfc3', '#d9c9a2'][Math.floor(r() * 4)];
    x.fillRect(0, y, 512, h);
    x.strokeStyle = 'rgba(120,96,58,0.55)';
    x.lineWidth = 2.4;
    x.beginPath();
    for (let i = 0; i <= 512; i += 16) x[i ? 'lineTo' : 'moveTo'](i, y + 1.6 * Math.sin(i / 40 + y));
    x.stroke();
    for (let q = r() * 60; q < 512; q += 40 + r() * 90) {
      x.beginPath();
      x.moveTo(q, y);
      x.lineTo(q + (r() - 0.5) * 8, y + h);
      x.stroke();
    }
    y += h;
  }
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.25)' : 'rgba(110,90,55,0.16)';
    x.fillRect(r() * 512, r() * 512, 1 + r() * 3, 1 + r() * 2);
  }
  toileBancs = new THREE.CanvasTexture(c);
  toileBancs.wrapS = toileBancs.wrapT = THREE.RepeatWrapping;
  toileBancs.colorSpace = THREE.SRGBColorSpace;
  toileBancs.anisotropy = 8;
  return toileBancs;
}
const CLAIR = new THREE.Color('#3f9cc0');
const BOUE = new THREE.Color('#a9824c');
function Eaux({ etat }) {
  const { v } = etat;
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const m = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(5, 2);
    n.needsUpdate = true;
    const q = (color) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity: 0.86, roughness: 0.1, clearcoat: 1, normalMap: n, normalScale: new THREE.Vector2(0.3, 0.3) });
    return { n, marigot: q('#3f9cc0'), bassin: q('#7fae9b'), lac: q('#3a93b8') };
  }, []);
  const lac = useRef();
  const bas = useRef();
  useFrame(() => {
    const e = v.current;
    m.marigot.color.copy(CLAIR).lerp(BOUE, e.boue * 0.85);
    if (lac.current) {
      lac.current.visible = e.lame > 0.05 && e.demi > 0.05;
      lac.current.scale.set(Math.max(0.01, e.demi * 2), 1, Math.max(0.01, e.demi));
      lac.current.position.set(e.x, base(e.x, 0) - e.fond * KY + e.lame * KY, -e.demi / 2);
    }
    if (bas.current) {
      bas.current.visible = e.bassin > 0.5;
      bas.current.position.set(e.lieux.bassin[0], base(...e.lieux.bassin) - 0.05, e.lieux.bassin[1]);
    }
    if (!anime) return;
    m.n.offset.set(TEMPS.value * 0.02, TEMPS.value * 0.008);
    invalidate();
  });
  return (
    <>
      <mesh material={m.marigot} rotation={[-Math.PI / 2, 0, 0]} position={[0, NIVEAU_MARIGOT, -4.45]}>
        <planeGeometry args={[L - 0.02, 0.9]} />
      </mesh>
      <mesh ref={bas} material={m.bassin} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.98, 0.62]} />
      </mesh>
      <group ref={lac}>
        <mesh material={m.lac} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1, 1]} />
        </mesh>
      </group>
    </>
  );
}

// ——— Engins ———————————————————————————————————————————————————————————————————————————————————————
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
const JAUNE = '#f0b323';
const cache = new Map();
const unique = (cle, f) => (cache.has(cle) ? cache.get(cle) : cache.set(cle, f()).get(cle));
const geoBenne = () =>
  unique('benne', () => {
    const p = [[bx(0.34, 0.035, 0.12), '#3a3d41', [0, 0.075, 0]], [bx(0.085, 0.09, 0.15), JAUNE, [0.135, 0.145, 0]], [bx(0.01, 0.045, 0.12), '#22303c', [0.179, 0.16, 0]], [bx(0.05, 0.045, 0.152), '#22303c', [0.14, 0.16, 0]], [bx(0.06, 0.05, 0.16), JAUNE, [0.165, 0.085, 0]]];
    p.push([bx(0.23, 0.014, 0.17), '#d99a17', [-0.045, 0.12, 0], [0, 0, 0.05]], [bx(0.23, 0.075, 0.012), JAUNE, [-0.045, 0.16, 0.085]], [bx(0.23, 0.075, 0.012), JAUNE, [-0.045, 0.16, -0.085]], [bx(0.012, 0.075, 0.17), JAUNE, [0.072, 0.165, 0]], [bx(0.09, 0.012, 0.17), JAUNE, [0.12, 0.208, 0]]);
    for (const [x, z] of [[0.12, 0.075], [0.12, -0.075], [-0.1, 0.075], [-0.1, -0.075]]) p.push([new THREE.TorusGeometry(0.036, 0.02, 8, 20), '#1b1b1d', [x, 0.055, z]], [cy(0.026, 0.026, 0.03, 12), '#d9b34a', [x, 0.055, z], [Math.PI / 2, 0, 0]]);
    return fondre(p);
  });
const geoCharge = () => unique('charge', () => mergeGeometries(Array.from({ length: 9 }, (_, i) => rocher(0.035, i + 2, { detail: 1, aplati: 0.8 }).translate(-0.12 + (i % 3) * 0.055, 0.185 + (i % 2) * 0.012, -0.05 + Math.floor(i / 3) * 0.05))));
const matCharge = () => unique('mat-charge', () => new THREE.MeshStandardMaterial({ color: '#efe5cc', roughness: 1 }));
/** Trajet : fond de la carrière, rampe, puis concasseur. */
function chemin(t, e) {
  const d = e.demi;
  const zr = -d + 0.24;
  const pts = [[e.x - d * 0.25, -d * 0.36], [e.x - d * 0.6, zr], [e.x + d - 0.05, zr], [e.x + d + 0.05, -d - 0.25], [e.lieux.concasseur[0] + 0.1, e.lieux.concasseur[1] + 0.42]];
  const l = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let s = t * l.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < l.length - 1 && s > l[i]) s -= l[i++];
  const u = clamp(s / l[i]);
  const [a, b] = [pts[i], pts[i + 1]];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(-(b[1] - a[1]), b[0] - a[0])];
}
function Benne({ etat, phase, vitesse }) {
  const ref = useRef();
  const roc = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const e = etat.v.current;
    if (!ref.current) return;
    ref.current.visible = e.actif > 0.5 && e.demi > 0.72;
    if (!ref.current.visible) return;
    const t = ((anime ? TEMPS.value * vitesse : 0.2) + phase) % 2;
    const monte = t < 1;
    const u = monte ? t : 2 - t;
    const [x, z, a] = chemin(u, e);
    const cote = monte ? 0.045 : -0.045;
    ref.current.position.set(x, hauteur(x, z, e), z + cote);
    const but = monte ? a : a + Math.PI;
    let q = but - ref.current.rotation.y;
    q = Math.atan2(Math.sin(q), Math.cos(q));
    ref.current.rotation.y += anime ? q * (1 - Math.exp(-dt * 6)) : q;
    const [x2, z2] = chemin(Math.min(1, u + 0.02), e);
    const penche = Math.atan2(hauteur(x2, z2, e) - hauteur(x, z, e), Math.max(0.03, Math.hypot(x2 - x, z2 - z)));
    ref.current.rotation.z = clamp(monte ? penche : -penche, -0.5, 0.5);
    roc.current.visible = monte;
    if (anime) invalidate();
  });
  return (
    <group ref={ref} rotation-order="YXZ">
      <mesh geometry={geoBenne()} material={matBati()} castShadow />
      <mesh ref={roc} geometry={geoCharge()} material={matCharge()} castShadow />
    </group>
  );
}
function Pelle({ etat }) {
  const ref = useRef();
  const tour = useRef();
  const bras = useRef();
  const av = useRef();
  const { anime } = useAmbiance();
  const g = unique('pelle', () => ({
    base: fondre([[bx(0.26, 0.06, 0.055), '#26282b', [0, 0.03, 0.075]], [bx(0.26, 0.06, 0.055), '#26282b', [0, 0.03, -0.075]], [bx(0.14, 0.03, 0.12), '#55595e', [0, 0.055, 0]]]),
    tour: fondre([[bx(0.2, 0.085, 0.18), JAUNE, [-0.03, 0.055, 0]], [bx(0.085, 0.1, 0.075), JAUNE, [0.045, 0.11, 0.05]], [bx(0.07, 0.05, 0.078), '#22303c', [0.052, 0.125, 0.05]], [bx(0.05, 0.075, 0.17), '#3a3d41', [-0.13, 0.055, 0]]]),
    fleche: fondre([[bx(0.24, 0.035, 0.032), JAUNE, [0.11, 0, 0]]]),
    avant: fondre([[bx(0.17, 0.028, 0.028), JAUNE, [0.075, 0, 0]], [bx(0.075, 0.07, 0.085), '#6d7278', [0.16, -0.035, 0], [0, 0, 0.5]]]),
  }));
  useFrame(() => {
    const e = etat.v.current;
    if (!ref.current) return;
    ref.current.visible = e.actif > 0.5 && e.demi > 0.35;
    if (!ref.current.visible) return;
    const [x, z] = [e.x - e.demi * 0.38, -e.demi * 0.3];
    ref.current.position.set(x, hauteur(x, z, e), z);
    const t = anime ? TEMPS.value * 0.9 : 0;
    tour.current.rotation.y = 2.5 + 1.1 * Math.sin(t);
    bras.current.rotation.z = 0.55 + 0.22 * Math.sin(t * 2 + 1);
    av.current.rotation.z = -1.75 + 0.35 * Math.sin(t * 2);
  });
  return (
    <group ref={ref} scale={1.25}>
      <mesh geometry={g.base} material={matBati()} castShadow />
      <group ref={tour} position={[0, 0.05, 0]}>
        <mesh geometry={g.tour} material={matBati()} castShadow />
        <group ref={bras} position={[0.06, 0.08, -0.02]}>
          <mesh geometry={g.fleche} material={matBati()} castShadow />
          <group ref={av} position={[0.23, 0, 0]}>
            <mesh geometry={g.avant} material={matBati()} castShadow />
          </group>
        </group>
      </group>
    </group>
  );
}
/** Concasseur : trémie, tour, tapis et tas de calcaire broyé. */
function Concasseur({ etat, gravats }) {
  const ref = useRef();
  const tas = useRef();
  const g = unique('concasseur', () => {
    const p = [[cy(0.17, 0.08, 0.14, 4), '#6c7a86', [0, 0.36, 0], [0, Math.PI / 4, 0]], [bx(0.22, 0.2, 0.2), '#b8542f', [0, 0.2, 0]], [bx(0.13, 0.12, 0.12), '#e6e3da', [0.2, 0.06, 0.12]], [bx(0.09, 0.05, 0.124), '#22303c', [0.2, 0.08, 0.12]]];
    for (const [x, z] of [[-0.09, 0.08], [0.09, 0.08], [-0.09, -0.08], [0.09, -0.08]]) p.push([bx(0.02, 0.22, 0.02), '#4a5057', [x, 0.08, z]]);
    p.push([bx(0.62, 0.02, 0.065), '#33373b', [-0.33, 0.25, 0], [0, 0, -0.42]], [bx(0.62, 0.012, 0.012), '#d99a17', [-0.33, 0.272, 0.036], [0, 0, -0.42]], [bx(0.62, 0.012, 0.012), '#d99a17', [-0.33, 0.272, -0.036], [0, 0, -0.42]], [bx(0.016, 0.3, 0.016), '#4a5057', [-0.42, 0.13, 0.02]], [bx(0.016, 0.3, 0.016), '#4a5057', [-0.42, 0.13, -0.02]]);
    return fondre(p);
  });
  const c = unique('tas', () => ({ blanc: new THREE.ConeGeometry(0.24, 0.24, 28, 4), gris: mergeGeometries(Array.from({ length: 46 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 46); return rocher(0.05 + 0.02 * (i % 3), i + 40, { detail: 1 }).translate(Math.cos(i * 2.4) * 0.26 * r, 0.04 + 0.16 * (1 - r), Math.sin(i * 2.4) * 0.26 * r); })) }));
  useFrame(() => {
    const e = etat.v.current;
    const [x, z] = e.lieux.concasseur;
    ref.current.visible = e.actif > 0.5;
    ref.current.position.set(x, base(x, z), z);
    const [a, b] = e.lieux.gravats;
    tas.current.visible = e.actif > 0.5 && gravats;
    tas.current.position.set(a, base(a, b), b);
  });
  return (
    <>
      <group ref={ref}>
        <mesh geometry={g} material={matBati()} castShadow receiveShadow />
        <mesh geometry={c.blanc} material={matCharge()} position={[-0.62, 0.11, 0]} castShadow receiveShadow />
      </group>
      <group ref={tas}>
        <mesh geometry={c.gris} castShadow receiveShadow>
          <meshStandardMaterial color="#9c9b98" roughness={1} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-0.1 + i * 0.07, 0.16 + (i % 2) * 0.05, 0.06 - i * 0.05]} rotation={[0.5 * i, i, 0.9 - i * 0.4]} castShadow>
            <boxGeometry args={[0.2, 0.05, 0.08]} />
            <meshStandardMaterial color={i % 2 ? '#b4583a' : '#b9b6ae'} roughness={0.95} />
          </mesh>
        ))}
      </group>
    </>
  );
}
/** Poussière : panache au-dessus des pistes, puis nuage poussé vers le village. */
function Poussiere({ s, res, etat }) {
  const ref = useRef();
  const actif = s.poste === 'carriere' && s.ans > 0;
  const local = (s.extraction / 300) * (s.mesures.includes('arrosage') ? 0.3 : 1);
  const nuage = res.bilan.poussiere / 100;
  useFrame(() => {
    const e = etat.v.current;
    if (ref.current) ref.current.position.set(e.x, base(e.x, 0) - 0.1, -e.demi * 0.7);
  });
  if (!actif) return null;
  const vers = Math.max(1.2, etat.v.current.x - etat.v.current.demi - VX);
  return (
    <group ref={ref}>
      <group position={[0, -s.profondeur * KY * 0.8, 0]}>
        <Panache graine={1} long={0.9} haut={0.75} gros={0.75} teintes={['#efe3c8', '#e2d2b0']} force={Math.min(1, 0.6 * local)} nombre={10} />
      </group>
      <group rotation={[0, Math.PI, 0]}>
        <Panache graine={3} long={vers + 1.2} haut={0.75} gros={1.7} teintes={['#ead9b6', '#dcc698']} force={Math.min(1, nuage * 1.5)} nombre={18} />
      </group>
    </group>
  );
}
/** Puits du village, coupé : son fond ne suit pas la nappe quand elle baisse. */
const XP = -5.35;
function PuitsCoupe({ etat }) {
  const eau = useRef();
  const PROF = 18.5;
  const y0 = base(XP, 0);
  useFrame(() => {
    const n = nappeY(XP, etat.v.current);
    const f = y0 - PROF * KY;
    if (!eau.current) return;
    const h = n - f;
    eau.current.visible = h > 0.005;
    eau.current.scale.y = Math.max(0.001, h);
    eau.current.position.y = f + h / 2;
  });
  return (
    <group position={[XP, 0, 0.012]}>
      <mesh position={[0, y0 - (PROF * KY) / 2, 0]}>
        <planeGeometry args={[0.15, PROF * KY]} />
        <meshStandardMaterial color="#2a1d13" roughness={1} />
      </mesh>
      {[-1, 1].map((c) => (
        <mesh key={c} position={[c * 0.09, y0 - (PROF * KY) / 2 + 0.06, 0.01]} castShadow>
          <boxGeometry args={[0.035, PROF * KY + 0.14, 0.05]} />
          <meshStandardMaterial color="#b9b1a2" roughness={0.95} />
        </mesh>
      ))}
      <mesh ref={eau} position={[0, 0, 0.012]}>
        <boxGeometry args={[0.145, 1, 0.02]} />
        <meshPhysicalMaterial color="#49b3e6" roughness={0.05} clearcoat={1} emissive="#1c78b0" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, y0 + 0.34, -0.02]} castShadow>
        <boxGeometry args={[0.34, 0.03, 0.03]} />
        <meshStandardMaterial color="#6b4c2d" roughness={0.9} />
      </mesh>
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, y0 + 0.17, -0.02]} castShadow>
          <cylinderGeometry args={[0.013, 0.015, 0.36, 8]} />
          <meshStandardMaterial color="#6b4c2d" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

const MAISONS = (() => {
  const r = alea(5);
  const l = [['mosquee', VX - 0.35, VZ - 0.75, 0.3, 0.55, 1, 1, 0], ['forage', VX + 0.55, VZ - 1.05, 0, 0.42, 1, 1, 0]];
  const pos = [[-0.95, 0.35], [-0.45, 0.45], [0.1, 0.5], [0.62, 0.3], [-1.05, -0.2], [0.0, -0.1], [0.75, -0.3], [0.35, 0.02], [-0.5, 0.0], [0.15, -0.65], [-1.0, -0.85], [-0.75, -1.35], [0.0, -1.35], [0.6, 0.85], [-0.2, 0.92], [-1.0, 0.85]];
  pos.forEach(([x, z], i) => l.push([i % 3 === 2 ? 'case' : 'maison', VX + x * 1.02, VZ + z, (r() - 0.5) * 0.7, i % 3 === 2 ? 0.66 : 0.56, 1, 1, i % 4]));
  return l;
})();
const solBati = (x, z) => base(x, z);
/** Arbres du pays ; ceux que la carrière atteint disparaissent. */
const BROUSSE = (() => {
  const r = alea(23);
  const l = [];
  for (let i = 0; i < 900 && l.length < 96; i++) {
    const [x, z] = [(r() - 0.5) * (L - 0.4), -0.12 - r() * (P - 0.5)];
    if (Math.abs(z - zMarigot(x)) < 0.4 || Math.abs(z + 3.72) < 0.22) continue;
    if (Math.hypot(x - VX, z - VZ) < 1.45) continue;
    const champ = x > CH.x0 && x < CH.x1 && z > CH.z0;
    if (champ && r() > 0.12) continue;
    if (l.some((a) => Math.hypot(a.x - x, a.z - z) < 0.26)) continue;
    const t = r();
    l.push({ type: t < 0.08 ? 'baobab' : t < 0.45 ? 'acacia' : t < 0.6 ? 'feuillu' : 'buisson', x, z, y: base(x, z) - 0.01, e: t < 0.08 ? 0.62 : 0.3 + r() * 0.2, a: r() * 6 });
  }
  return l;
})();
function Nature({ s, res }) {
  const x = xSite(s.site);
  const li = lieux(s.site);
  const carte = s.poste === 'carte';
  const demi = carte ? 0 : res.bilan.cote / 200;
  const travaux = !carte && s.ans > 0;
  const tailles = useMemo(
    () =>
      BROUSSE.map((a) => {
        if (demi && Math.max(Math.abs(a.x - x), -a.z) < demi + 0.12) return 0;
        if (carte && SITES.some((q) => Math.abs(a.x - q.x / 100) < 0.8 && a.z > -1.35)) return 0;
        if (travaux && [li.bassin, li.terre, li.concasseur, li.gravats].some(([u, v]) => Math.hypot(a.x - u, a.z - v) < 0.62)) return 0;
        return travaux && Math.abs(a.x - li.butte) < 0.2 && a.z > -2.5 ? 0 : 1;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [demi, x, travaux, carte],
  );
  const mil = useMemo(() => {
    const l = [];
    for (let i = 0; i < 25; i++)
      for (let k = 0; k < 17; k++) {
        const [u, z] = [CH.x0 + 0.08 + i * 0.112, -0.1 - k * 0.15];
        if (demi && Math.max(Math.abs(u - x), -z) < demi + 0.05) continue;
        l.push({ x: u + 0.02 * Math.sin(k * 7 + i), z, y: base(u, z), e: 0.85 + 0.3 * Math.abs(Math.sin(i * 3.1 + k)), a: i + k, avant: 1, apres: 1 });
      }
    return l;
  }, [demi, x]);
  const ecran = useMemo(() => Array.from({ length: 15 }, (_, i) => ({ type: i % 2 ? 'filao' : 'acacia', x: li.butte + (i % 3) * 0.05 - 0.05, z: -0.12 - i * 0.155, y: base(li.butte, -0.12 - i * 0.155) + 0.2, e: 0.42 + (i % 4) * 0.05, a: i })), [li.butte]);
  const ecranOn = s.poste !== 'carte' && s.mesures.includes('ecran');
  return (
    <>
      <Peuplement arbres={BROUSSE} tailles={tailles} />
      <Peuplement key={s.site} arbres={ecran} tailles={useMemo(() => ecran.map(() => (ecranOn ? 1 : 0)), [ecran, ecranOn])} />
      <Touffes key={mil.length} type="mil" l={mil} />
    </>
  );
}
/** Ce qui pousse dans l'ancienne carrière. */
function Reprise({ s, res }) {
  const x = xSite(s.site);
  const demi = res.bilan.cote / 200;
  const v = res.remise.vegetation / 100;
  const fin = useMemo(() => ({ x, demi, prof: s.profondeur, comble: res.remise.comble, doux: s.avenir === 'abandon' ? 0 : 1, lieux: lieux(s.site), butte: 0, terre: 0, bassin: 0 }), [x, demi, s.profondeur, s.site, s.avenir, res.remise.comble]);
  const eau = s.avenir === 'eau' || res.remise.eau > 0;
  const niveau = base(x, 0) - s.profondeur * (1 - fin.comble) * KY + (res.bilan.hectares ? ((res.remise.eau * 1000) / (res.bilan.hectares * 1e4)) * KY : 0);
  const arbres = useMemo(() => {
    const r = alea(31);
    const l = [];
    for (let i = 0; i < 900 && l.length < 90; i++) {
      const [u, z] = [x + (r() * 2 - 1) * demi, -0.08 - r() * (demi - 0.08)];
      const y = hauteur(u, z, fin);
      if (l.some((a) => Math.hypot(a.x - u, a.z - z) < 0.2)) continue;
      l.push({ type: ['acacia', 'feuillu', 'acacia', 'filao'][i % 4], x: u, z, y: y - 0.01, e: 0.36 + r() * 0.2, a: r() * 6, r: r() });
    }
    return l;
  }, [x, demi, fin]);
  const tailles = useMemo(() => {
    const k = { foret: v, eau: v * 0.55, champs: v * 0.1, abandon: v * 0.5 }[s.avenir];
    const age = 0.25 + 0.75 * (1 - Math.exp(-s.apres / 8));
    return arbres.map((a) => (s.apres > 0 && a.r < k && (!eau || a.y > niveau + 0.04) ? age : 0));
  }, [arbres, v, s.avenir, s.apres, eau, niveau]);
  const herbes = useMemo(() => {
    if (s.apres === 0) return [];
    const r = alea(12);
    const l = [];
    const mil = s.avenir === 'champs';
    const n = Math.round((mil ? 420 : 520) * v);
    for (let i = 0; i < 2600 && l.length < n; i++) {
      let [u, z] = [x + (r() * 2 - 1) * demi * 0.97, -0.05 - r() * (demi - 0.08)];
      if (mil) [u, z] = [Math.round(u / 0.11) * 0.11, Math.round(z / 0.15) * 0.15];
      const y = hauteur(u, z, fin);
      if (eau && y < niveau + 0.01) continue;
      l.push({ x: u, z, y, e: mil ? 0.7 + r() * 0.3 : 0.7 + r() * 0.7, a: r() * 6, avant: 1, apres: 1 });
    }
    return l;
  }, [s.apres, s.avenir, v, x, demi, fin, eau, niveau]);
  return (
    <>
      <Peuplement key={`${s.site}-${s.avenir}-${s.profondeur}`} arbres={arbres} tailles={tailles} />
      {herbes.length > 0 && <Touffes key={`${s.avenir}-${herbes.length}`} type={s.avenir === 'champs' ? 'mil' : 'verte'} l={herbes} />}
      {s.avenir !== 'abandon' && s.apres > 2 && <Oiseaux nombre={Math.round(3 + 9 * v)} centre={CENTRES[s.site]} rayon={1.5} haut={1.1} />}
    </>
  );
}
const CENTRES = Object.fromEntries(SITES.map((q) => [q.id, [q.x / 100, -1.2]]));
/** Limites d'une concession, posées sur le relief. */
function Contour({ x, demi, couleur, largeur = 0.035, y = 0.03 }) {
  const g = useMemo(() => {
    const coins = [[-demi, 0], [-demi, -demi], [demi, -demi], [demi, 0]];
    const gs = [];
    for (let i = 0; i < 3; i++) {
      const [a, b] = [coins[i], coins[i + 1]];
      const n = 22;
      for (let k = 0; k < n; k += 2) {
        const p = (t) => {
          const [u, z] = [x + a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          return new THREE.Vector3(u, base(u, z) + y, z - 0.01);
        };
        gs.push(new THREE.TubeGeometry(new THREE.LineCurve3(p(k / n), p((k + 1) / n)), 1, largeur / 2, 6));
      }
    }
    return mergeGeometries(gs);
  }, [x, demi, largeur, y]);
  useEffect(() => () => g.dispose(), [g]);
  return (
    <mesh geometry={g}>
      <meshBasicMaterial color={couleur} toneMapped={false} />
    </mesh>
  );
}
function Sites({ s, res, actions }) {
  return SITES.map((q) => {
    const x = q.x / 100;
    const on = s.site === q.id;
    return (
      <group key={q.id}>
        <Contour x={x} demi={on ? res.bilan.cote / 200 : 2} couleur={on ? '#d42a1c' : '#ffffff'} largeur={on ? 0.055 : 0.028} />
        <Interactif nom={q.nom} position={[x, base(x, -0.9), -0.9]} rayon={0.8} actif={on} halo={false} hauteurNom={1.3} onSelect={() => actions.site(q.id)}>
          <Epingle haut={0.75} couleur={on ? '#d42a1c' : '#1b5fc1'} choisi={on} />
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.6, 8]} />
            <meshStandardMaterial color="#20304a" />
          </mesh>
          <Chevalet texte={`Site ${q.lettre}`} actif={on} largeur={1.3} hauteur={0.46} position={[0, 0.34, 0.76]} />
          {[-0.5, 0.5].map((u) => (
            <mesh key={u} position={[u, 0.18, 0.74]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.4, 8]} />
              <meshStandardMaterial color="#6b4c2d" roughness={0.9} />
            </mesh>
          ))}
        </Interactif>
      </group>
    );
  });
}
export default function Paysage3D({ s, res, actions, choisi, calque }) {
  const etat = useEtat(s, res);
  const carte = s.poste === 'carte';
  const x = xSite(s.site);
  const demi = res.bilan.cote / 200;
  const droite = s.site === 'champs';
  // Les couches se lisent hors du trou, du côté le plus large.
  const xl = droite ? x + Math.max(demi, 0.4) + 0.8 : x - Math.max(demi, 0.4) - 0.9;
  const lib = useRef(null);
  lib.current = { xl, etat };
  const ancre = useCallback((id, _oeil, sortie) => {
    const { xl: u, etat: e } = lib.current;
    const pas = { terre: 0, sterile: 0.25, calcaire: 0.5, nappe: 0.75 }[id];
    const X = clamp(u + pas, -5, 6);
    const b = base(X, 0);
    const y = { terre: b - 0.03, sterile: b - (sterileEn(X) * KY + 0.05) / 2 - 0.03, calcaire: b - (sterileEn(X) + 5) * KY, nappe: nappeY(X, e.v.current) - 0.12 }[id];
    sortie.set(X, y, DZ + 0.03);
    return true;
  }, []);
  return (
    <>
      <Exterieur soleil={[-0.42, 0.78, 0.62]} etendueOmbres={9.5} cible={[0, 0, 0]} intensite={3.3} solVisible={false} horizon={false} />
      <FondFlou nom="mil" y={-5} />
      <group position={[0, 0, DZ]}>
        <Terrain etat={etat} />
        <Eaux etat={etat} />
        <Batiments liste={MAISONS} sol={solBati} />
        <PuitsCoupe etat={etat} />
        <Nature s={s} res={res} />
        {carte && <Sites s={s} res={res} actions={actions} />}
        {s.poste === 'carriere' && (
          <>
            <Contour x={x} demi={2} couleur="#ffffff" largeur={0.028} />
            <Pelle etat={etat} />
            <Benne etat={etat} phase={0} vitesse={0.11} />
            <Benne etat={etat} phase={1} vitesse={0.11} />
            {s.extraction >= 250 && <Benne etat={etat} phase={0.52} vitesse={0.11} />}
            {s.extraction >= 400 && <Benne etat={etat} phase={1.5} vitesse={0.11} />}
            <Concasseur etat={etat} gravats={s.mesures.includes('recyclage')} />
            <Poussiere key={`${s.site}-${Math.round(demi * 4)}`} s={s} res={res} etat={etat} />
          </>
        )}
        {s.poste === 'apres' && (
          <>
            <Reprise s={s} res={res} />
            <Apparait on={s.avenir === 'abandon'} position={[x - demi - 0.35, base(x - demi - 0.35, -0.2), -0.12]}>
              <Chevalet texte="Danger" actif largeur={0.8} hauteur={0.3} />
            </Apparait>
          </>
        )}
      </group>
      {!carte && <Suiveur calque={calque} ancre={ancre} ids={IDS} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />}
    </>
  );
}
const IDS = ['terre', 'sterile', 'calcaire', 'nappe'];
