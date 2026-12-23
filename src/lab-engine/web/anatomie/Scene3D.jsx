'use client';
// Atelier d'anatomie animale en 3D : l'animal sculpté est posé sur un podium éclairé, dans son
// milieu (savane, cour, rochers, bassin de verre, mare). Il bouge, tourne, devient transparent,
// montre son squelette, ses muscles ou ses organes (cœur qui bat, poumons qui se gonflent). Des
// légendes reliées par un trait suivent chaque partie ; toucher une partie ouvre sa fiche.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { addAfterEffect, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from 'zustand';
import * as M from '@/lab-engine/models/anatomie/modele';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { Exterieur, Particules, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { partieTouchee, useCouches } from '../svt3d/anatomie';
import { rythme, useCommandes } from '../svt3d/commandes';
import { Grenouille } from '../svt3d/faune';
import { Cloture, Mangeoire } from '../svt3d/ferme';
import { ArbreSec, Poule, Termitiere } from '../svt3d/savane';
import { Baobab, Herbes, Neem, Nenuphars, zoneTouffes } from '../svt3d/flore';
import { Cheval, Pigeon, TilapiaNageur } from '../svt3d/locomotion';
import { Cailloux, Eau, Pierre } from '../svt3d/objets';
import { PLANS } from '../svt3d/sculpture/anatomie/plans';
import { useVerre } from '../svt3d/verrerie';
import { bois, repeter } from '../svt3d/textures';

const H = 0.2;
const R = 1.55;

/** Podium rond en bois clair, liseré de lumière, socle sombre. */
function Podium({ children, tourne }) {
  const plateau = useRef();
  const lisere = useRef();
  const { anime } = useAmbiance();
  const tex = useMemo(() => repeter(bois('clair'), 3, 3), []);
  useFrame((_, dt) => {
    if (plateau.current && tourne && anime) plateau.current.rotation.y += Math.min(dt, 0.05) * 0.45 * rythme();
    if (lisere.current) lisere.current.material.emissiveIntensity = 1.7 + (anime ? Math.sin(TEMPS.value * 1.6) * 0.35 : 0);
  });
  return (
    <group>
      <mesh position={[0, H * 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[R + 0.16, R + 0.24, H * 0.6, 72]} />
        <meshStandardMaterial color="#2c3646" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh ref={lisere} position={[0, H * 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R + 0.1, 0.028, 14, 96]} />
        <meshStandardMaterial color="#bfe2ff" emissive="#4aa8ff" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <group ref={plateau}>
        <mesh position={[0, H * 0.8, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[R, R + 0.03, H * 0.4, 72]} />
          <meshStandardMaterial {...tex} />
        </mesh>
        <group position={[0, H, 0]}>{children}</group>
      </group>
    </group>
  );
}

/** Bassin de verre rempli d'eau pour le tilapia : on ne sort pas un poisson de l'eau. */
function Bassin() {
  const verre = useVerre({ opacite: 0.06, bord: 0.7 });
  const h = 2.15;
  const r = R - 0.06;
  const init = useCallback((i, p, al) => {
    const a = al() * Math.PI * 2;
    const d = Math.sqrt(al()) * 0.12;
    Object.assign(p, { x: -1.05 + Math.cos(a) * d, y: 0.15 + (al() * (h - 0.4)) * (p.age ? 0 : 1), z: -0.75 + Math.sin(a) * d, vy: 0.35 + al() * 0.25, age: 1, vie: al() * 6 });
  }, []);
  const maj = useCallback((p, dt) => {
    p.y += p.vy * dt;
    p.x += Math.sin(TEMPS.value * 5 + p.vie) * 0.03 * dt;
    return p.y < h - 0.2;
  }, []);
  const plantes = useMemo(() => zoneTouffes([[-1.0, -0.55, 1], [0.95, -0.75, 1], [0.2, -1.15, 0.8]], 0.2), []);
  return (
    <group>
      <mesh material={verre} position={[0, h / 2, 0]} renderOrder={8}>
        <cylinderGeometry args={[r, r, h, 72, 1, true]} />
      </mesh>
      <mesh position={[0, (h - 0.16) / 2, 0]} renderOrder={7}>
        <cylinderGeometry args={[r - 0.02, r - 0.02, h - 0.17, 64, 1, true]} />
        <meshBasicMaterial color="#3f9fc0" transparent opacity={0.17} depthWrite={false} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, (h - 0.16) / 2, 0]} renderOrder={9}>
        <cylinderGeometry args={[r - 0.02, r - 0.02, h - 0.17, 64, 1, true]} />
        <meshBasicMaterial color="#5fb8d6" transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} material={verre}>
        <torusGeometry args={[r, 0.018, 10, 72]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[r - 0.02, r - 0.02, 0.06, 64]} />
        <meshStandardMaterial color="#c9ac7a" roughness={0.95} />
      </mesh>
      <Cailloux zone={(q) => { const a = q() * Math.PI * 2; const d = Math.sqrt(q()) * (r - 0.15); return [Math.cos(a) * d, Math.sin(a) * d]; }} nombre={46} graine={9} taille={[0.03, 0.09]} />
      <Herbes zone={plantes} nombre={130} hauteur={[0.5, 1.25]} teintes={['#3f7a35', '#5c9440', '#2f6a3a', '#7aa84a']} graine={4} force={0.22} largeur={0.035} />
      <Eau rayon={r - 0.02} couleur="#7fc4d6" opacite={0.32} irregulier={0} position={[0, h - 0.16, 0]} />
      <Particules nombre={26} init={init} maj={maj} taille={0.045} couleur="#eaf8ff" opacite={0.75} graine={3} />
    </group>
  );
}

