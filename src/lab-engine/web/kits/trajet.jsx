'use client';
// Kit « proportionnalité » (Maths 5e, A4) : plan à l'échelle et moto, balance du marché, deux tarifs
// de livraison, dosage du bissap. L'ardoise range les mesures et trace leur graphique.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bike, Clock, CupSoda, Droplet, Flower2, Map as Carte2, Minus, Package, Percent, Plus, RotateCcw, Ruler, Scale, Wallet } from 'lucide-react';
import { moteurTrajet } from '@/lab-engine/models/trajet/moteur';
import * as T from '@/lab-engine/models/trajet/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../trajet/Vue2D';
import { creerInteractions } from '../trajet/interactions';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Curseur, Frise, Materiel, Puces, Separateur } from './commun';

const { ECHELLES, LIEUX, PRODUITS, VITESSE } = T;
const Scene3D = dynamic(() => import('../trajet/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const OBJET = { quartier: 'plan-quartier', marche: 'balance-cadran', livraison: 'motos-livreurs', bissap: 'carafes-bissap' };
const fr = (x) => String(x).replace('.', ',');

function Outils({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const st = (id, label, Icon) => <Bouton id={`scene-${id}`} label={label} Icon={Icon} onClick={() => actions.scene(id)} on={p.scene === id} />;
  const pm = (k, pas, nom, Icon) => (
    <>
      <Bouton id={`${k}-moins`} label={`Retirer ${nom}`} Icon={Minus} onClick={() => actions.ajouter(k, -pas)} />
      <Bouton id={`${k}-plus`} label={`Ajouter ${nom}`} Icon={Icon} onClick={() => actions.ajouter(k, pas)} />
    </>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes sur la situation">
      {st('quartier', 'Quartier', Carte2)}
      {st('marche', 'Marché', Scale)}
      {st('livraison', 'Livraison', Package)}
      {st('bissap', 'Bissap', CupSoda)}
      <Separateur />
      {p.scene === 'quartier' && (
        <>
          <Bouton id="regle" label="Poser la règle" Icon={Ruler} onClick={() => actions.regle()} on={p.regle} />
          <Bouton id="minute" label="Rouler 1 min" Icon={Bike} onClick={() => actions.avancer(1)} />
          <Bouton id="cinq-minutes" label="Rouler 5 min" Icon={Bike} onClick={() => actions.avancer(5)} />
          <Bouton id="repartir" label="Repartir" Icon={RotateCcw} onClick={() => actions.repartir()} />
        </>
      )}
      {p.scene === 'marche' && (
        <>
          {pm('masse', 0.5, '500 g', Plus)}
          <Bouton id="masse-kilo" label="Ajouter 1 kg" Icon={Plus} onClick={() => actions.ajouter('masse', 1)} />
          <Bouton id="vider" label="Vider le plateau" Icon={RotateCcw} onClick={() => actions.doser('masse', 0)} />
        </>
      )}
      {p.scene === 'livraison' && (
        <>
          <Bouton id="km-moins" label="Reculer d’un km" Icon={Minus} onClick={() => actions.ajouter('km', -1)} />
          <Bouton id="km-plus" label="Rouler 1 km" Icon={Bike} onClick={() => actions.ajouter('km', 1)} />
          <Bouton id="vider" label="Revenir au départ" Icon={RotateCcw} onClick={() => actions.doser('km', 0)} />
        </>
      )}
      {p.scene === 'bissap' && (
        <>
          {pm('eau', 0.5, '0,5 L d’eau', Droplet)}
          <Separateur />
          {pm('fleurs', 10, '10 g de fleurs', Flower2)}
        </>
      )}
    </div>
  );
}

function EnCours({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (p.scene === 'marche') return <Frise titre={`${fr(p.masse)} kg à ${PRODUITS[p.produit].prix} F le kg : ${r.prix} F`} note="note plusieurs pesées, puis compare les quotients prix : masse" />;
  if (p.scene === 'livraison') return <Frise titre={`${p.km} km : A demande ${r.courseA} F, B demande ${r.courseB} F`} note="A : 500 F de départ, puis 100 F par km ; B : 200 F par km" />;
  if (p.scene === 'bissap') return <Frise titre={`${p.fleurs} g pour ${fr(p.eau)} L : ${fr(r.concentration)} g par litre`} note={`carafe modèle : ${T.DOSAGE} g par litre ; la tienne : ${r.gout}`} />;
  return <Frise titre={`${LIEUX[p.depart].nom} → ${LIEUX[p.arrivee].nom}, plan au 1/${p.echelle}`} note={`1 cm sur le plan représente ${p.echelle / 100} m ; moto à ${p.vitesse} km/h`} />;
}

function MesuresDirectes({ store }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (p.scene === 'marche')
    return (
      <>
        <Carte id="masse" Icon={Scale} titre="Masse" source={`${PRODUITS[p.produit].nom.toLowerCase()} sur le plateau`} valeur={`${fr(p.masse)} kg`} />
        <Carte id="prix" Icon={Wallet} titre="Prix à payer" source={`${PRODUITS[p.produit].prix} F le kilogramme`} valeur={`${r.prix} F`} />
      </>
    );
  if (p.scene === 'livraison')
    return (
      <>
        <Carte id="km" Icon={Bike} titre="Distance de la course" source="bornes au bord de la route" valeur={`${p.km} km`} />
        <Carte id="course-a" Icon={Wallet} titre="Livreur A" source="500 F de départ + 100 F par km" valeur={`${r.courseA} F`} />
        <Carte id="course-b" Icon={Wallet} titre="Livreur B" source="200 F par km" valeur={`${r.courseB} F`} />
      </>
    );
  if (p.scene === 'bissap')
    return (
      <>
        <Carte id="eau" Icon={Droplet} titre="Eau" source={`${p.eau * 5} verres de 20 cL`} valeur={`${fr(p.eau)} L`} />
        <Carte id="fleurs" Icon={Flower2} titre="Fleurs de bissap" source="sur la balance" valeur={`${p.fleurs} g`} />
        <Carte id="gout" Icon={CupSoda} titre="Goût" source={`${fr(r.concentration)} g/L, modèle ${T.DOSAGE} g/L`} valeur={r.gout} />
      </>
    );
  return (
    <>
      <Carte id="plan" Icon={Ruler} titre="Longueur sur le plan" source={p.regle ? `${LIEUX[p.depart].nom} → ${LIEUX[p.arrivee].nom}, au mm` : 'pose la règle'} valeur={p.regle ? `${fr(r.planCm)} cm` : '—'} />
      <Carte id="temps" Icon={Clock} titre="Chronomètre" source={`moto à ${p.vitesse} km/h`} valeur={`${p.t} min`} />
      <Carte id="compteur" Icon={Bike} titre="Compteur de la moto" source={r.arrive ? 'arrivée' : 'distance parcourue'} valeur={`${fr(r.parcourue)} m`} />
      <Carte id="pourcentage" Icon={Percent} titre="Part du trajet parcourue" source="parcourue : totale × 100" valeur={`${fr(r.pourcentage)} %`} />
    </>
  );
}

function Reglages({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const lieux = (k, label) => (
    <label className="gf-angle-cible">
      <span>{label}</span>
      <select value={p[k]} data-reglage={k} onChange={(e) => actions.regler(k, e.target.value)}>
        {Object.entries(LIEUX).map(([id, l]) => (
          <option key={id} value={id}>
            {l.nom}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="rg">
      <div className="rg-bloc">
        {p.scene === 'quartier' && (
          <>
            <p className="rg-label">Trajet (quartier fictif)</p>
            {lieux('depart', 'Départ')}
            {lieux('arrivee', 'Arrivée')}
            <label className="gf-angle-cible">
              <span>Échelle du plan</span>
              <select value={String(p.echelle)} data-reglage="echelle" onChange={(e) => actions.regler('echelle', Number(e.target.value))}>
                {ECHELLES.map((e) => (
                  <option key={e} value={String(e)}>{`1/${e}`}</option>
                ))}
              </select>
            </label>
            <Curseur id="vitesse" nom="Vitesse" valeur={p.vitesse} min={VITESSE.min} max={VITESSE.max} pas={VITESSE.pas} texte={`${p.vitesse} km/h`} onChange={(v) => actions.regler('vitesse', v)} />
            <p className="gd-note">Changer un réglage ramène la moto au départ et remet le chronomètre à zéro.</p>
          </>
        )}
        {p.scene === 'marche' && (
          <>
            <p className="rg-label">Produit pesé</p>
            <Puces options={Object.entries(PRODUITS).map(([k, v]) => [k, `${v.nom}, ${v.prix} F/kg`])} valeur={p.produit} attribut="produit" onChange={actions.produit} />
            <Curseur id="masse" nom="Masse" valeur={p.masse} min={T.MASSE.min} max={T.MASSE.max} pas={T.MASSE.pas} texte={`${fr(p.masse)} kg`} onChange={(v) => actions.doser('masse', v)} />
            <p className="gd-note">Prix inventés pour l’atelier.</p>
          </>
        )}
        {p.scene === 'livraison' && (
          <>
            <p className="rg-label">Course</p>
            <Curseur id="km" nom="Distance" valeur={p.km} min={T.KM.min} max={T.KM.max} texte={`${p.km} km`} onChange={(v) => actions.doser('km', v)} />
            <p className="gd-note">Tarifs inventés. Livreur A : 500 F au départ, puis 100 F par kilomètre. Livreur B : 200 F par kilomètre.</p>
          </>
        )}
        {p.scene === 'bissap' && (
          <>
            <p className="rg-label">Ma carafe</p>
            <Curseur id="eau" nom="Eau" valeur={p.eau} min={T.EAU.min} max={T.EAU.max} pas={T.EAU.pas} texte={`${fr(p.eau)} L`} onChange={(v) => actions.doser('eau', v)} />
            <Curseur id="fleurs" nom="Fleurs" valeur={p.fleurs} min={T.FLEURS.min} max={T.FLEURS.max} pas={T.FLEURS.pas} texte={`${p.fleurs} g`} onChange={(v) => actions.doser('fleurs', v)} />
            <p className="gd-note">Carafe modèle : {T.DOSAGE} g de fleurs pour 1 L d’eau (dosage choisi pour l’atelier).</p>
          </>
        )}
      </div>
      <Presentation type={sel && equipement(sel) ? sel : OBJET[p.scene]} />
    </div>
  );
}

function Schema() {
  return (
    <>
      <svg viewBox="0 0 220 104" className="gf-schema" role="img" aria-label="Une droite qui passe par l’origine et une droite qui n’y passe pas">
        {[12, 122].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 10V78H${x + 88}`} fill="none" stroke="#0a2257" strokeWidth="1.6" />
            <line x1={x} y1={i ? 58 : 78} x2={x + 80} y2={i ? 30 : 18} stroke={i ? '#c0392b' : '#17823b'} strokeWidth="2.4" />
            <text x={x + 44} y="96" fontSize="8.5" textAnchor="middle" fill="#0a2257">
              {i ? 'pas proportionnel' : 'proportionnel'}
            </text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Deux grandeurs sont proportionnelles quand on passe toujours de l’une à l’autre en multipliant par le même nombre. Les quotients sont alors égaux et les points sont alignés avec l’origine. À l’échelle 1/E, une longueur réelle est E fois la longueur sur le plan.</p>
    </>
  );
}

const kitTrajet = {
  moteur: moteurTrajet,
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
  schemaTitre: 'Reconnaître la proportionnalité',
  apresEnregistrement: (store) => (m) => store.getState().annoncer('info', `Mesure n° ${m.n} : ${m.donnees?.texte ?? ''}.`),
  graphique: true,
  evolution: false,
  libre: 'Mode libre : change de situation, note tes mesures et regarde si les points sont alignés avec l’origine.',
};

export default kitTrajet;
