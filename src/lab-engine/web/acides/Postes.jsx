'use client';
// Les trois paillasses : classer neuf solutions, doser à la burette, faire réagir un acide sur du calcaire.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { ACIDES, BURETTE, COULEURS_BBT, PAPIER, SOLUTIONS, bbt, papier } from '@/lab-engine/models/acides/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { Filet, jauge } from '../paillasse/montages';
import { Flacon, GrandBecher, Statif, inox, plastiqueNoir } from '../paillasse/verres';
import { Roche } from '../sediments/Roches3D';
import { AgitateurMagnetique, plateau, useGeste, useLisse } from '../solutions/Verrerie';
import { Interactif, Laboratoire, Particules } from '../svt3d/Ambiance';
import { Cable, FlaconCompteGouttes } from '../svt3d/verrerie';
import { Afficheur } from '../travail/Defile';
import { BoitierPH, Burette, CompteGouttes, EchellePapier, Electrode, Erlenmeyer, LoupeIons, PAS, PetitBecher, PlaqueGodets, TubeChaux, Tuyau } from './Verrerie';
import { COULEUR_NATURE, ORDRE, pastilles, prises } from './noms';

const Fond = () => <Laboratoire table={[14, 6.8]} soleil={[-0.42, 0.85, 0.4]} etendueOmbres={4} />;
/** Trajet aller-retour en passant par le haut, pendant le geste `nom`. */
function useAller(g, nom, repos, but, haut = 0.5) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const k = g.current.nom === nom ? plateau(g.current.u, 0.35, 0.7) : 0;
    const [a, b] = [repos, but];
    ref.current.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + Math.sin(Math.PI * k) * haut, a[2] + (b[2] - a[2]) * k);
  });
  return ref;
}

/** Cinq béchers sur la tablette du fond, quatre devant. */
const PLACE = ORDRE.map((_, i) => (i < 5 ? [(i - 2) * 0.6, 0.3, -1.05] : [(i - 6.5) * 0.6, 0, -0.42]));
const PLAQUE = [-0.5, 0, 0.72];
export function PosteClasser({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, 2);
  const I = prises(actions, sel);
  const i = ORDRE.indexOf(m.solution);
  const p = PLACE[i];
  const godet = [PLAQUE[0] + ((i % 3) - 1) * PAS, 0.32, PLAQUE[2] + (Math.floor(i / 3) - 1) * PAS];
  const REPOS_CG = [-1.3, 0.62, 0.62];
  const goutte = useAller(g, 'bbt', REPOS_CG, godet, 0.35);
  const REPOS_E = [1.32, 0.12, 0.45];
  const electrode = useAller(g, 'phmetre', REPOS_E, [p[0], p[1] + 0.08, p[2]], 0.75);
  const fait = (id, t) => (m.tests[id] ?? []).includes(t) && !(actif === t && !arrive && id === m.solution);
  const e = r.essai;
  return (
    <>
      <Fond />
      <mesh position={[0, 0.15, -1.05]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.3, 0.66]} />
        <meshStandardMaterial color="#e9edf1" roughness={0.7} />
      </mesh>
      {ORDRE.map((id, j) => {
        const s = SOLUTIONS[id];
        return (
          <Interactif key={id} nom={s.nom} halo={false} rayon={0.26} hauteurNom={0.62} actif={m.solution === id} onSelect={() => actions.solution(id)} position={PLACE[j]}>
            <PetitBecher nom={s.nom} couleur={s.couleur} opacite={s.opacite} choisi={m.solution === id} bouts={fait(id, 'papier') ? PAPIER[papier(s.pH) - 1] : null} />
          </Interactif>
        );
      })}
      <Interactif {...I('solutions-maison', { position: PLAQUE, rayon: 0.6, hauteurNom: 0.5, nom: 'Plaque à godets' })}>
        <PlaqueGodets
          gouttes={ORDRE.map((id) => (fait(id, 'bbt') ? (SOLUTIONS[id].masque ? '#7a1230' : COULEURS_BBT[bbt(SOLUTIONS[id].pH)]) : null))}
          marques={ORDRE.map((id) => COULEUR_NATURE[m.classement[id]] ?? null)}
          choisi={i}
          onChoisir={(j) => actions.solution(ORDRE[j])}
        />
      </Interactif>
      <Interactif {...I('bbt-gouttes', { position: [-1.34, 0, 0.32], rayon: 0.35, hauteurNom: 1.2 })}>
        <FlaconCompteGouttes etiquette="BBT" teinte="#1d4a2c" scale={9} />
      </Interactif>
      <group ref={goutte} position={REPOS_CG}>
        <group visible={actif === 'bbt'}>
          <CompteGouttes />
          {arrive && actif === 'bbt' && <Filet h={0.2} debit={0.25} couleur="#2f9e44" r={0.012} />}
        </group>
      </group>
      <Interactif {...I('papier-ph-3e', { position: [0, 1.06, -1.5], rotation: [-0.12, 0, 0], rayon: 0.9, hauteurNom: 0.45 })}>
        <EchellePapier scale={1.6} lu={fait(m.solution, 'papier') ? e.papier : null} />
      </Interactif>
      <Interactif {...I('phmetre-3e', { position: [0.72, 0, 0.92], rayon: 0.5, hauteurNom: 0.7 })}>
        <group scale={0.78}>
          <BoitierPH texte={fait(m.solution, 'phmetre') ? fr(e.phmetre, 1) : '- -'} l={0.94} />
        </group>
      </Interactif>
      <group ref={electrode} position={REPOS_E}>
        <Electrode scale={0.85} />
      </group>
      <Cable de={[1.04, 0.12, 0.85]} vers={[1.2, 0.05, 0.55]} mou={0.02} rayon={0.012} />
      <mesh position={[1.32, 0.09, 0.45]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.18, 28]} />
        <meshPhysicalMaterial color="#dfe9ee" roughness={0.1} transparent opacity={0.6} />
      </mesh>
    </>
  );
}

