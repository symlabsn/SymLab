'use client';
// Kit « Le cercle de pierres » (Maths 3e, G6).
import dynamic from 'next/dynamic';
import { Circle, Crosshair, Lightbulb, LightbulbOff, NotebookPen, Ruler, Shovel, Undo2 } from 'lucide-react';
import { ecrire, equation, metres, moteurFouille } from '@/lab-engine/models/fouilles/moteur';
import * as M from '@/lab-engine/models/fouilles/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../fouilles/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../fouilles/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const MODES = [['fouille', 'Fouiller'], ['mesure', 'Calculer sur les pierres'], ['laser', 'Tracer au laser'], ['cercle', 'Retrouver le cercle']];
const PIERRES = Object.keys(M.PIERRES).map((n) => [n, n]);
const AIDES = {
  vecteur: 'Calcule arrivée moins départ, pour x puis pour y.',
  distance: 'Racine carrée de x² + y², avec les coordonnées du vecteur ; arrondis au centième.',
  milieu: 'Fais la moyenne des abscisses, puis celle des ordonnées.',
  produit: 'Multiplie les abscisses, multiplie les ordonnées, puis ajoute les deux produits.',
};

function gestes(o) {
  return {
    mode: (v) => o.faire((m) => M.changerMode(m, v)),
    placer: (x, y) => o.faire((m) => M.deplacer(m, [x, y])),
    fouiller() {
      const avant = o.m();
      const n = M.trouves(avant).length;
      o.faire(M.fouiller);
      const m = o.m();
      if (m.trous.length === avant.trous.length) return o.dire(m.trous.length >= 12 ? 'Douze carrés sont ouverts : rebouche avant de continuer.' : 'Ce carré est déjà ouvert.', 'attention');
      o.voir('truelle');
      const p = [m.x, m.y];
      const trouve = M.OBJETS.find((x) => M.egal(x.p, p));
      if (M.estEnfouie(p)) return o.dire('La quatrième pierre ! ABCD est un parallélogramme, et même un carré.', 'succes');
      if (M.trouves(m).length > n) return o.dire(`${trouve.nom} trouvé${['jarre', 'perles'].includes(trouve.id) ? 'e' : ''}${trouve.id === 'perles' ? 's' : ''} en ${ecrire(p)}.`, 'succes');
      o.dire('Rien ici. Vérifie tes calculs avant d’ouvrir un autre carré.', 'attention');
    },
    reboucher: () => o.faire(M.reboucher),
    paire: (de, vers) => o.faire((m) => M.choisirPaire(m, de, vers)),
    repondre(q, v) {
      if (!v.every(Number.isFinite)) return o.dire('Écris un nombre dans chaque case, par exemple 3,5 ou −2.', 'attention'), false;
      const ok = M.juste(o.m(), q, v);
      o.faire((m) => M.repondre(m, q, v));
      const m = o.m();
      o.dire(ok ? { vecteur: () => `Juste : ${m.de}${m.vers} ${ecrire(v)}.`, distance: () => `Juste : ${fr(v[0])} unités, soit ${metres(o.r().distance)} sur le terrain.`, milieu: () => `Juste : le milieu est ${ecrire(v)}.`, produit: () => 'Juste : la somme est nulle, l’angle ABC est droit.' }[q]() : `Pas encore. ${AIDES[q]}`, ok ? 'succes' : 'attention');
      return ok;
    },
    regler: (c, v) => o.faire((m) => M.regler(m, c, v)),
    trace: (i) => o.faire((m) => M.choisirTrace(m, Number(i))),
    allumer() {
      o.faire(M.allumer);
      o.voir('laser-chantier');
      const m = o.m();
      const t = M.TRACES[m.trace];
      if (M.traceJuste(m)) return o.dire(`${t.titre} : ${equation(m.a, m.b)}. La tranchée peut s’ouvrir.`, 'succes');
      o.dire(m.a === t.a ? 'La pente est bonne. Cherche b avec les coordonnées du point.' : 'Vérifie d’abord le coefficient directeur a.', 'attention');
    },
    eteindre: () => o.faire((m) => ({ ...m, allume: false })),
    tendre() {
      o.faire(M.tendre);
      o.voir('corde-piquet');
      o.dire(o.r().message, M.cercleTrouve(o.m()) ? 'succes' : 'info');
    },
  };
}

