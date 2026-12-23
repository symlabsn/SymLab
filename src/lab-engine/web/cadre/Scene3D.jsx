'use client';
// Le cadre de vie en 3D (SVT 5e, L1) : maquettes vivantes d'un quartier de ville, d'un village et
// d'une forêt. Les aménagements se posent et les mois passent : tas d'ordures, eau stagnante,
// arbres et oiseaux affichés sont ceux du modèle. Une épingle par critère de la grille.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { CREUX_PLEIN } from './affichage';
import { CRITERES, LIEUX, NOM_LIEU, REGLES, arbresVisibles, bilan, canalBouche, moisCalendrier, noteJuste } from '@/lab-engine/models/cadre/modele';
import { Etiquette, Exterieur, Halo, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Batiments, BlocTerrain, Circulation, DeuxEpoques, Epingle, Peuplement, Touffes } from '../svt3d/diorama';
import { Mouton } from '../svt3d/ferme';
import { Habitant } from '../svt3d/habitants';
import { COULEUR_NIVEAU, texteMesure } from './affichage';
import { Apparait, Bacs, BordsCanal, Borne, Charrette, EauCanal, EauStagnante, Oiseaux, Pluie, PuitsMini, RouteGoudron, Souche, TasOrdures } from './pieces';
import { ARBRES, BACS, BAS, BATIMENTS, BORNE, CANAL, CHAMP, COUCHES, CREUX, DEMI_ROUTE, L, P, PUITS, REPERES, ROUTE, SERVICES, TAS, couleurSol, hauteur } from './terrains';

export const NIVEAU = -BAS + 0.14;
const PERSONNE = 0.118;
const SOLEIL = [-0.5, 0.7, 0.5];
const F = Object.fromEntries(LIEUX.map((l) => [l, { h: (x, z, t) => hauteur(l, x, z, t), c: (x, z, y, t) => couleurSol(l, x, z, y, t), h0: (x, z) => hauteur(l, x, z, 0) }]));

/** Herbes de chaque milieu (hors route, zone basse, champ et bâtiments). */
const memo = new Map();
const une = (cle, f) => {
  if (!memo.has(cle)) memo.set(cle, f());
  return memo.get(cle);
};
const herbes = (lieu) =>
  une(`h-${lieu}`, () => {
    const r = alea(lieu.length * 5);
    const l = [];
    const n = { ville: 150, village: 620, foret: 1250 }[lieu];
    const c = CREUX[lieu];
    for (let i = 0; i < n * 8 && l.length < n; i++) {
      const x = (r() - 0.5) * (L - 0.2);
      const z = (r() - 0.5) * (P - 0.2);
      if (Math.abs(z - ROUTE[lieu](x)) < 0.28 || Math.hypot((x - c.x) / c.rx, (z - c.z) / c.rz) < 0.92) continue;
      if (x > CANAL[lieu].de && Math.abs(z - CANAL[lieu].z) < 0.16) continue;
      if (lieu === 'village' && Math.abs(x - CHAMP.x) < CHAMP.l / 2 && Math.abs(z - CHAMP.z) < CHAMP.p / 2) continue;
      if (BATIMENTS[lieu].some((b) => Math.hypot(b[1] - x, b[2] - z) < 0.36)) continue;
      l.push({ x, z, y: hauteur(lieu, x, z, 0), e: 0.6 + r() * 0.8, a: r() * 6.28, avant: 1, apres: 1 });
    }
    return l;
  });
const MIL = une('mil', () => {
  const l = [];
  const r = alea(3);
  for (let i = 0; i < 26; i++) for (let j = 0; j < 12; j++) l.push({ x: CHAMP.x - CHAMP.l / 2 + 0.1 + i * 0.148 + r() * 0.03, z: CHAMP.z - CHAMP.p / 2 + 0.1 + j * 0.155, y: hauteur('village', CHAMP.x, CHAMP.z, 0) - 0.01, e: 0.8 + r() * 0.4, a: r() * 6, avant: 1, apres: 1 });
  return l;
});
const ROSEAUX = une('roseaux', () => {
  const r = alea(5);
  const c = CREUX.foret;
  return Array.from({ length: 90 }, () => {
    const a = 2.6 + r() * 3.4;
    const d = 0.86 + r() * 0.14;
    const x = c.x + Math.cos(a) * c.rx * d;
    const z = c.z + Math.sin(a) * c.rz * d;
    return { x, z, y: hauteur('foret', x, z, 0) - 0.02, e: 0.6 + r() * 0.5, a: r() * 6, avant: 1, apres: 1 };
  });
});
/** Taille du mil selon le mois : semé en juillet, mûr en octobre, champ nu le reste du temps. */
const TAILLE_MIL = [0, 0, 0, 0, 0, 0, 0.3, 0.7, 1, 1, 0, 0];