const Y_BECHER = 0.27;
const TETE = [0, 1.02, 0];
export function PosteDoser({ m, r, actions, sel }) {
  const { actif } = useGeste(m, 1.5);
  const d = r.dosage;
  const I = prises(actions, sel);
  const total = useLisse(d.total, 3);
  const verseAcide = m.becher === 'base';
  const ouvert = actif === 'couler' || actif === 'goutte';
  const courbe = useMemo(
    () => (c, l, h) =>
      dessinerGraphe(c, l, h, {
        axeX: { min: 0, max: 25, pas: 5 },
        axeY: { min: 0, max: 14, pas: 2 },
        titreX: 'volume versé (mL)',
        titreY: 'pH',
        series: [{ points: [[0, 7], [25, 7]], couleur: '#2f9e44', l: 2 }, { points: m.courbe, couleur: '#ffcf3a', l: 5 }, { points: [m.courbe.at(-1)], couleur: '#ff5a3c', ronds: 12 }],
      }),
    [m.courbe],
  );
  
  return (
    <>
      <Fond />
      <Interactif {...I('becher-dosage', { rayon: 0.6, hauteurNom: 0.75 })}>
        <group scale={0.74}>
          <AgitateurMagnetique marche />
        </group>
        <GrandBecher rayon={0.26} h={0.6} niveau={total / 100} vmax={100} couleur={COULEURS_BBT[d.teinte]} opacite={0.88} position={[0, Y_BECHER, 0]} />
      </Interactif>
      <Statif h={3.3} bras={[[2.5, 1.05], [1.75, 1.05]]} socle={[0.5, 0.6]} position={[-0.5, 0, -0.95]} rotation={[0, -1.086, 0]} />
      <Interactif {...I('burette-dosage', { position: TETE, rayon: 0.25, hauteurNom: 2.35 })}>
        <Burette v={m.v} couleur="#8fc7e6" opacite={0.62} ouvert={ouvert} onRobinet={() => actions.couler(1)} />
      </Interactif>
      {ouvert && <Filet h={0.58} debit={actif === 'couler' ? 1 : 0.2} couleur="#dcecf2" r={0.013} position={TETE} />}
      <Interactif {...I('phmetre-3e', { position: [-1.18, 0, 0.62], rotation: [0, 0.16, 0], rayon: 0.5, hauteurNom: 0.8 })}>
        <BoitierPH texte={fr(d.pH, 1)} l={0.78} />
      </Interactif>
      <Electrode position={[-0.14, 0.36, -0.03]} rotation={[0, 0, 0.08]} scale={0.8} />
      <Cable de={[-0.22, 1.18, -0.03]} vers={[-0.98, 0.4, 0.5]} mou={0.08} rayon={0.012} />
      <Moniteur dessiner={courbe} cle={`${m.courbe.length}|${m.v}|${m.C}|${m.V}|${m.becher}`} l={1.3} h={0.98} pied={0.46} position={[-1.32, 0, -0.62]} rotation={[0, 0.2, 0]} />
      <Interactif {...I('loupe-ions', { position: [1.24, 0.98, -0.5], rayon: 0.6, hauteurNom: 0.8 })}>
        <LoupeIons ions={pastilles(d)} fond={{ jaune: '#fdf3c4', vert: '#d3efd8', bleu: '#d5e2fb' }[d.teinte]} scale={0.8} rotation={[-0.06, -0.14, 0]} />
      </Interactif>
      <group position={[1.02, 0, 0.42]}>
        <Flacon etiquette={verseAcide ? 'HCl' : 'NaOH'} sous={`${fr(BURETTE.C, 1)} mol/L`} couleur="#dcecf2" niveau={0.7} r={0.24} h={0.76} bouchon="#c9253a" />
      </group>
    </>
  );
}

