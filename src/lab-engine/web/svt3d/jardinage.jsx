'use client';
// Matériel du jardin expérimental (SVT 6e, L8) : boîtes de germination sur coton, réfrigérateur à
// porte vitrée, cartons, bacs à vitre (rhizotrons) qui montrent les racines, règle graduée, graine
// géante ouverte, carnet d'observation. Mètres.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, avecVent, useAmbiance } from './Ambiance';
import { alea, fbm2, lisse, perlin3 } from './bruit';
import { rythme } from './commandes';
import { graine, manioc, maniocAdulte, niebe, pates } from './semis';
import { bois, coton, feuilleNervures, filetOmbrage, papierFiltre, repeter, sol } from './textures';
import { materiauLiquide, useVerre } from './verrerie';

// ——— Temps du jardin : le jour affiché rejoint en douceur le jour choisi ——————————————————————

/** Référence dont `current` glisse vers `cible` (jours) à `vitesse` jours par seconde. */
export function useJourFluide(cible, vitesse) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const jour = useRef(cible);
  useEffect(() => invalidate(), [cible, invalidate]);
  useFrame((_, dt) => {
    if (!anime || cible < jour.current) jour.current = cible;
    else if (jour.current < cible) jour.current = Math.min(cible, jour.current + Math.min(dt, 0.1) * Math.max(vitesse, (cible - jour.current) * 1.2) * rythme());
  }, -1);
  return jour;
}

let mats = null;
const materiaux = () => {
  mats ??= {
    corps: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }), 0.012, 'semis-corps'),
    limbes: avecVent(new THREE.MeshStandardMaterial({ ...feuilleNervures(), vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, normalScale: new THREE.Vector2(0.6, 0.6) }), 0.012, 'semis-limbes'),
  };
  return mats;
};

/**
 * Plante refaite au fil des jours : `construire(p, jour)` remplit les pâtes ; la géométrie est
 * recalculée tous les `pas` jours. `cle` change quand les conditions changent.
 */
export function Vivante({ construire, jour, pas = 0.12, cle }) {
  const corps = useRef();
  const limbes = useRef();
  const fait = useRef(null);
  const m = materiaux();
  useFrame(() => {
    const j = Math.round(jour.current / pas) * pas;
    const k = `${cle}|${j.toFixed(2)}`;
    if (fait.current === k || !corps.current) return;
    fait.current = k;
    const p = pates();
    construire(p, j);
    for (const [ref, pate] of [
      [corps, p.corps],
      [limbes, p.limbes],
    ]) {
      ref.current.geometry.dispose();
      ref.current.geometry = pate.geo();
      ref.current.visible = pate.idx.length > 0;
    }
  });
  useEffect(
    () => () => {
      corps.current?.geometry.dispose();
      limbes.current?.geometry.dispose();
    },
    [],
  );
  return (
    <>
      <mesh ref={corps} material={m.corps} castShadow receiveShadow frustumCulled={false} />
      <mesh ref={limbes} material={m.limbes} castShadow receiveShadow frustumCulled={false} />
    </>
  );
}

// ——— Boîte de germination ————————————————————————————————————————————————————————————————————

export const RAYON_BOITE = 0.056;
/** Dix graines : sept en couronne, trois au milieu. */
export const PLACES = Array.from({ length: 10 }, (_, k) => {
  const a = k < 7 ? (k / 7) * Math.PI * 2 + 0.3 : ((k - 7) / 3) * Math.PI * 2 + 0.9;
  const r = k < 7 ? 0.037 : 0.0145;
  return [Math.cos(a) * r, Math.sin(a) * r];
});
const Y_COTON = 0.0085;