const gens = (lieu, actifs, detail) => {
  const h = F[lieu].h0;
  const q = (x, z, props, i) => <Habitant key={i} taille={PERSONNE} detail={detail} position={[x, h(x, z), z]} phase={i} {...props} />;
  const [bxx, bz] = BORNE[lieu];
  const l = {
    ville: [[-2.3, 0.75, { qui: 'femme', allure: 1, teint: 2, rotation: [0, 1.4, 0] }], [-1.75, 0.76, { qui: 'homme', allure: 0, teint: 1, rotation: [0, 1.7, 0] }], [3.4, 0.86, { qui: 'femme', allure: 4, teint: 0, rotation: [0, 1.6, 0], pose: 'montrer' }], [0.1, 1.4, { qui: 'enfant', allure: 0, teint: 3, rotation: [0, 0.4, 0] }], [0.32, 1.46, { qui: 'enfant', allure: 2, teint: 1, rotation: [0, 2.6, 0] }], [-0.3, -0.75, { qui: 'homme', allure: 2, teint: 4, rotation: [0, -1, 0] }], [-3.3, -0.72, { qui: 'femme', allure: 2, teint: 1, rotation: [0, 2, 0], pose: 'porter' }]],
    village: [[-0.9, -0.55, { qui: 'femme', allure: 0, teint: 2, rotation: [0, 0.3, 0], pose: 'laver' }], [-0.35, -0.35, { qui: 'enfant', allure: 1, teint: 1, rotation: [0, 2, 0] }], [0.05, -0.45, { qui: 'enfant', allure: 3, teint: 0, rotation: [0, 3.5, 0] }], [2.6, -0.55, { qui: 'homme', allure: 2, teint: 3, rotation: [0, -1.4, 0], pose: 'assis' }], [-2.2, 1.35, { qui: 'homme', allure: 3, teint: 1, rotation: [0, -2.4, 0] }], [1.25, 2.1, { qui: 'enfant', allure: 0, teint: 2, rotation: [0, 0, 0], pose: 'montrer' }]],
    foret: [],
  }[lieu];
  const eau = actifs.includes('eau')
    ? [[bxx - 0.22, bz + 0.12, { qui: 'femme', allure: 3, teint: 3, rotation: [0, 0.4, 0], pose: 'puiser' }], [bxx + 0.32, bz + 0.1, { qui: 'enfant', allure: 4, teint: 0, rotation: [0, 2.7, 0] }]]
    : lieu === 'village'
      ? [[PUITS.village[0] - 0.24, PUITS.village[1] + 0.1, { qui: 'femme', allure: 3, teint: 3, rotation: [0, 0.3, 0], pose: 'puiser' }]]
      : [];
  const bois = actifs.includes('coupe') ? [[ARBRES[lieu][0].x + 0.35, ARBRES[lieu][0].z + 0.25, { qui: 'homme', allure: 4, teint: 2, rotation: [0, 2.6, 0], pose: 'puiser' }]] : [];
  return [...l, ...eau, ...bois].map(([x, z, p], i) => q(x, z, p, i));
};
const TROUPEAU = [[0.35, 2.75, 0.3], [0.62, 3.05, 1.1], [0.95, 2.7, -0.5], [0.15, 3.15, 2.4], [1.1, 3.3, 0.2], [0.75, 3.45, -0.9]];

