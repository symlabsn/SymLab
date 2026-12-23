'use client';
// Triangle rectangle : machine à eau de Pythagore, échelle contre une façade, corde à nœuds sur un
// terrain à bâtir, arène de lutte, murs à vérifier et poteau d'une charpente.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { dist } from '@/lab-engine/models/commun/plan';
import { ECHELLES, RAYON, cuves, hauteurEchelle, pointsToit } from '@/lab-engine/models/rectangle/modele';
import { Glisser, planVertical } from '../commun/Glisser';
import { Terrain } from '../commun/Terrain';
import { Poutre } from '../figures/Objets3D';
import { Chantier } from '../milieux/Scene3D';
import { Etiquette, Exterieur, Interactif, Laboratoire, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, coton, enduit, metalBrosse, repeter } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { AXE, figure, machine } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const std = (k, o) => mat(k, () => new THREE.MeshStandardMaterial(typeof o === 'function' ? o() : o));
const alu = () => std('alu', () => ({ ...repeter(metalBrosse(), 1, 1), color: '#c3cad0', metalness: 0.85, roughness: 0.35 }));
const parpaing = () => std('parpaing', () => ({ ...repeter(enduit('#bdb7aa'), 1.2, 0.8), roughness: 0.95 }));
const facade = () => std('facade', () => ({ ...repeter(enduit('#e9cf9d'), 2, 2), roughness: 0.92 }));

