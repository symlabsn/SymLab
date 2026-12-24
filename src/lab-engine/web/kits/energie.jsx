'use client';
// Kit « La mangue, la batterie et la maison » (PC 3e, P7).
import dynamic from 'next/dynamic';
import { Banknote, CalendarDays, Clock, Gauge, Lightbulb, MoveDown, Percent, Play, Power, RotateCcw, Thermometer, Zap } from 'lucide-react';
import { joules, moteurEnergie, pourcent } from '@/lab-engine/models/energie/moteur';
import * as M from '@/lab-engine/models/energie/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../energie/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../energie/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['chute', 'Laisser tomber'], ['chaine', 'Chaîne d’énergie'], ['maison', 'Maison']];
const noms = (o) => Object.entries(o).map(([k, v]) => [k, v.nom]);
const suivant = (l, x) => l[(l.indexOf(x) + 1) % l.length];

function gestes(o) {
  const regler = (p, quoi) => {
    const avant = o.m();
    const apres = M.regler(avant, p);
    if (Object.keys(p).every((k) => apres[k] === avant[k])) return;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
  };
  const marche = () => {
    o.faire((m) => M.regler(m, { marche: !m.marche }));
    o.voir('flux-energie');
    o.dire(o.r().message, o.m().marche ? 'succes' : 'info');
  };
  return {
    regler,
    marche,
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    lacher() {
      o.faire(M.lacher);
      o.voir('objet-chute');
      o.dire(o.r().message, 'succes');
    },
    relever: () => o.faire(M.relever),
    heures(a, h) {
      o.faire((m) => M.reglerHeures(m, a, h));
      o.voir('appareils-maison');
    },
    journee() {
      o.faire(M.jouerJournee);
      o.voir('compteur-energie');
      o.dire('La journée défile : regarde quand chaque appareil s’allume et comment le compteur avance.', 'info');
    },
    sourceSuivante: () => regler({ source: suivant(Object.keys(M.SOURCES), o.m().source) }, 'sources-energie'),
    recepteurSuivant: () => regler({ recepteur: suivant(Object.keys(M.RECEPTEURS), o.m().recepteur) }, 'recepteurs-energie'),
  };
}

