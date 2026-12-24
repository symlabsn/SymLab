'use client';
// Les trois paillasses de l'atelier : dissoudre dans une fiole jaugée, diluer à la pipette, saturer un bécher.
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { ECHELLE, MERE, MYSTERE, SOLUTES, opacite, teinte } from '@/lab-engine/models/solutions/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Ecriteau, VerreMontre } from '../paillasse/appareils';
import { Entonnoir, Filet } from '../paillasse/montages';
import { BalanceElectronique, Flacon, GrandBecher, PLATEAU, Statif } from '../paillasse/verres';
import { Interactif, Laboratoire, Particules } from '../svt3d/Ambiance';
import { Afficheur } from '../travail/Defile';
import { AgitateurMagnetique, Bouchon, Cristaux, Fiole, Loupe, Pipette, Pissette, Portoir, Spatule, hauteurFiole, plateau, useGeste, useLisse } from './Verrerie';
import { prises } from './noms';

const TABLE = [14, 6.8];
const SOLEIL = [-0.42, 0.85, 0.4];
const EAU = '#d6edf6';
const FORME = { cuivre: 'octa', sel: 'cube', sucre: 'cube' };
const melange = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
/** Déplace un objet de `repos` vers `but` pendant le geste `nom`. */
function useTrajet(g, nom, repos, but, extra) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const k = g.current.nom === nom ? plateau(g.current.u) : 0;
    ref.current.position.set(...melange(repos, but, k));
    extra?.(ref.current, k, g.current.u);
  });
  return ref;
}
function Fond() {
  return <Laboratoire table={TABLE} soleil={SOLEIL} etendueOmbres={5} />;
}
/** Couleurs du liquide de la fiole, selon que la solution est bien mélangée ou non. */
function couleurs(bleu, C, homogene) {
  if (!bleu) return { haut: EAU, opHaut: 0.4 };
  if (homogene || C < 1e-4) return { haut: teinte(C), opHaut: opacite(C) };
  return { bas: teinte(C * 1.55), opBas: opacite(C * 1.55), haut: teinte(C * 0.12), opHaut: opacite(C * 0.12) };
}
/** Fiole tenue à la main : elle se lève et bascule pendant l'agitation. */
function FioleAgitee({ g, position, children }) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const { nom, u } = g.current;
    const k = nom === 'agiter' ? plateau(u, 0.15, 0.85) : 0;
    ref.current.position.set(position[0], position[1] + k * 0.4, position[2]);
    ref.current.rotation.set(Math.sin(u * 40) * 0.12 * k, 0, Math.sin(u * Math.PI * 7) * 0.62 * k);
  });
  return <group ref={ref}>{children}</group>;
}

