'use client';
// Kit « roches magmatiques » (SVT 4e, L12).
import dynamic from 'next/dynamic';
import { Clock, Droplets, FastForward, FlaskConical, Gem, Microscope, Mountain, Pause, Play, RotateCcw, RotateCw, Sun, Timer, Waves } from 'lucide-react';
import { aiguillesDites, moteurMagma } from '@/lab-engine/models/magma/moteur';
import * as M from '@/lab-engine/models/magma/modele';
import { LAMES, MINERAUX, lame, viser } from '@/lab-engine/models/magma/lames';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../magma/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../magma/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['soufre', 'Soufre fondu', FlaskConical], ['echantillons', 'Échantillons', Gem], ['lames', 'Lames minces', Microscope], ['magma', 'Magma', Mountain], ['alteration', 'Granite altéré', Droplets]];
const OU = { 'plaque-soufre': 'soufre', 'loupe-soufre': 'soufre', 'echantillons-roches': 'echantillons', 'loupe-roches': 'echantillons', 'microscope-polarisant': 'lames', 'vue-lame': 'lames', 'coupe-croute': 'magma', 'loupe-magma': 'magma', 'bloc-granite': 'alteration', 'tamis-arene': 'alteration' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const nomLame = (id) => (id === 'andesite' ? 'lame mystère' : lame(id).nom);
const EXPLIQUE = { grenue: 'tous les cristaux se touchent', microlitique: 'de fines baguettes et quelques grands cristaux dans du verre', vitreuse: 'du verre, sans cristaux : il reste noir en lumière polarisée' };

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const finSoufre = () => { const t = o.r().aiguilles; o.dire(t ? `Refroidi en ${fr(o.r().duree, 1)} min : ${aiguillesDites(t)}. ${t > 5 ? 'Lent : peu de cristaux, mais grands.' : 'Plus rapide : beaucoup de cristaux, petits.'}` : 'Refroidi d’un coup : une masse sans cristaux, comme du verre.', 'succes'); };
  const finMagma = () => { const r = o.r(); const m = o.m(); o.dire(`${cap(r.nomRoche)}, texture ${r.texture} : ${EXPLIQUE[r.texture]}.${m.sejour >= 100000 && m.sortie !== 'profondeur' ? ' Après 100 000 ans, tout était déjà solide : le magma n’est pas sorti.' : ''}`, 'succes'); };
  const magma = (p, t) => { aller('magma'); o.faire((m) => ({ ...m, ...p, avance: 0, marche: false })); o.dire(t); };
  const a = {
    poste(p) { aller(p); o.dire({ soufre: 'Choisis où refroidir le soufre fondu, puis verse.', echantillons: 'Regarde chaque roche à la loupe et range-la selon ses grains.', lames: 'Observe la lame, croise les filtres, tourne la platine, puis donne la texture.', magma: 'Règle le séjour dans la chambre et la sortie, puis lance le refroidissement.', alteration: 'Laisse l’eau agir sur le granite, puis lave l’arène sur le tamis.' }[p]); },
    milieu(b) { aller('soufre'); o.faire((m) => ({ ...m, milieu: b, secondes: 0, marche: false })); o.dire(`Le soufre refroidira dans : ${M.MILIEUX[b]}${b === 'etuve' ? ` à ${o.m().etuve} °C` : ''}.`); },
    etuve(v) { aller('soufre'); o.faire((m) => ({ ...m, etuve: v, milieu: 'etuve', secondes: 0, marche: false })); o.dire(`Étuve réglée à ${v} °C.`); },
    verser() { aller('soufre'); o.voir('plaque-soufre'); o.voir('loupe-soufre'); if (o.m().secondes >= M.DUREE_SOUFRE) o.faire((m) => ({ ...m, secondes: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    finSoufre() { aller('soufre'); o.voir('plaque-soufre'); o.voir('loupe-soufre'); o.faire((m) => ({ ...M.passer({ ...m, secondes: M.DUREE_SOUFRE }, 0), marche: false })); finSoufre(); },
    roche(id) { aller('echantillons'); o.voir('loupe-roches'); const x = M.ECHANTILLONS.find((q) => q.id === id); o.faire((m) => ({ ...m, roche: id })); o.dire(`${cap(x.nom)} : ${x.note}.`); },
    ranger(b) {
      aller('echantillons');
      o.voir('echantillons-roches');
      const x = M.ECHANTILLONS.find((q) => q.id === o.m().roche);
      const ok = b === x.structure;
      o.faire((m) => { const bacs = { ...m.bacs, [x.id]: b }; const reste = M.ECHANTILLONS.find((q) => bacs[q.id] !== q.structure && q.id !== x.id); return { ...m, bacs, roche: ok && reste ? reste.id : m.roche }; });
      o.dire(ok ? `Oui. ${cap(x.nom)}, roche ${x.famille}.` : `Regarde mieux à la loupe : ${x.note}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    lame(id) { aller('lames'); o.voir('vue-lame'); o.faire((m) => ({ ...m, lame: id, vise: null, vuPolarise: m.polarise && !m.vuPolarise.includes(id) ? [...m.vuPolarise, id] : m.vuPolarise })); o.dire(id === 'andesite' ? 'Lame mystère : observe et donne sa texture.' : `Lame de ${lame(id).nom} : ${lame(id).provenance}.`); },
    polariser() { aller('lames'); o.voir('microscope-polarisant'); o.faire((m) => ({ ...m, polarise: !m.polarise, vuPolarise: !m.polarise && !m.vuPolarise.includes(m.lame) ? [...m.vuPolarise, m.lame] : m.vuPolarise })); o.dire(o.m().polarise ? 'Filtres croisés : les cristaux prennent des couleurs et s’éteignent quand on tourne. Le verre reste noir.' : 'Lumière naturelle.'); },
    platine(v) { aller('lames'); o.voir('microscope-polarisant'); o.faire((m) => ({ ...m, platine: v })); },
    tourner() { aller('lames'); o.voir('microscope-polarisant'); o.faire((m) => ({ ...m, marche: !m.marche })); o.dire(o.m().marche ? 'La platine tourne : regarde les cristaux s’allumer et s’éteindre.' : 'Platine arrêtée.'); },
    viser(x, y) {
      aller('lames');
      o.voir('vue-lame');
      const c = viser(o.m().lame, x, y);
      if (!c) { o.dire('Ici, c’est du verre : pas de cristal.'); return null; }
      const compte = o.m().lame === 'granite' && !o.m().mineraux.includes(c.mineral);
      o.faire((m) => ({ ...m, vise: [x, y], mineraux: compte ? [...m.mineraux, c.mineral] : m.mineraux }));
      o.dire(`${cap(MINERAUX[c.mineral].nom)} : ${MINERAUX[c.mineral].indice}.`, compte ? 'succes' : 'info');
      return c.mineral;
    },
    texture(t) { aller('lames'); o.voir('vue-lame'); const l = lame(o.m().lame); o.faire((m) => ({ ...m, textures: { ...m.textures, [l.id]: t } })); const ok = l.texture === t; o.dire(ok ? `Oui, texture ${t} : ${EXPLIQUE[t]}.` : `Pas ${t}. Demande-toi : les cristaux se touchent-ils tous ? Y a-t-il du verre, noir en lumière polarisée ?`, ok ? 'succes' : 'attention'); return ok; },
    origine: (v) => magma({ origine: v }, `Magma ${M.ORIGINES[v]} : il donne des roches ${v === 'claire' ? 'claires' : 'sombres'}.`),
    sejour: (v) => magma({ sejour: v }, v ? `Séjour de ${M.sejourDit(v)} dans la chambre : des cristaux ont le temps de naître.` : 'Aucun séjour : le magma part tout de suite.'),
    sortie: (v) => magma({ sortie: v }, `Ensuite, le magma ${M.SORTIES[v]}.`),
    lancer() { aller('magma'); o.voir('coupe-croute'); o.voir('loupe-magma'); if (o.m().avance >= M.DUREE_MAGMA) o.faire((m) => ({ ...m, avance: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    finMagma() { aller('magma'); o.voir('coupe-croute'); o.voir('loupe-magma'); o.faire((m) => ({ ...M.passer({ ...m, avance: M.DUREE_MAGMA }, 0), marche: false })); finMagma(); },
    alterer() { aller('alteration'); o.voir('bloc-granite'); if (o.m().ans >= M.ANS_ALTERATION) o.faire((m) => ({ ...m, ans: 0, lave: false })); o.faire((m) => ({ ...m, marche: !m.marche, lave: false })); },
    ans(v) { aller('alteration'); o.voir('bloc-granite'); o.faire((m) => ({ ...m, ans: v, lave: false, marche: false })); o.dire(v ? `Après ${M.sejourDit(v)} : feldspath ${fr(o.r().feldspath, 0)} %, quartz ${fr(o.r().quartz, 0)} %.` : 'Granite sain.'); },
    laver() { aller('alteration'); o.voir('tamis-arene'); if (o.m().ans < 20000) return o.dire('Le granite est encore dur : il n’y a pas d’arène à laver.', 'attention'); o.faire((m) => ({ ...m, lave: true, marche: false })); return o.dire('L’argile part avec l’eau. Les grains de quartz restent sur le tamis : c’est du sable.', 'succes'); },
    passer(dt) { if (!o.m().marche) return; const p = o.m().poste; o.faire((m) => M.passer(m, dt)); if (o.m().marche) return; if (p === 'soufre') finSoufre(); if (p === 'magma') finMagma(); if (p === 'alteration') o.dire('Le granite est devenu des boules entourées d’arène.', 'succes'); },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurMagma,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      soufre: () => [...Object.entries(M.MILIEUX).map(([b, n]) => [`milieu-${b}`, cap(n), null, () => a.milieu(b), m.milieu === b]), ['verser', m.marche ? 'Arrêter' : 'Verser', m.marche ? Pause : Play, a.verser, m.marche], ['fin-soufre', 'Voir le résultat', FastForward, a.finSoufre]],
      echantillons: () => Object.entries(M.STRUCTURES).map(([b, n]) => [`bac-${b}`, cap(n), null, () => a.ranger(b), m.bacs[m.roche] === b]),
      lames: () => [['polariser', m.polarise ? 'Lumière naturelle' : 'Croiser les filtres', Sun, a.polariser, m.polarise], ['tourner', m.marche ? 'Arrêter' : 'Tourner la platine', m.marche ? Pause : RotateCw, a.tourner, m.marche], ...Object.keys(M.TEXTURES).map((t) => [`texture-${t}`, cap(t), null, () => a.texture(t), m.textures[m.lame] === t])],
      magma: () => [...Object.entries(M.SORTIES).map(([b, n]) => [`sortie-${b}`, cap(n), b === 'eau' ? Waves : null, () => a.sortie(b), m.sortie === b]), ['lancer', m.marche ? 'Arrêter' : 'Refroidir', m.marche ? Pause : Play, a.lancer, m.marche], ['fin-magma', 'Voir le résultat', FastForward, a.finMagma]],
      alteration: () => [['alterer', m.marche ? 'Arrêter' : 'Laisser agir l’eau', m.marche ? Pause : Clock, a.alterer, m.marche], ['laver', 'Laver l’arène', Droplets, a.laver, m.lave], ['sain', 'Granite sain', RotateCcw, () => a.ans(0)]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      soufre: () => [`${cap(M.MILIEUX[m.milieu])} : soufre à ${fr(r.temperature, 0)} °C`, `essais : ${m.essais.length} sur 3`],
      echantillons: () => [`Roche : ${M.ECHANTILLONS.find((x) => x.id === m.roche).nom}`, `${r.bienRanges} sur ${M.ECHANTILLONS.length} bien rangées`],
      lames: () => [`${cap(nomLame(m.lame))}, ${m.polarise ? 'lumière polarisée' : 'lumière naturelle'}`, `textures : ${r.bonnesTextures} sur 4, minéraux du granite : ${m.mineraux.length} sur 3`],
      magma: () => [m.avance >= M.DUREE_MAGMA ? `${cap(r.nomRoche)}, texture ${r.texture}` : `Chambre : ${M.sejourDit(m.sejour)}, puis ${M.SORTIES[m.sortie]}`, `roches obtenues : ${m.obtenues.length} sur 6`],
      alteration: () => [m.ans ? `Après ${M.sejourDit(Math.round(m.ans / 1000) * 1000)}` : 'Granite sain', `feldspath ${fr(r.feldspath, 0)} %, argile ${fr(r.argile, 0)} %`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['refroidissement', Timer, 'Soufre', 'de 115 à 95 °C', r.duree < 0.1 ? `${fr(r.duree * 60, 0)} s` : `${fr(r.duree, 1)} min`],
    ['cristal', Gem, 'Plus grand cristal', nomLame(m.lame), r.grandCristal ? `${fr(r.grandCristal, 1)} mm` : 'aucun'],
    ['chambre', Mountain, 'Cristaux nés en profondeur', M.sejourDit(m.sejour), r.phenocristaux ? `${fr(r.phenocristaux, 1)} mm` : 'aucun'],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'soufre' && <Curseur id="etuve" nom="Température de l’étuve" valeur={m.etuve} min={40} max={90} pas={2} texte={`${m.etuve} °C`} onChange={a.etuve} />}
      {m.poste === 'echantillons' && <Puces attribut="roche" options={M.ECHANTILLONS.map((x) => [x.id, cap(x.nom)])} valeur={m.roche} onChange={a.roche} />}
      {m.poste === 'lames' && <><Puces attribut="lame" options={LAMES.map((l) => [l.id, cap(nomLame(l.id))])} valeur={m.lame} onChange={a.lame} /><Curseur id="platine" nom="Platine tournante" valeur={Math.round(m.platine)} min={0} max={360} pas={5} texte={`${fr(m.platine, 0)}°`} onChange={a.platine} /></>}
      {m.poste === 'magma' && <><Choix id="origine" nom="Magma" valeur={m.origine} options={Object.entries(M.ORIGINES).map(([id, n]) => [id, cap(n)])} onChange={a.origine} /><Puces attribut="sejour" options={M.SEJOURS.map((v) => [String(v), v ? M.sejourDit(v) : 'aucun séjour'])} valeur={String(m.sejour)} onChange={(v) => a.sejour(Number(v))} /></>}
      {m.poste === 'alteration' && <Curseur id="ans" nom="Durée d’altération" valeur={Math.round(m.ans / 10000) * 10000} min={0} max={M.ANS_ALTERATION} pas={10000} texte={m.ans < 5000 ? 'granite sain' : M.sejourDit(Math.round(m.ans / 10000) * 10000)} onChange={a.ans} />}
    </>
  ),
  objet: (m) => ({ soufre: 'loupe-soufre', echantillons: 'echantillons-roches', lames: 'vue-lame', magma: 'coupe-croute', alteration: 'bloc-granite' })[m.poste],
  schemaTitre: 'Vitesse et cristaux',
  schema: () => (
    <>
      <svg viewBox="0 0 250 84" className="gf-schema" role="img" aria-label="Refroidissement lent, rapide, brutal et texture obtenue">
        {[[45, 'lent', 'grenue', '#efe6da'], [125, 'rapide', 'microlitique', '#8d8478'], [205, 'brutal', 'vitreuse', '#1a1b20']].map(([x, v, t, c]) => <g key={t}><circle cx={x} cy="34" r="22" fill={c} stroke="#334155" strokeWidth="1.500" /><text x={x} y="9" fontSize="8.500" textAnchor="middle" fill="#334155" fontWeight="700">{v}</text><text x={x} y="70" fontSize="8.500" textAnchor="middle" fill="#334155" fontWeight="700">{t}</text></g>)}
        <path d="M45 12V56M24 30L45 38L66 28M32 50L45 38M28 20L45 26L62 18" stroke="#6b5744" strokeWidth="1.500" fill="none" /><path d="M110 24l8 3M126 20l8 4M112 40l9 2M130 46l8 3M118 50l7 1M136 32l7 3" stroke="#fff" strokeWidth="1.600" /><path d="M121 30l9 -2l3 8l-9 3Z" fill="#f3ece0" /><path d="M192 26Q204 20 214 24" stroke="#fff" strokeWidth="2" opacity=".6" fill="none" />
      </svg>
      <p className="gd-note">Plus le refroidissement est lent, plus les cristaux ont le temps de grandir.</p>
    </>
  ),
  libre: 'Mode libre : cherche comment obtenir les six roches.',
});