/** Une maquette complète, sans ses épingles. */
export function MaquetteCadre({ lieu, e, detail = 'loin' }) {
  const { qualite } = useAmbiance();
  const f = F[lieu];
  const b = bilan(lieu, e);
  const a = (x) => e.actifs.includes(x);
  const mois = moisCalendrier(e);
  const c = CREUX[lieu];
  const voie = useMemo(
    () => (x, sens) => {
      const z = ROUTE[lieu](x) + sens * 0.09;
      return [f.h0(x, z) + 0.014, z];
    },
    [lieu, f],
  );
  const { tailles, souches } = useMemo(() => {
    const v = arbresVisibles(lieu, e);
    const n0 = ARBRES[lieu].length - 18;
    const t = ARBRES[lieu].map((_, i) => {
      if (i < n0) return i >= n0 - v.debout ? 1 : 0;
      const k = i - n0;
      if (k < v.adultes) return 1;
      const age = v.jeunes[k - v.adultes];
      return age === undefined ? 0 : 0.26 + age * 0.05;
    });
    return { tailles: t, souches: ARBRES[lieu].slice(0, n0 - v.debout) };
  }, [lieu, e]);
  const mil = mois <= 4 || mois >= 10 ? 0 : TAILLE_MIL[mois];
  const voitures = { ville: ['taxi', 'car', 'voiture', 'taxi', 'voiture', 'car'], village: a('route') ? ['car', 'voiture'] : [], foret: a('route') ? ['voiture', 'taxi', 'car', 'voiture'] : [] }[lieu];
  return (
    <DeuxEpoques cible={a('canal') ? 1 : 0}>
      <BlocTerrain l={L} p={P} bas={BAS} hauteur={f.h} couleur={f.c} couches={COUCHES[lieu]} eau="#6f7a55" />
      <Batiments liste={BATIMENTS[lieu]} sol={f.h0} />
      <Peuplement arbres={ARBRES[lieu]} tailles={tailles} />
      {souches.map((s) => (
        <Souche key={`${s.x}${s.z}`} position={[s.x, s.y, s.z]} rotation={[0, s.a, 0]} />
      ))}
      <Touffes type={lieu === 'foret' ? 'verte' : 'herbe'} l={herbes(lieu)} />
      <EauStagnante creux={c} plein={CREUX_PLEIN(lieu, e, b)} niveaux={lieu === 'foret' ? [-0.3, 0.1] : [c.fond - 0.02, 0.235]} teinte={lieu === 'foret' ? '#5f7f63' : '#8a8158'} />
      {a('canal') && (
        <>
          <BordsCanal {...CANAL[lieu]} l={L} sol={f.h0} />
          <EauCanal {...CANAL[lieu]} l={L} y={c.fond - 0.07} coule={b.pluie > 0 || lieu === 'foret'} bouche={canalBouche(e)} />
        </>
      )}
      <RouteGoudron l={L} route={ROUTE[lieu]} sol={f.h0} demi={DEMI_ROUTE} on={a('route')} />
      {voitures.length > 0 && <Circulation key={voitures.length} voie={voie} l={L} de={-5.8} voitures={voitures} />}
      {TAS[lieu].map(([x, z], i) => (
        <TasOrdures key={i} n={i} on={i < b.tas} brule={b.tas > 5 && i % 3 === 0} position={[x, f.h0(x, z), z]} />
      ))}
      <Apparait on={a('collecte')}>
        {BACS[lieu].map(([x, z]) => (
          <Bacs key={x} position={[x, f.h0(x, z), z]} />
        ))}
      </Apparait>
      {a('collecte') && <Charrette route={ROUTE[lieu]} sol={f.h0} />}
      <Apparait on={a('eau')} position={[BORNE[lieu][0], f.h0(...BORNE[lieu]), BORNE[lieu][1]]}>
        <Borne />
      </Apparait>
      {PUITS[lieu] && <PuitsMini position={[PUITS[lieu][0], f.h0(...PUITS[lieu]), PUITS[lieu][1]]} />}
      <Apparait on={a('services')} position={[SERVICES[lieu][0][1], 0, SERVICES[lieu][0][2]]}>
        <group position={[-SERVICES[lieu][0][1], 0, -SERVICES[lieu][0][2]]}>
          <Batiments liste={SERVICES[lieu]} sol={f.h0} />
        </group>
      </Apparait>
      {lieu === 'village' && (
        <>
          {mil > 0 && (
            <group position={[0, hauteur('village', CHAMP.x, CHAMP.z, 0) * (1 - mil), 0]} scale={[1, mil, 1]}>
              <Touffes type="mil" l={MIL} />
            </group>
          )}
          {TROUPEAU.slice(0, qualite === 'haute' ? 6 : 3).map(([x, z, r], i) => (
            <Mouton key={i} detail="loin" robe={i % 3 === 1 ? 'pie' : 'touabire'} anim={i % 2 ? 'broute' : 'rumine'} phase={i} position={[x, f.h0(x, z), z]} rotation={[0, r, 0]} scale={0.16} />
          ))}
        </>
      )}
      {lieu === 'foret' && <Touffes type="typha" l={ROSEAUX} />}
      <Oiseaux nombre={b.especes} />
      {gens(lieu, e.actifs, detail)}
      {b.pluie > 0 && <Pluie l={L} p={P} force={Math.min(1, 0.25 + b.pluie / 170)} />}
    </DeuxEpoques>
  );
}