const PB = [-1.6, 0, 0.3];
const PF = [0.4, 0, 0.15];
const REPOS_PISSETTE = [0.62, 1.18, -1.5];
const LOUPE = { position: [1.68, 0.86, 0.4], rotation: [-0.12, -0.1, 0], scale: 0.7 };
export function PosteDissoudre({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m);
  const f = r.fiole;
  const s = SOLUTES[m.solute];
  const I = prises(actions, sel);
  const bleu = m.solute === 'cuivre';
  const C = useLisse(f.C);
  const h = hauteurFiole(m.fiole);
  const surBalance = [PB[0], PLATEAU, PB[2] - 0.12];
  const col = [PF[0], h + 0.42, PF[2]];
  const coupelle = useTrajet(g, 'verser', surBalance, [col[0] - 0.32, col[1] + 0.35, col[2]], (o, k, u) => o.rotation.set(0, 0, -1.15 * k * (u > 0.2 ? 1 : 0.2)));
  const pissette = useTrajet(g, 'eau', REPOS_PISSETTE, [PF[0] + 0.02, h + 0.14, PF[2]]);
  const spatule = useTrajet(g, 'spatule', [-0.72, 0.05, 1.05], [surBalance[0], surBalance[1] + 0.2, surBalance[2]], (o, k) => o.rotation.set(0, 0, 0.25 * k));
  const enRoute = actif === 'verser' && !arrive;
  const affiche = enRoute ? m.verse : actif === 'spatule' && !arrive ? 0 : m.coupelle;
  const auFond = enRoute ? 0 : m.dissous ? f.reste : m.verse;
  const entonnoir = m.eau < m.fiole * 0.6;
  return (
    <>
      <Fond />
      <Interactif {...I('balance-solutions', { position: PB, rayon: 1, hauteurNom: 1.1 })}>
        <BalanceElectronique texte={actif === 'verser' ? '- - -' : fr(f.affichee, 1)} unite="g" />
      </Interactif>
      <group ref={coupelle} position={surBalance}>
        <Interactif {...I('spatule-coupelle', { rayon: 0.4, hauteurNom: 0.4 })}>
          <VerreMontre r={0.46}>
            <Cristaux masse={affiche} R={0.36} couleur={s.couleur} forme={FORME[m.solute]} position={[0, 0.02, 0]} />
          </VerreMontre>
        </Interactif>
      </group>
      <group ref={spatule} position={[-0.72, 0.05, 1.05]}>
        <Interactif {...I('spatule-coupelle', { rayon: 0.4, hauteurNom: 0.4 })}>
          <Spatule charge={actif === 'spatule' && !arrive ? 0.9 : 0} couleur={s.couleur} forme={FORME[m.solute]} />
        </Interactif>
      </group>
      <Interactif {...I('flacons-solutes', { position: [-1.5, 0, -1.7], rayon: 1, hauteurNom: 1.35 })}>
        {Object.entries(SOLUTES).map(([id, x], i) => (
          <group key={id} position={[(i - 1) * 0.72, 0, m.solute === id ? 0.12 : 0]} onClick={(e) => { e.stopPropagation(); actions.soluteChoisi(id); }}>
            <Flacon etiquette={x.formule} sous={x.nom.split(' (')[0]} couleur={x.couleur} poudre niveau={0.8} bouchon={m.solute === id ? '#ffb000' : '#23272d'} r={0.31} h={0.98} />
          </group>
        ))}
      </Interactif>
      <FioleAgitee g={g} position={PF}>
        <Interactif {...I('fiole-jaugee', { rayon: 0.4, hauteurNom: h + 0.5 })}>
          <Fiole V={m.fiole} eau={actif === 'eau' && !arrive ? 0.001 + m.eau * 0.6 : m.eau} {...couleurs(bleu, C, m.homogene)} bouchee={actif === 'agiter' || (m.homogene && f.etat === 'juste')}>
            <Cristaux masse={auFond} R={0.2 * Math.cbrt(m.fiole / 100)} couleur={s.couleur} forme={FORME[m.solute]} taille={0.012} position={[0, 0.012, 0]} />
          </Fiole>
        </Interactif>
      </FioleAgitee>
      {entonnoir && actif !== 'agiter' && (
        <Interactif {...I('entonnoir-solutions', { position: [PF[0], h - 0.24, PF[2]], rayon: 0.3, hauteurNom: 0.9 })}>
          <Entonnoir papier={false} scale={0.52} />
        </Interactif>
      )}
      {actif === 'verser' && arrive && (
        <group position={[PF[0], h + 0.4, PF[2]]}>
          <Particules nombre={60} graine={7} taille={0.05} couleur={s.couleur} opacite={1} init={(i, p, a) => Object.assign(p, { x: (a() - 0.5) * 0.1, y: a() * 0.3, z: (a() - 0.5) * 0.1, vy: -1 - a() })} maj={(p, d) => ((p.y += p.vy * d), p.y > -h * 0.7)} />
        </group>
      )}
      {actif === 'eau' && <Filet h={h * 0.8} debit={1} couleur="#cfe9f6" r={0.016} position={[PF[0], h + 0.12, PF[2]]} />}
      <group ref={pissette} position={REPOS_PISSETTE}>
        <Interactif {...I('pissette-eau', { rayon: 0.4, hauteurNom: 0.6 })}>
          <Pissette />
        </Interactif>
      </group>
      {!(actif === 'agiter' || (m.homogene && f.etat === 'juste')) && <Bouchon V={m.fiole} position={[PF[0] + 0.55, 0, PF[2] + 0.55]} />}
      <Loupe ecart={m.eau - m.fiole} V={m.fiole} couleur={bleu ? teinte(Math.max(0.02, C)) : '#bfe3f2'} {...LOUPE} />
    </>
  );
}

