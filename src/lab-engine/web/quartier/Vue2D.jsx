'use client';
// Vue 2D de chaque station : plan du quartier et courbe des malades ; chaîne de transmission en
// boucle avec ses barrières ; observation rapprochée (seau d'eau, œuf d'ascaris et corps, eau à traiter).
import { useStore } from 'zustand';
import * as A from '@/lab-engine/models/quartier/atelier';
import { BARRIERES, ETAPES, ORGANES, coupures } from '@/lab-engine/models/quartier/chaine';
import { DUREE, simuler } from '@/lab-engine/models/quartier/modele';
import { COULEUR, GITES, MAISONS, POSTE, PUITS, place } from './disposition';

const POINT = { moustiquaires: '#2f86c5', latrines: '#8a7a63', mains: '#2d9cdb', legumes: '#4f9b3f', eau: '#1553c1' };

function Plan({ q, r, actions }) {
  const X = (x) => 112 + x * 7.1;
  const Y = (z) => 118 + z * 7.6;
  const h = simuler(q).historique;
  const gx = (t) => 246 + (t / DUREE[q.maladie]) * 160;
  const gy = (v) => 200 - (v / 60) * 150;
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Quartier, jour ${q.jour} : ${r.malades} malades`}>
      <rect width="420" height="240" fill="#f7faff" />
      <rect x="6" y="40" width="222" height="158" rx="6" fill="#ecdfc0" />
      <rect x={X(POSTE.x) - 15} y={Y(POSTE.z) - 9} width="30" height="17" fill="#f7f7f2" stroke="#2f9e5b" onClick={() => actions?.toucherPoste()} />
      <path d={`M${X(POSTE.x)} ${Y(POSTE.z) - 5} v9 M${X(POSTE.x) - 4.5} ${Y(POSTE.z) - 0.5} h9`} stroke="#2f9e5b" strokeWidth="2.6" />
      <circle cx={X(PUITS.x)} cy={Y(PUITS.z)} r="6" fill="#9c9c9c" />
      <circle cx={X(PUITS.x)} cy={Y(PUITS.z)} r="4" fill={q.maladie === 'cholera' && r.milieu > 4 ? '#7c7436' : '#5aa7d8'} />
      {q.maladie === 'paludisme' &&
        GITES.map((g, k) => {
          const vide = q.poses.eaux.includes(k);
          return <ellipse key={k} cx={Math.min(222, Math.max(12, X(g.x)))} cy={Y(g.z)} rx={g.type === 'mare' ? 7 : 4} ry={g.type === 'mare' ? 5 : 3} fill={vide ? 'none' : '#4f8fc0'} stroke="#2b5f8a" strokeWidth="0.8" strokeDasharray={vide ? '1.5 1.5' : undefined} onClick={() => actions?.toucherGite(k)} data-gite={k} />;
        })}
      {MAISONS.map((m, i) => (
        <g key={i} onClick={() => actions?.toucherMaison(i)} data-maison={i} style={{ cursor: 'pointer' }}>
          <rect x={X(m.x) - 12} y={Y(m.z) - 9} width="24" height="18" fill="#a9b2b5" stroke="#6f7a7e" strokeWidth="0.7" />
          <line x1={X(m.x) - 12} x2={X(m.x) + 12} y1={Y(m.z)} y2={Y(m.z)} stroke="#87949a" strokeWidth="0.6" />
          {Object.keys(POINT)
            .filter((id) => q.poses[id]?.includes(i))
            .map((id, k) => (
              <circle key={id} cx={X(m.x) - 8 + k * 6} cy={Y(m.z) - 4.6} r="2.3" fill={POINT[id]} stroke="#fff" strokeWidth="0.5" />
            ))}
        </g>
      ))}
      {r.personnes.map((e, i) => {
        const p = place(i, e, { repos: q.maladie !== 'ascaridiase' });
        const x = p.marche ? p.marche.x + 1.2 : p.x;
        const z = p.marche ? p.marche.z + 0.35 : p.z;
        return <circle key={i} cx={X(x)} cy={Y(z)} r="2.4" fill={COULEUR[e]} stroke="#55607a" strokeWidth="0.5" />;
      })}
      {[0, 20, 40, 60].map((v) => (
        <g key={v}>
          <line x1="246" x2="408" y1={gy(v)} y2={gy(v)} stroke={v ? '#dfe7f3' : '#0a2257'} />
          <text x="243" y={gy(v) + 3} textAnchor="end" className="pv-dim">
            {v}
          </text>
        </g>
      ))}
      <polyline points={h.map((d) => `${gx(d.jour)},${gy(d.malades)}`).join(' ')} fill="none" stroke="#d64545" strokeWidth="2" />
      <polyline points={h.map((d) => `${gx(d.jour)},${gy(d.cas)}`).join(' ')} fill="none" stroke="#0a2257" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="246" y="38" className="pv-dim">
        rouge : malades · pointillés : cas cumulés
      </text>
      <text x="408" y="213" textAnchor="end" className="pv-dim">
        {DUREE[q.maladie]} jours
      </text>
      <text x="10" y="30" className="pv-titre">
        Jour {q.jour}
      </text>
      <text x="10" y="212" className="pv-dim">
        blanc : sain · orange : malade · vert : guéri
      </text>
      <text x="10" y="224" className="pv-dim">
        point coloré sur un toit : mesure installée
      </text>
    </svg>
  );
}

const couper = (t, n = 24) =>
  t.split(' ').reduce((l, m) => {
    if (l.length && `${l.at(-1)} ${m}`.length <= n) l[l.length - 1] += ` ${m}`;
    else l.push(m);
    return l;
  }, []);
function Boucle({ q, actions }) {
  const l = ETAPES[q.maladie];
  const P = (k) => {
    const a = -Math.PI / 2 + (k / l.length) * Math.PI * 2;
    return [210 + Math.cos(a) * 128, 122 + Math.sin(a) * 82];
  };
  return (
    <svg viewBox="0 0 420 250" className="am-paillasse" role="img" aria-label={`Chaîne de transmission, étape ${q.chaine.etape + 1} : ${l[q.chaine.etape].titre}`}>
      <defs>
        <marker id="qs-fleche" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#1553c1" />
        </marker>
      </defs>
      <rect width="420" height="250" fill="#f7faff" />
      {l.map((e, k) => {
        const [x1, y1] = P(k);
        const [x2, y2] = P((k + 1) % l.length);
        const coupe = coupures(q.maladie, q.chaine, k).length > 0 || coupures(q.maladie, q.chaine, (k + 1) % l.length).length > 0;
        const f = (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
        const [a, b] = f(0.34);
        const [c, d] = f(0.68);
        return (
          <g key={e.id}>
            <line x1={a} y1={b} x2={c} y2={d} stroke={coupe ? '#c9d4e6' : '#1553c1'} strokeWidth="2.4" markerEnd={coupe ? undefined : 'url(#qs-fleche)'} strokeDasharray={coupe ? '3 3' : undefined} />
            {coupe && <path d={`M${(a + c) / 2 - 5} ${(b + d) / 2 - 5} l10 10 m0 -10 l-10 10`} stroke="#c0392b" strokeWidth="2.6" />}
          </g>
        );
      })}
      {l.map((e, k) => {
        const [x, y] = P(k);
        const ici = k === q.chaine.etape;
        const vu = q.chaine.vues.includes(e.id);
        const t = couper(vu ? e.titre : '?', 20);
        return (
          <g key={e.id} onClick={() => actions?.allerEtape(k)} style={{ cursor: vu ? 'pointer' : 'default' }}>
            <rect x={x - 58} y={y - 20} width="116" height="40" rx="9" fill={ici ? '#1553c1' : '#fff'} stroke="#1553c1" strokeWidth="1.4" />
            {t.map((m, i) => (
              <text key={i} x={x} y={y + 3.4 + (i - (t.length - 1) / 2) * 11} textAnchor="middle" fontSize="9.4" fill={ici ? '#fff' : '#0a2257'}>
                {i === 0 ? `${k + 1}. ${m}` : m}
              </text>
            ))}
          </g>
        );
      })}
      <text x="210" y="112" textAnchor="middle" className="pv-dim">
        Barrières en place :
      </text>
      <text x="210" y="126" textAnchor="middle" fontSize="9.4" fill="#0a2257">
        {q.chaine.barrieres.length ? `${q.chaine.barrieres.length} sur ${BARRIERES[q.maladie].length}` : 'aucune'}
      </text>
    </svg>
  );
}

function Seau2D({ g }) {
  const p = A.peuplement(g);
  const s = A.stadeMoustique(g.jour);
  const n = p.oeuf || p.larve || p.nymphe;
  const x = (i) => 122 + ((i * 37) % 172);
  const k = s.id === 'larve' ? 0.45 + 0.55 * Math.min(1, (g.jour - 2) / 6) : 1;
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Seau d’eau, jour ${g.jour} : ${s.nom}`}>
      <rect width="420" height="240" fill="#f7faff" />
      {g.eau !== 'videe' && <path d="M108 100 L312 100 L300 205 L120 205 z" fill="#c4d8c0" />}
      <path d="M100 60 L120 207 L300 207 L320 60" fill="none" stroke="#c98f1f" strokeWidth="6" />
      {g.eau === 'couverte' && <rect x="92" y="50" width="236" height="9" rx="3" fill="#3e86c4" />}
      {Array.from({ length: n }, (_, i) =>
        s.id === 'oeuf' ? (
          <ellipse key={i} cx={x(i)} cy="99" rx="3.4" ry="1.5" fill="#222" />
        ) : s.id === 'larve' ? (
          <g key={i} transform={`translate(${x(i)} ${103 + (i % 4 === 0 ? 34 : 0)}) scale(${k})`} fill="none" stroke="#5a4a2a" strokeWidth="3">
            <path d="M-11 0 H8" />
            <circle cx="11" cy="0" r="2.6" fill="#5a4a2a" />
          </g>
        ) : (
          <path key={i} d={`M${x(i)} 103 a 6 6 0 1 1 5 9 q 6 3 3 9`} fill="none" stroke="#5a4a2a" strokeWidth="3.4" />
        ),
      )}
      {Array.from({ length: p.adulte || p.prisonniers }, (_, i) => (
        <g key={i} transform={`translate(${p.prisonniers ? x(i) : 60 + ((i * 53) % 300)} ${p.prisonniers ? 74 + (i % 3) * 8 : 14 + (i % 4) * 9})`} stroke="#3b2f22" fill="none">
          <path d="M-7 2 L5 -2" strokeWidth="2.6" />
          <path d="M0 0 L-6 -7 M1 0 L5 -8" strokeWidth="1" />
        </g>
      ))}
      <text x="14" y="32" className="pv-titre">
        Jour {g.jour}
      </text>
      <text x="210" y="228" textAnchor="middle" className="pv-dim">
        {p.adulte ? `${p.adulte} adultes envolés` : p.prisonniers ? `${p.prisonniers} adultes enfermés` : n ? `${n} ${s.nom}` : 'aucun moustique'}
      </text>
    </svg>
  );
}