/** Prisme droit de base convexe `pts`, d'épaisseur e, centré sur z = 0. */
function prisme(pts, e) {
  const g = new THREE.BufferGeometry();
  if (pts.length < 3) return g;
  const v = [];
  const n = pts.length;
  const z = e / 2;
  for (let i = 1; i < n - 1; i++) for (const s of [z, -z]) for (const p of s > 0 ? [pts[0], pts[i], pts[i + 1]] : [pts[0], pts[i + 1], pts[i]]) v.push(p.x, p.y, s);
  for (let i = 0; i < n; i++) {
    const [p, q] = [pts[i], pts[(i + 1) % n]];
    v.push(p.x, p.y, z, p.x, p.y, -z, q.x, q.y, z, q.x, q.y, z, p.x, p.y, -z, q.x, q.y, -z);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

/** Machine à eau : elle se retourne, puis l'eau de la grande cuve descend dans les deux autres. */
function Machine({ m, r, actions, sel }) {
  const roue = useRef();
  const eaux = useRef([]);
  const canal = useRef();
  const etat = useRef(null);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const cle = `${m.ab} ${m.ac} ${m.angle}`;
  const c = useMemo(() => cuves(m), [cle]); // eslint-disable-line react-hooks/exhaustive-deps
  const cible = m.retourne ? 1 : 0;
  const peindre = () => {
    const { tour, f } = etat.current;
    const deg = tour * 180;
    if (roue.current) roue.current.rotation.z = (deg * Math.PI) / 180;
    const k = machine(m, deg, f);
    k.eau.forEach((pts, i) => {
      const o = eaux.current[i];
      if (!o) return;
      o.geometry.dispose();
      o.geometry = prisme(pts, 0.86);
    });
    if (canal.current) {
      const coule = f > 0.001 && f < 0.999;
      canal.current.visible = coule;
      if (coule) {
        canal.current.geometry.dispose();
        canal.current.geometry = prisme(k.tri, 0.7);
      }
    }
  };
  useEffect(() => {
    if (!etat.current || !anime) etat.current = { tour: cible, f: cible };
    peindre();
    invalidate();
  }, [cible, cle, anime]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    const e = etat.current;
    if (!e || (e.tour === cible && e.f === cible)) return;
    const vers = (x, y, p) => (Math.abs(y - x) <= p ? y : x + Math.sign(y - x) * p);
    const pas = Math.min(dt, 0.05);
    if (e.tour !== cible) e.tour = vers(e.tour, cible, pas / 2.2);
    else e.f = vers(e.f, cible, pas / 3.2);
    peindre();
    invalidate();
  });
  const verre = mat('verre', () => new THREE.MeshPhysicalMaterial({ color: '#dff0fa', transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }));
  const paroi = mat('paroi', () => new THREE.MeshPhysicalMaterial({ color: '#8fc4e6', transparent: true, opacity: 0.62, roughness: 0.1, clearcoat: 1 }));
  const eau = mat('eau', () => new THREE.MeshPhysicalMaterial({ color: '#1f86d1', transparent: true, opacity: 0.86, roughness: 0.08, clearcoat: 1 }));
  const plateau = useMemo(() => prisme(c.tri, 1), [c]);
  useEffect(() => () => plateau.dispose(), [plateau]);
  const centre = (l) => ({ x: (l[0].x + l[2].x) / 2, y: (l[0].y + l[2].y) / 2 });
  const deg = m.retourne ? 180 : 0;
  const k = useMemo(() => machine(m, deg, cible), [cle, deg, cible]); // eslint-disable-line react-hooks/exhaustive-deps
  const Y = 7.7;
  return (
    <group position={[0, Y - AXE.y, 0]}>
      <group position={[AXE.x, AXE.y, 0]}>
        <Interactif position={[0, 0, 0]} nom="Cuves de Pythagore" hauteurNom={7.6} rayon={3} halo={false} actif={sel === 'cuves-pythagore'} onSelect={() => actions.voir('cuves-pythagore')}>
          <group ref={roue}>
            <mesh position={[0, 0, -0.68]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[7.35, 7.35, 0.18, 96]} />
              <meshPhysicalMaterial color="#f4f7fa" roughness={0.35} clearcoat={0.6} />
            </mesh>
            <mesh position={[0, 0, -0.62]}>
              <torusGeometry args={[7.35, 0.12, 14, 96]} />
              <primitive object={alu()} attach="material" />
            </mesh>
            <group position={[-AXE.x, -AXE.y, 0]}>
              <mesh geometry={plateau}>
                <meshPhysicalMaterial color="#f0c67a" roughness={0.4} clearcoat={0.4} transparent opacity={0.55} depthWrite={false} />
              </mesh>
              {[c.bc, c.ab, c.ac].map((l, i) => {
                const o = centre(l);
                const a = dist(l[0], l[1]);
                return (
                  <group key={i}>
                    <mesh position={[o.x, o.y, 0.48]} rotation={[0, 0, Math.atan2(l[1].y - l[0].y, l[1].x - l[0].x)]} material={verre} renderOrder={3}>
                      <boxGeometry args={[a, a, 0.05]} />
                    </mesh>
                    {l.map((p, j) => (
                      <Poutre key={j} a={[p.x, p.y, 0]} b={[l[(j + 1) % 4].x, l[(j + 1) % 4].y, 0]} l={0.09} h={1} mat={paroi} />
                    ))}
                  </group>
                );
              })}
            </group>
          </group>
        </Interactif>
        <mesh position={[0, 0, -1.2]} rotation={[Math.PI / 2, 0, 0]} material={alu()} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 1.2, 24]} />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(o) => (eaux.current[i] = o)} material={eau} renderOrder={2} />
      ))}
      <mesh ref={canal} renderOrder={2} visible={false}>
        <meshPhysicalMaterial color="#49a5e2" transparent opacity={0.55} roughness={0.1} />
      </mesh>
      {[['AB', k.ab, m.ab ** 2, 1], ['AC', k.ac, m.ac ** 2, 2], ['BC', k.bc, r.carre, 0]].map(([n, l, a, i]) => {
        const o = centre(l);
        return (
          <Etiquette key={n} position={[o.x, o.y, 0.7]} variante={i === 0 ? 'fg-diagonale' : 'fg-aire'}>
            {`${n}² : ${Math.round(a * 100) / 100} dm²`.replace('.', ',')}
          </Etiquette>
        );
      })}
      {['A', 'B', 'C'].map((n, i) => {
        const p = k.tri[i];
        const g = { x: (k.tri[0].x + k.tri[1].x + k.tri[2].x) / 3, y: (k.tri[0].y + k.tri[1].y + k.tri[2].y) / 3 };
        return (
          <Etiquette key={n} position={[p.x + (g.x - p.x) * 0.24, p.y + (g.y - p.y) * 0.24, 0.7]}>
            {n}
          </Etiquette>
        );
      })}
      {/* Bâti : deux montants et une semelle. */}
      {[-1, 1].map((s) => (
        <Poutre key={s} a={[s * 0.3, AXE.y, -1.6]} b={[s * 3.6, AXE.y - Y, -1.6]} l={0.32} h={0.32} mat={alu()} />
      ))}
      <mesh position={[0, AXE.y - Y + 0.16, -1.2]} material={alu()} castShadow receiveShadow>
        <boxGeometry args={[9, 0.3, 2.6]} />
      </mesh>
    </group>
  );
}

