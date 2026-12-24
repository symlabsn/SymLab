'use client';
// Table d'électricité : on pose les fils un par un, on ferme l'interrupteur, on mesure.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { affiche, bancDe, bornesDe, calibreDe, nomBorne, nomFil, OBJETS, objetDe, PLACES as BRANCHES } from '@/lab-engine/models/electricite/modele';
import { Etiquette, Interactif, Laboratoire, Particules, SceneSVT } from '../svt3d/Ambiance';
import { Moniteur } from '../paillasse/appareils';
import { inox } from '../paillasse/verres';
import { BecherSel, Boussole, Couteau, Croco, Del, LampeDouille, Moteur, Multimetre, ObjetTest, PilePlate, douille } from './Pieces';
import { Gaine, courbeCordon, courbePlan } from './Fils';
import { PLACES, borne3D, couleurFil } from './geometrie';

const AMP = [-2.35, -2.95];
const VOLT = [2.35, -2.95];
const MARQUES = { identique: '4,5 V ; 0,3 A', autre: '4,5 V ; 0,15 A', mystere: 'effacé' };

/** Borne à toucher : anneau quand un fil peut y arriver. */
function Prise({ b, m, actions }) {
  const p = borne3D(b);
  const choisie = m.borne === b;
  const attente = m.borne && !choisie;
  return (
    <Interactif nom={nomBorne(b, m.inverse)} position={p} halo={false} hauteurNom={0.42} onSelect={() => actions.borne(b)}>
      <mesh visible={false}>
        <sphereGeometry args={[0.27, 12, 10]} />
      </mesh>
      {(choisie || attente) && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} renderOrder={9}>
          <torusGeometry args={[choisie ? 0.2 : 0.16, choisie ? 0.035 : 0.022, 10, 36]} />
          <meshBasicMaterial color={choisie ? '#ffcf3a' : '#5aa2ff'} toneMapped={false} depthTest={false} transparent opacity={0.95} />
        </mesh>
      )}
    </Interactif>
  );
}
function FilPose({ f, i, m, r, actions }) {
  const courbe = useMemo(() => courbePlan(f, m.banc, m.banc === 'sens' && [f.a, f.b].sort().join() === 'Db,Mb' ? 0.32 : 0.055), [f, m.banc]);
  const c = couleurFil(f, i, m.inverse);
  const I = r.fils[f.id] ?? 0;
  if (m.amp.fil === f.id) {
    // Le fil est ouvert : le courant passe par l'ampèremètre.
    const [entree, sortie] = m.amp.croise ? [f.b, f.a] : [f.a, f.b];
    return <CordonsAmpere cle={`${entree}${sortie}`} entree={entree} sortie={sortie} I={m.amp.croise ? -I : I} fleches={m.fleches} />;
  }
  return <Gaine courbe={courbe} couleur={c} I={I} fleches={m.fleches} onClick={() => actions.toucherFil(f.id)} />;
}
function CordonsAmpere({ entree, sortie, I, fleches }) {
  const [c1, c2] = useMemo(() => [courbeCordon(borne3D(entree), douille(AMP, -1), 0.7), courbeCordon(borne3D(sortie), douille(AMP, 1), 0.95)], [entree, sortie]);
  return (
    <>
      <Gaine courbe={c1} couleur="#d23a2e" I={I} fleches={fleches} />
      <Gaine courbe={c2} couleur="#23282f" I={-I} fleches={fleches} />
    </>
  );
}
function CordonsVolt({ dipole, croise }) {
  const [c1, c2] = useMemo(() => {
    const [a, b] = bornesDe(dipole);
    return [courbeCordon(borne3D(croise ? b : a), douille(VOLT, -1), 0.45), courbeCordon(borne3D(croise ? a : b), douille(VOLT, 1), 0.6)];
  }, [dipole, croise]);
  return (
    <>
      <Gaine courbe={c1} couleur="#e0533a" rayon={0.03} />
      <Gaine courbe={c2} couleur="#3a4250" rayon={0.03} />
    </>
  );
}
/** Socle à deux pinces ; l'objet testé est serré entre elles. */
function BancPinces({ m }) {
  const o = m.objet;
  const eau = o === 'sel';
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.1, 0.7]} />
        <meshStandardMaterial color="#e9ecef" roughness={0.5} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.95, 0, 0]}>
          <mesh position={[0, 0.32, 0]} material={inox()} castShadow>
            <cylinderGeometry args={[0.035, 0.05, 0.6, 16]} />
          </mesh>
          <group position={[-s * 0.14, 0.62, 0]} rotation={[0, s > 0 ? Math.PI : 0, eau ? -0.5 : 0]}>
            <Croco couleur={s > 0 ? '#23282f' : '#d23a2e'} />
          </group>
        </group>
      ))}
      {eau ? (
        <group position={[0, 0.1, 0]}>
          <BecherSel branche />
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.36, 0.86, 0]} rotation={[0, 0, Math.PI / 2 + s * 0.35]} material={inox()}>
              <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
            </mesh>
          ))}
        </group>
      ) : (
        o && (
          <group position={[0, 0.62, 0]}>
            <ObjetTest id={o} />
          </group>
        )
      )}
    </group>
  );
}
const RANGEE = OBJETS.map((o, i) => [o, [-2.75 + i * 0.75, 0.13, 2.6]]);
function Plateau({ m, actions, sel }) {
  return (
    <group>
      <mesh position={[0.25, 0.035, 2.6]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 0.07, 1.75]} />
        <meshStandardMaterial color="#dfe6ec" roughness={0.45} metalness={0.25} />
      </mesh>
      {RANGEE.map(([o, p]) => (
        <Interactif key={o.id} nom={o.nom} position={p} rayon={0.42} hauteurNom={0.6} actif={sel === 'objets-pinces' && m.objet === o.id} onSelect={() => actions.objet(o.id)}>
          <mesh visible={false}>
            <boxGeometry args={[0.7, 0.5, 1.5]} />
          </mesh>
          {m.objet !== o.id && (o.id === 'sel' ? <group position={[0, -0.05, 0]}><BecherSel /></group> : <group rotation={[0, Math.PI / 2 - 0.12, 0]} position={[0, 0.03, 0]}><ObjetTest id={o.id} /></group>)}
          {m.classement[o.id] && (
            <mesh position={[0, 0, 0.77]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.1, 24]} />
              <meshBasicMaterial color={m.classement[o.id] === 'conducteur' ? '#f0a81b' : '#4a78c9'} toneMapped={false} />
            </mesh>
          )}
        </Interactif>
      ))}
    </group>
  );
}
const POL = 'system-ui, sans-serif';
/** Écran du carnet : ce que l'élève a noté, ou le classement des objets. */
function dessinerCarnet(g, l, h, m) {
  g.fillStyle = '#0d1b2e';
  g.fillRect(0, 0, l, h);
  g.textBaseline = 'middle';
  const titre = (t, x, y, c = '#8fc2ff') => {
    g.fillStyle = c;
    g.font = `800 ${h * 0.074}px ${POL}`;
    g.textAlign = 'left';
    g.fillText(t, x, y);
  };
  const ligne = (t, v, x, y, w) => {
    g.fillStyle = '#dbe8fb';
    g.font = `600 ${h * 0.06}px ${POL}`;
    g.textAlign = 'left';
    g.fillText(t, x, y, w * 0.6);
    g.textAlign = 'right';
    g.fillStyle = '#ffd98a';
    g.fillText(v, x + w, y);
  };
  if (m.banc === 'essai') {
    titre('Conducteurs', l * 0.06, h * 0.12, '#ffc04d');
    titre('Isolants', l * 0.55, h * 0.12);
    for (const [k, x] of [['conducteur', 0.06], ['isolant', 0.55]])
      OBJETS.filter((o) => m.classement[o.id] === k).forEach((o, i) => {
        g.fillStyle = '#dbe8fb';
        g.font = `600 ${h * 0.066}px ${POL}`;
        g.fillText(o.nom, l * x, h * (0.25 + i * 0.09), l * 0.42);
      });
    return;
  }
  if (m.banc === 'sens') {
    titre('Effets du courant', l * 0.06, h * 0.13);
    const vu = (s) => m.sens.includes(s);
    [['Pile à l’endroit', vu('normal') ? 'moteur → ; DEL allumée' : '?'], ['Pile à l’envers', vu('inverse') ? 'moteur ← ; DEL éteinte' : '?'], ['Effet magnétique', 'boussole'], ['Effet lumineux', 'DEL']].forEach(([t, v], i) => ligne(t, v, l * 0.06, h * (0.32 + i * 0.15), l * 0.88));
    return;
  }
  const colonnes = m.banc === 'deux' ? [['serie', 'Série'], ['derivation', 'Dérivation']] : [['simple', 'Une boucle']];
  colonnes.forEach(([n, t], c) => {
    const x = l * (0.04 + c * 0.5);
    titre(t, x, h * 0.1);
    const notes = m.carnet.filter((k) => k.nature === n && (n === 'simple' || k.lampe2 === m.lampe2));
    notes.slice(-9).forEach((k, i) => ligne(`${k.type}  ${k.nom}`, `${affiche(k.v, k.type === 'I' ? 3 : 2)} ${k.type === 'I' ? 'A' : 'V'}`, x, h * (0.22 + i * 0.085), l * (m.banc === 'deux' ? 0.44 : 0.9)));
    if (!notes.length) ligne('rien de noté', '', x, h * 0.24, l * 0.4);
  });
}
function Fumee() {
  return (
    <Particules
      nombre={46}
      taille={0.34}
      couleur="#8d9399"
      opacite={0.34}
      init={(i, p, a, debut) => {
        p.x = (a() - 0.5) * 0.8;
        p.y = 0.9;
        p.z = (a() - 0.5) * 0.3;
        p.vx = (a() - 0.5) * 0.16;
        p.vy = 0.5 + a() * 0.4;
        p.age = debut ? a() * 2.4 : 0;
        p.vie = 1.6 + a();
      }}
      maj={(p, dt) => {
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        return p.age < p.vie;
      }}
    />
  );
}