function Sol2D({ s, choisi, actions }) {
  const m = A.maturation(s);
  const bloque = A.dureeMaturation(s) === Infinity;
  const n = [1, 2, 4, 8, 16, 32][Math.min(5, Math.floor(Math.min(1, m / 0.7) * 5.99))];
  const R = bloque ? 30 - Math.min(1, s.jour / 21) * 11 : 30 / Math.sqrt(n) + (n > 1 ? 2 : 0);
  const O = { bouche: [327, 44], gorge: [327, 66], poumons: [327, 92], foie: [316, 122], estomac: [342, 126], intestin: [328, 158] };
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`Œuf d’ascaris dans le sol, jour ${s.jour} : ${A.stadeOeuf(m)}`}>
      <rect width="420" height="240" fill="#f7faff" />
      <rect x="14" y="52" width="230" height="150" fill={s.humide ? '#7c5d3f' : '#d2b184'} />
      {Array.from({ length: 60 }, (_, i) => {
        const x = 22 + ((i * 47) % 214);
        const y = 60 + ((i * 29) % 134);
        return Math.hypot(x - 129, (y - 127) * 0.85) > 62 ? <circle key={i} cx={x} cy={y} r={3 + (i % 5)} fill={s.humide ? '#5d432b' : '#b98f5c'} /> : null;
      })}
      <path d="M14 52 h230" stroke="#4f8f2e" strokeWidth={s.ombre ? 6 : 1.5} />
      {!s.ombre && <circle cx="222" cy="26" r="13" fill="#ffc928" />}
      <text x="14" y="42" className="pv-dim">
        sol {s.humide ? 'humide' : 'sec'}, {s.chaud ? 'chaud' : 'frais'}, {s.ombre ? 'à l’ombre' : 'au soleil'}
      </text>
      <ellipse cx="129" cy="127" rx="46" ry="56" fill="#f3e6bd" stroke="#a06a26" strokeWidth="9" strokeDasharray="7 2.5" />
      {m < 0.7 || bloque ? (
        Array.from({ length: n }, (_, i) => {
          const a = i * 2.4;
          const d = n === 1 ? 0 : 5.4 * Math.sqrt(i + 0.6) * (n < 9 ? 1.5 : 0.98);
          return <circle key={i} cx={129 + Math.cos(a) * d} cy={127 + Math.sin(a) * d * 1.2} r={R} fill={bloque && s.jour > 8 ? '#8f6d52' : '#dba57f'} stroke="#7a3b5a" strokeWidth="0.8" />;
        })
      ) : (
        <path d="M129 96 C160 96 162 158 130 158 C102 158 104 112 130 112 C148 112 148 142 131 142" fill="none" stroke="#c98d63" strokeWidth={6 + 3 * (1 - m)} strokeLinecap="round" />
      )}
      <text x="129" y="218" textAnchor="middle" fontSize="10" fill="#0a2257">
        Jour {s.jour} : {bloque && s.jour ? 'l’œuf ne mûrit pas' : A.stadeOeuf(m)}
      </text>
      {/* Corps : organes à toucher. */}
      <path d="M327 22 a19 21 0 0 1 9 39 v8 q32 4 34 26 l5 74 h-14 l-6 -52 v88 h-56 v-88 l-6 52 h-14 l5 -74 q2 -22 34 -26 v-8 a19 21 0 0 1 9 -39" fill="#e3eefb" stroke="#8aa6cc" />
      {Object.entries(O).map(([k, [x, y]]) => {
        const on = choisi === k;
        const p = { fill: on ? '#1553c1' : { bouche: '#c76a5c', gorge: '#d9b9a8', poumons: '#e7a9a1', foie: '#8d3a2c', estomac: '#dc7f70', intestin: '#e2957f' }[k], stroke: s.parties.includes(k) ? '#0a2257' : 'none', onClick: () => actions?.partie(k), 'data-organe': k, style: { cursor: 'pointer' } };
        if (k === 'poumons') return <g key={k} {...p}><ellipse cx={x - 13} cy={y + 4} rx="9" ry="17" /><ellipse cx={x + 13} cy={y + 4} rx="9" ry="17" /></g>;
        if (k === 'intestin') return <rect key={k} {...p} x={x - 19} y={y - 15} width="38" height="30" rx="11" />;
        if (k === 'gorge') return <rect key={k} {...p} x={x - 3.5} y={y - 14} width="7" height="27" rx="3" />;
        return <ellipse key={k} {...p} cx={x} cy={y} rx={k === 'bouche' ? 6 : 12} ry={k === 'bouche' ? 3.4 : 8} />;
      })}
      <text x="327" y="230" textAnchor="middle" className="pv-dim">
        {choisi ? ORGANES[choisi].nom : 'touche un organe'}
      </text>
    </svg>
  );
}

