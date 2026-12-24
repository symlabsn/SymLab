'use client';
// Kit « mélanges et corps purs » (PC 4e, C1).
import dynamic from 'next/dynamic';
import { CupSoda, Droplet, Droplets, Flame, FlaskConical, FlaskRound, Funnel, Hourglass, RefreshCw, Snowflake, Sparkles, SunMedium, Thermometer, Vibrate, Zap } from 'lucide-react';
import { moteurSeparation } from '@/lab-engine/models/separation/moteur';
import * as M from '@/lab-engine/models/separation/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../separation/Vue2D';
import { Choix, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../separation/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const POSTES = [
  ['filtre', 'Filtration', Funnel],
  ['ampoule', 'Ampoule à décanter', Droplet],
  ['distillation', 'Distillation', FlaskRound],
  ['tests', 'Tests', Sparkles],
  ['electrolyse', 'Électrolyse de l’eau', Zap],
];
const OU = { 'becher-boueux': 'filtre', 'entonnoir-filtre': 'filtre', 'ampoule-decanter': 'ampoule', 'ballon-chauffe': 'distillation', 'refrigerant-eau': 'distillation', 'eprouvette-distillat': 'distillation', 'sulfate-cuivre': 'tests', 'coupelles-evaporation': 'tests', 'cuve-electrolyse': 'electrolyse', 'tubes-gaz': 'electrolyse' };

function gestes(o) {
  const etat = () => ({ m: o.m(), bout: o.r().bout, separe: o.r().separe });
  const surveiller = ({ m: v, bout }) => {
    const [m, r] = [o.m(), o.r()];
    if (m.poste === 'filtre') {
      if (v.repos < 0.9 && m.repos >= 0.9) o.dire('La boue est tombée au fond : l’eau est décantée. Tu peux la verser doucement.', 'succes');
      if (v.aFiltrer > 0 && m.aFiltrer === 0) o.dire(`Filtration finie : ${fr(m.filtrat, 0)} mL de filtrat limpide. Le sel dissous est-il resté dans le filtre ?`, 'succes');
    } else if (m.poste === 'ampoule') {
      if (v.agite > 0 && m.agite === 0) o.dire('Les deux couches sont séparées : l’huile, moins dense, est au-dessus.', 'info');
      if (v.bas > 0 && m.bas === 0) o.dire('Toute l’eau est passée : ferme vite le robinet !', 'attention');
    } else if (m.poste === 'distillation') {
      if (!bout && r.bout) o.dire(`Le liquide bout à ${fr(m.T, 1)} °C. ${m.froid ? 'Le distillat arrive.' : 'Attention : sans eau froide, la vapeur s’échappe !'}`, m.froid ? 'info' : 'attention');
      else if (v.chauffe && !m.chauffe) o.dire(`Chauffage coupé : il reste ${M.BALLON.reste} mL. On ne chauffe jamais un ballon à sec.`, 'attention');
    } else if (v.courant && !m.courant) o.dire(`Le tube de la borne − est plein : ${fr(m.h2, 0)} mL, contre ${fr(m.o2, 0)} mL à la borne +.`, 'succes');
  };
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, robinet: 0, courant: false }));
  const a = {
    poste(p) {
      aller(p);
      o.dire(
        {
          filtre: 'De l’eau boueuse et salée. Laisse-la reposer, puis verse-la dans le filtre.',
          ampoule: 'De l’eau colorée en bleu et de l’huile. Attends, puis ouvre le robinet.',
          distillation: 'Le ballon contient 100 mL de liquide. Ouvre l’eau froide avant de chauffer.',
          tests: 'Choisis un échantillon, puis fais les deux tests.',
          electrolyse: 'De l’eau avec un peu de soude. Ferme l’interrupteur et regarde les deux tubes.',
        }[p],
      );
    },
    passer(dt) {
      const avant = etat();
      o.faire((m) => M.passer(m, dt));
      surveiller(avant);
    },
    // ——— filtration
    attendre() {
      if (o.m().poste === 'filtre') o.voir('becher-boueux');
      a.passer({ filtre: 60, ampoule: 3, distillation: 60, electrolyse: 2, tests: 0 }[o.m().poste]);
    },
    verser() {
      aller('filtre');
      o.voir('entonnoir-filtre');
      if (o.m().verse) return o.dire('Le bécher est déjà vidé. Prépare un autre mélange pour recommencer.');
      o.faire(M.verser);
      return o.dire(o.m().colmate ? 'L’eau était encore trouble : la boue bouche le filtre, la filtration sera très lente.' : 'Tu verses le long de la baguette. La boue reste au fond du bécher.', o.m().colmate ? 'attention' : 'info');
    },
    refaireBoue() {
      aller('filtre');
      o.voir('becher-boueux');
      o.faire((m) => ({ ...m, repos: 0, verse: false, colmate: false, aFiltrer: 0, filtrat: 0 }));
      o.dire('Nouveau mélange d’eau, de terre et de sel, bien agité.');
    },
    // ——— ampoule
    robinet(n) {
      aller('ampoule');
      o.voir('ampoule-decanter');
      const x = typeof n === 'number' ? n : (o.m().robinet + 1) % 3;
      if (x && o.m().haut + o.m().bas < 0.01) return o.dire('L’ampoule est vide.');
      o.faire((m) => ({ ...m, robinet: x }));
      if (x) return o.dire(o.m().agite > 0.1 ? 'Le mélange est encore trouble : l’huile va couler avec l’eau.' : x === 1 ? 'Goutte à goutte : c’est précis.' : 'Robinet ouvert en grand.', o.m().agite > 0.1 ? 'attention' : 'info');
      const { recuEau, recuHuile } = o.m();
      return o.dire(o.r().separe ? `Bien séparé : ${fr(recuEau, 1)} mL d’eau dans le bécher, l’huile est restée dans l’ampoule.` : `Robinet fermé : ${fr(recuEau, 1)} mL d’eau et ${fr(recuHuile, 1)} mL d’huile dans le bécher.`, o.r().separe ? 'succes' : 'info');
    },
    agiter() {
      aller('ampoule');
      o.voir('ampoule-decanter');
      o.faire((m) => ({ ...m, agite: 1, robinet: 0, haut: M.AMPOULE.huile, bas: M.AMPOULE.eau, recuEau: 0, recuHuile: 0 }));
      o.dire('Tout est remis dans l’ampoule et agité : l’huile et l’eau forment un mélange trouble.');
    },
    // ——— distillation
    chauffer() {
      aller('distillation');
      o.voir('ballon-chauffe');
      if (!o.m().chauffe && o.m().ballon <= M.BALLON.reste + 0.01) return o.dire('Il reste trop peu de liquide. Remplis à nouveau le ballon.', 'attention');
      o.faire((m) => ({ ...m, chauffe: !m.chauffe }));
      return o.dire(o.m().chauffe ? (o.m().froid ? 'Le chauffe-ballon chauffe. Surveille la courbe.' : 'Ça chauffe, mais l’eau froide ne circule pas : la vapeur ne pourra pas se liquéfier.') : 'Chauffage arrêté.', o.m().chauffe && !o.m().froid ? 'attention' : 'info');
    },
    eauFroide() {
      aller('distillation');
      o.voir('refrigerant-eau');
      o.faire((m) => ({ ...m, froid: !m.froid }));
      o.dire(o.m().froid ? 'L’eau froide circule autour du tube : la vapeur va s’y liquéfier.' : 'Eau froide coupée.', o.m().froid ? 'info' : 'attention');
    },
    remplir(c) {
      aller('distillation');
      o.voir('eprouvette-distillat');
      o.faire((m) => M.remplirBallon(m, c));
      o.dire(c === 'pure' ? 'Ballon rempli avec 100 mL d’eau pure. Compare la courbe.' : 'Ballon rempli avec 100 mL de filtrat salé.');
    },
    changerContenu: () => a.remplir(o.m().contenu === 'pure' ? 'salee' : 'pure'),
    // ——— tests
    echantillon(e) {
      aller('tests');
      if (!M.dispo(o.m(), e)) return o.dire({ filtrat: 'Pas encore de filtrat : va d’abord filtrer l’eau boueuse.', distillat: 'Pas encore de distillat : il en faut au moins 10 mL.', huile: 'Pas encore d’huile seule : va d’abord vider l’eau de l’ampoule à décanter.' }[e], 'attention');
      o.faire((m) => ({ ...m, echantillon: e }));
      return o.dire(`Échantillon choisi : ${M.echantillonDe(e).nom}.`);
    },
    suivant() {
      const l = o.r().dispo;
      a.echantillon(l[(l.indexOf(o.m().echantillon) + 1) % l.length]);
    },
    tester(t, e) {
      aller('tests');
      o.voir(t === 'sulfate' ? 'sulfate-cuivre' : 'coupelles-evaporation');
      if (e && e !== o.m().echantillon) {
        a.echantillon(e);
        if (o.m().echantillon !== e) return;
      }
      o.faire((m) => M.tester(m, t));
      const res = M.resultatTest(o.m().echantillon, t);
      const nom = majuscule(M.echantillonDe(o.m().echantillon).nom);
      o.dire(t === 'sulfate' ? `${nom} : la poudre blanche ${res}. ${res === 'devient bleu' ? 'Il y a de l’eau.' : 'Pas d’eau.'}` : `${nom} : après évaporation, ${res === 'rien ne reste' ? 'rien ne reste au fond' : `il reste ${res}`}.`);
    },
    pur(e) {
      if (!e) return;
      o.faire((m) => ({ ...m, pur: e }));
      o.dire(e === 'distillat' ? 'Oui : le distillat contient de l’eau et ne laisse aucun résidu. C’est de l’eau pure.' : 'Regarde ce qui reste dans la coupelle, et la couleur du sulfate de cuivre.', e === 'distillat' ? 'succes' : 'attention');
    },
    // ——— électrolyse
    courant() {
      aller('electrolyse');
      o.voir('cuve-electrolyse');
      if (!o.m().courant && o.m().h2 >= M.TUBE) return o.dire('Le tube est plein. Remplis à nouveau les tubes d’eau pour recommencer.', 'attention');
      o.faire((m) => ({ ...m, courant: !m.courant }));
      return o.dire(o.m().courant ? 'Le courant passe : des bulles se forment sur les deux électrodes.' : `Courant coupé : ${fr(o.m().h2, 1)} mL à la borne −, ${fr(o.m().o2, 1)} mL à la borne +.`);
    },
    viderTubes() {
      aller('electrolyse');
      o.voir('tubes-gaz');
      o.faire((m) => ({ ...m, h2: 0, o2: 0, courant: false }));
      o.dire('Les deux tubes sont de nouveau pleins d’eau, retournés sur les électrodes.');
    },
    testerGaz(tube, outil) {
      aller('electrolyse');
      o.voir('tubes-gaz');
      if (o.m()[tube] < M.V_TEST) return o.dire(`Il faut au moins ${M.V_TEST} mL de gaz dans le tube pour faire le test.`, 'attention');
      o.faire((m) => M.testerGaz({ ...m, courant: false }, tube, outil));
      o.ui({ testGaz: { tube, outil, n: (o.extra().testGaz?.n ?? 0) + 1 } });
      const e = o.m().essaisGaz.at(-1);
      const bon = M.GAZ[tube].outil === outil;
      return o.dire(`Tube de la borne ${M.GAZ[tube].borne} : ${e.resultat}. ${bon ? `C’est du ${M.GAZ[tube].nom}.` : 'Essaie aussi l’autre test.'}`, bon ? 'succes' : 'info');
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurSeparation,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      filtre: () => [
        ['attendre', 'Laisser reposer une minute', Hourglass, a.attendre, false, !r.marche],
        ['verser', 'Verser dans le filtre', CupSoda, a.verser, m.verse],
        ['refaire', 'Préparer un autre mélange', RefreshCw, a.refaireBoue],
      ],
      ampoule: () => [
        ['attendre', 'Attendre', Hourglass, a.attendre, false, !r.marche],
        ['goutte', 'Goutte à goutte', Droplet, () => a.robinet(1), m.robinet === 1],
        ['ouvrir', 'Ouvrir en grand', Droplets, () => a.robinet(2), m.robinet === 2],
        ['fermer', 'Fermer le robinet', null, () => a.robinet(0), m.robinet === 0],
        ['agiter', 'Tout remettre et agiter', Vibrate, a.agiter],
      ],
      distillation: () => [
        ['eau-froide', 'Eau froide', Snowflake, a.eauFroide, m.froid],
        ['chauffer', 'Chauffer', Flame, a.chauffer, m.chauffe],
        ['attendre', 'Avancer d’une minute', Hourglass, a.attendre, false, !r.marche],
        ['contenu', m.contenu === 'pure' ? 'Remettre l’eau salée' : 'Essayer l’eau pure', RefreshCw, a.changerContenu, m.contenu === 'pure'],
      ],
      tests: () => [
        ['echantillon', `Échantillon : ${M.echantillonDe(m.echantillon).nom}`, FlaskConical, a.suivant],
        ['sulfate', 'Sulfate de cuivre', Sparkles, () => a.tester('sulfate')],
        ['evaporer', 'Évaporer une goutte', SunMedium, () => a.tester('coupelle')],
      ],
      electrolyse: () => [
        ['courant', m.courant ? 'Couper le courant' : 'Fermer l’interrupteur', Zap, a.courant, m.courant],
        ['flamme-h2', 'Flamme, tube −', Flame, () => a.testerGaz('h2', 'flamme')],
        ['flamme-o2', 'Flamme, tube +', Flame, () => a.testerGaz('o2', 'flamme')],
        ['buchette-h2', 'Bûchette, tube −', Sparkles, () => a.testerGaz('h2', 'buchette')],
        ['buchette-o2', 'Bûchette, tube +', Sparkles, () => a.testerGaz('o2', 'buchette')],
        ['vider-tubes', 'Remplir les tubes d’eau', RefreshCw, a.viderTubes],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      filtre: () => [m.verse ? `Filtrat : ${fr(m.filtrat, 0)} mL` : m.repos >= 0.9 ? 'Eau décantée' : 'Eau trouble', m.verse ? (m.aFiltrer > 0 ? `encore ${fr(m.aFiltrer, 0)} mL dans le filtre${m.colmate ? ', bouché par la boue' : ''}` : 'filtration finie') : 'la boue tombe au fond'],
      ampoule: () => [m.agite > 0.1 ? 'Mélange trouble' : 'Deux couches', `bécher : ${fr(m.recuEau, 1)} mL d’eau, ${fr(m.recuHuile, 1)} mL d’huile`],
      distillation: () => [`Ballon : ${fr(m.T, 1)} °C${r.bout ? ', ébullition' : ''}`, `distillat ${fr(m.distillat, 0)} mL${m.perdu > 0.5 ? `, ${fr(m.perdu, 0)} mL perdus en vapeur` : ''}`],
      tests: () => [`Échantillon : ${M.echantillonDe(m.echantillon).nom}`, `${m.essais.length} test(s) fait(s) sur ${r.dispo.length * 2} possibles`],
      electrolyse: () => [`Borne − : ${fr(m.h2, 1)} mL, borne + : ${fr(m.o2, 1)} mL`, r.gaz.length ? `gaz reconnus : ${r.gaz.map((g) => M.GAZ[g].nom).join(' et ')}` : 'gaz à reconnaître'],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['filtrat', Funnel, 'Filtrat', 'limpide, mais salé', `${fr(m.filtrat, 0)} mL`],
    ['distillat', Thermometer, 'Distillat', `ballon à ${fr(m.T, 1)} °C`, `${fr(m.distillat, 0)} mL`],
    ['gaz', Zap, 'Gaz recueillis', r.gaz.length === 2 ? 'dihydrogène et dioxygène' : 'borne − et borne +', `${fr(m.h2, 1)} et ${fr(m.o2, 1)} mL`],
  ],
  reglages: ({ m, r, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'distillation' && <Choix id="contenu" nom="Dans le ballon" valeur={m.contenu} options={[['salee', 'filtrat salé'], ['pure', 'eau pure']]} onChange={a.remplir} />}
      {m.poste === 'tests' && (
        <>
          <Choix id="echantillon" nom="Échantillon" valeur={m.echantillon} options={M.ECHANTILLONS.map((e) => [e.id, `${e.nom}${r.dispo.includes(e.id) ? '' : ' (à préparer)'}`])} onChange={a.echantillon} />
          <Choix id="pur" nom="Le corps pur est" valeur={m.pur ?? ''} options={[['', '…'], ...M.ECHANTILLONS.map((e) => [e.id, e.nom])]} onChange={a.pur} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ filtre: 'entonnoir-filtre', ampoule: 'ampoule-decanter', distillation: 'ballon-chauffe', tests: 'sulfate-cuivre', electrolyse: 'cuve-electrolyse' })[m.poste],
  schemaTitre: 'Quelle méthode choisir ?',
  schema: () => (
    <>
      <svg viewBox="0 0 250 132" className="gf-schema" role="img" aria-label="Choisir une méthode de séparation selon le mélange">
        {[
          ['solide non dissous', 'décanter, puis filtrer', '#7a4d2a'],
          ['deux liquides non miscibles', 'ampoule à décanter', '#c99a10'],
          ['solide dissous à récupérer', 'évaporation', '#5a6b80'],
          ['eau pure à récupérer', 'distillation', '#1553c1'],
        ].map(([x, y, c], i) => (
          <g key={x}>
            <rect x="4" y={4 + i * 32} width="126" height="24" rx="5" fill="#f4f7fb" stroke={c} strokeWidth="1.5" />
            <text x="67" y={19.5 + i * 32} textAnchor="middle" fontSize="8.6" fontWeight="700">{x}</text>
            <path d={`M132 ${16 + i * 32}H146M142 ${12 + i * 32}L147 ${16 + i * 32}L142 ${20 + i * 32}`} fill="none" stroke={c} strokeWidth="2" />
            <rect x="150" y={4 + i * 32} width="96" height="24" rx="5" fill={c} />
            <text x="198" y={19.5 + i * 32} textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#fff">{y}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Un corps pur contient une seule substance : il bout à température constante et ne laisse pas de résidu d’une autre substance.</p>
      <p className="gd-note">Électrolyse de l’eau : volume de dihydrogène = 2 × volume de dioxygène.</p>
    </>
  ),
  libre: 'Mode libre : sépare les mélanges, fais bouillir de l’eau pure, teste tous les échantillons.',
});