/**
 * Voile sombre et doux derrière l'animal, comme l'écran d'une salle de radiographie : les os clairs
 * et les tissus transparents se lisent mal devant le sable. Il est toujours du côté opposé à l'œil.
 */
function VoileSombre({ force }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        uniforms: { uF: { value: 0 } },
        vertexShader: 'varying vec3 vN; varying vec3 vP; void main() { vN = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * p; }',
        fragmentShader: 'varying vec3 vN; varying vec3 vP; uniform float uF; void main() { float c = abs(dot(normalize(vN), normalize(vP))); gl_FragColor = vec4(0.012, 0.03, 0.075, uF * smoothstep(0.0, 0.62, c)); }',
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const u = mat.uniforms.uF;
    u.value += (force - u.value) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1);
  });
  return (
    <mesh material={mat} position={[0, 1.15, 0]} renderOrder={1}>
      <sphereGeometry args={[2.9, 48, 32]} />
    </mesh>
  );
}

const anneau = (r0, r1, a0 = 0, a1 = Math.PI * 2) => (q) => {
  const a = a0 + q() * (a1 - a0);
  const d = Math.sqrt(r0 * r0 + q() * (r1 * r1 - r0 * r0));
  return [Math.cos(a) * d, Math.sin(a) * d];
};
const ZONE_LARGE = anneau(2.2, 9);
const ZONE_FOND = anneau(3, 9, Math.PI * 1.05, Math.PI * 1.95);
const ZONE_MARE = anneau(2.0, 2.9);

/** Milieu de vie de l'animal, autour du podium. */
function Decor({ id }) {
  if (id === 'cheval')
    return (
      <>
        <Baobab position={[-5.2, 0, -8]} graine={6} />
        <Baobab position={[6.5, 0, -11]} graine={8} scale={0.85} />
        <Termitiere hauteur={1.3} position={[4.2, 0, -4.6]} />
        <Herbes zone={ZONE_LARGE} nombre={2600} hauteur={[0.2, 0.55]} graine={3} largeur={0.02} />
      </>
    );
  if (id === 'poule')
    return (
      <>
        <Neem position={[-4.6, 0, -6]} scale={0.9} />
        <group position={[0.6, 0, -3.4]}>
          <Cloture largeur={8} profondeur={2.4} hauteur={1.1} ouverture="avant" />
        </group>
        <Mangeoire position={[3.1, 0, -1.6]} rotation={[0, -0.5, 0]} />
        <Herbes zone={ZONE_FOND} nombre={700} hauteur={[0.1, 0.3]} teintes="verte" graine={5} />
        <Cailloux zone={ZONE_LARGE} nombre={60} graine={7} />
      </>
    );
  if (id === 'pigeon')
    return (
      <>
        <ArbreSec position={[-3.4, 0, -3.2]} scale={1.5} />
        <Pierre rayon={0.9} graine={4} position={[3.2, 0.25, -3.4]} />
        <Pierre rayon={0.55} graine={8} position={[4.3, 0.12, -2.3]} />
        <Pierre rayon={0.4} graine={11} position={[2.4, 0.08, -2.4]} />
        <Baobab position={[1.5, 0, -12]} graine={9} />
        <Herbes zone={ZONE_FOND} nombre={1200} hauteur={[0.15, 0.4]} graine={8} />
      </>
    );
  return (
    <>
      <Eau rayon={5.4} couleur={id === 'tilapia' ? '#2f6f84' : '#3a5a48'} opacite={0.94} position={[0, 0.012, -2.6]} />
      <Nenuphars position={[2.7, 0.03, -2.1]} scale={1.6} feuilles={[[0, 0, 0.24, 0.3], [0.42, 0.18, 0.19, 1.6], [-0.36, 0.28, 0.17, 3.2], [0.12, -0.42, 0.21, 4.4]]} fleur={[0.18, 0.16]} />
      <Nenuphars position={[-2.9, 0.03, -2.9]} scale={1.4} feuilles={[[0, 0, 0.22, 2], [0.38, -0.1, 0.18, 0.4], [-0.2, 0.36, 0.16, 5]]} fleur={[0.1, 0.2]} />
      <Herbes zone={ZONE_MARE} nombre={id === 'tilapia' ? 260 : 420} hauteur={[0.2, 0.6]} teintes="verte" graine={6} largeur={0.022} />
      <Herbes zone={ZONE_FOND} nombre={900} hauteur={[0.4, 1.1]} teintes="verte" graine={9} largeur={0.026} />
      <Baobab position={[-6, 0, -12]} graine={7} />
      <Neem position={[7, 0, -10]} scale={0.9} />
    </>
  );
}

