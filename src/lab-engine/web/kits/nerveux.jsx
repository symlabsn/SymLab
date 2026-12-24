'use client';
// Kit « Du stimulus à la réponse » : système nerveux (SVT 3e, L1).
import dynamic from 'next/dynamic';
import { Activity, Bone, Brain, Clock, Droplets, Eraser, FastForward, Footprints, Hand, Lightbulb, MoveRight, RotateCcw, Route, Scissors, StepForward, Target, Timer, Unplug, Zap } from 'lucide-react';
import { moteurNerveux } from '@/lab-engine/models/nerveux/moteur';
import * as M from '@/lab-engine/models/nerveux/modele';
import Vue2D from '../nerveux/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../nerveux/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['trajet', 'Trajet du message'], ['grenouille', 'Expériences sur la grenouille'], ['cerveau', 'Aires du cerveau']];

function gestes(o) {
  const faire = (f, quoi) => {
    const avant = o.m();
    const apres = f(avant);
    if (apres === avant) return false;
    o.faire(() => apres);
    if (quoi) o.voir(quoi);
    return true;
  };
  return {
    poste: (v) => o.faire((m) => M.changerPoste(m, v)),
    situation: (v) => faire((m) => M.choisirSituation(m, v), 'stimuli-nerveux'),
    stimuler: () => faire(M.stimuler, 'stimuli-nerveux'),
    avancer(dt) {
      if (o.m().t === null) faire(M.stimuler, 'stimuli-nerveux');
      if (!faire((m) => M.avancer(m, dt), 'eleve-nerveux')) o.dire('Le film est terminé : relance le stimulus.', 'attention');
    },
    temps: (t) => o.faire((m) => M.allerA(m, t)),
    tracer(id) {
      const r = o.r().suite;
      if (r.complet) return o.dire('Le trajet est déjà complet. Efface-le pour recommencer.', 'attention');
      if (faire((m) => M.tracer(m, id), { moelle: 'coupe-moelle' }[id] ?? 'eleve-nerveux')) {
        if (o.r().suite.complet) o.dire(`Trajet complet : ${o.r().suite.bon.map((e) => M.ELEMENTS[e].nom.toLowerCase()).join(' → ')}.`, 'succes');
        return;
      }
      const e = M.ELEMENTS[id];
      const role = M.ELEMENTS[r.suivant].role;
      o.dire(o.m().suite.includes(id) ? `${e.nom} : déjà dans le trajet.` : `${e.nom} (${e.role}) : pas ici. Il faut maintenant un ${role}.`, 'attention');
    },
    effacer: () => faire(M.effacer),
    preparer(q) {
      if (!faire((m) => M.preparer(m, q), q === 'ether' ? 'pince-ether' : 'grenouille-spinale')) o.dire('Ce geste ne se répare pas : prends une autre grenouille.', 'attention');
    },
    tester(e) {
      if (!faire((m) => M.tester(m, e), e.startsWith('choc') ? 'stimulateur-nerf' : 'pince-ether')) o.dire('Coupe d’abord le nerf : on excite ensuite un de ses deux bouts.', 'attention');
    },
    neuve: () => faire(M.neuve, 'grenouille-spinale'),
    outil: (v) => faire((m) => M.choisirOutil(m, v), v === 'imagerie' ? 'imageur-cerveau' : 'electrode-cortex'),
    zone(id) {
      if (!id) return o.dire('Cette zone ne donne pas de réponse nette. Essaie plus près du milieu, de l’arrière ou du bas.', 'info');
      faire((m) => M.toucherAire(m, id), 'maquette-cerveau');
      o.voir('electrode-cortex');
    },
    activite: (v) => faire((m) => M.faireActivite(m, v), 'imageur-cerveau'),
  };
}

