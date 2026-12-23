'use client';
// Géométrie dans l'espace : ossature d'un abri de marché (droites et plans), mât vérifié à l'équerre,
// pastèque coupée par un plan. L'abri et le mât sont en mètres ; la pastèque, en décimètres.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { ABRI, DROITES, PLANS, R, SOMMETS, bouts, commun, direction, directionMat, intersection, rayonSection, relation, sommetsPlan, surAbri } from '@/lab-engine/models/espace/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useSuivi } from '../cadre/pieces';
import { Poutre } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { bois, coton, enduit, metalBrosse, repeter } from '../svt3d/textures';
import { Maison } from '../svt3d/village';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const std = (k, o) => mat(k, () => new THREE.MeshStandardMaterial(typeof o === 'function' ? o() : o));
const T = ([x, y, z]) => [x, z, -y];
const [ROUGE, BLEU, VERT, OR] = ['#e0402c', '#1f63c4', '#1f9d4d', '#e0a526'];
const lumineux = (c) => mat(`lum${c}`, () => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
const voile = (c, o) => mat(`voile${c}${o}`, () => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));

/** Droite prolongée au-delà de l'abri. */
function Droite({ a, d, couleur, pointille = false, long = 13 }) {
  const { q, p } = useMemo(() => {
    const u = new THREE.Vector3(...T(d)).normalize();
    return { q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u), p: T(a) };
  }, [a, d]);
  return (
    <group position={p} quaternion={q}>
      {pointille ? (
        Array.from({ length: 15 }, (_, i) => (
          <mesh key={i} position={[0, (i - 7) * 0.5, 0]} material={lumineux(couleur)}>
            <cylinderGeometry args={[0.022, 0.022, 0.28, 8]} />
          </mesh>
        ))
      ) : (
        <mesh material={lumineux(couleur)}>
          <cylinderGeometry args={[0.022, 0.022, long, 8]} />
        </mesh>
      )}
    </group>
  );
}
/** Morceau de plan : rectangle porté par deux directions, centré en p. */
function Panneau({ p, u, v, couleur, o = 0.24, l = 9, h = 5 }) {
  const m = useMemo(() => {
    const a = new THREE.Vector3(...T(u)).normalize();
    const n = new THREE.Vector3().crossVectors(a, new THREE.Vector3(...T(v))).normalize();
    return new THREE.Matrix4().makeBasis(a, new THREE.Vector3().crossVectors(n, a), n).setPosition(...T(p));
  }, [p, u, v]);
  return (
    <mesh matrix={m} matrixAutoUpdate={false} material={voile(couleur, o)} renderOrder={2}>
      <planeGeometry args={[l, h]} />
    </mesh>
  );
}
const moy = (...l) => [0, 1, 2].map((i) => l.reduce((s, p) => s + p[i], 0) / l.length);
const moins = (a, b) => [0, 1, 2].map((i) => a[i] - b[i]);