const ALLURES = {
  cheval: { allure: 'galop', vitesse: 12.1, cadence: 2 },
  pigeon: { allure: 'battu', vitesse: 17, cadence: 7 },
  tilapia: { allure: 'rapide', cadence: 4 },
};
const AU_REPOS = { cheval: {}, pigeon: {}, tilapia: { allure: 'lente', cadence: 1.2 } };

/** L'animal, agrandi pour que tous aient à peu près la même taille sur le podium. */
function Sujet({ id, bouge, onModele }) {
  const e = M.animal(id).echelle;
  const { anime } = useAmbiance();
  const anim = useMemo(() => ({ picore: 0, pas: 0, phase: 0 }), []);
  const vol = useRef();
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    if (id === 'poule') {
      anim.pas = bouge && anime ? (anim.pas + d * rythme() * 9) % (Math.PI * 2) : 0;
      // Elle marche, puis picore quelques secondes.
      const picore = bouge && TEMPS.value % 9 > 5.5 ? 1 : 0;
      anim.picore += (picore - anim.picore) * (1 - Math.exp(-d * 6));
      if (anim.picore > 0.4) anim.pas = 0;
    }
    if (vol.current) vol.current.position.y += ((bouge ? 0.85 : 0) - vol.current.position.y) * (anime ? 1 - Math.exp(-d * 3) : 1);
  });
  const a = bouge ? ALLURES[id] : AU_REPOS[id];
  if (id === 'cheval') return <Cheval onModele={onModele} {...a} />;
  if (id === 'poule') return <group scale={e}><Poule anim={anim} onModele={onModele} /></group>;
  if (id === 'pigeon')
    return (
      <group ref={vol}>
        <group scale={e} position={[0, 0.0825 * e, 0]}>
          <Pigeon onModele={onModele} {...a} />
        </group>
      </group>
    );
  if (id === 'tilapia') return <group scale={e} position={[0.06, 1.02, 0]}><TilapiaNageur onModele={onModele} {...a} /></group>;
  return <group scale={e}><Grenouille saute={bouge} onModele={onModele} /></group>;
}

const TAILLE = { cheval: [1.0, 5.9], poule: [1.0, 4.9], pigeon: [0.72, 4.4], tilapia: [1.05, 5.5], grenouille: [0.55, 4.0] };