/** Coton en couche irrégulière, mouillé ou sec. */
function Coton({ mouille }) {
  const geo = useMemo(() => {
    const g = new THREE.CircleGeometry(RAYON_BOITE - 0.002, 64, 0, Math.PI * 2);
    g.dispose();
    const p = new THREE.PlaneGeometry(1, 1, 40, 40);
    const pos = p.attributes.position;
    const uv = p.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      // Carré → disque.
      const x = pos.getX(i) * 2;
      const y = pos.getY(i) * 2;
      const X = x * Math.sqrt(1 - (y * y) / 2) * (RAYON_BOITE - 0.002);
      const Z = y * Math.sqrt(1 - (x * x) / 2) * (RAYON_BOITE - 0.002);
      const r = Math.hypot(X, Z) / RAYON_BOITE;
      pos.setXYZ(i, X, Y_COTON - 0.0012 + 0.0016 * fbm2(X * 60 + 4, Z * 60, { octaves: 3 }) - 0.004 * lisse(0.8, 1, r), -Z);
      uv.setXY(i, X * 14, Z * 14);
    }
    p.computeVertexNormals();
    return p;
  }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ ...coton(), color: mouille ? '#dfe6e6' : '#ffffff', roughness: mouille ? 0.45 : 1, roughnessMap: null, clearcoat: mouille ? 0.5 : 0, clearcoatRoughness: 0.35 }), [mouille]);
  return <mesh geometry={geo} material={mat} receiveShadow />;
}

/**
 * Boîte de Petri garnie de dix graines de niébé. `graines` : [{ viable, depart, vitesse }] du
 * modèle ; `boite` : conditions ; `jour` : référence du jour affiché.
 */
export function BoiteGermoir({ boite, graines: gs, jour, n = 0, essai = 1 }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.75 });
  const geo = useMemo(() => new THREE.LatheGeometry([[0, 0.0006], [RAYON_BOITE - 0.002, 0], [RAYON_BOITE, 0.002], [RAYON_BOITE, 0.0145], [RAYON_BOITE + 0.0013, 0.015], [RAYON_BOITE + 0.0013, 0.0142]].map(([x, y]) => new THREE.Vector2(x, y)), 64), []);
  const eau = useMemo(() => materiauLiquide('#bfe0ee', 0.38), []);
  const germe = boite.eau === 'humide' && boite.temperature === 'piece' && boite.etat === 'vivantes';
  const noir = boite.lumiere === 'obscurite';
  const cle = `${boite.eau}${boite.temperature}${boite.lumiere}${boite.etat}${essai}`;
  const construire = (p, j) => {
    PLACES.forEach(([x, z], k) => {
      const g = gs[k];
      const ou = new THREE.Vector3(x, Y_COTON + (boite.eau === 'noye' ? -0.0005 : 0.0016), z);
      const num = n * 10 + k + essai * 40;
      const gonfle = boite.eau === 'sec' ? 0 : lisse(0.1, boite.temperature === 'frigo' ? 2.6 : 1.4, j);
      if (!germe || !g.viable || j < g.depart) {
        niebe(p, 0, { repos: true, gonfle, bouilli: boite.etat === 'bouillies' }, { n: num, prof: 0, ou, vitre: false, boite: RAYON_BOITE - 0.007 });
        return;
      }
      // Âge de la plantule : la radicule sort au jour « départ ».
      const a = 2 + (j - g.depart) * (0.85 + 0.15 * g.vitesse);
      const L = Math.max(0, (j - g.depart + 0.4) * g.vitesse); // longueur totale du modèle (cm)
      const hauteur = L * 0.62 * lisse(2.6, 4.6, a);
      niebe(p, a, { hauteur, racines: L * (1 - 0.5 * lisse(2.6, 4.6, a)), rangs: 0, etiolee: noir, vig: 1 }, { n: num, prof: 0.0005, ou, vitre: false, boite: RAYON_BOITE - 0.007 });
    });
  };
  return (
    <group>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <Coton mouille={boite.eau !== 'sec'} />
      <Vivante construire={construire} jour={jour} pas={0.1} cle={cle} />
      {boite.eau === 'noye' && (
        <mesh position={[0, 0.0105, 0]} material={eau} renderOrder={4}>
          <cylinderGeometry args={[RAYON_BOITE - 0.0012, RAYON_BOITE - 0.0012, 0.0072, 48]} />
        </mesh>
      )}
    </group>
  );
}

// ——— Carton et réfrigérateur ———————————————————————————————————————————————————————————————

let matCarton = null;
const carton = () => {
  matCarton ??= [new THREE.MeshStandardMaterial({ ...repeter(papierFiltre(), 1, 1), color: '#b98f5e', roughness: 0.95, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: '#d9c39a', roughness: 0.6 })];
  return matCarton;
};

