'use client';
// Vue 2D : construction des rayons sur le banc, coupe de l'œil et de ce qu'il voit.
import { useStore } from 'zustand';
import { AB, LENTILLES, RAIL, focale, vergence } from '@/lab-engine/models/lentilles/modele';
import { signe } from '@/lab-engine/models/lentilles/moteur';
import { fr } from '@/lab-engine/core/atelier';

export const T = ({ x, y, t = 0.38, a = 'middle', c = '#16203a', g = 700, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
export const Fl = ({ a, b, c = '#e08a00', l = 0.07, k = 0.55, o = 1, tirets }) => {
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={l} strokeDasharray={tirets ? '0.22 0.16' : undefined} fill="none" />
      {!tirets && <path d="M0.2 0L-0.16 -0.15V0.15Z" transform={`translate(${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - a[1]) * k}) rotate(${r})`} fill={c} />}
    </g>
  );
};
const [YA, SX, SY] = [5, 0.12, 0.2];
const PX = (cm) => 0.8 + cm * SX;
const PY = (cm) => YA - cm * SY;
/** Symbole d'une lentille mince : double flèche, pointes vers l'extérieur si elle est convergente. */
export const Symbole = ({ x, y = YA, h = 1.7, conv }) => (
  <g stroke="#1553c1" strokeWidth="0.1" fill="none">
    <path d={`M${x} ${y - h}V${y + h}`} />
    <path d={conv ? `M${x - 0.24} ${y - h + 0.3}L${x} ${y - h}l0.24 0.3M${x - 0.24} ${y + h - 0.3}L${x} ${y + h}l0.24 -0.3` : `M${x - 0.24} ${y - h - 0.3}L${x} ${y - h}l0.24 -0.3M${x - 0.24} ${y + h + 0.3}L${x} ${y + h}l0.24 0.3`} />
  </g>
);
function Banc({ m, r }) {
  const i = r.image;
  const f = focale(m);
  const [xl, xe] = [PX(m.xl), PX(m.xe)];
  const image = m.poste === 'image';
  const b = AB / 2;
  const y = (h, d) => (image ? (i.OAi === null ? h - (b * d) / f : h + ((-b * i.OAi) / i.OA - h) * (d / i.OAi)) : h * (1 - d / f));
  const rayons = image ? [b, 0, ...(i.OAi !== null && Math.abs((-b * f) / (i.OA - f)) < 7 ? [(-b * f) / (i.OA - f)] : [])] : [-3.6, -1.8, 0, 1.8, 3.6];
  const C = ['#c2410c', '#b7791f', '#2563eb'];
  const x0 = image ? PX(m.xo) : PX(0) - 0.2;
  const flou = image ? i.flou : 0;
  const cote = 3.1;
  const k = cote / 24;
  return (
    <>
      <path d={`M0.4 ${YA}H15.6`} stroke="#5b6b86" strokeWidth="0.04" strokeDasharray="0.3 0.15" />
      {rayons.map((h, n) => {
        const c = image ? C[n] : '#e08a00';
        const fin = Math.min(i.e, (i.e * 20) / Math.max(1, Math.abs(y(h, i.e))));
        return (
          <g key={n}>
            <Fl a={[x0, PY(image ? b : h)]} b={[xl, PY(h)]} c={c} l={0.05} />
            <Fl a={[xl, PY(h)]} b={[xl + fin * SX, PY(y(h, fin))]} c={c} l={0.05} />
            {image && i.OAi !== null && i.OAi < 0 && <Fl a={[xl + i.OAi * SX, PY((-b * i.OAi) / i.OA)]} b={[xl, PY(h)]} c={c} l={0.035} tirets />}
            {!image && f < 0 && <Fl a={[xl + f * SX, YA]} b={[xl, PY(h)]} c={c} l={0.03} tirets />}
          </g>
        );
      })}
      <Symbole x={xl} conv={f > 0} />
      <T x={xl + 0.22} y={YA + 0.42} t={0.32}>O</T>
      {m.lentille !== 'x' && (image || f < 0 || r.tache < 0.15) && (
        <>
          <circle cx={xl + f * SX} cy={YA} r="0.09" fill="#d92d20" />
          <circle cx={xl - f * SX} cy={YA} r="0.09" fill="#d92d20" />
          <T x={xl + f * SX} y={YA + 0.46} t={0.34} c="#d92d20">F′</T>
          <T x={xl - f * SX} y={YA + 0.46} t={0.34} c="#d92d20">F</T>
        </>
      )}
      <T x={xl} y={YA - 2.3} t={0.34} c="#1553c1">{m.lentille === 'x' ? 'lentille mystère' : `${LENTILLES[m.lentille].nom}`}</T>
      <path d={`M${xe} ${YA - 2.4}V${YA + 2.4}`} stroke="#15803d" strokeWidth="0.12" />
      <T x={xe} y={YA - 2.6} t={0.34} c="#15803d">écran</T>
      {image && (
        <>
          <Fl a={[PX(m.xo), PY(-b)]} b={[PX(m.xo), PY(b)]} c="#16203a" l={0.12} k={0.97} />
          <T x={PX(m.xo)} y={PY(b) - 0.25} t={0.34}>objet</T>
          {i.OAi !== null && Math.abs(i.OAi) < 130 && Math.abs(i.taille) < 40 && <Fl a={[xl + i.OAi * SX, PY(((b * i.OAi) / i.OA) * 1)]} b={[xl + i.OAi * SX, PY((-b * i.OAi) / i.OA)]} c="#7c3aed" l={0.1} k={0.97} o={i.reelle ? 1 : 0.55} />}
        </>
      )}
      <path d={`M${PX(0)} 8.05H${PX(RAIL)}`} stroke="#8b96a3" strokeWidth="0.1" />
      {Array.from({ length: 13 }, (_, n) => (
        <g key={n}>
          <path d={`M${PX(n * 10)} 8.05v0.2`} stroke="#5b6b86" strokeWidth="0.05" />
          <T x={PX(n * 10)} y={8.58} t={0.28} g={600}>{n * 10}</T>
        </g>
      ))}
      <defs>
        <clipPath id="cadre-ecran"><rect x="12.3" y="8.8" width={cote} height={cote} /></clipPath>
        <filter id="flou-ecran" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={Math.max(0.0001, (flou * k) / 3.6)} /></filter>
      </defs>
      <rect x="12.3" y="8.8" width={cote} height={cote} fill="#1a1d22" />
      <g clipPath="url(#cadre-ecran)">
        {image ? (
          <g transform={`translate(${12.3 + cote / 2} ${8.8 + cote / 2}) rotate(180) scale(${(i.surEcran * k) / 6})`} filter={flou > 0.2 ? 'url(#flou-ecran)' : undefined} opacity={Math.max(0.3, Math.min(1, 1.2 - flou / 9))}>
            <path d="M-1.9 3V-3H1.8V-1.7H-0.5V-0.4H1.1V0.8H-0.5V3Z" fill="#ffd97a" />
          </g>
        ) : (
          <circle cx={12.3 + cote / 2} cy={8.8 + cote / 2} r={Math.max(0.05, (r.tache * k) / 2)} fill="#ffe7ad" opacity={Math.max(0.4, 1 - r.tache / 40)} />
        )}
      </g>
      <T x={12.1} y={9.3} t={0.32} a="end" c="#15803d">ce que reçoit l’écran</T>
      <T x={0.6} y={9.6} a="start">{image ? `OA = ${fr(i.OA)} cm` : `lentille-écran : ${fr(i.e)} cm`}</T>
      <T x={0.6} y={10.2} a="start">{image ? `écran à ${fr(i.e)} cm de la lentille` : `tache : ${fr(r.tache, 1)} cm`}</T>
      {image && i.nette && <T x={0.6} y={10.8} a="start" c="#15803d">{`image nette de ${fr(i.taille, 1)} cm`}</T>}
      {image && m.lentille !== 'x' && <T x={0.6} y={11.5} a="start" t={0.34} c="#1553c1">{`f′ = ${fr(f)} cm, C = ${fr(vergence(f))} δ`}</T>}
    </>
  );
}
function Oeil({ m, r }) {
  const v = r.vision;
  const [cx, cy, R] = [11, 3.5, 2.5];
  const [xv, xc, xr] = [5.6, cx - 1.55, cx + R - 0.15];
  const xf = xr + Math.max(-1.5, Math.min(1.1, v.ecart * 0.42));
  const lignes = m.vue === 'loin' ? ['Le foyer image F′', 'C = 1 / f′', 'Exercice 3, page 12'] : ['Un matin, un lièvre', 'regarda le ciel et vit', 'un nuage pas plus grand'];
  return (
    <>
      <circle cx={cx} cy={cy} r={R} fill="#fbe9df" stroke="#a34b32" strokeWidth="0.16" />
      <path d={`M${cx - R + 0.28} ${cy - 1.15}Q${cx - R - 0.65} ${cy} ${cx - R + 0.28} ${cy + 1.15}`} fill="#d7eef8" stroke="#5aa7c7" strokeWidth="0.09" />
      <path d={`M${xc} ${cy - 0.95}q0.62 0.95 0 1.9q-0.62 -0.95 0 -1.9`} fill="#cde9f7" stroke="#2f7fd6" strokeWidth="0.06" />
      <path d={`M${xc - 0.25} ${cy - 1.75}V${cy - 0.62}M${xc - 0.25} ${cy + 1.75}V${cy + 0.62}`} stroke="#7a4820" strokeWidth="0.16" />
      <path d={`M${cx + R * 0.94} ${cy + 0.85}l1.1 0.4`} stroke="#d9b25a" strokeWidth="0.42" />
      <path d={`M${cx + R * 0.55} ${cy - R * 0.84}A${R} ${R} 0 0 1 ${cx + R * 0.55} ${cy + R * 0.84}`} stroke="#e08a5c" strokeWidth="0.2" fill="none" />
      <T x={cx + 1.1} y={cy - 2.75} t={0.34} c="#a34b32">rétine</T>
      <T x={xc + 0.1} y={cy + 2.05} t={0.32} c="#2f7fd6">cristallin</T>
      {[0.5, 0, -0.5].map((h) => {
        const p = m.vue === 'pres';
        const hc = h * (1 - 0.05 * m.verre);
        const fin = hc * (1 - (xr - xc) / (xf - xc));
        return (
          <g key={h}>
            <Fl a={[0.8, cy - (p ? 0 : h)]} b={[xv, cy - h * (p ? 0.8 : 1)]} l={0.05} />
            <Fl a={[xv, cy - h * (p ? 0.8 : 1)]} b={[xc, cy - hc]} l={0.05} />
            <Fl a={[xc, cy - hc]} b={[xr, cy - fin]} l={0.05} />
            {v.ecart > 0 && <Fl a={[xr, cy - fin]} b={[xf, cy]} l={0.03} tirets />}
          </g>
        );
      })}
      {m.verre !== 0 && <Symbole x={xv} y={cy} h={1.3} conv={m.verre > 0} />}
      <T x={xv} y={cy + 2.05} t={0.36} c="#1553c1">{m.verre === 0 ? 'sans verre' : `${signe(m.verre)} δ`}</T>
      <circle cx={xf} cy={cy} r="0.13" fill={v.nette ? '#15a34a' : '#d92d20'} />
      <defs>
        <filter id="flou-oeil"><feGaussianBlur stdDeviation={Math.max(0.0001, Math.abs(v.ecart) * 0.085)} /></filter>
      </defs>
      <rect x="0.7" y="7" width="8.6" height="4" rx="0.15" fill={m.vue === 'loin' ? '#1f4738' : '#fbf5e4'} stroke="#7a4d26" strokeWidth="0.16" />
      <g filter={v.nette ? undefined : 'url(#flou-oeil)'}>
        {lignes.map((t, i) => (
          <T key={t} x={1.2} y={8 + i * 1.05} t={0.62} a="start" c={m.vue === 'loin' ? '#f6f4e8' : '#221a12'} g={500}>{t}</T>
        ))}
      </g>
      <T x={0.7} y={11.6} a="start" t={0.36}>ce que voit la personne</T>
      <T x={9.8} y={8} a="start" c={v.nette ? '#15803d' : '#c2410c'}>{v.nette ? 'image sur la rétine' : v.ecart < 0 ? 'image avant la rétine' : 'image derrière la rétine'}</T>
      <T x={9.8} y={8.8} a="start" t={0.36}>{`effort de l’œil : ${fr(v.effort)} δ`}</T>
      {!v.nette && <T x={9.8} y={9.5} a="start" t={0.36}>{`défaut restant : ${fr(Math.abs(v.ecart))} δ`}</T>}
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={m.poste === 'oeil' ? 'Coupe de l’œil et rayons lumineux' : 'Schéma du banc d’optique et marche des rayons'}>
        <rect width="16" height="12" fill="#fdfcf6" />
        {m.poste === 'oeil' ? <Oeil m={m} r={r} /> : <Banc m={m} r={r} />}
      </svg>
    </div>
  );
}
