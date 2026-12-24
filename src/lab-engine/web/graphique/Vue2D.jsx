'use client';
// Vues à plat : à gauche la plaque, le récipient vu en coupe ou le tableau saisi ; à droite le
// tableau blanc où l'on pose et fait glisser ses points.
import { useRef, useState } from 'react';
import * as G from '@/lab-engine/models/graphique/modele';
import { COULEUR, FAUX, HT, LT, R, depuisTableau, fr, useRepere, versTableau } from './repere';

function Plaque({ g }) {
  const u = 44;
  const b = 20 + 6 * u;
  return (
    <svg viewBox="0 0 304 370" className="am-paillasse" role="img" aria-label={`Plaque carrée de côté ${fr(g.cote)} cm`}>
      <rect x="20" y="20" width={6 * u} height={6 * u} fill="#fbfdff" stroke="#8fa3bd" />
      <rect x="20" y={b - g.cote * u} width={g.cote * u} height={g.cote * u} fill="#f6c75a" stroke="#c0392b" strokeWidth="4" data-plaque="" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} stroke="#8fa3bd" strokeOpacity="0.6">
          <line x1={20 + i * u} x2={20 + i * u} y1="20" y2={b} />
          <line y1={20 + i * u} y2={20 + i * u} x1="20" x2={20 + 6 * u} />
        </g>
      ))}
      {[`côté : ${fr(g.cote)} cm`, `périmètre (fil rouge) : ${fr(G.valeur('perimetre', g.cote))} cm`, `aire : ${fr(G.valeur('aire', g.cote))} cm²`].map((t, i) => (
        <text key={t} x="20" y={b + 24 + i * 24} fontSize="17" fontWeight="700" fill="#0a2257">
          {t}
        </text>
      ))}
    </svg>
  );
}

function Recipient({ g }) {
  const u = 3.3; // px par cm
  const sol = 300;
  const h = G.hauteur(g.recipient, g.minutes);
  const c = 152;
  const demi = (y) => (g.recipient === 'bassine' ? G.BASSINE.r0 + G.BASSINE.pente * y : 28) * u;
  const haut = g.recipient === 'bassine' ? G.BASSINE.haut : G.FUT.haut;
  return (
    <svg viewBox="0 0 304 370" className="am-paillasse" role="img" aria-label={`${G.SERIES[g.recipient].nom} : ${fr(h)} cm après ${g.minutes} min`}>
      <path d={`M${c - demi(0)} ${sol}L${c - demi(h)} ${sol - h * u}H${c + demi(h)}L${c + demi(0)} ${sol}Z`} fill="#6cc0e8" data-eau="" />
      <path d={`M${c - demi(haut)} ${sol - haut * u}L${c - demi(0)} ${sol}H${c + demi(0)}L${c + demi(haut)} ${sol - haut * u}`} fill="none" stroke="#0a2257" strokeWidth="5" strokeLinejoin="round" />
      <path d={`M${c + 30} 60H${c}V88`} fill="none" stroke="#8c9196" strokeWidth="14" strokeLinejoin="round" />
      <rect x={c + 24} y="20" width="16" height="70" fill="#8c9196" />
      {/* Règle plongée dans l'eau. */}
      <rect x={c + 26} y={sol - 46 * u} width="26" height={46 * u} fill="#fff6d8" stroke="#8a5a2e" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <line x1={c + 26} x2={c + 34} y1={sol - i * 5 * u} y2={sol - i * 5 * u} stroke="#0a2257" strokeWidth="1.5" />
          <text x={c + 50} y={sol - i * 5 * u + 3} fontSize="9.5" textAnchor="end" fontWeight="700" fill="#0a2257">
            {i * 5}
          </text>
        </g>
      ))}
      <line x1={c + 14} x2={c + 62} y1={sol - h * u} y2={sol - h * u} stroke="#d0221c" strokeWidth="3" />
      <text x={c} y={sol + 28} textAnchor="middle" fontSize="17" fontWeight="700" fill="#0a2257">
        {`${g.minutes} min : ${fr(h)} cm d’eau`}
      </text>
      <text x={c} y={sol + 52} textAnchor="middle" fontSize="14" fill="#0a2257">
        {`robinet : ${G.DEBIT} L par minute`}
      </text>
    </svg>
  );
}

function Feuille({ g }) {
  return (
    <svg viewBox="0 0 304 370" className="am-paillasse" role="img" aria-label="Ton tableau de valeurs">
      <rect x="12" y="12" width="280" height="346" rx="6" fill="#fffef6" stroke="#8a5a2e" strokeWidth="3" />
      {[g.libre.nomX, g.libre.nomY].map((t, i) => (
        <text key={i} x={82 + i * 140} y="42" textAnchor="middle" fontSize={t.length > 14 ? 11 : 15} fontWeight="700" fill={i ? COULEUR.libre : '#0a2257'}>
          {t}
        </text>
      ))}
      {g.libre.colonnes.map((c, i) => (
        <g key={i}>
          <line x1="12" x2="292" y1={56 + i * 43} y2={56 + i * 43} stroke="#9db0cb" />
          {[c.x, c.y].map((v, k) => (
            <text key={k} x={82 + k * 140} y={84 + i * 43} textAnchor="middle" fontSize="20" fontWeight="700" fill={k ? COULEUR.libre : '#0a2257'}>
              {v === null ? '·' : fr(v)}
            </text>
          ))}
        </g>
      ))}
      <line x1="152" x2="152" y1="12" y2="358" stroke="#9db0cb" />
    </svg>
  );
}