/** Carton retourné qui cache la lumière ; `leve` : soulevé et basculé pour regarder dessous. */
export function Carton({ l = 0.13, h = 0.1, p = 0.13, leve = false }) {
  const ref = useRef();
  const k = useRef(leve ? 1 : 0);
  const { anime } = useAmbiance();
  const [mat, ruban] = carton();
  useFrame((_, dt) => {
    const c = leve ? 1 : 0;
    k.current = anime ? k.current + (c - k.current) * Math.min(1, dt * 4) : c;
    if (!ref.current) return;
    ref.current.position.set(0, k.current * h * 0.55, -k.current * p * 0.75);
    ref.current.rotation.x = -k.current * 1.15;
  });
  const e = 0.003;
  return (
    <group ref={ref}>
      <mesh position={[0, h, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[l, e, p]} />
      </mesh>
      {[
        [0, p / 2, l, e],
        [0, -p / 2, l, e],
        [l / 2, 0, e, p],
        [-l / 2, 0, e, p],
      ].map(([x, z, a, b], i) => (
        <mesh key={i} position={[x, h / 2, z]} material={mat} castShadow receiveShadow>
          <boxGeometry args={[a, h, b]} />
        </mesh>
      ))}
      <mesh position={[0, h + e * 0.6, 0]} material={ruban}>
        <boxGeometry args={[l * 1.002, e * 0.3, Math.min(0.03, p * 0.22)]} />
      </mesh>
    </group>
  );
}

/** Étagères du réfrigérateur : quatre places pour les boîtes. */
export const PLACES_FRIGO = [
  [-0.09, 0.27, 0.02],
  [0.09, 0.27, 0.02],
  [-0.09, 0.09, 0.02],
  [0.09, 0.09, 0.02],
];
/** Petit réfrigérateur de table à porte vitrée, éclairé : seule la température y change. */
export function Refrigerateur({ actif = false, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.5, teinte: '#dff1fb' });
  const blanc = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f3f5f6', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }), []);
  const dedans = useMemo(() => new THREE.MeshStandardMaterial({ color: '#eef6fb', roughness: 0.5, emissive: '#cfe8ff', emissiveIntensity: 0.28 }), []);
  const L = 0.42;
  const H = 0.48;
  const P = 0.3;
  const e = 0.024;
  return (
    <group {...props}>
      {/* caisse */}
      {[
        [[0, e / 2 + 0.02, 0], [L, e, P]],
        [[0, H - 0.03, 0], [L, 0.06, P]],
        [[-L / 2 + e / 2, H / 2, 0], [e, H - 0.04, P]],
        [[L / 2 - e / 2, H / 2, 0], [e, H - 0.04, P]],
      ].map(([pos, dim], i) => (
        <mesh key={i} position={pos} material={blanc} castShadow receiveShadow>
          <boxGeometry args={dim} />
        </mesh>
      ))}
      <mesh position={[0, H / 2, -P / 2 + e / 2]} material={dedans} receiveShadow>
        <boxGeometry args={[L - e * 2, H - 0.06, e]} />
      </mesh>
      {[0.08, 0.26].map((y) => (
        <group key={y} position={[0, y, 0.005]}>
          {Array.from({ length: 13 }, (_, i) => (
            <mesh key={i} position={[(i / 12 - 0.5) * (L - 0.07), 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0016, 0.0016, P - 0.05, 6]} />
              <meshStandardMaterial color="#c9d2d8" metalness={0.8} roughness={0.25} />
            </mesh>
          ))}
          <mesh position={[0, 0, P / 2 - 0.03]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.0025, 0.0025, L - 0.05, 8]} />
            <meshStandardMaterial color="#c9d2d8" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      ))}
      {/* porte vitrée et poignée */}
      <mesh position={[0, H / 2 - 0.015, P / 2 + 0.004]} material={verre} renderOrder={7}>
        <boxGeometry args={[L - 0.02, H - 0.09, 0.006]} />
      </mesh>
      {[
        [0, 0.04, L, 0.018],
        [0, H - 0.07, L, 0.018],
        [-L / 2 + 0.009, H / 2 - 0.015, 0.018, H - 0.09],
        [L / 2 - 0.009, H / 2 - 0.015, 0.018, H - 0.09],
      ].map(([x, y, a, b], i) => (
        <mesh key={i} position={[x, y, P / 2 + 0.006]} material={blanc} castShadow>
          <boxGeometry args={[a, b, 0.014]} />
        </mesh>
      ))}
      <mesh position={[L / 2 - 0.012, H / 2, P / 2 + 0.03]} castShadow>
        <boxGeometry args={[0.012, 0.13, 0.014]} />
        <meshStandardMaterial color="#8f9aa3" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* afficheur */}
      <mesh position={[-0.11, H - 0.03, P / 2 + 0.001]}>
        <planeGeometry args={[0.08, 0.03]} />
        <meshBasicMaterial map={useAfficheur('5 °C')} toneMapped={false} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(L / 2 - 0.04) * s, 0.01, 0]}>
          <cylinderGeometry args={[0.014, 0.016, 0.02, 12]} />
          <meshStandardMaterial color="#23282d" />
        </mesh>
      ))}
      <pointLight position={[0, H - 0.08, 0.05]} intensity={actif ? 0.1 : 0.05} distance={0.6} color="#dff0ff" />
    </group>
  );
}
function useAfficheur(texte) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 60;
    const g = c.getContext('2d');
    g.fillStyle = '#06121c';
    g.fillRect(0, 0, 160, 60);
    g.fillStyle = '#69d6ff';
    g.font = 'bold 40px ui-monospace, monospace';
    g.textAlign = 'center';
    g.fillText(texte, 80, 44);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [texte]);
}

