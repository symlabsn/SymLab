'use client';
// Chantier de fouilles d'un cercle de pierres dressées, dans la savane. Échelle réelle ; une unité
// du repère mesure 0,5 m.
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { COURONNE, ENFOUIE, OBJETS, PIERRES, TRACES, UNITE, cercleTrouve, distance, egal, estEnfouie, point, traceJuste, trouves } from '@/lab-engine/models/fouilles/modele';
import { ecrire, equation } from '@/lab-engine/models/fouilles/moteur';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Trait, Vecteur, une } from '../commun/mesures';
import { useAnime } from '../figures/Objets3D';
import { CIEL_CLAIR, Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Baobab, Herbes } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Cailloux, TasSable } from '../svt3d/objets';
import { Carnet, Carroyage, LaserChantier, Monolithe, SITE, SolFouille, TenteChantier, Trouvaille, Truelle, auSol } from './Pierres';

const HAUTEURS = [0.86, 0.95, 0.8, 0.9, 1.02, 0.84, 0.92, 0.8, 0.9, 0.98, 0.94, 0.86];
const autour = (r) => {
  for (;;) {
    const [x, z] = [(r() - 0.5) * 26, (r() - 0.5) * 22 - 3];
    if (Math.abs(x) > SITE[0] / 2 + 0.2 || Math.abs(z) > SITE[1] / 2 + 0.2) return [x, z];
  }
};
const PLAN = planHorizontal(0);
const V = (p, y = 0.06) => {
  const [x, z] = auSol(p);
  return [x, y, z];
};
/** Pointillés qui relient un point aux deux axes : on y lit l'abscisse et l'ordonnée. */
function Lecture({ p, couleur = '#12233f' }) {
  return (
    <>
      {p[1] !== 0 && <Trait a={V(p, 0.05)} b={V([p[0], 0], 0.05)} r={0.008} couleur={couleur} tirets={0.09} />}
      {p[0] !== 0 && <Trait a={V(p, 0.05)} b={V([0, p[1]], 0.05)} r={0.008} couleur={couleur} tirets={0.09} />}
    </>
  );
}
/** Archéologue accroupie qui rejoint la truelle. */
function Fouilleuse({ cible }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const [x, z] = auSol(cible);
  const but = [x - 0.62, z - 0.28];
  useFrame((_, dt) => {
    const o = ref.current;
    if (!o) return;
    const d = [but[0] - o.position.x, but[1] - o.position.z];
    const L = Math.hypot(...d);
    const k = !anime || !o.userData.pose ? 1 : Math.min(1, dt * 3.2);
    o.userData.pose = true;
    o.position.x += d[0] * k;
    o.position.z += d[1] * k;
    if (L > 0.01 && k < 1) invalidate();
  });
  return (
    <group ref={ref}>
      <Habitant qui="femme" allure={2} pose="accroupi" rotation={[0, -0.35, 0]} />
    </group>
  );
}
function Curseur({ m, actions, genre }) {
  const [x, z] = auSol([m.x, m.y]);
  const cadre = une('cadre-fouille', () => {
    const s = new THREE.Shape([[-0.25, -0.25], [0.25, -0.25], [0.25, 0.25], [-0.25, 0.25]].map((p) => new THREE.Vector2(...p)));
    s.holes.push(new THREE.Path([[-0.225, -0.225], [-0.225, 0.225], [0.225, 0.225], [0.225, -0.225]].map((p) => new THREE.Vector2(...p))));
    return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
  });
  return (
    <Glisser plan={PLAN} position={[x, 0, z]} onGlisse={(p) => actions.placer(p.x / UNITE, -p.z / UNITE)} onTouche={() => actions.voir(genre === 'fouille' ? 'truelle' : 'corde-piquet')}>
      {genre === 'fouille' ? (
        <>
          <mesh geometry={cadre} position={[0, 0.055, 0]}>
            <meshBasicMaterial color="#ffb21c" toneMapped={false} />
          </mesh>
          <Truelle position={[0, 0.03, 0]} rotation={[0.5, -0.5, 0.35]} scale={1.25} />
        </>
      ) : (
        <>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.014, 0.56, 14]} />
            <meshStandardMaterial color="#8a5a2c" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.07, 14]} />
            <meshStandardMaterial color="#ffb21c" roughness={0.5} />
          </mesh>
        </>
      )}
      <mesh visible={false} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.5, 10]} />
      </mesh>
    </Glisser>
  );
}
/** Corde tendue qui tourne autour du piquet et trace le cercle dans le sable. */
function Compas({ centre, r, ok }) {
  const ref = useRef();
  useAnime((t) => {
    if (ref.current) ref.current.rotation.y = -t * 0.55;
  });
  const [x, z] = auSol(centre);
  return (
    <group position={[x, 0, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}>
        <ringGeometry args={[Math.max(0.01, r - 0.022), r + 0.022, 128]} />
        <meshBasicMaterial color={ok ? '#1f9a55' : '#e07b1c'} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <group ref={ref}>
        <Trait a={[0, 0.42, 0]} b={[r, 0.08, 0]} r={0.009} couleur="#f3e3bd" lumineux={false} />
        <mesh position={[r, 0.08, 0]} castShadow>
          <coneGeometry args={[0.03, 0.14, 12]} />
          <meshStandardMaterial color="#b9352b" />
        </mesh>
      </group>
    </group>
  );
}
const NOMS = Object.keys(PIERRES);
const cadrage = (aspect) => {
  const d = Math.max(1, 1.0 / aspect);
  return { position: [0, 7 * d, 7.1 * d], cible: [0, 0, -0.1] };
};
const COL = { A: '#2f7de0', B: '#a855c9', C: '#e07b1c' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const voir = (id) => () => actions.voir(id);
  const mode = m.mode;
  const releve = cercleTrouve(m);
  const dVu = m.trous.some(estEnfouie);
  const tr = TRACES[m.trace];
  const tranchees = mode === 'laser' ? TRACES.filter((_, i) => i !== m.trace && m.resolues.includes(`trace:${i}`)).map((t) => [t.a, t.b]).concat(traceJuste(m) ? [[tr.a, tr.b]] : []) : [];
  const [de, vers] = [point(m.de), point(m.vers)];
  const coin = [vers[0], de[1]];
  const libre = useMemo(() => {
    const g = alea(8);
    return Array.from({ length: 7 }, (_, i) => ({ p: [-9 + i * 3 + g(), -10.5 - g() * 4], h: 0.9 + g() * 0.5, graine: 20 + i }));
  }, []);
  // Rayon laser limité au terrain.
  const bout = (x) => {
    const y = m.a * x + m.b;
    const lim = Math.max(-6, Math.min(6, y));
    return m.a ? [(lim - m.b) / m.a, lim] : [x, y];
  };
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Chantier de fouilles d’un cercle de pierres dressées, quadrillé par des cordes" controles={{ min: 1.2, max: 24, polaire: 1.5 }} fov={40}>
      <Exterieur soleil={[-0.5, 0.75, 0.42]} etendueOmbres={7} brume={[34, 130]} sol="savane" trou={SITE} ciel={CIEL_CLAIR} />
      <SolFouille trous={mode === 'fouille' ? m.trous : []} tranchees={tranchees} />
      <Interactif nom="Carroyage" position={[0, 0, 0]} hauteurNom={0.5} halo={false} actif={sel === 'carroyage'} onSelect={voir('carroyage')}>
        <Carroyage />
      </Interactif>
      <Etiquette position={[0.2, 0.06, -0.16]} variante="fg-diagonale">O</Etiquette>
      <Etiquette position={[3.95, 0.06, 0]} variante="fg-diagonale">x</Etiquette>
      <Etiquette position={[0, 0.06, -3.42]} variante="fg-diagonale">y</Etiquette>

      {COURONNE.map((p, i) => {
        const nom = NOMS.find((n) => egal(point(n), p));
        const cache = egal(p, ENFOUIE);
        if (cache && !dVu && !releve) return null;
        if (!nom && !releve && mode !== 'cercle' && !cache) return null;
        return <Monolithe key={i} graine={i + 1} h={HAUTEURS[i]} position={auSol(p)} etat={nom || releve ? 'debout' : cache ? 'enfoui' : 'couche'} />;
      })}
      {mode !== 'laser' && NOMS.map((n) => (
        <Etiquette key={n} position={V(point(n), HAUTEURS[COURONNE.findIndex((p) => egal(p, point(n)))] + 0.16)} variante="fg-mesure">{n}</Etiquette>
      ))}

      {mode === 'fouille' && (
        <>
          <Lecture p={[m.x, m.y]} />
          <Curseur m={m} actions={actions} genre="fouille" />
          <Fouilleuse cible={[m.x, m.y]} />
          {trouves(m).map((o) => (
            <group key={o.id} position={V(o.p, -0.155)}>
              <Trouvaille id={o.id} scale={1.15} />
              <Etiquette position={[0, 0.46, 0]} variante="fg-aire">{o.nom} {ecrire(o.p)}</Etiquette>
            </group>
          ))}
          {dVu && <Etiquette position={V(ENFOUIE, 0.3)} variante="fg-aire">Pierre D {ecrire(ENFOUIE)}</Etiquette>}
        </>
      )}
      {mode === 'mesure' && (
        <>
          <Lecture p={de} />
          <Lecture p={vers} />
          <Vecteur a={auSol(de)} b={auSol(vers)} couleur="#2f7de0" r={0.022} y={0.09} />
          {m.su.includes('vecteur') && (
            <>
              <Trait a={V(de, 0.08)} b={V(coin, 0.08)} r={0.014} couleur="#c0271c" />
              <Trait a={V(coin, 0.08)} b={V(vers, 0.08)} r={0.014} couleur="#1553c1" />
              {r.vecteur[0] !== 0 && <Etiquette position={V([(de[0] + coin[0]) / 2, de[1]], 0.12)}>{fr(r.vecteur[0])}</Etiquette>}
              {r.vecteur[1] !== 0 && <Etiquette position={V([coin[0], (de[1] + vers[1]) / 2], 0.12)}>{fr(r.vecteur[1])}</Etiquette>}
            </>
          )}
          {m.su.includes('distance') && <Etiquette position={V([de[0] + 0.32 * r.vecteur[0], de[1] + 0.32 * r.vecteur[1]], 0.2)} variante="fg-mesure">{fr(r.distance)} unités</Etiquette>}
          {m.su.includes('milieu') && (
            <group position={V(r.milieu, 0)}>
              <mesh position={[0, 0.2, 0]} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 0.5, 8]} />
                <meshStandardMaterial color="#f4f1e8" />
              </mesh>
              <mesh position={[0.1, 0.38, 0]}>
                <planeGeometry args={[0.2, 0.13]} />
                <meshStandardMaterial color="#1f9a55" side={THREE.DoubleSide} />
              </mesh>
              <Etiquette position={[0.1, 0.62, 0]} variante="fg-aire">milieu {ecrire(r.milieu)}</Etiquette>
            </group>
          )}
          {m.angle && (
            <>
              <Vecteur a={auSol(point('B'))} b={auSol(point('A'))} couleur="#a855c9" r={0.018} y={0.07} />
              <Vecteur a={auSol(point('B'))} b={auSol(point('C'))} couleur="#a855c9" r={0.018} y={0.07} />
              <Equerre />
            </>
          )}
        </>
      )}
      {mode === 'laser' && (
        <>
          {Object.entries(m.trace === 2 ? { A: point('A') } : tr.points).map(([n, p]) => (
            <group key={n} position={V(p, 0)}>
              {m.trace !== 2 && (
                <mesh position={[0, 0.17, 0]} castShadow>
                  <cylinderGeometry args={[0.02, 0.014, 0.42, 12]} />
                  <meshStandardMaterial color="#1f9a55" roughness={0.5} />
                </mesh>
              )}
              <Etiquette position={[0, m.trace === 2 ? 1.1 : 0.56, 0]} variante="fg-aire">{n} {ecrire(p)}</Etiquette>
            </group>
          ))}
          <Interactif nom="Laser de chantier" position={V([0, m.b], 0)} hauteurNom={0.75} halo={false} actif={sel === 'laser-chantier'} onSelect={voir('laser-chantier')}>
            <LaserChantier />
          </Interactif>
          {m.allume && <Trait a={V(bout(-7), 0.07)} b={V(bout(7), 0.07)} r={0.013} couleur={traceJuste(m) ? '#ff2a1c' : '#ff7a5c'} />}
          <Trait a={V([0, m.b], 0.08)} b={V([2, m.b], 0.08)} r={0.01} couleur="#c0271c" />
          {m.a !== 0 && <Trait a={V([2, m.b], 0.08)} b={V([2, m.b + 2 * m.a], 0.08)} r={0.01} couleur="#1553c1" />}
          <Etiquette position={V([2.2, m.b + m.a], 0.12)}>2 vers la droite, {fr(2 * m.a)} en y</Etiquette>
          <Etiquette position={V([-1.4, m.b], 0.5)} variante="fg-mesure">{equation(m.a, m.b)}</Etiquette>
        </>
      )}
      {mode === 'cercle' && (
        <>
          <Lecture p={[m.x, m.y]} />
          <Curseur m={m} actions={actions} genre="cercle" />
          {m.corde && (
            <>
              <Compas centre={[m.x, m.y]} r={distance([m.x, m.y], point('A')) * UNITE} ok={releve} />
              {NOMS.map((n, i) => {
                const q = point(n);
                return (
                  <group key={n}>
                    <Trait a={V([m.x, m.y], 0.1)} b={V(q, 0.1)} r={0.012} couleur={COL[n]} />
                    <Etiquette position={V([m.x + 0.55 * (q[0] - m.x), m.y + 0.55 * (q[1] - m.y)], 0.16)}>{fr(r.distances[i])}</Etiquette>
                  </group>
                );
              })}
            </>
          )}
        </>
      )}

      <Interactif nom="Carnet de fouille" position={[-1.6, 0.8, -4.95]} hauteurNom={0.6} halo={false} actif={sel === 'carnet-fouille'} onSelect={voir('carnet-fouille')}>
        <Carnet rotation={[0.25, 0.12, 0]} />
      </Interactif>
      <TenteChantier position={[-1.6, 0, -5.1]} />
      <Habitant qui="homme" allure={2} pose="debout" position={[-0.1, 0, -4.7]} rotation={[0, -1.2, 0]} />
      <Habitant qui="enfant" allure={3} pose="montrer" position={[-2.7, 0, 3.75]} rotation={[0, Math.PI / 2 - 0.2, 0]} />
      <Habitant qui="enfant" allure={1} pose="debout" position={[-2, 0, 3.95]} rotation={[0, Math.PI / 2 + 0.2, 0]} />
      <TasSable position={[-4.95, 0, 1.4]} rayon={0.62} hauteur={0.4} />
      <TasSable position={[-5.2, 0, 2.5]} rayon={0.45} hauteur={0.27} />
      {libre.map((q) => <Monolithe key={q.graine} graine={(q.graine % 12) + 1} h={HAUTEURS[q.graine % 12]} position={q.p} />)}
      <Herbes zone={autour} nombre={600} hauteur={[0.1, 0.3]} graine={7} />
      <Cailloux zone={autour} nombre={60} graine={9} />
      <Baobab position={[7.5, 0, -11]} graine={6} scale={1.1} />
    </SceneSVT>
  );
}
/** Codage de l'angle droit en B, posé au sol. */
function Equerre() {
  const [b, a, c] = [auSol(point('B')), auSol(point('A')), auSol(point('C'))];
  const u = (p) => {
    const d = [p[0] - b[0], p[1] - b[1]];
    const L = Math.hypot(...d);
    return [(d[0] / L) * 0.32, (d[1] / L) * 0.32];
  };
  const [p, q] = [u(a), u(c)];
  const s = [[p[0], p[1]], [p[0] + q[0], p[1] + q[1]], [q[0], q[1]]].map(([x, z]) => [b[0] + x, 0.09, b[1] + z]);
  return (
    <>
      <Trait a={s[0]} b={s[1]} r={0.014} couleur="#1f9a55" />
      <Trait a={s[1]} b={s[2]} r={0.014} couleur="#1f9a55" />
      <Etiquette position={[s[1][0] - 0.25, 0.2, s[1][2] + 0.2]} variante="fg-aire">90°</Etiquette>
    </>
  );
}
