'use client';
// Kit « transmission des caractères héréditaires » (SVT 4e, L9).
import dynamic from 'next/dynamic';
import { ArrowLeftRight, Baby, Dices, Dna, FastForward, FlaskConical, FolderOpen, Grab, Mouse, Pause, Play, RotateCcw, ScanSearch, Search, Tags, Undo2, Users } from 'lucide-react';
import { moteurHeredite } from '@/lab-engine/models/heredite/moteur';
import * as M from '@/lab-engine/models/heredite/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../heredite/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Puces } from './commun';

const Scene3D = dynamic(() => import('../heredite/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['caracteres', 'Caractères', Tags], ['famille', 'Une famille', Users], ['noyau', 'Changer le noyau', Mouse], ['caryotype', 'Chromosomes', Dna], ['loterie', 'Les naissances', Dices]];
const OU = { 'tableau-caracteres': 'caracteres', 'papier-ptc': 'famille', 'cellule-receveuse': 'noyau', 'cellule-donneuse': 'noyau', micropipette: 'noyau', 'cage-naissance': 'noyau', 'planche-caryotype': 'caryotype', 'chromosomes-vrac': 'caryotype', 'cellules-parents': 'loterie', 'plateau-naissances': 'loterie', 'courbes-naissances': 'loterie' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const tests = (l) => l.filter((p) => M.sensible(p.versions)).length;

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const finTransfert = () => { const { noyau, prevision } = o.m(); o.faire((m) => ({ ...m, petits: m.petits.includes(noyau) ? m.petits : [...m.petits, noyau] })); o.dire(`Le petit est ${M.ROBES[noyau]}, comme la souris qui a donné le noyau.${prevision ? (prevision === noyau ? ' Ta prévision était juste.' : ' Ta prévision était fausse.') : ''}`, 'succes'); };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ caracteres: 'Classe chaque carte : commun à l’espèce, héréditaire dans la famille, ou dû à la vie.', famille: 'Fais goûter le papier au PTC à chaque personne.', noyau: 'Prévois d’abord la couleur du petit, puis fais les quatre étapes.', caryotype: 'Remets cinq chromosomes à côté de leur jumeau, puis conclus.', loterie: 'Ces parents sentent le PTC mais portent une version cachée. Fais naître des enfants.' }[p]);
    },
    classer(b) {
      aller('caracteres');
      o.voir('tableau-caracteres');
      const c = M.CARACTERES[o.m().carte];
      if (!c) return o.dire('Toutes les cartes sont posées.');
      o.faire((m) => { const classement = { ...m.classement, [c.id]: b }; let k = m.carte; do k += 1; while (k < M.CARACTERES.length && classement[M.CARACTERES[k].id] === M.CARACTERES[k].bac); return { ...m, classement, carte: k }; });
      const ok = b === c.bac;
      o.dire(`${cap(c.court)} : ${ok ? '' : 'à revoir, '}${c.note}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    corriger() { aller('caracteres'); const i = M.CARACTERES.findIndex((c) => o.m().classement[c.id] !== c.bac); o.faire((m) => ({ ...m, carte: i < 0 ? M.CARACTERES.length : i })); o.dire(i < 0 ? 'Tout est juste.' : `Carte à placer : ${M.CARACTERES[i].court}.`, i < 0 ? 'succes' : 'info'); },
    tester(id) {
      aller('famille');
      o.voir('papier-ptc');
      const p = M.personne(id);
      o.faire((m) => ({ ...m, choisie: id, testes: m.testes.includes(id) ? m.testes : [...m.testes, id] }));
      const s = M.sensible(p.versions);
      const n = o.m().testes.length;
      o.dire(`${p.nom} ${s ? 'grimace : c’est amer' : 'ne sent rien'}.${n === M.FAMILLE.length ? ' Toute la famille est testée : cherche un enfant différent de ses deux parents.' : ''}`, s ? 'succes' : 'info');
    },
    testerSuivant() { const p = M.FAMILLE.find((x) => !o.m().testes.includes(x.id)); if (p) a.tester(p.id); else o.dire('Toute la famille est testée.'); },
    surprise() {
      aller('famille');
      const e = M.enfantSurprise();
      if (!o.m().choisie) return o.dire('Touche d’abord une personne.', 'attention');
      if (![e.id, e.pere, e.mere].every((i) => o.m().testes.includes(i))) return o.dire('Teste d’abord toute la famille.', 'attention');
      const ok = o.m().choisie === e.id;
      if (ok) o.faire((m) => ({ ...m, surprise: true }));
      o.dire(ok ? `Oui : ${e.nom} ne sent rien, alors que ${M.personne(e.pere).nom} et ${M.personne(e.mere).nom} sentent. Un caractère peut être transmis sans se voir.` : 'Non : cherche une personne différente de son père et de sa mère.', ok ? 'succes' : 'attention');
      return ok;
    },
    noyau(n) { aller('noyau'); o.faire((m) => ({ ...m, noyau: n, etape: 0, avance: 0, prevision: null, marche: false })); o.dire(`Noyau de souris ${n} dans une cellule-œuf de souris ${n === 'blanche' ? 'grise' : 'blanche'}. Quelle sera la couleur du petit ?`); },
    prevoir(r) { aller('noyau'); if (o.m().avance > 0) return o.dire('Le transfert a commencé : recommence pour prévoir.', 'attention'); o.faire((m) => ({ ...m, prevision: r })); return o.dire(`Tu prévois un petit ${M.ROBES[r]}. Vérifie maintenant.`); },
    etape() {
      aller('noyau');
      if (o.m().avance < o.m().etape) return o.dire('Attends la fin du geste.');
      if (o.m().etape >= 4) return o.dire('Le petit est né. Change de noyau pour comparer.');
      const k = o.m().etape;
      o.voir(['cellule-receveuse', 'cellule-donneuse', 'micropipette', 'cage-naissance'][k]);
      o.faire((m) => ({ ...m, etape: k + 1, marche: true }));
      return o.dire(`${M.ETAPES_NOYAU[k]}.`);
    },
    finir() { aller('noyau'); ['cellule-receveuse', 'cellule-donneuse', 'micropipette', 'cage-naissance'].forEach(o.voir); o.faire((m) => ({ ...m, etape: 4, avance: 4, marche: false })); finTransfert(); },
    dossier(d) { aller('caryotype'); o.voir('planche-caryotype'); o.faire((m) => ({ ...m, dossier: d, ranges: [], pris: null })); o.dire(`${M.DOSSIERS[d].nom} : cinq chromosomes sont à ranger.`); },
    prendre(n) { aller('caryotype'); o.voir('chromosomes-vrac'); const l = M.A_RANGER.filter((x) => !o.m().ranges.includes(x)); if (!l.length) return o.dire('Tout est rangé. Compte et regarde la dernière paire.'); const v = n ?? l[(l.indexOf(o.m().pris) + 1) % l.length]; o.faire((m) => ({ ...m, pris: v })); return o.dire('Compare sa taille, ses bandes et sa partie étroite, puis touche la bonne case.'); },
    poser(n) {
      aller('caryotype');
      o.voir('planche-caryotype');
      const p = o.m().pris;
      if (!p) return o.dire('Prends d’abord un chromosome.', 'attention');
      if (p !== n) return o.dire(`Ce n’est pas un numéro ${n} : la taille ou les bandes ne vont pas.`, 'attention');
      o.faire((m) => ({ ...m, ranges: [...m.ranges, n], pris: null }));
      return o.dire(o.m().ranges.length === M.A_RANGER.length ? `Tout est rangé : ${o.r().nombre} chromosomes. Quelle est ta conclusion ?` : `Juste : c’est un numéro ${n}.`, 'succes');
    },
    conclure(v) {
      aller('caryotype');
      if (o.m().ranges.length < M.A_RANGER.length) return o.dire('Range d’abord les cinq chromosomes.', 'attention');
      const d = M.DOSSIERS[o.m().dossier];
      o.faire((m) => ({ ...m, verdicts: { ...m.verdicts, [m.dossier]: v } }));
      const ok = v === d.reponse;
      o.dire(ok ? { homme: 'Juste : 23 paires, la dernière est X Y.', femme: 'Juste : 23 paires, la dernière est X X.', plus: 'Juste : 47 chromosomes, trois numéros 21. C’est la trisomie 21.' }[v] : 'Recompte, case par case, et regarde la dernière paire.', ok ? 'succes' : 'attention');
      return ok;
    },
    naitre(n = 1) { aller('loterie'); o.voir('cellules-parents'); o.voir('plateau-naissances'); o.voir('courbes-naissances'); o.faire((m) => ({ ...m, naissances: Math.min(M.NAISSANCES_MAX, m.naissances + n), marche: false })); const e = M.enfant(o.m().naissances - 1); o.dire(`${e.sexe === 'f' ? 'Une fille' : 'Un garçon'} : ${e.mere === 's' && e.pere === 's' ? 'a reçu deux fois la version cachée, ne sent pas le PTC' : 'a reçu au moins une version qui sent, sent le PTC'}.`); },
    dix: () => a.naitre(10),
    lecture() { aller('loterie'); o.voir('plateau-naissances'); if (o.m().naissances >= M.NAISSANCES_MAX) o.faire((m) => ({ ...m, naissances: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    vider() { aller('loterie'); o.faire((m) => ({ ...m, naissances: 0, marche: false })); o.dire('Plateau vidé.'); },
    passer(dt) {
      if (!o.m().marche) return;
      const p = o.m().poste;
      o.faire((m) => M.passer(m, dt));
      if (o.m().marche) return;
      if (p === 'noyau' && o.m().avance >= 4) finTransfert();
      if (p === 'loterie') o.dire(`200 naissances : ${o.r().filles} filles et ${o.r().garcons} garçons ; ${o.r().sans} enfants ne sentent pas le PTC, environ un sur quatre.`, 'succes');
    },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurHeredite,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      caracteres: () => [['bac-espece', 'Toute l’espèce', Users, () => a.classer('espece')], ['bac-famille', 'Ma famille', Dna, () => a.classer('famille')], ['bac-vie', 'Ma vie', Undo2, () => a.classer('vie')], ['corriger', 'Revoir une carte', Search, a.corriger]],
      famille: () => [['tester', 'Personne suivante', FlaskConical, a.testerSuivant], ['surprise', 'C’est l’enfant surprenant', ScanSearch, a.surprise, m.surprise]],
      noyau: () => [['noyau-blanche', 'Noyau blanc', null, () => a.noyau('blanche'), m.noyau === 'blanche'], ['noyau-grise', 'Noyau gris', null, () => a.noyau('grise'), m.noyau === 'grise'], ['prevoir-blanche', 'Je prévois blanc', null, () => a.prevoir('blanche'), m.prevision === 'blanche'], ['prevoir-grise', 'Je prévois gris', null, () => a.prevoir('grise'), m.prevision === 'grise'], ['etape', 'Étape suivante', ArrowLeftRight, a.etape], ['finir', 'Voir le petit', FastForward, a.finir]],
      caryotype: () => [...Object.entries(M.DOSSIERS).map(([d, x]) => [`dossier-${d}`, x.nom, FolderOpen, () => a.dossier(d), m.dossier === d]), ['prendre', 'Prendre un chromosome', Grab, () => a.prendre()], ['verdict-femme', 'Femme', null, () => a.conclure('femme'), m.verdicts[m.dossier] === 'femme'], ['verdict-homme', 'Homme', null, () => a.conclure('homme'), m.verdicts[m.dossier] === 'homme'], ['verdict-plus', 'Un en plus', null, () => a.conclure('plus'), m.verdicts[m.dossier] === 'plus']],
      loterie: () => [['naitre', 'Une naissance', Baby, () => a.naitre()], ['dix', 'Dix naissances', FastForward, a.dix], ['lecture', m.marche ? 'Arrêter' : 'Aller à 200', m.marche ? Pause : Play, a.lecture, m.marche], ['vider', 'Vider', RotateCcw, a.vider]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      caracteres: () => [M.CARACTERES[m.carte] ? `Carte : ${M.CARACTERES[m.carte].court}` : 'Toutes les cartes sont posées', `${r.classes} sur ${M.CARACTERES.length} bien classés`],
      famille: () => [m.choisie ? `${M.personne(m.choisie).nom} ${M.sensible(M.personne(m.choisie).versions) ? 'sent le PTC' : 'ne sent pas le PTC'}` : 'Qui sent le PTC ?', `${m.testes.length} personnes testées sur ${M.FAMILLE.length}`],
      noyau: () => [r.petit ? `Petit ${M.ROBES[r.petit]}` : m.etape ? M.ETAPES_NOYAU[m.etape - 1] : 'Prêt pour le transfert', `noyau de souris ${m.noyau}`],
      caryotype: () => [`${M.DOSSIERS[m.dossier].nom} : ${m.ranges.length < M.A_RANGER.length ? 'combien de chromosomes ?' : `${r.nombre} chromosomes`}`, m.verdicts[m.dossier] ? M.VERDICTS[m.verdicts[m.dossier]] : `${m.ranges.length} rangés sur ${M.A_RANGER.length}`],
      loterie: () => [`${m.naissances} naissance${m.naissances > 1 ? 's' : ''}`, m.naissances ? `${r.filles} filles, ${r.garcons} garçons, ${r.sans} sans goût du PTC` : 'les deux parents sentent le PTC'],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['famille', Users, 'Famille', 'personnes testées', `${m.testes.length} sur ${M.FAMILLE.length}, ${tests(M.FAMILLE.filter((p) => m.testes.includes(p.id)))} sentent`],
    ['caryotypes', Dna, 'Caryotypes', 'conclusions justes', `${r.conclusions} sur 3`],
    ['loterie', Dices, 'Naissances', 'ne sentent pas le PTC', m.naissances ? `${fr((100 * r.sans) / m.naissances, 0)} %` : '…'],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'famille' && <Puces attribut="personne" options={M.FAMILLE.map((p) => [p.id, p.nom])} valeur={m.choisie ?? ''} onChange={a.tester} />}
      {m.poste === 'caryotype' && <Puces attribut="case" options={['1', '4', '13', '16', '19'].map((n) => [n, `Case ${n}`])} valeur="" onChange={a.poser} />}
    </>
  ),
  objet: (m) => ({ caracteres: 'tableau-caracteres', famille: 'papier-ptc', noyau: 'micropipette', caryotype: 'planche-caryotype', loterie: 'cellules-parents' })[m.poste],
  schemaTitre: 'Du noyau au caractère',
  schema: () => (
    <>
      <svg viewBox="0 0 250 78" className="gf-schema" role="img" aria-label="Cellule, noyau, chromosome, gène, caractère">
        <circle cx="26" cy="32" r="20" fill="#fbe9d2" stroke="#e39ab0" strokeWidth="2" /><circle cx="28" cy="32" r="8" fill="#e07a3a" />
        <circle cx="82" cy="32" r="17" fill="#e07a3a" opacity="0.35" /><path d="M75 24Q79 32 75 41M80 24Q77 32 80 41M88 23Q92 31 88 38M93 23Q90 31 93 38" stroke="#7a3f9a" strokeWidth="2.500" fill="none" />
        <path d="M133 12Q140 30 133 52M147 12Q140 30 147 52" stroke="#7a3f9a" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M134 40H146" stroke="#ffd166" strokeWidth="5" />
        <path d="M172 32H188" stroke="#1553c1" strokeWidth="2.500" /><path d="M184 28L189 32L184 36" stroke="#1553c1" strokeWidth="2.500" fill="none" /><rect x="196" y="20" width="48" height="24" rx="5" fill="#d9f7e3" stroke="#1c8f4d" /><text x="220" y="36" fontSize="9.500" fontWeight="700" textAnchor="middle" fill="#14532d">caractère</text>
        {[[26, 'cellule'], [82, 'noyau'], [140, 'gène (jaune)']].map(([x, t]) => <text key={t} x={x} y="70" fontSize="10" textAnchor="middle" fill="#334155" fontWeight="700">{t}</text>)}
      </svg>
      <p className="gd-note">Un gène est un petit morceau de chromosome qui commande un caractère.</p>
    </>
  ),
  libre: 'Mode libre : teste la famille, échange les noyaux, range les trois dossiers.',
});
