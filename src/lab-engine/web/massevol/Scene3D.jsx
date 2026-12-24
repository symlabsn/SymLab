'use client';
// Paillasse « masse volumique » : balance et éprouvette pour les solides et les liquides, puis la
// colonne de quatre liquides où l'on lâche des objets.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { COUCHES, LACHERS, SOLIDES, TABLE, TABLE_LIQUIDES, V_EAU, arret, nomLiquide, rangees, rhoLiquide } from '@/lab-engine/models/massevol/modele';
import { Etiquette, Interactif, Laboratoire, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { revolution } from '../svt3d/geometrie';
import { bois, repeter } from '../svt3d/textures';
import { materiauLiquide, useVerre } from '../svt3d/verrerie';
import { doux } from '../commun/progres';
import { Moniteur } from '../paillasse/appareils';
import { BalanceElectronique, Eprouvette, Flacon, GrandBecher, PLATEAU, inox } from '../paillasse/verres';
import Objet, { DEMI } from './Objets';

const POLICE = 'system-ui, sans-serif';
const H100 = 2.6;
const FOND = 0.085;
const EP = [1.12, 0, 0.35];
const BAL = [-1.35, 0, 0.25];
export const TEINTES = { huile: '#e8bf2c', alcool: '#8fd3a0', eau: '#4a96d6', mer: '#7fc0d8', inconnu: '#e9dcf5', glycerine: '#e9dcf5', sirop: '#a3203f' };

/** Déplacement en trois temps : on lève, on passe au-dessus, on descend. */
function Voyage({ cible, direct = false, duree = 1.1, children }) {
  const ref = useRef();
  const e = useRef({ de: cible, vers: cible, k: 1, direct: true });
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const cle = cible.join();
  useEffect(() => {
    const p = ref.current.position;
    if (e.current.vers.join() === cle) {
      p.set(...cible);
      return;
    }
    e.current = { de: p.toArray(), vers: cible, k: anime ? 0 : 1, direct };
    if (!anime) p.set(...cible);
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, anime]);
  useFrame((_, dt) => {
    const s = e.current;
    if (s.k >= 1) return;
    s.k = Math.min(1, s.k + Math.min(dt, 0.05) / (s.direct ? 0.6 : duree));
    const { de, vers, k } = s;
    if (s.direct) ref.current.position.set(...de.map((a, i) => a + (vers[i] - a) * doux(k)));
    else {
      const haut = Math.max(de[1], vers[1], 3.55);
      const [a, b, c] = [Math.min(1, k / 0.3), Math.min(1, Math.max(0, (k - 0.25) / 0.4)), Math.max(0, (k - 0.62) / 0.38)];
      ref.current.position.set(de[0] + (vers[0] - de[0]) * doux(b), c > 0 ? haut + (vers[1] - haut) * doux(c) : de[1] + (haut - de[1]) * doux(a), de[2] + (vers[2] - de[2]) * doux(b));
    }
    invalidate();
  });
  return <group ref={ref}>{children}</group>;
}
/** Valeur transmise avec un retard, pour laisser l'objet arriver. */
function useRetard(v, ms) {
  const [x, setX] = useState(v);
  const { anime } = useAmbiance();
  useEffect(() => {
    if (!anime) return setX(v), undefined;
    const t = setTimeout(() => setX(v), ms);
    return () => clearTimeout(t);
  }, [v, ms, anime]);
  return x;
}
function Etagere({ l, x = 0 }) {
  const tex = useMemo(() => repeter(bois('fonce'), l / 1.2, 1), [l]);
  return (
    <mesh position={[x, 0.15, -1.45]} castShadow receiveShadow>
      <boxGeometry args={[l, 0.3, 0.85]} />
      <meshStandardMaterial {...tex} roughness={0.6} />
    </mesh>
  );
}
function Table({ titre, lignes, ...props }) {
  return (
    <Moniteur
      l={1.6}
      h={2}
      pied={0.3}
      cle={titre}
      dessiner={(g, l, h) => {
        g.fillStyle = '#fdfbf4';
        g.fillRect(0, 0, l, h);
        g.fillStyle = '#0a2257';
        g.fillRect(0, 0, l, h * 0.15);
        g.fillStyle = '#fff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = `800 ${h * 0.055}px ${POLICE}`;
        g.fillText(titre, l / 2, h * 0.05, l * 0.94);
        g.font = `600 ${h * 0.045}px ${POLICE}`;
        g.fillText('en g/cm³', l / 2, h * 0.11);
        const p = (h * 0.8) / lignes.length;
        lignes.forEach((t, i) => {
          const y = h * 0.18 + p * (i + 0.5);
          if (i % 2) {
            g.fillStyle = '#e8eef7';
            g.fillRect(0, y - p / 2, l, p);
          }
          g.fillStyle = '#16203a';
          g.font = `600 ${h * 0.058}px ${POLICE}`;
          g.textAlign = 'left';
          g.fillText(t.nom, l * 0.06, y, l * 0.62);
          g.textAlign = 'right';
          g.font = `800 ${h * 0.062}px ${POLICE}`;
          g.fillText(fr(t.rho), l * 0.94, y);
        });
      }}
      {...props}
    />
  );
}

const place = (i) => [-2.62 + i * 0.5, 0.3, -1.4];
function Solides({ m, r, actions, sel }) {
  const niv = useRetard(r.niveau, 780);
  const aff = useRetard(r.balance, 1000);
  const flotte = r.solide.rho < 1;
  const surface = FOND + (r.niveau / 100) * H100;
  const ou = {
    table: (id) => {
      const [x, y, z] = place(SOLIDES.findIndex((s) => s.id === id));
      return [x, y + DEMI[id], z];
    },
    balance: (id) => [BAL[0], PLATEAU + DEMI[id], BAL[2] - 0.12],
    eprouvette: (id) => [EP[0], flotte ? (m.enfonce ? surface - 0.12 - DEMI[id] : surface + DEMI[id] * 0.52) : FOND + DEMI[id], EP[2]],
  };
  return (
    <>
      <Etagere l={4.3} x={-0.85} />
      <Interactif nom="Balance de précision" position={BAL} rayon={1.2} halo={false} hauteurNom={1.2} actif={sel === 'balance-tare'} onSelect={() => actions.voir('balance-tare')}>
        <BalanceElectronique texte={aff.toFixed(1).replace('.', ',')} />
      </Interactif>
      <Interactif nom="Éprouvette de 100 mL" position={EP} rayon={0.6} halo={false} hauteurNom={3.3} actif={sel === 'eprouvette-deplacement'} onSelect={() => actions.voir('eprouvette-deplacement')}>
        <Eprouvette h={H100} rayon={0.27} v={niv} couleur="#5aa7dc" opacite={0.5} />
      </Interactif>
      {SOLIDES.map((s) => {
        const ici = s.id === m.objet ? m.ou : 'table';
        return (
          <Voyage key={s.id} cible={ou[ici](s.id)} direct={ici === 'eprouvette' && m.enfonce}>
            <Interactif nom={s.nom} rayon={0.32} halo={false} hauteurNom={DEMI[s.id] + 0.3} actif={sel === 'objets-solides' && s.id === m.objet} onSelect={() => actions.prendre(s.id)}>
              <Objet id={s.id} />
              {s.id === m.objet && ici === 'eprouvette' && !flotte && (
                <mesh position={[0, 1.55, 0]}>
                  <cylinderGeometry args={[0.008, 0.008, 3.1 - DEMI[s.id], 6]} />
                  <meshStandardMaterial color="#f4f0e2" />
                </mesh>
              )}
              {s.id === m.objet && m.enfonce && (
                <mesh position={[0, DEMI[s.id] + 0.75, 0]} material={inox()}>
                  <cylinderGeometry args={[0.012, 0.006, 1.6, 10]} />
                </mesh>
              )}
            </Interactif>
            {s.id === m.objet && ici === 'table' && (
              <mesh position={[0, -DEMI[s.id] + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.27, 0.31, 40]} />
                <meshBasicMaterial color="#1f6fe0" transparent opacity={0.9} />
              </mesh>
            )}
          </Voyage>
        );
      })}
      <Interactif nom="Table des masses volumiques" position={[2.35, 0, -1.15]} rotation={[0, -0.24, 0]} halo={false} hauteurNom={2.6} actif={sel === 'table-rho'} onSelect={() => actions.voir('table-rho')}>
        <Table titre="Masse volumique" lignes={TABLE} />
      </Interactif>
    </>
  );
}

function Liquides({ m, r, actions, sel }) {
  const c = TEINTES[m.liquide];
  const aff = useRetard(r.balance, 700);
  return (
    <>
      <Etagere l={4.3} x={-0.85} />
      <Interactif nom="Balance de précision" position={BAL} rayon={1.2} halo={false} hauteurNom={2} actif={sel === 'balance-tare'} onSelect={() => actions.voir('balance-tare')}>
        <BalanceElectronique texte={aff.toFixed(1).replace('.', ',')} />
      </Interactif>
      <Voyage cible={m.becher ? [BAL[0], PLATEAU + 0.01, BAL[2] - 0.12] : [0.05, 0, 1.15]}>
        <GrandBecher rayon={0.42} h={1.05} vmax={100} niveau={m.verse ? 0.5 : 0} couleur={c} opacite={0.6} />
      </Voyage>
      <Interactif nom="Éprouvette de 100 mL" position={EP} rayon={0.6} halo={false} hauteurNom={3.3} actif={sel === 'eprouvette-deplacement'} onSelect={() => actions.voir('eprouvette-deplacement')}>
        <Eprouvette h={H100} rayon={0.27} v={m.verse ? 0 : V_EAU} couleur={c} opacite={0.6} />
      </Interactif>
      {['huile', 'alcool', 'eau', 'mer', 'inconnu'].map((id, i) => (
        <Interactif key={id} nom={nomLiquide(id)} position={[-2.55 + i * 0.76, 0.3, -1.4]} rayon={0.4} hauteurNom={1.05} actif={m.liquide === id} onSelect={() => actions.liquide(id)}>
          <Flacon etiquette={{ huile: 'Huile', alcool: 'Alcool', eau: 'Eau', mer: 'Eau de mer', inconnu: 'X' }[id]} sous={id === 'inconnu' ? 'inconnu' : ''} couleur={TEINTES[id]} r={0.3} h={0.86} />
        </Interactif>
      ))}
      <Interactif nom="Table des masses volumiques" position={[2.35, 0, -1.15]} rotation={[0, -0.24, 0]} halo={false} hauteurNom={2.6} actif={sel === 'table-rho'} onSelect={() => actions.voir('table-rho')}>
        <Table titre="Liquides" lignes={TABLE_LIQUIDES} />
      </Interactif>
    </>
  );
}

const RC = 0.62;
const EPAIS = 0.72;
/** Couche de liquide dont la hauteur et la place s'ajustent en douceur. */
function Couche({ rang, couleur }) {
  const ref = useRef();
  const v = useRef({ y: rang * EPAIS, h: 0 });
  const mat = useMemo(() => materiauLiquide(couleur, 0.62), [couleur]);
  const { anime } = useAmbiance();
  useFrame(({ invalidate }, dt) => {
    const s = v.current;
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 2.6) : 1;
    if (Math.abs(rang * EPAIS - s.y) + Math.abs(EPAIS - s.h) > 5e-4) invalidate();
    s.y += (rang * EPAIS - s.y) * k;
    s.h += (EPAIS - s.h) * k;
    ref.current.position.y = 0.1 + s.y + s.h / 2;
    ref.current.scale.y = Math.max(0.001, s.h);
  });
  return (
    <mesh ref={ref} material={mat} renderOrder={3}>
      <cylinderGeometry args={[RC - 0.025, RC - 0.025, 0.992, 56]} />
    </mesh>
  );
}
/** Place de l'objet : posé au fond, ou flottant à la surface de la première couche plus dense. */
function hauteurLacher(l, colonne) {
  const c = arret(l.rho, colonne);
  if (c === 'fond') return 0.12 + DEMI[l.id];
  const i = rangees(colonne).indexOf(c);
  return 0.1 + (i + 1) * EPAIS + DEMI[l.id] * (1 - 2 * Math.min(0.9, l.rho / rhoLiquide(c)));
}
function Colonne({ m, actions, sel }) {
  const verre = useVerre({ opacite: 0.09, bord: 0.6 });
  const [cyl, pied] = useMemo(() => [revolution([[0, 0.09], [RC - 0.03, 0.08], [RC, 0.11], [RC, 3.35], [RC + 0.05, 3.4]], 56), revolution([[0, 0], [1, 0], [1.02, 0.03], [0.96, 0.07], [0.6, 0.09], [0, 0.09]], 48)], []);
  const ordre = rangees(m.colonne);
  return (
    <>
      <Etagere l={3} x={-1.55} />
      <Interactif nom="Colonne à liquides" position={[0.35, 0, 0.1]} rayon={1.1} halo={false} hauteurNom={3.8} actif={sel === 'colonne-liquides'} onSelect={() => actions.voir('colonne-liquides')}>
        <mesh geometry={pied} castShadow receiveShadow>
          <meshPhysicalMaterial color="#1d4f8f" roughness={0.35} clearcoat={0.6} />
        </mesh>
        <mesh geometry={cyl} material={verre} renderOrder={6} />
        {ordre.map((c, i) => (
          <Couche key={c} rang={i} couleur={TEINTES[c]} />
        ))}
        {ordre.map((c, i) => (
          <Etiquette key={c} position={[1.05, 0.1 + (i + 0.5) * EPAIS, 0]}>
            {`${c === 'sirop' ? 'sirop' : c === 'huile' ? 'huile' : nomLiquide(c)}`}
          </Etiquette>
        ))}
      </Interactif>
      {COUCHES.map((c, i) => (
        <Interactif key={c} nom={nomLiquide(c)} position={[-2.6 + i * 0.7, 0.3, -1.4]} rayon={0.42} hauteurNom={1.05} actif={false} onSelect={() => actions.verserCouche(c)}>
          <Flacon etiquette={{ sirop: 'Sirop', eau: 'Eau', huile: 'Huile', alcool: 'Alcool' }[c]} sous={`${fr(rhoLiquide(c))} g/cm³`} couleur={TEINTES[c]} r={0.32} h={0.9} niveau={m.colonne.includes(c) ? 0.12 : 0.75} />
        </Interactif>
      ))}
      {LACHERS.map((l, i) => {
        const parti = m.laches.includes(l.id);
        const a = (i / LACHERS.length) * Math.PI * 2 + 0.7;
        return (
          <Voyage key={l.id} duree={2.6} cible={parti ? [0.35 + 0.3 * Math.cos(a), hauteurLacher(l, m.colonne), 0.1 + 0.3 * Math.sin(a)] : [-2.1 + i * 0.4, DEMI[l.id], 0.95]}>
            <Interactif nom={l.nom} rayon={0.22} hauteurNom={0.45} actif={m.lacher === l.id && !parti} onSelect={() => actions.choisirLacher(l.id)}>
              <Objet id={l.id} />
            </Interactif>
          </Voyage>
        );
      })}
    </>
  );
}