/** Place les légendes (HTML) en deux colonnes et trace les traits vers les parties. */
function Suiveur({ calque, ancre, ids, gauche, selection }) {
  const { camera, size, clock } = useThree();
  const p = useMemo(() => new THREE.Vector3(), []);
  const lisse = useRef(new Map());
  // Quand l'animal bouge, les étiquettes gardent leur ordre un moment pour ne pas sautiller.
  const ordre = useRef({ t: -1, cle: '', rang: new Map() });
  const placer = useRef(null);
  placer.current = () => {
    const el = calque.current;
    if (!el) return;
    const o = ordre.current;
    const t = clock.elapsedTime;
    const suivre = 1 - Math.exp(-Math.min(0.5, Math.max(0, t - (o.tp ?? 0))) * 14);
    o.tp = t;
    const pts = [];
    const etroit = size.width < 560;
    for (const id of ids) {
      // Sur téléphone, une carte ouverte prend la place : seule la partie choisie garde son nom.
      if (etroit && o.carte && id !== selection) continue;
      const ok = ancre(id, camera.position, p);
      if (!ok) continue;
      p.project(camera);
      pts.push({ id, x: ((p.x + 1) / 2) * size.width, y: ((1 - p.y) / 2) * size.height });
    }
    const [xg, xd] = etroit ? [8, size.width - 8] : [gauche, size.width - 66];
    // Sur téléphone les commandes occupent le haut à droite ; une carte ouverte occupe le bas.
    const hauts = etroit ? [64, 206] : [104, 104];
    const carte = o.carte;
    const bas = etroit ? [size.height - 24, size.height - 24] : [size.height - 118, size.height - 60];
    if (carte) for (const k of [0, 1]) if (etroit || k) bas[k] = Math.min(bas[k], carte - 18);
    const cleOrdre = pts.map((q) => q.id).join();
    if (t - (o.tc ?? -1) > 0.2) {
      o.tc = t;
      const c = el.closest('.lb-vue')?.querySelector('.an-carte');
      o.carte = c ? c.getBoundingClientRect().top - el.getBoundingClientRect().top : 0;
    }
    if (o.cle !== cleOrdre || t - o.t > 1.6) {
      o.t = t;
      o.cle = cleOrdre;
      pts.sort((a, b) => a.x - b.x);
      const m = Math.ceil(pts.length / 2);
      o.rang.clear();
      for (const col of [pts.slice(0, m), pts.slice(m)]) col.sort((a, b) => a.y - b.y).forEach((q) => o.rang.set(q.id, o.rang.size));
    }
    pts.sort((a, b) => o.rang.get(a.id) - o.rang.get(b.id));
    const moitie = Math.ceil(pts.length / 2);
    const colonnes = [pts.slice(0, moitie), pts.slice(moitie)];
    const vus = new Set();
    colonnes.forEach((col, k) => {
      const pas = Math.min(etroit ? 30 : 38, (bas[k] - hauts[k]) / Math.max(1, col.length));
      // Chaque étiquette reste à la hauteur de sa partie quand la place le permet.
      let y = hauts[k];
      const ys = col.map((q, i) => {
        const reste = (col.length - 1 - i) * pas;
        y = Math.min(bas[k] - reste, Math.max(y, q.y));
        const r = y;
        y += pas;
        return r;
      });
      for (let i = col.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - pas);
      col.forEach((q, i) => {
        const b = el.querySelector(`[data-legende="${q.id}"]`);
        const l = el.querySelector(`[data-trait="${q.id}"]`);
        const r = el.querySelector(`[data-rond="${q.id}"]`);
        if (!b || !l || !r) return;
        vus.add(q.id);
        const cle = `${q.id}${k}`;
        const y1 = (lisse.current.get(cle) ?? ys[i]) * (1 - suivre) + ys[i] * suivre;
        lisse.current.set(cle, y1);
        const x1 = k ? xd : xg;
        b.style.transform = `translate(${x1}px, ${y1}px) translate(${k ? '-100%' : '0'}, -50%)`;
        b.style.visibility = 'visible';
        const lx = k ? x1 - b.offsetWidth - 2 : x1 + b.offsetWidth + 2;
        l.setAttribute('points', `${lx},${y1} ${lx + (k ? -12 : 12)},${y1} ${q.x},${q.y}`);
        r.setAttribute('cx', q.x);
        r.setAttribute('cy', q.y);
        l.style.visibility = r.style.visibility = 'visible';
      });
    });
    for (const n of el.querySelectorAll('[data-suivi]')) if (!vus.has(n.dataset.suivi)) n.style.visibility = 'hidden';
  };
  // Après le rendu : les os sont alors à leur place définitive, même en plein saut.
  useEffect(() => addAfterEffect(() => placer.current?.()), []);
  return null;
}

