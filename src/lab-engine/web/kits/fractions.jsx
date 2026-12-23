'use client';
// Kit « fractions » (Maths 5e, A3) : tartines et gâteaux A et B, recette de beignets.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { ChefHat, Combine, Equal, Layers, Minus, PieChart, Plus, Sandwich, Scissors } from 'lucide-react';
import { moteurFractions } from '@/lab-engine/models/fractions/moteur';
import * as F from '@/lab-engine/models/fractions/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../fractions/Vue2D';
import { creerInteractions } from '../fractions/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const Scene3D = dynamic(() => import('../fractions/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la table en 3D…</div> });
const K = [2, 3, 4, 5];
const OBJET = { pain: 'bandes-fractions', gateau: 'gateaux-ronds', recette: 'recette-beignets' };

function Outils({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const st = (id, label, Icon) => <Bouton id={`scene-${id}`} label={label} Icon={Icon} onClick={() => actions.scene(id)} on={f.scene === id} />;
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur les fractions">
      {st('pain', 'Tartines', Sandwich)}
      {st('gateau', 'Gâteaux', PieChart)}
      {st('recette', 'Recette', ChefHat)}
      <Separateur />
      {f.scene === 'recette' ? (
        <>
          <Bouton id="moins" label="Une personne de moins" Icon={Minus} onClick={() => actions.personnes(f.personnes - 1)} desactive={f.personnes <= F.PERSONNES[0]} />
          <Bouton id="plus" label="Une personne de plus" Icon={Plus} onClick={() => actions.personnes(f.personnes + 1)} desactive={f.personnes >= F.PERSONNES[1]} />
        </>
      ) : (
        <>
          <Bouton id="bande-a" label="A" onClick={() => actions.activer('a')} on={f.active === 'a'} />
          <Bouton id="bande-b" label="B" onClick={() => actions.activer('b')} on={f.active === 'b'} />
          <Separateur />
          {K.map((k) => (
            <Bouton key={k} id={`couper-${k}`} label={`Couper en ${k}`} Icon={Scissors} onClick={() => actions.couper(k)} />
          ))}
          <Separateur />
          {K.map((k) => (
            <Bouton key={k} id={`regrouper-${k}`} label={`Regrouper par ${k}`} Icon={Combine} onClick={() => actions.regrouper(k)} />
          ))}
          <Separateur />
          {f.scene === 'gateau' && <Bouton id="superposer" label="Superposer" Icon={Layers} onClick={() => actions.superposer()} on={f.superposer} />}
          <Bouton id="somme" label="A + B" Icon={Plus} onClick={() => actions.assembler('+')} />
          <Bouton id="difference" label="Retirer B de A" Icon={Minus} onClick={() => actions.assembler('−')} />
        </>
      )}
    </div>
  );
}

function EnCours({ store }) {
  const f = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (f.scene === 'recette') {
    const p = F.part(f);
    const s = F.simplifier(p);
    return <Frise titre={`Pour ${f.personnes} : ${F.texteFrac(p)}${s.d === p.d ? '' : ` = ${s.d === 1 ? s.n : F.texteFrac(s)}`} de la recette`} note={`farine : ${RATIO(p, s)} 600 g, soit ${F.quantites(f)[0].v} g`} />;
  }
  if (f.resultat) {
    const [e, g] = F.encadrement(f.resultat);
    return <Frise titre={`${F.texteFrac(f.a)} ${f.resultat.op} ${F.texteFrac(f.b)} = ${F.texteFrac(f.resultat)}`} note={e === g ? `exactement ${e}` : `entre ${e} et ${g}`} />;
  }
  return <Frise titre={`${F.texteFrac(f.a)} ${r.comparaison} ${F.texteFrac(f.b)}`} note={r.memesParts ? 'mêmes parts : on compare les numérateurs' : 'les parts n’ont pas la même taille'} />;
}
const RATIO = (p, s) => (s.d === 1 ? `${s.n} fois les` : `${F.texteFrac(s)} de`);