function Repere({ c, m, lieu, choisi, onSelect }) {
  const [x, z, h] = REPERES[lieu][c];
  const note = m.grille[lieu][c];
  const b = bilan(lieu, m.etats[lieu]);
  const y = hauteur(lieu, x, z, 0);
  return (
    <Interactif position={[x, 0, z]} onSelect={onSelect} nom={REGLES[c].nom} hauteurNom={h + 0.3} halo={false} actif={choisi}>
      <mesh position={[0, (y + h) / 2, 0]}>
        <cylinderGeometry args={[0.24, 0.24, Math.max(0.2, h - y), 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <Epingle haut={h} couleur={note ? COULEUR_NIVEAU[note.choix] : '#ffc527'} choisi={choisi} ok={noteJuste(m, lieu, c)} />
      {choisi && (
        <>
          <group position={[0, Math.max(0, y) + 0.05, 0]}>
            <Halo rayon={c === 'evacuation' ? 1 : 0.5} actif />
          </group>
          <Etiquette position={[0, h + 0.34, 0]} variante="cu-tag cu-tag--choisi">
            {texteMesure(c, b.valeurs[c])}
          </Etiquette>
        </>
      )}
    </Interactif>
  );
}

const AU_SOL = {
  ville: { position: [0.35, 0.66, 1.95], cible: [-2.9, 0.22, 1.75] },
  village: { position: [1.2, 0.66, 4.3], cible: [0.2, 0.32, -0.6] },
  foret: { position: [2.75, 0.66, 3.05], cible: [0.5, 0.2, 0.7] },
};
const cadrageDe = (lieu, point) => (aspect) => {
  const a = Math.max(0.45, aspect);
  if (point === 'ciel') {
    const d = Math.max(P / 0.64, L / (0.6 * a));
    return { position: [0.2, NIVEAU + d, 0.6], cible: [0.2, NIVEAU, 0] };
  }
  if (point === 'sol') {
    const { position: p, cible: c } = AU_SOL[lieu];
    return { position: [p[0], p[1] + NIVEAU, p[2] + (a < 0.8 ? 0.9 : 0)], cible: [c[0], c[1] + NIVEAU, c[2]] };
  }
  const d = Math.max(12, 18.3 / a);
  return { position: [d * 0.1, NIVEAU + d * 0.56, d * 0.83], cible: [0.5, NIVEAU - 0.55, 0.45] };
};

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra?.critere ?? null);
  const { lieu, point } = m;
  const e = m.etats[lieu];
  const mm = bilan(lieu, e).pluie;
  const cadrage = useMemo(() => cadrageDe(lieu, point), [lieu, point]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={`Maquette en 3D : ${NOM_LIEU[lieu].nom}`} controles={{ min: 0.4, max: 34, polaire: 1.56 }} distanceVise={5} exposition={0.95}>
      <Exterieur key={mm >= 70 ? 'gris' : 'clair'} soleil={SOLEIL} etendueOmbres={8} intensite={mm >= 70 ? 1.9 : 3.5} brume={mm >= 70 ? [26, 90] : [45, 140]} />
      <group position={[0, NIVEAU, 0]}>
        <MaquetteCadre key={lieu} lieu={lieu} e={e} detail={point === 'sol' ? 'auto' : 'loin'} />
        {CRITERES.map((c) => (
          <Repere key={`${lieu}-${c}`} c={c} m={m} lieu={lieu} choisi={choisi === c} onSelect={() => actions.choisirCritere(c)} />
        ))}
      </group>
    </SceneSVT>
  );
}
