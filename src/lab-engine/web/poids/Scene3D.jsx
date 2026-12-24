'use client';
// Peser et mesurer un poids dans cinq lieux : dynamomètre pendu à un support, masses marquées,
// balance à plateaux et écran du graphique P = f(m).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ECHELLE_FLECHE, LIEUX, MASSES, dynamoDe, lieuDe } from '@/lab-engine/models/poids/modele';
import { Etiquette, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { bois, repeter } from '../svt3d/textures';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { Statif, inox } from '../paillasse/verres';
import Decor from './Decors';
import { BalancePlateaux, COURSE, Dynamometre, MasseMarquee, PROFILS, Pierre } from './Instruments';

export const COULEURS = { dakar: '#1f9d4d', pole: '#1f6fe0', lune: '#7b8794', mars: '#c1512c', jupiter: '#b8862c', cache: '#5b3fa8' };
const HAUT = 5.75;
const BRAS = 1.15;
const PIED = [-1.9, 0, -0.35];
const ANGLE = 0.13;
/** point d'accroche, selon que le support est incliné ou non */
const accroche = (incline) => {
  const a = incline ? -ANGLE : 0;
  return [PIED[0] + BRAS * Math.cos(a) - HAUT * Math.sin(a), HAUT * Math.cos(a) + BRAS * Math.sin(a) - 0.1, PIED[2]];
};
/** Hauteurs des masses pendues les unes sous les autres, et de leur centre de gravité. */
export function pile(masses) {
  let y = -0.12;
  let s = 0;
  let c = 0;
  const l = masses.map((g) => {
    const h = PROFILS[g][1];
    const p = y;
    s += g;
    c += g * (y - h / 2);
    y -= h + 0.17;
    return [g, p];
  });
  return { l, G: s ? c / s : 0 };
}
function Boite({ prises, actions, sel }) {
  const tex = useMemo(() => repeter(bois('fonce'), 1.2, 0.5), []);
  const X = [-0.98, -0.62, -0.2, 0.36, 1.06];
  return (
    <Interactif nom="Boîte de masses marquées" position={[0.35, 0, 1.25]} rayon={1.5} halo={false} hauteurNom={0.95} actif={sel === 'masses-marquees'} onSelect={() => actions.voir('masses-marquees')}>
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.2, 0.9]} />
        <meshStandardMaterial {...tex} />
      </mesh>
      {MASSES.map((g, i) => (
        <group key={g} position={[X[i], 0.2, 0]}>
          <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[PROFILS[g][0] + 0.03, 32]} />
            <meshStandardMaterial color="#2a1a0e" roughness={0.9} />
          </mesh>
          {!prises.includes(g) && (
            <group
              position={[0, PROFILS[g][1], 0]}
              onClick={(e) => {
                e.stopPropagation();
                actions.masse(g);
              }}
            >
              <MasseMarquee g={g} />
            </group>
          )}
        </group>
      ))}
    </Interactif>
  );
}
/** Flèche du poids : échelle du dessin, 1 cm pour 2 N, soit 0,24 unité par centimètre. */
function Fleche({ cm }) {
  const L = Math.max(0.12, cm * 0.24);
  return (
    <group renderOrder={12} position={[0, 0, 0.42]}>
      <mesh position={[0, -Math.max(0, L - 0.17) / 2, 0]} renderOrder={12}>
        <cylinderGeometry args={[0.032, 0.032, Math.max(0.001, L - 0.17), 14]} />
        <meshBasicMaterial color="#e0261a" depthTest={false} transparent />
      </mesh>
      <mesh position={[0, -L + 0.09, 0]} rotation={[Math.PI, 0, 0]} renderOrder={12}>
        <coneGeometry args={[0.09, 0.2, 20]} />
        <meshBasicMaterial color="#e0261a" depthTest={false} transparent />
      </mesh>
      <mesh renderOrder={13}>
        <sphereGeometry args={[0.055, 16, 12]} />
        <meshBasicMaterial color="#ffffff" depthTest={false} transparent />
      </mesh>
    </group>
  );
}
function Ecran({ m }) {
  const pts = m.lectures;
  const lieux = [...LIEUX.map((l) => l.id), 'cache'].filter((l) => pts.some((p) => p.lieu === l));
  const max = Math.max(5, ...pts.map((p) => p.v));
  const yMax = [5, 10, 20, 30].find((x) => x >= max) ?? 30;
  return (
    <Moniteur
      l={2.6}
      h={1.9}
      pied={0.45}
      cle={JSON.stringify(pts)}
      dessiner={(g, l, h) => {
        dessinerGraphe(g, l, h, {
          axeX: { min: 0, max: 2, pas: 0.5 },
          axeY: { min: 0, max: yMax, pas: yMax / 5 },
          titreX: 'masse m (kg)',
          titreY: 'poids P (N)',
          series: lieux.flatMap((c) => {
            const q = pts.filter((p) => p.lieu === c && p.juste).sort((a, b) => a.m - b.m);
            const g0 = lieuDe(c).g;
            const bout = Math.min(2, yMax / g0);
            return [
              { couleur: COULEURS[c], l: q.length > 1 ? 4 : 0, points: q.length > 1 ? [[0, 0], [bout, bout * g0]] : [] },
              { couleur: COULEURS[c], l: 0, ronds: 10, points: pts.filter((p) => p.lieu === c).map((p) => [p.m / 1000, p.v]) },
            ];
          }),
        });
        lieux.forEach((c, i) => {
          g.fillStyle = COULEURS[c];
          g.font = `800 ${h * 0.055}px system-ui`;
          g.textAlign = 'left';
          g.fillText(lieuDe(c).nom, l * 0.14 + i * l * 0.175, h * 0.16, l * 0.17);
        });
      }}
    />
  );
}

