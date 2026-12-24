'use client';
// Peser une quantité de matière : bocaux, balance, table des masses molaires, casier de paquets.
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { CORPS, PAQUET, TABLE, corpsDe, ecrire } from '@/lab-engine/models/mole/modele';
import { composition, ELEMENTS } from '@/lib/pc/chimie';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { bois, repeter } from '../svt3d/textures';
import { BalanceElectronique, Flacon, inox, useToile } from '../paillasse/verres';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { Coupe } from './Tas';

const POLICE = 'system-ui, sans-serif';
function dessinerTable(g, L, H, corps, trouvee, M) {
  g.fillStyle = '#0f2138';
  g.fillRect(0, 0, L, H);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#8fc2ff';
  g.font = `800 ${H * 0.085}px ${POLICE}`;
  g.fillText('Masses molaires des atomes (g/mol)', L / 2, H * 0.08);
  const compo = composition(corps.f);
  TABLE.forEach((t, i) => {
    const x = L * (0.02 + (i % 5) * 0.193);
    const y = H * (0.15 + Math.floor(i / 5) * 0.3);
    const on = !!compo[t.s];
    g.fillStyle = on ? '#ffb000' : '#1d3a5f';
    g.beginPath();
    g.roundRect(x, y, L * 0.183, H * 0.28, 12);
    g.fill();
    g.fillStyle = on ? '#16203a' : '#ffffff';
    g.font = `800 ${H * 0.1}px ${POLICE}`;
    g.fillText(t.s, x + L * 0.046, y + H * 0.1);
    g.font = `700 ${H * 0.078}px ${POLICE}`;
    g.fillText(String(t.M).replace('.', ','), x + L * 0.132, y + H * 0.105);
    g.font = `600 ${H * 0.056}px ${POLICE}`;
    g.fillText(t.nom, x + L * 0.0915, y + H * 0.215);
  });
  g.font = `800 ${H * 0.1}px ${POLICE}`;
  g.fillStyle = trouvee ? '#7ee0a3' : '#ffffff';
  g.fillText(`M(${ecrire(corps.f)}) = ${trouvee ? `${fr(M, 1)} g/mol` : '…'}`, L / 2, H * 0.87);
}
/** Cube translucide d'un dixième de mole, rempli de petites molécules dessinées. */
function usePaquets(f) {
  return useToile((g, L, H) => {
    g.fillStyle = '#a9cdf5';
    g.fillRect(0, 0, L, H);
    const compo = Object.entries(composition(f));
    const x = alea(f.length * 7 + 1);
    for (let k = 0; k < 9; k++) {
      const cx = ((k % 3) + 0.5 + (x() - 0.5) * 0.4) * (L / 3);
      const cy = (Math.floor(k / 3) + 0.5 + (x() - 0.5) * 0.4) * (H / 3);
      const a = x() * 6.28;
      const l = compo.flatMap(([e, n]) => Array.from({ length: Math.min(n, 3) }, () => e)).slice(0, 4);
      l.forEach((e, i) => {
        const d = l.length === 1 ? 0 : L * 0.06;
        g.fillStyle = ELEMENTS[e].couleur;
        g.strokeStyle = '#0f2138';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(cx + Math.cos(a + (i * 6.28) / l.length) * d, cy + Math.sin(a + (i * 6.28) / l.length) * d, L * (e === 'H' ? 0.045 : 0.075), 0, 7);
        g.fill();
        g.stroke();
      });
    }
    g.strokeStyle = '#1553c1';
    g.lineWidth = 22;
    g.strokeRect(0, 0, L, H);
  }, f, 256, 256);
}
const MAX_CUBES = 40;
const C = 0.17;
function Casier({ n, f }) {
  const tex = usePaquets(f);
  const { anime } = useAmbiance();
  const ref = useRef();
  const vu = useRef(anime ? 0 : 99);
  const pleins = n / PAQUET;
  const b = useMemo(() => repeter(bois('fonce'), 1, 0.4), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.25, clearcoat: 0.8 }), [tex]);
  useFrame(({ invalidate }, dt) => {
    const but = Math.min(MAX_CUBES, pleins);
    const s = anime ? but - vu.current : 0;
    if (!anime) vu.current = but;
    else if (Math.abs(s) > 0.001) (vu.current += Math.sign(s) * Math.min(Math.abs(s), Math.min(dt, 0.05) * Math.max(6, Math.abs(s) * 5)), invalidate());
    ref.current.children.forEach((c, i) => {
      const k = Math.min(1, Math.max(0, vu.current - i));
      c.visible = k > 0.004;
      c.scale.y = Math.max(0.004, k);
      c.position.y = 0.07 + Math.floor(i / 20) * (C + 0.005) + (C * k) / 2;
    });
  });
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.98, 0.06, 0.82]} />
        <meshStandardMaterial {...b} roughness={0.6} />
      </mesh>
      {[[0, 0.42, 1.98, 0.05], [0, -0.42, 1.98, 0.05]].map(([x, z, l, e], i) => (
        <mesh key={i} position={[x, 0.09, z]} castShadow><boxGeometry args={[l, 0.12, e]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>
      ))}
      <mesh position={[0, 0.11, 0]}><boxGeometry args={[0.035, 0.12, 0.8]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>
      <group ref={ref}>
        {Array.from({ length: MAX_CUBES }, (_, i) => {
          const j = i % 20;
          const g = j < 10 ? -1 : 1;
          return (
            <mesh key={i} material={mat} position={[g * 0.49 + ((j % 5) - 2) * (C + 0.008), 0.1, (Math.floor((j % 10) / 5) - 0.5) * (C + 0.03) * 1.6]} castShadow visible={false}>
              <boxGeometry args={[C, C, C]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
function Spatule() {
  return (
    <group rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.03, 0]} material={inox()} castShadow><boxGeometry args={[1.05, 0.02, 0.07]} /></mesh>
      <mesh position={[0.62, 0.035, 0]} scale={[0.17, 0.028, 0.1]} material={inox()} castShadow><sphereGeometry args={[1, 24, 12]} /></mesh>
      <mesh position={[-0.42, 0.035, 0]} castShadow><boxGeometry args={[0.4, 0.04, 0.09]} /><meshStandardMaterial color="#1553c1" roughness={0.5} /></mesh>
    </group>
  );
}
export function Balance3D({ m, r, actions, sel }) {
  const c = corpsDe(m.corps);
  const trouvee = m.molaires.includes(m.corps);
  const b = useMemo(() => repeter(bois('fonce'), 3, 0.6), []);
  return (
    <group>
      <Interactif nom="Table des masses molaires" onSelect={() => actions.auMateriel('table-molaire')} actif={sel === 'table-molaire'} halo={false} rayon={0.5} hauteurNom={2.75} position={[0.15, 0, -2.05]}>
        <Moniteur l={3.7} h={1.85} pied={0.85} dessiner={(g, L, H) => dessinerTable(g, L, H, c, trouvee, r.M)} cle={`${c.id}|${trouvee}`} />
      </Interactif>
      <Interactif nom="Bocaux de corps purs" onSelect={() => actions.auMateriel('bocaux-corps')} actif={sel === 'bocaux-corps'} halo={false} rayon={0.5} hauteurNom={1} position={[0.1, 0, -1.2]}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow><boxGeometry args={[4.5, 0.14, 0.62]} /><meshStandardMaterial {...b} roughness={0.6} /></mesh>
        {CORPS.map((x, i) => (
          <group key={x.id} position={[(i - 3.5) * 0.55, 0.14, m.corps === x.id ? 0.12 : 0]} onClick={(e) => (e.stopPropagation(), actions.corps(x.id))}>
            <Flacon etiquette={ecrire(x.f)} sous={x.nom} couleur={x.couleur} poudre={x.aspect !== 'liquide'} niveau={0.8} bouchon={m.corps === x.id ? '#ffb000' : '#23272d'} r={0.23} h={0.68} />
          </group>
        ))}
      </Interactif>
      <Interactif nom="Balance" onSelect={() => actions.auMateriel('balance-mole')} actif={sel === 'balance-mole'} rayon={1.15} hauteurNom={1.35} position={[-0.95, 0, 0.55]}>
        <BalanceElectronique texte={fr(m.m, 1)}>
          <Coupe volume={m.m / c.rho / 1000} corps={c} />
        </BalanceElectronique>
      </Interactif>
      <Interactif nom="Casier : un cube vaut 0,1 mol" onSelect={() => actions.auMateriel('casier-paquets')} actif={sel === 'casier-paquets'} rayon={1.05} hauteurNom={0.75} position={[1.3, 0, 0.2]}>
        <Casier n={r.n} f={c.f} />
      </Interactif>
      <Ecriteau texte={trouvee ? `${fr(r.n, 3)} mol` : '? mol'} sous="1 cube = 0,1 mol" l={1.05} h={0.42} position={[1.3, 0, 0.92]} />
      <Interactif nom="Spatule" onSelect={() => (sel === 'spatule-dose' ? actions.doser(1) : actions.auMateriel('spatule-dose'))} actif={sel === 'spatule-dose'} rayon={0.5} hauteurNom={0.35} position={[0.55, 0, 1.4]}>
        <Spatule />
      </Interactif>
    </group>
  );
}
