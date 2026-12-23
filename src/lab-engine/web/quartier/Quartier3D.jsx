'use client';
// Station « quartier » (SVT 6e, L9 à L11) : douze familles dans leurs cours, le puits, le poste de
// santé, les eaux stagnantes. Les mesures de prévention apparaissent là où l'élève les installe ;
// l'état de chaque habitant vient du modèle.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { alea } from '@/lab-engine/models/choix/modele';
import { complete } from '@/lab-engine/models/quartier/modele';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { MurEnceinte, Sol } from '../svt3d/objets';
import * as V from '../svt3d/village';
import { COULEUR, COUR, ETENDUE, GITES, MAISONS, POSTE, PUITS, habitant, place } from './disposition';

const TERRAIN = [32, 23];
const plat = () => 0;
/** Herbes sèches hors des cours et des passages. */
function zoneHerbes(r) {
  for (;;) {
    const x = (r() - 0.5) * TERRAIN[0];
    const z = (r() - 0.5) * TERRAIN[1];
    if (Math.abs(x) < ETENDUE.x && Math.abs(z) < ETENDUE.z) continue;
    return [x, z];
  }
}
const autourMare = (g) => (r) => {
  const a = r() * Math.PI * 2;
  const d = 1.25 + r() * 0.45;
  return [g.x + Math.cos(a) * d, g.z + Math.sin(a) * d];
};
function Decor() {
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={plat} type="sable" tuile={3.2} />
      <Herbes zone={zoneHerbes} nombre={900} hauteur={[0.12, 0.4]} graine={31} sol={plat} />
      {GITES.slice(8).map((g, i) => (
        <Herbes key={i} zone={autourMare(g)} nombre={170} hauteur={[0.2, 0.55]} teintes="verte" graine={51 + i} sol={plat} />
      ))}
      <Neem position={[-3.6, 0, -10.4]} graine={12} densite={0.9} scale={0.95} />
      <Neem position={[12.6, 0, -9.6]} graine={5} densite={0.9} scale={0.85} />
      <Neem position={[-13.2, 0, -7.4]} graine={8} densite={0.8} scale={0.8} />
      <MurEnceinte position={[8.6, 0, -10.6]} longueur={9} hauteur={1.6} />
    </>
  );
}

const vitesseMarche = (c) => (groupe, t) => {
  const w = c.v / ((c.a + c.b) / 2);
  const a = t * w + c.d;
  groupe.position.set(Math.cos(a) * c.a, 0, Math.sin(a) * c.b);
  groupe.rotation.y = Math.atan2(-Math.cos(a) * c.b, -Math.sin(a) * c.a);
  return c.v;
};

/** Un habitant à sa place ; l'enfant qui joue marche autour de la cour. */
function Personne({ i, etat, nuit, repos, detail }) {
  const h = habitant(i);
  const p = useMemo(() => place(i, etat, { nuit, repos }), [i, etat, nuit, repos]);
  const suivre = useMemo(() => (p.marche ? vitesseMarche(p.marche) : null), [p]);
  // Changer de rôle (marcher, dormir) replace le corps ; sinon l'attitude passe en douceur.
  return <Habitant key={p.marche ? 'marche' : 'place'} {...h} pose={p.pose} detail={detail} suivre={suivre} position={p.marche ? [p.marche.x, 0, p.marche.z] : [p.x, p.y, p.z]} rotation={[0, p.r, 0]} />;
}

/** Œufs d'ascaris agrandis, dispersés sur le sol souillé. */
function OeufsSol({ nombre }) {
  const places = useMemo(() => {
    const r = alea(4242);
    return Array.from({ length: 70 }, () => {
      const m = MAISONS[Math.floor(r() * 12)];
      return { x: m.x + (r() - 0.5) * 4.2, z: m.z + COUR + 0.4 + r() * 2.2, couleur: '#9a6a2c' };
    });
  }, []);
  const points = useMemo(() => places.slice(0, nombre), [places, nombre]);
  return <V.Reperes points={points} rayon={0.07} />;
}

