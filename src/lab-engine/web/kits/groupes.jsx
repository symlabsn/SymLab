'use client';
// Kit « Le bon sang pour le bon malade » : Landsteiner, globule géant, test de groupe, transfusion (SVT 3e, L9).
import dynamic from 'next/dynamic';
import { Check, Clock, Droplet, Droplets, Dna, FlaskConical, Pause, Play, RotateCcw, Shield, Syringe, Users } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/groupes/modele';
import { direMalade, direPoche, moteurGroupes, signe } from '@/lab-engine/models/groupes/moteur';
import Vue2D from '../groupes/Vue2D';
import { useTic } from '../paillasse/horloge';
import { Choix, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../groupes/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['landsteiner', 'Les mélanges de 1901'], ['globule', 'Le globule géant'], ['test', 'Le test de groupe'], ['transfusion', 'La transfusion']];
const OBJET = { landsteiner: 'plaque-porcelaine', globule: 'hematie-geante', test: 'carte-test', transfusion: 'mannequin-perfuse' };
const OUI = [['oui', 'présent'], ['non', 'absent']];
const ou = (l) => (l.length ? l.join(', ') : 'aucun');

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return !apres.refus;
  };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    puits: (s, h) => { const m = o.m(); if (m.serum === s && m.hematies === h && !M.estFait(m)) return faire(M.melanger, 'plaque-porcelaine'); return faire((x) => M.choisirPuits(x, s, h), 'plaque-porcelaine'); },
    melanger: () => faire(M.melanger, 'plaque-porcelaine'),
    ligne: (s) => faire((m) => M.verserLigne(M.choisirPuits(m, s, 1)), 'sangs-savants'),
    nommer: (n, g) => faire((m) => M.nommer(m, n, g), 'plaque-porcelaine'),
    verifier: () => faire(M.verifierNoms, 'plaque-porcelaine'),
    vider: () => faire(M.viderPlaque, 'plaque-porcelaine'),
    antigene: (x) => faire((m) => M.basculer(m, 'antigenes', x), 'hematie-geante'),
    anticorps: (x) => faire((m) => M.basculer(m, 'anticorps', x), 'anticorps-abo'),
    rhesus: () => faire(M.basculerRhesus, 'hematie-geante'),
    valider: () => faire(M.valider, 'hematie-geante'),
    malade: (p) => faire((m) => M.choisirMalade(m, p), 'carte-test'),
    deposer: () => faire(M.deposer, 'carte-test'),
    verser: (t) => faire((m) => M.verser(m, t), 'serums-tests'),
    regarder: (t) => faire((m) => M.regarder(m, t), 'carte-test'),
    balancer: () => faire(M.balancer, 'carte-test'),
    noter: (x) => faire((m) => M.noter(m, x), 'carte-test'),
    receveur: (r) => faire((m) => M.choisirReceveur(m, r), 'mannequin-perfuse'),
    poche: (p) => faire((m) => M.choisirPoche(m, p), 'poches-sang'),
    ouvrir: () => faire(M.ouvrir, 'mannequin-perfuse'),
    garde: () => faire(M.nouvelleGarde, 'mannequin-perfuse'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurGroupes,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    if (m.poste === 'landsteiner') return [['melanger', 'Mélanger', Droplet, a.melanger], ['ligne', `Verser le sérum ${m.serum} partout`, Droplets, () => a.ligne(m.serum)], '|', ['verifier', 'Vérifier les groupes', Check, a.verifier, m.nomsVus && r.noms === 5], ['vider', 'Nettoyer la plaque', RotateCcw, a.vider]];
    if (m.poste === 'globule') return [['agA', 'Antigène A', Dna, () => a.antigene('A'), m.antigenes.A], ['agB', 'Antigène B', Dna, () => a.antigene('B'), m.antigenes.B], '|', ['acA', 'Anti-A', Shield, () => a.anticorps('A'), m.anticorps.A], ['acB', 'Anti-B', Shield, () => a.anticorps('B'), m.anticorps.B], '|', ['valider', 'Valider le groupe', Check, a.valider]];
    if (m.poste === 'test') return [['deposer', 'Déposer le sang', Syringe, a.deposer, m.sang], ...M.LISTE_TESTS.map((t) => [`verser${t}`, t === 'T' ? 'Témoin' : `Anti-${t}`, Droplet, () => a.verser(t), m.verses.includes(t)]), '|', ['balancer', m.marche ? 'Pause' : 'Balancer', m.marche ? Pause : Play, a.balancer, m.marche]];
    return [['ouvrir', 'Ouvrir la perfusion', Syringe, a.ouvrir, m.marche], '|', ...M.LISTE_MALADES.map((x) => [`malade-${x}`, M.MALADES[x].nom, Users, () => a.receveur(x), m.receveur === x]), '|', ['garde', 'Nouvelle garde', RotateCcw, a.garde]];
  },
  frise: ({ m, r }) => [{ landsteiner: 'Pourquoi des sangs forment-ils des amas ?', globule: 'Qu’est-ce qui distingue les groupes ?', test: 'Comment trouver le groupe d’un malade ?', transfusion: 'Quelle poche pour quel malade ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'landsteiner')
      return [
        ['godet', Droplet, 'Godet choisi', `sérum ${m.serum}, globules ${m.hematies}`, r.fait ? (r.amas ? 'des amas' : 'pas d’amas') : 'à mélanger'],
        ['faits', Droplets, 'Mélanges faits', `${r.serums} sérum${r.serums > 1 ? 's' : ''} utilisé${r.serums > 1 ? 's' : ''}`, `${m.puits.length} / 25`],
        ['noms', Users, 'Groupes des savants', m.nomsVus ? (r.noms === 5 ? 'tout est juste' : 'à corriger') : 'à vérifier', m.nomsVus ? `${r.noms} / 5` : `${Object.keys(m.noms).length} donnés`],
      ];
    if (m.poste === 'globule')
      return [
        ['ag', Dna, 'Antigènes', `rhésus ${m.rhesus ? 'positif : D présent' : 'négatif : D absent'}`, ou(r.c.ag)],
        ['ac', Shield, 'Anticorps', 'dans le plasma', ou(r.c.ac.map((x) => `anti-${x}`))],
        ['etat', Check, 'Ce sang', r.c.auto ? 'les globules se collent' : r.c.existe ? `groupe ${r.c.groupe}` : 'il manque un anticorps', r.c.auto ? 'impossible' : r.c.existe ? 'possible' : 'incomplet'],
        ['trouves', Users, 'Groupes construits', m.trouves.join(', ') || 'aucun encore', `${m.trouves.length} / 4`],
      ];
    if (m.poste === 'test')
      return [
        ['temps', Clock, 'Temps', 'lecture après 35 s', `${fr(m.s, 0)} s`],
        ['amas', FlaskConical, 'Amas visibles', 'présence de l’antigène', r.k > 0.25 ? ou(r.positifs.map((t) => M.TESTS[t].court)) : 'pas encore'],
        ['carte', Droplet, `Carte de ${M.MALADES[m.malade].nom}`, r.justes.includes(m.malade) ? 'juste' : 'à noter après lecture', `${r.carte.g || '?'} ${signe(r.carte.rh) || '?'}`],
        ['justes', Users, 'Cartes justes', ou(r.justes.map((p) => M.MALADES[p].nom)), `${r.justes.length} / 4`],
      ];
    return [
      ['malade', Users, 'Malade', M.MALADES[m.receveur].nom, direMalade(m.receveur)],
      ['poche', Droplets, 'Poche', m.u >= 1 || (m.u > 0.35 && r.v === 'amas') ? { ok: 'compatible', amas: 'incompatible : amas', rhesus: 'interdite : rhésus' }[r.v] : 'à essayer', direPoche(m.poche)],
      ['servis', Check, 'Malades servis', ou(r.servis.map((p) => M.MALADES[p].nom)), `${r.servis.length} / 4`],
      ['accidents', Syringe, 'Erreurs', 'sur le mannequin seulement', `${r.accidents}`],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'landsteiner' && (
        <>
          <Choix id="serum" nom="Sérum du savant" valeur={String(m.serum)} options={M.NUMEROS.map((n) => [String(n), String(n)])} onChange={(v) => a.puits(+v, m.hematies)} />
          <Choix id="hematies" nom="Globules du savant" valeur={String(m.hematies)} options={M.NUMEROS.map((n) => [String(n), String(n)])} onChange={(v) => a.puits(m.serum, +v)} />
          {M.NUMEROS.map((n) => <Choix key={n} id={`savant${n}`} nom={`Groupe du savant ${n}`} valeur={m.noms[n] ?? ''} options={[['', 'choisis…'], ...M.LISTE_GROUPES.map((g) => [g, g])]} onChange={(g) => g && a.nommer(n, g)} />)}
        </>
      )}
      {m.poste === 'globule' && (
        <>
          {['A', 'B'].map((x) => <Choix key={x} id={`antigene${x}`} nom={`Antigène ${x}`} valeur={m.antigenes[x] ? 'oui' : 'non'} options={OUI} onChange={() => a.antigene(x)} />)}
          <Choix id="rhesus" nom="Antigène D (rhésus)" valeur={m.rhesus ? 'oui' : 'non'} options={OUI} onChange={a.rhesus} />
          {['A', 'B'].map((x) => <Choix key={x} id={`anticorps${x}`} nom={`Anticorps anti-${x}`} valeur={m.anticorps[x] ? 'oui' : 'non'} options={OUI} onChange={() => a.anticorps(x)} />)}
        </>
      )}
      {m.poste === 'test' && (
        <>
          <Choix id="malade" nom="Malade" valeur={m.malade} options={M.LISTE_MALADES.map((p) => [p, M.MALADES[p].nom])} onChange={a.malade} />
          <Choix id="vue" nom="Case à la loupe" valeur={m.vue} options={M.LISTE_TESTS.map((t) => [t, M.TESTS[t].court])} onChange={a.regarder} />
          <Choix id="groupe" nom="Groupe noté" valeur={r.carte.g} options={[['', 'choisis…'], ...M.LISTE_GROUPES.map((g) => [g, g])]} onChange={(g) => g && a.noter({ g })} />
          <Choix id="rh" nom="Rhésus noté" valeur={r.carte.rh} options={[['', 'choisis…'], ['+', 'positif (+)'], ['-', 'négatif (−)']]} onChange={(rh) => rh && a.noter({ rh })} />
        </>
      )}
      {m.poste === 'transfusion' && (
        <>
          <Choix id="receveur" nom="Malade" valeur={m.receveur} options={M.LISTE_MALADES.map((p) => [p, `${M.MALADES[p].nom}, ${direMalade(p)}`])} onChange={a.receveur} />
          <Choix id="poche" nom="Poche" valeur={m.poche} options={M.POCHES.map((p) => [p, direPoche(p)])} onChange={a.poche} />
        </>
      )}
    </>
  ),
  objet: (m) => OBJET[m.poste],
  schemaTitre: 'Qui peut donner des globules à qui ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 132" className="gf-schema" role="img" aria-label="Le groupe O donne à tous les groupes. A donne à A et AB, B donne à B et AB, AB donne à AB. Chaque groupe donne aussi à lui-même.">
        <path d="M110 30L56 60M110 30L164 60M56 74L108 104M164 74L112 104M110 32V100" stroke="#8794a8" strokeWidth="2.4" fill="none" />
        {[[110, 20, 'O', '#3d7a45'], [48, 66, 'A', '#1f62d6'], [172, 66, 'B', '#d2620f'], [110, 112, 'AB', '#7a4bb0']].map(([x, y, t, c]) => <g key={t}><circle cx={x} cy={y} r="16" fill={c} /><text x={x} y={y + 5} fontSize="14" fontWeight="800" fill="#fff" textAnchor="middle">{t}</text></g>)}
        <path d="M66 51l-10 3l4 6zM154 51l10 3l-4 6zM96 101l10 5l-1-9zM124 101l-10 5l1-9zM110 98l-5-9h10z" fill="#44546e" />
        <text x="214" y="24" fontSize="9" fontWeight="700" fill="#33445e" textAnchor="end">+ peut recevoir + et −</text><text x="6" y="24" fontSize="9" fontWeight="700" fill="#33445e">− : seulement −</text>
      </svg>
      <p className="gd-note">Une flèche se lit « peut donner des globules rouges à ». Chacun peut donner à son propre groupe.</p>
    </>
  ),
  libre: 'Mode libre : combien de malades sur quatre une poche A+ peut-elle servir ? Et une poche O+ ?',
});
