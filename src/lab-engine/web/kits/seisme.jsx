'use client';
// Kit « séismes et globe » (SVT 4e, L13).
import dynamic from 'next/dynamic';
import { Activity, ArrowRight, Building2, FastForward, Globe, Globe2, Layers, MapPin, Mountain, Pause, Play, RotateCcw, Ruler, Waves } from 'lucide-react';
import { energieDite, moteurSeisme } from '@/lab-engine/models/seisme/moteur';
import * as M from '@/lab-engine/models/seisme/modele';
import { COUCHES, coucheA, vitesse } from '@/lab-engine/models/seisme/ondes';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../seisme/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../seisme/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['faille', 'Faille', Mountain], ['sismographe', 'Sismographe', Activity], ['ondes', 'Ondes P et S', Waves], ['villes', 'Villes', Building2], ['globe', 'Globe', Globe2], ['monde', 'Monde', Globe]];
const OU = { 'bloc-faille': 'faille', 'reperes-foyer': 'faille', sismographe: 'sismographe', sismogramme: 'sismographe', 'ressort-ondes': 'ondes', 'cuve-grains': 'ondes', 'ville-secouee': 'villes', 'echelle-msk': 'villes', 'globe-ouvert': 'globe', 'courbe-vitesses': 'globe', 'carte-seismes': 'monde' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const RANG = { P: '1', S: '2', L: '3' };
const nomStation = (id) => M.STATIONS.find((s) => s.id === id).nom;

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const boucler = (champ, duree) => { if (o.m()[champ] >= duree) o.faire((m) => ({ ...m, [champ]: 0 })); o.faire((m) => ({ ...m, marche: !m.marche })); };
  const finir = (champ, duree) => o.faire((m) => ({ ...M.passer({ ...m, [champ]: duree }, 0), marche: false }));
  const dits = {
    faille: () => { const r = o.r(); o.dire(`Rupture : les roches ont glissé de ${fr(r.decalage, 2)} m. Énergie : ${energieDite(r.energieComparee)} celle d’un séisme de magnitude 5. Intensité ${M.ROMAINS[r.intensiteEpicentre]} à l’épicentre.`, 'succes'); },
    sismographe: () => { const r = o.r(); o.dire(`Les ondes S arrivent ${fr(r.ecart, 1)} s après les ondes P : l’épicentre est à ${fr(r.distance, 0)} km. Un cercle est tracé sur la carte.${o.m().cercles.length === 3 ? ' Les trois cercles se coupent à l’épicentre.' : ''}`, 'succes'); },
    ondes: () => { const m = o.m(); o.dire(M.traverse(m.onde, m.milieu) ? `L’onde ${m.onde} traverse le ${m.milieu}.` : 'L’onde S s’arrête : un liquide ne résiste pas au cisaillement.', 'succes'); },
    villes: () => o.dire(`Secousse terminée à la ${M.ville(o.m().ville).nom}. Compare les dégâts avec l’échelle MSK, puis choisis l’intensité.`),
    globe: () => o.dire('Les ondes S ne traversent pas le noyau externe : il est liquide. Les ondes P y sont déviées, ce qui laisse une zone d’ombre.', 'succes'),
  };
  const a = {
    poste(p) { aller(p); o.dire({ faille: 'Règle la magnitude et la profondeur, puis laisse les roches se déformer.', sismographe: 'Choisis une station, enregistre, puis nomme les trois groupes d’ondes.', ondes: 'Envoie une onde P, puis une onde S, dans un solide et dans un liquide.', villes: 'Même séisme, trois distances : lance la secousse et estime l’intensité.', globe: 'Lance les ondes, déplace la sonde et trouve les couches.', monde: 'Les séismes sont-ils fréquents ou rares dans chaque lieu ?' }[p]); },
    magnitude(v) { aller('faille'); o.faire((m) => ({ ...m, magnitude: v, secondes: 0, marche: false })); o.dire(`Magnitude ${fr(v, 1)} : énergie ${energieDite(o.r().energieComparee)} celle d’un séisme de magnitude 5.`); },
    profondeur(v) { aller('faille'); o.voir('reperes-foyer'); o.faire((m) => ({ ...m, profondeur: v, secondes: 0, marche: false })); o.dire(`Foyer à ${v} km. L’épicentre est en surface, à la verticale du foyer.`); },
    comprimer() { aller('faille'); o.voir('bloc-faille'); boucler('secondes', M.DUREE_FAILLE); },
    rompre() { aller('faille'); o.voir('bloc-faille'); finir('secondes', M.DUREE_FAILLE); dits.faille(); },
    station(id) { aller('sismographe'); o.faire((m) => ({ ...m, station: id, temps: 0, marche: false })); o.dire(`${cap(nomStation(id))}. Lance l’enregistrement.`); },
    enregistrerOndes() { aller('sismographe'); o.voir('sismographe'); boucler('temps', M.DUREE_SISMO); },
    finSismo() { aller('sismographe'); o.voir('sismographe'); finir('temps', M.DUREE_SISMO); dits.sismographe(); },
    groupe(g) { aller('sismographe'); o.voir('sismogramme'); o.faire((m) => ({ ...m, groupe: g })); o.dire(`Groupe ${RANG[g]} : ondes P, S ou L ?`); },
    nommer(n) {
      aller('sismographe');
      o.voir('sismogramme');
      if (o.m().temps < M.DUREE_SISMO) { o.dire('Attends la fin de l’enregistrement pour nommer les ondes.', 'attention'); return false; }
      const g = o.m().groupe;
      const ok = g === n;
      o.faire((m) => { const noms = { ...m.noms, [g]: n }; return { ...m, noms, groupe: ok ? ['P', 'S', 'L'].find((x) => noms[x] !== x) ?? g : g }; });
      o.dire(ok ? `Oui, ondes ${n} : ${M.GROUPES[n]}.` : `Ce groupe ${RANG[g]} n’est pas celui des ondes ${n}. Pense à l’ordre d’arrivée.`, ok ? 'succes' : 'attention');
      return ok;
    },
    onde(x) { aller('ondes'); o.faire((m) => ({ ...m, onde: x, phase: 0, marche: false })); o.dire(x === 'P' ? 'Onde P : les grains avancent et reculent dans le sens de l’onde.' : 'Onde S : les grains bougent de côté, en travers de l’onde.'); },
    milieu(x) { aller('ondes'); o.voir('cuve-grains'); o.faire((m) => ({ ...m, milieu: x, phase: 0, marche: false })); o.dire(x === 'solide' ? 'Solide : les grains sont liés.' : 'Liquide : les grains glissent les uns sur les autres.'); },
    envoyer() { aller('ondes'); o.voir('ressort-ondes'); o.voir('cuve-grains'); boucler('phase', M.DUREE_ONDE); },
    finOnde() { aller('ondes'); o.voir('ressort-ondes'); o.voir('cuve-grains'); finir('phase', M.DUREE_ONDE); dits.ondes(); },
    ville(id) { aller('villes'); o.voir('ville-secouee'); o.faire((m) => ({ ...m, ville: id, tVille: m.vues.includes(id) ? M.DUREE_VILLE : 0, marche: false })); o.dire(`${cap(M.ville(id).nom)}, à ${M.ville(id).d} km de l’épicentre.`); },
    secouer() { aller('villes'); o.voir('ville-secouee'); boucler('tVille', M.DUREE_VILLE); },
    finVille() { aller('villes'); o.voir('ville-secouee'); finir('tVille', M.DUREE_VILLE); dits.villes(); },
    degre(c) {
      aller('villes');
      o.voir('echelle-msk');
      const m = o.m();
      if (!m.vues.includes(m.ville)) { o.dire('Lance d’abord la secousse dans cette ville.', 'attention'); return false; }
      const vrai = M.classeDe(M.intensiteVille(m.ville));
      o.faire((x) => ({ ...x, degres: { ...x.degres, [x.ville]: c } }));
      o.dire(c === vrai.id ? `Oui, intensité ${M.ROMAINS[M.intensiteVille(m.ville)]} : ${vrai.effets}.` : 'Compare encore : murs fissurés, maisons détruites, béton effondré ?', c === vrai.id ? 'succes' : 'attention');
      return c === vrai.id;
    },
    lancerOndes() { aller('globe'); o.voir('globe-ouvert'); boucler('minutes', M.DUREE_GLOBE); },
    finGlobe() { aller('globe'); o.voir('globe-ouvert'); finir('minutes', M.DUREE_GLOBE); dits.globe(); },
    sonde(z) { aller('globe'); o.voir('courbe-vitesses'); o.faire((m) => ({ ...m, sonde: z })); },
    noterLimite() {
      aller('globe');
      o.voir('courbe-vitesses');
      const l = M.limiteProche(o.m().sonde);
      if (l === null) { o.dire('Ici, les vitesses changent peu à peu. Cherche un saut sur les courbes.', 'attention'); return false; }
      o.faire((m) => ({ ...m, limites: m.limites.includes(l) ? m.limites : [...m.limites, l] }));
      o.dire({ 30: 'Limite entre la croûte et le manteau, à 30 km environ sous les continents.', 2890: 'Limite entre le manteau et le noyau, à 2 890 km : les ondes S disparaissent.', 5150: 'Limite entre le noyau externe liquide et le noyau interne solide, à 5 150 km.' }[l], 'succes');
      return true;
    },
    toucherCouche(z) {
      aller('globe');
      o.voir('globe-ouvert');
      const x = coucheA(z);
      const c = M.aTrouver(o.m());
      if (!c || o.m().couches.includes(x.id)) return o.dire(`${cap(x.nom)} : ${x.etat}, ${x.de ? `de ${fr(x.de, 0)} à` : 'jusqu’à'} ${fr(x.a, 0)} km.`);
      const ok = c.id === x.id;
      if (ok) o.faire((m) => ({ ...m, couches: [...m.couches, x.id] }));
      o.dire(ok ? `Oui, ${x.nom} : ${x.etat}, ${x.de ? `de ${fr(x.de, 0)} à` : 'jusqu’à'} ${fr(x.a, 0)} km.` : `Ici, c’est : ${x.nom}. Cherche ${c.indice}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    effacerCouches() { aller('globe'); o.faire((m) => ({ ...m, couches: [], limites: [], minutes: 0, marche: false })); o.dire('Le globe est vierge. Recommence.'); },
    lieu(id) { aller('monde'); o.voir('carte-seismes'); o.faire((m) => ({ ...m, lieu: id })); o.dire(`${cap(M.lieu(id).nom)} : séismes fréquents ou rares ?`); },
    lieuSuivant() { const i = M.LIEUX.findIndex((l) => l.id === o.m().lieu); a.lieu(M.LIEUX[(i + 1) % M.LIEUX.length].id); },
    risque(v) { aller('monde'); o.voir('carte-seismes'); const l = M.lieu(o.m().lieu); o.faire((m) => ({ ...m, risques: { ...m.risques, [l.id]: v } })); const ok = l.souvent === v; o.dire(ok ? `Juste : ${l.note}.` : 'Regarde les points rouges et les limites des plaques autour de ce lieu.', ok ? 'succes' : 'attention'); return ok; },
    plaques() { aller('monde'); o.voir('carte-seismes'); o.faire((m) => ({ ...m, plaques: !m.plaques })); o.dire(o.m().plaques ? 'Les séismes dessinent les limites des plaques.' : 'Limites des plaques cachées.'); },
    passer(dt) { if (!o.m().marche) return; const p = o.m().poste; o.faire((m) => M.passer(m, dt)); if (!o.m().marche) dits[p]?.(); },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
const jouer = (m, a, id, nom, fin, idFin) => [[id, m.marche ? 'Arrêter' : nom, m.marche ? Pause : Play, a[id], m.marche], [idFin, 'Voir le résultat', FastForward, a[fin]]];
export default fabriquerKit({
  moteur: moteurSeisme,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      faille: () => jouer(m, a, 'comprimer', 'Pousser les roches', 'rompre', 'rompre'),
      sismographe: () => [...M.STATIONS.map((s) => [`station-${s.id}`, cap(s.nom), MapPin, () => a.station(s.id), m.station === s.id]), ...jouer(m, a, 'enregistrerOndes', 'Enregistrer les ondes', 'finSismo', 'fin-sismo'), ...['P', 'S', 'L'].map((n) => [`nommer-${n}`, `Ondes ${n}`, null, () => a.nommer(n), m.noms[m.groupe] === n])],
      ondes: () => [...['P', 'S'].map((x) => [`onde-${x}`, `Onde ${x}`, null, () => a.onde(x), m.onde === x]), ...['solide', 'liquide'].map((x) => [`milieu-${x}`, cap(x), null, () => a.milieu(x), m.milieu === x]), ...jouer(m, a, 'envoyer', 'Envoyer l’onde', 'finOnde', 'fin-onde')],
      villes: () => [...M.VILLES.map((v) => [`ville-${v.id}`, cap(v.nom), MapPin, () => a.ville(v.id), m.ville === v.id]), ...jouer(m, a, 'secouer', 'Lancer la secousse', 'finVille', 'fin-ville')],
      globe: () => [...jouer(m, a, 'lancerOndes', 'Lancer les ondes', 'finGlobe', 'fin-globe'), ['noter-limite', 'Noter une limite ici', Ruler, a.noterLimite], ['effacer-couches', 'Recommencer', RotateCcw, a.effacerCouches]],
      monde: () => [['risque-oui', 'Fréquents', Activity, () => a.risque(true), m.risques[m.lieu] === true], ['risque-non', 'Rares', null, () => a.risque(false), m.risques[m.lieu] === false], ['lieu-suivant', 'Lieu suivant', ArrowRight, a.lieuSuivant], ['plaques', 'Limites des plaques', Layers, a.plaques, m.plaques]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      faille: () => [M.rompu(m.secondes) ? 'Rupture de la faille' : `Tension des roches : ${fr(100 * M.charge(m.secondes), 0)} %`, `magnitude ${fr(m.magnitude, 1)}, foyer à ${m.profondeur} km`],
      sismographe: () => [`${cap(nomStation(m.station))}, ${fr(m.temps, 0)} s sur ${M.DUREE_SISMO}`, `ondes nommées : ${r.nomsJustes} sur 3, cercles : ${m.cercles.length} sur 3`],
      ondes: () => [`Onde ${m.onde} dans un ${m.milieu}`, `essais : ${m.essais.length} sur 4`],
      villes: () => [`${cap(M.ville(m.ville).nom)}, à ${M.ville(m.ville).d} km`, `intensités justes : ${r.villesJustes} sur 3`],
      globe: () => [`Sonde à ${fr(m.sonde, 0)} km : ${r.coucheSondee}`, `limites : ${m.limites.length} sur 3, couches : ${m.couches.length} sur ${COUCHES.length}`],
      monde: () => [cap(M.lieu(m.lieu).nom), `${r.lieuxJustes} sur ${M.LIEUX.length} bien classés`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['energie', Mountain, 'Énergie', 'magnitude 5 = 1', r.energieComparee >= 1 ? fr(r.energieComparee, 0) : fr(r.energieComparee, 2)],
    ['ecart', Activity, 'Écart S − P', nomStation(m.station), m.temps >= M.DUREE_SISMO ? `${fr(r.ecart, 1)} s` : '…'],
    ['vitesse', Globe2, 'Vitesse P ; S', `à ${fr(m.sonde, 0)} km`, `${fr(r.vitesseP, 1)} ; ${fr(r.vitesseS, 1)} km/s`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'faille' && <><Curseur id="magnitude" nom="Magnitude" valeur={m.magnitude} min={4} max={9} pas={0.5} texte={fr(m.magnitude, 1)} onChange={a.magnitude} /><Curseur id="profondeur" nom="Profondeur du foyer" valeur={m.profondeur} min={5} max={60} pas={5} texte={`${m.profondeur} km`} onChange={a.profondeur} /></>}
      {m.poste === 'sismographe' && <Puces attribut="groupe" options={['P', 'S', 'L'].map((g) => [g, `Groupe ${RANG[g]}${m.noms[g] ? ` : ${m.noms[g]}` : ''}`])} valeur={m.groupe} onChange={a.groupe} />}
      {m.poste === 'villes' && <Puces attribut="degre" options={M.CLASSES.map((c) => [c.id, c.nom])} valeur={m.degres[m.ville] ?? ''} onChange={a.degre} />}
      {m.poste === 'globe' && <><Curseur id="sonde" nom="Sonde" valeur={m.sonde} min={0} max={6370} pas={10} texte={`${fr(m.sonde, 0)} km, P ${fr(vitesse(m.sonde, 'P'), 1)}, S ${fr(vitesse(m.sonde, 'S'), 1)} km/s`} onChange={a.sonde} /><Puces attribut="couche" options={COUCHES.map((c, i) => [c.id, m.couches.includes(c.id) ? cap(c.nom) : `Couche ${i + 1}`])} valeur="" onChange={(id) => { const c = COUCHES.find((x) => x.id === id); return a.toucherCouche((c.de + c.a) / 2); }} /></>}
      {m.poste === 'monde' && <Puces attribut="lieu" options={M.LIEUX.map((l) => [l.id, cap(l.nom)])} valeur={m.lieu} onChange={a.lieu} />}
    </>
  ),
  objet: (m) => ({ faille: 'bloc-faille', sismographe: 'sismogramme', ondes: 'ressort-ondes', villes: 'ville-secouee', globe: 'globe-ouvert', monde: 'carte-seismes' })[m.poste],
  schemaTitre: 'Foyer, épicentre et ondes',
  schema: () => (
    <>
      <svg viewBox="0 0 250 84" className="gf-schema" role="img" aria-label="Foyer en profondeur, épicentre en surface, ondes">
        <rect x="8" y="22" width="234" height="58" fill="#b59370" /><path d="M150 22L112 80" stroke="#2a120a" strokeWidth="2.500" /><circle cx="131" cy="51" r="4" fill="#e2332b" />{[12, 21, 30].map((r) => <circle key={r} cx="131" cy="51" r={r * 0.95} fill="none" stroke="#fff" strokeWidth="1.300" opacity=".85" />)}<path d="M131 51V20" stroke="#16203a" strokeWidth="1.300" strokeDasharray="3 2" /><path d="M131 20V8L141 12L131 15" fill="#e2332b" stroke="#e2332b" /><text x="146" y="14" fontSize="8.500" fill="#334155" fontWeight="700">épicentre</text><text x="167" y="66" fontSize="8.500" fill="#16203a" fontWeight="700">foyer</text><path d="M165 63L137 53" stroke="#16203a" /><text x="70" y="74" fontSize="8.500" fill="#16203a" fontWeight="700">faille</text>
      </svg>
      <p className="gd-note">La magnitude mesure l’énergie libérée : une valeur par séisme. L’intensité décrit les effets : elle change d’un lieu à l’autre.</p>
    </>
  ),
  libre: 'Mode libre : change la magnitude et la profondeur, puis compare les intensités.',
});