export default fabriquerKit({
  moteur: moteurFouille,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) =>
    ({
      fouille: [['fouiller', 'Fouiller ici', Shovel, a.fouiller], ['reboucher', 'Reboucher', Undo2, a.reboucher, false, !m.trous.length]],
      mesure: [],
      laser: [['allumer', 'Allumer le laser', Lightbulb, a.allumer, m.allume, m.allume], ['eteindre', 'Éteindre', LightbulbOff, a.eteindre, false, !m.allume]],
      cercle: [['tendre', 'Tendre la corde', Circle, a.tendre, m.corde, m.corde]],
    })[m.mode],
  frise: ({ m, r }) => [{ fouille: `Truelle en ${ecrire([m.x, m.y])}`, mesure: `Pierres ${m.de} et ${m.vers} : lis leurs coordonnées`, laser: M.TRACES[m.trace].consigne, cercle: `Piquet en ${ecrire([m.x, m.y])}` }[m.mode], r.message],
  cartes: ({ m, r }) => {
    if (m.mode === 'fouille') return M.OBJETS.map((ob) => [ob.id, NotebookPen, ob.nom, ob.fiche.split(' : ')[1], M.trouves(m).includes(ob) ? 'trouvé' : 'à trouver']);
    if (m.mode === 'mesure') {
      const vu = (k, t) => (m.su.includes(k) ? t : 'à calculer');
      return [['vecteur', Crosshair, `Vecteur ${m.de}${m.vers}`, 'arrivée moins départ', vu('vecteur', ecrire(r.vecteur))], ['distance', Ruler, `Distance ${m.de}${m.vers}`, '1 unité = 50 cm', vu('distance', `${fr(r.distance)} unités`)], ['milieu', Crosshair, `Milieu de [${m.de}${m.vers}]`, 'moyenne', vu('milieu', ecrire(r.milieu))]];
    }
    if (m.mode === 'laser') return [['equation', Lightbulb, 'Équation réglée', 'y = ax + b', equation(m.a, m.b)], ['pente', Ruler, 'Coefficient directeur', 'a', fr(m.a)], ['ordonnee', Crosshair, 'Ordonnée à l’origine', 'b', fr(m.b)]];
    return ['A', 'B', 'C'].map((n, i) => [`d${n}`, Ruler, `Du piquet à ${n}`, 'distance', m.corde ? `${fr(r.distances[i])} unités` : '—']);
  },
  reglages: ({ m, a }) => (
    <>
      <Choix id="mode" nom="Travail" valeur={m.mode} options={MODES} onChange={a.mode} />
      {(m.mode === 'fouille' || m.mode === 'cercle') && (
        <>
          <Curseur id="x" nom="Abscisse x" valeur={m.x} texte={`x = ${fr(m.x)}`} min={-6.5} max={6.5} pas={0.5} onChange={(v) => a.placer(v, m.y)} />
          <Curseur id="y" nom="Ordonnée y" valeur={m.y} texte={`y = ${fr(m.y)}`} min={-5.5} max={5.5} pas={0.5} onChange={(v) => a.placer(m.x, v)} />
        </>
      )}
      {m.mode === 'mesure' && (
        <>
          <Choix id="de" nom="De la pierre" valeur={m.de} options={PIERRES} onChange={(v) => a.paire(v, m.vers)} />
          <Choix id="vers" nom="À la pierre" valeur={m.vers} options={PIERRES.filter(([n]) => n !== m.de)} onChange={(v) => a.paire(m.de, v)} />
          <Saisie key={`v${m.de}${m.vers}`} champs={[['x', `Vecteur ${m.de}${m.vers} : x`, 'text'], ['y', 'y', 'text']]} bouton="Vérifier le vecteur" geste="verifier-vecteur" onValide={(v) => a.repondre('vecteur', [lire(v.x), lire(v.y)])} />
          <Saisie key={`d${m.de}${m.vers}`} champs={[['d', `Distance ${m.de}${m.vers} (unités)`, 'decimal']]} bouton="Vérifier la distance" geste="verifier-distance" onValide={(v) => a.repondre('distance', [lire(v.d)])} />
          <Saisie key={`m${m.de}${m.vers}`} champs={[['mx', 'Milieu : x', 'text'], ['my', 'y', 'text']]} bouton="Vérifier le milieu" geste="verifier-milieu" onValide={(v) => a.repondre('milieu', [lire(v.mx), lire(v.my)])} />
          <Saisie champs={[['p', 'BA et BC : xx’ + yy’ =', 'text']]} bouton="Vérifier l’angle en B" geste="verifier-angle" onValide={(v) => a.repondre('produit', [lire(v.p)])} />
        </>
      )}
      {m.mode === 'laser' && (
        <>
          <Choix id="trace" nom="Tracé" valeur={String(m.trace)} options={M.TRACES.map((t, i) => [String(i), t.titre])} onChange={a.trace} />
          <Curseur id="a" nom="Coefficient directeur a" valeur={m.a} texte={`a = ${fr(m.a)}`} min={-3} max={3} pas={0.25} onChange={(v) => a.regler('a', v)} />
          <Curseur id="b" nom="Ordonnée à l’origine b" valeur={m.b} texte={`b = ${fr(m.b)}`} min={-5} max={5} pas={0.5} onChange={(v) => a.regler('b', v)} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ fouille: 'truelle', mesure: 'carroyage', laser: 'laser-chantier', cercle: 'corde-piquet' })[m.mode],
  schemaTitre: 'La distance, c’est Pythagore',
  schema: () => (
    <>
      <svg viewBox="0 0 220 118" className="gf-schema" role="img" aria-label="Le vecteur AB, ses coordonnées et la distance AB">
        <path d="M14 104H210M26 112V8" stroke="#8a97ab" strokeWidth="1.5" />
        <path d="M52 86H164" stroke="#c0271c" strokeWidth="3" />
        <path d="M164 86V26" stroke="#1553c1" strokeWidth="3" />
        <path d="M52 86L164 26" stroke="#1f9a55" strokeWidth="3" />
        <path d="M156 86V78H164" fill="none" stroke="#5b6b7f" strokeWidth="1.5" />
        <g fontSize="12" fontWeight="700">
          <text x="38" y="90" fill="#0a2257">A</text>
          <text x="169" y="26" fill="#0a2257">B</text>
          <text x="108" y="100" textAnchor="middle" fill="#c0271c">x</text>
          <text x="172" y="62" fill="#1553c1">y</text>
          <text x="98" y="48" textAnchor="middle" fill="#1f9a55">AB</text>
        </g>
      </svg>
      <p className="gd-note">AB² = x² + y², où x et y sont les coordonnées du vecteur AB.</p>
    </>
  ),
  libre: 'Mode libre : trace d’autres droites ou cherche d’autres points du cercle.',
});