// ——— Bac à vitre ————————————————————————————————————————————————————————————————————————————

/** Dimensions intérieures du bac : largeur, hauteur de terre, profondeur (m). */
export const BAC = { l: 0.34, h: 0.34, p: 0.13 };
const Z_TERRE = BAC.p / 2 - 0.014;
const PROF_SEMIS = 0.03;

const TERRES = {
  sable: { t: 'sable', sec: '#fff2dc', humide: '#cdb48c' },
  terre: { t: 'savane', sec: '#b99a7c', humide: '#7d6a58' },
  terreau: { t: 'terreau', sec: '#c0a58c', humide: '#8b7868' },
};

/** Règle graduée collée à la vitre (0 en haut, cm vers le bas) ou dressée (0 en bas). */
function useRegle(cm, versLeBas) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = cm * 20;
    const g = c.getContext('2d');
    g.fillStyle = versLeBas ? '#f8f8f4' : '#ecd9a8';
    g.fillRect(0, 0, 96, c.height);
    g.fillStyle = '#1b2433';
    for (let i = 0; i <= cm; i++) {
      const y = versLeBas ? i * 20 : c.height - i * 20;
      g.fillRect(0, y - 1, i % 5 ? 22 : i % 10 ? 36 : 46, i % 5 ? 2 : 4);
      if (i % 5 === 0 && i > 0 && i < cm) {
        g.font = 'bold 26px sans-serif';
        g.fillText(String(i), 50, y + 9);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [cm, versLeBas]);
}

/** Règle en bois dressée derrière la plante (cm). */
function Regle({ cm = 60, ...props }) {
  const map = useRegle(cm, false);
  return (
    <mesh {...props} position-y={cm / 200} castShadow>
      <boxGeometry args={[0.03, cm / 100, 0.004]} />
      <meshStandardMaterial map={map} roughness={0.6} />
    </mesh>
  );
}

