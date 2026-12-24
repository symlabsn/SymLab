'use client';
// Chronologie, vue 2D : coupe dessinée au même instant du film, deux colonnes de couches, courbe, frise du temps.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { COUPES, ERES, FAITS, FALAISES, FOSSILES, INSTANTS, ISOTOPES, LOUPES, MA_PAR_M, N_ATOMES, bienPlace, contredite, coucheDe, isotopeDe, juste, memeAge, partDe, restants, reste } from '@/lab-engine/models/chronologie/modele';
import { direAge, direMetre } from '@/lab-engine/models/chronologie/moteur';
import { T } from '../lentilles/Vue2D';
import { BLOC, ERE_COULEUR, FORMES, FOSSILE_COULEUR, REPERES, ROCHE_COULEUR, TYPE_COULEUR, TYPE_NOM, avance, cotes, erosion, glisse, hautFilon, maree, profilCouche, profilDome, xFaille, xFilon } from './noms';

const E = 2.3; const X = (x) => 6.2 + x * E; const Y = (y) => 7.1 - y * E;
const chemin = (f, n = 60) => { const [h, b] = [[], []]; const p = [0, 0, 0, 0, 0, 1, 0]; for (let i = 0; i <= n; i++) { f(i / n, p); h.push(`${X(p[0]).toFixed(3)} ${Y(p[1]).toFixed(3)}`); b.unshift(`${X(p[2]).toFixed(3)} ${Y(p[3]).toFixed(3)}`); } return `M${h.join('L')}L${b.join('L')}Z`; };
function Coupe({ m, actions }) {
  const c = m.coupe; const F = FORMES[c]; const t = m.film; const ev = COUPES[c].evenements; const roche = (id) => ev.find((e) => e.id === id).roche; const f = m.verifie ? contredite(c, m.ordre) : null; const bon = m.verifie && juste(m);
  const mer = maree(c, t); const g = glisse(c, t);
  return (
    <>
      <clipPath id="chrono-bloc"><rect x={X(BLOC.x0)} y="0" width={(BLOC.x1 - BLOC.x0) * E} height={Y(0)} /></clipPath>
      <g clipPath="url(#chrono-bloc)">
        {mer > 0.02 && <rect x={X(BLOC.x0)} y={Y(2.12 * mer)} width={(BLOC.x1 - BLOC.x0) * E} height={2.12 * mer * E} fill="#8ecbeb" />}
        {['A', 'B', 'C', 'D'].flatMap((id) => cotes(c, id).map((s) => <path key={id + s} d={chemin((u, p) => profilCouche(c, id, s, u, p, t))} fill={ROCHE_COULEUR[roche(id)]} stroke="#4a3a26" strokeWidth="0.025" />))}
        {F.dome && <><path d={chemin((u, p) => profilDome(c, u, p, t, F.dome.cuit))} fill="#5a5250" /><path d={chemin((u, p) => profilDome(c, u, p, t))} fill={ROCHE_COULEUR.granite} stroke="#7a4a3a" strokeWidth="0.03" /></>}
        {F.filon && <path d={`M${X(xFilon(F, 0) - F.filon.l / 2)} ${Y(0)}L${X(xFilon(F, hautFilon(c, t)) - F.filon.l / 2)} ${Y(hautFilon(c, t))}h${F.filon.l * E}L${X(xFilon(F, 0) + F.filon.l / 2)} ${Y(0)}Z`} fill={ROCHE_COULEUR.basalte} />}
        {F.faille && avance(c, 'F', t) > 0.01 && (() => { const h = c === 'falaise' ? Math.min(1.6, erosion(c, 0.45, t)) : F.E + F.dessus; return <path d={`M${X(xFaille(F, 0))} ${Y(0)}L${X(xFaille(F, h))} ${Y(h)}`} stroke="#d5401e" strokeWidth="0.09" />; })()}
        {avance(c, 'S', t) > 0.98 && <path d={`M${Array.from({ length: 70 }, (_, i) => { const x = BLOC.x0 + ((BLOC.x1 - BLOC.x0) * i) / 69; const d = c === 'granite' && x > xFaille(F, F.E); return `${X(x)} ${Y(erosion(c, x, 99) - (d ? g : 0))}`; }).join('L')}`} fill="none" stroke="#0f8a9a" strokeWidth="0.07" />}
      </g>
      <rect x={X(BLOC.x0)} y={Y(2.2)} width={(BLOC.x1 - BLOC.x0) * E} height={2.2 * E} fill="none" stroke="#16203a" strokeWidth="0.05" />
      {t >= ev.length && ev.map((e) => { const [x, y] = REPERES[c][e.id]; const on = m.ordre.includes(e.id); const k = TYPE_COULEUR[e.type]; return <g key={e.id} onClick={() => actions.ranger(e.id)} style={{ cursor: 'pointer' }}><circle cx={X(x)} cy={Y(y)} r="0.3" fill={on ? k : '#fff'} stroke={f && (f.ancien === e.id || f.recent === e.id) ? '#ff2d1e' : k} strokeWidth="0.08" /><T x={X(x)} y={Y(y) + 0.14} t={0.38} c={on ? '#fff' : '#16203a'}>{e.id}</T></g>; })}
      <T x={0.7} y={7.75} t={0.28} a="start">le plus ancien</T><T x={0.7 + ev.length * 1.55 - 0.13} y={7.75} t={0.28} a="end">le plus récent</T>
      {ev.map((_, i) => { const id = m.ordre[i]; const e = ev.find((q) => q.id === id); const k = !e ? '#fff' : bon ? '#1b8a4c' : f && (f.ancien === id || f.recent === id) ? '#c42a24' : TYPE_COULEUR[e.type]; return <g key={i}><rect x={0.7 + i * 1.55} y="7.95" width="1.42" height="1.55" rx="0.14" fill={k} stroke="#16203a" strokeWidth="0.03" strokeDasharray={e ? undefined : '0.12 0.1'} />{e ? <><T x={1.41 + i * 1.55} y={8.75} t={0.62} c="#fff">{id}</T><T x={1.41 + i * 1.55} y={9.28} t={0.27} c="#fff">{TYPE_NOM[e.type]}</T></> : <T x={1.41 + i * 1.55} y={8.86} t={0.42} c="#9aa6b6">{`${i + 1}`}</T>}</g>; })}
      <T x={12.05} y={2.6} t={0.32} a="start">Événements</T>
      {ev.map((e, i) => <g key={e.id} onClick={() => actions.ranger(e.id)} style={{ cursor: 'pointer' }}><rect x="12.05" y={2.8 + i * 0.6} width="3.75" height="0.5" rx="0.1" fill={m.ordre.includes(e.id) ? '#dfe5ec' : '#e6eefb'} stroke={TYPE_COULEUR[e.type]} strokeWidth="0.03" /><T x={12.17} y={3.13 + i * 0.6} t={0.24} a="start">{e.nom}</T></g>)}
    </>
  );
}
function Fossiles({ m, actions }) {
  const col = (c, x) => FALAISES[c].couches.map((q, i) => { const y = 7.4 - (i + 1) * 1.35; const vu = m.vues.includes(q.id); return <g key={q.id} onClick={() => actions.fouiller(q.id)} style={{ cursor: 'pointer' }}><rect x={x} y={y} width="3.6" height="1.35" fill={ROCHE_COULEUR[q.roche]} stroke={m.couche === q.id ? '#ffb000' : '#4a3a26'} strokeWidth={m.couche === q.id ? 0.12 : 0.03} /><rect x={x + 0.12} y={y + 0.14} width="0.8" height="0.46" rx="0.1" fill="#fff" /><T x={x + 0.52} y={y + 0.47} t={0.32}>{q.id}</T>{vu ? <><rect x={x + 0.5} y={y + 0.72} width="2.6" height="0.48" rx="0.22" fill={FOSSILE_COULEUR[q.fossile]} /><T x={x + 1.8} y={y + 1.04} t={0.27} c="#fff">{FOSSILES[q.fossile].nom}</T></> : <T x={x + 1.8} y={y + 1.05} t={0.36}>?</T>}</g>; });
  const yc = (id) => 7.4 - (FALAISES[id[0] === 'N' ? 'nord' : 'sud'].couches.findIndex((q) => q.id === id) + 0.5) * 1.35;
  const Xt = (ma) => 3.4 + ((540 - ma) / 540) * 11.9; const vus = new Set(m.vues.map((c) => coucheDe(c).fossile)); vus.add('coelacanthe');
  return (
    <>
      <T x={2.3} y={1.75} t={0.34}>Falaise nord</T><T x={9.6} y={1.75} t={0.34}>Falaise sud</T>{col('nord', 0.5)}{col('sud', 7.8)}
      {m.liens.map(([a, b]) => <path key={a + b} d={`M4.1 ${yc(a)}Q5.95 ${(yc(a) + yc(b)) / 2 + 0.5} 7.8 ${yc(b)}`} stroke={memeAge(a, b) ? FOSSILE_COULEUR[coucheDe(a).fossile] : '#d8322b'} strokeWidth="0.12" fill="none" strokeDasharray={memeAge(a, b) ? undefined : '0.2 0.14'} />)}
      {m.couche && <><T x={11.8} y={2.5} t={0.4} a="start">{FOSSILES[coucheDe(m.couche).fossile].nom}</T><T x={11.8} y={3} t={0.27} a="start">{`${fr(FOSSILES[coucheDe(m.couche).fossile].de, 0)} à ${fr(FOSSILES[coucheDe(m.couche).fossile].a, 0)} Ma`}</T><T x={11.8} y={3.45} t={0.25} a="start">{FOSSILES[coucheDe(m.couche).fossile].bon ? 'bon fossile pour dater' : 'mauvais fossile pour dater'}</T></>}
      <T x={11.8} y={4.6} t={0.27} a="start">Relier la couche…</T>
      {['nord', 'sud'].map((c, j) => FALAISES[c].couches.map((q, i) => <g key={q.id} onClick={() => actions.fouiller(q.id)} style={{ cursor: 'pointer' }}><rect x={11.8 + i * 0.98} y={4.8 + j * 0.62} width="0.88" height="0.5" rx="0.1" fill={m.vues.includes(q.id) ? FOSSILE_COULEUR[q.fossile] : '#e6eefb'} stroke="#1553c1" strokeWidth="0.03" /><T x={12.24 + i * 0.98} y={5.14 + j * 0.62} t={0.26} c={m.vues.includes(q.id) ? '#fff' : '#16203a'}>{q.id}</T></g>))}
      <g onClick={() => actions.relier()} style={{ cursor: 'pointer' }}><rect x="11.8" y="6.15" width="3.82" height="0.6" rx="0.14" fill="#1553c1" /><T x={13.71} y={6.55} t={0.28} c="#fff">Relier les deux dernières</T></g>
      {[...vus].map((f, i) => { const F = FOSSILES[f]; const y = 7.72 + i * 0.29; return <g key={f}><T x={0.5} y={y + 0.2} t={0.23} a="start">{F.nom}</T><rect x={Xt(F.de) === Xt(F.a) ? Xt(F.a) : Math.min(Xt(F.de), Xt(F.a) - 0.09)} y={y} width={Math.max(0.09, Xt(F.a) - Xt(F.de))} height="0.21" rx="0.06" fill={FOSSILE_COULEUR[f]} /></g>; })}
      <path d="M3.4 9.5H15.3" stroke="#16203a" strokeWidth="0.03" />{[500, 400, 300, 200, 100, 0].map((v) => <T key={v} x={Xt(v)} y={9.85} t={0.23}>{v ? `${v} Ma` : 'auj.'}</T>)}
    </>
  );
}
const NEUF = { C14: '#e89a00', K40: '#a14fd6', U238: '#5aa81e' };
function Atomes({ m }) {
  const iso = isotopeDe(m); const [x0, x1, y0, y1] = [8.1, 15.5, 1.9, 7.4]; const Xp = (p) => x0 + (p / 6) * (x1 - x0); const Yq = (q) => y1 - q * (y1 - y0); const ligne = (f, n, fin = 6) => `M${Array.from({ length: n + 1 }, (_, i) => `${Xp((i / n) * fin)} ${Yq(f((i / n) * fin))}`).join('L')}`;
  return (
    <>
      <rect x="0.5" y="1.6" width="6.1" height="6.1" rx="0.15" fill="#eef4fa" stroke="#16203a" strokeWidth="0.05" />
      {INSTANTS.map((q, i) => <circle key={i} cx={0.7 + (i % 20) * 0.3} cy={1.85 + Math.floor(i / 20) * 0.29} r="0.115" fill={q > m.temps ? NEUF[iso] : '#9fb0c4'} />)}
      <T x={3.55} y={8.25} t={0.38}>{`${restants(m.temps)} atomes sur ${N_ATOMES}`}</T><T x={3.55} y={8.8} t={0.29}>{`${ISOTOPES[iso].nom}, période : ${direAge(ISOTOPES[iso].T)}`}</T>
      {[1, 0.5, 0.25, 0.125, 0].map((q) => <g key={q}><path d={`M${x0} ${Yq(q)}H${x1}`} stroke="#cfd8e3" strokeWidth="0.03" /><T x={x0 - 0.12} y={Yq(q) + 0.09} t={0.25} a="end">{`${fr(q * 100, q === 0.125 ? 1 : 0)} %`}</T></g>)}
      {[0, 1, 2, 3, 4, 5, 6].map((p) => <g key={p}><path d={`M${Xp(p)} ${y0}V${y1}`} stroke="#cfd8e3" strokeWidth="0.03" /><T x={Xp(p)} y={7.8} t={0.27}>{`${p}`}</T></g>)}
      <T x={(x0 + x1) / 2} y={8.25} t={0.28}>nombre de périodes</T>
      <path d={ligne(reste, 80)} fill="none" stroke="#7fa3cf" strokeWidth="0.05" strokeDasharray="0.16 0.1" />{m.temps > 0 && <path d={ligne((p) => restants(p) / N_ATOMES, 200, m.temps)} fill="none" stroke={NEUF[iso]} strokeWidth="0.1" />}
      {m.mesure && <><path d={`M${x0} ${Yq(partDe(m.echantillon))}H${x1}`} stroke="#d8322b" strokeWidth="0.06" strokeDasharray="0.2 0.12" /><T x={x1} y={Yq(partDe(m.echantillon)) - 0.14} t={0.28} a="end" c="#d8322b">{`mesuré : ${fr(partDe(m.echantillon) * 100, 1)} %`}</T><path d={`M${Xp(m.estime)} ${y1}V${Yq(reste(m.estime))}H${x0}`} fill="none" stroke="#1553c1" strokeWidth="0.06" /><circle cx={Xp(m.estime)} cy={Yq(reste(m.estime))} r="0.15" fill="#1553c1" /><T x={11.8} y={9} t={0.36}>{`Âge proposé : ${direAge(m.estime * ISOTOPES[iso].T)}`}</T></>}
    </>
  );
}
function Corde({ m, actions }) {
  const max = LOUPES[m.loupe].max; const Xm = (x) => 15.2 - (x / max) * 14.2; const [pas, dec] = { corde: [5, 0], metres: [1, 0], centimetres: [0.01, 0] }[m.loupe]; void dec;
  return (
    <>
      {Object.entries(ERES).map(([k, e]) => { const [a, b] = [Math.min(max, e.de / MA_PAR_M), e.a / MA_PAR_M]; if (a <= b) return null; const l = Xm(b) - Xm(a); return <g key={k}><rect x={Xm(a)} y="5.6" width={l} height="0.62" fill={ERE_COULEUR[k]} stroke="#16203a" strokeWidth="0.03" />{l > 1.6 && <T x={Xm((a + b) / 2)} y={6.02} t={0.32}>{e.nom}</T>}</g>; })}
      {Array.from({ length: Math.floor(max / pas + 1e-6) + 1 }, (_, i) => i * pas).map((x) => <g key={x}><path d={`M${Xm(x)} 6.22V6.5`} stroke="#16203a" strokeWidth="0.03" /><T x={Xm(x)} y={6.85} t={0.25}>{x ? direMetre(x).replace(/,0+(?= )/, '') : '0'}</T><T x={Xm(x)} y={7.2} t={0.21} c="#7a5c10">{`${fr(x * MA_PAR_M, 0)} Ma`}</T></g>)}
      {Object.entries(m.places).filter(([f, x]) => x <= max && f !== m.fait).map(([f, x], i) => { const h = 1.9 + (i % 5) * 0.62; const k = bienPlace(f, x) ? '#1b8a4c' : '#c42a24'; const fin = Xm(x) > 11.5; return <g key={f}><path d={`M${Xm(x)} 5.6V${h}`} stroke={k} strokeWidth="0.05" /><circle cx={Xm(x)} cy={h} r="0.1" fill={k} /><T x={Xm(x) + (fin ? -0.18 : 0.18)} y={h + 0.09} t={0.26} a={fin ? 'end' : 'start'} c={k}>{FAITS[f].nom}</T></g>; })}
      <g onClick={actions.planter} style={{ cursor: 'pointer' }}><path d={`M${Xm(Math.min(max, m.metre))} 5.6V1.45`} stroke="#d08a00" strokeWidth="0.09" /><T x={Xm(Math.min(max, m.metre)) + (m.metre / max < 0.3 ? -0.2 : 0.2)} y={1.6} t={0.32} a={m.metre / max < 0.3 ? 'end' : 'start'}>{`${FAITS[m.fait].nom} : ${direMetre(m.metre)}`}</T></g>
      <T x={8} y={8.3} t={0.36}>{`${LOUPES[m.loupe].nom}. 1 m vaut 100 millions d’années.`}</T><T x={8} y={8.9} t={0.3}>Règle la distance, puis touche le piquet jaune pour le planter.</T>
    </>
  );
}
const TITRES = { coupe: 'Lire l’histoire d’une coupe', fossiles: 'Relier deux falaises', atomes: 'L’horloge des atomes', corde: 'La corde du temps' };
const VUES = { coupe: Coupe, fossiles: Fossiles, atomes: Atomes, corde: Corde };
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <T x={0.4} y={0.72} t={0.48} a="start">{m.poste === 'coupe' ? COUPES[m.coupe].nom : TITRES[m.poste]}</T>
        <V m={m} actions={actions} />
      </svg>
    </div>
  );
}
