'use client';
// Animaux de l'atelier reproduction (SVT 5e, L6), tous sculptés dans la bibliothèque SVT : coq et
// poule, taureau et vache, veau, fœtus, embryons, poussin, criquets et leurs larves.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { materiauVerre, retoucher } from '../svt3d/anatomie';
import { useAnimal } from '../svt3d/animaux-legers';
import { Ossature } from '../svt3d/ossature';
import { attribuerReflet, materiauPlumage } from '../svt3d/peaux';
import { ANCRE_OEIL, OS_FOETUS, OS_VEAU, VEAU_J } from '../svt3d/sculpture/bovin-jeune';
import { lierOs, useSculpture } from '../svt3d/sculpture/charger';
import { EMBRYON10_J, OS_OISEAU, POUSSIN_J, REPLIE_J } from '../svt3d/sculpture/oiseau-jeune';
import { vacheSculptee } from '../regimes/animaux';

/** Vache ou taureau. `verre` : peau transparente (l'utérus se voit dedans). */
export function Bovin({ sexe = 'femelle', verre = false, phase = 0, onModele, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useAnimal(sexe === 'male' ? 'taureau' : 'vache');
  const m = useMemo(() => (donnees ? vacheSculptee(donnees) : null), [donnees]);
  const peau = useMemo(() => materiauVerre('#7fa6e8', { force: 0.62, fond: 0.05 }), []);
  useEffect(() => () => peau.dispose(), [peau]);
  useEffect(() => {
    if (!m) return;
    for (const { mesh, materiau } of m.peaux) {
      mesh.material = verre ? peau : materiau;
      mesh.castShadow = !verre;
      mesh.renderOrder = verre ? 6 : 0;
    }
    for (const o of [...m.habits, ...m.yeux]) o.visible = !verre;
    onModele?.(m);
  }, [m, verre, peau, onModele]);
  useFrame(() => {
    if (!m || !anime) return;
    const t = TEMPS.value + phase;
    const q = Math.sin(t * 1.1) + 0.5 * Math.sin(t * 2.7);
    m.os.q1.rotation.x = q * 0.16;
    m.os.q2.rotation.x = q * 0.2;
    m.os.cou.rotation.z = Math.sin(t * 0.7) * 0.02;
    m.os.cou.rotation.y = Math.sin(t * 0.43) * 0.05;
    m.habits.forEach((h) => {
      if (h.userData.oreille) h.rotation.x = Math.max(0, Math.sin(t * 0.9 + h.userData.oreille)) ** 14 * 0.35 * Math.sin(t * 24);
    });
  });
  return <group {...props}>{m && <primitive object={m.groupe} />}</group>;
}

const REGLAGE = {
  veau: { os: OS_VEAU, motif: 'poils', echelle: 5, sheen: 0.4, oeil: ANCRE_OEIL(VEAU_J), rayon: 0.0135 },
  'foetus-veau': { os: OS_FOETUS, motif: 'peau', echelle: 9, chair: true },
  poussin: { os: OS_OISEAU(POUSSIN_J), motif: 'poils', echelle: 34, sheen: 0.9, oeil: (z) => [0.0357, 0.0833, 0.0133 * z], rayon: 0.0022 },
  'poussin-replie': { os: OS_OISEAU(REPLIE_J), motif: 'poils', echelle: 44, sheen: 0.5 },
  'embryon-poulet': { os: OS_OISEAU(EMBRYON10_J), motif: 'peau', echelle: 110, chair: true },
  embryon: { os: { corps: [0, 0, 0] }, motif: 'peau', echelle: 260, chair: true },
};
const prets = new Map();
function preparer(nom, donnees) {
  if (!prets.has(donnees)) {
    const noms = Object.keys(REGLAGE[nom].os);
    prets.set(donnees, attribuerReflet(lierOs(donnees, (n) => noms.indexOf(n) + 1)));
  }
  return prets.get(donnees);
}
/** Lumière qui traverse les chairs fines d'un embryon : bords rosés et lumineux. */
const chair = (m, uPoils) =>
  retoucher(m, 'chair', (s) => {
    s.uniforms.uPoils = uPoils;
    s.fragmentShader = `uniform float uPoils;\n${s.fragmentShader}`
      .replace('#include <opaque_fragment>', 'float brC = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.8);\noutgoingLight += vec3(0.62, 0.2, 0.14) * brC * 0.55 * (1.0 - uPoils);\n#include <opaque_fragment>')
      .replace('#include <roughnessmap_fragment>', 'float lumC = dot(diffuseColor.rgb, vec3(0.33));\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.66, 0.4, 0.2) * (0.35 + lumC * 1.25), uPoils);\n#include <roughnessmap_fragment>');
  });

/**
 * Jeune animal sculpté (veau, foetus-veau, poussin, poussin-replie, embryon-poulet, embryon).
 * `poils` : 0 peau nue, 1 pelage (fœtus) ; `vif` : petits mouvements ; `tete` : inclinaison ajoutée.
 */
export function Jeune({ nom, poils = 0, vif = 1, tete = 0, teinte = null, onModele, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useSculpture(nom);
  const reg = REGLAGE[nom];
  const m = useMemo(() => {
    if (!donnees) return null;
    const oss = new Ossature();
    oss.os('racine', null, [0, 0, 0]);
    let p = 'racine';
    for (const [n, q] of Object.entries(reg.os)) {
      oss.os(n, p, q);
      p = n;
    }
    oss.finir();
    const uPoils = { value: 0 };
    let mat = materiauPlumage({ motif: reg.motif, echelle: reg.echelle, force: reg.chair ? 0.14 : 0.3, bosse: reg.chair ? 0.12 : 0.4, roughness: reg.chair ? 0.42 : 0.85, clearcoat: reg.chair ? 0.55 : 0, clearcoatRoughness: 0.35, sheen: reg.sheen ?? 0.1, sheenRoughness: 0.45, sheenColor: new THREE.Color(nom.startsWith('poussin') ? '#ffcf3c' : '#fff0c8') });
    if (reg.chair) mat = chair(mat, uPoils);
    const peau = oss.peau(preparer(nom, donnees), mat);
    const groupe = new THREE.Group();
    groupe.add(oss.liste[0], peau);
    if (reg.oeil) {
      const o = new THREE.MeshPhysicalMaterial({ color: '#120b07', roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 });
      for (const s of [1, -1]) {
        const y = new THREE.Mesh(new THREE.SphereGeometry(reg.rayon, 18, 14), o);
        const q = reg.oeil(s);
        const t = oss.abs.tete;
        y.position.set(q[0] - t[0], q[1] - t[1], q[2]);
        oss.par.tete.add(y);
      }
    }
    return { groupe, oss, os: oss.par, mat, uPoils };
  }, [donnees, nom, reg]);
  useEffect(() => {
    if (!m) return undefined;
    onModele?.(m);
    return () => m.mat.dispose();
  }, [m, onModele]);
  useEffect(() => {
    if (!m) return;
    m.uPoils.value = poils;
    m.mat.color.set(teinte ?? '#ffffff');
  }, [m, poils, teinte]);
  const graine = useRef(Math.random() * 9);
  useFrame(() => {
    if (!m) return;
    const t = (anime ? TEMPS.value : 0) + graine.current;
    const { cou, tete: te, corps } = m.os;
    if (!te) return;
    const a = reg.chair || nom === 'poussin-replie' ? 0.035 : 0.12;
    const saut = nom === 'poussin' ? Math.round(Math.sin(t * 0.9) * 2) / 2 : Math.sin(t * 0.6);
    te.rotation.set(0, nom.includes('replie') || reg.chair ? 0 : saut * a * 2.4 * vif, Math.sin(t * 1.3) * a * vif + tete);
    cou.rotation.z = Math.sin(t * 0.8) * a * 0.6 * vif + tete * 0.7;
    corps.scale.setScalar(1 + Math.sin(t * 2.1) * 0.006 * vif);
  });
  return <group {...props}>{m && <primitive object={m.groupe} />}</group>;
}
