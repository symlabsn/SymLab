'use client';
// Vue 2D légère (téléphones modestes) : la berge en coupe (air, terre, eau), les trois animaux en
// silhouette ; l'animal choisi est placé dans le milieu de l'essai s'il peut s'y déplacer. Couche
// « Organes » ou « Squelette » : bras en bleu, avant-bras en vert, main (ou caudale) en orange.
import { useStore } from 'zustand';
import * as M from '@/lab-engine/models/membres/modele';

const W = 440;
const H = 260;
const SOL = 150;
const RIVE = 250;
const SEG = ['#2f6fe0', '#22a447', '#f08a1c'];
const ZONES = { terre: [120, SOL], air: [150, 62], eau: [345, 205] };

function Cheval({ couleurs, os }) {
  const c = (k, d) => (couleurs ? SEG[k] : d);
  const patte = (x, k) => (
    <g key={x}>
      <polyline points={`${x},-46 ${x - 3},-30`} stroke={c(0, '#6b3f22')} strokeWidth={os ? 3 : 7} strokeLinecap="round" fill="none" />
      <polyline points={`${x - 3},-30 ${x - 1},-14`} stroke={c(1, '#5a3420')} strokeWidth={os ? 3 : 5} strokeLinecap="round" fill="none" />
      <polyline points={`${x - 1},-14 ${x},-2`} stroke={c(2, '#2b211b')} strokeWidth={os ? 2.5 : 3.5} strokeLinecap="round" fill="none" />
      <rect x={x - 3} y={-3} width="6" height="3" fill={k === 2 && couleurs ? SEG[2] : '#1c1814'} />
    </g>
  );
  return (
    <g>
      {[-30, -22].map((x) => patte(x, 0))}
      {[18, 24].map((x) => patte(x, 0))}
      <path d="M-36 -48 Q-40 -66 -20 -66 L18 -66 Q32 -68 34 -54 Q36 -44 22 -42 L-26 -42 Q-36 -42 -36 -48 Z" fill={os ? 'none' : '#7a4524'} stroke={os ? '#8d949d' : 'none'} strokeDasharray={os ? '3 2' : undefined} />
      <path d="M26 -62 L40 -86 L50 -84 L36 -56 Z" fill={os ? 'none' : '#7a4524'} stroke={os ? '#8d949d' : 'none'} strokeDasharray={os ? '3 2' : undefined} />
      <path d="M40 -86 L56 -76 L54 -71 L42 -76 Z" fill={os ? 'none' : '#6b3c20'} stroke={os ? '#8d949d' : 'none'} />
      <path d="M-36 -60 Q-46 -50 -44 -34" stroke="#241a14" strokeWidth="4" fill="none" />
      {os && <polyline points="-34,-60 0,-63 30,-60 44,-84" stroke="#d9d2c3" strokeWidth="2.5" fill="none" />}
    </g>
  );
}

function Pigeon({ couleurs, os, vol }) {
  const c = (k, d) => (couleurs ? SEG[k] : d);
  const aile = vol ? [[0, -6], [-6, -24], [-2, -40], [6, -54]] : [[2, -6], [-6, -4], [-16, -6], [-26, -4]];
  return (
    <g>
      {!vol && <path d="M-2 -2 L-4 6 M4 -2 L6 6" stroke="#c34a52" strokeWidth="2" />}
      <ellipse cx="0" cy="-8" rx="16" ry="8" fill={os ? 'none' : '#8f97a3'} stroke={os ? '#8d949d' : 'none'} strokeDasharray={os ? '3 2' : undefined} />
      <path d="M-16 -8 L-30 -12 L-30 -4 Z" fill={os ? 'none' : '#5f6672'} />
      <circle cx="14" cy="-16" r="6" fill={os ? 'none' : '#5e6a76'} stroke={os ? '#8d949d' : 'none'} />
      <path d="M19 -16 L25 -15 L19 -13 Z" fill="#3b3a38" />
      {!os && (vol ? [0, 1, 2, 3, 4].map((k) => <line key={k} x1={-4 + k * 2} y1={-30 - k * 5} x2={-14 + k * 4} y2={-26 - k * 6} stroke="#9aa2ad" strokeWidth="3" />) : null)}
      {aile.slice(1).map((p, k) => (
        <line key={k} x1={aile[k][0]} y1={aile[k][1]} x2={p[0]} y2={p[1]} stroke={c(k, '#6d7480')} strokeWidth={os ? 2 : 4} strokeLinecap="round" />
      ))}
    </g>
  );
}