function Abri({ m, actions, sel }) {
  const deux = m.poste === 'droites' || m.poste === 'orthogonale';
  const vu = deux && m.verdict?.juste;
  const rel = relation(m.d1, m.d2);
  const [a1, a2] = [bouts(m.d1), bouts(m.d2)];
  const c = deux ? commun(m.d1, m.d2) : null;
  const barres = () => std('barre', () => ({ ...repeter(bois('clair'), 2, 0.4), roughness: 0.78 }));
  const teinte = (d) => (!deux ? null : d === m.d1 ? ROUGE : d === m.d2 ? BLEU : null);
  return (
    <group>
      {DROITES.map((d) => {
        const [a, b] = bouts(d).map(T);
        const t = teinte(d);
        const renfort = d.startsWith('B') && (d === 'BD' || d === 'BG');
        return (
          <group
            key={d}
            onClick={(e) => {
              e.stopPropagation();
              if (deux) actions.choisirDroite(d);
              else actions.voir('abri-marche');
            }}
          >
            <Poutre a={a} b={b} l={renfort ? 0.09 : 0.13} h={renfort ? 0.09 : 0.13} mat={t ? std(`teinte${t}`, () => ({ ...repeter(bois('clair'), 2, 0.4), color: t, roughness: 0.6 })) : barres()} />
            <mesh position={[0, 1, 2].map((i) => (a[i] + b[i]) / 2)} visible={false}>
              <boxGeometry args={[0, 1, 2].map((i) => Math.max(0.42, Math.abs(a[i] - b[i]) - 0.5))} />
            </mesh>
          </group>
        );
      })}
      {Object.entries(SOMMETS).map(([s, p]) => (
        <group key={s} position={T(p)}>
          <mesh castShadow material={std('ferrure', () => ({ ...repeter(metalBrosse(), 1, 1), color: '#8c969e', metalness: 0.8, roughness: 0.4 }))}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
          </mesh>
          <Etiquette position={[p[0] > 0 ? 0.24 : -0.24, p[2] ? 0.26 : -0.02, 0]} variante="fg-mesure">
            {s}
          </Etiquette>
        </group>
      ))}
      {deux && (
        <>
          <Droite a={moy(...a1)} d={direction(m.d1)} couleur={ROUGE} />
          <Droite a={moy(...a2)} d={direction(m.d2)} couleur={BLEU} />
        </>
      )}
      {vu && rel !== 'non-coplanaires' && <Panneau p={c ? SOMMETS[c] : moy(...a1, ...a2)} u={direction(m.d1)} v={c ? direction(m.d2) : moins(a2[0], a1[0])} couleur={VERT} l={10} h={6} />}
      {/* Non coplanaires : la parallèle à la seconde droite, menée par un point de la première. */}
      {vu && rel === 'non-coplanaires' && (
        <>
          <Droite a={a1[1]} d={direction(m.d2)} couleur={OR} pointille />
          <Etiquette position={T([a1[1][0] + 0.2, a1[1][1], a1[1][2] + 0.62])} variante="fg-aire">
            {`parallèle à (${m.d2})`}
          </Etiquette>
        </>
      )}
      {m.poste === 'faces' && PLANS.map(([p]) => {
        const l = sommetsPlan(p);
        const t = p === m.p1 ? ROUGE : p === m.p2 ? BLEU : null;
        const [u, v] = [moins(l[1], l[0]), moins(l[3], l[0])];
        return (
          <group
            key={p}
            onClick={(e) => {
              e.stopPropagation();
              actions.choisirPlan(p);
            }}
          >
            {t && <Panneau p={moy(...l)} u={u} v={v} couleur={t} o={0.34} l={Math.hypot(...u) + 1} h={Math.hypot(...v) + 1} />}
            <Etiquette position={T(moy(...l))} variante={t === ROUGE ? 'fg-diagonale' : 'fg-mesure'} visible={!!t}>
              {`(${p})`}
            </Etiquette>
            <mesh position={T(moy(...l))} visible={false} rotation={p === 'ABF' || p === 'DCG' ? [Math.PI / 2, 0, 0] : p === 'ADH' || p === 'BCG' ? [0, Math.PI / 2, 0] : [0, 0, 0]}>
              <planeGeometry args={[1.2, 1.2]} />
            </mesh>
          </group>
        );
      })}
      {m.poste === 'faces' && m.verdict?.juste && intersection(m.p1, m.p2).length === 2 && <Droite a={moy(...bouts(intersection(m.p1, m.p2)))} d={direction(intersection(m.p1, m.p2))} couleur={VERT} long={11} />}
      {m.poste === 'diagonale' && (
        <>
          <Poutre a={T(SOMMETS.A)} b={T(SOMMETS.G)} l={0.08} h={0.08} mat={std('perche', { color: OR, roughness: 0.5 })} />
          <Etiquette position={[0, 1.35, 0]} variante="fg-diagonale">
            {m.verdict?.juste ? 'AG = 7 m' : 'AG = ?'}
          </Etiquette>
          {[['AB = 6 m', [0, -ABRI.p / 2, -0.05]], ['BF = 3 m', [ABRI.l / 2 + 0.2, 0, 0]], ['CB = 2 m', [ABRI.l / 2 + 0.3, -ABRI.p / 2, 1]]].map(([t, p]) => (
            <Etiquette key={t} position={T(p)} variante="fg-aire">
              {t}
            </Etiquette>
          ))}
        </>
      )}
      {/* L'étal, sous l'abri. */}
      <group onClick={(e) => (e.stopPropagation(), actions.voir('abri-marche'))}>
        <Poutre a={[-1.2, 0.72, 0.1]} b={[1.2, 0.72, 0.1]} l={0.06} h={0.9} mat={barres()} />
        {[-1.1, 1.1].flatMap((x) => [-0.28, 0.48].map((z) => <Poutre key={`${x}${z}`} a={[x, 0, z]} b={[x, 0.7, z]} l={0.07} h={0.07} mat={barres()} />))}
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[-0.95 + (i % 5) * 0.46 + (i > 4 ? 0.22 : 0), 0.9, i > 4 ? 0.34 : -0.05]} rotation={[0.4 * i, i, 1.2]} geometry={mat('g-past', () => new THREE.SphereGeometry(0.16, 28, 20))} material={ecorce()} castShadow />
        ))}
      </group>
      <Habitant qui="femme" allure={1} position={[-0.3, 0, -0.75]} rotation={[0, -Math.PI / 2, 0]} />
      {sel === null && null}
    </group>
  );
}

