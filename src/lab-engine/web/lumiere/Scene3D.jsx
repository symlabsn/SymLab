'use client';
// Salle obscure : objets sur un plateau, trajet de la lumière vers l'œil, récepteurs devant une lampe.
import { useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { OBJETS, PLAFOND_LX, objetDe, recepteurDe } from '@/lab-engine/models/lumiere/modele';
import { Etiquette, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { bois, enduit, repeter } from '../svt3d/textures';
import Fleches from '../commun/Fleches';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { ChambreNoire, Faisceau, Projecteur } from '../optique/Penombre';
import { Oeil3D } from '../optique/Oeil3D';
import { Ballon, LUEURS, ObjetLumiere, Torche } from './Objets';
import { Afficheur, Recepteur } from './Recepteurs';

// ——— Poste 1 : la chambre noire ————————————————————————————————————————————————————————————
const PLATEAU = [0.25, 0, 0.75];
const RANG = OBJETS.map((o, i) => [o, [-2.55 + (i % 5) * 1.42, i < 5 ? 0.16 : 1.62, -2.55]]);
function Etagere({ m, actions }) {
  const tex = useMemo(() => repeter(bois('fonce'), 4, 0.4), []);
  return (
    <group>
      {[0.08, 1.54, 3.0].map((y) => (
        <mesh key={y} position={[0.29, y, -2.6]} castShadow receiveShadow>
          <boxGeometry args={[7.5, 0.1, 1.05]} />
          <meshStandardMaterial {...tex} />
        </mesh>
      ))}
      {[-3.46, 4.04].map((x) => (
        <mesh key={x} position={[x, 1.5, -2.6]} castShadow>
          <boxGeometry args={[0.1, 3.1, 1.05]} />
          <meshStandardMaterial {...tex} />
        </mesh>
      ))}
      {RANG.map(([o, p]) => (
        <Interactif key={o.id} nom={o.nom} position={p} rayon={0.62} hauteurNom={1.2} halo={false} onSelect={() => actions.objet(o.id)}>
          <mesh visible={false} position={[0, 0.6, 0.1]}>
            <boxGeometry args={[1.2, 1.2, 1]} />
          </mesh>
          {m.objet !== o.id && (
            <group scale={0.82}>
              <ObjetLumiere id={o.id} />
            </group>
          )}
          {m.classement[o.id] && (
            <mesh position={[0, -0.09, 0.54]}>
              <planeGeometry args={[0.9, 0.085]} />
              <meshStandardMaterial color={{ naturelle: '#2b9a56', artificielle: '#e0a21c', secondaire: '#3f78d8' }[m.classement[o.id]]} roughness={0.6} />
            </mesh>
          )}
        </Interactif>
      ))}
    </group>
  );
}
function Noir({ m, r, actions, sel }) {
  const o = objetDe(m.objet);
  return (
    <>
      <Etagere m={m} actions={actions} />
      <Interactif nom={o ? o.nom : 'Plateau d’observation'} position={PLATEAU} rayon={1.15} hauteurNom={1.9} actif={sel === 'etagere-objets'} onSelect={() => actions.voir('etagere-objets')}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.98, 1.04, 0.14, 64]} />
          <meshStandardMaterial color="#e6e2d8" roughness={0.7} />
        </mesh>
        {o && (
          <group key={o.id} position={[0, 0.14, 0]} scale={1.12}>
            <ObjetLumiere id={o.id} allume={m.allume} enScene />
          </group>
        )}
      </Interactif>
      {o && !r.visible && <Etiquette position={[PLATEAU[0], 1, PLATEAU[2]]}>Noir complet : on ne voit pas l’objet</Etiquette>}
    </>
  );
}