function Tilapia({ couleurs, os }) {
  return (
    <g>
      <path d="M-22 0 L-36 -12 L-36 12 Z" fill={couleurs ? SEG[2] : '#7f8a74'} opacity={os ? 0.5 : 1} />
      <path d="M-14 -12 Q4 -26 18 -10 L-10 -10 Z" fill={couleurs ? SEG[0] : '#6e7a64'} opacity={os ? 0.5 : 0.9} />
      <path d="M-10 10 Q2 18 8 10 Z" fill={couleurs ? SEG[0] : '#6e7a64'} opacity={os ? 0.5 : 0.9} />
      <ellipse cx="0" cy="0" rx="24" ry="13" fill={os ? 'none' : '#8b977e'} stroke={os ? '#8d949d' : 'none'} strokeDasharray={os ? '3 2' : undefined} />
      <path d="M6 2 Q12 10 4 10 Z" fill={couleurs ? SEG[1] : '#a2ad92'} />
      <circle cx="15" cy="-3" r="2.5" fill="#1e1e1e" />
      {os && <line x1="-22" y1="0" x2="14" y2="-2" stroke="#d9d2c3" strokeWidth="2.5" />}
    </g>
  );
}

const DESSIN = { cheval: Cheval, pigeon: Pigeon, tilapia: Tilapia };

export default function Vue2D({ store }) {
  const s = useStore(store, (x) => x.montage);
  const r = useStore(store, (x) => x.resultat);
  const sel = M.animal(s.animal);
  const zoneSel = M.possible(sel, s.milieu) ? s.milieu : sel.milieu;
  const couleurs = s.couche !== 'entier';
  const os = s.couche === 'squelette';
  const al = M.allureDe(sel, s.milieu, s.allure);
  const places = M.ANIMAUX_IDS.map((id) => {
    const a = M.animal(id);
    if (id === s.animal) return { id, zone: zoneSel, dx: 0 };
    return { id, zone: a.milieu, dx: a.milieu === zoneSel ? (a.milieu === 'eau' ? -70 : 120) : 0 };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="am-paillasse mb-coupe" role="img" aria-label={`Berge en coupe : ${sel.nom} dans le ${M.NOM_MILIEU[zoneSel]}`}>
      <defs>
        <linearGradient id="mb-ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fc8ee" />
          <stop offset="1" stopColor="#e8f2fb" />
        </linearGradient>
        <linearGradient id="mb-eau" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f9fb2" />
          <stop offset="1" stopColor="#1f4d5e" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#mb-ciel)" />
      <path d={`M0 ${SOL} L${RIVE} ${SOL} L${RIVE + 20} ${SOL + 30} L${RIVE + 20} ${H} L0 ${H} Z`} fill="#b07a4a" />
      <rect x="0" y={SOL - 3} width={RIVE} height="5" fill="#9aa65a" />
      <rect x={RIVE} y={SOL + 8} width={W - RIVE} height={H - SOL - 8} fill="url(#mb-eau)" opacity="0.92" />
      <path d={`M${RIVE + 20} ${H} L${RIVE + 20} ${SOL + 30} L${W} ${H - 18} L${W} ${H} Z`} fill="#6e5236" />
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <line x1={20 + k * 50} x2={20 + k * 50} y1={SOL} y2={SOL - 14} stroke="#5a4632" strokeWidth="2" />
          <text x={22 + k * 50} y={SOL - 16} fontSize="8" fill="#3a2e22">
            {k * 5} m
          </text>
        </g>
      ))}
      {places.map(({ id, zone, dx }) => {
        const Dessin = DESSIN[id];
        const [x, y0] = ZONES[zone];
        // Le cheval qui nage a le corps dans l'eau et la tête dehors.
        const y = id === 'cheval' && zone === 'eau' ? y0 + 25 : y0;
        const choisi = id === s.animal;
        return (
          <g key={id} transform={`translate(${x + dx} ${y}) scale(${id === 'cheval' ? 1 : 1.25})`} opacity={choisi ? 1 : 0.55} data-place={`${id}-${zone}`}>
            <Dessin couleurs={choisi && couleurs} os={choisi && os} vol={zone === 'air'} />
          </g>
        );
      })}
      <text x="12" y="20" className="pv-titre">
        {sel.nom} · {M.COURT_MILIEU[s.milieu]}
      </text>
      <text x={W - 12} y="20" textAnchor="end" className="pv-dim">
        {!r.possible ? 'impossible' : al ? `${al.nom} · ${M.texteKmh(M.kmh(al.vitesse))}` : 'au repos'}
      </text>
      {couleurs && (
        <g fontSize="8" transform={`translate(12 ${H - 10})`}>
          {['bras', 'avant-bras', 'main / caudale'].map((t, k) => (
            <g key={t} transform={`translate(${k * 70} 0)`}>
              <rect y="-6" width="8" height="6" fill={SEG[k]} />
              <text x="11" y="0" fill="#fff">
                {t}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
