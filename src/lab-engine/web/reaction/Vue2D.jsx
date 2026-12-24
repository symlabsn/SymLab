'use client';
// Vue 2D : bouteille et balance, coupelle et barres de masse, atomes de l'équation, air de la chambre.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { EQS, MODELES, O2_SEUIL, PINCEE, STYLE, ecrire, nomAir } from '@/lab-engine/models/reaction/modele';
import { alea } from '../svt3d/bruit';
import { useTic } from '../paillasse/horloge';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
function Bouteille({ m, r }) {
  const x = alea(7);
  const bulles = m.melange && m.xb < 1;
  return (
    <>
      <path d="M3.4 8.1V4.6q0-0.9 0.75-1.5V2.4H5.05V3.1q0.75 0.6 0.75 1.5V8.1Z" fill="#eef7fc" stroke="#16203a" strokeWidth="0.08" />
      <rect x="3.45" y="6.9" width="2.3" height="1.16" fill="#f3e9b2" />
      {bulles && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={3.6 + x() * 2} cy={6.3 + x() * 1.6} r={0.05 + x() * 0.08} fill="#fff" stroke="#6b7f96" strokeWidth="0.02" />)}
      {r.gaz - m.perdu > 0.02 && Array.from({ length: 34 }, (_, i) => <circle key={i} cx={3.6 + x() * 2} cy={3.9 + x() * 2.8} r="0.055" fill="#5b6570" />)}
      <rect x={m.bouchon ? 4.05 : 6.35} y={m.bouchon ? 2.02 : 7.75} width="1.1" height="0.4" rx="0.08" fill="#1553c1" />
      {!m.melange && <><path d="M6.2 8.1l0.9-0.55 0.9 0.55z" fill="#fff" stroke="#6b7f96" strokeWidth="0.04" /><T x={7.1} y={7.35} t={0.36}>{`${fr(m.pincees * PINCEE, 1)} g`}</T></>}
      <rect x="2.6" y="8.1" width="5.8" height="0.2" fill="#8b96a5" />
      <rect x="2.3" y="8.3" width="6.4" height="1.05" rx="0.12" fill="#e6ebf1" stroke="#16203a" strokeWidth="0.05" />
      <rect x="3.7" y="8.42" width="3.6" height="0.8" fill="#c6d8b0" />
      <T x={5.5} y={9.02} t={0.6} g={800}>{`${fr(r.masse, 2)} g`}</T>
      <path d="M9.3 4.4V7.7a0.4 0.4 0 0 0 0.8 0V4.4" fill={m.trouble ? '#ffffff' : '#dceff8'} stroke="#16203a" strokeWidth="0.06" />
      {m.trouble && <path d="M4.6 2.4C5 0.8 9.7 0.8 9.7 6.8" fill="none" stroke="#c98a12" strokeWidth="0.1" />}
      <T x={8.9} y={8.75} t={0.36} a="start">{m.trouble ? 'laiteuse' : 'eau de chaux'}</T>
      <T x={0.5} y={10.4} a="start" g={800}>{!m.melange ? 'Avant la réaction' : bulles ? 'Des bulles de gaz se forment' : 'Après la réaction'}</T>
      <T x={0.5} y={11.2} a="start">{`Gaz formé : ${fr(r.gaz, 2)} g ; sorti : ${fr(m.perdu, 2)} g`}</T>
    </>
  );
}
function Fer({ m, r }) {
  const lignes = [['fer', m.fe, r.mFe, '#8b9096'], ['soufre', m.s, r.mS, '#f0cf2e'], ['sulfure de fer', 0, r.mFeS, '#2f2a2b']];
  const K = Math.min(0.24, 5.6 / Math.max(1, m.fe + m.s));
  return (
    <>
      <T x={3} y={1.5} g={800}>avant</T>
      <T x={7.6} y={1.5} g={800}>{m.xf >= 1 ? 'après' : m.xf > 0 ? 'pendant' : 'maintenant'}</T>
      {[1, 2].map((c) => {
        let y = 8.2;
        return lignes.map((l) => {
          const v = l[c];
          const h = v * K;
          y -= h;
          return v > 0.005 ? (
            <g key={`${c}${l[0]}`}>
              <rect x={c === 1 ? 2 : 6.6} y={y} width="2" height={h} fill={l[3]} stroke="#16203a" strokeWidth="0.03" />
              {h > 0.3 && <T x={c === 1 ? 4.15 : 8.75} y={y + h / 2 + 0.13} a="start" t={0.38}>{`${l[0]} ${fr(v, 1)} g`}</T>}
            </g>
          ) : null;
        });
      })}
      <path d="M1.4 8.2H10.4" stroke="#16203a" strokeWidth="0.08" />
      {m.chauffe && m.xf < 1 && <path d="M5.4 7.9q-0.5-0.9 0.05-1.7q0.6 0.8 0.15 1.7z" fill="#ff7a2a" />}
      <T x={3} y={8.85}>{`${m.fe + m.s} g`}</T>
      <T x={7.6} y={8.85}>{`${fr(r.total, 1)} g`}</T>
      <T x={0.5} y={10.1} a="start" g={800}>La masse totale ne change pas.</T>
      <T x={0.5} y={10.8} a="start">{m.aimant ? (r.mFe > 0.01 ? 'Aimant : le fer est attiré.' : 'Aimant : rien n’est attiré.') : 'Aimant : pas encore essayé.'}</T>
      <T x={0.5} y={11.5} a="start">7 g de fer pour 4 g de soufre</T>
    </>
  );
}
function Cote({ formules, coefs, x0 }) {
  return formules.map((f, i) => {
    const n = coefs[i];
    const k = Math.min(0.26, 0.86 / n);
    const y0 = formules.length === 1 ? 3.7 : 2.6 + i * 2.1;
    return (
      <g key={f}>
        {Array.from({ length: n }, (_, j) => MODELES[f].map(([e, px, py, pz], q) => <circle key={`${j}-${q}`} cx={x0 + (j - (n - 1) / 2) * Math.min(1.45, 4.5 / n) + (px + pz * 0.25) * k} cy={y0 - (py - pz * 0.2) * k} r={STYLE[e].r * 1.15 * k} fill={STYLE[e].c} stroke="#16203a" strokeWidth="0.03" />))}
        <T x={x0} y={y0 + 1.02} g={800}>{`${n > 1 ? `${n} ` : ''}${ecrire(f)}`}</T>
      </g>
    );
  });
}
function Atomes({ m, r }) {
  const e = EQS[m.eq];
  const n = e.reactifs.length;
  return (
    <>
      <T x={5.6} y={1.2} t={0.46} g={800}>{e.nom}</T>
      <Cote formules={e.reactifs} coefs={m.coefs.slice(0, n)} x0={2.7} />
      <path d="M5 3.7H6.2M5.85 3.4L6.25 3.7L5.85 4" fill="none" stroke="#1553c1" strokeWidth="0.12" />
      <Cote formules={e.produits} coefs={m.coefs.slice(n)} x0={8.7} />
      <T x={5.6} y={7} t={0.6} g={800} c={r.bilan.equilibree ? '#1a7f45' : '#16203a'}>{r.equation}</T>
      {r.bilan.elements.map((x, i) => (
        <g key={x.element}>
          <circle cx={1} cy={7.95 + i * 0.72} r="0.2" fill={STYLE[x.element].c} stroke="#16203a" strokeWidth="0.03" />
          <T x={1.45} y={8.1 + i * 0.72} a="start" c={x.gauche === x.droite ? '#1a7f45' : '#b3541e'} g={700}>{`${x.element} : ${x.gauche} à gauche, ${x.droite} à droite ${x.gauche === x.droite ? '✓' : ''}`}</T>
        </g>
      ))}
      <T x={0.5} y={11.2} a="start">{r.bilan.equilibree ? `${fr(r.bilan.masseReactifs, 1)} g de chaque côté` : 'Change les coefficients.'}</T>
    </>
  );
}
function Fourneau({ m, r }) {
  const x = alea(3);
  const nCO = Math.round(m.co * 0.4);
  const H = (v) => ((v - 14) / 7) * 5;
  return (
    <>
      <path d="M0.8 8.6V2.6L4.2 1.1L7.6 2.6V8.6Z" fill="#fbf3e2" stroke="#16203a" strokeWidth="0.09" />
      <rect x="5.4" y="3.6" width="1.4" height="1.5" fill={m.fenetre ? '#a9dcfb' : '#7a5230'} stroke="#16203a" strokeWidth="0.06" />
      <path d="M2.8 7.2H4.6L4.2 8L4.5 8.6H2.9L3.2 8Z" fill="#6e6a66" stroke="#16203a" strokeWidth="0.05" />
      <ellipse cx="3.7" cy="7.15" rx="0.8" ry="0.22" fill={m.allume ? '#ff5a1a' : '#2a2627'} />
      {Array.from({ length: nCO }, (_, i) => { const [a, b] = [1.2 + x() * 5.9, 3 + x() * 3.8]; return <g key={i}><circle cx={a} cy={b} r="0.1" fill="#2f3338" /><circle cx={a + 0.16} cy={b} r="0.1" fill="#d92e2a" /></g>; })}
      <T x={9.3} y={2.1} t={0.38} g={800}>O₂ de l’air</T>
      <rect x="8.8" y="2.5" width="1" height="5" fill="#fff" stroke="#16203a" strokeWidth="0.06" />
      <rect x="8.83" y={7.5 - H(m.o2)} width="0.94" height={H(m.o2)} fill={m.o2 < O2_SEUIL ? '#e8542a' : '#3f7fd0'} />
      <path d={`M8.6 ${7.5 - H(O2_SEUIL)}H10`} stroke="#16203a" strokeWidth="0.06" strokeDasharray="0.14 0.1" />
      <T x={9.3} y={8.1} g={800}>{`${fr(m.o2, 1)} %`}</T>
      <T x={0.5} y={9.9} a="start" g={800}>{`${m.allume ? `${fr(m.t, 0)} min` : 'Éteint'}, fenêtre ${m.fenetre ? 'ouverte' : 'fermée'}`}</T>
      <T x={0.5} y={10.65} a="start" g={800} c={{ aucun: m.allume && !m.fenetre ? '#8a6d10' : '#1a7f45', present: '#b3541e', mortel: '#b3201a' }[r.danger]}>{r.danger === 'mortel' ? 'Danger de mort : ouvre et sors' : nomAir(m)[0].toUpperCase() + nomAir(m).slice(1)}</T>
      <T x={0.5} y={11.4} a="start" t={0.38}>{r.incomplete ? 'Combustion incomplète : CO' : 'Combustion complète : CO₂'}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  useTic(r.marche, (dt) => actions.passer(dt));
  const V = { bouteille: Bouteille, fer: Fer, atomes: Atomes, fourneau: Fourneau }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ bouteille: 'Bouteille sur la balance', fer: 'Masses avant et après la réaction', atomes: 'Atomes des réactifs et des produits', fourneau: 'Chambre et composition de l’air' }[m.poste]}>
        <V m={m} r={r} />
      </svg>
    </div>
  );
}
