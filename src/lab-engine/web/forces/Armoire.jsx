'use client';
// Poste « Pousser » : une armoire de classe, trois sols, un élève qui pousse à la hauteur choisie.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ARMOIRE } from '@/lab-engine/models/forces/modele';
import { fr } from '@/lab-engine/core/atelier';
import { matBois } from '../commun/marche';
import { une } from '../commun/mesures';
import { Glisser, planVertical } from '../commun/Glisser';
import { inox } from '../paillasse/verres';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { enduit, fabriquer, repeter, rgb, sol } from '../svt3d/textures';
import { TEINTES, VecteurForce } from './Vecteurs';

const [L, H, P] = [ARMOIRE.l / 100, ARMOIRE.h / 100, 0.55];
/** Échelle : 1 m de flèche pour 320 N. */
const N = 1 / 320;
const X0 = -0.55;
const carreaux = () =>
  fabriquer('carrelage', (u, v, o) => {
    const [a, b] = [(u * 4) % 1, (v * 4) % 1];
    const joint = Math.min(a, 1 - a, b, 1 - b) < 0.025;
    const clair = (Math.floor(u * 4) + Math.floor(v * 4)) % 2;
    o.c = joint ? rgb('#8f8a80') : clair ? rgb('#e9e3d6') : rgb('#b5674a');
    o.h = joint ? 0.2 : 0.6;
    o.r = joint ? 0.9 : 0.25;
  });