/** Bac en bois à face vitrée. Origine : surface de la terre, au milieu de la vitre. */
export function BacVitre({ bac, etat, jour, n = 1, leve = false, choisi = false }) {
  const T = TERRES[bac.substrat];
  const sec = bac.arrosage === 'aucun';
  const noye = bac.arrosage === 'exces';
  const verre = useVerre({ opacite: 0.06, bord: 0.4 });
  const terre = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ ...repeter(sol(T.t), 1, 1), color: sec ? T.sec : T.humide });
    if (noye) {
      m.roughness = 0.4;
      m.roughnessMap = null;
      m.color.multiplyScalar(0.8);
    }
    return m;
  }, [T, sec, noye]);
  const gravier = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('basalte'), 1, 1), color: noye ? '#9fc0cf' : '#d9d2c6' }), [noye]);
  const cadre = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 1.2, 0.25), color: '#ffe3bd', roughness: 0.75 }), []);
  const eau = useMemo(() => materiauLiquide('#8fb7c4', 0.5), []);
  // Face de terre derrière la vitre, surface du sol un peu bosselée.
  const { face, dessus, fond } = useMemo(() => {
    const f = new THREE.PlaneGeometry(BAC.l, BAC.h - 0.035, 60, 48);
    const uv = f.attributes.uv;
    const p = f.attributes.position;
    for (let i = 0; i < p.count; i++) {
      p.setZ(i, 0.0016 * fbm2(p.getX(i) * 70 + n, p.getY(i) * 70, { octaves: 3 }));
      uv.setXY(i, p.getX(i) * 4.5 + n * 0.3, p.getY(i) * 4.5);
    }
    f.computeVertexNormals();
    const d = new THREE.PlaneGeometry(BAC.l, BAC.p - 0.014, 48, 20);
    d.rotateX(-Math.PI / 2);
    const q = d.attributes.position;
    const v = d.attributes.uv;
    for (let i = 0; i < q.count; i++) {
      const bord = lisse(0.42, 0.5, Math.abs(q.getZ(i) / (BAC.p - 0.014)));
      q.setY(i, (0.004 * fbm2(q.getX(i) * 40 + n, q.getZ(i) * 40, { octaves: 3 }) + 0.0015) * (1 - bord));
      v.setXY(i, q.getX(i) * 4.5 + n * 0.3, q.getZ(i) * 4.5);
    }
    d.computeVertexNormals();
    const g = new THREE.PlaneGeometry(BAC.l, 0.035);
    const w = g.attributes.uv;
    for (let i = 0; i < w.count; i++) w.setXY(i, w.getX(i) * 2.6, w.getY(i) * 0.28);
    return { face: f, dessus: d, fond: g };
  }, [n]);
  const regle = useRegle(30, true);
  const demi = BAC.l / 2 - 0.024;
  const construire = (p, j) => {
    const e = etat(j);
    const ou = new THREE.Vector3(0.012, 0, Z_TERRE + 0.0034);
    if (bac.depart === 'bouture') {
      ou.z -= 0.0035;
      manioc(p, j, { ...e, pourrie: noye && e.fane > 0, sechee: sec }, { n: n + 2, ou, demiLargeur: demi });
    } else if (sec || (noye && j > 0) || j < 2) graine(p, new THREE.Matrix4().compose(ou.clone().add(new THREE.Vector3(0, -PROF_SEMIS, 0.0008)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.8)), new THREE.Vector3(1, 1, 1)), { gonfle: sec ? 0 : lisse(0.1, 1.5, j), bouilli: e.morte, seg: 20 });
    else niebe(p, j, e, { n: n + 2, prof: PROF_SEMIS, ou, demiLargeur: demi, seg: 20 });
  };
  const h = BAC.h;
  return (
    <group>
      <group position={[0, 0, 0]}>
        <mesh geometry={face} material={terre} position={[0, -(h - 0.035) / 2, Z_TERRE]} receiveShadow />
        <mesh geometry={dessus} material={terre} position={[0, 0, -0.007]} receiveShadow />
        <mesh geometry={fond} material={gravier} position={[0, -h + 0.0175, Z_TERRE]} />
        {/* cadre en bois */}
        {[
          [[0, -h - 0.009, 0], [BAC.l + 0.036, 0.018, BAC.p + 0.03]],
          [[-BAC.l / 2 - 0.009, -h / 2 + 0.012, 0], [0.018, h + 0.03, BAC.p + 0.008]],
          [[BAC.l / 2 + 0.009, -h / 2 + 0.012, 0], [0.018, h + 0.03, BAC.p + 0.008]],
          [[0, -h / 2 + 0.012, -BAC.p / 2 - 0.002], [BAC.l, h + 0.03, 0.012]],
          [[0, -h + 0.004, BAC.p / 2 + 0.003], [BAC.l, 0.014, 0.012]],
        ].map(([pos, dim], i) => (
          <mesh key={i} position={pos} material={cadre} castShadow receiveShadow>
            <boxGeometry args={dim} />
          </mesh>
        ))}
        <mesh position={[0, -h / 2 + 0.008, BAC.p / 2]} material={verre} renderOrder={6} raycast={() => null}>
          <boxGeometry args={[BAC.l, h + 0.02, 0.004]} />
        </mesh>
        {/* règle de profondeur collée à gauche de la vitre */}
        <mesh position={[-BAC.l / 2 + 0.011, -0.15, BAC.p / 2 + 0.0026]} renderOrder={7}>
          <planeGeometry args={[0.02, 0.3]} />
          <meshStandardMaterial map={regle} roughness={0.5} />
        </mesh>
        {noye && (
          <mesh position={[0, 0.006, -0.002]} material={eau} renderOrder={4}>
            <boxGeometry args={[BAC.l - 0.002, 0.012, BAC.p - 0.006]} />
          </mesh>
        )}
        <Regle cm={60} position={[-0.1, 0, -BAC.p / 2 + 0.02]} />
      </group>
      <Vivante construire={construire} jour={jour} pas={0.2} cle={`${bac.depart}${bac.substrat}${bac.arrosage}${bac.eclairement}${n}`} />
      {bac.eclairement === 'ombre' && <FiletOmbre />}
      {bac.eclairement === 'obscurite' && (
        <group position={[0, 0.014, 0]}>
          <Carton l={BAC.l + 0.034} h={0.36} p={BAC.p + 0.02} leve={leve || choisi} />
        </group>
      )}
    </group>
  );
}