const PM = [-1.72, 0, 0.35];
const PD = PF;
const REPOS_PIPETTE = [-0.62, 0.22, -0.35];
export function PosteDiluer({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, 2.2);
  const d = r.dilution;
  const I = prises(actions, sel);
  const C = useLisse(d.C);
  const h = hauteurFiole(m.fille);
  const pissette = useTrajet(g, 'eau', REPOS_PISSETTE, [PD[0] + 0.02, h + 0.14, PD[2]]);
  const pipette = useRef();
  useFrame(() => {
    if (!pipette.current) return;
    const { nom, u } = g.current;
    const but = nom === 'prelever' ? [PM[0] + 0.1, 0.16, PM[2]] : nom === 'vider' ? [PD[0], h - 0.12, PD[2]] : REPOS_PIPETTE;
    // Trajet en trois temps : monter, avancer, descendre ; puis retour.
    const k = plateau(u, 0.32, 0.72);
    const p = melange(REPOS_PIPETTE, but, k);
    p[1] += Math.sin(Math.PI * k) * (nom === 'vider' ? 0.35 : 0.9);
    pipette.current.position.set(...p);
  });
  const pleine = actif === 'prelever' ? arrive : actif === 'vider' ? !arrive : m.pleine;
  const niveau = actif === 'vider' && !arrive ? m.niveau - m.pipette : m.niveau;
  const tubes = [...ECHELLE.map((c) => ({ texte: fr(c, 2), couleur: teinte(c), opacite: opacite(c) })), ...(m.mystere ? [{ texte: '?', couleur: teinte(MYSTERE), opacite: opacite(MYSTERE), fort: true }] : [])];
  return (
    <>
      <Fond />
      <Interactif {...I('flacons-solutes', { position: PM, rayon: 0.7, hauteurNom: 1.4 })}>
        <GrandBecher rayon={0.52} h={1.15} niveau={0.72} vmax={250} couleur={teinte(MERE)} opacite={opacite(MERE)} />
        <Ecriteau texte="Solution mère" sous={`sulfate de cuivre, ${fr(MERE, 1)} mol/L`} l={1.3} h={0.37} position={[0.16, 0.2, 0.78]} rotation={[-0.3, 0, 0]} />
      </Interactif>
      <Interactif {...I('echelle-teintes', { position: [-0.85, 0, -1.7], rayon: 1, hauteurNom: 1.6 })}>
        <Portoir tubes={tubes} />
      </Interactif>
      <Statif h={2.6} bras={[[1.82, 0.56]]} socle={[0.9, 0.6]} position={[REPOS_PIPETTE[0] - 0.56, 0, REPOS_PIPETTE[2]]} />
      <group ref={pipette} position={REPOS_PIPETTE}>
        <Interactif {...I('pipette-jaugee', { rayon: 0.3, hauteurNom: 3 })}>
          <Pipette v={m.pipette} k={pleine ? 1 : 0} couleur={teinte(MERE)} opacite={0.85} />
        </Interactif>
      </group>
      <FioleAgitee g={g} position={PD}>
        <Interactif {...I('fiole-jaugee', { rayon: 0.4, hauteurNom: h + 0.5 })}>
          <Fiole V={m.fille} eau={niveau} {...couleurs(true, C, m.melange || m.niveau <= m.preleve + 0.1)} bouchee={actif === 'agiter' || d.pret} />
        </Interactif>
      </FioleAgitee>
      {actif === 'eau' && <Filet h={h * 0.8} debit={1} couleur="#cfe9f6" r={0.016} position={[PD[0], h + 0.12, PD[2]]} />}
      <group ref={pissette} position={REPOS_PISSETTE}>
        <Interactif {...I('pissette-eau', { rayon: 0.4, hauteurNom: 0.6 })}>
          <Pissette />
        </Interactif>
      </group>
      {!(actif === 'agiter' || d.pret) && <Bouchon V={m.fille} position={[PD[0] + 0.55, 0, PD[2] + 0.55]} />}
      <Loupe ecart={m.niveau - m.fille} V={m.fille} couleur={teinte(Math.max(0.01, C))} {...LOUPE} />
    </>
  );
}

