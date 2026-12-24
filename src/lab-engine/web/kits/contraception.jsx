'use client';
// Kit « éviter une grossesse » (SVT 4e, L8).
import dynamic from 'next/dynamic';
import { CalendarDays, FastForward, HeartHandshake, MapPin, Pause, Play, RotateCcw, SkipForward, Sun, Undo2, UserRound, Users } from 'lucide-react';
import { moteurContraception } from '@/lab-engine/models/contraception/moteur';
import * as M from '@/lab-engine/models/contraception/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../contraception/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../contraception/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['methodes', 'Où ça agit', MapPin], ['fecondite', 'Jours féconds', CalendarDays], ['efficacite', '100 couples', Users], ['conseils', 'Conseiller', HeartHandshake]];
const OU = { 'etagere-methodes': 'methodes', 'modele-barriere': 'methodes', 'calendrier-fecondite': 'fecondite', 'releve-temperature': 'fecondite', 'plateau-couples': 'efficacite', 'ecran-efficacite': 'efficacite', 'poste-sante': 'conseils', 'table-methodes': 'conseils' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const nomEssai = (id) => (id === 'aucune' ? 'Sans méthode' : cap(M.methode(id).nom));

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p, marche: false }));
  const bilanEssai = () => { const { essai } = o.m(); o.dire(`${nomEssai(essai)}, 12 mois : ${M.bilan(essai)} grossesse${M.echecsDe(essai) > 1 ? 's' : ''} pour 100 couples.`, M.echecsDe(essai) > 12 ? 'attention' : 'succes'); };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ methodes: 'Prends une méthode, puis dis où elle agit.', fecondite: 'La température monte juste après l’ovulation : trouve ce jour.', efficacite: 'Choisis une méthode et suis 100 couples pendant un an.', conseils: `${M.CAS[o.m().cas].nom} : « ${M.CAS[o.m().cas].dit} »` }[p]);
    },
    methode(id) { aller('methodes'); o.voir('etagere-methodes'); o.faire((m) => ({ ...m, methode: id })); o.dire(`${cap(M.methode(id).nom)} : où cette méthode agit-elle ?`); },
    methodeSuivante() { const l = M.METHODES; const i = l.findIndex((x) => x.id === o.m().methode); const n = [...l.slice(i + 1), ...l.slice(0, i + 1)].find((x) => o.m().reponses[x.id] !== x.site) ?? l[(i + 1) % l.length]; a.methode(n.id); },
    placer(s) {
      aller('methodes');
      o.voir('modele-barriere');
      const x = M.methode(o.m().methode);
      o.faire((m) => ({ ...m, reponses: { ...m.reponses, [x.id]: s } }));
      const ok = s === x.site;
      o.dire(ok ? `Juste : ${x.action}. ${x.ist ? 'Protège aussi des infections.' : 'Ne protège pas des infections.'}` : `Observe le modèle : ${x.nom}, ${x.action}.`, ok ? 'succes' : 'attention');
      return ok;
    },
    femme(f) { aller('fecondite'); o.faire((m) => ({ ...m, femme: f, jour: 1, marque: null, feconds: [], suivant: false })); o.dire(`${M.FEMMES[f].nom}, cycle de ${M.FEMMES[f].cycle} jours. Cherche le jour le plus froid avant la montée.`); },
    jour(j) { aller('fecondite'); o.voir('releve-temperature'); o.faire((m) => ({ ...m, jour: Math.max(1, Math.min(M.duree(m), Math.round(j))) })); o.dire(`Jour ${o.m().jour} : ${fr(o.r().temperature, 1)} °C au réveil.`); },
    jourSuivant: () => a.jour(o.m().jour >= M.duree(o.m()) ? 1 : o.m().jour + 1),
    marquer() {
      aller('fecondite');
      o.voir('releve-temperature'); o.voir('calendrier-fecondite');
      if (o.m().suivant) o.faire((m) => ({ ...m, suivant: false }));
      o.faire((m) => ({ ...m, marque: Math.min(m.jour, M.duree(m)) }));
      const ok = o.r().bonneMarque;
      o.dire(ok ? `Ovulation le jour ${o.m().marque}. Colorie maintenant : 3 jours avant (vie des spermatozoïdes) et 2 jours après (vie de l’ovule).` : 'Pas encore : cherche le dernier jour froid, juste avant la montée.', ok ? 'succes' : 'attention');
      return ok;
    },
    colorier() {
      aller('fecondite');
      o.voir('calendrier-fecondite');
      if (o.m().suivant) return o.dire('Reviens au premier cycle pour changer les couleurs.', 'attention');
      if (!o.r().bonneMarque) return o.dire('Marque d’abord le jour de l’ovulation.', 'attention');
      o.faire((m) => ({ ...m, feconds: m.feconds.includes(m.jour) ? m.feconds.filter((j) => j !== m.jour) : [...m.feconds, m.jour].sort((x, y) => x - y) }));
      const r = o.r();
      return o.dire(r.juste ? 'Exact : six jours où un rapport peut donner une grossesse. Regarde maintenant le cycle suivant.' : `${o.m().feconds.length} jour${o.m().feconds.length > 1 ? 's' : ''} colorié${o.m().feconds.length > 1 ? 's' : ''}. ${r.enTrop ? 'Un jour est de trop.' : `Il en manque ${r.oublies}.`}`, r.juste ? 'succes' : 'info');
    },
    toucher(j) { aller('fecondite'); o.faire((m) => ({ ...m, jour: j })); if (o.r().bonneMarque && !o.m().suivant) a.colorier(); else if (!o.m().suivant) a.marquer(); else a.jour(j); },
    effacer() { o.faire((m) => ({ ...m, feconds: [], suivant: false })); o.dire('Couleurs effacées.'); },
    cycleSuivant() {
      aller('fecondite');
      if (o.m().suivant) { o.faire((m) => ({ ...m, suivant: false })); return o.dire('Retour au cycle observé.'); }
      if (!o.r().juste) return o.dire('Termine d’abord le premier calendrier.', 'attention');
      o.faire((m) => ({ ...m, suivant: true, jour: 1 }));
      const f = M.FEMMES[o.m().femme];
      return o.dire(`Le cycle suivant dure ${f.suivant} jours, pas ${f.cycle}. En rouge : ${o.r().oublies} jours féconds que le calendrier n’avait pas prévus. Cette méthode n’est pas sûre.`, 'attention');
    },
    essai(id) { aller('efficacite'); o.voir('plateau-couples'); o.faire((m) => ({ ...m, essai: id, mois: 0, marche: false })); o.dire(`${nomEssai(id)} : lance l’année.`); },
    essaiSuivant() { const l = ['aucune', ...M.METHODES.map((x) => x.id)]; const i = l.indexOf(o.m().essai); a.essai([...l.slice(i + 1), ...l.slice(0, i + 1)].find((x) => !o.m().comparees.includes(x)) ?? l[(i + 1) % l.length]); },
    lecture() { aller('efficacite'); o.voir('plateau-couples'); o.voir('ecran-efficacite'); o.faire((m) => ({ ...m, mois: m.mois >= 12 ? 0 : m.mois, marche: !m.marche })); },
    annee() { aller('efficacite'); o.voir('plateau-couples'); o.voir('ecran-efficacite'); o.faire((m) => M.passer({ ...m, marche: true }, 99)); bilanEssai(); },
    passer(dt) { if (!o.m().marche) return; o.faire((m) => M.passer(m, dt)); if (!o.m().marche) bilanEssai(); },
    cas(i) { aller('conseils'); o.voir('poste-sante'); const n = (i + M.CAS.length) % M.CAS.length; o.faire((m) => ({ ...m, cas: n })); o.dire(`${M.CAS[n].nom} : « ${M.CAS[n].dit} »`); },
    personneSuivante: () => a.cas(o.m().cas + 1),
    conseiller(id) {
      aller('conseils');
      o.voir('table-methodes');
      const c = M.CAS[o.m().cas];
      o.faire((m) => ({ ...m, conseils: { ...m.conseils, [c.id]: id } }));
      const ok = c.bonnes.includes(id);
      const x = M.methode(id);
      o.dire(ok ? `Bon conseil : ${c.pourquoi}.` : `${cap(x.nom)} : ${x.note}. Cela ne répond pas à la demande.`, ok ? 'succes' : 'attention');
      return ok;
    },
    auMateriel(id) { if (OU[id]) aller(OU[id]); },
  };
  return a;
}
export default fabriquerKit({
  moteur: moteurContraception,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      methodes: () => [['methode', 'Autre méthode', SkipForward, a.methodeSuivante], ...Object.entries(M.SITES).map(([s, t]) => [`site-${s}`, cap(t), null, () => a.placer(s), m.reponses[m.methode] === s])],
      fecondite: () => [...Object.entries(M.FEMMES).map(([f, x]) => [`femme-${f}`, x.nom, UserRound, () => a.femme(f), m.femme === f]), ['jour-suivant', 'Jour suivant', Sun, a.jourSuivant], ['marquer', 'C’est l’ovulation', MapPin, a.marquer], ['colorier', 'Colorier ce jour', CalendarDays, a.colorier], ['effacer', 'Effacer', Undo2, a.effacer], ['cycle-suivant', m.suivant ? 'Revenir au premier cycle' : 'Voir le cycle suivant', m.suivant ? RotateCcw : FastForward, a.cycleSuivant, m.suivant]],
      efficacite: () => [['essai', 'Autre méthode', SkipForward, a.essaiSuivant], ['lecture', m.marche ? 'Arrêter' : 'Lancer l’année', m.marche ? Pause : Play, a.lecture, m.marche], ['annee', 'Aller à 12 mois', FastForward, a.annee]],
      conseils: () => [['personne', 'Autre personne', UserRound, a.personneSuivante]],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      methodes: () => [cap(M.methode(m.methode).nom), m.reponses[m.methode] ? M.SITES[m.reponses[m.methode]] : 'où agit-elle ?'],
      fecondite: () => [`${M.FEMMES[m.femme].nom}, cycle de ${M.duree(m)} jours`, `jour ${m.jour} : ${fr(r.temperature, 1)} °C, ${m.feconds.length} jour${m.feconds.length > 1 ? 's' : ''} colorié${m.feconds.length > 1 ? 's' : ''}`],
      efficacite: () => [`${nomEssai(m.essai)}, ${Math.floor(m.mois)} mois`, `${r.grossesses} grossesse${r.grossesses > 1 ? 's' : ''} pour 100 couples`],
      conseils: () => [M.CAS[m.cas].nom, `« ${M.CAS[m.cas].dit} »`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['places', MapPin, 'Méthodes', 'bien placées', `${r.places} sur ${M.METHODES.length}`],
    ['annees', Users, 'Comparaison', 'méthodes suivies un an', `${m.comparees.length} sur ${M.METHODES.length + 1}`],
    ['conseils', HeartHandshake, 'Conseils', 'personnes bien conseillées', `${r.conseilles} sur ${M.CAS.length}`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'methodes' && <Puces attribut="methode" options={M.METHODES.map((x) => [x.id, cap(x.court)])} valeur={m.methode} onChange={a.methode} />}
      {m.poste === 'fecondite' && <Curseur id="jour" nom="Jour du cycle" valeur={m.jour} min={1} max={M.duree(m)} pas={1} texte={`${m.jour}`} onChange={a.jour} />}
      {m.poste === 'efficacite' && <Puces attribut="essai" options={[['aucune', 'Sans méthode'], ...M.METHODES.map((x) => [x.id, cap(x.court)])]} valeur={m.essai} onChange={a.essai} />}
      {m.poste === 'conseils' && <Puces attribut="conseil" options={M.METHODES.map((x) => [x.id, cap(x.court)])} valeur={m.conseils[M.CAS[m.cas].id] ?? ''} onChange={a.conseiller} />}
    </>
  ),
  objet: (m) => ({ methodes: 'etagere-methodes', fecondite: 'calendrier-fecondite', efficacite: 'plateau-couples', conseils: 'table-methodes' })[m.poste],
  schemaTitre: 'Six jours féconds',
  schema: () => (
    <>
      <svg viewBox="0 0 250 84" className="gf-schema" role="img" aria-label="Jours féconds : trois jours avant l’ovulation, le jour de l’ovulation et deux jours après">
        {['−3', '−2', '−1', '0', '+1', '+2'].map((t, i) => <g key={t}><rect x={35 + i * 31} y="30" width="28" height="26" rx="4" fill={i < 3 ? '#cfe0ff' : i === 3 ? '#ffd166' : '#ffe9b0'} /><text x={49 + i * 31} y="47" fontSize="12" fontWeight="800" textAnchor="middle" fill="#16203a">{t}</text></g>)}
        <text x="80" y="22" fontSize="9.500" textAnchor="middle" fill="#1553c1" fontWeight="700">vie des spermatozoïdes</text><text x="188" y="22" fontSize="9.500" textAnchor="middle" fill="#9a6b00" fontWeight="700">vie de l’ovule</text><text x="142" y="72" fontSize="10" textAnchor="middle" fill="#c2431d" fontWeight="700">ovulation</text>
      </svg>
      <p className="gd-note">Le cycle change d’un mois à l’autre : ce calendrier explique, mais ne protège pas.</p>
    </>
  ),
  libre: 'Mode libre : teste chaque méthode, compare les cycles, rejoue les conseils.',
});