/** Filet d'ombrage sur quatre piquets fins, au-dessus du bac. */
function FiletOmbre() {
  const filet = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(filetOmbrage(), 1.2, 0.8), transparent: true, side: THREE.DoubleSide, roughness: 0.85, depthWrite: false }), []);
  const x = BAC.l / 2 + 0.008;
  const z = BAC.p / 2 - 0.004;
  return (
    <group>
      {[[-x, -z], [x, -z], [-x, z], [x, z]].map(([a, b], i) => (
        <mesh key={i} position={[a, 0.32, b]} castShadow>
          <cylinderGeometry args={[0.004, 0.005, 0.64, 8]} />
          <meshStandardMaterial color="#8d7454" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.64, 0]} rotation={[-Math.PI / 2, 0, 0]} material={filet} castShadow>
        <planeGeometry args={[BAC.l + 0.1, BAC.p + 0.14]} />
      </mesh>
    </group>
  );
}

// ——— Graine géante ouverte (× 12) ———————————————————————————————————————————————————————————

const IVOIRE = new THREE.Color('#e6cd8e');
/** Demi-graine à plat : contour en rein, ventre dessous, face interne creusée. */
function geoCotyledon(miroir) {
  const g = new THREE.SphereGeometry(1, 72, 48);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const creux = Math.exp(-((x / 0.4) ** 2)) * lisse(0.3, 1, z) * 0.2;
    const X = x * 0.054;
    const Z = z * 0.039 * (1 - creux);
    // Empreinte de la plantule le long du bord et vers le milieu.
    const emp = Math.exp(-(((z - 0.62 + 0.25 * x * x) / 0.14) ** 2)) * lisse(-0.45, -0.2, x) * lisse(0.75, 0.55, x) + 0.8 * Math.exp(-(((x + 0.38) / 0.2) ** 2) - ((z - 0.3) / 0.25) ** 2);
    const r = Math.hypot(x, z);
    const Y = y < 0 ? y * 0.027 : -0.0012 * lisse(0.95, 0.4, r) - 0.0032 * emp * lisse(1, 0.85, r);
    p.setXYZ(i, X, Y, miroir ? -Z : Z);
    const n = 1 + 0.05 * perlin3(x * 6, y * 6, z * 6 + (miroir ? 9 : 0));
    c.copy(IVOIRE).multiplyScalar(n * (y >= 0 ? 1.0 - 0.3 * emp : 0.9));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (miroir) {
    const id = g.index.array;
    for (let i = 0; i < id.length; i += 3) [id[i], id[i + 1]] = [id[i + 1], id[i]];
  }
  g.computeVertexNormals();
  return g;
}
/** Tégument : coque vide, brun clair, œil noir et hile. */
function geoTegument() {
  const g = new THREE.SphereGeometry(1, 72, 40, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const bord = lisse(-0.1, 0.25, y);
    const creux = Math.exp(-((x / 0.4) ** 2)) * lisse(0.3, 1, z) * 0.2;
    const pli = 1 + 0.07 * bord * Math.sin(Math.atan2(z, x) * 7 + 1) + 0.02 * perlin3(x * 5, y * 5, z * 5);
    p.setXYZ(i, x * 0.0565 * pli, y * 0.029 + bord * 0.004 * Math.sin(Math.atan2(z, x) * 5), z * 0.041 * pli * (1 - creux));
    const o = Math.hypot((x - 0.05) / 0.42, (y + 0.25) / 0.42);
    c.set('#d9c08c').multiplyScalar(1 + 0.08 * perlin3(x * 9, y * 9, z * 9));
    if (z > 0) {
      c.lerp(new THREE.Color('#1b1310'), lisse(1, 0.8, o));
      c.lerp(new THREE.Color('#f6efdc'), lisse(0.42, 0.34, Math.hypot((x - 0.05) / 0.62, (y + 0.25) / 0.3)));
    }
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
/** Plantule : radicule pointue, tigelle, deux petites feuilles plissées (gemmule). */
function geosPlantule() {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tubeP = tubeRayon;
  const rad = tubeP([V(0.008, 0.0035, 0.0285), V(0.018, 0.0035, 0.0275), V(0.029, 0.003, 0.0235), V(0.0385, 0.0022, 0.0165)], (t) => 0.0048 * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.4))) * (1 - 0.25 * t) + 0.0002);
  const tig = tubeP([V(-0.0165, 0.0032, 0.0165), V(-0.012, 0.0036, 0.0225), V(-0.003, 0.0037, 0.0272), V(0.0085, 0.0035, 0.0285)], (t) => 0.0034 + 0.0013 * t);
  const p = pates();
  const base = V(-0.0165, 0.0036, 0.0165);
  const limbe = (az, y, L) => {
    const m = new THREE.Matrix4().makeRotationY(az).setPosition(base.x, base.y + y, base.z);
    p.limbes.lame(m, { L, l: L * 0.62, w: (v) => Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, v * 0.96 + 0.03), 0.7)), 0.75), chute: 0.35, pli: 0.5, onde: 0.05, segL: 16, segW: 10 }, (u, v) => {
      const n = Math.abs(u) < 0.08 || Math.abs(((v * 7 + Math.abs(u) * 1.6) % 1) - 0.5) < 0.09 ? 1 : 0;
      const a = new THREE.Color('#bccb6c').lerp(new THREE.Color('#86a83e'), v);
      if (n) a.multiplyScalar(0.86);
      return [a.r, a.g, a.b];
    });
  };
  limbe(-2.35, 0.0012, 0.021);
  limbe(-2.75, 0.0026, 0.018);
  return { radicule: rad, tigelle: tig, gemmule: p.limbes.geo() };
}
function tubeRayon(pts, r) {
  const c = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(c, 40, 1, 20, false);
  const p = g.attributes.position;
  const q = new THREE.Vector3();
  for (let i = 0; i <= 40; i++) {
    c.getPointAt(i / 40, q);
    for (let j = 0; j <= 20; j++) {
      const k = i * 21 + j;
      const R = r(i / 40);
      p.setXYZ(k, q.x + (p.getX(k) - q.x) * R, q.y + (p.getY(k) - q.y) * R, q.z + (p.getZ(k) - q.z) * R);
    }
  }
  g.computeVertexNormals();
  return g;
}

