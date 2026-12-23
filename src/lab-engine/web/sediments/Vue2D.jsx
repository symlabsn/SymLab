'use client';
// Vue 2D de l'atelier « origine des roches sédimentaires » : schémas annotés, mêmes gestes et mêmes valeurs.
import { useStore } from 'zustand';
import * as S from '@/lab-engine/models/sediments/modele';
import { resultatTest } from '@/lib/svt/roches';
import { NOM_POSTE, fr, legendesVisibles, vitesseTexte } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="11" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;
const hasard = (g) => () => ((g = (g * 16807) % 2147483647) - 1) / 2147483646;
const TEINTE = { galets: '#a2714a', graviers: '#8d8371', sable: '#e0b65f', limon: '#b08a5b', argile: '#6d7f86' };
const RAYON = { galets: 6, graviers: 3.8, sable: 2.4, limon: 1.6, argile: 1.1 };

/** Lit de la rivière : hauteur du fond selon la position (0 à 1). */
const fond = (s) => (s < 0.6 ? 52 + 86 * (s / 0.6) ** 0.72 : 138 + 44 * Math.min(1, (s - 0.6) / 0.22) ** 0.8);
const X = (s) => 10 + s * 300;
export function SchemaVoyage({ s, res, actions = null }) {
  const pts = Array.from({ length: 61 }, (_, i) => `${X(i / 60)} ${fond(i / 60)}`);
  const mer = 136;
  return (
    <svg className="rs-schema" viewBox="0 0 320 236" role="img" aria-label={`Rivière : débit ${s.debit} m³/s, pente ${fr(s.pente)} %`} data-lache={s.lache}>
      <rect width="320" height="236" rx="14" fill="#e6f1fb" />
      <path d={`M${X(0.56)} ${mer} H310 V${fond(1)} L${pts.slice(34).reverse().join(' L')} Z`} fill="#8cc9e6" />
      <path d={`M${pts.slice(0, 37).join(' L')}`} stroke="#4aa3d6" strokeWidth={3 + s.debit / 110} fill="none" transform="translate(0 -3)" />
      <path d={`M${pts.join(' L')} L310 206 L10 206 Z`} fill="#c9a878" stroke="#7c5e38" strokeWidth="1.4" />
      {S.ZONES.map((z, i) => {
        const m = X((z.de + Math.min(1, z.a)) / 2);
        return (
          <g key={z.id}>
            {i > 0 && <path d={`M${X(z.de)} 30 V206`} stroke="#0a225744" strokeDasharray="4 4" />}
            <T x={m} y="16" fontSize="10">
              {z.nom}
            </T>
            <T x={m} y="28" fontSize="9" fill="#1b6ea8">
              {vitesseTexte(res.vitesses[i])}
            </T>
          </g>
        );
      })}
      {s.lache &&
        S.GRAINS.map((q, k) => {
          const r = hasard(7 + k * 13);
          const d = res.depots[q.id].s;
          return (
            <g key={q.id} data-depot={q.id} data-zone={res.depots[q.id].zone} {...appui(q.nom, actions && (() => actions.suivre(q.id)))}>
              {Array.from({ length: q.id === 'galets' ? 9 : 20 }, (_, i) => {
                const u = Math.min(0.99, Math.max(0.01, d + (r() - 0.5) * 0.09));
                return <circle key={i} cx={X(u)} cy={fond(u) - RAYON[q.id] - r() * 5} r={RAYON[q.id]} fill={TEINTE[q.id]} stroke={s.suivi === q.id ? '#e09a12' : '#4a3a22'} strokeWidth={s.suivi === q.id ? 1.6 : 0.5} />;
              })}
            </g>
          );
        })}
      {S.GRAINS.map((q, i) => (
        <g key={q.id} {...appui(`Suivre : ${q.nom}`, actions && (() => actions.suivre(q.id)))}>
          <circle cx={22 + i * 62} cy="222" r={Math.max(2.4, RAYON[q.id])} fill={TEINTE[q.id]} stroke="#4a3a22" strokeWidth="0.6" />
          <T x={31 + i * 62} y="226" fontSize="9.4" textAnchor="start" fill={s.suivi === q.id ? '#a35c00' : '#0a2257'}>
            {q.nom}
          </T>
        </g>
      ))}
    </svg>
  );
}
/** Contour d'un grain : polygone anguleux qui s'arrondit avec l'usure. */
function contour(cx, cy, R, u, graine) {
  const r = hasard(graine);
  const n = 9;
  const p = Array.from({ length: n }, (_, i) => {
    const a = ((i + (r() - 0.5) * 0.7 * (1 - u)) / n) * 6.283;
    const d = R * (1 - 0.34 * (1 - u) * r()) * (1 - 0.1 * u);
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
  });
  const mi = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const t = 0.5 * u;
  const vers = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  return `M${mi(p[n - 1], p[0]).join(' ')} ${p.map((q, i) => { const [av, ap] = [p[(i + n - 1) % n], p[(i + 1) % n]]; return `L${vers(q, av, t).join(' ')} Q${q.join(' ')} ${vers(q, ap, t).join(' ')}`; }).join(' ')} Z`;
}
const mat = (type) => type === 'rond-mat';
export function SchemaGrains({ s, res, actions = null, sable = null }) {
  const R = { 'non-use': 0, 'emousse-luisant': 0.8, 'rond-mat': 1 };
  return (
    <svg className="rs-schema" viewBox="0 0 320 226" role="img" aria-label={`Grain après ${s.km} km : ${S.TYPES_GRAIN[res.type].nom}`} data-type={res.type}>
      <rect width="320" height="226" rx="14" fill={s.agent === 'eau' ? '#dff0fa' : '#fbf1dc'} />
      <path d={contour(78, 92, 52, res.usure, 41)} fill={s.agent === 'vent' ? '#ddcdaa' : '#efd9a8'} stroke="#80602c" strokeWidth="2" />
      {s.agent === 'eau' && <ellipse cx="60" cy="68" rx="15" ry="7" fill="#fff" opacity={0.15 + 0.8 * res.usure} transform="rotate(-32 60 68)" />}
      {s.agent === 'vent' && Array.from({ length: Math.round(34 * res.usure) }, (_, i) => <circle key={i} cx={78 + 38 * Math.cos(i * 2.4) * Math.sqrt(i / 34)} cy={92 + 38 * Math.sin(i * 2.4) * Math.sqrt(i / 34)} r="1.5" fill="#a98f5c" />)}
      <T x="78" y="166">{`${s.km.toLocaleString('fr-FR')} km, ${s.agent === 'eau' ? 'dans l’eau' : 'avec le vent'}`}</T>
      <T x="78" y="182" fill="#a35c00">
        {S.TYPES_GRAIN[res.type].nom}
      </T>
      {S.SABLES.map((q, i) => {
        const [cx, cy] = [[194, 46], [274, 96], [194, 150]][i];
        const juste = s.sables[q.id] === q.reponse;
        return (
          <g key={q.id} data-loupe={q.id} {...appui(`Sable ${q.numero}`, actions && (() => actions.sable(q.id)))}>
            <circle cx={cx} cy={cy} r="35" fill="#1c2430" stroke={juste ? '#2f9e58' : sable === q.id ? '#e09a12' : '#8b98a8'} strokeWidth="5" />
            {[[-15, -13], [11, -17], [-19, 11], [5, 5], [21, 9], [-2, 24]].map(([x, y], k) => (
              <g key={k}>
                <path d={contour(cx + x, cy + y, 9.6, R[q.reponse], 17 + k * 7 + i)} fill={mat(q.reponse) ? '#d9c7a0' : '#f3dfb0'} />
                {q.reponse === 'emousse-luisant' && <ellipse cx={cx + x - 3} cy={cy + y - 3.5} rx="3" ry="1.6" fill="#fff" />}
              </g>
            ))}
            <T x={cx} y={cy + 49} fontSize="10">
              {juste ? q.nom.replace('Sable ', '').replace(/^./, (c) => c.toUpperCase()) : `Sable ${q.numero}`}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
const COULEUR = { galets: '#a98b69', sable: '#e3b965', argile: '#8a9197', coquilles: '#f2e4c4', sel: '#ffffff' };
export function SchemaBassin({ s, res, actions = null, choisi = null }) {
  const PX = 2.9;
  const bas = 194;
  const l = legendesVisibles(s, res);
  const haut = res.strates.at(-1)?.a ?? 0;
  const charge = (s.enfoui / S.ENFOUISSEMENT_MAX) * 34;
  return (
    <svg className="rs-schema" viewBox="0 0 320 232" role="img" aria-label={`Bassin : ${l.map((x) => x.nom).join(', ') || 'vide'}`} data-couches={s.pile.length}>
      <rect width="320" height="232" rx="14" fill="#e6f1fb" />
      {s.enfoui === 0 && <rect x="24" y={s.pile.at(-1) === 'sel' ? bas - haut * PX - 9 : 34} width="164" height={s.pile.at(-1) === 'sel' ? 9 : bas - 34 - haut * PX} fill="#8cc9e6" opacity="0.8" />}
      {s.enfoui > 0 && <rect x="24" y={bas - haut * PX - charge} width="164" height={charge} fill="#b9a183" />}
      {res.strates.map((x, k) => {
        const r = hasard(3 + k * 11);
        const [y, h] = [bas - x.a * PX, (x.a - x.de) * PX];
        const n = { galets: 20, sable: 60, argile: 0, coquilles: 16, sel: 16 }[x.type];
        return (
          <g key={k} data-couche={`c${k}`} data-type={x.type} {...appui(l[k].nom, actions && (() => actions.legende(`c${k}`)))}>
            <rect x="24" y={y} width="164" height={h} fill={COULEUR[x.type]} stroke={choisi === `c${k}` ? '#e09a12' : '#7c6a50'} strokeWidth={choisi === `c${k}` ? 3 : 0.8} />
            {x.type === 'argile' && [0.25, 0.5, 0.75].map((t) => <path key={t} d={`M24 ${y + h * t} H188`} stroke="#5d656c" strokeWidth="0.8" />)}
            {Array.from({ length: n }, (_, i) => {
              const [cx, cy] = [30 + r() * 152, y + 3 + r() * Math.max(0, h - 6)];
              if (x.type === 'galets') return <ellipse key={i} cx={cx} cy={cy} rx="6" ry="4" fill="#c7ab86" stroke="#6d5335" strokeWidth="0.8" />;
              if (x.type === 'coquilles') return <path key={i} d={`M${cx - 5} ${cy + 2} a5 5 0 0 1 10 0 Z M${cx} ${cy + 2} v-4`} fill="#fff" stroke="#a98d5c" strokeWidth="0.8" />;
              if (x.type === 'sel') return <rect key={i} x={cx - 3} y={cy - 2.5} width="5" height="5" fill="#eef6fb" stroke="#94b3c6" strokeWidth="0.8" />;
              return <circle key={i} cx={cx} cy={cy} r="1" fill="#96702a" />;
            })}
          </g>
        );
      })}
      <path d={`M24 34 V${bas} H188 V34`} fill="none" stroke="#0a2257" strokeWidth="2" />
      {l.map((x, k) => {
        const y = bas - ((res.strates[k].de + res.strates[k].a) / 2) * PX;
        return (
          <T key={x.id} x="194" y={y + 3.5} fontSize="9.4" textAnchor="start" fill={choisi === x.id ? '#a35c00' : '#0a2257'}>
            {x.nom}
          </T>
        );
      })}
      <T x="160" y="215">{s.pile.length ? `${fr(haut)} m de couches · enfoui à ${s.enfoui.toLocaleString('fr-FR')} m` : 'Bassin vide : choisis un dépôt'}</T>
    </svg>
  );
}
export function SchemaRoches({ s, actions = null, joue = 0 }) {
  const TE = { gres: '#d99a5b', argile: '#858d94', calcaire: '#eadbb6', craie: '#fafaf5', 'sel-gemme': '#e9f4fa' };
  const r = hasard(23);
  const test = joue ? s.test : null;
  const bulles = test === 'acide' && resultatTest(s.roche, 'acide').observation.startsWith('Eff');
  return (
    <svg className="rs-schema" viewBox="0 0 320 220" role="img" aria-label={`Roche examinée : ${S.roche(s.roche).nom}`} data-roche={s.roche} data-test={test ?? ''}>
      <rect width="320" height="220" rx="14" fill="#eef4fb" />
      {S.ROCHES.map((q, i) => (
        <g key={q.id} data-choix={q.id} {...appui(q.nom, actions && (() => actions.roche(q.id)))}>
          <path d={contour(36 + i * 62, 34, 20, q.id === 'sel-gemme' ? 0 : 0.5, 9 + i)} fill={TE[q.id]} stroke={s.roche === q.id ? '#e09a12' : '#7c6a50'} strokeWidth={s.roche === q.id ? 3.4 : 1.2} />
          <T x={36 + i * 62} y="70" fontSize="9.6">
            {q.nom.split(' ')[0]}
          </T>
          <T x={36 + i * 62} y="82" fontSize="9" fill={s.origines[q.id] === q.origine ? '#1f7a3d' : '#33507f'}>{`${S.testsDe(s, q.id).length}/4`}</T>
        </g>
      ))}
      <ellipse cx="160" cy="190" rx="104" ry="14" fill="#fff" stroke="#c5d2e2" />
      <path d={s.roche === 'sel-gemme' ? 'M104 184 V126 H132 V112 H176 V130 H214 V184 Z' : 'M92 186 Q86 142 122 122 L196 118 Q232 146 226 186 Z'} fill={TE[s.roche]} stroke="#6b5a42" strokeWidth="1.8" />
      {s.roche === 'gres' && Array.from({ length: 110 }, (_, i) => <circle key={i} cx={104 + r() * 112} cy={130 + r() * 52} r="1.4" fill="#a5662c" />)}
      {s.roche === 'argile' && [138, 152, 166, 178].map((y) => <path key={y} d={`M${98} ${y} q60 -8 124 0`} stroke="#5d656c" fill="none" />)}
      {s.roche === 'calcaire' && Array.from({ length: 12 }, (_, i) => { const [x, y] = [112 + r() * 96, 136 + r() * 42]; return <path key={i} d={`M${x - 8} ${y} a8 8 0 0 1 16 0 Z M${x} ${y} v-7 M${x} ${y} l-5 -5 M${x} ${y} l5 -5`} fill="#fffaf0" stroke="#a98d5c" />; })}
      {test === 'acide' && <path d="M160 92 q-7 10 0 14 q7 -4 0 -14" fill="#dfe6a0" stroke="#8a9434" />}
      {test === 'eau' && <path d="M160 92 q-7 10 0 14 q7 -4 0 -14" fill="#7cc3ea" stroke="#2c7fb0" />}
      {test === 'eau' && <ellipse cx="160" cy="126" rx="26" ry="8" fill="#3a5f7a" opacity="0.4" />}
      {bulles && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={134 + r() * 52} cy={98 + r() * 28} r={1.6 + r() * 3} fill="#fff" stroke="#8aa3b5" strokeWidth="0.8" />)}
      {test === 'acier' && (
        <>
          <path d="M214 96 L188 124" stroke="#6f7c8b" strokeWidth="5" strokeLinecap="round" />
          {resultatTest(s.roche, 'acier').observation.includes('laisse') && <path d="M132 134 L188 126" stroke="#fff" strokeWidth="3.4" strokeDasharray="1 0" />}
        </>
      )}
      {test === 'loupe' && <path d="M160 150 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 M182 172 l24 22" fill="#ffffff44" stroke="#20304a" strokeWidth="5" strokeLinecap="round" />}
      <T x="160" y="214">{S.roche(s.roche).nom}</T>
    </svg>
  );
}
export const Schemas = ({ s, res, actions = null, extra = {} }) =>
  ({
    voyage: <SchemaVoyage s={s} res={res} actions={actions} />,
    grains: <SchemaGrains s={s} res={res} actions={actions} sable={extra.sable} />,
    bassin: <SchemaBassin s={s} res={res} actions={actions} choisi={extra.choisi} />,
    roches: <SchemaRoches s={s} actions={actions} joue={extra.joue} />,
  })[s.poste];
export default function Vue2D({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[s.poste].toLowerCase()}`}>
      <Schemas s={s} res={res} actions={actions} extra={extra} />
    </div>
  );
}