function Dalle({ surface }) {
  const tex = useMemo(() => (surface === 'carrelage' ? repeter(carreaux(), 4, 2) : surface === 'ciment' ? repeter(enduit('#a9a9a4'), 5, 2.4) : repeter(sol('sable'), 3, 1.5)), [surface]);
  return (
    <mesh position={[0.6, -0.055, 0]} receiveShadow castShadow>
      <boxGeometry args={[7.4, 0.11, 3.4]} />
      <meshStandardMaterial {...tex} normalScale={surface === 'sable' ? [1.4, 1.4] : [0.5, 0.5]} />
    </mesh>
  );
}
const COULEURS = ['#c9253a', '#1f6fe0', '#159447', '#e8a21c', '#7b3fb0', '#e8590c', '#0e7490'];
function Armoire({ charge }) {
  const livres = Math.round(charge * 0.9);
  return (
    <group>
      <group material={matBois('fonce')}>
        {[[-L / 2 + 0.02, H / 2, 0, 0.04, H, P], [L / 2 - 0.02, H / 2, 0, 0.04, H, P], [0, H - 0.02, 0, L, 0.04, P], [0, 0.09, 0, L, 0.05, P], [0, H / 2, -P / 2 + 0.01, L, H, 0.02], [0, 0.55, 0, L, 0.03, P], [0, 1.0, 0, L, 0.03, P], [0, 1.45, 0, L, 0.03, P]].map(([x, y, z, a, b, c], k) => (
          <mesh key={k} position={[x, y, z]} material={matBois(k === 4 ? 'clair' : 'fonce')} castShadow receiveShadow>
            <boxGeometry args={[a, b, c]} />
          </mesh>
        ))}
      </group>
      {[-1, 1].flatMap((x) => [-1, 1].map((z) => (
        <mesh key={`${x}${z}`} position={[x * (L / 2 - 0.05), 0.033, z * (P / 2 - 0.05)]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.07, 0.066, 0.07]} />
        </mesh>
      )))}
      {/* portes vitrées entrouvertes */}
      {[-1, 1].map((s) => (
        <group key={s} position={[(s * L) / 2, 0, P / 2]} rotation={[0, s * 1.15, 0]}>
          <mesh position={[-s * 0.215, H / 2 + 0.03, 0]}>
            <boxGeometry args={[0.43, H - 0.14, 0.015]} />
            <meshPhysicalMaterial color="#dbeef7" transparent opacity={0.22} roughness={0.05} clearcoat={1} />
          </mesh>
          {[[-s * 0.02, 0.04, H - 0.12], [-s * 0.41, 0.04, H - 0.12]].map(([x, l, h]) => (
            <mesh key={x} position={[x, H / 2 + 0.03, 0]} material={matBois('fonce')} castShadow>
              <boxGeometry args={[l, h, 0.03]} />
            </mesh>
          ))}
        </group>
      ))}
      {Array.from({ length: livres }, (_, k) => {
        const [etage, i] = [Math.floor(k / 12), k % 12];
        const h = 0.24 + 0.05 * Math.sin(k * 7.3);
        return (
          <mesh key={k} position={[-L / 2 + 0.09 + i * 0.066, [0.565, 1.015, 0.115][etage] + h / 2, 0]} castShadow>
            <boxGeometry args={[0.055, h, 0.2]} />
            <meshStandardMaterial color={COULEURS[(k * 3) % 7]} roughness={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}
export function PostePousser({ m, r, actions, sel, vecteurs }) {
  const a = r.armoire;
  const bloc = useRef();
  const pousseur = useRef();
  const etat = useRef({ x: 0, a: 0 });
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const but = { x: a.etat === 'glisse' ? 1.7 : 0, a: a.etat === 'bascule' ? 0.2 : 0 };
  const poser = () => {
    const e = etat.current;
    if (!bloc.current) return;
    // Rotation autour de l'arête avant, du côté opposé à la poussée.
    bloc.current.position.x = X0 + L / 2 + e.x;
    bloc.current.rotation.z = -e.a;
    pousseur.current.position.x = X0 - L / 2 - 0.62 + e.x + Math.sin(e.a) * (m.hauteur / 100);
  };
  useEffect(() => {
    if (!anime) etat.current = but;
    poser();
    invalidate();
  });
  useFrame((_, dt) => {
    const e = etat.current;
    const d = Math.min(dt, 0.05);
    const dx = but.x - e.x;
    const da = but.a - e.a;
    if (Math.abs(dx) + Math.abs(da) < 1e-3) return;
    // Glissement à vitesse à peu près constante, retour rapide quand on replace l'armoire.
    e.x += Math.sign(dx) * Math.min(Math.abs(dx), d * (dx > 0 ? 0.55 + (m.force - a.glisse) / 300 : 3));
    e.a += da * Math.min(1, d * 3);
    poser();
    invalidate();
  });
  const h = m.hauteur / 100;
  const ang = (a.angle * Math.PI) / 180;
  const sg = ang === 0 ? 0 : a.angle;
  return (
    <>
      <Exterieur soleil={une('soleil-armoire', () => [-0.45, 0.72, 0.62])} etendueOmbres={5} sol="savane" brume={une('brume-armoire', () => [26, 90])} />
      <BatimentClasse position={[1.4, 0, -6.6]} largeur={11} />
      <Neem position={[-6.4, 0, -4.2]} />
      <Interactif nom="Sol" rayon={0.2} halo={false} hauteurNom={0.3} onSelect={() => actions.solSuivant()}>
        <Dalle surface={m.surface} />
      </Interactif>
      <group ref={bloc}>
        <group position={[-L / 2, 0, 0]}>
          <Interactif nom="Armoire" rayon={0.3} halo={false} hauteurNom={2.15} actif={sel === 'armoire-livres'} onSelect={() => actions.voir('armoire-livres')}>
            <Armoire charge={m.charge} />
          </Interactif>
          {/* règle des hauteurs et repère du point d'application */}
          <Glisser plan={une('plan-armoire', () => planVertical(P / 2))} position={[-L / 2 - 0.012, 0, P / 2 - 0.06]} onGlisse={(p) => actions.regler({ hauteur: p.y * 100 })} onTouche={() => actions.voir('armoire-livres')} curseur="ns-resize">
            <mesh position={[0, 0.95, 0]} rotation={[0, -Math.PI / 2, 0]} material={inox()}>
              <boxGeometry args={[0.07, 1.8, 0.012]} />
            </mesh>
            <mesh position={[-0.02, h, 0]}>
              <sphereGeometry args={[0.055, 20, 14]} />
              <meshStandardMaterial color="#e8590c" roughness={0.4} />
            </mesh>
          </Glisser>
          {vecteurs && (
            <>
              <VecteurForce de={[0, H * 0.48, P / 2]} d={[0, -1, 0]} l={a.P * N} couleur={TEINTES.P} nom="P" valeur={`${fr(a.P)} N`} cote={-0.4} dy={(a.P * N) / 2 - 0.35} r={0.022} bout={false} />
              <VecteurForce de={[a.etat === 'bascule' ? L / 2 - 0.03 : Math.min(L / 2 - 0.05, (m.force * h * L) / (a.P * L)), 0, P / 2]} d={[0, 1, 0]} l={a.R * N} couleur={TEINTES.R} nom="R" valeur={`${fr(a.R)} N`} cote={0.42} r={0.022} bout={false} />
              {m.force > 0 && <VecteurForce de={[L / 2 - 0.02, 0.03, P / 2 + 0.03]} d={[-1, 0, 0]} l={a.f * N} couleur={TEINTES.f} nom="f" valeur={`${fr(a.f)} N`} cote={0} dy={-0.15} bout={false} r={0.02} />}
            </>
          )}
        </group>
      </group>
      <group ref={pousseur}>
        <Habitant qui="homme" allure={2} pose={m.force === 0 ? 'debout' : h < 0.75 ? 'accroupi' : 'pousser'} position={[-0.05, 0, 0.02]} />
        {vecteurs && m.force > 0 && <VecteurForce de={[0.6, h, P / 2 + 0.05]} d={[Math.cos(ang), Math.sin(ang), 0]} l={m.force * N} couleur={TEINTES.F} nom="F" valeur={`${fr(m.force)} N`} cote={0} dy={0.17} bout={false} r={0.028} />}
        {sg !== 0 && m.force === 0 && <Etiquette position={[0.2, h + 0.3, 0.3]} variante="fg-mesure">{sg > 0 ? 'vers le haut, 30°' : 'vers le bas, 30°'}</Etiquette>}
      </group>
    </>
  );
}