// ——— Poste 2 : de la source à l'œil ————————————————————————————————————————————————————————
const T = [-2.55, 1.5, 1];
const B = [0.05, 1.25, 0.1];
const O = [2.75, 1.25, -0.35];
const W = [1.0, 1.95, -2.62];
const V = (p) => new THREE.Vector3(...p);
const vers = (a, b, d) => V(a).add(V(b).sub(V(a)).setLength(d)).toArray();
const angleY = (a, b) => Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
const pente = (a, b) => Math.atan2(b[1] - a[1], Math.hypot(b[0] - a[0], b[2] - a[2]));
const ligne = (...p) => {
  const c = new THREE.CurvePath();
  for (let i = 0; i + 1 < p.length; i++) c.add(new THREE.LineCurve3(V(p[i]), V(p[i + 1])));
  return c;
};
const BORD = (a, r) => vers(B, a, r);
const RAYONS = {
  aller: ligne(vers(T, B, 0.12), BORD(T, 0.5)),
  mur: ligne(vers(T, W, 0.12), W),
  murBalle: ligne(W, BORD(W, 0.5)),
  oeil: ligne(BORD(O, 0.52), vers(O, B, 0.66)),
  plafond: ligne([0.5, 4.4, 0.9], [0.15, 1.77, 0.2]),
  arret: ligne(vers(T, B, 0.12), V(T).lerp(V(B), 0.47).toArray()),
  bloque: ligne(BORD(O, 0.52), V(B).lerp(V(O), 0.5).toArray()),
};
function CartonNoir({ de, a, k }) {
  const p = V(de).lerp(V(a), k);
  return (
    <group position={[p.x, 0, p.z]} rotation={[0, angleY(de, a) + Math.PI / 2, 0]}>
      <mesh position={[0, 1.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 1.9, 0.035]} />
        <meshStandardMaterial color="#15171b" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.6, 0.4, 0.2]} />
        <meshStandardMaterial color="#8a5a34" roughness={0.7} />
      </mesh>
    </group>
  );
}
function PosteOeil({ m, r, actions, sel, parLOeil }) {
  const but = m.visee === 'mur' ? W : B;
  const mur = useMemo(() => repeter(enduit('#f3f2ec'), 1.4, 0.9), []);
  const allumee = m.visee !== 'eteinte';
  const directe = m.visee === 'balle' && m.carton !== 'avant';
  const eclairee = directe || m.visee === 'mur' || m.plafond;
  return (
    <>
      <Interactif nom="Mur blanc" position={[-0.2, 0, -2.8]} rayon={1.6} halo={false} hauteurNom={3.2} actif={sel === 'mur-blanc'} onSelect={() => actions.voir('mur-blanc')}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 3.1, 0.16]} />
          <meshStandardMaterial {...mur} normalScale={[0.25, 0.25]} />
        </mesh>
      </Interactif>
      <Interactif nom="Torche orientable" position={T} rayon={0.6} halo={false} hauteurNom={0.7} actif={sel === 'torche-bras'} onSelect={() => actions.toucherTorche()}>
        <group rotation={[0, angleY(T, but), pente(T, but), 'YXZ']}>
          <Torche allume={allumee} />
        </group>
        <mesh position={[-0.35, -0.86, 0.12]} material={inox()} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 1.2, 14]} />
        </mesh>
        <mesh position={[-0.35, -1.45, 0.12]} material={plastiqueNoir()} castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.46, 0.1, 36]} />
        </mesh>
      </Interactif>
      <Interactif nom="Balle jaune" position={[B[0], 0, B[2]]} rayon={0.7} hauteurNom={2.1} actif={sel === 'ballon-jaune'} onSelect={() => actions.voir('ballon-jaune')}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.1, 0.36, 0.8, 36]} />
          <meshStandardMaterial color="#5b6470" roughness={0.5} />
        </mesh>
        <Ballon r={0.47} y={B[1]} />
      </Interactif>
      <Interactif nom="Œil de l’observateur" position={O} rotation={[0, angleY(O, B) + Math.PI / 2, 0]} rayon={0.8} halo={false} hauteurNom={0.95} actif={sel === 'oeil-modele'} onSelect={() => actions.voir('oeil-modele')}>
        <Oeil3D pupille={r.vue ? (directe ? 3 : 4.6) : 7.4} />
      </Interactif>
      {m.carton !== 'aucun' && (
        <Interactif nom="Carton noir" onSelect={() => actions.toucherCarton()} halo={false}>
          {m.carton === 'avant' ? <CartonNoir de={T} a={B} k={0.52} /> : <CartonNoir de={B} a={O} k={0.56} />}
        </Interactif>
      )}
      {m.carton === 'aucun' && (
        <Interactif nom="Carton noir" position={[-1.1, 0, 2.7]} rayon={0.9} halo={false} hauteurNom={0.4} actif={sel === 'carton-noir'} onSelect={() => actions.toucherCarton()}>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0.2]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 1, 0.035]} />
            <meshStandardMaterial color="#15171b" roughness={0.95} />
          </mesh>
        </Interactif>
      )}
      {allumee && <Faisceau de={vers(T, but, 0.05)} vers={m.visee === 'balle' && m.carton === 'avant' ? V(T).lerp(V(B), 0.52).toArray() : but} r0={0.22} r1={m.visee === 'mur' ? 0.85 : m.carton === 'avant' ? 0.36 : 0.5} force={0.3} />}
      {m.trajets && !parLOeil && (
        <>
          {m.visee === 'balle' && <Fleches courbe={directe ? RAYONS.aller : RAYONS.arret} vitesse={1.5} pas={0.5} />}
          {m.visee === 'mur' && <Fleches courbe={RAYONS.mur} vitesse={1.5} pas={0.5} />}
          {m.visee === 'mur' && <Fleches courbe={RAYONS.murBalle} vitesse={1.5} pas={0.5} taille={0.7} couleur="#fff3c9" />}
          {m.plafond && <Fleches courbe={RAYONS.plafond} vitesse={1.5} pas={0.5} taille={0.7} couleur="#fff3c9" />}
          {eclairee && <Fleches courbe={m.carton === 'apres' ? RAYONS.bloque : RAYONS.oeil} vitesse={1.5} pas={0.5} taille={directe ? 0.95 : 0.65} couleur="#ffb01f" />}
        </>
      )}
    </>
  );
}

