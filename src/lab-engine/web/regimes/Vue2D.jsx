'use client';
// Vue 2D légère de l'atelier « régimes alimentaires » : planches dessinées à partir des mêmes
// sculptures que la 3D (scripts/sculpture/planches-regimes.mjs). La mâchoire s'ouvre, les outils se
// touchent, la bouchée avance, les intestins se déroulent.
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { INFO, INFO_ALIMENT, PISTE, estDeroule, rapport } from '@/lab-engine/models/regimes/modele';
import { REPERES_2D } from './reperes';
import { metres, nombre } from './affichage';

const cache = new Map();
function usePlanche(id) {
  const [etat, setEtat] = useState({ id: null, p: null });
  useEffect(() => {
    let vivant = true;
    if (!cache.has(id)) {
      const c = fetch(`/modeles/regimes/${id}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`planche ${id}`))));
      c.catch(() => cache.delete(id));
      cache.set(id, c);
    }
    cache.get(id).then(
      (p) => vivant && setEtat({ id, p, erreur: false }),
      () => vivant && setEtat({ id, p: null, erreur: true }),
    );
    return () => {
      vivant = false;
    };
  }, [id]);
  return etat.id === id ? etat : { p: null };
}
const attente = (erreur) => <p className="lb-chargement">{erreur ? 'La planche n’a pas pu être chargée. Vérifie ta connexion.' : 'Chargement de la planche…'}</p>;
const bouton = (f, nom) => ({ role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f() });

const ANGLE = { vache: 19, lion: 46, homme: 24, poule: 22, epervier: 26 };
/** Tête d'un animal, mâchoire ouverte et décalée selon les curseurs. */
export function Tete({ id, ouverture = 0, lateral = 0, crane = true, vus = [], choisi = null, onOutil = null, miroir = false }) {
  const { p, erreur } = usePlanche(id);
  if (!p) return attente(erreur);
  if (!p.tete)
    return (
      <svg viewBox={`-20 -10 ${p.corps.w + 170} ${p.corps.h + 130}`} role="img" aria-label="Moustique femelle, vu de côté" className="ra2-tete">
        <image href={`/modeles/regimes/${id}-corps.webp`} width={p.corps.w} height={p.corps.h} />
        {[0.42, 0.55, 0.66].map((x, i) => (
          <path key={x} d={`M${p.corps.w * x} ${p.corps.h * 0.75} q${(i - 1) * 60} -40 ${(i - 1) * 90} 95`} fill="none" stroke="#4a3a28" strokeWidth="5" />
        ))}
        <g {...(onOutil ? bouton(() => onOutil('trompe'), 'Trompe') : {})} data-outil2d="trompe">
          <path d={`M${p.corps.w - 6} ${p.corps.h * 0.6} L${p.corps.w + 120} ${p.corps.h + 90}`} stroke="transparent" strokeWidth="40" />
          <path d={`M${p.corps.w - 6} ${p.corps.h * 0.6} L${p.corps.w + 120} ${p.corps.h + 90}`} stroke={choisi === 'trompe' ? '#1f7bff' : '#3a2a1a'} strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
    );
  const { w, h, pieces, pivots } = p.tete;
  const bouge = (os) => {
    if (os === 'mandG' || os === 'mandD') return `rotate(${(os === 'mandG' ? -1 : 1) * 34 * ouverture} ${pivots[os].join(' ')})`;
    const q = pivots[os];
    return q ? `rotate(${ANGLE[id] * ouverture} ${q.join(' ')}) translate(${lateral * 4} ${Math.abs(lateral) * 2})` : undefined;
  };
  const lots = [...new Set(pieces.map((x) => x.os))];
  const noms = Object.fromEntries(INFO[id].outils.map((o) => [o.id, o.nom]));
  const oiseau = !!pivots.bec;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Tête : ${INFO[id].nom}`} className="ra2-tete" preserveAspectRatio={miroir && onOutil ? 'xMaxYMid meet' : undefined} style={miroir ? { transform: 'scaleX(-1)' } : undefined}>
      <image href={`/modeles/regimes/${id}-tete.webp`} width={w} height={h} opacity={crane && !oiseau ? 0.3 : 1} />
      {(crane || oiseau || id === 'criquet') && <path d={p.tete.silhouette} className="an2-silhouette" />}
      {oiseau && ouverture > 0.05 && <path d={pieces[0].d} fill="#3a1210" />}
      {(crane || oiseau || id === 'criquet') &&
        lots.map((os) => (
          <g key={os} transform={bouge(os)}>
            {pieces
              .filter((x) => x.os === os)
              .map((x, i) => (
                <path key={i} d={x.d} fill={x.c} className={`an2-piece${choisi === x.id ? ' is-choisi' : ''}`} data-outil2d={x.id} onClick={onOutil && noms[x.id] ? () => onOutil(x.id) : undefined}>
                  {vus.includes(x.id) && <title>{noms[x.id]}</title>}
                </path>
              ))}
          </g>
        ))}
      {onOutil &&
        (REPERES_2D[id] ?? []).map(([o, x, y]) => (
          <g key={o} transform={`translate(${x * w} ${y * h})`} className={`ra2-repere${vus.includes(o) ? ' is-vu' : ''}`} data-repere2d={o} {...bouton(() => onOutil(o), vus.includes(o) ? noms[o] : 'Outil à identifier')}>
            <circle r="15" />
            <text y="6" textAnchor="middle" transform={miroir ? 'scale(-1 1)' : undefined}>
              {vus.includes(o) ? '✓' : '?'}
            </text>
          </g>
        ))}
    </svg>
  );
}

function Digestion({ r, actions }) {
  const { p, erreur } = usePlanche(r.animal);
  if (!p) return attente(erreur);
  const { corps } = p;
  const info = INFO[r.animal].digestion;
  const pas = info.map((d) => corps.trajet.reduce((m, t, i) => (t.organe === d.id ? i : m), 0));
  const d = (l) => l.map(({ p: q }, i) => `${i ? 'L' : 'M'}${q.join(' ')}`).join('');
  const fait = corps.trajet.slice(0, pas[r.etape] + 1);
  const bout = fait.at(-1)?.p;
  const actif = { remontee: 'oesophage', descente: 'oesophage', oesophage2: 'oesophage', bonnet2: 'bonnet' }[info[r.etape].id] ?? info[r.etape].id;
  return (
    <svg viewBox={`0 0 ${corps.w} ${corps.h}`} role="img" aria-label={`Tube digestif : ${INFO[r.animal].nom}, étape ${info[r.etape].nom}`} className="ra2-corps" data-etape2d={info[r.etape].id}>
      <image href={`/modeles/regimes/${r.animal}-corps.webp`} width={corps.w} height={corps.h} opacity="0.28" />
      <path d={corps.silhouette} className="an2-silhouette" />
      {corps.organes.length === 0 && ['oesophage', 'estomac', 'grele', 'gros'].map((o) => <path key={o} d={d(corps.trajet.filter((t) => t.organe === o))} fill="none" stroke={o === actif ? '#2f7de0' : { oesophage: '#d98a78', estomac: '#dc7f70', grele: '#e79a86', gros: '#c97868' }[o]} strokeWidth={{ oesophage: 9, estomac: 40, grele: 13, gros: 20 }[o]} strokeLinejoin="round" strokeLinecap="round" opacity="0.85" onClick={() => actions.organe(o)} />)}
      {corps.organes.map((o, i) => (
        <path key={i} d={o.d} fill={o.c} className={`an2-piece${o.id === actif ? ' is-choisi' : ''}`} onClick={() => actions.organe(o.id)} />
      ))}
      <path d={d(fait)} fill="none" stroke="#ffce1f" strokeWidth="4" strokeLinejoin="round" />
      {bout && <circle cx={bout[0]} cy={bout[1]} r="10" fill="#7fae2f" stroke="#fff" strokeWidth="3" />}
    </svg>
  );
}

/** Barres : longueur réelle ou nombre de fois la longueur du corps. */
export function Barres({ r, regle, onDerouler = null }) {
  const corps = regle === 'corps';
  const max = corps ? 20 : 50;
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label={corps ? 'Intestin comparé à la longueur du corps' : 'Longueur de l’intestin'} className="ra2-barres">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <line x1={150 + i * 110} x2={150 + i * 110} y1="12" y2="292" stroke="#cbd6e8" />
          <text x={150 + i * 110} y="314" textAnchor="middle" fontSize="15" fill="#34405a">
            {nombre((max / 4) * i)} {i === 4 ? (corps ? 'fois' : 'm') : ''}
          </text>
        </g>
      ))}
      {PISTE.map((a, i) => {
        const on = estDeroule(r, a);
        const v = corps ? rapport(a) : INFO[a].intestin;
        const y = 18 + i * 46;
        return (
          <g key={a} data-barre={a} className={onDerouler ? 'ra2-ligne' : undefined} {...(onDerouler ? bouton(() => onDerouler(a), `Dérouler : ${INFO[a].nom}`) : {})}>
            <rect x="0" y={y} width="640" height="38" fill="transparent" />
            <text x="140" y={y + 25} textAnchor="end" fontSize="17" fontWeight="700" fill="#0a2257">
              {INFO[a].nom}
            </text>
            {on ? (
              <>
                <rect x="150" y={y + 6} width={Math.max(3, (v / max) * 440)} height="26" rx="6" fill="#e08e7b" stroke="#a4503c" />
                <text x={(v / max) * 440 > 330 ? 150 + (v / max) * 440 - 8 : 160 + Math.max(3, (v / max) * 440)} textAnchor={(v / max) * 440 > 330 ? 'end' : 'start'} y={y + 25} fontSize="16" fontWeight="700" fill="#4a1c10">
                  {corps ? `${nombre(v)} fois` : metres(v)}
                </text>
              </>
            ) : (
              <text x="160" y={y + 25} fontSize="16" fill="#55647a">
                à dérouler
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const outil = useStore(store, (s) => s.extra?.outil ?? null);
  const regle = useStore(store, (s) => s.extra?.regle ?? 'reelle');
  const i = INFO[r.animal];
  let vue;
  if (r.poste === 'digestion') vue = <Digestion key={r.animal} r={r} actions={actions} />;
  else if (r.poste === 'piste') vue = <Barres r={r} regle={regle} onDerouler={actions.derouler} />;
  else if (r.poste === 'duo')
    vue = (
      <div className="ra2-duo">
        <Tete key={`a${r.animal}`} id={r.animal} ouverture={r.ouverture} lateral={r.lateral} crane={r.couche === 'crane'} />
        <Tete key={`b${r.second}`} id={r.second} ouverture={r.ouverture} lateral={r.lateral} crane={r.couche === 'crane'} miroir />
      </div>
    );
  else
    vue = (
      // Tournée vers la gauche : la bouche reste dégagée, les morceaux s'affichent à droite.
      <Tete key={r.animal} id={r.animal} ouverture={r.ouverture} lateral={r.lateral} vus={r.reperes[r.animal]} choisi={outil} onOutil={actions.reperer} miroir />
    );
  const titre = { bouche: `${i.nom} · ${r.aliment ? INFO_ALIMENT[r.aliment].nom.toLowerCase() : i.regime === 'liquide' ? 'aliments liquides' : i.regime}`, digestion: `${i.nom} · ${i.digestion[r.etape].nom}`, piste: regle === 'corps' ? 'Intestin : nombre de fois la longueur du corps' : 'Intestin déroulé, en mètres', duo: `${i.nom} et ${INFO[r.second].nom.toLowerCase()}, têtes à la même taille` }[r.poste];
  return (
    <div className="an2 ra2" data-vue2d={r.poste}>
      {vue}
      <p className="an2-titre">{titre}</p>
    </div>
  );
}