/** Façade à étage vue de côté ; l'échelle glisse avec son pied. */
function Facade({ m, actions, fig }) {
  const { l, h } = ECHELLES[m.poste];
  const H = hauteurEchelle(m);
  const plan = useMemo(() => planVertical(0), []);
  const a = Math.atan2(H, -m.d);
  const n = Math.round(l / 0.3);
  const haut = h + 1.9;
  const jaune = mat('jaune', () => new THREE.MeshPhysicalMaterial({ color: '#e4b32a', roughness: 0.35, clearcoat: 0.6 }));
  return (
    <>
      <mesh position={[-3, haut / 2, -1.6]} material={facade()} castShadow receiveShadow>
        <boxGeometry args={[6, haut, 5.2]} />
      </mesh>
      <mesh position={[-3, haut + 0.12, -1.6]} material={parpaing()} castShadow receiveShadow>
        <boxGeometry args={[6.5, 0.24, 5.7]} />
      </mesh>
      <mesh position={[-3, h / 2 - 0.1, -1.6]} material={parpaing()} receiveShadow>
        <boxGeometry args={[6.12, 0.2, 5.32]} />
      </mesh>
      {/* Fenêtres : façade de devant et mur du côté, à hauteur d'appui h. */}
      {[[-4.4, h - 0.0], [-1.7, h], [-4.4, 1], [-1.7, 1]].map(([x, y], i) => (
        <group key={i} position={[x, y + 0.65, 1.01]}>
          <mesh>
            <boxGeometry args={[1.15, 1.3, 0.05]} />
            <meshPhysicalMaterial color="#24425c" roughness={0.08} clearcoat={1} metalness={0.2} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.86, 0, 0.03]} castShadow>
              <boxGeometry args={[0.52, 1.34, 0.05]} />
              <meshStandardMaterial color="#2c6d8f" roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.02, h + 0.65, 0]}>
        <boxGeometry args={[0.05, 1.3, 1.1]} />
        <meshPhysicalMaterial color="#24425c" roughness={0.08} clearcoat={1} metalness={0.2} />
      </mesh>
      <mesh position={[0.06, h - 0.04, 0]} castShadow material={parpaing()}>
        <boxGeometry args={[0.2, 0.08, 1.4]} />
      </mesh>
      <group position={[m.d, 0, 0]} rotation={[0, 0, a]}>
        {[-0.22, 0.22].map((z) => (
          <mesh key={z} position={[l / 2, 0, z]} material={jaune} castShadow onClick={() => actions.voir('echelle-chantier')}>
            <boxGeometry args={[l, 0.09, 0.04]} />
          </mesh>
        ))}
        {Array.from({ length: n - 1 }, (_, i) => (
          <mesh key={i} position={[((i + 1) * l) / n, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={alu()} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.44, 10]} />
          </mesh>
        ))}
      </group>
      <Glisser plan={plan} onGlisse={(p) => actions.deplacer('P', p.x, 0)} onTouche={() => actions.voir('echelle-chantier')}>
        <mesh position={[m.d, 0.2, 0]} visible={false}>
          <sphereGeometry args={[0.6, 10, 8]} />
        </mesh>
        <mesh position={[m.d, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.045, 10, 44]} />
          <meshStandardMaterial color="#f0a51e" emissive="#f0a51e" emissiveIntensity={0.7} />
        </mesh>
      </Glisser>
      {[[[0.03, 0.03], [m.d, 0.03], '#1f63c4'], [[0.09, 0], [0.09, H], '#d2422f']].map(([p, q, c], i) => (
        <Poutre key={i} a={[...p, 0.45]} b={[...q, 0.45]} l={0.05} h={0.05} mat={std(`t${c}`, { color: c, roughness: 0.6 })} />
      ))}
      {fig.segments.filter((s) => s.label).map((s) => (
        <Etiquette key={s.label} position={[(s.a.x + s.b.x) / 2 + (s.label.startsWith('h') ? -0.75 : (s.decale?.[0] ?? 0) * 1.1), (s.a.y + s.b.y) / 2 + (s.label.startsWith('d') ? -0.35 : 0.1), 0.6]} variante={s.genre === 'corde' ? 'fg-diagonale' : 'fg-mesure'}>
          {s.label}
        </Etiquette>
      ))}
      <Etiquette position={[0.9, h + 0.75, 0]} variante="fg-aire">
        {fig.points[0].nom}
      </Etiquette>
      <Habitant qui="homme" allure={4} pose="montrer" position={[Math.max(m.d + 1.1, 3.4), 0, 0.5]} rotation={[0, Math.PI, 0]} />
      <mesh position={[1.9, 0.16, 1.4]} castShadow>
        <cylinderGeometry args={[0.17, 0.14, 0.32, 24]} />
        <meshStandardMaterial color="#e8ecef" metalness={0.5} roughness={0.4} />
      </mesh>
    </>
  );
}

