'use client';
// Kit « château d'eau » (Maths 3e, A6).
import dynamic from 'next/dynamic';
import { Clock, Coins, Droplets, FastForward, MapPin, RotateCcw, Rewind, TrendingUp, Variable } from 'lucide-react';
import { ecrireAffine, moteurChateau } from '@/lab-engine/models/chateau/moteur';
import * as M from '@/lab-engine/models/chateau/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../chateau/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../chateau/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['simple', 'Une seule étape'], ['mystere', 'La cuve mystère'], ['journee', 'Une journée en trois étapes'], ['tarifs', 'Deux formules de prix']];
const ERREURS = {
  image: 'Remplace x par 5 dans V(x) = ax + b.',
  antecedent: 'Résous l’équation ax + b = 42.',
  droite: 'Fais deux relevés. a = différence des volumes ÷ différence des heures, puis b = V(x) − ax.',
  morceau1: 'Coefficient : pompe − robinets. Remplace ensuite x par l’heure de début de l’intervalle pour trouver b.',
  morceau2: 'Cherche d’abord le volume au début du troisième intervalle.',
  egalite: 'Résous 200x + 3 000 = 500x.',
};

function gestes(o) {
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    regler(k, v) {
      o.voir(k === 'conso' ? 'borne-fontaine' : k === 'pompe' ? 'pompe-solaire' : 'chateau-cuve');
      o.faire((m) => M.regler(m, k, v));
    },
    temps(t) {
      const n = o.m().resolues.length;
      o.faire((m) => M.allerA(m, t));
      const m = o.m();
      if (m.resolues.length > n) {
        const c = m.resolues.at(-1);
        if (c === 'monte') o.dire('Le volume augmente : le coefficient est positif, la droite monte.', 'info');
        else if (c === 'descend') o.dire('Le volume diminue : le coefficient est négatif, la droite descend.', 'info');
        if (c === 'sature') o.dire(o.r().volume ? 'La cuve est pleine : l’eau déborde et le volume reste à 60 m³.' : 'La cuve est vide : le volume reste à 0.', 'attention');
        else if (c === 'journee') o.dire('Trois segments de pentes différentes : l’application est affine par intervalles.', 'succes');
      }
    },
    relever() {
      o.voir('tableau-volume');
      o.faire(M.relever);
      o.dire(`Relevé : V(${fr(o.m().t)}) = ${fr(o.r().volume)} m³.`, 'info');
    },
    mystere: (i) => o.faire((m) => M.changerMystere(m, i)),
    etape: (i, patch) => o.faire((m) => M.reglerEtape(m, i, patch)),
    achat(v) {
      o.faire((m) => M.acheter(m, v));
      const [a, b] = o.r().prix;
      o.dire(a === b ? `Pour ${o.m().achat} m³, les deux formules coûtent ${fr(a)} F.` : `Pour ${o.m().achat} m³, la formule ${a < b ? 'A' : 'B'} est moins chère de ${fr(Math.abs(a - b))} F.`, 'info');
    },
    repondre(q, v) {
      if (v.some((x) => !Number.isFinite(x))) return o.dire('Écris des nombres, par exemple −3 ou 2,5.', 'attention'), false;
      const m = o.m();
      if (!M.attendu(m, q)) return o.dire('Avec ces réglages, la cuve n’atteint pas ce volume avant 12 h.', 'attention'), false;
      const ok = M.juste(m, q, v);
      o.faire((k) => M.repondre(k, q, v));
      const dit = q === 'image' ? `V(5) = ${fr(v[0])}` : q === 'antecedent' ? `l’antécédent de 42 est ${fr(v[0])}` : q === 'egalite' ? `les prix sont égaux pour ${fr(v[0])} m³` : `V(x) = ${ecrireAffine(v[0], v[1])}`;
      o.dire(ok ? `Juste : ${dit}.` : `Pas encore. ${ERREURS[q]}`, ok ? 'succes' : 'attention');
      return ok;
    },
  };
}
const Coefs = ({ q, bouton, a, cle }) => <Saisie key={cle} champs={[['a', 'a =', 'text'], ['b', 'b =', 'text']]} bouton={bouton} geste={`verifier-${q}`} onValide={(v) => a.repondre(q, [lire(v.a), lire(v.b)])} />;

