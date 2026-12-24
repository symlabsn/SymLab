'use client';
// Immunité (SVT 3e, L7) : transfert de sérum entre souris ; premier et deuxième contact avec un antigène.
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';
import { DUREE_COURBE, anticorps } from '@/lab-engine/models/immunite/modele';

const BLEU = '#1f62d6'; const ORANGE = '#d8691c';
/** Souris de profil, en bonne santé ou malade (prostrée, œil mi-clos, poil terne). */
function Souris({ x, y, malade }) {
  const robe = malade ? '#dcd8d2' : '#ffffff';
  return (
    <g transform={`translate(${x} ${y})`} stroke="#5b5f6e" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d={malade ? 'M-50 26C-74 32 -92 30 -98 22' : 'M-48 18C-76 12 -88 -8 -104 -12'} fill="none" stroke="#e2a3a0" strokeWidth="4" />
      <path d={malade ? 'M-50 30C-60 6 -34 -26 0 -22C22 -20 34 -8 50 6C60 14 62 22 56 26C44 32 20 32 0 32H-40Z' : 'M-50 26C-62 -4 -34 -30 2 -26C22 -30 40 -26 56 -10C66 0 66 6 58 9C44 14 34 20 24 30H-36Z'} fill={robe} />
      <g transform={malade ? 'translate(20 -4)' : 'translate(24 -26)'}>
        <ellipse cx="0" cy="-6" rx="11" ry="13" fill={robe} transform={malade ? 'rotate(-48)' : 'rotate(8)'} /><ellipse cx="0" cy="-6" rx="7" ry="9" fill="#f3b9b4" stroke="none" transform={malade ? 'rotate(-48)' : 'rotate(8)'} />
      </g>
      {malade ? <path d="M36 8Q40 11 44 8" fill="none" strokeWidth="2" /> : <><circle cx="43" cy="-9" r="3.4" fill="#c22f38" stroke="none" /><circle cx="44.2" cy="-10.2" r="1" fill="#fff" stroke="none" /></>}
      <circle cx={malade ? 59 : 62} cy={malade ? 18 : 2} r="2.6" fill="#ec8f8c" stroke="none" />
      <path d={malade ? 'M54 19L70 14M54 21L71 21' : 'M57 3L74 -3M57 5L75 6'} strokeWidth=".9" fill="none" />
      <path d={malade ? 'M-22 32H-6M24 32H38' : 'M-30 31H-12M20 31H34'} stroke="#ec9f9b" strokeWidth="4.5" />
      {malade && <path d="M-34 -14L-38 -22M-22 -21L-25 -29M-8 -24L-10 -32" strokeWidth="1.3" />}
    </g>
  );
}
/** Anticorps en Y ; bouts pointus (anti-X) ou ronds (anti-Y). */
const Anti = ({ x, y, r = 0, e = 1, c }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${e})`} stroke={c} strokeWidth="4" strokeLinecap="round" fill="none"><path d="M0 14V0L-8 -10M0 0L8 -10" /></g>;
/** Antigène : boule portant des pointes (X) ou des boules (Y). */
function Antigene({ x, y, type, e = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a})`}>{type === 'X' ? <path d="M-3.4 -8L0 -16L3.4 -8Z" fill={BLEU} /> : <><path d="M0 -7V-12" stroke={ORANGE} strokeWidth="2.2" /><circle cy="-13.4" r="3.3" fill={ORANGE} /></>}</g>)}
      <circle r="8.5" fill="#e9e6df" stroke="#6c6f7c" strokeWidth="1.2" />
    </g>
  );
}
export function SerumProtege() {
  const [serum, setS] = useState('temoin');
  const [anti, setA] = useState('X');
  const protege = serum === anti; const c = serum === 'X' ? BLEU : ORANGE; const nom = { temoin: 'sérum d’une souris non immunisée', X: 'sérum anti-X', Y: 'sérum anti-Y' }[serum];
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Protéger une souris avec le sérum d’une autre"
      ok={protege ? 'oui' : 'non'}
      bilan={protege ? `La souris reste en bonne santé : les anticorps anti-${anti} du sérum neutralisent l’antigène ${anti}.` : serum === 'temoin' ? `La souris tombe malade : ce sérum ne contient pas d’anticorps contre ${anti}.` : `La souris tombe malade : les anticorps anti-${serum} ne reconnaissent pas l’antigène ${anti}.`}
      note="La souris n’avait jamais rencontré X ni Y. Expérience simulée : aucun animal n’est utilisé."
      dessin={
        <>
          <rect width="340" height="200" fill="#eef4fb" /><path d="M0 160H340V200H0Z" fill="#e2d3b6" />
          <rect x="10" y="26" width="52" height="66" rx="7" fill="#fff" stroke="#16203a" strokeWidth="1.4" /><rect x="20" y="14" width="32" height="13" rx="3" fill={serum === 'temoin' ? '#7d8699' : c} />
          <path d="M11 52H61V84Q61 91 54 91H18Q11 91 11 84Z" fill="#f6e3a1" />{serum !== 'temoin' && [[24, 66, 20], [44, 62, -30], [35, 80, 160]].map(([x, y, r]) => <Anti key={x} x={x} y={y} r={r} e={0.62} c={c} />)}
          <Txt x={36} y={106} p>{serum === 'temoin' ? 'témoin' : `anti-${serum}`}</Txt>
          <path d="M66 62C84 62 90 78 98 94" stroke="#16203a" strokeWidth="1.6" strokeDasharray="4 3" fill="none" /><path d="M101 101L92 94L102 90Z" fill="#16203a" />
          <Antigene x={36} y={136} type={anti} e={0.95} /><Txt x={36} y={174} p>{`antigène ${anti}`}</Txt><path d="M58 136H70" stroke="#16203a" strokeWidth="1.6" strokeDasharray="4 3" /><path d="M78 136L69 131V141Z" fill="#16203a" />
          <Souris x={176} y={128} malade={!protege} />
          <Txt x={172} y={184} c={protege ? '#1a7a3c' : '#b3261e'}>{protege ? 'en bonne santé' : 'malade'}</Txt>
          <circle cx="284" cy="78" r="50" fill="#fdeeea" stroke="#16203a" strokeWidth="1.8" /><path d="M200 112L240 94" stroke="#16203a" strokeWidth="1.2" /><Txt x={284} y={146} p>dans son sang</Txt>
          {protege ? (
            <>{[[266, 62], [300, 66], [282, 96]].map(([x, y]) => <Antigene key={x} x={x} y={y} type={anti} e={0.8} />)}<Anti x={284} y={56} r={180} e={0.8} c={c} /><Anti x={299} y={88} r={115} e={0.8} c={c} /><Anti x={264} y={86} r={-115} e={0.8} c={c} /></>
          ) : (
            <>{[[262, 56], [302, 52], [314, 86], [283, 104], [252, 92]].map(([x, y]) => <Antigene key={x} x={x} y={y} type={anti} e={0.72} />)}{serum !== 'temoin' && [[283, 74, 25], [268, 78, 200], [298, 76, -60]].map(([x, y, r]) => <Anti key={x} x={x} y={y} r={r} e={0.6} c={c} />)}</>
          )}
        </>
      }
    >
      <Puces nom="Sérum injecté" options={[['temoin', 'Sérum témoin'], ['X', 'Sérum anti-X'], ['Y', 'Sérum anti-Y']]} v={serum} onChange={setS} />
      <Puces nom="Antigène rencontré" options={[['X', 'Antigène X'], ['Y', 'Antigène Y']]} v={anti} onChange={setA} />
      <p className="svt-note">Sérum choisi : {nom}.</p>
    </Cadre>
  );
}
export function DeuxInjections() {
  const [jour, setJ] = useState(28);
  const [rappel, setR] = useState('X');
  const X = (j) => 40 + (j / DUREE_COURBE) * 286; const Y = (v) => 166 - (v / 130) * 138;
  const pts = Array.from({ length: DUREE_COURBE * 2 + 1 }, (_, i) => { const j = i / 2; return [j, anticorps(j, jour, rappel)]; });
  const trait = (k) => `M${pts.map(([j, t]) => `${X(j).toFixed(1)} ${Y(t[k]).toFixed(1)}`).join('L')}`;
  const apres = pts.filter(([j]) => j >= jour); const maxi = Math.max(...apres.map(([, t]) => t[rappel === 'X' ? 'x' : 'y']));
  const fois = maxi / 12;
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Taux d’anticorps après deux injections"
      ok={rappel === 'X' && fois > 5 ? 'oui' : 'non'}
      bilan={rappel === 'Y' ? `Y n’avait jamais été rencontré : réponse primaire, lente, de ${f(maxi, 0)} UA au plus.` : fois > 5 ? `Deuxième contact avec X : jusqu’à ${f(maxi, 0)} UA, ${f(fois, 0)} fois plus que la première fois. C’est la réponse secondaire.` : `Deuxième injection trop tôt : ${f(maxi, 0)} UA au plus. La mémoire n’a pas eu le temps de se former.`}
      note="Première injection de X au jour 0. Taux en unités arbitraires (UA), valeurs simplifiées."
      dessin={
        <>
          <rect width="340" height="200" fill="#f7f9fd" />
          {[0, 40, 80, 120].map((v) => <g key={v}><path d={`M40 ${Y(v)}H326`} stroke="#d3dae6" strokeWidth=".8" /><text x="36" y={Y(v) + 3} fontSize="9" textAnchor="end" fill="#16203a">{v}</text></g>)}
          {[0, 15, 30, 45, 60, 75, 90].map((v) => <text key={v} x={X(v)} y="178" fontSize="9" textAnchor="middle" fill="#16203a">{v}</text>)}
          <Txt x={183} y={193} p>jours</Txt><text x="8" y="14" fontSize="9.5" fontWeight="700" fill="#16203a">anticorps (UA)</text>
          <path d={`M${X(0)} 26V166`} stroke={BLEU} strokeWidth="1.4" strokeDasharray="4 3" /><path d={`M${X(jour)} 26V166`} stroke={rappel === 'X' ? BLEU : ORANGE} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x={X(0) + 3} y="34" fontSize="10" fontWeight="800" fill={BLEU}>X</text><text x={X(jour) + 3} y="34" fontSize="10" fontWeight="800" fill={rappel === 'X' ? BLEU : ORANGE}>{rappel}</text>
          <path d={trait('x')} fill="none" stroke={BLEU} strokeWidth="2.6" />{rappel === 'Y' && <path d={trait('y')} fill="none" stroke={ORANGE} strokeWidth="2.6" />}
          <g fontSize="9.5" fontWeight="700"><circle cx="246" cy="12" r="4" fill={BLEU} /><text x="253" y="15" fill="#16203a">anti-X</text>{rappel === 'Y' && <><circle cx="292" cy="12" r="4" fill={ORANGE} /><text x="299" y="15" fill="#16203a">anti-Y</text></>}</g>
        </>
      }
    >
      <Glissiere nom="Jour de la deuxième injection" texte={`${jour}`} v={jour} min={7} max={50} pas={1} onChange={setJ} />
      <Puces nom="Antigène de la deuxième injection" options={[['X', 'encore X'], ['Y', 'Y, nouveau']]} v={rappel} onChange={setR} />
    </Cadre>
  );
}