export default fabriquerKit({
  moteur: moteurNerveux,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => {
    if (m.poste === 'trajet')
      return [
        ['stimuler', m.situation === 'epine' ? 'Poser le pied sur l’épine' : 'Montrer le ballon', Footprints, a.stimuler],
        ['pas10', 'Avancer de 10 ms', StepForward, () => a.avancer(10)],
        ['pas50', 'Avancer de 50 ms', FastForward, () => a.avancer(50)],
        ['fin', 'Dérouler jusqu’au bout', MoveRight, () => a.avancer(300)],
        '|',
        ['effacer', 'Effacer le trajet tracé', Eraser, a.effacer],
      ];
    if (m.poste === 'grenouille')
      return [
        ['pince-g', 'Pincer la patte gauche', Hand, () => a.tester('pince-g')],
        ['pince-d', 'Pincer la patte droite', Hand, () => a.tester('pince-d')],
        '|',
        ['ether', m.ether ? 'Rincer l’éther du pied gauche' : 'Éther sur la peau du pied gauche', Droplets, () => a.preparer('ether'), m.ether],
        ['coupe', 'Couper le nerf de la patte gauche', Scissors, () => a.preparer('coupe'), m.coupe],
        ['detruite', 'Détruire la moelle épinière', Unplug, () => a.preparer('detruite'), m.detruite],
        '|',
        ['choc-pied', 'Exciter le bout du nerf côté patte', Zap, () => a.tester('choc-pied')],
        ['choc-moelle', 'Exciter le bout du nerf côté moelle', Activity, () => a.tester('choc-moelle')],
        '|',
        ['neuve', 'Prendre une autre grenouille', RotateCcw, a.neuve],
      ];
    return [
      ['electrode', 'Prendre l’électrode', Zap, () => a.outil('electrode'), m.outil === 'electrode'],
      ['imagerie', 'Allumer l’imagerie', Lightbulb, () => a.outil('imagerie'), m.outil === 'imagerie'],
      ['lesion', 'Montrer une zone abîmée', Unplug, () => a.outil('lesion'), m.outil === 'lesion'],
      '|',
      ['suivante', 'Aller à la zone suivante', StepForward, () => a.zone(M.ORDRE_AIRES[(M.ORDRE_AIRES.indexOf(m.aire) + 1) % M.ORDRE_AIRES.length])],
    ];
  },
  frise: ({ m, r }) => [{ trajet: m.situation === 'epine' ? 'Qui a levé le pied : le cerveau ou la moelle ?' : 'Par où passe la décision de tirer ?', grenouille: 'Que faut-il pour qu’une patte pincée se plie ?', cerveau: m.outil === 'lesion' ? 'Quelle zone est abîmée ?' : 'Que commande chaque zone du cerveau ?' }[m.poste], r.message],
  cartes: ({ m, r }) => {
    if (m.poste === 'trajet')
      return [
        ['temps', Timer, 'Temps', 'depuis le stimulus', m.t === null ? '0 ms' : `${m.t} ms`],
        ['etape', Route, 'Message dans', r.etape ? M.ELEMENTS[r.etape.id].role : 'pas de message', r.etape ? (r.bouge ? 'arrivé' : M.ELEMENTS[r.etape.id].nom.replace('Nerf : fibres', 'fibres')) : '-'],
        ['centre', Brain, 'Centre nerveux', r.trajet.volontaire ? 'acte volontaire' : 'réflexe', r.suite.complet || r.bouge ? M.ELEMENTS[r.trajet.centre].nom.toLowerCase() : '?'],
        ['suite', Target, 'Trajet tracé', 'du récepteur à l’effecteur', `${m.suite.length} / ${r.suite.bon.length}`],
      ];
    if (m.poste === 'grenouille') {
      const p = r.patte;
      return [
        ['gauche', Footprints, 'Patte gauche', m.essai ? M.NOMS_ESSAI[m.essai] : 'aucun essai', p ? (p.gauche ? 'se plie' : 'immobile') : '-'],
        ['droite', Footprints, 'Patte droite', m.essai ? M.NOMS_ESSAI[m.essai] : 'aucun essai', p ? (p.droite ? 'se plie' : 'immobile') : '-'],
        ['nerf', Route, 'Nerf gauche', m.ether ? 'peau endormie' : 'peau sensible', m.coupe ? 'coupé' : 'entier'],
        ['moelle', Bone, 'Moelle épinière', 'cerveau hors service', m.detruite ? 'détruite' : 'intacte'],
      ];
    }
    return [
      ['outil', Zap, 'Méthode', { electrode: 'on excite', imagerie: 'on observe', lesion: 'on compare' }[m.outil], { electrode: 'électrode', imagerie: 'imagerie', lesion: 'lésion' }[m.outil]],
      ['zone', Brain, 'Zone', m.aire ? M.AIRES[m.aire].type : `${r.aires.length} au travail`, m.aire ? M.AIRES[m.aire].nom.replace('Aire de ', '').replace('la ', '').replace('l’', '') : '-'],
      ['cote', Hand, 'Côté du corps', 'hémisphère gauche', 'droit'],
      ['reperees', Target, 'Zones repérées', 'à l’électrode', `${m.reperees.length} / ${M.ORDRE_AIRES.length}`],
    ];
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste === 'trajet' && (
        <>
          <Choix id="situation" nom="Situation" valeur={m.situation} options={[['epine', 'Pied sur une épine'], ['ballon', 'Tir dans un ballon']]} onChange={a.situation} />
          <Curseur id="t" nom="Temps après le stimulus" valeur={m.t ?? 0} texte={`${m.t ?? 0} ms`} min={0} max={M.DUREE_FILM} pas={5} onChange={a.temps} />
          <Choix id="tracer" nom="Élément suivant du trajet" valeur="" options={[['', 'Choisir…'], ...M.ORDRE_ELEMENTS.map((e) => [e, M.ELEMENTS[e].nom])]} onChange={(e) => e && a.tracer(e)} />
        </>
      )}
      {m.poste === 'cerveau' && (
        <>
          <Choix id="zone" nom="Zone du cerveau" valeur={m.aire ?? ''} options={[['', 'Choisir…'], ...M.ORDRE_AIRES.map((x) => [x, M.AIRES[x].nom])]} onChange={(x) => x && a.zone(x)} />
          <Choix id="activite" nom="Pendant l’imagerie, l’élève…" valeur={m.activite} options={Object.entries(M.ACTIVITES).map(([k, x]) => [k, x.nom])} onChange={a.activite} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ trajet: 'eleve-nerveux', grenouille: 'grenouille-spinale', cerveau: 'maquette-cerveau' })[m.poste],
  schemaTitre: 'Réflexe ou volonté ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 116" className="gf-schema" role="img" aria-label="Réflexe : récepteur, moelle épinière, muscle. Acte volontaire : récepteur, cerveau, moelle épinière, muscle">
        {[['Réflexe', ['récepteur', 'moelle', 'muscle'], '#e9eef5'], ['Acte volontaire', ['récepteur', 'cerveau', 'moelle', 'muscle'], '#fff3d9']].map(([nom, l, fond], j) => (
          <g key={nom} transform={`translate(0 ${2 + j * 57})`}>
            <rect x="2" width="216" height="53" rx="6" fill={fond} />
            <text x="10" y="15" fontSize="11" fontWeight="800" fill="#16203a">{nom}</text>
            {l.map((t, i) => {
              const w = 200 / l.length;
              return (
                <g key={t} transform={`translate(${10 + i * w} 22)`}>
                  <rect width={w - 12} height="22" rx="5" fill={t === 'moelle' && j === 0 ? '#ffc02e' : t === 'cerveau' ? '#ffc02e' : '#ffffff'} stroke="#8b9bb0" />
                  <text x={(w - 12) / 2} y="15" fontSize={j ? 8.6 : 10} fontWeight="700" textAnchor="middle" fill="#16203a">{t}</text>
                  {i < l.length - 1 && <path d={`M${w - 11} 11h8`} stroke={i === 0 ? '#2f8dff' : '#ff4a2b'} strokeWidth="3" />}
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <p className="gd-note">Bleu : message sensitif, vers le centre nerveux. Rouge : message moteur, vers le muscle.</p>
    </>
  ),
  libre: 'Mode libre : compare les deux situations au même instant, puis cherche les dix zones du cerveau à l’électrode.',
});