const larges = {
  solides: (a) => ({ position: [0.12, 3.9, Math.max(8.9, 7.7 / Math.min(1, a))], cible: [0.12, 0.95, 0] }),
  liquides: (a) => ({ position: [0.12, 3.7, Math.max(8.9, 7.7 / Math.min(1, a))], cible: [0.12, 0.95, 0] }),
  colonne: (a) => ({ position: [-0.35, 3.1, Math.max(7.8, 6.8 / Math.min(1, a))], cible: [-0.35, 1.45, 0] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const pres = m.pres && m.poste !== 'colonne';
  const y = FOND + (r.niveau / 100) * H100;
  const cadrage = useMemo(() => (pres ? () => ({ position: [EP[0] + 0.05, y, EP[2] + 2.7], cible: [EP[0] + 0.05, y, EP[2]] }) : larges[m.poste]), [pres, y, m.poste]);
  const Vue = { solides: Solides, liquides: Liquides, colonne: Colonne }[m.poste];
  return (
    <SceneSVT api={api} cadrage={cadrage} label={`Paillasse masse volumique, poste ${m.poste}`} controles={{ min: 1.6, max: 14, polaire: 1.75 }} distanceVise={4}>
      <Laboratoire table={[12, 7]} etendueOmbres={5} soleil={[-0.45, 0.8, 0.55]} />
      <Vue key={m.poste} m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