function Eau2D({ e }) {
  const x = A.qualiteEau(e);
  const n = e.vu ? x.vibrions : 0;
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="img" aria-label={`${A.nomEau(e)} : ${x.claire ? 'claire' : 'trouble'}, ${e.vu ? `${x.vibrions} vibrions vivants` : 'pas encore regardée'}`}>
      <rect width="420" height="240" fill="#f7faff" />
      <text x="16" y="40" className="pv-dim">
        échantillon
      </text>
      <path d="M30 60 v118 q0 10 10 10 h70 q10 0 10 -10 v-118" fill="none" stroke="#7d93b8" strokeWidth="3" />
      <path d="M32 86 v91 q0 9 9 9 h68 q9 0 9 -9 v-91 z" fill="#bfe2f2" />
      <path d="M32 86 v91 q0 9 9 9 h68 q9 0 9 -9 v-91 z" fill="#8d6b37" opacity={Math.min(0.95, x.trouble * 1.1)} />
      {Array.from({ length: Math.round(x.trouble * 40) }, (_, i) => (
        <circle key={i} cx={38 + ((i * 31) % 74)} cy={92 + ((i * 53) % 88)} r="1.5" fill="#5b4220" />
      ))}
      <text x="75" y="206" textAnchor="middle" fontSize="10" fill="#0a2257">
        {x.claire ? 'claire' : 'trouble'}
      </text>
      <path d="M136 124 h34 m-9 -7 l9 7 l-9 7" stroke="#1553c1" strokeWidth="2.6" fill="none" />
      <circle cx="286" cy="124" r="88" fill={e.vu ? '#dcedf6' : '#c4cddc'} stroke="#25304a" strokeWidth="5" />
      {Array.from({ length: n }, (_, i) => {
        const r = 78 * Math.sqrt((i + 0.5) / n);
        const a = i * 2.39996;
        return (
          <g key={i} transform={`translate(${286 + Math.cos(a) * r} ${124 + Math.sin(a) * r}) rotate(${(i * 67) % 360}) scale(0.62)`}>
            <path d="M-8 0 C -4 -7 4 -7 8 -1" stroke="#1d4fa8" strokeWidth="4.6" fill="none" strokeLinecap="round" />
            <path d="M8 -1 q 6 6 11 -1 q 5 -6 10 0" stroke="#1d4fa8" strokeWidth="1.1" fill="none" />
          </g>
        );
      })}
      <text x="286" y="230" textAnchor="middle" fontSize="10" fill="#0a2257">
        {e.vu ? (n ? `${n} vibrions vivants` : 'aucun vibrion vivant') : 'pas encore regardée au microscope'}
      </text>
      <text x="16" y="24" className="pv-titre">
        {A.nomEau(e)}
      </text>
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const q = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const station = useStore(store, (s) => s.extra?.station ?? 'quartier');
  const partie = useStore(store, (s) => s.extra?.partie ?? null);
  if (station === 'chaine') return <Boucle q={q} actions={actions} />;
  if (station === 'atelier' && q.atelier.type === 'gite') return <Seau2D g={q.atelier} />;
  if (station === 'atelier' && q.atelier.type === 'sol') return <Sol2D s={q.atelier} choisi={partie} actions={actions} />;
  if (station === 'atelier' && q.atelier.type === 'eau') return <Eau2D e={q.atelier} />;
  return <Plan q={q} r={r} actions={actions} />;
}
