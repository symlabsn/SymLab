'use client';
// Kit « L'arc-en-ciel dans le verre » (PC 3e, P2).
import dynamic from 'next/dynamic';
import { CloudRain, Droplet, Eye, Gauge, Lightbulb, Palette, Rainbow, RotateCw, ScanEye, Sun, Triangle } from 'lucide-react';
import { SOURCES, moteurDispersion } from '@/lab-engine/models/dispersion/moteur';
import * as M from '@/lab-engine/models/dispersion/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../dispersion/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../dispersion/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['prisme', 'Prisme et écran'], ['newton', 'Disque de Newton'], ['objets', 'Objets sous des lampes de couleur'], ['arc', 'Arc-en-ciel']];
const LAMPES = ['blanche', 'rouge', 'verte', 'bleue'];
const MATERIEL = { objet: 'objets-colores', lumiere: 'lampe-couleur', pluie: 'pluie-soleil', soleil: 'pluie-soleil', regard: 'pluie-soleil', vitesse: 'disque-newton', i: 'prisme-verre', source: 'lampe-fente', filtre: 'filtres-couleur', visee: 'ecran-spectre' };

function gestes(o) {
  const regler = (p) => {
    const avant = o.m();
    const apres = M.regler(avant, p);
    if (Object.keys(p).every((k) => apres[k] === avant[k])) return;
    o.faire(() => apres);
  };
  const avecMot = (p, ton = 'info') => {
    regler(p);
    o.voir(MATERIEL[Object.keys(p)[0]]);
    o.dire(o.r().message, ton);
  };
  return {
    regler,
    poste(v) {
      o.faire((m) => M.changerPoste(m, v));
      o.ui({ vue: 'prisme' });
    },
    source: (v) => avecMot({ source: v }),
    filtre: (v) => avecMot({ filtre: v }),
    viser: (v) => regler({ visee: v }),
    vue: (v) => o.ui({ vue: o.extra().vue === v ? 'prisme' : v }),
    objet: (v) => avecMot({ objet: v }),
    lumiere: (v) => avecMot({ lumiere: v }),
    lampe: () => avecMot({ lumiere: LAMPES[(LAMPES.indexOf(o.m().lumiere) + 1) % 4] }),
    pluie: () => avecMot({ pluie: !o.m().pluie }, 'info'),
    regard: () => avecMot({ regard: o.m().regard === 'soleil' ? 'oppose' : 'soleil' }),
    goutte: () => o.ui({ goutte: !o.extra().goutte }),
    lancer: () => avecMot({ vitesse: o.m().vitesse ? 0 : 20 }),
  };
}
const NOMS = M.COULEURS.map((c) => [c.id, c.nom]);

