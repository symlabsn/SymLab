'use client';
// Kit « ressources naturelles » (SVT 4e, L1).
import dynamic from 'next/dynamic';
import { BatteryCharging, CalendarDays, Clock3, Fish, Fuel, Leaf, Map as Carte, Mountain, Plus, Minus, RefreshCw, Sun, Wind } from 'lucide-react';
import { moteurRessources } from '@/lab-engine/models/ressources/moteur';
import * as M from '@/lab-engine/models/ressources/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../ressources/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../ressources/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['carte', 'Carte des ressources', Carte], ['gestion', 'Gérer un stock', Fish], ['energie', 'Énergie du village', Sun]];
const OU = { 'carte-relief': 'carte', 'pions-ressources': 'carte', 'zone-peche': 'gestion', 'gisement-coupe': 'gestion', 'ecran-stock': 'gestion', 'panneaux-solaires': 'energie', 'eoliennes-village': 'energie', 'batterie-village': 'energie', 'groupe-electrogene': 'energie', 'village-besoins': 'energie', 'compteur-energie': 'energie' };
const LIEU = { cote: 'sur la côte', interieur: 'à l’intérieur du pays' };

function gestes(o) {
  const aller = (p) => o.m().poste !== p && o.faire((m) => ({ ...m, poste: p }));
  const jour = () => { const j = o.r().jour; return `Soleil ${fr(j.solaire, 0)} kWh, vent ${fr(j.eolien, 0)} kWh, groupe ${fr(j.groupe, 0)} kWh${j.coupures ? `, ${j.coupures} h de coupure` : ''}.`; };
  const a = {
    poste(p) {
      aller(p);
      o.dire({ carte: 'Touche une ressource, puis classe-la : sa nature, et si elle se renouvelle.', gestion: 'Choisis une exploitation, puis fais passer les années.', energie: 'Le village a besoin de 60 kWh par jour. Avec quoi les produire ?' }[p]);
    },
    choisir(id) {
      aller('carte');
      o.voir('pions-ressources');
      o.faire((m) => ({ ...m, choisie: id }));
      const x = M.ressource(id);
      o.dire(`${x.nom}, ${x.lieu}. Usages : ${x.usage}.`);
    },
    suivante() {
      const l = M.RESSOURCES;
      const n = l.findIndex((x) => x.id === o.m().choisie);
      const ordre = [...l.slice(n + 1), ...l.slice(0, n + 1)];
      a.choisir((ordre.find((x) => !M.juste(x.id, o.m().classees[x.id])) ?? ordre[0]).id);
    },
    classer(famille, renouvelable) {
      aller('carte');
      o.voir('pions-ressources');
      const id = o.m().choisie;
      if (!id) return o.dire('Touche d’abord une ressource sur la carte.', 'attention');
      const x = M.ressource(id);
      const c = { famille, renouvelable };
      o.faire((m) => ({ ...m, classees: { ...m.classees, [id]: c } }));
      if (M.juste(id, c)) return o.dire(`Oui : ${x.nom.toLowerCase()}, ${M.FAMILLES[famille]} ${renouvelable ? 'renouvelable' : 'non renouvelable'}. ${o.r().justes} sur 12.`, 'succes');
      return o.dire(c.famille !== x.famille ? `Regarde l’usage : ${x.usage}. Quelle est sa nature ?` : renouvelable ? 'Combien de temps faut-il à la nature pour en refaire ? Des millions d’années.' : 'La nature en refait-elle à l’échelle d’une vie ?', 'attention');
    },
    // ——— gestion
    exploiter(e) {
      aller('gestion');
      o.faire((m) => M.recommencer(m, { exploitee: e }));
      o.voir(e === 'poissons' ? 'zone-peche' : 'gisement-coupe');
      o.dire(e === 'poissons' ? `Zone de pêche : ${M.STOCK_DEPART} t de thiofs au départ, 1 000 t au plus.` : 'Gisement de phosphates : 600 milliers de tonnes, formés il y a des millions d’années.');
    },
    regler(p) {
      aller('gestion');
      o.voir('exploitee' in p || o.m().exploitee === 'poissons' ? 'zone-peche' : 'gisement-coupe');
      o.faire((m) => ({ ...m, ...p }));
      const [m, r] = [o.m(), o.r()];
      if (m.exploitee === 'poissons') o.dire(`Prise ${fr(r.pris, 0)} t par an, renouvellement ${fr(r.nes, 0)} t par an : ${Math.abs(r.pris - r.nes) < 4 ? 'le stock reste stable.' : r.pris > r.nes ? 'le stock va baisser.' : 'le stock va remonter.'}`, r.pris > r.nes + 4 ? 'attention' : 'info');
      else o.dire(`Extraction ${fr(r.extraction, 0)} milliers de t par an : encore ${fr(r.restantes, 0)} ans de réserve.`);
    },
    annees(n) {
      aller('gestion');
      o.voir('ecran-stock');
      const avant = o.m();
      if (avant.annee >= M.ANNEES) return o.dire('Vingt ans sont passés. Recommence pour essayer un autre choix.');
      for (let i = 0; i < n; i++) o.faire(M.unAn);
      const [m, r] = [o.m(), o.r()];
      if (m.exploitee === 'gisement') return o.dire(m.reserve <= 0 ? `Année ${m.annee} : le gisement est épuisé. Il ne se reformera pas.` : `Année ${m.annee} : il reste ${fr(m.reserve, 0)} milliers de t.`, m.reserve <= 0 ? 'attention' : 'info');
      return o.dire(`Année ${m.annee} : ${fr(m.stock, 0)} t de poissons. ${{ sain: 'Le stock est en bonne santé.', baisse: 'Le stock est affaibli, les filets reviennent moins pleins.', effondre: 'Le stock s’est effondré : les pirogues rentrent vides.' }[r.etat]}`, { sain: 'succes', baisse: 'info', effondre: 'attention' }[r.etat]);
    },
    recommencer() {
      aller('gestion');
      o.faire((m) => M.recommencer(m));
      o.dire('Retour à l’année 0.');
    },
    // ——— énergie
    energie(p) {
      aller('energie');
      o.voir('lieu' in p ? 'village-besoins' : 'panneaux' in p ? 'panneaux-solaires' : 'eoliennes' in p ? 'eoliennes-village' : 'batterie' in p ? 'batterie-village' : 'groupe-electrogene');
      o.faire((m) => ({ ...m, ...p }));
      o.dire(`${'lieu' in p ? `Village ${LIEU[p.lieu]}. ` : ''}${jour()}`, o.r().jour.coupures ? 'attention' : 'info');
    },
    heure(h) {
      aller('energie');
      o.voir('compteur-energie');
      o.faire((m) => ({ ...m, heure: h }));
      const x = o.r().jour.heures[h];
      const l = [x.solaire > 0.05 && `soleil ${fr(x.solaire, 1)}`, x.eolien > 0.05 && `vent ${fr(x.eolien, 1)}`, x.groupe > 0.05 && `groupe ${fr(x.groupe, 1)}`].filter(Boolean);
      o.dire(`${h} h : besoin ${fr(x.besoin, 1)} kWh ; ${l.length ? `${l.join(', ')} kWh` : 'aucune production'}${x.manque > 1e-6 ? ' ; coupure !' : ''}.`, x.manque > 1e-6 ? 'attention' : 'info');
    },
    auMateriel(id) {
      if (OU[id]) aller(OU[id]);
      if (id === 'zone-peche' && o.m().exploitee !== 'poissons') o.faire((m) => M.recommencer(m, { exploitee: 'poissons' }));
      if (id === 'gisement-coupe' && o.m().exploitee !== 'gisement') o.faire((m) => M.recommencer(m, { exploitee: 'gisement' }));
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurRessources,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ...POSTES.map(([id, nom, I]) => [`poste-${id}`, nom, I, () => a.poste(id), m.poste === id]),
    '|',
    ...{
      carte: () => [
        ['suivante', 'Ressource suivante', Carte, a.suivante],
        ...(m.choisie ? Object.entries(M.FAMILLES).flatMap(([f, n]) => [[`${f}-oui`, `${n[0].toUpperCase()}${n.slice(1)}, renouvelable`, null, () => a.classer(f, true)], [`${f}-non`, `${n[0].toUpperCase()}${n.slice(1)}, non renouvelable`, null, () => a.classer(f, false)]]).filter(([id]) => !['eau-non', 'vivante-non'].includes(id)) : []),
      ],
      gestion: () => [
        ['exploiter', m.exploitee === 'poissons' ? 'Passer au gisement' : 'Passer à la pêche', m.exploitee === 'poissons' ? Mountain : Fish, () => a.exploiter(m.exploitee === 'poissons' ? 'gisement' : 'poissons')],
        ...(m.exploitee === 'poissons'
          ? [
              ['moins', 'Moins de pirogues', Minus, () => a.regler({ pirogues: Math.max(0, m.pirogues - 2) }), false, m.pirogues <= 0],
              ['plus', 'Plus de pirogues', Plus, () => a.regler({ pirogues: Math.min(M.PIROGUES_MAX, m.pirogues + 2) }), false, m.pirogues >= M.PIROGUES_MAX],
              ['repos', 'Repos biologique', null, () => a.regler({ repos: !m.repos }), m.repos],
              ['petits', 'Filets à petites mailles', null, () => a.regler({ petits: !m.petits }), m.petits],
            ]
          : [
              ['recycler', 'Recycler plus', Leaf, () => a.regler({ recyclage: m.recyclage >= 80 ? 0 : m.recyclage + 20 }), m.recyclage > 0],
            ]),
        ['an', 'Un an passe', CalendarDays, () => a.annees(1), false, m.annee >= M.ANNEES],
        ['cinq', 'Cinq ans passent', CalendarDays, () => a.annees(5), false, m.annee >= M.ANNEES],
        ['recommencer', 'Recommencer', RefreshCw, a.recommencer, false, !m.annee],
      ],
      energie: () => [
        ['panneau', 'Ajouter 4 panneaux', Sun, () => a.energie({ panneaux: m.panneaux >= M.PANNEAUX_MAX ? 0 : m.panneaux + 4 })],
        ['eolienne', 'Ajouter une éolienne', Wind, () => a.energie({ eoliennes: m.eoliennes >= M.EOLIENNES_MAX ? 0 : m.eoliennes + 1 })],
        ['batterie', 'Batterie plus grande', BatteryCharging, () => a.energie({ batterie: m.batterie >= M.BATTERIE_MAX ? 0 : m.batterie + 10 })],
        ['groupe', m.groupe ? 'Arrêter le groupe' : 'Autoriser le groupe', Fuel, () => a.energie({ groupe: !m.groupe }), m.groupe],
        ['heure', 'Avancer de 3 heures', Clock3, () => a.heure((m.heure + 3) % 24)],
      ],
    }[m.poste](),
  ],
  frise: ({ m, r }) =>
    ({
      carte: () => { const x = m.choisie && M.ressource(m.choisie); return [x ? `${x.nom} : ${x.lieu}` : 'Douze ressources à classer', `${r.justes} sur 12 bien classées`]; },
      gestion: () => (m.exploitee === 'poissons' ? [`Année ${m.annee} : ${fr(m.stock, 0)} t de poissons`, `prise ${fr(r.pris, 0)} t, renouvellement ${fr(r.nes, 0)} t par an`] : [`Année ${m.annee} : ${fr(m.reserve, 0)} milliers de t`, m.reserve > 0 ? `encore ${fr(r.restantes, 0)} ans à ce rythme` : 'gisement épuisé']),
      energie: () => [`${m.heure} h, village ${LIEU[m.lieu]}`, r.jour.coupures ? `${r.jour.coupures} h de coupure par jour` : `${fr(r.jour.partRenouvelable, 0)} % de renouvelable`],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['classees', Carte, 'Carte', 'bien classées', `${r.justes} sur 12`],
    m.exploitee === 'poissons' ? ['stock', Fish, 'Stock de poissons', `année ${m.annee}`, `${fr(m.stock, 0)} t`] : ['stock', Mountain, 'Réserve', `année ${m.annee}`, `${fr(m.reserve, 0)} kt`],
    ['gazole', Fuel, 'Gazole par jour', `${fr(r.jour.co2, 0)} kg de CO₂`, `${fr(r.jour.litres, 1)} L`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES.map(([id, nom]) => [id, nom])} onChange={a.poste} />
      {m.poste === 'carte' && <Puces attribut="ressource" options={M.RESSOURCES.map((x) => [x.id, `${x.nom}${M.juste(x.id, m.classees[x.id]) ? ' ✓' : ''}`])} valeur={m.choisie} onChange={a.choisir} />}
      {m.poste === 'gestion' && m.exploitee === 'poissons' && <Curseur id="pirogues" nom="Pirogues" valeur={m.pirogues} min={0} max={M.PIROGUES_MAX} pas={1} texte={`${m.pirogues}`} onChange={(pirogues) => a.regler({ pirogues })} />}
      {m.poste === 'gestion' && m.exploitee === 'gisement' && (
        <>
          <Curseur id="besoin" nom="Besoin par an" valeur={m.besoin} min={10} max={100} pas={5} texte={`${m.besoin} milliers de t`} onChange={(besoin) => a.regler({ besoin })} />
          <Curseur id="recyclage" nom="Recyclage" valeur={m.recyclage} min={0} max={80} pas={5} texte={`${m.recyclage} %`} onChange={(recyclage) => a.regler({ recyclage })} />
        </>
      )}
      {m.poste === 'energie' && (
        <>
          <Choix id="lieu" nom="Village" valeur={m.lieu} options={[['cote', 'Sur la côte'], ['interieur', 'À l’intérieur du pays']]} onChange={(lieu) => a.energie({ lieu })} />
          <Curseur id="panneaux" nom="Panneaux" valeur={m.panneaux} min={0} max={M.PANNEAUX_MAX} pas={1} texte={`${m.panneaux}`} onChange={(panneaux) => a.energie({ panneaux })} />
          <Curseur id="eoliennes" nom="Éoliennes" valeur={m.eoliennes} min={0} max={M.EOLIENNES_MAX} pas={1} texte={`${m.eoliennes}`} onChange={(eoliennes) => a.energie({ eoliennes })} />
          <Curseur id="batterie" nom="Batterie" valeur={m.batterie} min={0} max={M.BATTERIE_MAX} pas={5} texte={`${m.batterie} kWh`} onChange={(batterie) => a.energie({ batterie })} />
          <Curseur id="heure" nom="Heure" valeur={m.heure} min={0} max={23} pas={1} texte={`${m.heure} h`} onChange={a.heure} />
        </>
      )}
    </>
  ),
  objet: (m) => (m.poste === 'gestion' ? (m.exploitee === 'poissons' ? 'zone-peche' : 'gisement-coupe') : { carte: 'carte-relief', energie: 'village-besoins' }[m.poste]),
  schemaTitre: 'Renouvelable ou non ?',
  schema: () => (
    <>
      <svg viewBox="0 0 250 120" className="gf-schema" role="img" aria-label="Classement des ressources naturelles">
        {[['renouvelables', 5, '#2fae5d', ['soleil, vent', 'eau', 'forêt, poissons']], ['non renouvelables', 130, '#b9650b', ['pétrole, gaz, charbon', 'or, fer', 'phosphates']]].map(([t, x, c, l]) => (
          <g key={t}>
            <rect x={x} y="6" width="115" height="22" rx="5" fill={c} />
            <text x={x + 57.5} y="21" fontSize="12" fontWeight="800" textAnchor="middle" fill="#fff">{t}</text>
            {l.map((q, i) => <text key={q} x={x + 57.5} y={48 + i * 18} fontSize="11.5" fontWeight="600" textAnchor="middle" fill="#16203a">{q}</text>)}
          </g>
        ))}
        <text x="125" y="113" fontSize="10.5" textAnchor="middle" fill="#475569">renouvelable ne veut pas dire inépuisable</text>
      </svg>
      <p className="gd-note">Gérer durablement : ne pas prélever plus vite que la nature ne renouvelle, économiser, recycler.</p>
    </>
  ),
  libre: 'Mode libre : classe les ressources, gère un stock pendant vingt ans, équipe le village.',
});