const large = (a) => (a < 1 ? { position: [0, 10.2, 8.6], cible: [0, 0.2, 0.05] } : { position: [0.15, 7.4, 7.6], cible: [0.15, 0.2, -0.3] });
const serre = (a) => (a < 1 ? { position: [0, 10.4, 8.6], cible: [0, 0.2, -0.5] } : { position: [-0.12, 6.1, 6.75], cible: [-0.12, 0.3, -1] });
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const banc = bancDe(m.banc);
  const a = (id) => sel === id;
  const cal = calibreDe(m.amp.calibre);
  const outil = (id, action) => () => {
    actions.voir(id);
    action?.();
  };
  const fil = m.cables[m.banc].find((f) => f.id === m.amp.fil);
  const X = (d) => PLACES[d];
  return (
    <SceneSVT api={api} cadrage={m.banc === 'essai' ? large : serre} label={`Table d’électricité : ${banc.nom}, interrupteur ${m.ferme ? 'fermé' : 'ouvert'}`} controles={{ min: 2.2, max: 18, polaire: 1.45 }} distanceVise={4}>
      <Laboratoire table={[14, 8.4]} etendueOmbres={6.4} soleil={[-0.4, 0.85, 0.42]} />
      <Interactif nom="Pile plate" position={[X('P')[0], 0, X('P')[1]]} rayon={0.8} hauteurNom={1.75} actif={a('pile-plate')} onSelect={outil('pile-plate')}>
        <PilePlate inverse={m.inverse} court={r.court} />
        {r.court && <Fumee />}
      </Interactif>
      <Interactif nom={`Interrupteur ${m.ferme ? 'fermé' : 'ouvert'}`} position={[X('K')[0], 0, X('K')[1]]} rayon={1} hauteurNom={1.1} actif={a('inter-couteau')} onSelect={outil('inter-couteau', actions.basculer)}>
        <Couteau ferme={m.ferme} />
      </Interactif>
      {banc.dipoles.includes('L1') && (
        <Interactif nom="Lampe L₁" position={[X('L1')[0], 0, X('L1')[1]]} rayon={0.9} hauteurNom={1.35} actif={a('lampe-douille')} onSelect={outil('lampe-douille')}>
          <LampeDouille eclat={r.eclat.L1} devissee={m.devisse.includes('L1')} marque={`L₁ : ${MARQUES.identique}`} />
        </Interactif>
      )}
      {banc.dipoles.includes('L2') && (
        <Interactif nom="Lampe L₂" position={[X('L2')[0], 0, X('L2')[1]]} rayon={0.9} hauteurNom={1.35} actif={a('lampe-douille')} onSelect={outil('lampe-douille')}>
          <LampeDouille eclat={r.eclat.L2} devissee={m.devisse.includes('L2')} marque={`L₂ : ${MARQUES[m.lampe2]}`} />
        </Interactif>
      )}
      {banc.dipoles.includes('X') && (
        <>
          <Interactif nom={m.objet ? objetDe(m.objet).nom : 'Pinces crocodiles'} position={[X('X')[0], 0, X('X')[1]]} rayon={1.2} hauteurNom={1.2} actif={a('objets-pinces')} onSelect={outil('objets-pinces')}>
            <BancPinces m={m} />
          </Interactif>
          <Plateau m={m} actions={actions} sel={sel} />
        </>
      )}
      {banc.dipoles.includes('M') && (
        <Interactif nom="Moteur" position={[X('M')[0], 0, X('M')[1]]} rayon={0.95} hauteurNom={1.6} actif={a('moteur-helice')} onSelect={outil('moteur-helice')}>
          <Moteur tours={r.moteur} />
        </Interactif>
      )}
      {banc.dipoles.includes('D') && (
        <>
          <Interactif nom="DEL et sa résistance" position={[X('D')[0], 0, X('D')[1]]} rayon={0.9} hauteurNom={1.2} actif={a('del-protegee')} onSelect={outil('del-protegee')}>
            <Del allumee={r.del} />
          </Interactif>
          <Interactif nom="Boussole sous le fil" position={[2.52, 0, 0]} rayon={0.62} hauteurNom={0.8} actif={a('boussole-fil')} onSelect={outil('boussole-fil')}>
            <Boussole angle={r.boussole} />
          </Interactif>
        </>
      )}
      <group>
        {m.cables[m.banc].map((f, i) => (
          <FilPose key={`${m.banc}${f.id}${f.a}${f.b}`} {...{ f, i, m, r, actions }} />
        ))}
      </group>
      {banc.dipoles.flatMap(bornesDe).map((b) => (
        <Prise key={b} b={b} m={m} actions={actions} />
      ))}
      <Interactif nom="Ampèremètre" position={[AMP[0], 0, AMP[1]]} rayon={1} hauteurNom={2.1} actif={a('ampere-serie')} onSelect={outil('ampere-serie')}>
        <Multimetre role="A" texte={r.ampere?.texte} unite={cal.unite} depasse={r.ampere?.depasse} calibre={cal.nom} />
      </Interactif>
      <Interactif nom="Voltmètre" position={[VOLT[0], 0, VOLT[1]]} rayon={1} hauteurNom={2.1} actif={a('volt-derivation')} onSelect={outil('volt-derivation')}>
        <Multimetre role="V" texte={r.volt?.texte} unite="V" calibre="20 V" />
      </Interactif>
      {m.volt.dipole && <CordonsVolt dipole={m.volt.dipole} croise={m.volt.croise} />}
      <Interactif nom="Carnet de mesures" position={[0, 0, -3.35]} halo={false} hauteurNom={2.5} actif={a('carnet-elec')} onSelect={outil('carnet-elec')}>
        <Moniteur l={2.7} h={1.8} pied={0.3} incline={-0.24} cle={JSON.stringify([m.banc, m.carnet, m.classement, m.sens, m.lampe2])} dessiner={(g, l, h) => dessinerCarnet(g, l, h, m)} />
      </Interactif>
      {fil && r.ampere && (
        <Etiquette position={[AMP[0], 0.12, AMP[1] + 1.25]} variante="fg-mesure">
          {`I : ${BRANCHES[r.placeAmp] ?? nomFil(fil)}`}
        </Etiquette>
      )}
    </SceneSVT>
  );
}