export default fabriquerKit({
  moteur: moteurDispersion,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, extra }) =>
    ({
      prisme: [['dessus', 'Vue de dessus', Triangle, () => a.vue('dessus'), extra.vue === 'dessus'], ['ecran', 'Voir l’écran de près', ScanEye, () => a.vue('ecran'), extra.vue === 'ecran']],
      newton: [['lancer', m.vitesse ? 'Arrêter le disque' : 'Lancer le disque', RotateCw, a.lancer, m.vitesse > 0]],
      objets: [['lampe', 'Changer de lampe', Lightbulb, a.lampe]],
      arc: [['pluie', m.pluie ? 'Arrêter la pluie' : 'Faire pleuvoir', CloudRain, a.pluie, m.pluie], ['regard', 'Se retourner', Eye, a.regard], ['goutte', 'Dans une goutte', Droplet, a.goutte, !!extra.goutte]],
    })[m.poste],
  frise: ({ m, r }) => [{ prisme: 'Que devient la lumière dans le verre ?', newton: 'Peut-on refaire du blanc ?', objets: 'De quelle couleur est vraiment cet objet ?', arc: 'Quand voit-on un arc-en-ciel ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'prisme') return [['couleurs', Palette, 'Couleurs sur l’écran', 'comptées sur la tablette', String(r.spectre.length)], ['incidence', Triangle, 'Angle d’incidence', 'lu sur le cadran', `${m.i}°`], ['deviation', Rainbow, `Déviation du ${m.visee}`, 'repère sur l’écran', r.deviation === null ? '—' : `${fr(r.deviation, 1)}°`]];
    if (m.poste === 'newton') return [['vitesse', Gauge, 'Vitesse', 'compte-tours', `${m.vitesse} tr/s`], ['vu', Eye, 'On voit', 'sur le disque', r.parait]];
    if (m.poste === 'objets') return [['lampe', Lightbulb, 'Lumière reçue', 'filtre de la lampe', M.LUMIERES[m.lumiere].nom], ['vu', Eye, 'On voit', M.OBJETS[m.objet].nom, r.vues.join(', ')], ['absorbee', Sun, 'Lumière absorbée', 'mesurée par un luxmètre', `${fr(100 * r.absorbee, 0)} %`]];
    return [['hauteur', Sun, 'Hauteur du Soleil', 'au-dessus de l’horizon', `${m.soleil}°`], ['sommet', Rainbow, 'Sommet de l’arc', 'au-dessus de l’horizon', r.arc ? `${fr(M.sommetArc(m.soleil), 0)}°` : 'pas d’arc']];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'prisme' && (
        <>
          <Choix id="source" nom="Lampe" valeur={m.source} options={Object.entries(SOURCES)} onChange={a.source} />
          <Choix id="filtre" nom="Filtre coloré" valeur={m.filtre} options={[['aucun', 'Sans filtre'], ['rouge', 'Rouge'], ['vert', 'Vert'], ['bleu', 'Bleu']]} onChange={a.filtre} />
          <Curseur id="i" nom="Angle d’incidence" valeur={m.i} texte={`${m.i}°`} min={40} max={78} pas={1} onChange={(i) => a.regler({ i })} />
          <Choix id="visee" nom="Couleur mesurée" valeur={m.visee} options={NOMS} onChange={a.viser} />
        </>
      )}
      {m.poste === 'newton' && <Curseur id="vitesse" nom="Vitesse du disque" valeur={m.vitesse} texte={`${m.vitesse} tours par seconde`} min={0} max={30} pas={1} onChange={(vitesse) => a.regler({ vitesse })} />}
      {m.poste === 'objets' && (
        <>
          <Choix id="objet" nom="Objet" valeur={m.objet} options={Object.entries(M.OBJETS).map(([k, v]) => [k, v.nom])} onChange={a.objet} />
          <Choix id="lumiere" nom="Lumière de la lampe" valeur={m.lumiere} options={Object.entries(M.LUMIERES).map(([k, v]) => [k, v.nom])} onChange={a.lumiere} />
        </>
      )}
      {m.poste === 'arc' && <Curseur id="soleil" nom="Hauteur du Soleil" valeur={m.soleil} texte={`${m.soleil}°`} min={5} max={70} pas={1} onChange={(soleil) => a.regler({ soleil })} />}
    </>
  ),
  objet: (m) => ({ prisme: 'prisme-verre', newton: 'disque-newton', objets: 'objets-colores', arc: 'pluie-soleil' })[m.poste],
  schemaTitre: 'La lumière blanche est un mélange',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="Le prisme sépare la lumière blanche en sept couleurs, du rouge au violet">
        <path d="M6 66L78 52" stroke="#94a3b8" strokeWidth="4" />
        <path d="M94 16L130 84H58Z" fill="#cfeafa" stroke="#2f7fd6" strokeWidth="2" />
        {['#e5231b', '#f47b16', '#e8c80a', '#22a63a', '#1f8fe0', '#2c3fb0', '#7a2a9e'].map((c, k) => (
          <path key={c} d={`M78 52L${110 + k * 0.8} ${48 + k * 1.6}L200 ${46 + k * 9}`} stroke={c} strokeWidth="3" fill="none" />
        ))}
        <text x="212" y="42" fontSize="11" fontWeight="700" textAnchor="end" fill="#e5231b">rouge</text>
        <text x="212" y="106" fontSize="11" fontWeight="700" textAnchor="end" fill="#7a2a9e">violet</text>
        <text x="8" y="86" fontSize="11" fontWeight="700" fill="#475569">blanc</text>
      </svg>
      <p className="gd-note">Le rouge est le moins dévié, le violet est le plus dévié.</p>
    </>
  ),
  libre: 'Mode libre : change de lampe, de filtre et d’objet, et prévois ce que tu vas voir.',
});