/** Points d'accroche des étiquettes de la graine géante. */
export const ANCRES_GRAINE = { tegument: [0.0, 0.012, -0.078], cotyledons: [-0.062, 0.012, 0.012], radicule: [0.078, 0.012, 0.012], tigelle: [0.044, 0.016, 0.022], gemmule: [0.012, 0.018, -0.006] };
/**
 * Graine géante : deux cotylédons côte à côte, la plantule sur celui de droite, le tégument
 * derrière. `Partie` enveloppe chaque partie (rendue par la scène pour la toucher).
 */
export function GraineGeante({ choisie = null, Partie }) {
  const g = useMemo(() => ({ gauche: geoCotyledon(true), droite: geoCotyledon(false), tegument: geoTegument(), ...geosPlantule() }), []);
  const m = useMemo(() => {
    const f = (o) => new THREE.MeshPhysicalMaterial({ roughness: 0.5, sheen: 0.25, clearcoat: 0.25, clearcoatRoughness: 0.5, side: THREE.DoubleSide, ...o });
    return { tegument: f({ vertexColors: true, roughness: 0.6 }), cotyledons: f({ vertexColors: true }), radicule: f({ color: '#f7ecd0' }), tigelle: f({ color: '#dfe0a0' }), gemmule: f({ vertexColors: true }) };
  }, []);
  useEffect(() => {
    for (const [k, x] of Object.entries(m)) {
      x.emissive.set(choisie === k ? '#2a6cff' : '#000000');
      x.emissiveIntensity = choisie === k ? 0.55 : 0;
    }
  }, [choisie, m]);
  useFrame(({ invalidate }) => {
    if (!choisie || !m[choisie]) return;
    m[choisie].emissiveIntensity = 0.4 + 0.2 * Math.sin(TEMPS.value * 4);
    invalidate();
  });
  return (
    <group position={[0, 0.029, 0]}>
      <Partie id="tegument">
        <mesh geometry={g.tegument} material={m.tegument} position={[0.0, 0.006, -0.076]} rotation={[-0.42, 0.12, 0.06]} castShadow receiveShadow />
      </Partie>
      <Partie id="cotyledons">
        <mesh geometry={g.gauche} material={m.cotyledons} position={[-0.062, 0, 0.012]} rotation={[0, 0.25, 0]} castShadow receiveShadow />
        <mesh geometry={g.droite} material={m.cotyledons} position={[0.05, 0, 0]} rotation={[0, -0.12, 0]} castShadow receiveShadow />
      </Partie>
      <group position={[0.05, 0, 0]} rotation={[0, -0.12, 0]}>
        {['radicule', 'tigelle', 'gemmule'].map((k) => (
          <Partie id={k} key={k}>
            <mesh geometry={g[k]} material={m[k]} castShadow receiveShadow />
          </Partie>
        ))}
      </group>
    </group>
  );
}

