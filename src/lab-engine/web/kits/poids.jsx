'use client';
// Kit « poids et masse » (PC 4e, P4).
import dynamic from 'next/dynamic';
import { ArrowDown, Eye, Gauge, Globe2, Mountain, Scale, Triangle, Weight } from 'lucide-react';
import { moteurPoids } from '@/lab-engine/models/poids/moteur';
import * as M from '@/lab-engine/models/poids/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../poids/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../poids/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const regler = (patch) => o.faire((m) => M.regler(m, patch));
  const alerte = () => o.r().surcharge && (o.dire(`Calibre dépassé : ce dynamomètre s’arrête à ${o.r().dynamo.calibre} N. Le ressort risque de rester déformé.`, 'attention'), true);
  const a = {
    masse(g) {
      o.voir('masses-marquees');
      o.faire((m) => M.basculer(m, g));
      if (alerte()) return;
      if (o.m().poste === 'balance') a.dirBalance();
      else o.dire(o.r().masse ? `${fr(o.r().masse)} g au crochet : l’index descend et s’arrête.` : 'Crochet vide : l’index revient à zéro.');
    },
    dirBalance() {
      const e = o.r().ecart;
      o.dire(e === 0 ? `Équilibre ${o.r().lieu.ou} : la pierre et les masses marquées ont la même masse.` : e > 0 ? 'Le plateau de droite descend : enlève un peu de masse.' : 'Le plateau de la pierre descend : ajoute des masses marquées.', e === 0 ? 'succes' : 'info');
    },
    pierre() {
      o.voir('pierre-mystere');
      regler({ poste: 'dynamometre', pierreAccrochee: !o.m().pierreAccrochee });
      if (!alerte()) o.dire(o.m().pierreAccrochee ? 'La pierre est suspendue au dynamomètre.' : 'La pierre est reposée sur le plateau.');
    },
    lieu(id) {
      if (id === o.m().lieu) return;
      o.voir('carte-lieux');
      regler({ lieu: id, pres: false });
      if (alerte()) return;
      if (o.m().poste === 'balance') a.dirBalance();
      else o.dire(`Te voilà ${o.r().lieu.ou}. ${o.r().masse ? 'Les masses sont les mêmes : regarde l’index du dynamomètre.' : 'Accroche des masses au dynamomètre.'}`);
    },
    suivant() {
      const l = [...M.LIEUX.map((x) => x.id), ...(o.m().lieu === 'cache' ? ['cache'] : [])];
      a.lieu(l[(l.indexOf(o.m().lieu) + 1) % l.length]);
    },
    dynamo(id) {
      o.voir('dynamo-ressort');
      regler({ dynamo: id });
      const d = o.r().dynamo;
      if (!alerte()) o.dire(`Dynamomètre de ${d.calibre} N : une graduation vaut ${fr(d.pas)} N.`);
    },
    autreDynamo() {
      const l = M.DYNAMOS;
      a.dynamo(l[(l.findIndex((d) => d.id === o.m().dynamo) + 1) % l.length].id);
    },
    incliner() {
      o.voir('support-inclinable');
      regler({ incline: !o.m().incline });
      o.dire(o.m().incline ? 'Le support penche, mais le dynamomètre reste parallèle au fil à plomb : la direction du poids est la verticale.' : 'Le support est de nouveau droit.');
    },
    pres: () => o.faire((m) => ({ ...m, pres: !m.pres, poste: 'dynamometre' })),
    balance() {
      if (o.m().sansBalance) return o.dire('La balance est en panne : trouve la masse avec le dynamomètre.', 'attention');
      const b = o.m().poste === 'balance';
      o.voir(b ? 'dynamo-ressort' : 'balance-plateaux');
      regler(b ? { poste: 'dynamometre' } : { poste: 'balance', pierreAccrochee: false, pres: false });
      if (b) return o.dire('Retour au dynamomètre.');
      return a.dirBalance();
    },
    lirePoids(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la valeur lue, en newtons.', 'attention'), false;
      const j = M.jugerLecture(o.m(), v);
      if (j === 'vide') return o.dire('Accroche d’abord un objet.', 'attention'), false;
      if (j === 'surcharge') return o.dire('Lecture impossible : le calibre est dépassé. Change de dynamomètre.', 'attention'), false;
      o.faire((m) => M.noter(m, v));
      o.dire(j === 'juste' ? `Lecture juste : P = ${fr(v)} N pour ${m2(o.r().masse, o.m())}. Le point est placé sur le graphique.` : `Relis l’index : une petite graduation vaut ${fr(o.r().dynamo.pas)} N.`, j === 'juste' ? 'succes' : 'attention');
      return j === 'juste';
    },
    noterG(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la valeur de g.', 'attention'), false;
      if (!M.justesA(o.m().lectures, o.m().lieu).length) return o.dire('Il faut d’abord une lecture juste dans ce lieu.', 'attention'), false;
      o.faire((m) => M.repondreG(m, v));
      const ok = o.m().g[o.m().lieu].juste;
      o.dire(ok ? `Oui : ${o.r().lieu.ou}, g vaut environ ${fr(v)} N/kg.` : 'Divise le poids (en N) par la masse (en kg). 200 g, c’est 0,2 kg.', ok ? 'succes' : 'attention');
      return ok;
    },
    fleche: (x) => o.faire((m) => ({ ...m, fleche: x, flecheJuste: false, poste: 'dynamometre' })),
    verifierFleche() {
      if (!o.r().masse) return o.dire('Accroche d’abord un objet.', 'attention');
      o.faire(M.verifierFleche);
      return o.dire(o.m().flecheJuste ? 'Flèche juste : elle part du centre de gravité, elle est verticale, vers le bas, et sa longueur est à l’échelle.' : 'Longueur à revoir : 1 cm représente 2 N, il faut donc diviser le poids par 2.', o.m().flecheJuste ? 'succes' : 'attention');
    },
    massePierre(t) {
      const v = lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris la masse, en grammes.', 'attention'), false;
      const juste = Math.abs(v - o.m().pierre) <= o.m().pierre * 0.05;
      o.faire((m) => ({ ...m, massePierre: { v, juste } }));
      o.dire(juste ? 'Masse juste, trouvée à partir du poids.' : 'Calcule m = P ÷ g, en kilogrammes, puis convertis en grammes.', juste ? 'succes' : 'attention');
      return juste;
    },
    nommerLieu(id) {
      if (id === '') return;
      if (!o.m().g.cache?.juste) return void o.dire('Trouve d’abord la valeur de g dans la cabine.', 'attention');
      const juste = id === 'mars';
      o.faire((m) => ({ ...m, nomLieu: { v: id, juste } }));
      o.dire(juste ? 'Oui : g vaut environ 3,7 N/kg, la cabine est posée sur Mars.' : 'Compare avec les valeurs de g des cinq lieux.', juste ? 'succes' : 'attention');
    },
    auMateriel(id) {
      if (id === 'balance-plateaux' && o.m().poste !== 'balance' && !o.m().sansBalance) regler({ poste: 'balance', pierreAccrochee: false, pres: false });
      else if (id !== 'balance-plateaux' && id !== 'masses-marquees' && id !== 'carte-lieux' && o.m().poste === 'balance') regler({ poste: 'dynamometre' });
    },
  };
  return a;
}
const m2 = (x, m) => (m.pierreAccrochee ? 'la pierre' : `${fr(x)} g`);