/** Animal et ses couches ; toucher le modèle choisit la partie sous le doigt. */
function Modele({ s, resultat, extra, actions, calque, ids }) {
  const [modele, setModele] = useState(null);
  const a = M.animal(s.animal);
  const plan = PLANS[s.animal];
  const q = s.quiz.question;
  const { ancre } = useCouches(modele, plan, {
    couche: s.couche,
    selection: q ? q.partie : s.selection,
    isoler: !!extra.isoler || !!q,
    bpm: resultat.bpm,
    souffle: a.souffle ?? 0,
    echelle: a.echelle,
  });
  const toucher = (e) => {
    if (e.delta > 6) return;
    const id = partieTouchee(e, plan, s.couche);
    if (!id || !M.partie(s.animal, s.couche, id)) return;
    e.stopPropagation();
    actions.toucher(id);
  };
  return (
    <>
      <group onClick={toucher}>
        <Sujet id={s.animal} bouge={s.etat === 'mouvement'} onModele={setModele} />
      </group>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={s.selection} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage);
  const resultat = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const legendes = useCommandes((x) => x.legendes);
  const calque = useRef(null);
  const [etroit, setEtroit] = useState(false);
  useEffect(() => {
    // Ici les légendes sont le cœur de l'atelier : elles sont affichées dès l'ouverture.
    useCommandes.setState({ legendes: true });
    const m = window.matchMedia('(max-width: 899px)');
    const maj = () => setEtroit(m.matches);
    maj();
    m.addEventListener('change', maj);
    return () => m.removeEventListener('change', maj);
  }, []);
  const q = s.quiz.question;
  const parties = useMemo(() => {
    if (q) return [];
    const l = legendes ? M.partiesDe(s.animal, s.couche).slice(0, etroit ? 6 : 12) : [];
    const p = M.partie(s.animal, s.couche, s.selection);
    return p && !l.some((x) => x.id === p.id) ? [...l.slice(0, etroit ? 5 : 11), p] : l;
  }, [legendes, etroit, s.animal, s.couche, s.selection, q]);
  const ids = useMemo(() => parties.map((x) => x.id), [parties]);
  const dessus = s.animal === 'grenouille' && (s.couche === 'organes' || s.couche === 'transparent');
  const saute = s.animal === 'grenouille' && s.etat === 'mouvement';
  const vole = s.animal === 'pigeon' && s.etat === 'mouvement';
  const cadrage = useMemo(
    () => (aspect) => {
      const [y, d0] = TAILLE[s.animal];
      const d = (vole ? 6.2 : saute ? 5.4 : d0) * Math.max(1, 1.12 / aspect);
      const cible = [s.animal === 'cheval' ? 0.16 : 0, H + y + (vole ? 0.6 : saute ? 0.3 : 0), 0];
      const dir = dessus ? [0.12, 0.8, 0.6] : s.animal === 'grenouille' ? [0.3, 0.38, 0.87] : [0.16, 0.16, 0.97];
      return { position: cible.map((v, i) => v + dir[i] * d), cible };
    },
    [s.animal, dessus, vole, saute],
  );
  return (
    <>
      <SceneSVT api={api} cadrage={cadrage} label={`Atelier d’anatomie en 3D : ${M.animal(s.animal).nom}, ${M.NOM_COUCHE[s.couche].toLowerCase()}`} fov={36} controles={{ min: 0.9, max: 14, polaire: 1.6, polaireMin: 0.08 }} distanceVise={2.4}>
        <Exterieur etendueOmbres={4.5} soleil={[-0.42, 0.66, 0.62]} brume={[16, 95]} cible={[0, 0.8, 0]} />
        <Decor id={s.animal} />
        <VoileSombre force={{ squelette: 0.9, transparent: 0.85, muscles: 0.35 }[s.couche] ?? 0} />
        <Podium tourne={!!extra.tourne}>
          {s.animal === 'tilapia' && <Bassin />}
          <AnimauxProches>
            <Modele key={s.animal} s={s} resultat={resultat} extra={extra} actions={actions} calque={calque} ids={ids} />
          </AnimauxProches>
        </Podium>
      </SceneSVT>
      <div ref={calque} className="an-legendes" data-legendes={parties.length}>
        <svg aria-hidden="true">
          {parties.map((p) => (
            <g key={p.id} className={p.id === s.selection ? 'is-choisi' : undefined}>
              <polyline data-trait={p.id} data-suivi={p.id} style={{ visibility: 'hidden' }} />
              <circle data-rond={p.id} data-suivi={p.id} r="3.4" style={{ visibility: 'hidden' }} />
            </g>
          ))}
        </svg>
        {parties.map((p) => (
          <button key={p.id} type="button" className={`an-legende${p.id === s.selection ? ' is-choisi' : ''}`} data-legende={p.id} data-suivi={p.id} style={{ visibility: 'hidden' }} onClick={() => actions.toucher(p.id)}>
            {p.nom}
          </button>
        ))}
      </div>
    </>
  );
}