// ——— Mât ———————————————————————————————————————————————————————————————————————————————————————
const HAUT = 5;
function Mat({ m, r, actions, sel }) {
  const ref = useRef();
  const drap = useRef();
  const equerre = useRef();
  const u = directionMat(m.ix, m.iy);
  useSuivi(m.ix, (v) => ref.current && (ref.current.userData.ix = v), 6);
  useSuivi(m.iy, (v) => {
    if (ref.current) ref.current.userData.iy = v;
  }, 6);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const d = directionMat(ref.current.userData.ix ?? m.ix, ref.current.userData.iy ?? m.iy);
    ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...T(d)));
    const p = drap.current?.geometry.attributes.position;
    if (p) {
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 3.2 - clock.elapsedTime * 4) * 0.09 * (p.getX(i) + 0.75));
      p.needsUpdate = true;
      drap.current.geometry.computeVertexNormals();
    }
  });
  useSuivi(m.dir, (v) => equerre.current && (equerre.current.rotation.y = (v * Math.PI) / 180), 5);
  const forme = useMemo(() => {
    const s = new THREE.Shape([[0, 0], [1.5, 0], [0, 1.9]].map(([x, y]) => new THREE.Vector2(x, y)));
    s.holes.push(new THREE.Path([[0.24, 0.22], [0.24, 1.24], [1.02, 0.22]].map(([x, y]) => new THREE.Vector2(x, y))));
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }).translate(0.06, 0.03, -0.025);
  }, []);
  const traits = m.mesures.map((x) => x.dir);
  const droit = r.angleMat === 90;
  const haubans = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  return (
    <group>
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={std('dalle-mat', () => ({ ...repeter(enduit('#cfc7b8'), 2, 2), roughness: 0.95 }))}>
        <circleGeometry args={[3.4, 72]} />
      </mesh>
      {/* Droites du sol déjà vérifiées, et droite en cours. */}
      {[...new Set([...traits, m.dir])].map((g) => {
        const x = m.mesures.find((k) => k.dir === g);
        const p = [Math.cos((g * Math.PI) / 180) * 2.75, Math.sin((g * Math.PI) / 180) * 2.75, 0.02];
        return (
          <group key={g}>
            <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, (g * Math.PI) / 180]} material={lumineux(x ? (x.angle === 90 ? VERT : ROUGE) : BLEU)}>
              <planeGeometry args={[6.4, 0.07]} />
            </mesh>
            {x && (
              <Etiquette position={T([p[0], p[1], 0.18])} variante={x.angle === 90 ? 'fg-aire' : 'fg-diagonale'}>
                {`${fr(x.angle)}°`}
              </Etiquette>
            )}
          </group>
        );
      })}
      <Interactif nom="Mât" hauteurNom={HAUT + 0.4} rayon={0.6} halo={false} actif={sel === 'mat-drapeau'} onSelect={() => actions.voir('mat-drapeau')}>
        <group ref={ref}>
          <mesh position={[0, HAUT / 2, 0]} castShadow material={std('mat-blanc', { color: '#f2f4f5', roughness: 0.35, metalness: 0.3 })}>
            <cylinderGeometry args={[0.045, 0.06, HAUT, 24]} />
          </mesh>
          <mesh position={[0, HAUT + 0.05, 0]} material={std('boule', { color: OR, metalness: 0.7, roughness: 0.3 })} castShadow>
            <sphereGeometry args={[0.1, 24, 16]} />
          </mesh>
          <mesh ref={drap} position={[0.8, HAUT - 0.62, 0]} castShadow>
            <planeGeometry args={[1.5, 1, 24, 6]} />
            <meshStandardMaterial vertexColors={false} map={fanion()} side={THREE.DoubleSide} roughness={0.85} />
          </mesh>
        </group>
      </Interactif>
      {haubans.map(([x, y]) => (
        <group key={`${x}${y}`}>
          <Poutre a={T([u[0] * 3.6, u[1] * 3.6, u[2] * 3.6])} b={T([x * 2.9, y * 2.9, 0.1])} l={0.022} h={0.022} mat={std('cable', { color: '#4a525a', metalness: 0.6, roughness: 0.4 })} />
          <mesh position={T([x * 2.9, y * 2.9, 0.1])} material={std('ancre', { color: '#8a3b20', roughness: 0.7 })} castShadow>
            <cylinderGeometry args={[0.06, 0.09, 0.26, 14]} />
          </mesh>
        </group>
      ))}
      <Interactif nom="Équerre" hauteurNom={2.2} rayon={0.6} halo={false} actif={sel === 'equerre-chantier'} onSelect={() => actions.voir('equerre-chantier')}>
        <group ref={equerre}>
          <mesh geometry={forme} castShadow material={std(droit ? 'equerre-ok' : 'equerre', () => ({ ...repeter(bois('clair'), 1, 1), color: droit ? '#9fe0b4' : '#ffd98a', roughness: 0.6 }))} />
        </group>
      </Interactif>
      <Habitant qui="homme" allure={3} pose="montrer" position={[-3.2, 0, 1.6]} rotation={[0, 0.5, 0]} />
      <Habitant qui="enfant" allure={2} position={[3.4, 0, -1.9]} rotation={[0, Math.PI + 0.5, 0]} />
    </group>
  );
}
/** Fanion de l'école, dessin original. */
const fanion = () =>
  mat('fanion', () => {
    const c = document.createElement('canvas');
    [c.width, c.height] = [384, 256];
    const x = c.getContext('2d');
    x.fillStyle = '#1553c1';
    x.fillRect(0, 0, 384, 256);
    x.fillStyle = '#ffffff';
    x.fillRect(0, 104, 384, 48);
    x.fillStyle = '#f4c430';
    x.beginPath();
    x.arc(192, 128, 62, 0, 7);
    x.fill();
    x.fillStyle = '#1553c1';
    x.font = '700 60px sans-serif';
    x.textAlign = 'center';
    x.fillText('4e', 192, 150);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });

