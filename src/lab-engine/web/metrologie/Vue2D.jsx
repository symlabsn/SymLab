'use client';
// Vue 2D : la lecture vue de près. Règle, cadran, éprouvette avec le rayon de l'œil, thermomètre,
// ou les durées portées sur un axe.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { LOTS } from '@/lab-engine/models/metrologie/modele';

const ENCRE = '#16203a';
const Texte = ({ x, y, t = 0.45, a = 'middle', c = ENCRE, g = 700, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
function Ecran({ x, y, l, h, children }) {
  return (
    <g>
      <rect x={x} y={y} width={l} height={h} rx="0.15" fill="#c6d8b0" stroke="#22303f" strokeWidth="0.14" />
      <text x={x + l - 0.35} y={y + h * 0.7} fontSize={h * 0.62} textAnchor="end" fontFamily="DejaVu Sans Mono, Menlo, monospace" fontWeight="700" fill="#16210f">
        {children}
      </text>
    </g>
  );
}

function Longueur({ L, i, r }) {
  const k = 1.12;
  const X = (v) => 1.3 + v * k;
  const mm = i === 'regle';
  const tige = i === 'coulisse' ? 5.2 : 3.4;
  return (
    <>
      <rect x={X(0)} y={tige} width={L * k} height="1.1" rx="0.05" fill="#d9a94a" stroke="#8a6315" strokeWidth="0.06" />
      {i === 'coulisse' ? (
        <>
          <rect x={X(0) - 0.7} y="7.2" width="14.4" height="1" fill="#cfd4da" stroke="#5b6b78" strokeWidth="0.05" />
          <path d={`M${X(0)} 7.2 V4.6 L${X(0) - 0.5} 5.6 V7.2z`} fill="#aeb6c0" stroke="#5b6b78" strokeWidth="0.05" />
          <path d={`M${X(L)} 7.2 V4.6 L${X(L) + 0.5} 5.6 V7.2z`} fill="#aeb6c0" stroke="#5b6b78" strokeWidth="0.05" />
          <rect x={X(L)} y="6.95" width="3.2" height="1.5" rx="0.1" fill="#2b3038" />
          <Ecran x={X(L) + 0.2} y={7.2} l={2.8} h={1}>
            {r.ecran}
          </Ecran>
          <Texte x={X(L) + 1.6} y={9.1}>en mm</Texte>
        </>
      ) : (
        <>
          <rect x={X(0) - 0.4} y="4.5" width={12 * k + 0.4} height="2.6" fill={mm ? '#eaf3fb' : '#f5c531'} stroke="#5b6b78" strokeWidth="0.05" />
          {Array.from({ length: mm ? 121 : 13 }, (_, j) => {
            const v = mm ? j / 10 : j;
            const e = j % (mm ? 10 : 1) === 0;
            return X(v) < 14.6 && <path key={j} d={`M${X(v)} 4.5v${e ? 0.95 : j % 5 === 0 ? 0.75 : 0.5}`} stroke={ENCRE} strokeWidth={e ? 0.045 : 0.028} />;
          })}
          {Array.from({ length: 12 }, (_, j) => (
            <Texte key={j} x={X(j)} y={6.05} t={0.5}>
              {j}
            </Texte>
          ))}
          <Texte x={13.9} y={6.8} t={0.36}>cm</Texte>
          <path d={`M${X(L)} 3V7.6`} stroke="#c0392b" strokeWidth="0.04" strokeDasharray="0.16 0.12" />
        </>
      )}
      <Texte x={0.5} y={11.4} a="start">{`Plus petite graduation : ${i === 'ruban' ? '1 cm' : i === 'regle' ? '1 mm' : '0,1 mm'}`}</Texte>
    </>
  );
}
function Masse({ r }) {
  return (
    <>
      <ellipse cx="8" cy="4.9" rx="3.4" ry="0.6" fill="#cfd4da" stroke="#5b6b78" strokeWidth="0.06" />
      <rect x="6.9" y="3.2" width="2.2" height="1.6" rx="0.2" fill="#cf9d3d" stroke="#8a6315" strokeWidth="0.06" />
      <path d="M7.35 3.2V2.5a0.65 0.65 0 0 1 1.3 0V3.2" fill="none" stroke="#9aa3ad" strokeWidth="0.24" />
      <path d="M4 5.6h8l0.8 4H3.2z" fill={r.instrument.id === 'precision' ? '#eef1f4' : '#c9584a'} stroke="#5b6b78" strokeWidth="0.06" />
      <Ecran x={5.2} y={6.8} l={5.6} h={1.7}>{`${r.ecran} g`}</Ecran>
      <Texte x={0.5} y={11.4} a="start">{`L’afficheur varie de ${fr(r.instrument.pas)} g en ${fr(r.instrument.pas)} g`}</Texte>
    </>
  );
}
function Volume({ V, m, fin }) {
  // zoom autour de la surface : éprouvette 1 mL, bécher 25 mL
  const [pas, n, k] = fin ? [1, 28, 0.32] : [25, 8, 1.2];
  const Y = (v) => (fin ? 5.4 : 9.6) - ((v - (fin ? V : 0)) / pas) * k;
  const v0 = fin ? Math.round(V) - n / 2 : 0;
  const [xg, xd] = [6, 10.4];
  const oeilY = Y(V) - m.oeil * 2.6;
  // le rayon joint l'œil au bas du ménisque et coupe la paroi avant
  const yParoi = Y(V) - m.oeil * (fin ? 4 * k : (4 / 25) * k);
  return (
    <>
      <rect x={xg} y={Y(V)} width={xd - xg} height={10 - Y(V)} fill="#c2272d" opacity="0.55" />
      <path d={`M${xg} ${Y(V) - 0.28}Q${(xg + xd) / 2} ${Y(V) + 0.28} ${xd} ${Y(V) - 0.28}V${Y(V)}H${xg}z`} fill="#c2272d" opacity="0.55" />
      <path d={`M${xg} 0.6V10H${xd}V0.6`} fill="none" stroke="#5b7a96" strokeWidth="0.12" />
      {Array.from({ length: n + 1 }, (_, j) => {
        const v = v0 + j * pas;
        const g = fin ? v % 10 === 0 : j % 2 === 0;
        const y = Y(v);
        return (
          y > 0.7 &&
          y < 9.95 && (
            <g key={j}>
              <path d={`M${xd} ${y}h${g ? -1.5 : fin && v % 5 === 0 ? -1.1 : -0.7}`} stroke={ENCRE} strokeWidth={g ? 0.055 : 0.035} />
              {g && (
                <Texte x={xd - 1.9} y={y + 0.16} t={0.46} a="end">
                  {v}
                </Texte>
              )}
            </g>
          )
        );
      })}
      <path d={`M14 ${oeilY}L${xd} ${yParoi}L${(xg + xd) / 2} ${Y(V)}`} fill="none" stroke="#1553c1" strokeWidth="0.06" strokeDasharray="0.2 0.12" />
      <g transform={`translate(14.4 ${oeilY})`}>
        <path d="M-0.6 0Q0 -0.55 0.6 0Q0 0.55 -0.6 0z" fill="#fff" stroke={ENCRE} strokeWidth="0.06" />
        <circle r="0.22" fill="#5a3a1c" />
      </g>
      <Texte x={0.5} y={11.4} a="start">{{ '-1': 'Œil trop bas', 0: 'Œil en face du niveau', 1: 'Œil trop haut' }[m.oeil]}</Texte>
      <Texte x={2.9} y={5.2} t={0.4} g={500}>On lit le bas</Texte>
      <Texte x={2.9} y={5.75} t={0.4} g={500}>du ménisque</Texte>
    </>
  );
}
function Temperature({ T, fin }) {
  if (!fin) {
    const P = (v, q) => {
      const a = Math.PI * (0.75 + (v / 100) * 1.5);
      return [8 + Math.cos(a) * q, 5.4 + Math.sin(a) * q];
    };
    const ligne = (v, a, b) => `M${P(v, a).join(' ')}L${P(v, b).join(' ')}`;
    return (
      <>
        <circle cx="8" cy="5.4" r="4.5" fill="#fdfdf8" stroke="#8a97a8" strokeWidth="0.3" />
        {Array.from({ length: 21 }, (_, j) => (
          <g key={j}>
            <path d={ligne(j * 5, 4.1, j % 2 ? 3.7 : 3.4)} stroke={ENCRE} strokeWidth={j % 2 ? 0.05 : 0.09} />
            {j % 4 === 0 && (
              <Texte x={P(j * 5, 2.8)[0]} y={P(j * 5, 2.8)[1] + 0.2} t={0.6}>
                {j * 5}
              </Texte>
            )}
          </g>
        ))}
        <path d={ligne(T, -0.6, 3.6)} stroke="#c0281c" strokeWidth="0.14" />
        <circle cx="8" cy="5.4" r="0.25" fill="#5b6b78" />
        <Texte x={0.5} y={11.4} a="start">Plus petite graduation : 5 °C</Texte>
      </>
    );
  }
  const Y = (v) => 5.4 - (v - T) * 0.36;
  return (
    <>
      <rect x="6.6" y="0.4" width="2.8" height="10" rx="0.3" fill="#fbfaf4" stroke="#8a97a8" strokeWidth="0.1" />
      <rect x="7.86" y={Y(T)} width="0.28" height={10.4 - Y(T)} fill="#d42a1f" />
      {Array.from({ length: 27 }, (_, j) => {
        const v = Math.round(T) - 13 + j;
        const g = v % 10 === 0;
        return (
          <g key={j}>
            <path d={`M7.8 ${Y(v)}h${g ? -1.1 : v % 5 === 0 ? -0.8 : -0.5}`} stroke={ENCRE} strokeWidth={g ? 0.06 : 0.035} />
            {g && (
              <Texte x={8.85} y={Y(v) + 0.17} t={0.48}>
                {v}
              </Texte>
            )}
          </g>
        );
      })}
      <Texte x={0.5} y={11.4} a="start">Plus petite graduation : 1 °C</Texte>
    </>
  );
}
function Duree({ m, r }) {
  const s = m.series[m.n];
  const ref = m.n * LOTS[m.lot].duree;
  const c = Math.round(ref * 2) / 2;
  const X = (v) => 8 + (v - c) * (m.n === 10 ? 3.4 : 12);
  const pas = m.n === 10 ? 0.5 : 0.1;
  return (
    <>
      <Texte x={8} y={1.2} t={0.55}>{m.n === 10 ? 'Durée de 10 oscillations' : 'Durée d’une oscillation'}</Texte>
      {s.map((v, i) => {
        const barre = m.n === 10 && m.ecartes.includes(i);
        const y = 8 - i * 0.78;
        return (
          <g key={i} opacity={barre ? 0.45 : 1}>
            <path d={`M${X(v)} ${y}V9.2`} stroke="#b9c7d8" strokeWidth="0.03" />
            <circle cx={X(v)} cy={y} r="0.2" fill={barre ? '#c0392b' : '#1553c1'} />
            <Texte x={X(v) + (X(v) > 13.5 ? -0.35 : 0.35)} y={y + 0.15} t={0.42} a={X(v) > 13.5 ? 'end' : 'start'}>{`n° ${i + 1} : ${v.toFixed(2).replace('.', ',')}`}</Texte>
          </g>
        );
      })}
      {!s.length && <Texte x={8} y={5.4} g={500}>Aucune mesure pour l’instant</Texte>}
      <path d="M0.8 9.2H15.4" stroke={ENCRE} strokeWidth="0.06" />
      {Array.from({ length: 60 }, (_, j) => c + (j - 30) * pas)
        .filter((v) => X(v) > 0.9 && X(v) < 15.2)
        .map((v) => (
          <g key={v}>
            <path d={`M${X(v)} 9.1v0.25`} stroke={ENCRE} strokeWidth="0.05" />
            <Texte x={X(v)} y={9.85} t={0.4} g={500}>
              {fr(v, 1)}
            </Texte>
          </g>
        ))}
      <Texte x={15.2} y={10.4} t={0.4} a="end">s</Texte>
      {m.moyenne?.juste && r.moyenne && (
        <>
          <path d={`M${X(r.moyenne)} 1.7V9.2`} stroke="#1f9d4d" strokeWidth="0.07" strokeDasharray="0.2 0.12" />
          <Texte x={0.5} y={11.4} a="start" c="#1f7a3f">{`moyenne ${fr(r.moyenne, 2)} s`}</Texte>
        </>
      )}
    </>
  );
}

export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const v = LOTS[m.lot];
  const i = r.instrument.id;
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={`${r.poste.nom} mesurée avec ${r.instrument.nom}`}>
        <rect width="16" height="12" fill="#fdfcf6" />
        {m.grandeur === 'longueur' && <Longueur L={v.longueur} i={i} r={r} />}
        {m.grandeur === 'masse' && <Masse r={r} />}
        {m.grandeur === 'volume' && <Volume V={v.volume} m={m} fin={i === 'eprouvette'} />}
        {m.grandeur === 'temperature' && <Temperature T={v.temperature} fin={i === 'verre'} />}
        {m.grandeur === 'duree' && <Duree m={m} r={r} />}
      </svg>
    </div>
  );
}