/** Coin de bâtiment : deux murs de parpaings qui partent de C. */
function Murs({ murs }) {
  return murs.map(([a, b], i) => {
    const l = dist(a, b);
    return (
      <group key={i} position={[a.x, 0, -a.y]} rotation={[0, Math.atan2(b.y - a.y, b.x - a.x), 0]}>
        {[0, 1, 2].map((k) => (
          <mesh key={k} position={[l / 2, 0.1 + k * 0.2, i ? 0.12 : -0.12]} material={parpaing()} castShadow receiveShadow>
            <boxGeometry args={[l - k * 0.25, 0.19, 0.2]} />
          </mesh>
        ))}
      </group>
    );
  });
}
function Arene({ m }) {
  const sacs = useRef();
  const n = 46;
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * (RAYON + 0.32), 0.12, Math.sin(a) * (RAYON + 0.32));
      o.rotation.set(0, -a + Math.PI / 2, 0);
      o.scale.set(1, 0.72 + (i % 3) * 0.05, 1);
      o.updateMatrix();
      sacs.current.setMatrixAt(i, o.matrix);
      sacs.current.setColorAt(i, new THREE.Color(i % 2 ? '#d9c49a' : '#c8ae80'));
    }
    sacs.current.instanceMatrix.needsUpdate = true;
    if (sacs.current.instanceColor) sacs.current.instanceColor.needsUpdate = true;
  }, []);
  return (
    <>
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[RAYON + 0.2, 72]} />
        <meshStandardMaterial color="#e2c48d" roughness={1} transparent opacity={0.55} />
      </mesh>
      <instancedMesh ref={sacs} args={[mat('g-sac', () => new THREE.CapsuleGeometry(0.16, 0.42, 6, 14).rotateZ(Math.PI / 2)), std('m-sac', () => ({ ...repeter(coton(), 2, 1), roughness: 0.95 })), n]} castShadow receiveShadow frustumCulled={false} />
      <Habitant qui="homme" allure={1} pose="porter" position={[m.a.x + 0.55, 0, -m.a.y - 0.45]} rotation={[0, -Math.PI / 2, 0]} />
      <Habitant qui="homme" allure={3} pose="laver" position={[-0.55, 0, 2.2]} taille={1.08} />
      <Habitant qui="homme" allure={0} pose="laver" position={[0.6, 0, 2.2]} rotation={[0, Math.PI, 0]} taille={1.05} />
      {[-3.4, -2.6, 2.7, 3.5].map((x, i) => (
        <Habitant key={x} qui={i % 2 ? 'femme' : 'enfant'} allure={i + 1} detail="loin" position={[x, 0, -5.8 - (i % 3) * 0.3]} rotation={[0, -Math.PI / 2, 0]} />
      ))}
    </>
  );
}