function MesuresDirectes({ store }) {
  const f = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (f.scene === 'recette') return F.quantites(f).map((x) => <Carte key={x.id} id={x.id} Icon={ChefHat} titre={x.nom} source={`${F.texteFrac(F.part(f))} de ${x.q} ${x.unite}`} valeur={`${x.v} ${x.unite}`} />);
  const src = (x) => `${x.d} part${x.d > 1 ? 's' : ''} par unité${F.irreductible(x) ? ', irréductible' : ''}`;
  return (
    <>
      <Carte id="a" Icon={Sandwich} titre="Fraction A" source={src(f.a)} valeur={F.texteFrac(f.a)} />
      <Carte id="b" Icon={Sandwich} titre="Fraction B" source={src(f.b)} valeur={F.texteFrac(f.b)} />
      <Carte id="comparaison" Icon={Equal} titre="Comparaison" source={r.memesParts ? 'mêmes parts : compare les nombres de parts' : 'parts de tailles différentes'} valeur={`A ${r.comparaison} B`} />
      {f.resultat && <Carte id="resultat" Icon={f.resultat.op === '+' ? Plus : Minus} titre={f.resultat.op === '+' ? 'A + B' : 'A − B'} source={`entre ${F.encadrement(f.resultat)[0]} et ${F.encadrement(f.resultat)[1]}`} valeur={F.texteFrac(f.resultat)} />}
    </>
  );
}

function Reglages({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const champ = (nom, k, label) => (
    <label className="gf-angle-cible" key={`${nom}${k}`}>
      <span>{label}</span>
      <input type="number" min={k === 'd' ? 1 : 0} max={k === 'd' ? F.D_MAX : 2 * f[nom].d} step="1" inputMode="numeric" value={f[nom][k]} data-reglage={`${nom}-${k}`} onChange={(e) => e.target.value !== '' && actions.choisir(nom, k === 'n' ? Number(e.target.value) : f[nom].n, k === 'd' ? Number(e.target.value) : f[nom].d)} />
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        {f.scene === 'recette' ? (
          <>
            <p className="rg-label">Recette prévue pour 12 personnes</p>
            <Curseur id="personnes" nom="Personnes" valeur={f.personnes} min={F.PERSONNES[0]} max={F.PERSONNES[1]} onChange={actions.personnes} />
            <Puces options={[4, 6, 8, 12, 18, 24].map((x) => [x, String(x)])} valeur={f.personnes} attribut="personnes" onChange={actions.personnes} />
          </>
        ) : (
          <>
            <p className="rg-label">Fraction A</p>
            {champ('a', 'n', 'Parts prises')}
            {champ('a', 'd', 'Parts par unité')}
            <p className="rg-label">Fraction B</p>
            {champ('b', 'n', 'Parts prises')}
            {champ('b', 'd', 'Parts par unité')}
            <p className="gd-note">Au plus {F.D_MAX} parts par unité et deux unités.</p>
          </>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : OBJET[f.scene]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 96" className="gf-schema" role="img" aria-label="2/3 coupé en 4 donne 8/12 ; 3/4 coupé en 3 donne 9/12">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`a${i}`} x={10 + i * 15} y="12" width="15" height="18" fill={i < 8 ? '#6b3b1e' : '#f1dcae'} stroke="#0a2257" strokeWidth="0.8" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`b${i}`} x={10 + i * 15} y="40" width="15" height="18" fill={i < 9 ? '#b3264a' : '#f1dcae'} stroke="#0a2257" strokeWidth="0.8" />
        ))}
        <text x="10" y="76" fontSize="9" fill="#0a2257">2/3 = 8/12 et 3/4 = 9/12, donc 2/3 &lt; 3/4</text>
        <text x="10" y="90" fontSize="9" fill="#0a2257">2/3 + 3/4 = 8/12 + 9/12 = 17/12</text>
      </svg>
      <p className="gd-note">On ne change pas une fraction en multipliant ou en divisant son numérateur et son dénominateur par un même nombre non nul. Pour additionner, on prend d’abord le même dénominateur.</p>
    </>
  );
}

const kitFractions = {
  moteur: moteurFractions,
  Vue3D: Scene3D,
  commandes: true,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Fractions égales',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: false,
  evolution: false,
  libre: 'Mode libre : choisis tes fractions, coupe, superpose, additionne, et adapte la recette.',
};

export default kitFractions;