const niveauErlen = jauge([[0, 0], [0.4, 0.006], [0.43, 0.05], [0.42, 0.14], [0.17, 0.8], [0.15, 0.88], [0.15, 1.12]]);
const PE = [-0.3, 0, 0.1];
const PT = [0.88, 0.06, 0];
export function PosteCalcaire({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, 1.4);
  const a = r.attaque;
  const I = prises(actions, sel);
  const s = ACIDES[m.acide];
  const film = useRef({});
  const pierre = useRef();
  const reste = useLisse(a.reste, 1.6);
  const trouble = useLisse(a.trouble, 0.9);
  const y = niveauErlen(m.Va);
  const dedans = m.plonge && !(actif === 'plonger' && !arrive);
  const k = Math.cbrt(Math.max(0, reste) / 10);
  const HORS = [-0.95, 0.07, 0.95];
  useFrame(() => {
    if (!pierre.current) return;
    const { nom, u } = g.current;
    const t = nom === 'plonger' ? u : 1;
    // La pierre monte au-dessus du col, puis tombe au fond.
    const [q, w] = [Math.min(1, t / 0.6), Math.max(0, (t - 0.6) / 0.4)];
    if (!m.plonge) pierre.current.position.set(...HORS);
    else if (w > 0) pierre.current.position.set(PE[0], 1.35 - (1.35 - 0.07) * w * w, PE[2]);
    else pierre.current.position.set(HORS[0] + (PE[0] - HORS[0]) * q, HORS[1] + (1.35 - HORS[1]) * Math.sin((q * Math.PI) / 2), HORS[2] + (PE[2] - HORS[2]) * q);
  });
  const actives = dedans && a.bulles > 0.004;
  return (
    <>
      <Fond />
      <group position={PE}>
        <Erlenmeyer y={y} couleur={s.couleur} opacite={s.opacite} bouche={dedans} />
        {actives && (
          <Particules
            nombre={Math.round(40 + 200 * a.bulles)}
            graine={6}
            ordre={5}
            taille={0.048}
            couleur="#ffffff"
            opacite={0.9}
            init={(i, p, x) => Object.assign(p, { x: (x() - 0.5) * 0.2, y: 0.05 + x() * 0.08, z: (x() - 0.5) * 0.2, vy: 0.12 + x() * 0.25, w: x() * 6 })}
            maj={(p, dt) => {
              p.y += p.vy * dt;
              p.x += Math.sin(p.w + p.y * 30) * 0.05 * dt;
              return p.y < y;
            }}
          />
        )}
      </group>
      <group ref={pierre} position={HORS}>
        <Interactif {...I('pierre-calcaire', { rayon: 0.2, hauteurNom: 0.35 })}>
          {reste > 0.02 && (
            <group scale={0.15 * k}>
              <Roche id="calcaire" />
            </group>
          )}
        </Interactif>
      </group>
      {dedans && <Tuyau points={[[PE[0], 1.1, PE[2]], [PE[0], 1.42, PE[2]], [PE[0] + 0.22, 1.6, PE[2]], [PT[0] - 0.24, 1.6, PT[2]], [PT[0], 1.42, PT[2]], [PT[0], 0.9, PT[2]], [PT[0], 0.22, PT[2]]]} />}
      <Interactif {...I('tube-chaux', { position: PT, rayon: 0.35, hauteurNom: 1.3 })}>
        <TubeChaux trouble={trouble} />
        {actives && a.bulles > 0.02 && (
          <Particules nombre={14} ordre={5} graine={3} taille={0.04} couleur="#ffffff" opacite={0.85} init={(i, p, x) => Object.assign(p, { x: (x() - 0.5) * 0.06, y: 0.16 + x() * 0.1, z: 0.03 + x() * 0.05, vy: 0.3 + x() * 0.3 })} maj={(p, dt) => ((p.y += p.vy * dt), p.y < 0.72)} />
        )}
      </Interactif>
      <group position={[-1.35, 0, -0.35]}>
        <Flacon etiquette={{ pluie: 'pH 4', vinaigre: 'Vinaigre', chlorhydrique: 'HCl' }[m.acide]} sous={{ pluie: 'pluie acide', vinaigre: '1 mol/L', chlorhydrique: `${fr(m.Ca, 1)} mol/L` }[m.acide]} couleur={s.couleur} niveau={0.75} r={0.3} h={0.96} bouchon="#c9253a" />
      </group>
      <Afficheur film={film} titre={`${m.Va} mL d’acide`} texte={() => [['durée', `${m.t} min`], ['gaz', `${fr(a.co2, 2)} L`], ['calcaire', `${fr(a.reste, 2)} g`]]} l={1.05} h={0.6} position={[-1.12, 1.42, -0.95]} rotation={[0, 0.12, 0]} />
      <mesh position={[-1.12, 0.6, -1]} material={inox()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.2, 14]} />
      </mesh>
      <mesh position={[-1.12, 0.03, -1]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.3, 0.06, 32]} />
      </mesh>
    </>
  );
}