// ——— Pastèque ——————————————————————————————————————————————————————————————————————————————————
/** Écorce : bandes sombres irrégulières le long des méridiens (u autour de l'axe, v le long). */
function ecorce() {
  return mat('ecorce', () => {
    const [l, h] = [1024, 512];
    const c = document.createElement('canvas');
    [c.width, c.height] = [l, h];
    const x = c.getContext('2d');
    x.fillStyle = '#7fae4e';
    x.fillRect(0, 0, l, h);
    let g = 5;
    const al = () => ((g = (g * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = al() > 0.5 ? 'rgba(190,215,130,.18)' : 'rgba(40,85,35,.16)';
      x.fillRect(al() * l, al() * h, 3 + al() * 6, 2 + al() * 4);
    }
    for (let b = 0; b < 11; b++) {
      const u0 = ((b + 0.5) * l) / 11;
      const [ph, am] = [al() * 7, 7 + al() * 6];
      for (let j = 0; j < h; j += 3) {
        const e = 20 + 12 * Math.sin(j * 0.09 + ph) + al() * 16;
        x.fillStyle = `rgba(28,72,34,${0.72 + al() * 0.2})`;
        x.fillRect(u0 + am * Math.sin(j * 0.05 + ph) - e / 2, j, e, 4);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  });
}
const PEAU = 0.13;
const K = 0.1;
/** Partie de la boule d'un côté du plan x = d : écorce de révolution autour de l'axe des x. */
function geoCalotte(d, cote) {
  const r = R * K;
  const lim = Math.acos(Math.min(1, d / r));
  const [t0, t1] = cote > 0 ? [0, lim] : [lim, Math.PI];
  const n = 40;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    return new THREE.Vector2(Math.max(1e-4, r * Math.sin(t)), r * Math.cos(t));
  });
  const g = new THREE.LatheGeometry(pts.reverse(), 72);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, (t1 - (uv.getY(i) * (t1 - t0))) / Math.PI);
  g.rotateZ(-Math.PI / 2);
  return g;
}
/** Face de coupe : anneau vert, blanc, chair rouge et graines. */
function Face({ d, sens }) {
  const [r, rb, rr] = [0, 0.03, PEAU].map((e) => Math.sqrt(Math.max(0, (R * K - e) ** 2 - d * d)));
  const graines = useMemo(() => {
    let g = 17;
    const al = () => ((g = (g * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 90 }, () => {
      const [a, q] = [al() * Math.PI * 2, 0.42 + 0.5 * al()];
      return [Math.cos(a) * q, Math.sin(a) * q, a];
    });
  }, []);
  const chair = () =>
    mat('chair', () => {
      const t = 512;
      const c = document.createElement('canvas');
      c.width = c.height = t;
      const x = c.getContext('2d');
      const deg = x.createRadialGradient(t / 2, t / 2, 0, t / 2, t / 2, t / 2);
      [[0, '#e8485a'], [0.72, '#e0394c'], [0.92, '#e96a72'], [1, '#f6c9b8']].forEach(([k, q]) => deg.addColorStop(k, q));
      x.fillStyle = deg;
      x.fillRect(0, 0, t, t);
      let g = 3;
      const al = () => ((g = (g * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 3000; i++) {
        const [a, q] = [al() * 7, al() * t * 0.46];
        x.fillStyle = al() > 0.5 ? 'rgba(255,190,190,.16)' : 'rgba(150,10,30,.12)';
        x.fillRect(t / 2 + Math.cos(a) * q, t / 2 + Math.sin(a) * q, 2 + al() * 4, 2 + al() * 4);
      }
      const m = new THREE.CanvasTexture(c);
      m.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshPhysicalMaterial({ map: m, roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.35 });
    });
  return (
    <group rotation={[0, (sens * Math.PI) / 2, 0]}>
      <mesh material={std('vert-peau', { color: '#3f7a35', roughness: 0.6 })} receiveShadow>
        <circleGeometry args={[r, 72]} />
      </mesh>
      <mesh position={[0, 0, 0.002]} material={std('blanc-peau', { color: '#e9f0d2', roughness: 0.6 })} receiveShadow>
        <circleGeometry args={[rb, 72]} />
      </mesh>
      {rr > 0.02 && (
        <mesh position={[0, 0, 0.004]} material={chair()} receiveShadow>
          <circleGeometry args={[rr, 72]} />
        </mesh>
      )}
      {rr > 0.25 && graines.slice(0, Math.round(18 + 50 * rr)).map(([x, y, a], i) => (
        <mesh key={i} position={[x * rr, y * rr, 0.006]} rotation={[0, 0, a + Math.PI / 2]} scale={[0.024, 0.042, 0.012]} geometry={mat('g-graine', () => new THREE.SphereGeometry(1, 12, 8))} material={std('graine', { color: '#241611', roughness: 0.3 })} />
      ))}
    </group>
  );
}
function Couteau({ ref }) {
  const lame = useMemo(() => new THREE.ExtrudeGeometry(new THREE.Shape([[-1.6, 0], [1.5, 0], [1.75, 0.2], [1.5, 0.36], [-1.6, 0.36]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.02, bevelEnabled: false }).translate(0, 0, -0.01), []);
  return (
    <group ref={ref} rotation={[0, Math.PI / 2, 0]}>
      <mesh geometry={lame} material={std('lame', () => ({ ...repeter(metalBrosse(), 0.6, 0.6), color: '#e8edf0', metalness: 0.45, roughness: 0.28 }))} castShadow />
      <mesh position={[-2.1, 0.2, 0]} castShadow material={std('manche', () => ({ ...repeter(bois('sombre'), 0.2, 0.2), roughness: 0.45, color: '#8a5a3a' }))}>
        <boxGeometry args={[1.1, 0.26, 0.12]} />
      </mesh>
    </group>
  );
}
function Pasteque({ m, r, actions, sel }) {
  const [couteau, calotte] = [useRef(), useRef()];
  const { invalidate } = useThree();
  const d = m.d * K;
  const s = r.section * K;
  const y0 = R * K;
  const [grosse, petite] = useMemo(() => [geoCalotte(d, -1), geoCalotte(d, 1)], [d]);
  // Le couteau descend, puis la calotte s'écarte et montre sa face de coupe.
  useSuivi(m.coupee && !m.transparent ? 1 : 0, (k) => {
    if (!couteau.current || !calotte.current) return;
    const [bas, ec] = [Math.min(1, k / 0.45), Math.max(0, (k - 0.45) / 0.55)];
    couteau.current.position.set(d, y0 + s + 0.5 - bas * (2 * s + 0.6) + ec * 3.4, 0);
    couteau.current.visible = ec < 0.95;
    calotte.current.position.set(d + ec * 1.75, -ec * (y0 - s), ec * 0.1);
    calotte.current.rotation.y = ec * 1.5;
    invalidate();
  }, 1.6);
  const clair = m.transparent;
  const verre = mat('ecorce-claire', () => new THREE.MeshPhysicalMaterial({ map: ecorce().map, transparent: true, opacity: 0.22, roughness: 0.3, depthWrite: false, side: THREE.DoubleSide }));
  const [O, H, M] = [[0, y0, 0], [d, y0, 0], [d, y0 + s, 0]];
  const connu = m.coupee && (m.verdict?.juste || m.poste === 'tranche');
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow material={std('planche', () => ({ ...repeter(bois('sombre'), 2, 1), roughness: 0.6 }))}>
        <boxGeometry args={[6.4, 0.12, 3.8]} />
      </mesh>
      {/* L'axe de coupe est tourné vers la droite et l'avant : la tranche se voit bien. */}
      <group position={[-0.35, 0.09, 0]} rotation={[0, -0.6, 0]}>
        <Interactif nom="Pastèque" hauteurNom={3.4} rayon={1} halo={false} actif={sel === 'pasteque'} onSelect={() => actions.voir('pasteque')}>
          <mesh geometry={grosse} position={[0, y0, 0]} material={clair ? verre : ecorce()} castShadow={!clair} receiveShadow renderOrder={clair ? 3 : 0} />
          {(m.coupee || !clair) && (
            <group position={[d, y0, 0]} visible={!clair}>
              <Face d={d} sens={1} />
            </group>
          )}
          <group ref={calotte} position={[d, 0, 0]}>
            <mesh geometry={petite} position={[-d, y0, 0]} material={clair ? verre : ecorce()} castShadow={!clair} renderOrder={clair ? 3 : 0} />
            {!clair && (
              <group position={[0, y0, 0]}>
                <Face d={d} sens={-1} />
              </group>
            )}
          </group>
        </Interactif>
        <Interactif nom="Couteau" hauteurNom={3.8} rayon={0.6} halo={false} actif={sel === 'couteau-plan'} onSelect={() => actions.voir('couteau-plan')}>
          <Couteau ref={couteau} />
        </Interactif>
        {/* Plan de coupe. */}
        <mesh position={[d, y0, 0]} rotation={[0, Math.PI / 2, 0]} material={voile(BLEU, 0.13)} renderOrder={2}>
          <planeGeometry args={[3.6, 3.6]} />
        </mesh>
        {clair && (
          <>
            {s > 0.02 && (
              <mesh position={[d, y0, 0]} rotation={[0, Math.PI / 2, 0]} material={lumineux(VERT)}>
                <torusGeometry args={[s, 0.018, 10, 96]} />
              </mesh>
            )}
            {[[O, H, ROUGE], [H, M, VERT], [O, M, OR]].map(([a, b, c], i) => Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.02 && <Poutre key={i} a={a} b={b} l={0.035} h={0.035} mat={lumineux(c)} />)}
            {[[O, 'O', [-0.14, -0.14, 0]], [H, 'H', [0.14, -0.14, 0]], [M, 'M', [0.12, 0.16, 0]]].map(([p, n, k]) => (
              <Etiquette key={n} position={[p[0] + k[0], p[1] + k[1], 0]} variante="fg-mesure">
                {n}
              </Etiquette>
            ))}
            <Etiquette position={[d / 2, y0 - 0.3, 0]} variante="fg-diagonale">{`d = ${fr(m.d)} cm`}</Etiquette>
            <Etiquette position={[d / 2 - 0.42, y0 + s / 2 + 0.16, 0]} variante="fg-mesure">{`R = ${R} cm`}</Etiquette>
            <Etiquette position={[d + 0.5, y0 + s / 2, 0]} variante="fg-aire">{connu ? `r = ${fr(r.section)} cm` : 'r = ?'}</Etiquette>
          </>
        )}
        {!clair && (
          <Etiquette position={[d, y0 + R * K + 0.75, 0]} variante="fg-diagonale" visible={!m.coupee}>
            {`couteau à ${fr(m.d)} cm du centre`}
          </Etiquette>
        )}
        {!clair && m.coupee && (
          <Etiquette position={[d + 0.2, y0 + s * 0.3, s + 0.2]} variante="fg-aire">
            {connu ? `r = ${fr(r.section)} cm` : 'r = ?'}
          </Etiquette>
        )}
      </group>
      <mesh visible={!clair} position={[-2.9, 0.75, -2.1]} rotation={[0.3, 0.4, 1.1]} geometry={mat('g-past2', () => new THREE.SphereGeometry(0.78, 48, 32))} material={ecorce()} castShadow />
      <mesh position={[3.5, 0.02, 1.1]} rotation={[-Math.PI / 2, 0, 0.2]} receiveShadow material={std('torchon', () => ({ ...repeter(coton(), 2, 2), color: '#f0d9a8', roughness: 0.95 }))}>
        <planeGeometry args={[1.4, 1.1]} />
      </mesh>
    </group>
  );
}

const zoneHerbe = (h) => [-12 + h() * 24, -11 + h() * 6];
const auxAbri = (aspect) => {
  const d = Math.max(11.6, 13.2 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 0.35;
  return { position: [x + d * 0.3, d * 0.44, d * 0.86], cible: [x, 0.35, 0] };
};
const auMat = (aspect) => {
  const d = Math.max(12.2, 11 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 0.9;
  return { position: [x + d * 0.3, d * 0.4, d * 0.86], cible: [x, 1.35, 0] };
};
const aTable = (aspect) => {
  const d = Math.max(8.8, 8.6 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0.35 : 0.75;
  return { position: [x + d * 0.16, 1.4 + d * 0.38, d * 0.9], cible: [x, 1.25, 0] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const [abri, mat_] = [surAbri(m.poste), m.poste === 'mat'];
  if (!abri && !mat_)
    return (
      <SceneSVT key="table" api={api} cadrage={aTable} label={`Pastèque sur une planche, ${r.nom}`} controles={{ min: 2.4, max: 18, polaire: 1.55 }}>
        <Laboratoire table={[11, 6]} etendueOmbres={5} soleil={[0.35, 0.85, 0.5]} />
        <Pasteque m={m} r={r} actions={actions} sel={sel} />
      </SceneSVT>
    );
  return (
    <SceneSVT key={abri ? 'abri' : 'mat'} api={api} cadrage={abri ? auxAbri : auMat} label={`${abri ? 'Abri de marché en bois' : 'Mât dans la cour de l’école'}, ${r.nom}`} controles={{ min: 3, max: 26, polaire: 1.54 }}>
      <Exterieur soleil={[-0.4, 0.78, 0.5]} etendueOmbres={7} brume={[35, 120]} />
      {abri ? (
        <>
          <Abri m={m} actions={actions} sel={sel} />
          <Maison n={2} position={[-6.2, 0, -8]} rotation={[0, 0.3, 0]} />
          <Baobab position={[5.8, 0, -13]} hauteur={7} />
        </>
      ) : (
        <>
          <Mat m={m} r={r} actions={actions} sel={sel} />
          <BatimentClasse largeur={10} profondeur={4} hauteur={2.9} position={[-1.5, 0, -11]} />
          <Neem position={[6.4, 0, -8]} hauteur={4.8} graine={5} />
        </>
      )}
      <Herbes zone={zoneHerbe} nombre={600} hauteur={[0.08, 0.32]} teintes="seche" graine={9} />
    </SceneSVT>
  );
}
