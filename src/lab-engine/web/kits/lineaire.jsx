'use client';
// Kit « application linéaire » (Maths 4e, A5).
import dynamic from 'next/dynamic';
import { Check, Fuel, MapPin, Minus, Plus, Sigma, Slash, Target, TrendingUp } from 'lucide-react';
import { moteurLineaire, nombre } from '@/lab-engine/models/lineaire/moteur';
import * as M from '@/lab-engine/models/lineaire/modele';
import { fraction, reduire } from '@/lab-engine/models/rationnels/fraction';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../lineaire/Vue2D';
import { Choix, SaisieFraction, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../lineaire/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const AIDE = { coef: 'Divise y par x pour un point noté : le quotient est le même pour tous.', image: 'L’image de x s’obtient en multipliant x par le coefficient.', antecedent: 'Cherche x tel que a × x donne ce nombre : on divise par le coefficient.' };

function gestes(o) {
  const appareil = () => o.voir(o.r().poste.appareil === 'pompe' ? 'pompe-volume' : 'treuil-puits');
  const a = {
    pas(n) {
      appareil();
      o.faire((m) => M.regler(m, m.x + n));
      const p = o.r().poste;
      o.dire(`${fr(o.m().x)} ${p.ux} : ${nombre(o.r().y)} ${p.uy}.`);
    },
    regler: (x) => o.faire((m) => M.regler(m, x)),
    noter() {
      o.voir('tableau-graphique');
      const s = M.noter(o.m());
      if (!s) return o.dire('Ce point est déjà sur le tableau.', 'attention');
      o.faire(s);
      const p = s.points.at(-1);
      return o.dire(`Point (${nombre(p.x)} ; ${nombre(p.y)}) noté : f(${nombre(p.x)}) = ${nombre(p.y)}.`, 'succes');
    },
    additionner() {
      const s = M.additionner(o.m());
      if (!s) return o.dire('Il faut deux points notés, et une somme qui tient sur le tableau et n’y est pas déjà.', 'attention');
      const [u, v] = o.m().points.slice(-2);
      o.faire(s);
      const w = s.points.at(-1);
      return o.dire(`f(${nombre(u.x)}) + f(${nombre(v.x)}) = ${nombre(u.y).replace(/^−(.*)$/, '(−$1)')} + ${nombre(v.y).replace(/^−(.*)$/, '(−$1)')} = ${nombre(w.y)} : c’est f(${nombre(w.x)}).`, 'succes');
    },
    tracer: (y) => o.faire((m) => M.tracer(m, y)),
    incliner(n) {
      o.voir('cordon-droite');
      o.faire((m) => M.tracer(m, ((m.trace ?? 0) + n * o.r().poste.pasA) * o.r().poste.poignee));
    },
    verifier() {
      o.voir('cordon-droite');
      if (o.m().trace === null) return o.dire('Fais d’abord glisser la poignée du cordon.', 'attention');
      o.faire(M.verifierTrace);
      return o.dire(o.m().traceJuste ? `Le cordon passe par O et par tous les points : c’est la droite de f(x) = ${nombre(o.r().poste.a)}x.` : 'Le cordon doit passer par l’origine et par les points notés.', o.m().traceJuste ? 'succes' : 'attention');
    },
    repondre(quoi, n, d) {
      const v = fraction(n, d);
      if (!v) return o.dire('Écris un nombre entier ou une fraction.', 'attention'), false;
      o.faire((m) => M.repondre(m, quoi, reduire(v)));
      const ok = o.m()[quoi].juste;
      const p = o.r().poste;
      o.dire(ok ? { coef: `Juste : f(x) = ${nombre(p.a)}x.`, image: `Juste : f(${p.image}) = ${nombre(M.imageDe(p))} ${p.uy}.`, antecedent: `Juste : l’antécédent de ${nombre(p.antecedent)} est ${nombre(M.antecedentDe(p))} ${p.ux}.` }[quoi] : AIDE[quoi], ok ? 'succes' : 'attention');
      return ok;
    },
    poste: (id) => o.faire((m) => M.changerPoste(m, id)),
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurLineaire,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ r, a }) => [
    ['moins', r.poste.appareil === 'pompe' ? '1 L de moins' : '1 tour de moins', Minus, () => a.pas(-1)],
    ['plus', r.poste.appareil === 'pompe' ? '1 L de plus' : '1 tour de plus', Plus, () => a.pas(1)],
    '|',
    ['noter', 'Noter le point', MapPin, a.noter],
    ['additionner', 'Additionner 2 points', Sigma, a.additionner],
    '|',
    ['pente-moins', 'Baisser le cordon', Slash, () => a.incliner(-1)],
    ['pente-plus', 'Monter le cordon', TrendingUp, () => a.incliner(1)],
    ['verifier', 'Vérifier la droite', Check, a.verifier],
  ],
  frise: ({ m, r }) => [`${r.poste.nom} : ${fr(m.x)} ${r.poste.ux}, ${nombre(r.y)} ${r.poste.uy}`, m.coef?.juste ? r.formule : 'note des points, puis cherche le coefficient a'],
  cartes: ({ m, r }) => [
    ['x', Fuel, r.poste.nomX, 'le nombre de départ x', `${fr(m.x)} ${r.poste.ux}`],
    ['y', Target, r.poste.nomY, 'son image f(x)', `${nombre(r.y)} ${r.poste.uy}`],
    ['quotient', Sigma, 'y ÷ x', 'pour les points notés', r.quotients.filter(Boolean).slice(-3).map(nombre).join(' ; ') || '—'],
    ['trace', TrendingUp, 'Coefficient du cordon', 'lu sur le tableau', m.trace === null ? '—' : `${fr(m.trace, 3)}${m.traceJuste ? ' ✓' : ''}`],
  ],
  reglages: ({ m, r, a }) => {
    const p = r.poste;
    return (
      <>
        <Choix id="poste" nom="Appareil" valeur={m.poste} options={M.POSTES.map((o) => [o.id, o.nom])} onChange={a.poste} />
        <label className="gf-angle-cible">
          <span>{`x en ${p.ux}`}</span>
          <input type="range" min="0" max={p.xMax} step={p.xPas} value={m.x} data-reglage="x" onChange={(e) => a.regler(Number(e.target.value))} />
        </label>
        <SaisieFraction key={`c${m.poste}`} id="coef" nom="Coefficient a =" bouton="Vérifier" geste="coef" onValide={(n, d) => a.repondre('coef', n, d)} />
        <SaisieFraction key={`i${m.poste}`} id="image" nom={p.questionImage} unite={p.uy} bouton="Vérifier" geste="image" onValide={(n, d) => a.repondre('image', n, d)} />
        <SaisieFraction key={`t${m.poste}`} id="antecedent" nom={p.questionAntecedent} unite={p.ux} bouton="Vérifier" geste="antecedent" onValide={(n, d) => a.repondre('antecedent', n, d)} />
        {m.points.length > 0 && (
          <table className="gd-tableau">
            <tbody>
              <tr>
                <th>x</th>
                {m.points.map((o, i) => (
                  <td key={i}>{nombre(o.x)}</td>
                ))}
              </tr>
              <tr>
                <th>f(x)</th>
                {m.points.map((o, i) => (
                  <td key={i}>{nombre(o.y)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        )}
      </>
    );
  },
  objet: (m) => (M.posteDe(m.poste).appareil === 'pompe' ? 'pompe-volume' : 'treuil-puits'),
  schemaTitre: 'Application linéaire',
  schema: () => (
    <>
      <svg viewBox="0 0 220 104" className="gf-schema" role="img" aria-label="De x à a fois x, et retour en divisant par a">
        <rect x="12" y="36" width="56" height="30" rx="6" fill="#e8f0fb" stroke="#1553c1" />
        <text x="40" y="56" textAnchor="middle" fontSize="14" fontWeight="700">x</text>
        <rect x="150" y="36" width="62" height="30" rx="6" fill="#e6f5ea" stroke="#1f9d4d" />
        <text x="181" y="56" textAnchor="middle" fontSize="13" fontWeight="700">a × x</text>
        <path d="M68 42 Q108 14 148 40" fill="none" stroke="#1553c1" strokeWidth="2" markerEnd="url(#fl-lin)" />
        <text x="108" y="18" textAnchor="middle" fontSize="10">× a : image</text>
        <path d="M150 62 Q108 90 70 64" fill="none" stroke="#c0392b" strokeWidth="2" markerEnd="url(#fl-lin)" />
        <text x="108" y="94" textAnchor="middle" fontSize="10">÷ a : antécédent</text>
        <defs>
          <marker id="fl-lin" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0L8 4L0 8z" fill="#24324a" />
          </marker>
        </defs>
      </svg>
      <p className="gd-note">La représentation graphique de x ↦ ax est une droite qui passe par l’origine. Si a est positif, elle monte ; si a est négatif, elle descend.</p>
    </>
  ),
  libre: 'Mode libre : change d’appareil, note des points et règle le cordon.',
});