const FLECHES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
function Point({ g, p, serie, choisi, svg, actions }) {
  const [vers, setVers] = useState(null);
  const geste = useRef(null);
  const lire = (e) => {
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    return depuisTableau(g, q.x, q.y);
  };
  const q = vers ?? p;
  const [X, Y] = versTableau(g, q);
  const visee = (e) => {
    const c = lire(e);
    return G.viser(g, c.x, c.y);
  };
  // La position finale est lue au relâchement : un geste rapide ne perd pas son dernier déplacement.
  const fin = (e) => {
    if (geste.current.bouge) actions.glisser(p.x, visee(e));
    else actions.choisir(choisi === p.x ? null : p.x);
    geste.current = null;
    setVers(null);
  };
  return (
    <g
      transform={`translate(${X} ${Y})`}
      tabIndex={0}
      role="button"
      aria-label={`Point (${fr(q.x)} ; ${fr(q.y)}) : fais-le glisser, ou utilise les flèches`}
      style={{ cursor: 'grab', touchAction: 'none' }}
      data-point={`${serie}-${p.x}`}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        geste.current = { x: e.clientX, y: e.clientY, bouge: false };
      }}
      onPointerMove={(e) => {
        const s = geste.current;
        if (!s || (!s.bouge && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 4)) return;
        s.bouge = true;
        setVers(visee(e));
      }}
      onPointerUp={(e) => geste.current && fin(e)}
      onPointerCancel={() => {
        geste.current = null;
        setVers(null);
      }}
      onKeyDown={(e) => {
        const f = FLECHES[e.key];
        if (f) {
          e.preventDefault();
          actions.glisser(p.x, { x: p.x + (f[0] * g.pasX) / 2, y: p.y + (f[1] * g.pasY) / 10 });
        } else if (e.key === 'Enter') actions.choisir(p.x);
      }}
    >
      <circle r="44" fill="transparent" />
      <circle r="17" fill={G.juste(serie, q) ? COULEUR[serie] : FAUX} stroke={choisi === p.x ? '#f5b000' : '#fff'} strokeWidth="6" />
      {vers && (
        <text y="-34" textAnchor="middle" fontSize="34" fontWeight="700" fill="#13264d">
          {`(${fr(q.x)} ; ${fr(q.y)})`}
        </text>
      )}
    </g>
  );
}

function Tableau({ g, choisi, formes, actions }) {
  const svg = useRef(null);
  const serie = G.serieCourante(g);
  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${LT} ${HT}`}
      className="am-paillasse"
      role="group"
      aria-label={`Repère : ${G.SERIES[serie].nom}, un carreau vertical vaut ${fr(g.pasY)}`}
      data-repere=""
    >
      <rect width={LT} height={HT} rx="16" fill="#fbfcfd" stroke="#8c9aab" strokeWidth="12" />
      {formes.map(([f, ...a], i) =>
        f === 'rect' ? (
          <rect key={i} x={a[0]} y={a[1]} width={a[2]} height={a[3]} fill={a[4]} />
        ) : f === 'trait' ? (
          <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke={a[4]} strokeWidth={a[5]} strokeDasharray={a[6] ? '14 13' : undefined} strokeLinecap="round" />
        ) : f === 'texte' ? (
          <text key={i} x={a[0]} y={a[1]} fontSize={a[2]} fill={a[4]} textAnchor={a[5]} dominantBaseline="middle" fontWeight="700">
            {a[3]}
          </text>
        ) : (
          <circle key={i} cx={a[0]} cy={a[1]} r={a[2]} fill={a[3]} />
        ),
      )}
      <rect
        x={R.x}
        y={R.y - R.h}
        width={R.l}
        height={R.h}
        fill="transparent"
        style={{ cursor: 'crosshair' }}
        data-quadrillage=""
        onClick={(e) => {
          const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
          actions.poser(depuisTableau(g, q.x, q.y));
        }}
      />
      {g.points[serie]
        .filter((p) => p.y <= G.yMax(g) && p.x <= G.xMax(g))
        .map((p) => (
          <Point key={p.x} {...{ g, p, serie, choisi, svg, actions }} />
        ))}
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const { g, choisi, formes } = useRepere(store);
  return (
    <div className="gq-plat">
      {g.scene === 'carre' && <Plaque g={g} />}
      {g.scene === 'bassin' && <Recipient g={g} />}
      {g.scene === 'libre' && <Feuille g={g} />}
      <Tableau {...{ g, choisi, formes, actions }} />
    </div>
  );
}
