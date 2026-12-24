'use client';
// Système immunitaire (SVT 3e, L8) : lire une analyse de sang ; organe qui manque et greffe de moelle.
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';
import { DUREE_GREFFE, NORMES, sang } from '@/lab-engine/models/defense/modele';

const LYMPHO = '#2f6fc9'; const PHAGO = '#9a4796'; const ORANGE = '#d9701a';
/** Globule blanc coloré : gros noyau rond, ou noyau en plusieurs lobes. */
function Globule({ x, y, r = 8, phago }) {
  return <g transform={`translate(${x} ${y})`}><circle r={r} fill={phago ? '#f4dbe2' : '#c9daf6'} stroke="#7d6a9e" strokeWidth=".9" />{phago ? <g fill="#6a35a8" stroke="#6a35a8"><path d={`M${-r * 0.42} ${-r * 0.15}L0 ${-r * 0.42}L${r * 0.42} ${-r * 0.05}L${r * 0.1} ${r * 0.4}`} fill="none" strokeWidth={r * 0.16} />{[[-0.42, -0.15], [0, -0.42], [0.42, -0.05], [0.1, 0.4]].map(([a, b]) => <circle key={a} cx={a * r} cy={b * r} r={r * 0.27} stroke="none" />)}</g> : <circle r={r * 0.76} fill="#5b2f9a" />}</g>;
}
const PLACES = Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996; const q = 70 * Math.sqrt((i + 0.5) / 46); return [82 + Math.cos(a) * q, 104 + Math.sin(a) * q]; });
const CAS = { sain: [1900, 5100], angine: [2100, 13200], virus: [9800, 4200], moelle: [400, 800] };
const etat = (v, [a, b]) => (v < a ? 'bas' : v > b ? 'haut' : 'normal');
export function AnalyseSang() {
  const [[l, p], setV] = useState(CAS.sain);
  const [a, b, t] = [etat(l, NORMES.lymphocytes), etat(p, NORMES.phagocytes), etat(l + p, NORMES.total)];
  const bilan = a === 'bas' && b === 'bas' ? 'Trop peu de globules blancs : le corps se défend mal. La moelle rouge n’en fabrique peut-être plus assez.'
    : a === 'haut' && b === 'haut' ? 'Les deux familles augmentent : l’organisme lutte. Le médecin doit faire d’autres examens.'
      : b === 'haut' ? 'Trop de phagocytes : l’organisme lutte sans doute contre une bactérie.'
        : a === 'haut' ? 'Trop de lymphocytes : l’organisme lutte sans doute contre un virus.'
          : a === 'bas' ? 'Pas assez de lymphocytes : l’organisme fabrique mal ses anticorps.' : b === 'bas' ? 'Pas assez de phagocytes : les microbes sont mal éliminés.' : t === 'haut' ? 'Chaque famille est normale, mais le total est un peu élevé : on refait l’analyse plus tard.' : 'Tout est normal.';
  const vus = [...Array(Math.round(l / 500)).fill(false), ...Array(Math.round(p / 500)).fill(true)]; const ordre = vus.map((_, i) => (i * 7) % 46); const X = (v) => 178 + Math.min(1, v / 20000) * 150;
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Globules blancs d’une goutte de sang, comparés aux valeurs normales"
      ok={a === 'normal' && b === 'normal' && t === 'normal' ? 'oui' : 'non'}
      bilan={bilan}
      note="Une cellule dessinée représente 500 cellules par mm³ de sang. Bande verte : valeurs normales."
      dessin={
        <>
          <rect width="340" height="200" fill="#eef4fb" /><circle cx="82" cy="104" r="79" fill="#fbf4ef" stroke="#16203a" strokeWidth="2" />
          {vus.map((phago, i) => { const [x, y] = PLACES[ordre[i] % 46]; return <Globule key={i} x={x} y={y} phago={phago} />; })}
          <Txt x={82} y={16} p>au microscope</Txt>
          {[['lymphocytes', l, NORMES.lymphocytes, LYMPHO, a], ['phagocytes', p, NORMES.phagocytes, PHAGO, b], ['total', l + p, NORMES.total, '#16203a', t]].map(([n, v, [u, w], c, e], i) => {
            const y = 26 + i * 58;
            return <g key={n}><text x="178" y={y} fontSize="11" fontWeight="800" fill={c}>{n}</text><text x="328" y={y} fontSize="11.5" fontWeight="800" textAnchor="end" fill={e === 'normal' ? '#16203a' : '#b3261e'}>{f(v, 0)}</text><rect x="178" y={y + 7} width="150" height="15" rx="4" fill="#fff" stroke="#9fb0c8" strokeWidth=".8" /><rect x={X(u)} y={y + 7} width={X(w) - X(u)} height="15" fill="#bfe8cb" /><rect x="178" y={y + 11} width={X(v) - 178} height="7" rx="3" fill={c} /><text x={(X(u) + X(w)) / 2} y={y + 33} fontSize="8.5" textAnchor="middle" fill="#1d5320">{`${f(u, 0)} à ${f(w, 0)}`}</text></g>;
          })}
        </>
      }
    >
      <Puces nom="Exemples d’analyses" options={[['sain', 'Personne saine'], ['angine', 'Angine'], ['virus', 'Virus'], ['moelle', 'Moelle malade']]} v={Object.keys(CAS).find((k) => CAS[k][0] === l && CAS[k][1] === p) ?? ''} onChange={(k) => setV(CAS[k])} />
      <Glissiere nom="Lymphocytes par mm³" texte={f(l, 0)} v={l} min={0} max={10000} pas={100} onChange={(v) => setV([v, p])} />
      <Glissiere nom="Phagocytes par mm³" texte={f(p, 0)} v={p} min={0} max={14000} pas={100} onChange={(v) => setV([l, v])} />
    </Cadre>
  );
}
function Fleche({ d, c, on, bout }) { return <g opacity={on ? 1 : 0.25}><path d={d} stroke={c} strokeWidth="3" fill="none" strokeDasharray={on ? undefined : '4 4'} /><path d={bout} fill={c} /></g>; }
export function OrganeEnleve() {
  const [manque, setM] = useState('rien');
  const [greffe, setG] = useState('non');
  const lot = { rayons: manque === 'moelle' || manque === 'deux', thymus: manque !== 'thymus' && manque !== 'deux', moelle: greffe === 'oui' && (manque === 'moelle' || manque === 'deux') };
  const s = sang(lot, DUREE_GREFFE); const moelle = !lot.rayons || lot.moelle; const T = s.T > 50;
  const bilan = !moelle ? 'Plus aucun globule blanc : la moelle rouge est le lieu où ils naissent tous.' : !lot.thymus ? `${lot.moelle ? 'La greffe ramène les phagocytes et les lymphocytes B. ' : ''}Les lymphocytes T manquent : sans thymus, ils ne deviennent pas actifs.` : lot.moelle ? 'La greffe de moelle ramène tous les globules blancs.' : greffe === 'oui' ? 'Tous les globules blancs sont présents : la moelle rouge marche déjà, la greffe est inutile.' : 'Tous les globules blancs sont présents.';
  const couleurs = [['phagocytes', s.phagocytes, PHAGO], ['lymphocytes B', s.B, LYMPHO], ['lymphocytes T', s.T, ORANGE]];
  return (
    <Cadre
      vb="0 0 340 210"
      titre="Du lieu de naissance au lieu de garde des globules blancs"
      ok={moelle && T ? 'oui' : 'non'}
      bilan={bilan}
      note="Souris observée après 40 jours. 100 % : nombre normal de globules blancs. Valeurs simplifiées."
      dessin={
        <>
          <rect width="340" height="210" fill="#f7f9fd" />
          <g opacity={moelle ? 1 : 0.35}><rect x="12" y="46" width="84" height="52" rx="10" fill="#f8dcd7" stroke="#b3261e" strokeWidth="2" /></g><Txt x={54} y={68}>moelle</Txt><Txt x={54} y={84}>rouge</Txt>{!moelle && <path d="M16 50L92 94M92 50L16 94" stroke="#b3261e" strokeWidth="4" strokeLinecap="round" />}{lot.moelle && <Txt x={54} y={112} p c="#1a7a3c">greffée</Txt>}
          <g opacity={lot.thymus ? 1 : 0.35}><rect x="130" y="8" width="80" height="34" rx="10" fill="#f8dcd7" stroke="#b3261e" strokeWidth="2" /></g><Txt x={170} y={30}>thymus</Txt>{!lot.thymus && <path d="M134 11L206 39M206 11L134 39" stroke="#b3261e" strokeWidth="4" strokeLinecap="round" />}
          <rect x="246" y="38" width="84" height="66" rx="10" fill="#e2f3dc" stroke="#2f7d32" strokeWidth="2" /><Txt x={288} y={58}>ganglions</Txt><Txt x={288} y={76}>rate</Txt><Txt x={288} y={94}>amygdales</Txt>
          <Fleche d="M72 45C80 30 104 25 121 25" c={ORANGE} on={moelle} bout="M130 25L119 19V31Z" /><Fleche d="M211 25C232 25 250 28 262 32" c={ORANGE} on={T} bout="M271 37L259 36L264 26Z" />
          <Fleche d="M98 64H236" c={LYMPHO} on={moelle} bout="M245 64L234 58V70Z" /><Fleche d="M98 86H150C176 86 186 92 196 100" c={PHAGO} on={moelle} bout="M205 107L192 104L201 95Z" /><Txt x={170} y={58} p c={LYMPHO}>lymphocytes B</Txt><Txt x={222} y={121} p c={PHAGO}>peau, poumons…</Txt><text x="104" y="20" fontSize="11" fontWeight="800" fill={ORANGE}>T</text><text x="222" y="20" fontSize="11" fontWeight="800" fill={ORANGE}>T</text>
          {couleurs.map(([n, v, c], i) => { const y = 142 + i * 22; return <g key={n}><text x="104" y={y + 10} fontSize="11" fontWeight="700" textAnchor="end" fill={c}>{n}</text><rect x="112" y={y} width="170" height="13" rx="4" fill="#fff" stroke="#9fb0c8" strokeWidth=".8" /><rect x="112" y={y} width={Math.max(1.5, 1.7 * v)} height="13" rx="4" fill={c} /><text x="290" y={y + 10.5} fontSize="11" fontWeight="800" fill="#16203a">{`${f(v, 0)} %`}</text></g>; })}
        </>
      }
    >
      <Puces nom="Organe qui manque" options={[['rien', 'Aucun'], ['moelle', 'Moelle rouge'], ['thymus', 'Thymus'], ['deux', 'Les deux']]} v={manque} onChange={setM} />
      <Puces nom="Greffe de moelle" options={[['non', 'Pas de greffe'], ['oui', 'Greffe de moelle']]} v={greffe} onChange={setG} />
    </Cadre>
  );
}