export default fabriquerKit({
  moteur: moteurPoids,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...M.MASSES.map((g) => [`masse-${g}`, g === 1000 ? '1 kg' : `${g} g`, null, () => a.masse(g), m.masses.includes(g) && !m.pierreAccrochee]),
    '|',
    ['pierre', m.pierreAccrochee ? 'Décrocher la pierre' : 'Accrocher la pierre', Mountain, a.pierre, m.pierreAccrochee],
    ['dynamo', 'Changer de dynamomètre', Gauge, a.autreDynamo],
    ['pres', 'Lire de près', Eye, a.pres, m.pres],
    ['incliner', 'Incliner le support', Triangle, a.incliner, m.incline],
    '|',
    ['balance', 'Balance à plateaux', Scale, a.balance, m.poste === 'balance'],
    ['lieu-suivant', 'Changer de lieu', Globe2, a.suivant],
  ],
  frise: ({ m, r }) => [
    m.poste === 'balance' ? `Balance à plateaux, ${r.lieu.ou}` : `${r.masse ? (m.pierreAccrochee ? 'La pierre' : `${fr(r.masse)} g`) : 'Rien'} au crochet, ${r.lieu.ou}`,
    r.surcharge ? 'calibre dépassé : change de dynamomètre' : m.poste === 'balance' ? (r.equilibre ? 'équilibre' : 'cherche l’équilibre') : `dynamomètre de ${r.dynamo.calibre} N, une graduation vaut ${fr(r.dynamo.pas)} N`,
  ],
  cartes: ({ m, r }) => {
    const l = m.lectures.find((x) => x.lieu === m.lieu && x.m === r.masse);
    const g = m.g[m.lieu];
    return [
      ['masse', Weight, 'Masse', m.pierreAccrochee ? 'à trouver' : 'masses marquées', m.pierreAccrochee ? '?' : `${fr(m.poste === 'balance' ? M.somme(m.masses) : r.masse)} g`],
      ['poids', ArrowDown, 'Poids', 'lu par toi au dynamomètre', l ? `${fr(l.v)} N${l.juste ? '' : ' (à revoir)'}` : '—'],
      ['pesanteur', Globe2, 'Intensité de la pesanteur', r.lieu.nom, g?.juste ? `${fr(g.v)} N/kg` : 'à calculer'],
    ];
  },
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="lieu" nom="Lieu" valeur={m.lieu} options={[...M.LIEUX, ...(m.lieu === 'cache' ? [M.CACHE] : [])].map((l) => [l.id, l.nom])} onChange={a.lieu} />
      <Choix id="dynamo" nom="Dynamomètre" valeur={m.dynamo} options={M.DYNAMOS.map((d) => [d.id, `calibre ${d.calibre} N, graduation ${fr(d.pas)} N`])} onChange={a.dynamo} />
      <Saisie key={`p${m.lieu}${r.masse}`} champs={[['v', 'Poids lu, en N', 'decimal']]} bouton="Noter" geste="noter-poids" onValide={({ v }) => a.lirePoids(v)} />
      <Saisie key={`g${m.lieu}`} champs={[['v', 'g = P ÷ m, en N/kg', 'decimal']]} bouton="Vérifier" geste="noter-g" onValide={({ v }) => a.noterG(v)} />
      <Curseur id="fleche" nom="Flèche du poids" valeur={m.fleche} min={0} max={15} pas={0.5} texte={`${fr(m.fleche, 1)} cm`} onChange={a.fleche} />
      <button type="button" className="lb-outil" data-geste="verifier-fleche" onClick={a.verifierFleche}>
        Vérifier la flèche (1 cm pour 2 N)
      </button>
      {(m.pierreAccrochee || m.sansBalance) && <Saisie key="mp" champs={[['v', 'Masse de la pierre, en g', 'decimal']]} bouton="Vérifier" geste="masse-pierre" onValide={({ v }) => a.massePierre(v)} />}
      {m.lieu === 'cache' && <Choix id="nom-lieu" nom="La cabine est" valeur={m.nomLieu?.v ?? ''} options={[['', '…'], ...M.LIEUX.map((l) => [l.id, l.ou])]} onChange={a.nommerLieu} />}
    </>
  ),
  objet: (m) => (m.poste === 'balance' ? 'balance-plateaux' : 'dynamo-ressort'),
  schemaTitre: 'Masse et poids',
  schema: () => (
    <>
      <svg viewBox="0 0 240 124" className="gf-schema" role="img" aria-label="Le poids : une flèche verticale, vers le bas, qui part du centre de gravité">
        <path d="M60 6V30" stroke="#5b6b78" strokeWidth="2" />
        <rect x="38" y="30" width="44" height="34" rx="4" fill="#e3b553" stroke="#8a6315" strokeWidth="1.5" />
        <circle cx="60" cy="47" r="3" fill="#fff" stroke="#e0261a" strokeWidth="1.5" />
        <text x="67" y="45" fontSize="10" fontWeight="700">G</text>
        <path d="M60 50V104" stroke="#e0261a" strokeWidth="3" />
        <path d="M60 114l-6 -12h12z" fill="#e0261a" />
        <text x="70" y="96" fontSize="12" fontWeight="800" fill="#e0261a">P</text>
        <text x="112" y="24" fontSize="14" fontWeight="800">P = m × g</text>
        {['P en newtons (N)', 'm en kilogrammes (kg)', 'g en newtons par kilogramme', 'La masse ne change pas de lieu', 'Le poids change avec g'].map((t, i) => (
          <text key={t} x="112" y={42 + i * 16} fontSize="9.2">
            {t}
          </text>
        ))}
      </svg>
      <p className="gd-note">La masse se mesure avec une balance ; le poids se mesure avec un dynamomètre. En un lieu donné, le poids est proportionnel à la masse : sur le graphique, les points sont alignés avec l’origine.</p>
    </>
  ),
  libre: 'Mode libre : accroche ce que tu veux, change de lieu et compare les droites du graphique.',
});