// ——— Poste 3 : récepteurs ————————————————————————————————————————————————————————————————————
const X0 = -2.75;
const PAR_CM = 0.052;
function Rail({ m, r, actions, sel }) {
  const x = X0 + 0.18 + m.d * PAR_CM;
  const L = 100 * PAR_CM;
  const regle = useToile(
    (g, l, h) => {
      g.fillStyle = '#f5e7bf';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16203a';
      g.textAlign = 'center';
      for (let c = 0; c <= 100; c += 5) {
        const X = (c / 100) * (l - 40) + 20;
        g.fillRect(X - 1.5, 0, 3, c % 10 ? h * 0.22 : h * 0.38);
        if (c % 10 === 0) {
          g.font = `800 ${h * 0.42}px system-ui`;
          g.fillText(String(c), X, h * 0.84);
        }
      }
    },
    'rail',
    1400,
    96,
  );
  return (
    <>
      <mesh position={[X0 + 0.18 + L / 2, 0.06, 0.35]} castShadow receiveShadow material={inox()}>
        <boxGeometry args={[L + 0.5, 0.1, 0.3]} />
      </mesh>
      <mesh position={[X0 + 0.18 + L / 2, 0.075, 0.72]} rotation={[-0.9, 0, 0]}>
        <planeGeometry args={[(L * 1400) / 1360, 0.3]} />
        <meshStandardMaterial map={regle} roughness={0.7} emissive="#ffffff" emissiveMap={regle} emissiveIntensity={0.12} />
      </mesh>
      <Interactif nom={`Lampe à ${m.d} cm`} position={[x, 0, 0.35]} rayon={0.55} hauteurNom={2.2} actif={sel === 'lampe-rail'} onSelect={() => actions.toucherLampe()}>
        <mesh position={[0, 0.17, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.34, 0.2, 0.46]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.7, 14]} />
        </mesh>
        <mesh position={[0, 0.96, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.11, 0.26, 28]} />
          <meshStandardMaterial color="#e8ebee" roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.27, 0]}>
          <sphereGeometry args={[0.24, 36, 24]} />
          {m.lampe ? <meshBasicMaterial color={[2.5, 2.25, 1.7]} toneMapped={false} /> : <meshPhysicalMaterial color="#eef0ec" roughness={0.35} clearcoat={0.4} />}
        </mesh>
      </Interactif>
      <Interactif nom={recepteurDe(m.recepteur).nom} position={[X0, 0, 0.35]} rayon={1} hauteurNom={2.4} actif={sel === 'recepteurs-quatre'} onSelect={() => actions.voir('recepteurs-quatre')}>
        <Recepteur key={m.recepteur} id={m.recepteur} v={r.v} />
      </Interactif>
      <Interactif nom="Luxmètre" position={[-0.6, 0, 1.85]} rayon={0.7} hauteurNom={0.75} actif={sel === 'luxmetre-ecran'} onSelect={() => actions.voir('luxmetre-ecran')}>
        <Afficheur texte={`${fr(r.E, 0)} lx`} sous="éclairement du récepteur" l={1.35} />
      </Interactif>
      <Interactif nom="Écran des relevés" position={[0.9, 0, -2.35]} rayon={1} halo={false} hauteurNom={2.5} actif={sel === 'luxmetre-ecran'} onSelect={() => actions.voir('luxmetre-ecran')}>
        <Ecran m={m} />
      </Interactif>
    </>
  );
}
const AXES = { panneau: [6, 1, 'I (mA)'], elodee: [40, 10, 'bulles par minute'], oeil: [8, 2, 'pupille (mm)'], lampadaire: [1, 1, 'allumé : 1 ; éteint : 0'] };
function Ecran({ m }) {
  const pts = m.notes.filter((n) => n.id === m.recepteur);
  const [yMax, pasY, titreY] = AXES[m.recepteur];
  const grand = m.recepteur === 'panneau' || m.recepteur === 'elodee' || m.recepteur === 'oeil';
  const plusGrand = Math.max(200, ...pts.map((p) => p.E));
  const xMax = [200, 500, 1000, 2000, 4200].find((x) => x >= plusGrand) ?? 4200;
  return (
    <Moniteur
      l={3.1}
      h={1.95}
      pied={0.3}
      cle={JSON.stringify([pts, m.recepteur])}
      dessiner={(g, l, h) =>
        dessinerGraphe(g, l, h, {
          axeX: { min: 0, max: xMax, pas: xMax === 4200 ? 1000 : xMax / 4 },
          axeY: { min: 0, max: m.recepteur === 'panneau' ? [0.4, 1, 2, 6.5].find((y) => y >= xMax * 0.0015) ?? 6.5 : yMax, pas: m.recepteur === 'panneau' ? ({ 200: 0.1, 500: 0.2, 1000: 0.5, 2000: 1 }[xMax] ?? 1) : pasY },
          titreX: 'éclairement E (lx)',
          titreY,
          series: [
            ...(m.recepteur === 'panneau' && pts.length > 2 ? [{ couleur: '#f5b942', l: 4, points: [[0, 0], [xMax, xMax * 0.0015]] }] : []),
            { couleur: grand ? '#6fe08c' : '#ffb84a', l: 0, ronds: 11, points: pts.map((p) => [p.E, p.v]) },
          ],
        })
      }
    />
  );
}