export default function Quartier3D({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const { qualite } = useAmbiance();
  const { maladie, poses } = q;
  const nuit = maladie === 'paludisme' && Boolean(extra.nuit);
  const maison = extra.maison ?? null;
  const ici = (id, k) => poses[id]?.includes(k) ?? false;
  const repos = maladie !== 'ascaridiase';
  const reperes = useMemo(
    () =>
      r.personnes.flatMap((e, i) => {
        if (e === 'sain') return [];
        const p = place(i, e, { nuit, repos });
        if (nuit) return [];
        // L'enfant qui marche est suivi par un repère posé au milieu de son trajet.
        return [{ x: p.marche ? p.marche.x : p.x, z: p.marche ? p.marche.z : p.z, couleur: COULEUR[e] }];
      }),
    [r.personnes, nuit, repos],
  );
  const parMaison = useMemo(() => MAISONS.map((_, m) => r.personnes.slice(m * 5, m * 5 + 5).filter((e) => e === 'malade').length), [r.personnes]);
  const trajets = useMemo(() => {
    if (!nuit) return [];
    const x = alea(77);
    return GITES.flatMap((g, k) => {
      if (poses.eaux?.includes(k)) return [];
      const proches = MAISONS.map((m, i) => ({ i, d: Math.hypot(m.x - g.x, m.z - g.z) })).sort((a, b) => a.d - b.d);
      return Array.from({ length: k > 7 ? 6 : 4 }, (_, j) => {
        const m = MAISONS[proches[j % 3].i];
        const filet = ici('moustiquaires', proches[j % 3].i);
        // Devant une maison équipée, le moustique tourne dehors sans atteindre les dormeurs.
        return { de: [g.x + x() - 0.5, 0.35, g.z + x() - 0.5], vers: [m.x + (x() - 0.5) * 2, filet ? 2.9 : 1.2, m.z + (filet ? 1.9 : 0.4)] };
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nuit, poses]);
  return (
    <>
      <Exterieur soleil={nuit ? [0.5, 0.8, 0.35] : [-0.5, 0.75, 0.5]} etendueOmbres={15} sol="sable" trou={TERRAIN} intensite={3.9} nuit={nuit} />
      <Decor />
      {MAISONS.map((m, k) => {
        const s = k % 2 ? -1 : 1;
        const ouverte = maison === k;
        const malades = parMaison[k];
        return (
          <group key={k} position={[m.x, 0, m.z]}>
            <Interactif onSelect={() => actions.toucherMaison(k)} nom={`Maison ${k + 1} : 5 habitants${q.jour && repos ? `, ${malades} malade${malades > 1 ? 's' : ''}` : ''}`} rayon={2.15} hauteurNom={2.9} actif={ouverte} halo={!ouverte}>
              <V.Maison n={k} ouverte={ouverte} nuit={nuit} filets={ici('moustiquaires', k)} />
            </Interactif>
            <group position={[0, 0, COUR]}>
              <V.Mobilier variante={k} />
              <V.Natte position={[-0.72 * s, 0, 1.25]} />
              {ici('moustiquaires', k) && !nuit && <V.FiletQuiSeche position={[2.05 * s, 0, 0.35]} rotation={[0, 0.25 * s, 0]} />}
              {ici('mains', k) && <V.LaveMains position={[-2.0 * s, 0, 0.35]} />}
              {ici('legumes', k) && <V.LegumesLaves position={[1.75 * s, 0, 1.75]} />}
              {ici('eau', k) && <V.EauTraitee position={[-0.62 * s, 0, 0.2]} />}
            </group>
            {ici('latrines', k) && <V.Latrine position={[2.3 * s, 0, -0.55]} />}
          </group>
        );
      })}
      {r.personnes.map((e, i) => {
        // La nuit, on ne montre que les dormeurs de la maison ouverte.
        if (nuit && maison !== Math.floor(i / 5)) return null;
        return <Personne key={i} i={i} etat={e} nuit={nuit} repos={repos} detail={qualite === 'haute' && maison === Math.floor(i / 5) ? 'proche' : 'loin'} />;
      })}
      <V.Reperes points={reperes} />
      {maladie === 'paludisme' &&
        GITES.map((g, k) => {
          const vide = ici('eaux', k);
          const choisi = extra.gite === k;
          return (
            <group key={k}>
              <Interactif position={[g.x, 0, g.z]} onSelect={() => actions.toucherGite(k)} nom={`${V.NOM_GITE[g.type]}${vide ? ' : plus d’eau' : ''}`} rayon={V.rayonGite(g.type) * 1.25} hauteurNom={0.7} actif={choisi}>
                <V.EauStagnante type={g.type} vide={vide} larves={choisi} graine={k + 1} />
              </Interactif>
              {choisi && !vide && (
                <Etiquette position={[g.x, 0.75, g.z]} variante="cu-tag">
                  larves de moustique (agrandies)
                </Etiquette>
              )}
            </group>
          );
        })}
      {maladie === 'ascaridiase' && <OeufsSol nombre={Math.min(70, Math.round(r.milieu / 6))} />}
      <Interactif position={[POSTE.x, 0, POSTE.z]} onSelect={() => actions.toucherPoste()} nom="Poste de santé" rayon={2.7} hauteurNom={3.7} actif={extra.poste} halo={false}>
        <V.PosteSante ouvert={ici('soins', 0) || ici('deparasitage', 0)} />
      </Interactif>
      <Habitant qui="homme" allure={0} teint={2} pose={ici('soins', 0) || ici('deparasitage', 0) ? 'montrer' : 'debout'} position={[POSTE.x - 0.85, 0.1, POSTE.z + 1.9]} rotation={[0, -Math.PI / 2 + 0.3, 0]} detail={qualite === 'haute' && extra.poste ? 'proche' : 'loin'} />
      <Interactif position={[PUITS.x, 0, PUITS.z]} onSelect={() => actions.toucherPuits()} nom="Puits du quartier" rayon={1.5} hauteurNom={2.5} halo={false}>
        <V.Puits souille={maladie === 'cholera' ? Math.min(1, r.milieu / 25) : 0} />
      </Interactif>
      {trajets.length > 0 && <V.Nuee trajets={trajets} taille={maison === null ? 2.1 : 0.8} />}
      {nuit && complete(q, 'eaux') && (
        <Etiquette position={[0, 3.2, 0.9]} variante="cu-tag">
          Presque plus de moustiques : il ne reste que les deux mares
        </Etiquette>
      )}
    </>
  );
}
