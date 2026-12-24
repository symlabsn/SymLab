'use client';
// Kit « volcanisme » (SVT 4e, L11).
import dynamic from 'next/dynamic';
import { ArrowRight, Clock, FastForward, FlaskConical, Flame, Globe, Layers, Mountain, Package, Pause, Play, RotateCcw, Siren, Waypoints } from 'lucide-react';
import { hauteurDite, moteurVolcan } from '@/lab-engine/models/volcan/moteur';
import * as M from '@/lab-engine/models/volcan/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../volcan/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../volcan/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['maquette', 'Maquettes', FlaskConical], ['eruption', 'Une éruption', Flame], ['coupe', 'Volcan ouvert', Layers], ['produits', 'Produits', Package], ['monde', 'Volcans du monde', Globe]];
const OU = { 'maquette-volcan': 'maquette', 'comprimes-gaz': 'maquette', 'volcan-paysage': 'eruption', 'station-volcan': 'eruption', 'volcan-ouvert': 'coupe', 'bacs-produits': 'produits', 'carte-volcans': 'monde', 'modele-volcans': 'monde' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const vitesse = (v) => (v >= 1 ? `${fr(v, 0)} km/h` : v * 1000 >= 1 ? `${fr(v * 1000, 0)} m par heure` : 'moins de 1 m par heure');

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const finMaquette = () => { const r = o.r(); const x = M.maquette(o.m().pate, o.m().comprimes); o.dire(x.explosive ? `Le gaz est bloqué dans la purée puis sort d’un coup : jets de ${r.hauteurMaquette} cm. C’est le modèle explosif.` : o.m().pate === 'fluide' ? `Le sirop coule sur ${r.distance} cm${o.m().comprimes ? ' et le gaz s’échappe facilement' : ''}. C’est le modèle effusif.` : 'La purée s’entasse et forme un dôme, sans explosion.', 'succes'); };
  const finEruption = () => {
    const r = o.r();
    const e = o.m().evacue;
    const avis = o.m().prevision ? (o.m().prevision === r.genre ? ' Ta prévision était juste.' : ' Ta prévision était fausse.') : '';
    o.dire(`Éruption ${r.genre === 'explosif' ? 'explosive' : 'effusive'} : ${M.STYLES[r.style]}.${avis}${e === null ? (r.genre === 'explosif' ? ' Le village n’a pas été évacué : danger mortel.' : '') : e < 6 ? ' Évacuation trop tôt : les habitants ont attendu longtemps.' : e < M.JOUR_ERUPTION ? ' Évacuation au bon moment.' : ' Évacuation trop tardive.'}`, e === null && r.genre === 'explosif' ? 'attention' : 'succes');
  };
  const magma = (p) => { aller('eruption'); o.faire((m) => ({ ...m, ...p, jour: 0, evacue: null, prevision: null, marche: false })); const r = o.r(); o.dire(`Magma à ${o.m().silice} % de silice : ${r.temperature} °C, ${r.viscosite < 4 ? 'fluide' : r.viscosite < 7 ? 'épais' : 'très épais'}. ${o.m().gaz} % de gaz.`); };
  const a = {
    poste(p) { aller(p); o.dire({ maquette: 'Choisis le liquide, ajoute ou non des comprimés qui font du gaz, puis lance.', eruption: 'Règle le magma, prévois le type d’éruption, puis fais passer 30 jours.', coupe: 'Touche la partie demandée sur le volcan ouvert.', produits: 'Range chaque produit : solide, liquide ou gazeux.', monde: 'Choisis un volcan et dis s’il est plutôt effusif ou explosif.' }[p]); },
    pate(p) { aller('maquette'); o.faire((m) => ({ ...m, pate: p, secondes: 0, marche: false })); o.dire(`${cap(M.PATES[p])} dans la cheminée.`); },
    comprimer() { aller('maquette'); o.voir('comprimes-gaz'); const n = o.m().comprimes >= 3 ? 0 : o.m().comprimes + 1; o.faire((m) => ({ ...m, comprimes: n, secondes: 0, marche: false })); o.dire(n ? `${n} comprimé${n > 1 ? 's' : ''} : ${n > 1 ? 'ils feront' : 'il fera'} du gaz dans la maquette.` : 'Maquette sans gaz.'); },
    lancerMaquette() { aller('maquette'); o.voir('maquette-volcan'); if (o.m().secondes >= M.DUREE_MAQUETTE) o.faire((m) => ({ ...m, secondes: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    finMaquette() { aller('maquette'); o.voir('maquette-volcan'); o.faire((m) => ({ ...M.passer({ ...m, secondes: M.DUREE_MAQUETTE }, 0), marche: false })); finMaquette(); },
    silice: (v) => magma({ silice: v }),
    gaz: (v) => magma({ gaz: v }),
    prevoir(g) { aller('eruption'); if (o.m().jour >= M.JOUR_ERUPTION) return o.dire('L’éruption a commencé : recommence pour prévoir.', 'attention'); o.faire((m) => ({ ...m, prevision: g })); return o.dire(`Tu prévois une éruption ${g === 'explosif' ? 'explosive' : 'effusive'}. Lance les 30 jours.`); },
    lancer() { aller('eruption'); o.voir('volcan-paysage'); o.voir('station-volcan'); if (o.m().jour >= M.JOURS) o.faire((m) => ({ ...m, jour: 0, evacue: null })); o.faire((m) => ({ ...m, marche: !m.marche })); },
    jours(n) { aller('eruption'); o.voir('volcan-paysage'); o.voir('station-volcan'); if (o.m().jour >= M.JOURS) return finEruption(); o.faire((m) => ({ ...M.passer({ ...m, jour: Math.min(M.JOURS, Math.floor(m.jour + 1e-6) + n) }, 0), marche: false })); return o.m().jour >= M.JOURS ? finEruption() : o.dire(`Jour ${fr(o.m().jour, 0)} : ${M.PHASES[M.phase(o.m().jour)]}, ${o.r().seismes} séismes par jour, sol gonflé de ${fr(o.r().gonflement, 0)} cm.`); },
    evacuer() { aller('eruption'); o.voir('station-volcan'); if (o.m().evacue !== null) return o.dire('Le village est déjà évacué.'); const j = Math.floor(o.m().jour + 1e-6); o.faire((m) => ({ ...m, evacue: j })); return o.dire(j < 6 ? 'Évacuation décidée, mais les signes sont encore faibles.' : j < M.JOUR_ERUPTION ? 'Bonne décision : séismes et sol qui gonfle annoncent l’éruption.' : 'L’éruption a déjà commencé.', j >= 6 && j < M.JOUR_ERUPTION ? 'succes' : 'attention'); },
    toucherPartie(id) {
      aller('coupe');
      o.voir('volcan-ouvert');
      const x = M.PARTIES.find((q) => q.id === id);
      const c = M.aTrouver(o.m());
      if (!c || o.m().trouves.includes(id)) return o.dire(`${cap(x.nom)} : ${x.role}.`);
      const ok = c.id === id;
      o.faire((m) => ({ ...m, partie: id, trouves: ok ? [...m.trouves, id] : m.trouves }));
      o.dire(ok ? `Oui, ${x.nom} : ${x.role}.` : `Ce n’est pas : ${c.nom}. Cherche ${c.role}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    effacerParties() { aller('coupe'); o.faire((m) => ({ ...m, trouves: [], partie: null })); o.dire('Les noms sont effacés. Recommence.'); },
    produit(id) { aller('produits'); o.faire((m) => ({ ...m, produit: id })); o.dire(`${cap(M.PRODUITS.find((x) => x.id === id).nom)} : dans quel bac ?`); },
    ranger(b) {
      aller('produits');
      o.voir('bacs-produits');
      const x = M.PRODUITS.find((q) => q.id === o.m().produit);
      const ok = b === x.etat;
      o.faire((m) => { const bacs = { ...m.bacs, [x.id]: b }; const reste = M.PRODUITS.find((q) => bacs[q.id] !== q.etat && q.id !== x.id); return { ...m, bacs, produit: ok && reste ? reste.id : m.produit }; });
      o.dire(`${cap(x.nom)} : ${ok ? '' : 'mauvais bac, '}${x.note}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    volcan(id) { aller('monde'); o.voir('carte-volcans'); o.faire((m) => ({ ...m, volcan: id })); const v = M.volcan(id); o.dire(`${cap(v.nom)}, ${v.pays} : ${v.indice}. Effusif ou explosif ?`); },
    volcanSuivant() { const i = M.VOLCANS.findIndex((v) => v.id === o.m().volcan); a.volcan(M.VOLCANS[(i + 1) % M.VOLCANS.length].id); },
    genre(g) { aller('monde'); o.voir('modele-volcans'); const v = M.volcan(o.m().volcan); o.faire((m) => ({ ...m, genres: { ...m.genres, [v.id]: g } })); const ok = g === v.genre; o.dire(ok ? `Juste. Danger : ${v.danger}. À côté de cela : ${v.interet}.` : `Relis l’indice : ${v.indice}.`, ok ? 'succes' : 'attention'); return ok; },
    plaques() { aller('monde'); o.voir('carte-volcans'); o.faire((m) => ({ ...m, plaques: !m.plaques })); o.dire(o.m().plaques ? 'Traits rouges : limites des plaques. La plupart des volcans les suivent ; quelques-uns, comme Fogo et Kilauea, sont au milieu d’une plaque.' : 'Limites des plaques cachées. Point vert : les Mamelles de Dakar, un volcan éteint.'); },
    passer(dt) { if (!o.m().marche) return; const p = o.m().poste; o.faire((m) => M.passer(m, dt)); if (o.m().marche) return; if (p === 'maquette') finMaquette(); if (p === 'eruption') finEruption(); },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurVolcan,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      maquette: () => [['pate-fluide', 'Sirop fluide', null, () => a.pate('fluide'), m.pate === 'fluide'], ['pate-epaisse', 'Purée épaisse', null, () => a.pate('epaisse'), m.pate === 'epaisse'], ['comprimer', `Comprimés : ${m.comprimes}`, Package, a.comprimer, m.comprimes > 0], ['lancer-maquette', m.marche ? 'Arrêter' : 'Lancer', m.marche ? Pause : Play, a.lancerMaquette, m.marche], ['fin-maquette', 'Voir le résultat', FastForward, a.finMaquette]],
      eruption: () => [['prevoir-effusif', 'Je prévois effusif', null, () => a.prevoir('effusif'), m.prevision === 'effusif'], ['prevoir-explosif', 'Je prévois explosif', null, () => a.prevoir('explosif'), m.prevision === 'explosif'], ['lancer', m.marche ? 'Arrêter' : 'Lancer 30 jours', m.marche ? Pause : Play, a.lancer, m.marche], ['trois-jours', '3 jours de plus', Clock, () => a.jours(3)], ['trente-jours', 'Aller à 30 jours', FastForward, () => a.jours(30)], ['evacuer', 'Évacuer le village', Siren, a.evacuer, m.evacue !== null]],
      coupe: () => [['effacer-parties', 'Recommencer', RotateCcw, a.effacerParties]],
      produits: () => Object.entries(M.ETATS).map(([b, n]) => [`bac-${b}`, cap(n), null, () => a.ranger(b), m.bacs[m.produit] === b]),
      monde: () => [['genre-effusif', 'Effusif', Waypoints, () => a.genre('effusif'), m.genres[m.volcan] === 'effusif'], ['genre-explosif', 'Explosif', Mountain, () => a.genre('explosif'), m.genres[m.volcan] === 'explosif'], ['volcan-suivant', 'Volcan suivant', ArrowRight, a.volcanSuivant], ['plaques', 'Limites des plaques', Layers, a.plaques, m.plaques]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      maquette: () => [`${cap(M.PATES[m.pate])}, ${m.comprimes ? `${m.comprimes} comprimé${m.comprimes > 1 ? 's' : ''}` : 'sans gaz'}`, `${fr(m.secondes, 1)} s sur ${M.DUREE_MAQUETTE}`],
      eruption: () => [`Jour ${fr(m.jour, 0)} : ${M.PHASES[M.phase(m.jour)]}`, `${r.seismes} séismes par jour, sol gonflé de ${fr(r.gonflement, 0)} cm`],
      coupe: () => [M.aTrouver(m) ? `À trouver : ${M.aTrouver(m).nom}` : 'Volcan complet', `${m.trouves.length} sur ${M.PARTIES.length}`],
      produits: () => [`Produit : ${M.PRODUITS.find((x) => x.id === m.produit).nom}`, `${r.produits} sur ${M.PRODUITS.length} bien rangés`],
      monde: () => [`${cap(M.volcan(m.volcan).nom)}, ${M.volcan(m.volcan).pays}`, `${r.volcans} sur ${M.VOLCANS.length} bien classés`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['magma', Flame, 'Magma', `${m.silice} % de silice`, `${r.temperature} °C`],
    ['projections', Mountain, 'Projections', r.genre === 'explosif' ? 'hauteur du panache' : 'hauteur des jets', m.jour >= M.JOUR_ERUPTION ? hauteurDite(r.hauteur) : '…'],
    ['lave', Waypoints, 'Lave', 'vitesse sur la pente', r.genre === 'explosif' ? 'peu de lave' : vitesse(r.vitesse)],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'eruption' && <><Curseur id="silice" nom="Silice du magma" valeur={m.silice} min={48} max={72} pas={2} texte={`${m.silice} %`} onChange={a.silice} /><Curseur id="gaz" nom="Gaz du magma" valeur={m.gaz} min={1} max={6} pas={1} texte={`${m.gaz} %`} onChange={a.gaz} /></>}
      {m.poste === 'coupe' && <Puces attribut="partie" options={M.PARTIES.map((p, i) => [p.id, m.trouves.includes(p.id) ? cap(p.nom) : `Partie ${i + 1}`])} valeur={m.partie ?? ''} onChange={(id) => { const p = M.PARTIES.find((x) => x.id === id); return a.toucherPartie(p.id); }} />}
      {m.poste === 'produits' && <Puces attribut="produit" options={M.PRODUITS.map((p) => [p.id, cap(p.nom)])} valeur={m.produit} onChange={a.produit} />}
      {m.poste === 'monde' && <Puces attribut="volcan" options={M.VOLCANS.map((v) => [v.id, cap(v.nom)])} valeur={m.volcan} onChange={a.volcan} />}
    </>
  ),
  objet: (m) => ({ maquette: 'maquette-volcan', eruption: 'volcan-paysage', coupe: 'volcan-ouvert', produits: 'bacs-produits', monde: 'carte-volcans' })[m.poste],
  schemaTitre: 'Deux types d’éruption',
  schema: () => (
    <>
      <svg viewBox="0 0 250 84" className="gf-schema" role="img" aria-label="Éruption effusive et éruption explosive">
        <path d="M6 62Q40 54 52 36H66Q78 54 114 62Z" fill="#5b4a40" /><path d="M58 38Q46 50 30 59M61 38Q76 52 94 60" stroke="#ff6a1a" strokeWidth="4" fill="none" /><path d="M59 34Q56 24 50 22M59 34Q62 24 68 22" stroke="#ff9a2e" strokeWidth="2.500" fill="none" />
        <path d="M140 62Q170 56 184 30H196Q210 56 240 62Z" fill="#8b8178" /><path d="M190 30Q182 18 170 14Q176 4 190 6Q206 2 210 13Q200 18 190 30Z" fill="#6b635f" /><path d="M197 36Q214 48 232 58Q222 50 212 40Q206 32 197 36Z" fill="#a59c92" />
        {[[60, 'effusive : lave fluide'], [190, 'explosive : lave épaisse et gaz']].map(([x, t]) => <text key={t} x={x} y="78" fontSize="8.500" textAnchor="middle" fill="#334155" fontWeight="700">{t}</text>)}
      </svg>
      <p className="gd-note">Le gaz sort facilement d’un magma fluide. Dans un magma épais, il reste bloqué, puis explose.</p>
    </>
  ),
  libre: 'Mode libre : change la silice et le gaz, et compare les éruptions.',
});