const cadrages = {
  dynamometre: (a) => ({ position: [0.25, 4.2, Math.max(12.2, 10.6 / Math.min(1, a))], cible: [0.25, 2.75, 0] }),
  balance: (a) => ({ position: [2.1, 3.2, Math.max(8, 7.4 / Math.min(1, a))], cible: [2.1, 0.45, 0.2] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const d = dynamoDe(m.dynamo);
  const f = Math.min(1.05, r.P / d.calibre);
  const A = useMemo(() => accroche(m.incline), [m.incline]);
  const yIndex = A[1] - 0.42 - f * COURSE;
  const cadrage = useMemo(
    () => (m.poste === 'balance' ? cadrages.balance : m.pres ? () => ({ position: [A[0] + 0.12, yIndex, A[2] + 1.9], cible: [A[0] + 0.12, yIndex, A[2]] }) : cadrages.dynamometre),
    [m.poste, m.pres, A, yIndex],
  );
  const { l: suite, G } = pile(m.masses);
  const pendu = m.poste === 'dynamometre';
  const yG = m.pierreAccrochee ? -0.5 : G;
  const interieur = m.lieu === 'dakar';
  return (
    <SceneSVT key={interieur ? 'dedans' : 'dehors'} api={api} cadrage={cadrage} label={`Mesure de poids ${lieuDe(m.lieu).ou}, ${r.masse} g suspendus`} controles={{ min: 1.4, max: 20, polaire: 1.7 }} distanceVise={5}>
      {interieur ? <Laboratoire table={[14, 7]} etendueOmbres={6} soleil={[-0.45, 0.8, 0.55]} /> : <Decor key={m.lieu} lieu={m.lieu} />}
      <Interactif nom="Support" position={PIED} rayon={0.9} halo={false} hauteurNom={0.5} actif={sel === 'support-inclinable'} onSelect={() => actions.voir('support-inclinable')}>
        <group rotation={[0, 0, m.incline ? -ANGLE : 0]}>
          <Statif h={HAUT + 0.35} bras={[[HAUT, BRAS]]} socle={[1.9, 1.3]} />
        </group>
        {m.incline && (
          <mesh position={[-0.55, 0.06, 0]} castShadow>
            <boxGeometry args={[0.35, 0.16, 1.2]} />
            <meshStandardMaterial color="#c98f45" roughness={0.7} />
          </mesh>
        )}
      </Interactif>
      <group position={A}>
        <Interactif nom={`Dynamomètre ${d.calibre} N`} rayon={0.4} halo={false} hauteurNom={0.35} actif={sel === 'dynamo-ressort'} onSelect={() => actions.voir('dynamo-ressort')}>
          <Dynamometre key={d.id} d={d} f={pendu ? f : m.pierreAccrochee ? f : 0}>
            {m.pierreAccrochee && (
              <>
                <mesh position={[0, -0.1, 0]} material={inox()}>
                  <cylinderGeometry args={[0.01, 0.01, 0.24, 8]} />
                </mesh>
                <group position={[0, -0.5, 0]}>
                  <Pierre g={m.pierre} />
                </group>
              </>
            )}
            {pendu && !m.pierreAccrochee && suite.map(([g, y]) => (
              <group key={g} position={[0, y, 0]}>
                <MasseMarquee g={g} />
              </group>
            ))}
            {pendu && m.fleche > 0 && r.masse > 0 && (
              <group position={[0, yG, 0]}>
                <Fleche cm={m.fleche} />
                <Etiquette position={[0.5, -m.fleche * 0.12, 0.42]} variante="fg-diagonale">
                  {`P : ${fr(m.fleche, 1)} cm, soit ${fr(m.fleche * ECHELLE_FLECHE, 1)} N`}
                </Etiquette>
              </group>
            )}
          </Dynamometre>
        </Interactif>
      </group>
      {/* fil à plomb : il garde la verticale quand le support penche */}
      {m.incline && (
        <Interactif nom="Fil à plomb" position={[A[0] + 0.62, A[1], A[2] + 0.02]} rayon={0.3} halo={false} hauteurNom={-3} onSelect={() => actions.voir('support-inclinable')}>
          <mesh position={[-0.31, 0.07, 0]} rotation={[0, 0, Math.PI / 2 - (m.incline ? ANGLE : 0)]} material={inox()}>
            <cylinderGeometry args={[0.028, 0.028, 0.66, 10]} />
          </mesh>
          <mesh position={[0, -1.7, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 3.4, 6]} />
            <meshStandardMaterial color="#f4f0e2" />
          </mesh>
          <mesh position={[0, -3.52, 0]} rotation={[Math.PI, 0, 0]} castShadow>
            <coneGeometry args={[0.09, 0.28, 24]} />
            <meshStandardMaterial color="#5b6068" metalness={0.8} roughness={0.4} />
          </mesh>
        </Interactif>
      )}
      <Boite prises={m.masses} actions={actions} sel={sel} />
      <Interactif nom="Balance à plateaux" position={[2.35, 0, -0.15]} rayon={1.5} halo={false} hauteurNom={1.7} actif={sel === 'balance-plateaux'} onSelect={() => actions.voir('balance-plateaux')}>
        <BalancePlateaux
          ecart={(m.poste === 'balance' ? r.ecart + m.pierre : 0) - (m.pierreAccrochee ? 0 : m.pierre)}
          gauche={!m.pierreAccrochee && <group position={[0, 0.2, 0]}><Pierre g={m.pierre} /></group>}
          droite={
            m.poste === 'balance' &&
            m.masses.map((g, i) => (
              <group key={g} position={[[0, 0.27, -0.27, 0.12, -0.12][i] * (m.masses.length > 1 ? 1 : 0), PROFILS[g][1], [0.02, 0.2, 0.18, -0.28, -0.3][i]]}>
                <MasseMarquee g={g} />
              </group>
            ))
          }
        />
        {m.sansBalance && <Ecriteau texte="En panne" l={1} h={0.35} position={[0, 0.02, 0.55]} fond="#fff2f0" encre="#b3261e" />}
      </Interactif>
      <Interactif nom="Graphique du poids" position={[0.95, 0, -1.75]} rotation={[0, -0.05, 0]} halo={false} hauteurNom={2.7} actif={sel === 'ecran-poids'} onSelect={() => actions.voir('ecran-poids')}>
        <Ecran m={m} />
      </Interactif>
      <Interactif nom="Lieu de la mesure" position={[-3.4, 0, 1.15]} rotation={[0, 0.3, 0]} rayon={0.7} halo={false} hauteurNom={0.8} actif={sel === 'carte-lieux'} onSelect={() => actions.voir('carte-lieux')}>
        <Ecriteau texte={m.lieu === 'cache' ? 'Où sommes-nous ?' : lieuDe(m.lieu).nom} sous={m.g[m.lieu]?.juste ? `g = ${fr(m.g[m.lieu].v)} N/kg` : 'g = ?'} l={1.35} h={0.55} />
      </Interactif>
    </SceneSVT>
  );
}