const PA = [0, 0, 0];
export function PosteSaturer({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, 2);
  const s = r.saturation;
  const x = SOLUTES[m.solute];
  const I = prises(actions, sel);
  const bleu = m.solute === 'cuivre';
  const depot = useLisse(m.remue ? s.depot : m.ajout, 1.3);
  const C = useLisse(m.remue ? s.C : 0, 1.3);
  const film = useRef({});
  // Bécher de 250 mL à l’échelle : 7 cm de diamètre.
  const R = 0.35;
  const cuillere = useTrajet(g, 'cuillere', [-0.95, 0.04, 0.72], [-0.03, 1.24, 0], (o, k, u) => o.rotation.set(0, 0, u > 0.42 && k > 0.2 ? 0.75 : 0.1 * k));
  const niveau = m.becher / 250;
  return (
    <>
      <Fond />
      <Interactif {...I('becher-agitateur', { position: PA, rayon: 0.7, hauteurNom: 1.4 })}>
        <group scale={0.74}>
          <AgitateurMagnetique marche={actif === 'agiter' || m.remue} />
        </group>
        <GrandBecher rayon={R} h={0.78} niveau={niveau} vmax={250} couleur={bleu ? teinte(C) : EAU} opacite={bleu ? opacite(C) : 0.4} position={[0, 0.27, 0]}>
          <Cristaux masse={depot} R={R - 0.02} couleur={x.couleur} forme={FORME[m.solute]} taille={0.012} position={[0, 0.025, 0]} />
        </GrandBecher>
        {(actif === 'agiter' || (m.remue && depot > 0.5)) && (
          <group position={[0, 0.3, 0]}>
            <Particules
              nombre={80}
              graine={9}
              ordre={5}
              taille={0.026}
              couleur={x.couleur}
              opacite={0.95}
              init={(i, p, a) => Object.assign(p, { a: a() * 6.28, r: 0.05 + a() * 0.26, y: a() * niveau * 0.62, vy: (a() - 0.4) * 0.18, w: 3 + a() * 3, x: 0, z: 0 })}
              maj={(p, d) => {
                p.a += p.w * d;
                p.y += p.vy * d;
                p.x = Math.cos(p.a) * p.r;
                p.z = Math.sin(p.a) * p.r;
                return p.y > 0.02 && p.y < niveau * 0.64;
              }}
            />
          </group>
        )}
      </Interactif>
      {actif === 'cuillere' && arrive && (
        <group position={[0, 1.22, 0]}>
          <Particules nombre={70} graine={5} taille={0.035} couleur={x.couleur} opacite={1} init={(i, p, a) => Object.assign(p, { x: (a() - 0.5) * 0.14, y: -a() * 0.5, z: (a() - 0.5) * 0.12, vy: -0.9 - a() * 0.6 })} maj={(p, d) => ((p.y += p.vy * d), p.y > -0.75)} />
        </group>
      )}
      <Interactif {...I('flacons-solutes', { position: [-1.1, 0, -0.35], rayon: 0.45, hauteurNom: 1.25 })}>
        <Flacon etiquette={x.formule} sous={x.nom.split(' (')[0]} couleur={x.couleur} poudre niveau={0.85} r={0.31} h={0.98} />
      </Interactif>
      <group ref={cuillere} position={[-0.95, 0.04, 0.72]}>
        <Interactif {...I('spatule-coupelle', { rayon: 0.5, hauteurNom: 0.5 })}>
          <Spatule charge={actif === 'cuillere' && !arrive ? 3 : 0} couleur={x.couleur} forme={FORME[m.solute]} scale={0.95} />
        </Interactif>
      </group>
      <Afficheur
        film={film}
        titre={`${m.becher} mL d’eau à 20 °C`}
        texte={() => [['ajouté', `${fr(m.ajout)} g`], ['dissous', m.remue ? `${fr(s.dissous, 1)} g` : '?'], ['au fond', m.remue ? `${fr(s.depot, 1)} g` : '?']]}
        l={0.88}
        h={0.53}
        position={[0.92, 0.36, 0.42]}
        rotation={[-0.1, -0.16, 0]}
      />
      {[-0.4, 0.4].map((dx) => (
        <mesh key={dx} position={[0.92 + dx * 0.9, 0.05, 0.4 + dx * 0.16]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.1, 10]} />
          <meshStandardMaterial color="#8b949b" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}
    </>
  );
}
