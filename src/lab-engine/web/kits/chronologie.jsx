'use client';
// Kit « Lire l'âge des roches » : coupe à raconter, falaises à relier, atomes à compter, corde du temps (SVT 3e, L15).
import dynamic from 'next/dynamic';
import { Atom, Check, Clock, Film, Flag, Hammer, Layers, Link2, Pause, Play, Radio, Ruler, RotateCcw, Scale, SkipForward, Undo2, Unlink, ZoomIn } from 'lucide-react';
import { fr } from '@/lab-engine/core/atelier';
import * as M from '@/lab-engine/models/chronologie/modele';
import { direAge, direMetre, moteurChronologie } from '@/lab-engine/models/chronologie/moteur';
import { useTic } from '../paillasse/horloge';
import Vue2D from '../chronologie/Vue2D';
import { ERE_COULEUR } from '../chronologie/noms';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../chronologie/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['coupe', 'Lire une coupe'], ['fossiles', 'Relier deux falaises'], ['atomes', 'L’horloge des atomes'], ['corde', 'La corde du temps']];

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return !apres.refus;
  };
  // Les deux couches à relier sont choisies dans les réglages, ou en fouillant une couche de chaque falaise.
  const choix = { nord: 'N1', sud: 'S1' };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    coupe: (v) => faire((m) => M.choisirCoupe(m, v), 'bloc-coupe'),
    ranger: (id) => faire((m) => M.ranger(m, id), 'rail-evenements'),
    retirer: () => faire(M.retirer, 'rail-evenements'),
    effacer: () => faire(M.effacer, 'rail-evenements'),
    verifier: () => faire(M.verifier, 'rail-evenements'),
    film: () => faire(M.tourner, 'bloc-coupe'),
    image: (t) => faire((m) => M.placerFilm(m, t), 'bloc-coupe'),
    fouiller: (id) => { choix[id[0] === 'N' ? 'nord' : 'sud'] = id; o.ui({ nord: choix.nord, sud: choix.sud }); return faire((m) => M.fouiller(m, id), 'table-fossiles'); },
    viser: (cote, id) => { choix[cote] = id; o.ui({ nord: choix.nord, sud: choix.sud }); },
    relier: (a, b) => faire((m) => M.relier(m, a ?? choix.nord, b ?? choix.sud), 'falaises-fossiles'),
    delier: () => faire(M.delier, 'falaises-fossiles'),
    prendre: (e) => faire((m) => M.prendre(m, e), 'echantillons-dater'),
    lancer: () => faire(M.lancerAtomes, 'cuve-atomes'),
    periode: () => faire(M.uneP, 'cuve-atomes'),
    remettre: () => faire(M.remettre, 'cuve-atomes'),
    mesurerPart: () => faire(M.mesurerPart, 'echantillons-dater'),
    estimer: (x) => faire((m) => M.estimer(m, x), 'compteur-atomes'),
    fait: (f) => faire((m) => M.choisirFait(m, f), 'piquets-temps'),
    loupe: (l) => faire((m) => M.changerLoupe(m, l), 'corde-temps'),
    avancer: (x) => faire((m) => M.avancer(m, x), 'piquets-temps'),
    planter: () => faire(M.planter, 'piquets-temps'),
    enlever: () => faire(M.enleverPiquets, 'piquets-temps'),
    tic(dt) { if (o.m().marche) o.faire((m) => M.tic(m, dt)); },
  };
}
function Horloge({ m, a }) { useTic(m.marche, a.tic); return null; }
export default fabriquerKit({
  moteur: moteurChronologie,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, a }) => {
    if (m.poste === 'coupe')
      return [
        ...(m.verifie && r.juste ? [] : [...r.coupe.evenements.map((e) => [`ev-${e.id}`, `${e.id} : ${e.nom.replace(/ .$/, '')}`, Layers, () => a.ranger(e.id), m.ordre.includes(e.id)]), '|']),
        ['verifier', 'Vérifier l’ordre', Check, a.verifier, m.verifie],
        ['retirer', 'Retirer le dernier', Undo2, a.retirer],
        ['effacer', 'Tout effacer', RotateCcw, a.effacer],
        ['film', m.marche === 'film' ? 'Pause' : 'Lancer le film', m.marche === 'film' ? Pause : Film, a.film, m.marche === 'film'],
      ];
    if (m.poste === 'fossiles')
      return [
        ...['nord', 'sud'].flatMap((c) => M.FALAISES[c].couches.map((x) => [`c-${x.id}`, `Fouiller ${x.id}`, Hammer, () => a.fouiller(x.id), m.vues.includes(x.id)])),
        '|',
        ['relier', 'Relier les deux couches', Link2, () => a.relier()],
        ['delier', 'Retirer les cordes', Unlink, a.delier],
      ];
    if (m.poste === 'atomes')
      return [
        ['lancer', m.marche ? 'Pause' : 'Lancer l’horloge', m.marche ? Pause : Play, a.lancer, m.marche === 'atomes'],
        ['periode', 'Une période', SkipForward, a.periode],
        ['remettre', 'Remettre à zéro', RotateCcw, a.remettre],
        '|',
        ['mesurer-part', 'Mesurer l’échantillon', Radio, a.mesurerPart, m.mesure],
      ];
    return [
      ['planter', 'Planter le piquet', Flag, a.planter],
      ['enlever', 'Enlever les piquets', RotateCcw, a.enlever],
      '|',
      ...Object.keys(M.LOUPES).map((l) => [`l-${l}`, { corde: 'Toute la corde', metres: '6 derniers mètres', centimetres: '10 derniers cm' }[l], l === 'corde' ? Ruler : ZoomIn, () => a.loupe(l), m.loupe === l]),
    ];
  },
  frise: ({ m, r }) => [{ coupe: 'Dans quel ordre tout cela s’est-il passé ?', fossiles: 'Quelles couches ont le même âge ?', atomes: 'Quel âge a cet échantillon ?', corde: 'Où se place chaque événement ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'coupe')
      return [
        ['coupe', Layers, 'Coupe', `${r.n} événements`, r.coupe.nom],
        ['ranges', Check, 'Événements rangés', m.verifie ? (r.juste ? 'ordre juste' : 'à corriger') : 'à vérifier', `${m.ordre.length} sur ${r.n}`],
        ['essais', Scale, 'Vérifications', 'moins, c’est mieux', `${m.essais}`],
        ['film', Film, 'Film', r.juste && m.verifie ? 'fais-le défiler' : 'après une liste juste', m.film >= r.n ? 'aujourd’hui' : `étape ${Math.min(r.n, Math.floor(m.film) + 1)}`],
      ];
    if (m.poste === 'fossiles') {
      const c = m.couche ? M.coucheDe(m.couche) : null;
      return [
        ['vues', Hammer, 'Couches fouillées', 'deux falaises', `${m.vues.length} sur 8`],
        ['couche', Layers, 'Couche choisie', c ? { calcaire: 'calcaire', argile: 'argile', gres: 'grès', ardoise: 'ardoise' }[c.roche] : 'touche une couche', c ? c.id : '?'],
        ['fossile', ZoomIn, 'Fossile', c ? (M.FOSSILES[c.fossile].bon ? 'bon fossile pour dater' : 'mauvais fossile pour dater') : 'à trouver', c ? M.FOSSILES[c.fossile].nom : '?'],
        ['liens', Link2, 'Liens justes', 'trois à trouver', `${r.liens} sur 3`],
      ];
    }
    if (m.poste === 'atomes')
      return [
        ['restants', Atom, 'Atomes restants', `sur ${M.N_ATOMES}`, `${r.restants}`],
        ['temps', Clock, 'Temps écoulé', direAge(m.temps * r.iso.T), `${fr(m.temps, 2)} période${m.temps >= 2 ? 's' : ''}`],
        ['part', Radio, 'Part mesurée', M.ECHANTILLONS[m.echantillon].nom, m.mesure ? `${fr(r.part * 100, 1)} %` : '?'],
        ['age', Scale, 'Âge proposé', `courbe : ${fr(M.reste(m.estime) * 100, 1)} %`, m.mesure ? direAge(r.age) : '?'],
      ];
    return [
      ['fait', Flag, 'Événement', M.FAITS[m.fait].dit, M.FAITS[m.fait].nom],
      ['metre', Ruler, 'Place du piquet', 'distance à aujourd’hui', direMetre(m.metre)],
      ['ma', Clock, 'Date de cet endroit', M.ERES[r.ere].nom, `${fr(r.ma, r.ma < 10 ? 1 : 0)} Ma`],
      ['justes', Check, 'Piquets bien placés', 'dix en tout', `${r.piquets.length} sur ${Object.keys(m.places).length}`],
    ];
  },
  reglages: ({ m, r, a, extra }) => (
    <>
      <Horloge m={m} a={a} />
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'coupe' && <Choix id="coupe" nom="Coupe" valeur={m.coupe} options={Object.entries(M.COUPES).map(([k, c]) => [k, c.nom])} onChange={a.coupe} />}
      {m.poste === 'coupe' && m.verifie && r.juste && <Curseur id="film" nom="Film" valeur={m.film} texte={m.film >= r.n ? 'aujourd’hui' : `étape ${Math.floor(m.film) + 1}`} min={0} max={r.n} pas={0.1} onChange={a.image} />}
      {m.poste === 'fossiles' && ['nord', 'sud'].map((c) => <Choix key={c} id={`couche-${c}`} nom={`Couche ${c}`} valeur={extra?.[c] ?? (c === 'nord' ? 'N1' : 'S1')} options={M.FALAISES[c].couches.map((x) => [x.id, m.vues.includes(x.id) ? `${x.id} : ${M.FOSSILES[x.fossile].nom.toLowerCase()}` : `${x.id}, à fouiller`])} onChange={(v) => a.viser(c, v)} />)}
      {m.poste === 'atomes' && <Choix id="echantillon" nom="Échantillon" valeur={m.echantillon} options={Object.entries(M.ECHANTILLONS).map(([k, e]) => [k, e.nom])} onChange={a.prendre} />}
      {m.poste === 'atomes' && m.mesure && <Curseur id="estime" nom="Âge proposé" valeur={m.estime} texte={direAge(r.age)} min={0} max={6} pas={0.01} onChange={a.estimer} />}
      {m.poste === 'corde' && (
        <>
          <Choix id="fait" nom="Événement" valeur={m.fait} options={Object.entries(M.FAITS).map(([k, f]) => [k, f.nom])} onChange={a.fait} />
          <Choix id="loupe" nom="Loupe" valeur={m.loupe} options={Object.entries(M.LOUPES).map(([k, l]) => [k, l.nom])} onChange={a.loupe} />
          <Curseur id="metre" nom="Distance à aujourd’hui" valeur={m.metre} texte={direMetre(m.metre)} min={0} max={M.LOUPES[m.loupe].max} pas={M.LOUPES[m.loupe].pas} onChange={a.avancer} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ coupe: 'bloc-coupe', fossiles: 'falaises-fossiles', atomes: 'cuve-atomes', corde: 'corde-temps' })[m.poste],
  schemaTitre: 'Les ères géologiques',
  schema: () => (
    <>
      <svg viewBox="0 0 220 118" className="gf-schema" role="img" aria-label="Échelle des temps : Précambrien jusqu’à 540 millions d’années, Paléozoïque jusqu’à 252, Mésozoïque jusqu’à 66, Cénozoïque jusqu’à aujourd’hui.">
        {[['cenozoique', '66 Ma à aujourd’hui'], ['mesozoique', '252 à 66 Ma'], ['paleozoique', '540 à 252 Ma'], ['precambrien', '4 600 à 540 Ma']].map(([k, t], i) => (
          <g key={k} transform={`translate(4 ${4 + i * 28})`}><rect width="88" height="24" rx="6" fill={ERE_COULEUR[k]} stroke="#16203a" /><text x="44" y="16" fontSize="10" fontWeight="800" textAnchor="middle" fill="#16203a">{M.ERES[k].nom}</text><text x="100" y="16" fontSize="9.4" fontWeight="700" fill="#16203a">{t}</text></g>
        ))}
      </svg>
      <p className="gd-note">La plus récente est en haut, comme dans les couches. Ma : million d’années.</p>
    </>
  ),
  libre: 'Mode libre : date le cristal de granite, puis cherche dans quelle ère placer son âge.',
});
