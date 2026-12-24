'use client';
// Kit « réflexion et réfraction » (PC 4e, P8).
import dynamic from 'next/dynamic';
import { ArrowDownToLine, ArrowUpFromLine, Box, CircleGauge, Droplets, Eye, FlipHorizontal2, Flame, MoveHorizontal, NotebookPen, RotateCcw, RotateCw, Scissors, Waves } from 'lucide-react';
import { moteurReflexion, texteR } from '@/lab-engine/models/reflexion/moteur';
import * as M from '@/lab-engine/models/reflexion/modele';
import Vue2D from '../reflexion/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../reflexion/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const LOIS = [['egal', 'l’angle de réflexion est égal à l’angle d’incidence'], ['double', 'l’angle de réflexion est le double'], ['droit', 'les deux angles font toujours 90° ensemble']];
const borne = (v, a, b) => Math.max(a, Math.min(b, v));

function gestes(o) {
  const disque = () => o.m().poste === 'miroir' || o.m().poste === 'bloc';
  const direAngle = () => {
    const [m, r] = [o.m(), o.r()];
    if (m.poste === 'miroir') return o.dire(`Incidence ${m.i}° : lis l’angle de réflexion sur le disque.`);
    if (r.refrac === null) return o.dire(`Incidence ${m.i}° : plus aucune lumière ne sort. C’est la réflexion totale.`, 'succes');
    return o.dire(`Incidence ${m.i}°, réfraction ${texteR(r.refrac)}.${m.i === 0 ? ' Sur la normale, le rayon n’est pas dévié.' : r.refrac < m.i ? ' Le rayon se rapproche de la normale.' : ' Le rayon s’écarte de la normale.'}`);
  };
  const direImage = () => o.dire(o.m().glace === 'miroir' ? 'Un vrai miroir : on ne voit plus la bougie témoin, cachée derrière.' : o.r().coincide ? 'La bougie éteinte semble allumée : l’image est exactement sur elle.' : 'La flamme reflétée n’est pas sur la bougie éteinte. Déplace la bougie témoin.', o.r().coincide && o.m().glace === 'vitre' ? 'succes' : 'info');
  const a = {
    poste(p) {
      o.faire((m) => ({ ...m, poste: p }));
      o.ui({ oeil: false });
      if (disque()) direAngle();
      else if (p === 'image') direImage();
      else o.dire('La pièce est cachée par le bord de la bassine. Verse de l’eau sans bouger l’œil.');
    },
    angle(i) {
      o.voir('lanterne-fente');
      o.faire((m) => ({ ...m, poste: disque() ? m.poste : 'miroir', i: borne(i, 0, M.I_MAX) }));
      direAngle();
    },
    plus: () => a.angle(o.m().i + 5),
    moins: () => a.angle(o.m().i - 5),
    toucherLanterne: () => a.angle(o.m().i >= 80 ? 0 : o.m().i + 5),
    loi(l) {
      if (!l) return;
      o.faire((m) => ({ ...m, loi: l }));
      o.dire(l === 'egal' ? 'Oui, et les deux angles se mesurent depuis la normale.' : 'Compare avec tes notes : est-ce vrai pour chacune ?', l === 'egal' ? 'succes' : 'attention');
    },
    bloc(b) {
      o.voir('demi-cylindres');
      const l = M.BLOCS.map((x) => x.id);
      o.faire((m) => ({ ...m, poste: 'bloc', bloc: typeof b === 'string' ? b : l[(l.indexOf(m.bloc) + 1) % l.length] }));
      direAngle();
    },
    sens(s) {
      o.voir('demi-cylindres');
      o.faire((m) => ({ ...m, poste: 'bloc', sens: s ?? (m.sens === 'entre' ? 'sort' : 'entre') }));
      o.dire(o.m().sens === 'entre' ? 'La lumière va de l’air vers le bloc.' : 'Bloc retourné : la lumière va du bloc vers l’air.');
    },
    mystere(b) {
      if (!b) return;
      o.faire((m) => ({ ...m, mystere: b }));
      o.dire(`Ta réponse : le bloc mystère est en ${M.blocDe(b).nom}. Enregistre pour la garder.`);
    },
    glace() {
      o.voir('vitre-bougies');
      o.faire((m) => ({ ...m, poste: 'image', glace: m.glace === 'vitre' ? 'miroir' : 'vitre' }));
      direImage();
    },
    objet(d) {
      o.voir('bougie-objet');
      o.faire((m) => ({ ...m, poste: 'image', d: borne(d, M.D_MIN, M.D_MAX) }));
      direImage();
    },
    temoin(t) {
      o.voir('bougie-temoin');
      o.faire((m) => ({ ...m, poste: 'image', t: borne(t, M.D_MIN, M.D_MAX) }));
      direImage();
    },
    eau(v) {
      o.voir('broc-eau');
      o.faire((m) => ({ ...m, poste: 'piece', eau: borne(v, 0, M.BASSINE.eauMax) }));
      o.dire(o.r().vue.visible ? `${o.m().eau} cm d’eau : la pièce apparaît, plus haut que sa vraie place.` : `${o.m().eau} cm d’eau : la lumière de la pièce est encore arrêtée par le bord.`, o.r().vue.visible ? 'succes' : 'info');
    },
    parLOeil() {
      o.voir('oeil-observateur');
      o.faire((m) => ({ ...m, poste: 'piece' }));
      o.ui({ oeil: !o.extra().oeil });
      o.dire(o.extra().oeil ? 'Tu regardes à la place de l’œil. Verse de l’eau et surveille le fond.' : 'Retour à la vue en coupe.');
    },
    coupe() {
      o.voir('bassine-piece');
      o.ui({ entiere: !o.extra().entiere, oeil: false });
      o.dire(o.extra().entiere ? 'Bassine entière : tourne autour et regarde le bâton à la surface de l’eau.' : 'Bassine vue en coupe, avec le trajet de la lumière.');
    },
    noter() {
      const p = o.m().poste;
      o.faire(M.noter);
      const m = o.m();
      if (p === 'miroir') return o.dire(`Noté : incidence ${m.i}°, réflexion ${m.i}°.`, 'succes');
      if (p === 'bloc') return o.dire(`Noté : ${m.i}°, ${texteR(o.r().refrac)}.`, 'succes');
      if (p === 'image') return o.dire(m.d === m.t ? `Noté : bougie à ${m.d} cm, image à ${m.t} cm.` : 'Noté, mais l’image n’est pas sur la bougie témoin.', m.d === m.t ? 'succes' : 'attention');
      return o.dire(`Noté : ${m.eau} cm d’eau, pièce ${o.r().vue.visible ? 'visible' : 'cachée'}.`, 'succes');
    },
    auMateriel(id) {
      const p = { 'miroir-plan': 'miroir', 'demi-cylindres': 'bloc', 'vitre-bougies': 'image', 'bougie-objet': 'image', 'bougie-temoin': 'image', 'bassine-piece': 'piece', 'broc-eau': 'piece', 'oeil-observateur': 'piece' }[id];
      if (p ? p !== o.m().poste : !disque() && (id === 'disque-gradue' || id === 'lanterne-fente')) a.poste(p ?? 'miroir');
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurReflexion,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, extra, a }) => [
    ['poste-miroir', 'Miroir et disque', CircleGauge, () => a.poste('miroir'), m.poste === 'miroir'],
    ['poste-image', 'Image d’une bougie', Flame, () => a.poste('image'), m.poste === 'image'],
    ['poste-bloc', 'Blocs transparents', Box, () => a.poste('bloc'), m.poste === 'bloc'],
    ['poste-piece', 'Pièce dans l’eau', Waves, () => a.poste('piece'), m.poste === 'piece'],
    '|',
    ...{
      miroir: () => [
        ['angle-moins', 'Diminuer l’angle', RotateCw, a.moins, false, m.i <= 0],
        ['angle-plus', 'Augmenter l’angle', RotateCcw, a.plus, false, m.i >= M.I_MAX],
      ],
      bloc: () => [
        ['angle-moins', 'Diminuer l’angle', RotateCw, a.moins, false, m.i <= 0],
        ['angle-plus', 'Augmenter l’angle', RotateCcw, a.plus, false, m.i >= M.I_MAX],
        ['bloc-suivant', 'Changer de bloc', Box, () => a.bloc()],
        ['sens', 'Retourner le bloc', FlipHorizontal2, () => a.sens(), m.sens === 'sort'],
      ],
      image: () => [
        ['objet-moins', 'Rapprocher la bougie allumée', Flame, () => a.objet(m.d - 5), false, m.d <= M.D_MIN],
        ['objet-plus', 'Éloigner la bougie allumée', Flame, () => a.objet(m.d + 5), false, m.d >= M.D_MAX],
        ['temoin-moins', 'Rapprocher le témoin', MoveHorizontal, () => a.temoin(m.t - 5), false, m.t <= M.D_MIN],
        ['temoin-plus', 'Éloigner le témoin', MoveHorizontal, () => a.temoin(m.t + 5), false, m.t >= M.D_MAX],
        ['glace', m.glace === 'vitre' ? 'Mettre un miroir' : 'Mettre une vitre', FlipHorizontal2, a.glace, m.glace === 'miroir'],
      ],
      piece: () => [
        ['verser', 'Verser de l’eau', ArrowDownToLine, () => a.eau(m.eau + 2), false, m.eau >= M.BASSINE.eauMax],
        ['vider', 'Retirer de l’eau', ArrowUpFromLine, () => a.eau(m.eau - 2), false, m.eau <= 0],
        ['oeil', 'Regarder à la place de l’œil', Eye, a.parLOeil, !!extra.oeil],
        ['coupe', extra.entiere ? 'Vue en coupe' : 'Bassine entière', Scissors, a.coupe, !!extra.entiere],
      ],
    }[m.poste](),
    ['noter', 'Noter la mesure', NotebookPen, a.noter],
  ],
  frise: ({ m, r }) =>
    ({
      miroir: () => ['Miroir plan', `incidence ${m.i}°, réflexion ${m.i}°`],
      image: () => [m.glace === 'vitre' ? 'Vitre entre deux bougies' : 'Miroir', `bougie à ${m.d} cm, témoin à ${m.t} cm`],
      bloc: () => [m.sens === 'entre' ? `De l’air vers : ${M.blocDe(m.bloc).nom}` : `Vers l’air, depuis : ${M.blocDe(m.bloc).nom}`, `incidence ${m.i}°, ${r.refrac === null ? 'réflexion totale' : `réfraction ${texteR(r.refrac)}`}`],
      piece: () => [`${m.eau} cm d’eau`, r.vue.visible ? 'pièce visible' : 'pièce cachée par le bord'],
    })[m.poste](),
  cartes: ({ m, r }) => [
    ['incidence', CircleGauge, 'Angle d’incidence', 'depuis la normale', `${m.i}°`],
    m.poste === 'piece' ? ['piece', Droplets, 'Pièce', `${m.eau} cm d’eau`, r.vue.visible ? 'visible' : 'cachée'] : m.poste === 'image' ? ['image', Flame, 'Distance de l’image', 'à la vitre', `${m.d} cm`] : ['sortie', Box, m.poste === 'miroir' ? 'Angle de réflexion' : 'Angle de réfraction', 'depuis la normale', m.poste === 'miroir' ? `${m.i}°` : r.refrac === null ? 'aucun' : texteR(r.refrac)],
    ['notes', NotebookPen, 'Mesures notées', 'miroir, bougies, blocs, pièce', String(m.notesM.length + m.notesI.length + m.notesR.length + m.notesP.length)],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={[['miroir', 'Miroir et disque'], ['image', 'Image d’une bougie'], ['bloc', 'Blocs transparents'], ['piece', 'Pièce dans l’eau']]} onChange={a.poste} />
      {(m.poste === 'miroir' || m.poste === 'bloc') && <Curseur id="angle" nom="Angle d’incidence" valeur={m.i} min={0} max={M.I_MAX} pas={1} texte={`${m.i}°`} onChange={a.angle} />}
      {m.poste === 'miroir' && <Choix id="loi" nom="D’après tes mesures…" valeur={m.loi ?? ''} options={[['', '…'], ...LOIS]} onChange={a.loi} />}
      {m.poste === 'bloc' && (
        <>
          <Choix id="bloc" nom="Bloc" valeur={m.bloc} options={M.BLOCS.map((b) => [b.id, b.nom])} onChange={a.bloc} />
          <Choix id="sens" nom="Sens de la lumière" valeur={m.sens} options={[['entre', 'de l’air vers le bloc'], ['sort', 'du bloc vers l’air']]} onChange={a.sens} />
          <Choix id="mystere" nom="Le bloc mystère est en…" valeur={m.mystere ?? ''} options={[['', '…'], ...M.BLOCS.slice(0, 3).map((b) => [b.id, b.nom])]} onChange={a.mystere} />
        </>
      )}
      {m.poste === 'image' && (
        <>
          <Curseur id="objet" nom="Bougie allumée à la vitre" valeur={m.d} min={M.D_MIN} max={M.D_MAX} pas={1} texte={`${m.d} cm`} onChange={a.objet} />
          <Curseur id="temoin" nom="Bougie témoin à la vitre" valeur={m.t} min={M.D_MIN} max={M.D_MAX} pas={1} texte={`${m.t} cm`} onChange={a.temoin} />
        </>
      )}
      {m.poste === 'piece' && <Curseur id="eau" nom="Hauteur d’eau" valeur={m.eau} min={0} max={M.BASSINE.eauMax} pas={1} texte={`${m.eau} cm`} onChange={a.eau} />}
    </>
  ),
  objet: (m) => ({ miroir: 'miroir-plan', image: 'vitre-bougies', bloc: 'demi-cylindres', piece: 'bassine-piece' })[m.poste],
  schemaTitre: 'Réflexion et réfraction',
  schema: () => (
    <>
      <svg viewBox="0 0 250 130" className="gf-schema" role="img" aria-label="Rayon réfléchi sur un miroir et rayon réfracté dans l’eau">
        <path d="M10 65H115" stroke="#5b6b86" strokeWidth="4" />
        <rect x="135" y="65" width="105" height="58" fill="#9fd6f0" opacity="0.6" />
        <path d="M62 8V65M187 8V122" stroke="#5b6b86" strokeDasharray="5 4" />
        <path d="M22 18L62 65L102 18" fill="none" stroke="#d92d20" strokeWidth="3" />
        <path d="M147 18L187 65L213 118" fill="none" stroke="#d92d20" strokeWidth="3" />
        <path d="M47 47a24 24 0 0 1 15 -6" fill="none" stroke="#1553c1" strokeWidth="2.5" />
        <path d="M62 41a24 24 0 0 1 15 6" fill="none" stroke="#c2410c" strokeWidth="2.5" />
        <text x="50" y="35" fontSize="12" fontWeight="800" fill="#1553c1">i</text>
        <text x="69" y="35" fontSize="12" fontWeight="800" fill="#c2410c">r</text>
        <text x="172" y="38" fontSize="12" fontWeight="800" fill="#1553c1">i</text>
        <text x="191" y="98" fontSize="12" fontWeight="800" fill="#15803d">r</text>
        <text x="62" y="86" fontSize="10.5" fontWeight="800" textAnchor="middle">miroir : r = i</text>
        <text x="145" y="60" fontSize="10" fontWeight="800">air</text>
        <text x="143" y="116" fontSize="10" fontWeight="800">eau</text>
      </svg>
      <p className="gd-note">Tous les angles se mesurent depuis la normale, la droite perpendiculaire à la surface. En entrant dans l’eau ou dans le verre, le rayon se rapproche de la normale ; en sortant, il s’en écarte.</p>
    </>
  ),
  libre: 'Mode libre : essaie tous les angles, compare les blocs et cherche quand la lumière ne sort plus.',
});