// ——— Table, décor ———————————————————————————————————————————————————————————————————————————

/** Table de jardin en planches : dessus à y = 0. */
export function TableJardin({ l = 2.5, p = 0.95, h = 0.78 }) {
  const planche = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 2.4, 0.25), color: '#f0e2cc', roughness: 0.8 }), []);
  const pied = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 0.3, 1.2), roughness: 0.85 }), []);
  const nb = 7;
  return (
    <group>
      {Array.from({ length: nb }, (_, i) => (
        <mesh key={i} position={[0, -0.014, ((i + 0.5) / nb - 0.5) * p]} material={planche} castShadow receiveShadow>
          <boxGeometry args={[l, 0.028, p / nb - 0.004]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * (l / 2 - 0.18), 0, 0]}>
          <mesh position={[0, -0.055, 0]} material={pied} castShadow>
            <boxGeometry args={[0.06, 0.05, p - 0.08]} />
          </mesh>
          {[-1, 1].map((q) => (
            <mesh key={q} position={[0, -h / 2 - 0.02, q * (p / 2 - 0.1)]} material={pied} castShadow>
              <boxGeometry args={[0.06, h - 0.04, 0.06]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/** Trois pieds mères de manioc plantés en pleine terre. */
export function PiedsManioc({ places }) {
  const geos = useMemo(() => places.map((_, i) => maniocAdulte(i + 1)), [places]);
  const m = materiaux();
  return places.map(([x, z, r = 0], i) => (
    <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}>
      <mesh geometry={geos[i].corps} material={m.corps} castShadow />
      <mesh geometry={geos[i].limbes} material={m.limbes} castShadow receiveShadow />
    </group>
  ));
}

/** Verre d'eau où trempent des graines. */
export function VerreGraines(props) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const eau = useMemo(() => materiauLiquide('#cfe8f2', 0.4), []);
  const geo = useMemo(() => {
    const p = pates();
    const r = alea(12);
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.02;
      graine(p, new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a) * d, 0.006 + Math.floor(i / 9) * 0.006, Math.sin(a) * d), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(1, 1, 1)), { gonfle: 1, seg: 10 });
    }
    return p.corps.geo();
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={materiaux().corps} castShadow />
      <mesh position={[0, 0.03, 0]} material={eau} renderOrder={4}>
        <cylinderGeometry args={[0.029, 0.026, 0.056, 32]} />
      </mesh>
      <mesh position={[0, 0.045, 0]} material={verre} renderOrder={6}>
        <cylinderGeometry args={[0.033, 0.028, 0.09, 40, 1, true]} />
      </mesh>
    </group>
  );
}