export default fabriquerKit({
  moteur: moteurChateau,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    m.mode === 'tarifs'
      ? [
          ['moins', 'Un m³ de moins', Rewind, () => a.achat(m.achat - 1), false, m.achat <= 0],
          ['plus', 'Un m³ de plus', FastForward, () => a.achat(m.achat + 1), false, m.achat >= 20],
        ]
      : [
          ['debut', 'Revenir à 0 h', RotateCcw, () => a.temps(0), false, m.t === 0],
          ['avancer', 'Avancer d’une heure', FastForward, () => a.temps(m.t + 1), false, m.t >= M.DUREE],
          ['fin', 'Aller à 12 h', Clock, () => a.temps(M.DUREE), false, m.t >= M.DUREE],
          '|',
          ['relever', 'Faire un relevé', MapPin, a.relever],
        ],
  frise: ({ m, r }) => (m.mode === 'tarifs' ? [`${m.achat} m³ achetés dans le mois`, `formule A : ${fr(r.prix[0])} F ; formule B : ${fr(r.prix[1])} F`] : [`À x = ${fr(m.t)} h, V(x) = ${fr(r.volume)} m³`, m.mode === 'mystere' ? 'débits cachés' : r.a > 0 ? `+${fr(r.a)} m³ chaque heure` : r.a < 0 ? `${fr(r.a)} m³ chaque heure` : 'volume constant']),
  cartes: ({ m, r }) => {
    if (m.mode === 'tarifs') return M.TARIFS.map((t, i) => [`prix-${t.id}`, Coins, t.nom, `${ecrireAffine(t.a, t.b)}`, `${fr(r.prix[i])} F`]);
    const k = r.morceaux.find((p) => m.t < p.jusqua) ?? r.morceaux.at(-1);
    const cache = m.mode === 'mystere';
    return [
      ['temps', Clock, 'Temps', 'x', `${fr(m.t)} h`],
      ['volume', Droplets, 'Volume', 'image de x', `${fr(r.volume)} m³`],
      ['coef', TrendingUp, 'Coefficient', 'pompe − robinets', cache ? '?' : `${fr(r.a)} m³/h`],
      ['expr', Variable, 'Expression', `de ${fr(k.de)} h à ${fr(k.jusqua)} h`, cache ? '?' : ecrireAffine(k.a, k.b)],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Situation" valeur={m.mode} options={MODES} onChange={a.mode} />
      {m.mode === 'simple' && (
        <>
          <Curseur id="pompe" nom="Débit de la pompe" valeur={m.pompe} texte={`${fr(m.pompe)} m³/h`} min={0} max={8} pas={0.5} onChange={(v) => a.regler('pompe', v)} />
          <Curseur id="conso" nom="Débit des robinets" valeur={m.conso} texte={`${fr(m.conso)} m³/h`} min={0} max={8} pas={0.5} onChange={(v) => a.regler('conso', v)} />
          <Curseur id="depart" nom="Volume de départ" valeur={m.depart} texte={`${fr(m.depart)} m³`} min={0} max={M.CUVE} pas={1} onChange={(v) => a.regler('depart', v)} />
        </>
      )}
      {m.mode === 'mystere' && <Choix id="mystere" nom="Cuve" valeur={String(m.mystere)} options={M.MYSTERES.map((_, i) => [String(i), `Cuve mystère ${i + 1}`])} onChange={(v) => a.mystere(Number(v))} />}
      {m.mode === 'journee' &&
        m.etapes.map((e, i) => (
          <fieldset key={i} className="rg-etape">
            <legend>Étape {i + 1} : de {i ? m.etapes[i - 1].jusqua : 0} h à {e.jusqua} h</legend>
            {i < 2 && <Curseur id={`fin-${i}`} nom="Fin de l’étape" valeur={e.jusqua} texte={`${e.jusqua} h`} min={i + 1} max={i ? 11 : 10} pas={1} onChange={(v) => a.etape(i, { jusqua: v })} />}
            <Curseur id={`pompe-${i}`} nom="Pompe" valeur={e.pompe} texte={`${fr(e.pompe)} m³/h`} min={0} max={8} pas={0.5} onChange={(v) => a.etape(i, { pompe: v })} />
            <Curseur id={`conso-${i}`} nom="Robinets" valeur={e.conso} texte={`${fr(e.conso)} m³/h`} min={0} max={8} pas={0.5} onChange={(v) => a.etape(i, { conso: v })} />
          </fieldset>
        ))}
      {m.mode !== 'tarifs' ? (
        <Curseur id="temps" nom="Heure x" valeur={m.t} texte={`${fr(m.t)} h`} min={0} max={M.DUREE} pas={0.25} onChange={a.temps} />
      ) : (
        <Curseur id="achat" nom="Volume acheté" valeur={m.achat} texte={`${m.achat} m³`} min={0} max={20} pas={1} onChange={a.achat} />
      )}
      {m.mode === 'simple' && (
        <>
          <Saisie key="image" champs={[['v', 'V(5) =', 'text']]} bouton="Vérifier" geste="verifier-image" onValide={(v) => a.repondre('image', [lire(v.v)])} />
          <Saisie key="antecedent" champs={[['v', 'Heure où V(x) = 42 :', 'text']]} bouton="Vérifier" geste="verifier-antecedent" onValide={(v) => a.repondre('antecedent', [lire(v.v)])} />
        </>
      )}
      {m.mode === 'mystere' && <Coefs q="droite" cle={`d${m.mystere}`} bouton="Vérifier V(x) = ax + b" a={a} />}
      {m.mode === 'journee' && (
        <>
          <p className="gd-note">Deuxième intervalle, V(x) = ax + b :</p>
          <Coefs q="morceau1" cle="m1" bouton="Vérifier l’intervalle 2" a={a} />
          <p className="gd-note">Troisième intervalle :</p>
          <Coefs q="morceau2" cle="m2" bouton="Vérifier l’intervalle 3" a={a} />
        </>
      )}
      {m.mode === 'tarifs' && <Saisie champs={[['v', 'Volume pour un prix égal (m³) :', 'text']]} bouton="Vérifier" geste="verifier-egalite" onValide={(v) => a.repondre('egalite', [lire(v.v)])} />}
    </>
  ),
  objet: (m) => (m.mode === 'tarifs' ? 'borne-fontaine' : 'chateau-cuve'),
  schemaTitre: 'Lire a et b sur la droite',
  schema: () => (
    <>
      <svg viewBox="0 0 220 124" className="gf-schema" role="img" aria-label="La droite coupe l’axe vertical en b ; elle monte de a quand x augmente de 1">
        <path d="M30 8V108H212" stroke="#33404d" strokeWidth="2.500" fill="none" />
        <path d="M30 84L200 16" stroke="#1553c1" strokeWidth="3.500" />
        <circle cx="30" cy="84" r="5" fill="#d2622f" />
        <text x="22" y="88" fontSize="14" fontWeight="800" textAnchor="end" fill="#d2622f">b</text>
        <path d="M90 60H140V40" stroke="#1f8a4d" strokeWidth="2.500" fill="none" />
        <text x="115" y="75" fontSize="12" fontWeight="800" textAnchor="middle" fill="#1f8a4d">1</text>
        <text x="152" y="56" fontSize="14" fontWeight="800" textAnchor="middle" fill="#1f8a4d">a</text>
      </svg>
      <p className="gd-note">b est l’image de 0 ; a est ce qui s’ajoute à chaque fois que x augmente de 1.</p>
    </>
  ),
  libre: 'Mode libre : change les débits et suis le volume.',
});