const lointain = (r) => [(r() - 0.5) * 28, -7.4 - r() * 9];
const auSol = (aspect) => {
  const d = Math.max(15.4, 17 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 0.7;
  return { position: [x, d * 0.7, d * 0.72 + 0.2], cible: [x, 0, 0.1] };
};
const dePres = (aspect) => {
  const d = Math.max(10.2, 10.4 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0.2 : 0.7;
  return { position: [x, d * 0.66, d * 0.74 + 0.4], cible: [x, 0, 0.5] };
};
const auToit = (aspect) => {
  const d = Math.max(12, 12 / Math.min(aspect, 1.3));
  return { position: [d * 0.12, 4, d], cible: [0.35, 2.95, 0] };
};
const auMachine = (aspect) => {
  const d = Math.max(27, 24 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 1.4;
  return { position: [x - 3, 9.4, d], cible: [x, 6.8, 0] };
};
const aFacade = (aspect) => {
  const d = Math.max(13.4, 12 / Math.min(aspect, 1.3));
  return { position: [2.6, 3.4, d], cible: [1.2, 2.75, 0] };
};
const TABLE = [44, 20];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  if (m.poste === 'cuves')
    return (
      <SceneSVT key="salle" api={api} cadrage={auMachine} label={`Machine à eau, triangle ${m.angle === 90 ? 'rectangle' : 'non rectangle'}`} controles={{ min: 8, max: 44, polaire: 1.6 }}>
        <Laboratoire table={TABLE} etendueOmbres={12} fond={false} moderne plateau="verre" soleil={[-0.35, 0.6, 0.75]} />
        <Machine m={m} r={r} actions={actions} sel={sel} />
      </SceneSVT>
    );
  const facade3d = !!ECHELLES[m.poste];
  const toit = m.poste === 'poteau';
  return (
    <SceneSVT key="terrain" api={api} cadrage={facade3d ? aFacade : toit ? auToit : m.poste === 'arene' ? auSol : dePres} label={`Terrain, ${r.nom}`} controles={{ min: 3, max: 28, polaire: 1.52 }}>
      <Exterieur soleil={facade3d ? [0.55, 0.62, 0.55] : [-0.5, 0.75, 0.45]} etendueOmbres={9} brume={[32, 110]} />
      {facade3d && <Facade m={m} actions={actions} fig={fig} />}
      {toit && (
        <>
          <Chantier pts={pointsToit()} />
          <Poutre a={[fig.points[0].x, fig.points[0].y, 0.02]} b={[fig.points[3].x, fig.points[3].y, 0.02]} l={0.14} h={0.1} mat={std(`pot${m.verdict?.juste}`, () => ({ ...repeter(bois('clair'), 0.4, 2), color: m.verdict?.juste ? '#a9e0a4' : '#ffd98a' }))} />
          {fig.segments.map((s) => (
            <Etiquette key={s.label} position={[(s.a.x + s.b.x) / 2 + (s.decale?.[0] ?? 0) * 0.8, (s.a.y + s.b.y) / 2 + (s.label === '6 m' ? -0.32 : 0.25), 0.2]} variante={s.variante ?? 'fg-mesure'}>
              {s.label}
            </Etiquette>
          ))}
          {fig.points.map((p, i) => (
            <Etiquette key={p.id} position={[p.x + [0, -0.4, 0.4, 0][i], p.y + [0.42, 0, 0, -0.34][i], 0.2]}>
              {p.nom}
            </Etiquette>
          ))}
          <Habitant qui="homme" allure={2} pose="montrer" position={[-1.6, 0, 0.9]} rotation={[0, 0.9, 0]} />
        </>
      )}
      {!facade3d && !toit && (
        <>
          <Terrain fig={fig} onDeplacer={actions.deplacer} onTouche={() => actions.voir('piquet-terrain')} />
          {m.poste === 'arene' && <Arene m={m} />}
          {m.poste === 'murs' && <Murs murs={fig.murs} />}
          {m.poste !== 'arene' && (
            <>
              <Habitant qui="homme" allure={2} pose="montrer" position={[-4.6, 0, -2.2]} rotation={[0, -0.7, 0]} />
              <Habitant qui="homme" allure={4} position={[4.3, 0, -2.4]} rotation={[0, -2.4, 0]} />
              {[0, 1, 2, 3, 4].map((i) => (
                <mesh key={i} position={[-4.6 + (i % 3) * 0.45, 0.1 + Math.floor(i / 3) * 0.2, 3]} material={parpaing()} castShadow receiveShadow>
                  <boxGeometry args={[0.4, 0.19, 0.2]} />
                </mesh>
              ))}
              <Maison n={1} position={[0.4, 0, -7.6]} />
            </>
          )}
        </>
      )}
      <Herbes zone={lointain} nombre={300} />
      <Baobab position={[-9.5, 0, -10.5]} scale={0.85} />
      <Neem position={[10, 0, -10]} graine={4} />
    </SceneSVT>
  );
}