const CADRES = {
  noir: (a) => ({ position: [0.45, 3.6, Math.max(9.5, 8 / Math.min(1, a))], cible: [0.45, a < 1 ? 0.35 : 1.35, -0.6] }),
  oeil: (a) => ({ position: [0.75, 4.3, Math.max(9.2, 9.6 / Math.min(1, a))], cible: [0.4, a < 1 ? 0.1 : 1.2, -0.4] }),
  vue: () => ({ position: vers(O, B, 0.75), cible: B }),
  recepteurs: (a) => ({ position: [3.2, 4.4, a < 1 ? 10.4 / a : 7.6], cible: [-0.2, a < 1 ? -0.5 : 0.95, -0.35] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const parLOeil = m.poste === 'oeil' && !!extra.parLOeil;
  // Une seule lampe ponctuelle et un seul projecteur, réglés selon le poste.
  const lueur = m.poste === 'noir' && m.objet && (m.allume || !objetDe(m.objet).commande) ? LUEURS[m.objet] : null;
  const pt =
    m.poste === 'recepteurs'
      ? { p: [X0 + 0.18 + m.d * PAR_CM, 1.27, 0.35], c: '#ffe6bd', i: m.lampe ? 13 : 0 }
      : m.poste === 'oeil'
        ? { p: [W[0], W[1] + 0.2, W[2] + 1.1], c: '#fff2dc', i: m.visee === 'mur' ? 11 : 0 }
        : { p: [PLATEAU[0], lueur?.[2] ?? 1, PLATEAU[2] + 0.12], c: lueur?.[0] ?? '#ffffff', i: lueur?.[1] ?? 0 };
  const spot =
    m.poste === 'oeil'
      ? { de: vers(T, m.visee === 'mur' ? W : B, 0.06), vers: m.visee === 'mur' ? W : B, i: m.visee === 'eteinte' ? 0 : 46, a: 0.21 }
      : { de: [PLATEAU[0] + 0.72, 0.82, PLATEAU[2]], vers: [4.6, 1.7, -2.2], i: m.poste === 'noir' && m.objet === 'torche' && m.allume ? 60 : 0, a: 0.3 };
  return (
    <SceneSVT api={api} cadrage={CADRES[parLOeil ? 'vue' : m.poste]} label={`Salle obscure, plafonnier ${m.plafond ? 'allumé' : 'éteint'}`} controles={{ min: parLOeil ? 0.3 : 2, max: 16, polaire: 1.5 }} distanceVise={4} colonne={!parLOeil}>
      <ChambreNoire plafond={m.plafond} lueur={m.poste === 'recepteurs' ? 0.06 : m.poste === 'oeil' ? (m.visee === 'mur' ? 0.12 : m.visee === 'eteinte' ? 0.012 : 0.03) : 0.006} />
      <pointLight position={pt.p} color={pt.c} intensity={pt.i} distance={14} decay={1.7} />
      <Projecteur de={spot.de} vers={spot.vers} intensite={spot.i} angle={spot.a} />
      {spot.i > 0 && m.poste === 'noir' && <Faisceau de={spot.de} vers={spot.vers} r0={0.2} r1={1.1} force={0.2} />}
      {m.poste === 'noir' && <Noir {...{ m, r, actions, sel }} />}
      {m.poste === 'oeil' && <PosteOeil {...{ m, r, actions, sel, parLOeil }} />}
      {m.poste === 'recepteurs' && <Rail {...{ m, r, actions, sel }} />}
      {!parLOeil && (
        <Interactif nom={`Plafonnier ${m.plafond ? `allumé, ${PLAFOND_LX} lx` : 'éteint'}`} position={{ noir: [-1.9, 0, 1.3], oeil: [2.1, 0, 1.9], recepteurs: [-1.3, 0, -1.9] }[m.poste]} rayon={0.5} hauteurNom={1.3} actif={sel === 'plafonnier-salle'} onSelect={() => actions.plafonnier()}>
          <mesh position={[0, 0.5, 0]} rotation={[0, -0.5, 0]} castShadow>
            <boxGeometry args={[0.55, 0.85, 0.12]} />
            <meshStandardMaterial color="#eceff2" roughness={0.45} />
          </mesh>
          <mesh position={[-0.03, 0.5 + (m.plafond ? 0.08 : -0.08), 0.07]} rotation={[m.plafond ? -0.16 : 0.16, -0.5, 0]}>
            <boxGeometry args={[0.24, 0.42, 0.08]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} emissive="#ff7a1a" emissiveIntensity={m.plafond ? 0 : 0.35} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={plastiqueNoir()}>
            <boxGeometry args={[0.6, 0.08, 0.4]} />
          </mesh>
        </Interactif>
      )}
    </SceneSVT>
  );
}
