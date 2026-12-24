'use client';
// Équation-bilan : les atomes des réactifs volent se regrouper en produits.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { EQS, MODELES, STYLE, ecrire } from '@/lab-engine/models/reaction/modele';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { doux } from '../commun/progres';
import { geoBoule, matAtome } from '../matiere/Molecules3D';
import { Moniteur } from '../paillasse/appareils';
import { plastiqueNoir, useToile } from '../paillasse/verres';

const POLICE = 'system-ui, sans-serif';
const L = 2.55;
const P = 1.6;
const XG = -1.4;
const XD = 1.4;
const Y0 = 0.62;
/** Places de tous les atomes d'un côté : une rangée par corps. */
function ranger(formules, coefs, k, x0) {
  const l = [];
  const n = {};
  formules.forEach((f, i) => {
    const z = formules.length === 1 ? 0 : (i - 0.5) * 0.84;
    const cell = Math.min(0.84, (L - 0.25) / coefs[i]);
    for (let j = 0; j < coefs[i]; j++) {
      const x = x0 + (j - (coefs[i] - 1) / 2) * cell;
      const a = coefs[i] > 3 ? 1 : 0.35;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      const bas = Math.min(...MODELES[f].map((p) => p[2] - STYLE[p[0]].r * 1.15));
      MODELES[f].forEach(([e, px, py, pz]) => {
        n[e] = (n[e] ?? -1) + 1;
        l.push({ cle: `${e}${n[e]}`, e, v: [x + (px * c + pz * s) * k, Y0 + (py - bas) * k, z + (-px * s + pz * c) * k] });
      });
    }
  });
  return l;
}
function Atome({ e, de, vers, k, lance, rang, fantome }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const p = useRef(new THREE.Vector3(...(lance && vers ? vers : de)));
  const t = useRef(lance ? 1 : 0);
  const but = lance && vers ? vers : de;
  useEffect(() => {
    if (!lance) t.current = 0;
    if (!anime) p.current.set(...but);
    ref.current.position.copy(p.current);
  });
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05);
    if (lance && vers && anime) {
      if (t.current < 1.0001) {
        t.current = Math.min(1.0001, t.current + (dt * Math.max(0.2, rythme())) / 3.4);
        const u = doux(Math.min(1, Math.max(0, (t.current * 1.45 - (rang % 9) * 0.05))));
        p.current.set(de[0] + (vers[0] - de[0]) * u, de[1] + (vers[1] - de[1]) * u + Math.sin(u * Math.PI) * (0.75 + (rang % 4) * 0.1), de[2] + (vers[2] - de[2]) * u);
      }
    } else if (anime) {
      const q = 1 - Math.exp(-dt * 8);
      p.current.x += (but[0] - p.current.x) * q;
      p.current.y += (but[1] - p.current.y) * q;
      p.current.z += (but[2] - p.current.z) * q;
    }
    ref.current.position.copy(p.current);
  });
  return (
    <mesh ref={ref} geometry={geoBoule()} material={fantome ? matFantome(STYLE[e].c) : matAtome(STYLE[e].c)} scale={STYLE[e].r * 1.15 * k} castShadow={!fantome} renderOrder={fantome ? 5 : 0} />
  );
}
const fantomes = {};
const matFantome = (c) => (fantomes[c] ??= new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.42, roughness: 0.4, depthWrite: true }));
function Plateau({ titre, masse, couleur, ...props }) {
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#c6d8b0';
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#16210f';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = `800 ${h * 0.46}px ${POLICE}`;
    g.fillText(titre, l * 0.03, h * 0.54);
    g.textAlign = 'right';
    g.font = `700 ${h * 0.62}px "DejaVu Sans Mono", Menlo, monospace`;
    g.fillText(`${masse} g`, l * 0.97, h * 0.54);
  }, `${titre}|${masse}`, 768, 110);
  return (
    <group {...props}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow><boxGeometry args={[L + 0.16, 0.5, P + 0.1]} /><meshPhysicalMaterial color="#eef1f4" roughness={0.38} clearcoat={0.5} /></mesh>
      <mesh position={[0, 0.555, 0]} castShadow receiveShadow><boxGeometry args={[L, 0.09, P]} /><meshStandardMaterial color="#dfe8f3" roughness={0.45} /></mesh>
      <mesh position={[0, 0.555, P / 2 + 0.004]}><boxGeometry args={[L, 0.09, 0.01]} /><meshStandardMaterial color={couleur} roughness={0.5} /></mesh>
      <mesh position={[0, 0.27, P / 2 + 0.06]} material={plastiqueNoir()}><boxGeometry args={[L * 0.94, 0.38, 0.03]} /></mesh>
      <mesh position={[0, 0.27, P / 2 + 0.078]}><planeGeometry args={[L * 0.9, 0.33]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
}
function dessiner(g, l, h, m, r) {
  g.fillStyle = '#0f2138';
  g.fillRect(0, 0, l, h);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#8fc2ff';
  g.font = `700 ${h * 0.09}px ${POLICE}`;
  g.fillText(EQS[m.eq].nom, l / 2, h * 0.09);
  g.fillStyle = r.bilan.equilibree ? '#7ee0a3' : '#ffffff';
  g.font = `800 ${h * 0.155}px ${POLICE}`;
  g.fillText(r.equation, l / 2, h * 0.27, l * 0.95);
  const n = r.bilan.elements.length;
  g.font = `700 ${h * 0.075}px ${POLICE}`;
  g.fillStyle = '#8fc2ff';
  g.fillText('atomes', l * 0.2, h * 0.45);
  g.fillText('à gauche', l * 0.44, h * 0.45);
  g.fillText('à droite', l * 0.68, h * 0.45);
  g.fillStyle = r.bilan.equilibree ? '#7ee0a3' : '#ffb000';
  g.font = `700 ${h * 0.08}px ${POLICE}`;
  g.fillText(r.bilan.equilibree ? `${fr(r.bilan.masseReactifs, 1)} g de chaque côté` : `${fr(r.bilan.masseReactifs, 1)} g à gauche, ${fr(r.bilan.masseProduits, 1)} g à droite`, l / 2, h * 0.93);
  r.bilan.elements.forEach((e, i) => {
    const y = h * (0.55 + i * (n > 2 ? 0.12 : 0.15));
    const ok = e.gauche === e.droite;
    g.fillStyle = STYLE[e.element].c;
    g.beginPath();
    g.arc(l * 0.14, y, h * 0.05, 0, 7);
    g.fill();
    g.fillStyle = '#fff';
    g.font = `800 ${h * 0.1}px ${POLICE}`;
    g.fillText(e.element, l * 0.22, y);
    g.fillStyle = ok ? '#7ee0a3' : '#ffb000';
    g.fillText(e.gauche, l * 0.44, y);
    g.fillText(e.droite, l * 0.68, y);
    g.fillText(ok ? '✓' : '≠', l * 0.86, y);
  });
}
export function Atomes3D({ m, r, actions, sel }) {
  const e = EQS[m.eq];
  const n = e.reactifs.length;
  const maxC = Math.max(...m.coefs);
  const k = 0.235 * Math.min(1, 3.4 / maxC);
  const cle = `${m.eq}|${m.coefs.join()}`;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const [g, d] = useMemo(() => [ranger(e.reactifs, m.coefs.slice(0, n), k, XG), ranger(e.produits, m.coefs.slice(n), k, XD)], [cle]);
  const places = useMemo(() => Object.fromEntries(d.map((a) => [a.cle, a.v])), [d]);
  return (
    <group position={[0, 0, 0.35]}>
      <Interactif nom="Plateaux d’atomes" onSelect={() => (sel === 'plateaux-atomes' ? actions.lancer() : actions.auMateriel('plateaux-atomes'))} actif={sel === 'plateaux-atomes'} halo={false} rayon={1} hauteurNom={1.7}>
        <Plateau titre={e.reactifs.map(ecrire).join(' + ')} masse={m.lance ? '0' : fr(r.bilan.masseReactifs, 1)} couleur="#1553c1" position={[XG, 0, 0]} />
        <Plateau titre={e.produits.map(ecrire).join(' + ')} masse={fr(r.bilan.masseProduits, 1)} couleur="#1a7f45" position={[XD, 0, 0]} />
        {g.map((a, i) => <Atome key={`${m.eq}${a.cle}`} e={a.e} de={a.v} vers={places[a.cle]} k={k} lance={m.lance} rang={i} />)}
        {!m.lance && d.map((a) => <Atome key={`f${m.eq}${a.cle}`} e={a.e} de={a.v} k={k} fantome />)}
      </Interactif>
      <Moniteur l={3.9} h={1.85} pied={0.75} position={[0, 0, -1.6]} dessiner={(c, l, h) => dessiner(c, l, h, m, r)} cle={cle} />
    </group>
  );
}
