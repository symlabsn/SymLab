'use client';
// Kit « propagation rectiligne, ombres et éclipses » (PC 4e, P7).
import dynamic from 'next/dynamic';
import { AlignCenterHorizontal, ArrowDown, ArrowUp, Circle, CircleDot, Eye, Lightbulb, MoonStar, MoveHorizontal, NotebookPen, Orbit, Redo2, RefreshCw, Spline, Square, SquareDashed, Undo2, ZoomIn } from 'lucide-react';
import { moteurOmbres } from '@/lab-engine/models/ombres/moteur';
import * as M from '@/lab-engine/models/ombres/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../ombres/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../ombres/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const suivantDans = (l, x) => l[(l.indexOf(x) + 1) % l.length];
const ECLIPSES = [['soleil', 'éclipse de Soleil'], ['lune', 'éclipse de Lune'], ['aucune', 'pas d’éclipse']];

function gestes(o) {
  const direTrous = () => {
    const { atteint } = o.r();
    return atteint === 4 ? o.dire('La lumière traverse les trois trous et arrive sur l’écran.', 'succes') : o.dire(`Le carton ${atteint} arrête la lumière.`);
  };
  const direOmbre = () => o.dire(o.m().source === 'etendue' ? (o.r().ombre > 0 ? `Ombre : ${fr(o.r().ombre, 1)} cm. Pénombre : ${fr(o.r().penombre, 1)} cm.` : `Plus d’ombre, seulement une pénombre de ${fr(o.r().penombre, 1)} cm.`) : `Ombre aux bords nets : ${fr(o.r().ombre, 1)} cm.`);
  const a = {
    poste(p) {
      if (p !== o.m().poste) o.faire((m) => ({ ...m, poste: p }));
      o.ui({ ciel: false, pres: false });
      if (p === 'milieux') o.dire('Place une plaque dans le cadre et regarde la lettre à travers.');
      else if (p === 'trous') direTrous();
      else if (p === 'ombre') direOmbre();
      else o.dire('Fais tourner la Lune autour de la Terre et cherche les éclipses.');
    },
    plaque(id) {
      o.voir('echantillons-plaques');
      const x = M.plaqueDe(id);
      o.faire((m) => M.poser(m, id));
      if (x) o.dire(`${majuscule(x.nom)} : ${fr(o.r().E, 0)} lx derrière la plaque, au lieu de ${M.E_TORCHE} lx. Que devient la lettre ?`);
    },
    plaqueSuivante: () => a.plaque(suivantDans(M.PLAQUES.map((x) => x.id), o.m().plaque)),
    retirer() {
      o.voir('support-plaque');
      if (!o.m().plaque) return o.dire('Le cadre est vide. Choisis un échantillon.');
      o.faire((m) => ({ ...m, plaque: null }));
      return o.dire('Plaque retirée.');
    },
    classer(c) {
      const x = M.plaqueDe(o.m().plaque);
      if (!x) return o.dire('Place d’abord une plaque dans le cadre.', 'attention');
      o.faire((m) => M.classer(m, x.id, c));
      return o.dire(c === x.type ? `Oui. ${x.dit}` : 'Regarde encore : est-ce que la lumière passe ? Est-ce que la lettre est nette ?', c === x.type ? 'succes' : 'attention');
    },
    choisirCarton(i) {
      o.voir('cartons-perces');
      o.faire((m) => ({ ...m, poste: 'trous', carton: i }));
      o.dire(`Carton ${i + 1} choisi. Monte ou descends son trou.`);
    },
    toucherCarton(i) {
      if (o.m().carton !== i) return a.choisirCarton(i);
      return a.hauteur(i, o.m().trous[i] >= M.TROU_MAX ? -M.TROU_MAX : o.m().trous[i] + 1);
    },
    cartonSuivant: () => a.choisirCarton((o.m().carton + 1) % 3),
    hauteur(i, v) {
      o.voir('cartons-perces');
      o.faire((m) => ({ ...M.reglerTrou(m, i, v), poste: 'trous' }));
      direTrous();
    },
    monter: () => a.hauteur(o.m().carton, o.m().trous[o.m().carton] + 1),
    descendre: () => a.hauteur(o.m().carton, o.m().trous[o.m().carton] - 1),
    fil() {
      o.voir('fil-tendu');
      o.faire((m) => ({ ...m, poste: 'trous', fil: !m.fil }));
      if (!o.m().fil) return o.dire('Fil retiré.');
      return o.dire(o.r().atteint === 4 ? 'Le fil tendu passe par les trois trous : ils sont sur une droite.' : 'Le fil fait un coude dans les trous : ils ne sont pas alignés.', o.r().atteint === 4 ? 'succes' : 'info');
    },
    trajet(t) {
      if (!t) return;
      o.faire((m) => ({ ...m, trajet: t }));
      o.dire(t === 'droite' ? 'Oui : dans l’air, la lumière se propage en ligne droite.' : 'Tends le fil quand la lumière passe : que vois-tu ?', t === 'droite' ? 'succes' : 'attention');
    },
    source() {
      o.voir('lampe-banc');
      a.source2(o.m().source === 'etendue' ? 'ponctuelle' : 'etendue');
    },
    source2(s) {
      o.faire((m) => ({ ...m, poste: 'ombre', source: s }));
      direOmbre();
    },
    disque(d) {
      o.voir('disque-opaque');
      o.faire((m) => ({ ...m, poste: 'ombre', d: typeof d === 'number' ? d : suivantDans(M.DISQUES, m.d) }));
      direOmbre();
    },
    placer(p) {
      o.voir(p.D2 ? 'ecran-ombre' : 'disque-opaque');
      o.faire((m) => M.reglerBanc({ ...m, poste: 'ombre' }, p));
      direOmbre();
    },
    rayons: () => o.faire((m) => ({ ...m, rayons: !m.rayons })),
    noter() {
      if (o.m().poste === 'trous') {
        o.faire(M.noterTrous);
        return o.dire(o.r().atteint === 4 ? 'Noté : la lumière passe.' : 'Noté : la lumière ne passe pas.', 'succes');
      }
      o.voir('ecran-ombre');
      o.faire(M.noterOmbre);
      return o.dire(`Noté : ombre de ${fr(o.r().ombre, 1)} cm. ${o.m().notes.length} mesure(s) dans le carnet.`, 'succes');
    },
    phase(p) {
      o.voir('lune-maquette');
      o.faire((m) => ({ ...m, poste: 'eclipse', phase: ((p % 360) + 360) % 360 }));
      o.dire(`${majuscule(o.r().phase)}. Regarde où tombe l’ombre.`);
    },
    avancer: (d = 15) => a.phase(o.m().phase + d),
    orbite(x) {
      o.voir('soleil-maquette');
      o.faire((m) => ({ ...m, poste: 'eclipse', orbite: x ?? (m.orbite === 'noeud' ? 'hors' : 'noeud') }));
      o.dire(o.m().orbite === 'noeud' ? 'L’orbite coupe la ligne Soleil-Terre : les trois astres peuvent s’aligner.' : 'Quelques mois plus tard, la Lune passe au-dessus ou au-dessous de la ligne Soleil-Terre.');
    },
    ciel() {
      o.voir('terre-maquette');
      o.faire((m) => ({ ...m, poste: 'eclipse' }));
      o.ui({ ciel: !o.extra().ciel, pres: false });
      o.dire(o.extra().ciel ? 'Tu es sur la Terre et tu regardes la Lune.' : 'Retour à la vue d’ensemble.');
    },
    pres() {
      o.voir('terre-maquette');
      o.faire((m) => ({ ...m, poste: 'eclipse' }));
      o.ui({ pres: !o.extra().pres, ciel: false });
      o.dire(o.extra().pres ? 'Vue rapprochée de la Terre, côté Soleil.' : 'Retour à la vue d’ensemble.');
    },
    nommer(t) {
      o.faire((m) => M.nommer(m, t));
      const { type } = o.r();
      const pourquoi = { soleil: 'la Lune est entre le Soleil et la Terre, son ombre tombe sur la Terre', lune: 'la Terre est entre le Soleil et la Lune, la Lune entre dans son ombre', aucune: 'aucun des deux astres n’est dans l’ombre de l’autre' }[type];
      o.dire(`${t === type ? 'Oui' : 'Non'} : ${pourquoi}.`, t === type ? 'succes' : 'attention');
    },
    auMateriel(id) {
      const p = { 'echantillons-plaques': 'milieux', 'support-plaque': 'milieux', 'cartons-perces': 'trous', 'fil-tendu': 'trous', 'lampe-banc': 'ombre', 'disque-opaque': 'ombre', 'ecran-ombre': 'ombre', 'soleil-maquette': 'eclipse', 'terre-maquette': 'eclipse', 'lune-maquette': 'eclipse' }[id];
      if (p && p !== o.m().poste) a.poste(p);
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurOmbres,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, extra, a }) => {
    const x = M.plaqueDe(m.plaque);
    return [
      ['poste-milieux', 'Plaques', Square, () => a.poste('milieux'), m.poste === 'milieux'],
      ['poste-trous', 'Cartons percés', CircleDot, () => a.poste('trous'), m.poste === 'trous'],
      ['poste-ombre', 'Banc des ombres', SquareDashed, () => a.poste('ombre'), m.poste === 'ombre'],
      ['poste-eclipse', 'Éclipses', MoonStar, () => a.poste('eclipse'), m.poste === 'eclipse'],
      '|',
      ...{
        milieux: () => [
          ['plaque-suivante', 'Plaque suivante', RefreshCw, a.plaqueSuivante],
          ...M.MILIEUX.map(([id, nom]) => [`classe-${id}`, majuscule(nom), null, () => a.classer(id), !!x && m.classement[x.id] === id]),
        ],
        trous: () => [
          ['carton-suivant', `Carton ${m.carton + 1}, passer au suivant`, RefreshCw, a.cartonSuivant],
          ['monter', 'Monter le trou', ArrowUp, a.monter, false, m.trous[m.carton] >= M.TROU_MAX],
          ['descendre', 'Descendre le trou', ArrowDown, a.descendre, false, m.trous[m.carton] <= -M.TROU_MAX],
          ['fil', m.fil ? 'Retirer le fil' : 'Tendre le fil', Spline, a.fil, m.fil],
          ['noter', 'Noter l’essai', NotebookPen, a.noter],
        ],
        ombre: () => [
          ['source', m.source === 'etendue' ? 'Petite source' : 'Source étendue', Lightbulb, a.source, m.source === 'etendue'],
          ['disque', 'Changer de disque', Circle, () => a.disque()],
          ['disque-moins', 'Rapprocher le disque de la lampe', Undo2, () => a.placer({ D1: m.D1 - 10 }), false, m.D1 <= M.D1_MIN],
          ['disque-plus', 'Éloigner le disque de la lampe', Redo2, () => a.placer({ D1: m.D1 + 10 }), false, m.D1 >= m.D2 - M.ECART_MIN],
          ['ecran-moins', 'Rapprocher l’écran', MoveHorizontal, () => a.placer({ D2: m.D2 - 10 }), false, m.D2 <= M.D2_MIN],
          ['ecran-plus', 'Éloigner l’écran', MoveHorizontal, () => a.placer({ D2: m.D2 + 10 }), false, m.D2 >= M.D2_MAX],
          ['rayons', 'Rayons', AlignCenterHorizontal, a.rayons, m.rayons],
          ['noter', 'Noter la mesure', NotebookPen, a.noter],
        ],
        eclipse: () => [
          ['lune-recule', 'Reculer la Lune', Undo2, () => a.avancer(-15)],
          ['lune-avance', 'Avancer la Lune', Redo2, () => a.avancer(15)],
          ['orbite', m.orbite === 'noeud' ? 'Quelques mois plus tard' : 'Revenir au mois d’alignement', Orbit, () => a.orbite(), m.orbite === 'hors'],
          ['ciel', 'Regarder depuis la Terre', Eye, a.ciel, !!extra.ciel],
          ['pres', 'Voir la Terre de près', ZoomIn, a.pres, !!extra.pres],
          ['rayons', 'Cônes d’ombre', AlignCenterHorizontal, a.rayons, m.rayons],
          '|',
          ...ECLIPSES.map(([id, nom]) => [`nommer-${id}`, majuscule(nom), null, () => a.nommer(id)]),
        ],
      }[m.poste](),
    ];
  },
  frise: ({ m, r }) => {
    const x = M.plaqueDe(m.plaque);
    if (m.poste === 'milieux') return [x ? majuscule(x.nom) : 'Cadre vide', `${fr(r.E, 0)} lx derrière la plaque`];
    if (m.poste === 'trous') return [r.atteint === 4 ? 'La lumière arrive sur l’écran' : `Lumière arrêtée par le carton ${r.atteint}`, `trous à ${m.trous.map((t) => `${t} cm`).join(', ')}`];
    if (m.poste === 'ombre') return [`Disque de ${m.d} cm à ${m.D1} cm, écran à ${m.D2} cm`, `ombre ${fr(r.ombre, 1)} cm${m.source === 'etendue' ? `, pénombre ${fr(r.penombre, 1)} cm` : ''}`];
    return [majuscule(r.phase), m.orbite === 'noeud' ? 'mois où les astres peuvent s’aligner' : 'quelques mois plus tard'];
  },
  cartes: ({ m, r }) => [
    ['classes', Square, 'Plaques bien classées', 'transparent, translucide, opaque', `${M.bienClasses(m.classement).length} sur ${M.PLAQUES.length}`],
    ['ombre', SquareDashed, 'Ombre sur l’écran', `disque de ${m.d} cm`, `${fr(r.ombre, 1)} cm`],
    ['verdicts', MoonStar, 'Situations bien nommées', 'éclipse ou pas d’éclipse', `${m.verdicts.filter((v) => v.juste).length} sur ${m.verdicts.length}`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={[['milieux', 'Plaques'], ['trous', 'Cartons percés'], ['ombre', 'Banc des ombres'], ['eclipse', 'Éclipses']]} onChange={a.poste} />
      {m.poste === 'milieux' && <Puces attribut="plaque" options={M.PLAQUES.map((x) => [x.id, x.nom])} valeur={m.plaque} onChange={a.plaque} />}
      {m.poste === 'trous' && (
        <>
          {m.trous.map((t, i) => (
            <Curseur key={i} id={`trou-${i + 1}`} nom={`Hauteur du trou, carton ${i + 1}`} valeur={t} min={-M.TROU_MAX} max={M.TROU_MAX} pas={1} texte={`${t} cm`} onChange={(v) => a.hauteur(i, v)} />
          ))}
          <Choix id="trajet" nom="Quand elle passe, la lumière suit…" valeur={m.trajet ?? ''} options={[['', '…'], ['droite', 'une ligne droite'], ['detour', 'une ligne qui contourne les cartons']]} onChange={a.trajet} />
        </>
      )}
      {m.poste === 'ombre' && (
        <>
          <Choix id="source" nom="Source" valeur={m.source} options={M.SOURCES.map(([id, nom]) => [id, nom])} onChange={a.source2} />
          <Choix id="disque" nom="Diamètre du disque" valeur={String(m.d)} options={M.DISQUES.map((d) => [String(d), `${d} cm`])} onChange={(v) => a.disque(Number(v))} />
          <Curseur id="D1" nom="Distance lampe-disque" valeur={m.D1} min={M.D1_MIN} max={m.D2 - M.ECART_MIN} pas={5} texte={`${m.D1} cm`} onChange={(D1) => a.placer({ D1 })} />
          <Curseur id="D2" nom="Distance lampe-écran" valeur={m.D2} min={M.D2_MIN} max={M.D2_MAX} pas={5} texte={`${m.D2} cm`} onChange={(D2) => a.placer({ D2 })} />
        </>
      )}
      {m.poste === 'eclipse' && (
        <>
          <Curseur id="phase" nom="Position de la Lune" valeur={m.phase} min={0} max={355} pas={5} texte={`${m.phase}°, ${M.nomPhase(m.phase)}`} onChange={a.phase} />
          <Choix id="orbite" nom="Moment de l’année" valeur={m.orbite} options={[['noeud', 'mois où l’alignement est possible'], ['hors', 'quelques mois plus tard']]} onChange={a.orbite} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ milieux: 'support-plaque', trous: 'cartons-perces', ombre: 'ecran-ombre', eclipse: 'lune-maquette' })[m.poste],
  schemaTitre: 'Ombre et pénombre',
  schema: () => (
    <>
      <svg viewBox="0 0 250 120" className="gf-schema" role="img" aria-label="Une source étendue, un disque opaque, l’ombre et la pénombre sur un écran">
        <path d="M110 44L222 34V86L110 76Z" fill="#16203a" opacity="0.55" />
        <path d="M110 44L222 4V34ZM110 76L222 116V86Z" fill="#4a6da8" opacity="0.35" />
        <rect x="10" y="42" width="8" height="36" fill="#ffc21f" stroke="#c98a12" />
        <rect x="106" y="44" width="6" height="32" fill="#1f5fae" />
        <path d="M222 2V118" stroke="#16203a" strokeWidth="4" />
        <path d="M18 42L222 38M18 78L222 82" stroke="#e08a00" strokeWidth="1.5" />
        <path d="M18 78L222 5M18 42L222 115" stroke="#2f7fd6" strokeWidth="1.5" />
        <text x="14" y="96" fontSize="10" fontWeight="800" textAnchor="middle">source</text>
        <text x="109" y="96" fontSize="10" fontWeight="800" textAnchor="middle">objet opaque</text>
        <text x="184" y="64" fontSize="10.5" fontWeight="800" textAnchor="middle" fill="#fff">ombre</text>
        <text x="200" y="26" fontSize="9" fontWeight="800" textAnchor="middle">pénombre</text>
      </svg>
      <p className="gd-note">L’ombre ne reçoit aucune lumière de la source. La pénombre en reçoit d’une partie de la source seulement. Avec une source ponctuelle, il n’y a pas de pénombre : le bord de l’ombre est net.</p>
      <p className="gd-note">Ombre d’une source ponctuelle : diamètre de l’ombre = diamètre du disque × (distance lampe-écran : distance lampe-disque).</p>
    </>
  ),
  libre: 'Mode libre : aligne les trous autrement, change les distances et cherche toutes les éclipses possibles.',
});
