'use client';
// Kit « circuit simple » (PC 4e, P5).
import dynamic from 'next/dynamic';
import { ArrowRight, Cable, CircleDot, Gauge, Lightbulb, NotebookPen, Power, RefreshCw, RotateCcw, Scissors, Shuffle, Unplug, Zap } from 'lucide-react';
import { moteurElectricite } from '@/lab-engine/models/electricite/moteur';
import * as M from '@/lab-engine/models/electricite/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../electricite/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../electricite/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);

function gestes(o) {
  const regler = (patch) => o.faire((m) => M.regler(m, patch));
  const fils = () => o.m().cables[o.m().banc];
  /** Alerte de court-circuit, prioritaire sur les autres messages. */
  const danger = () => o.r().court && (o.dire('Court-circuit : un chemin sans récepteur relie les deux bornes de la pile. Elle chauffe très vite : ouvre l’interrupteur ou retire ce fil.', 'attention'), true);
  const etat = () => {
    const [m, r] = [o.m(), o.r()];
    if (danger()) return;
    if (!m.ferme) return o.dire('Interrupteur ouvert : le courant ne passe pas.');
    if (m.banc === 'essai') return a.direObjet();
    if (m.banc === 'sens') return o.dire(r.moteur > 0 ? 'Le moteur tourne dans un sens, la DEL brille et l’aiguille de la boussole est déviée.' : r.moteur < 0 ? 'Le moteur tourne dans l’autre sens, la DEL reste éteinte et l’aiguille dévie de l’autre côté.' : 'Rien ne tourne : vérifie que les fils forment une boucle.', r.moteur ? 'succes' : 'attention');
    const n = [r.eclat.L1, r.eclat.L2].filter(Boolean).length;
    if (!r.Ipile) return o.dire(m.devisse.length ? 'La boucle est coupée à la lampe dévissée : aucun courant.' : 'La lampe ne brille pas : il manque un fil, ou la boucle n’est pas fermée.', 'attention');
    return o.dire(n === 2 ? 'Les deux lampes brillent.' : n === 1 ? 'Une lampe brille.' : 'Un courant passe, mais trop faible pour éclairer.', 'succes');
  };
  const a = {
    etat,
    banc(id) {
      regler({ banc: id, ferme: false, borne: null, devisse: [], inverse: false, amp: { ...o.m().amp, fil: null }, volt: { ...o.m().volt, dipole: null } });
      o.dire({ simple: 'Touche une borne, puis une autre : un fil les relie. Fais une boucle avec la pile, l’interrupteur et la lampe.', essai: 'Ferme l’interrupteur, puis place chaque objet entre les pinces.', sens: 'Ferme l’interrupteur, observe, puis retourne la pile.', deux: 'Deux lampes : câble-les en série, puis en dérivation.' }[id]);
    },
    borne(b) {
      const m = o.m();
      o.voir('fils-croco');
      if (!m.borne) {
        o.faire((x) => ({ ...x, borne: b }));
        return o.dire(`Fil depuis la ${M.nomBorne(b, m.inverse)} : touche une autre borne.`);
      }
      if (m.borne === b) {
        o.faire((x) => ({ ...x, borne: null }));
        return o.dire('Fil abandonné.');
      }
      const deja = fils().some((f) => M.memeFil(f, m.borne, b));
      const de = m.borne;
      o.faire((x) => M.relier(x, de, b));
      if (deja) return o.dire('Ces deux bornes sont déjà reliées.');
      return danger() || (o.m().ferme ? etat() : o.dire(`Fil posé entre ${M.nomBorne(de, m.inverse)} et ${M.nomBorne(b, m.inverse)}.`));
    },
    toucherFil(id) {
      if (o.extra().pince) {
        o.faire((m) => M.retirerFil(m, id));
        return o.dire('Fil retiré.');
      }
      return a.ampereSur(id);
    },
    pince() {
      o.ui({ pince: !o.extra().pince });
      o.dire(o.extra().pince ? 'Touche le fil à retirer.' : 'Toucher un fil y place de nouveau l’ampèremètre.');
    },
    toutRetirer() {
      o.faire((m) => M.cabler(m, []));
      o.ui({ pince: false });
      o.dire('Tous les fils sont retirés.');
    },
    basculer() {
      o.voir('inter-couteau');
      regler({ ferme: !o.m().ferme });
      etat();
    },
    inverser() {
      o.voir('pile-plate');
      regler({ inverse: !o.m().inverse });
      if (o.m().ferme) etat();
      else o.dire('La pile est retournée : la borne + a changé de côté.');
    },
    objet(id) {
      o.voir('objets-pinces');
      regler({ objet: o.m().objet === id ? null : id });
      a.direObjet();
    },
    direObjet() {
      const x = M.objetDe(o.m().objet);
      if (!x) return o.dire('Rien entre les pinces : le circuit est ouvert à cet endroit.');
      if (!o.m().ferme) return o.dire(`${majuscule(x.nom)} entre les pinces : ferme l’interrupteur.`);
      return o.dire(x.note ?? (x.conducteur ? `${majuscule(x.nom)} : la lampe brille.` : `${majuscule(x.nom)} : la lampe reste éteinte.`), x.conducteur ? 'succes' : 'info');
    },
    suivant() {
      const l = M.OBJETS.map((x) => x.id);
      a.objet(l[(l.indexOf(o.m().objet) + 1) % l.length]);
    },
    classer(t) {
      const x = M.objetDe(o.m().objet);
      if (!x) return o.dire('Place d’abord un objet entre les pinces.', 'attention');
      if (!o.m().ferme) return o.dire('Ferme l’interrupteur avant de conclure.', 'attention');
      o.faire((m) => M.classer(m, t));
      const ok = (t === 'conducteur') === x.conducteur;
      return o.dire(ok ? `Oui : ${x.nom}, ${t}.` : `Regarde mieux la lampe et l’ampèremètre pour l’objet « ${x.nom} ».`, ok ? 'succes' : 'attention');
    },
    monter(type) {
      o.faire((m) => M.cabler(m, M.CABLAGES[type]));
      if (o.m().ferme) etat();
      else o.dire(type === 'serie' ? 'Montage en série : une seule boucle.' : 'Montage en dérivation : chaque lampe a sa branche.');
    },
    devisser(d) {
      o.voir('lampe-douille');
      const dehors = o.m().devisse.includes(d);
      regler({ devisse: dehors ? o.m().devisse.filter((x) => x !== d) : [...o.m().devisse, d] });
      if (danger()) return;
      if (!o.m().ferme) return void o.dire(dehors ? 'Lampe revissée.' : 'Lampe dévissée : ferme l’interrupteur pour voir l’effet.');
      const reste = o.r().eclat.L1 || o.r().eclat.L2;
      o.dire(dehors ? 'Lampe revissée.' : reste ? 'L’autre lampe brille toujours : sa branche forme encore une boucle avec la pile.' : 'Tout s’éteint : la seule boucle est coupée.', 'succes');
    },
    lampe2(v) {
      if (o.m().lampe2 === 'mystere') return o.dire('Le marquage de L₂ est effacé : c’est à toi de la caractériser.', 'attention');
      regler({ lampe2: v });
      return o.dire(v === 'autre' ? 'L₂ porte maintenant 4,5 V ; 0,15 A : elle est différente de L₁.' : 'Les deux lampes sont identiques.');
    },
    ampereSur(id) {
      o.voir('ampere-serie');
      if (id === '') id = null;
      if (id && o.m().verrou && M.placeDuFil(o.m(), id) === 'L2') return o.dire('Cette branche est inaccessible : raisonne avec les autres mesures.', 'attention');
      o.faire((m) => ({ ...m, amp: { ...m.amp, fil: id } }));
      return a.direAmpere();
    },
    direAmpere() {
      const A = o.r().ampere;
      if (!A) return o.dire('Ampèremètre débranché : le fil est remis en place.');
      if (A.depasse) return o.dire('Dépassement de calibre : l’écran affiche « 1 . ». Reviens vite à un calibre plus grand.', 'attention');
      if (A.v < -1e-4) return o.dire('Signe moins : le courant entre par la borne COM. Croise les cordons.', 'attention');
      return o.dire(`Ampèremètre en série : le fil est ouvert et le courant traverse l’appareil. Lecture : ${A.texte} ${A.unite}.`);
    },
    ampere() {
      const l = [...fils().map((f) => f.id).filter((id) => !(o.m().verrou && M.placeDuFil(o.m(), id) === 'L2')), null];
      if (l.length === 1) return o.dire('Pose d’abord des fils : l’ampèremètre s’insère dans un fil.', 'attention');
      const i = l.indexOf(o.m().amp.fil);
      return a.ampereSur(l[(i + 1) % l.length]);
    },
    calibre(id) {
      o.voir('ampere-serie');
      const l = M.CALIBRES.map((c) => c.id);
      o.faire((m) => ({ ...m, amp: { ...m.amp, calibre: id ?? l[(l.indexOf(m.amp.calibre) + 1) % l.length] } }));
      if (o.r().ampere?.depasse) a.direAmpere();
      else o.dire(`Calibre ${M.calibreDe(o.m().amp.calibre).nom}${o.r().ampere ? ` : ${o.r().ampere.texte} ${o.r().ampere.unite}` : ''}.`);
    },
    voltSur(d) {
      o.voir('volt-derivation');
      o.faire((m) => ({ ...m, volt: { ...m.volt, dipole: d || null } }));
      const V = o.r().volt;
      if (!V) return o.dire('Voltmètre débranché.');
      return o.dire(V.v < -1e-3 ? 'Signe moins : la borne V est du côté de la borne − de la pile. Croise les cordons.' : `Voltmètre en dérivation aux bornes : ${M.NOMS_DIPOLES[d]}. Lecture : ${V.texte} V.`, V.v < -1e-3 ? 'attention' : 'info');
    },
    volt() {
      const l = [...M.bancDe(o.m().banc).dipoles, null];
      return a.voltSur(l[(l.indexOf(o.m().volt.dipole) + 1) % l.length]);
    },
    croiser() {
      const [A, V] = [o.r().ampere, o.r().volt];
      const v = V && V.v < -1e-3;
      const i = A && (A.v < -1e-4 || !v);
      if (!A && !V) return o.dire('Branche d’abord un appareil de mesure.', 'attention');
      o.faire((m) => ({ ...m, amp: i ? { ...m.amp, croise: !m.amp.croise } : m.amp, volt: v ? { ...m.volt, croise: !m.volt.croise } : m.volt }));
      return o.dire('Cordons croisés : le signe a changé.');
    },
    noter() {
      const [m, r] = [o.m(), o.r()];
      o.voir('carnet-elec');
      if (!r.ampere && !r.volt) return o.dire('Branche l’ampèremètre ou le voltmètre avant de noter.', 'attention');
      if (!m.ferme || !r.Ipile) return o.dire('Aucun courant ne circule : ferme le circuit avant de noter.', 'attention');
      if (r.ampere?.depasse) return o.dire('Lecture impossible : change de calibre.', 'attention');
      o.faire(M.noter);
      return o.dire(`Noté, montage ${M.NOMS_NATURE[r.nature]} : ${[r.ampere && `I : ${r.ampere.texte} ${r.ampere.unite}`, r.volt && `U : ${r.volt.texte} V`].filter(Boolean).join(' ; ')}.`, 'succes');
    },
    fleches: () => o.faire((m) => ({ ...m, fleches: !m.fleches })),
    diagnostiquer(v) {
      if (!v) return;
      const juste = v === o.m().panne;
      o.faire((m) => ({ ...m, diagnostic: { v, juste } }));
      o.dire(juste ? 'Oui : toute la tension de la pile se retrouve aux bornes de l’élément coupé.' : 'Aux bornes d’un élément en bon état, sans courant, la tension est nulle. Cherche encore.', juste ? 'succes' : 'attention');
    },
    branche2(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris une intensité en ampères.', 'attention'), false;
      const juste = Math.abs(v - 0.2) < 0.006;
      o.faire((m) => ({ ...m, branche2: { v, juste } }));
      o.dire(juste ? 'Oui : I₂ = I − I₁, d’après la loi des nœuds.' : 'Mesure I dans la branche principale et I₁ dans la branche de L₁, puis soustrais.', juste ? 'succes' : 'attention');
      return juste;
    },
    auMateriel(id) {
      const b = o.m().banc;
      if (id === 'objets-pinces' && b !== 'essai') a.banc('essai');
      else if (['moteur-helice', 'del-protegee', 'boussole-fil'].includes(id) && b !== 'sens') a.banc('sens');
      else if (id === 'carnet-elec' && b === 'sens') a.banc('simple');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurElectricite,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, extra, a }) => [
    ...M.BANCS.map((b) => [`banc-${b.id}`, b.nom, { simple: Cable, essai: Unplug, sens: ArrowRight, deux: Lightbulb }[b.id], () => a.banc(b.id), m.banc === b.id]),
    '|',
    ['basculer', m.ferme ? 'Ouvrir l’interrupteur' : 'Fermer l’interrupteur', Power, a.basculer, m.ferme],
    m.banc === 'essai' && ['objet-suivant', 'Objet suivant', RefreshCw, a.suivant],
    m.banc === 'essai' && ['conducteur', 'Conducteur', Zap, () => a.classer('conducteur'), m.classement[m.objet] === 'conducteur'],
    m.banc === 'essai' && ['isolant', 'Isolant', CircleDot, () => a.classer('isolant'), m.classement[m.objet] === 'isolant'],
    m.banc !== 'essai' && ['inverser', 'Retourner la pile', RotateCcw, a.inverser, m.inverse],
    m.banc === 'deux' && ['serie', 'Câbler en série', Cable, () => a.monter('serie')],
    m.banc === 'deux' && ['derivation', 'Câbler en dérivation', Cable, () => a.monter('derivation')],
    m.banc === 'deux' && ['devisser-1', m.devisse.includes('L1') ? 'Revisser L₁' : 'Dévisser L₁', Lightbulb, () => a.devisser('L1'), m.devisse.includes('L1')],
    m.banc === 'deux' && ['devisser-2', m.devisse.includes('L2') ? 'Revisser L₂' : 'Dévisser L₂', Lightbulb, () => a.devisser('L2'), m.devisse.includes('L2')],
    '|',
    ['ampere', 'Déplacer l’ampèremètre', Gauge, a.ampere, !!m.amp.fil],
    ['calibre', `Calibre ${M.calibreDe(m.amp.calibre).nom}`, Gauge, () => a.calibre()],
    ['volt', 'Déplacer le voltmètre', Gauge, a.volt, !!m.volt.dipole],
    ['croiser', 'Croiser les cordons', Shuffle, a.croiser],
    ['noter', 'Noter la mesure', NotebookPen, a.noter],
    '|',
    ['pince', 'Retirer un fil', Scissors, a.pince, !!extra.pince],
    ['tout-retirer', 'Retirer tous les fils', Unplug, a.toutRetirer],
    ['fleches', 'Sens du courant', ArrowRight, a.fleches, m.fleches],
  ],
  frise: ({ m, r }) => [
    m.borne ? `Fil depuis la ${M.nomBorne(m.borne, m.inverse)} : touche une autre borne` : `${M.bancDe(m.banc).nom} : ${M.NOMS_NATURE[r.nature]}`,
    r.court ? 'danger : la pile chauffe' : m.ferme ? (r.Ipile ? 'le courant circule' : 'aucun courant : la boucle est coupée') : 'interrupteur ouvert',
  ],
  cartes: ({ m, r }) => [
    ['intensite', Gauge, 'Intensité I', m.amp.fil ? `ampèremètre en série, ${M.PLACES[r.placeAmp] ?? 'dans un fil'}` : 'ampèremètre débranché', r.ampere ? `${r.ampere.texte} ${r.ampere.unite}` : '—'],
    ['tension', Zap, 'Tension U', m.volt.dipole ? `aux bornes : ${M.NOMS_DIPOLES[m.volt.dipole]}` : 'voltmètre débranché', r.volt ? `${r.volt.texte} V` : '—'],
    m.banc === 'essai' ? ['classes', CircleDot, 'Objets bien classés', 'conducteur ou isolant', `${M.bienClasses(m.classement).length} sur ${M.OBJETS.length}`] : m.banc === 'sens' ? ['boussole', ArrowRight, 'Déviation de la boussole', 'effet magnétique', `${fr(Math.abs(r.boussole), 0)}°`] : ['nature', Cable, 'Montage', 'reconnu d’après les fils', M.NOMS_NATURE[r.nature]],
  ],
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="banc" nom="Montage" valeur={m.banc} options={M.BANCS.map((b) => [b.id, b.nom])} onChange={a.banc} />
      {m.banc === 'essai' && <Puces attribut="objet" options={M.OBJETS.map((x) => [x.id, x.nom])} valeur={m.objet} onChange={a.objet} />}
      {m.banc === 'deux' && m.lampe2 !== 'mystere' && <Choix id="lampe2" nom="Lampe L₂" valeur={m.lampe2} options={[['identique', 'identique à L₁ (0,3 A)'], ['autre', 'différente (0,15 A)']]} onChange={a.lampe2} />}
      <Choix id="amp" nom="Ampèremètre dans le fil" valeur={m.amp.fil ?? ''} options={[['', 'débranché'], ...m.cables[m.banc].map((f) => [f.id, M.nomFil(f)])]} onChange={a.ampereSur} />
      <Choix id="calibre" nom="Calibre" valeur={m.amp.calibre} options={M.CALIBRES.map((c) => [c.id, c.nom])} onChange={a.calibre} />
      <Choix id="volt" nom="Voltmètre aux bornes" valeur={m.volt.dipole ?? ''} options={[['', 'débranché'], ...M.bancDe(m.banc).dipoles.map((d) => [d, M.NOMS_DIPOLES[d]])]} onChange={a.voltSur} />
      {m.panne && <Choix id="diagnostic" nom="L’élément en panne est" valeur={m.diagnostic?.v ?? ''} options={[['', '…'], ...M.bancDe(m.banc).dipoles.map((d) => [d, M.NOMS_DIPOLES[d]])]} onChange={a.diagnostiquer} />}
      {m.verrou && <Saisie champs={[['v', 'Intensité dans L₂, en A', 'decimal']]} bouton="Vérifier" geste="branche2" onValide={({ v }) => a.branche2(v)} />}
      {r.nature === 'derivation' && m.banc === 'deux' && <p className="gd-note">Branche principale : celle de la pile et de l’interrupteur. Les autres branches portent chacune une lampe.</p>}
    </>
  ),
  objet: (m) => ({ essai: 'objets-pinces', sens: 'moteur-helice' })[m.banc] ?? 'pile-plate',
  schemaTitre: 'Série et dérivation',
  schema: () => (
    <>
      <svg viewBox="0 0 250 130" className="gf-schema" role="img" aria-label="Schémas de deux lampes en série et en dérivation">
        {[0, 128].map((x, i) => (
          <g key={x} fill="none" stroke="#16203a" strokeWidth="1.8">
            <path d={`M${x + 50} 96H${x + 12}V22H${x + 34}M${x + 48} 22H${x + (i ? 108 : 108)}V96H${x + 58}`} />
            <path d={`M${x + 34} 22l13 -8`} />
            <path d={`M${x + 50} 84v24`} />
            <path d={`M${x + 58} 90v12`} strokeWidth="4" />
            {i === 0
              ? [[78, 22], [108, 58]].map(([a, b]) => <g key={a}><circle cx={x + a} cy={b} r="9" fill="#ffe08a" /><path d={`M${x + a - 6} ${b - 6}l12 12m0 -12l-12 12`} /></g>)
              : [[108, 58], [72, 58]].map(([a, b]) => <g key={a}>{a === 72 && <path d={`M${x + 72} 22V96`} />}<circle cx={x + a} cy={b} r="9" fill="#ffe08a" /><path d={`M${x + a - 6} ${b - 6}l12 12m0 -12l-12 12`} /></g>)}
          </g>
        ))}
        <text x="60" y="124" fontSize="11" fontWeight="800" textAnchor="middle">Série</text>
        <text x="188" y="124" fontSize="11" fontWeight="800" textAnchor="middle">Dérivation</text>
        <text x="44" y="82" fontSize="11" fontWeight="800">+</text>
        <text x="172" y="82" fontSize="11" fontWeight="800">+</text>
      </svg>
      <p className="gd-note">En série : même intensité partout, et U = U₁ + U₂. En dérivation : I = I₁ + I₂, et la même tension aux bornes de chaque branche. L’ampèremètre se branche en série, le voltmètre en dérivation.</p>
    </>
  ),
  libre: 'Mode libre : pose tes propres fils, mélange les montages et mesure partout.',
});