export default fabriquerKit({
  moteur: moteurEnergie,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'chute') return [m.arrete ? ['relever', 'Remonter l’objet', RotateCcw, a.relever] : ['lacher', 'Lâcher l’objet', MoveDown, a.lacher]];
    if (m.poste === 'chaine')
      return [['marche', m.marche ? 'Ouvrir le circuit' : 'Fermer le circuit', Power, a.marche, m.marche], '|', ['source', 'Changer de source', Zap, a.sourceSuivante], ['recepteur', 'Changer de récepteur', Lightbulb, a.recepteurSuivant]];
    return [['journee', 'Faire défiler la journée', Play, a.journee]];
  },
  frise: ({ m, r }) => [{ chute: 'Où passe l’énergie pendant la chute ?', chaine: 'Quelle part de l’énergie est utile ?', maison: 'Qui consomme le plus à la maison ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'chute') {
      const c = r.chute;
      return [
        ['ep', MoveDown, 'Énergie potentielle', 'm × g × h', joules(c.Ep)],
        ['ec', Zap, 'Énergie cinétique', '½ × m × v²', joules(c.Ec)],
        ['em', Gauge, m.arrete ? 'Passée dans le choc' : 'Énergie mécanique', m.arrete ? 'énergie thermique, déformation' : 'Ep + Ec', joules(m.arrete ? c.Q : c.Em)],
        ['vitesse', Clock, 'Vitesse', `à ${fr(m.y, 1)} m du sol`, `${fr(c.v, 1)} m/s`],
      ];
    }
    if (m.poste === 'chaine') {
      const c = r.chaine;
      const v = (x) => (m.marche ? x : '?');
      return [
        ['puissance', Zap, 'Puissance reçue', `${v(`I = ${fr(c.I, 2)} A`)}, R = ${fr(c.R, 1)} Ω`, v(`${fr(c.P, 1)} W`)],
        ['recue', Gauge, 'Énergie reçue', `P × t, en ${m.duree} min`, v(joules(c.E))],
        ['utile', Lightbulb, 'Énergie utile', M.RECEPTEURS[m.recepteur].vers, v(joules(c.Eutile))],
        ['rendement', Percent, 'Rendement total', `source ${pourcent(M.SOURCES[m.source].rendement)}, récepteur ${pourcent(M.RECEPTEURS[m.recepteur].rendement)}`, v(pourcent(c.rendement))],
        ...(m.recepteur === 'resistance' ? [['temperature', Thermometer, 'Température de l’eau', '0,5 kg, 25 °C au départ', v(`${fr(c.T, 1)} °C`)]] : []),
      ];
    }
    const h = r.maison;
    return [
      ['jour', Clock, 'Consommation par jour', 'somme des P × t', `${fr(h.jour, 2)} kWh`],
      ['mois', CalendarDays, 'Par mois', '30 jours', `${fr(h.mois, 1)} kWh`],
      ['prix', Banknote, 'Prix du mois', 'tarif 2026, hors taxes', `${fr(h.prix)} F CFA`],
      ['totale', Zap, 'Tout allumé', 'somme des puissances', `${fr(h.totalP)} W`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'chute' && (
        <>
          <Choix id="objet" nom="Objet" valeur={m.objet} options={Object.entries(M.OBJETS).map(([k, v]) => [k, `${v.nom}, ${fr(v.masse, 1)} kg`])} onChange={(objet) => a.regler({ objet }, 'objet-chute')} />
          <Curseur id="hauteur" nom="Hauteur de départ" valeur={m.hauteur} texte={`${fr(m.hauteur, 1)} m`} min={1} max={10} pas={0.5} onChange={(hauteur) => a.regler({ hauteur }, 'mat-gradue')} />
          <Curseur id="y" nom="Hauteur actuelle (arrêt sur image)" valeur={m.y} texte={`${fr(m.y, 1)} m`} min={0} max={m.hauteur} pas={0.1} onChange={(y) => a.regler({ y }, 'colonnes-energie')} />
        </>
      )}
      {m.poste === 'chaine' && (
        <>
          <Choix id="source" nom="Source" valeur={m.source} options={noms(M.SOURCES)} onChange={(source) => a.regler({ source }, 'sources-energie')} />
          <Choix id="recepteur" nom="Récepteur" valeur={m.recepteur} options={noms(M.RECEPTEURS)} onChange={(recepteur) => a.regler({ recepteur }, 'recepteurs-energie')} />
          <Curseur id="duree" nom="Durée de marche" valeur={m.duree} texte={`${m.duree} min`} min={1} max={60} pas={1} onChange={(duree) => a.regler({ duree }, 'joulemetre')} />
        </>
      )}
      {m.poste === 'maison' && (
        <>
          <Choix id="lampes" nom="Type de lampes" valeur={m.lampes} options={Object.entries(M.LAMPES).map(([k, v]) => [k, `${v.nom}, ${v.P} W`])} onChange={(lampes) => a.regler({ lampes }, 'appareils-maison')} />
          {Object.entries(M.APPAREILS).map(([id, v]) => (
            <Curseur key={id} id={`h-${id}`} nom={`${v.nom} (${fr(v.n * M.puissance(id, m.lampes))} W)`} valeur={m.heures[id]} texte={`${fr(m.heures[id], 2)} h par jour`} min={0} max={v.max} pas={id === 'fer' ? 0.25 : 1} onChange={(h) => a.heures(id, h)} />
          ))}
        </>
      )}
    </>
  ),
  objet: (m) => ({ chute: 'objet-chute', chaine: 'sources-energie', maison: 'appareils-maison' })[m.poste],
  schemaTitre: 'Rendement',
  schema: () => (
    <>
      <svg viewBox="0 0 220 104" className="gf-schema" role="img" aria-label="L’énergie reçue par un appareil se partage en énergie utile et en énergie perdue sous forme de chaleur">
        <path d="M6 22H92V66H6Z" fill="#2f6fe0" opacity="0.85" />
        <path d="M92 22H176V14L192 31L176 48V40H92Z" fill="#c98f00" opacity="0.9" />
        <path d="M92 40H112Q136 42 138 74H146L128 96L110 74H118Q116 66 92 66Z" fill="#d8452b" opacity="0.85" />
        <text x="49" y="48" fontSize="12" fontWeight="700" textAnchor="middle" fill="#fff">reçue</text>
        <text x="138" y="35" fontSize="12" fontWeight="700" textAnchor="middle" fill="#fff">utile</text>
        <text x="152" y="82" fontSize="12" fontWeight="700" fill="#d8452b">perdue (chaleur)</text>
      </svg>
      <p className="gd-note">Rendement = énergie utile ÷ énergie reçue. Il n’a pas d’unité et reste toujours inférieur à 1 (100 %).</p>
    </>
  ),
  libre: 'Mode libre : cherche la chaîne qui a le meilleur rendement, puis celle qui en a le plus mauvais.',
});
