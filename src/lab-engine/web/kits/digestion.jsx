'use client';
// Kit « digestion et absorption » (SVT 4e, L2).
import dynamic from 'next/dynamic';
import { AlarmClock, ArrowLeft, ArrowRight, Droplet, FlaskConical, HeartPulse, Layers, Play, RefreshCw, Search, TestTube, Utensils, Waves } from 'lucide-react';
import { moteurDigestion } from '@/lab-engine/models/digestion/moteur';
import * as M from '@/lab-engine/models/digestion/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../digestion/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../digestion/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['voyage', 'Voyage du repas', Utensils], ['tubes', 'Digestion en tubes', TestTube], ['paroi', 'Paroi de l’intestin', Waves]];
const OU = { 'assiette-repas': 'voyage', 'corps-digestif': 'voyage', 'loupe-molecules': 'voyage', 'tubes-bains': 'tubes', 'enzymes-digestives': 'tubes', 'eau-iodee-digestion': 'tubes', 'liqueur-fehling-dig': 'tubes', 'tableau-tubes': 'tubes', 'paroi-intestin': 'paroi', 'nutriments-paroi': 'paroi', 'dosage-sang': 'paroi' };
const m2 = (s) => `${fr(s, s < 2 ? 2 : 0)} m²`;

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const a = {
    poste(p) {
      aller(p);
      o.dire({ voyage: 'Fais avancer le repas et regarde les molécules dans la loupe.', tubes: `${M.SERIES[o.m().serie].question} Prévois, puis lance.`, paroi: 'Zoome sur la paroi, puis fais passer un repas.' }[p]);
    },
    // ——— voyage
    etape(e) {
      aller('voyage');
      o.voir('corps-digestif');
      o.faire((m) => M.allerEtape(m, e));
      const x = M.ETAPES[o.m().etape];
      o.dire(`${x.nom}${x.duree ? `, ${x.duree}` : ''}. ${x.action}`);
    },
    avancer: () => a.etape(o.m().etape >= M.ETAPES.length - 1 ? 0 : o.m().etape + 1),
    reculer: () => a.etape(o.m().etape - 1),
    macher() {
      aller('voyage');
      o.voir('assiette-repas');
      o.faire((m) => ({ ...m, mache: !m.mache }));
      o.dire(o.m().mache ? 'Repas bien mâché : les sucs touchent toute la nourriture.' : 'Avalé sans mâcher : les gros morceaux ne sont attaqués qu’en surface.', o.m().mache ? 'info' : 'attention');
    },
    suivre(f) {
      aller('voyage');
      o.voir('loupe-molecules');
      o.faire((m) => ({ ...m, suivie: m.suivie === f ? null : f }));
      const s = o.m().suivie;
      o.dire(!s ? 'Toutes les molécules sont en couleur.' : s === 'fibres' || s === 'vitamines' ? `Tu suis : ${M.FAMILLES[s].nom}. Aucune enzyme ne les découpe.` : `Tu suis : ${M.FAMILLES[s].nom}. À la fin : ${M.FAMILLES[s].petit}.`);
    },
    // ——— tubes
    serie(s) {
      aller('tubes');
      o.voir('tubes-bains');
      o.faire((m) => M.choisirSerie(m, s));
      o.dire(`${M.SERIES[s].question} Touche un tube pour lire son contenu.`);
    },
    serieSuivante: () => { const l = Object.keys(M.SERIES); a.serie(l[(l.indexOf(o.m().serie) + 1) % l.length]); },
    tube(i) {
      aller('tubes');
      o.voir('tubes-bains');
      o.faire((m) => ({ ...m, choisi: Math.min(i, m.tubes.length - 1) }));
      const t = o.m().tubes[o.m().choisi];
      o.dire(`Tube ${o.m().choisi + 1} : ${M.contenu(t)}.${o.m().minutes ? ` Aspect : ${M.aspect(t)}.` : ''}`);
    },
    modifier(p) {
      aller('tubes');
      o.voir('enzymes-digestives');
      o.faire((m) => M.modifierTube(m, p));
      o.dire(`Tube ${o.m().choisi + 1} : ${M.contenu(o.m().tubes[o.m().choisi])}. Le chronomètre repart à zéro.`);
    },
    lancer() {
      aller('tubes');
      o.voir('tubes-bains');
      if (o.m().minutes >= M.DUREE) return o.dire('Une heure est passée. Fais les tests ou change de série.');
      o.faire((m) => ({ ...m, marche: !m.marche }));
      return o.dire(o.m().marche ? 'Le temps passe : une minute compte pour une fraction de seconde.' : 'Pause.');
    },
    passer(min) {
      const avant = o.m().minutes;
      o.faire((m) => M.passerTubes(m, min));
      if (avant < M.DUREE && o.m().minutes >= M.DUREE) o.dire(`Une heure est passée. ${o.m().tubes.some((t) => t.aliment === 'amidon') ? 'Teste maintenant avec les réactifs.' : 'Compare l’aspect des tubes.'}`, 'succes');
    },
    attendre() { aller('tubes'); o.voir('tableau-tubes'); a.passer(M.DUREE); },
    iode() {
      aller('tubes');
      o.voir('eau-iodee-digestion');
      if (!o.m().tubes.some((t) => t.aliment === 'amidon')) return o.dire('L’eau iodée cherche l’amidon : il n’y en a pas dans cette série.', 'attention');
      o.faire((m) => ({ ...m, iode: true, marche: false, faites: m.minutes >= 30 && m.fehling ? [...new Set([...m.faites, m.serie])] : m.faites }));
      const l = o.m().tubes.map((t, i) => (M.iode(t) ? i + 1 : 0)).filter(Boolean);
      return o.dire(l.length ? `Bleu-noir dans ${l.length > 1 ? 'les tubes' : 'le tube'} ${l.join(', ')} : il y reste de l’amidon.` : 'Aucun bleu : il n’y a plus d’amidon.', 'succes');
    },
    fehling() {
      aller('tubes');
      o.voir('liqueur-fehling-dig');
      if (!o.m().tubes.some((t) => t.aliment === 'amidon')) return o.dire('La liqueur de Fehling cherche le maltose et le glucose : il n’y a pas d’amidon à couper ici.', 'attention');
      o.faire((m) => ({ ...m, fehling: true, marche: false, faites: m.minutes >= 30 && m.iode ? [...new Set([...m.faites, m.serie])] : m.faites }));
      const l = o.m().tubes.map((t, i) => (M.fehling(t) ? i + 1 : 0)).filter(Boolean);
      return o.dire(l.length ? `Rouge brique dans ${l.length > 1 ? 'les tubes' : 'le tube'} ${l.join(', ')} : l’amidon est devenu du maltose.` : 'Tout reste bleu : pas de sucre réducteur.', 'succes');
    },
    recommencer() { a.serie(o.m().serie); },
    // ——— paroi
    zoom(n) {
      aller('paroi');
      o.voir('paroi-intestin');
      o.faire((m) => ({ ...m, niveau: Math.max(0, Math.min(3, n)), apres: 0 }));
      const x = M.NIVEAUX[o.m().niveau];
      o.dire(o.m().niveau ? `On ajoute les ${x.nom} : la surface est multipliée par ${x.facteur}. Total : ${m2(o.r().surface)}.` : `Un simple tube : ${m2(o.r().surface)} seulement.`);
    },
    zoomer: () => a.zoom(o.m().niveau >= 3 ? 0 : o.m().niveau + 1),
    repas(t) {
      aller('paroi');
      o.voir('nutriments-paroi');
      o.faire((m) => ({ ...m, apres: Math.max(0, Math.min(M.REPAS_MAX, t)), niveau: 2 }));
      o.voir('dosage-sang');
      const s = o.r().sang;
      o.dire(o.m().apres ? `${fr(o.m().apres, 0)} min après le repas : glucose ${fr(s.glucose, 2)} g/L, acides aminés ${fr(s.aa, 2)} g/L, graisses ${fr(s.graisses, 2)} g/L.` : 'Avant le repas.');
    },
    demiHeure: () => a.repas(o.m().apres >= M.REPAS_MAX ? 0 : o.m().apres + 30),
    aplatir() {
      aller('paroi');
      o.voir('paroi-intestin');
      o.faire((m) => ({ ...m, aplaties: !m.aplaties, niveau: 2 }));
      o.dire(o.m().aplaties ? `Villosités aplaties par une maladie : ${m2(o.r().utile)} au lieu de 198 m². Une grande partie des nutriments n’entre plus.` : 'Villosités normales : grande surface, paroi fine, beaucoup de sang.', o.m().aplaties ? 'attention' : 'info');
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
      if (id === 'nutriments-paroi' && o.m().niveau !== 2) o.faire((m) => ({ ...m, niveau: 2 }));
    },
  };
  return a;
}
const TOURS = { enzyme: ['aucune', 'amylase', 'pepsine', 'lipase'], T: [0, 37, 100] };
export default fabriquerKit({
  moteur: moteurDigestion,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      voyage: () => [
        ['reculer', 'Étape précédente', ArrowLeft, a.reculer, false, m.etape <= 0],
        ['avancer', m.etape >= 6 ? 'Nouveau repas' : 'Étape suivante', ArrowRight, a.avancer],
        ['macher', m.mache ? 'Avaler sans mâcher' : 'Bien mâcher', Utensils, a.macher, m.mache],
        ...['amidon', 'protides', 'lipides', 'fibres', 'vitamines'].map((f) => [`suivre-${f}`, `Suivre : ${f}`, null, () => a.suivre(f), m.suivie === f]),
      ],
      tubes: () => [
        ['serie', 'Série suivante', FlaskConical, a.serieSuivante],
        ['lancer', m.marche ? 'Pause' : 'Lancer le chronomètre', Play, a.lancer, m.marche, m.minutes >= M.DUREE],
        ['attendre', 'Attendre une heure', AlarmClock, a.attendre, false, m.minutes >= M.DUREE],
        ['iode', 'Tester à l’eau iodée', Droplet, a.iode, m.iode],
        ['fehling', 'Tester à la liqueur de Fehling', Droplet, a.fehling, m.fehling],
        ['recommencer', 'Recommencer la série', RefreshCw, a.recommencer],
      ],
      paroi: () => [
        ['zoomer', m.niveau >= 3 ? 'Revenir au tube lisse' : 'Zoomer sur la paroi', Search, a.zoomer],
        ['repas', m.apres >= M.REPAS_MAX ? 'Avant le repas' : 'Avancer de 30 min', AlarmClock, a.demiHeure],
        ['aplatir', m.aplaties ? 'Villosités normales' : 'Villosités aplaties', Layers, a.aplatir, m.aplaties],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      voyage: () => [`${M.ETAPES[m.etape].nom}${m.mache ? '' : ', mal mâché'}`, `coupés : amidon ${fr(r.coupes.amidon * 100, 0)} %, protides ${fr(r.coupes.protides * 100, 0)} %, lipides ${fr(r.coupes.lipides * 100, 0)} %`],
      tubes: () => [`${M.SERIES[m.serie].nom} : ${fr(m.minutes, 0)} min`, `tube ${m.choisi + 1} : ${M.contenu(m.tubes[m.choisi])}`],
      paroi: () => (m.apres ? [`${fr(m.apres, 0)} min après le repas`, `glucose ${fr(r.sang.glucose, 2)} g/L dans le sang`] : [`Paroi : ${M.NIVEAUX[m.niveau].nom}`, `surface ${m2(r.surface)}`]),
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['etape', Utensils, 'Repas', M.ETAPES[m.etape].duree || 'fin du trajet', M.ETAPES[m.etape].nom],
    ['tubes', TestTube, 'Tubes digérés', M.SERIES[m.serie].nom, `${r.digeres} sur ${m.tubes.length}`],
    ['sang', HeartPulse, 'Glucose du sang', m.apres ? `${fr(m.apres, 0)} min après` : 'à jeun', `${fr(r.sang.glucose, 2)} g/L`],
  ],
  reglages: ({ m, a }) => {
    const t = m.tubes[m.choisi];
    return (
      <>
        <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
        {m.poste === 'voyage' && <Puces attribut="etape" options={M.ETAPES.map((e, i) => [String(i), e.nom])} valeur={String(m.etape)} onChange={(i) => a.etape(Number(i))} />}
        {m.poste === 'tubes' && (
          <>
            <Choix id="serie" nom="Série" valeur={m.serie} options={Object.entries(M.SERIES).map(([id, s]) => [id, s.nom])} onChange={a.serie} />
            <Puces attribut="tube" options={m.tubes.map((_, i) => [String(i), `Tube ${i + 1}`])} valeur={String(m.choisi)} onChange={(i) => a.tube(Number(i))} />
            <Choix id="enzyme" nom="Enzyme" valeur={t.enzyme} options={TOURS.enzyme.map((e) => [e, M.NOM_ENZYME[e]])} onChange={(enzyme) => a.modifier({ enzyme })} />
            <Choix id="bain" nom="Bain" valeur={String(t.T)} options={TOURS.T.map((x) => [String(x), `${x} °C`])} onChange={(T) => a.modifier({ T: Number(T) })} />
            <Choix id="etat" nom="Enzyme avant l’essai" valeur={t.etat} options={[['fraiche', 'fraîche'], ['congelee', 'congelée'], ['bouillie', 'bouillie']]} onChange={(etat) => a.modifier({ etat })} />
          </>
        )}
        {m.poste === 'paroi' && (
          <>
            <Choix id="zoom" nom="Zoom" valeur={String(m.niveau)} options={M.NIVEAUX.map((n, i) => [String(i), n.nom])} onChange={(n) => a.zoom(Number(n))} />
            <Curseur id="apres" nom="Après le repas" valeur={m.apres} min={0} max={M.REPAS_MAX} pas={5} texte={`${m.apres} min`} onChange={a.repas} />
          </>
        )}
      </>
    );
  },
  objet: (m) => ({ voyage: 'corps-digestif', tubes: 'tubes-bains', paroi: 'paroi-intestin' })[m.poste],
  schemaTitre: 'Simplification moléculaire',
  schema: () => (
    <>
      <svg viewBox="0 0 250 112" className="gf-schema" role="img" aria-label="Une grosse molécule est coupée en petites molécules">
        {[['amidon', '#2f6fd0', 'amylase', 'glucose'], ['protides', '#c2431d', 'pepsine…', 'acides aminés'], ['lipides', '#b97a08', 'lipase', 'acides gras, glycérol']].map(([t, c, e, f], j) => (
          <g key={t} transform={`translate(0 ${j * 36})`}>
            {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={10 + i * 11} cy={10 + (i % 2) * 5} r="5.5" fill={c} stroke="#fff" strokeWidth="1" />)}
            <text x="42" y="31" fontSize="10.5" fontWeight="800" textAnchor="middle" fill={c}>{t}</text>
            <path d="M92 13H138M132 8L139 13L132 18" fill="none" stroke="#16203a" strokeWidth="2" />
            <text x="115" y="7" fontSize="9.500" fontWeight="700" textAnchor="middle">{e}</text>
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={154 + i * 17} cy={8 + ((i * 7) % 12)} r="5.500" fill={c} />)}
            <text x="196" y="31" fontSize="10.500" fontWeight="800" textAnchor="middle" fill={c}>{f}</text>
          </g>
        ))}
      </svg>
      <p className="gd-note">Fibres, eau, vitamines et sels minéraux ne sont pas découpés.</p>
      <p className="gd-note">Une enzyme agit sur un seul type d’aliment, vers 37 °C ; bouillie, elle est détruite.</p>
    </>
  ),
  libre: 'Mode libre : suis un repas, invente tes tubes, explore la paroi de l’intestin.',
});
