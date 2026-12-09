'use client';
// Cube et pavé droit en perspective : on le fait tourner (doigt, souris ou flèches), les
// arêtes cachées sont en pointillés, on choisit une face, on compte faces, arêtes et
// sommets, on le déplie en patron. Dessin SVG, calculs dans src/lib/maths/solides.js.
import { useMemo, useRef, useState } from 'react';
import { FACES, NOMS_SOMMETS, VUE_DEPART, aireTotale, aretesACoter, aretesVues, denombrer, dimensionsSolide, facesVues, patron3D, patronPave, sommetsPave, tourner, volumePave } from '@/lib/maths/solides';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import './nombres.css';
import './geometrie.css';

const DIMS = { longueur: 'Longueur', largeur: 'Largeur', hauteur: 'Hauteur' };
const VALEURS = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6];
const cm = (x) => `${ecrireFr(x)} cm`;

function Patron2D({ d, largeur }) {
  const p = patronPave(d);
  const W = Math.min(largeur, 560);
  const e = Math.min(36, (W - 20) / p.largeur, 260 / p.hauteur);
  const H = p.hauteur * e + 20;
  const lib = Object.fromEntries(FACES.map((f) => [f.id, f.libelle]));
  return (
    <svg className="geo-svg" viewBox={`0 0 ${p.largeur * e + 20} ${H}`} width={p.largeur * e + 20} height={H} role="img" aria-label={`Patron en croix du solide : six rectangles, aire totale ${ecrireFr(p.aire)} cm².`}>
      {p.rectangles.map((r) => (
        <g key={r.id}>
          <rect x={10 + r.x * e} y={10 + r.y * e} width={r.largeur * e} height={r.hauteur * e} className="geo-surface" />
          {r.largeur * e > 44 && r.hauteur * e > 26 ? (
            <text x={10 + (r.x + r.largeur / 2) * e} y={10 + (r.y + r.hauteur / 2) * e} textAnchor="middle" dominantBaseline="central" className="geo-txt">
              {lib[r.id].replace('de ', '').replace('du ', '')}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  );
}

export default function Solides({ solide = 'cube', dimensions = null, patron = true, volume = false, modifiable = true }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const glisse = useRef(null);
  const largeur = useLargeur(cadre);
  const [d, setD] = useState(() => dimensionsSolide(solide, dimensions || {}));
  const [vue, setVue] = useState(VUE_DEPART);
  const [t, setT] = useState(0);
  const [face, setFace] = useState(null);

  const W = Math.min(largeur, 560);
  const H = Math.round(Math.min(W * 0.72, 340));
  const ferme = t === 0;
  const geo = useMemo(() => {
    if (ferme) {
      const S = sommetsPave(d).map((p) => tourner(p, vue));
      return { S, faces: facesVues(S), aretes: aretesVues(S), coter: aretesACoter(S) };
    }
    const faces = patron3D(d, t).map((f) => ({ ...f, points: f.points.map((p) => tourner(p, vue)) }));
    return { faces };
  }, [ferme, d, t, vue]);

  // Échelle fixe pendant la rotation : rayon de la plus grande extension du solide ou du patron.
  const rayon = useMemo(() => {
    const pts = ferme ? sommetsPave(d) : patron3D(d, t).flatMap((f) => f.points);
    return Math.max(...pts.map(([x, y, z]) => Math.hypot(x, y, z)));
  }, [ferme, d, t]);
  const e = Math.min(48, (Math.min(W, H) / 2 - 24) / rayon);
  const P = ([x, y]) => [W / 2 + x * e, H / 2 - y * e];

  const tourne = (dx, dy) => setVue((v) => ({ rx: Math.max(-80, Math.min(80, v.rx + dy)), ry: v.ry + dx }));
  const auClavier = (ev) => {
    const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[ev.key];
    if (!k) return;
    ev.preventDefault();
    tourne(k[0], k[1]);
  };

  const nb = denombrer();
  const cube = solide === 'cube';
  const fChoisie = face ? FACES.find((f) => f.id === face) : null;
  const opposee = fChoisie ? FACES.find((f) => f.id === fChoisie.opposee) : null;

  let dessin;
  if (ferme) {
    const { S, faces, aretes, coter } = geo;
    const centre = P([0, 0]);
    dessin = (
      <>
        {faces
          .filter((f) => f.visible)
          .map((f) => (
            <polygon
              key={f.id}
              points={f.sommets.map((i) => P(S[i]).join(',')).join(' ')}
              className={`geo-face${face === f.id ? ' geo-face-choisie' : ''}`}
              onClick={() => setFace(face === f.id ? null : f.id)}
              style={{ cursor: 'pointer' }}
            />
          ))}
        {aretes
          .filter((a) => !a.visible)
          .map((a) => {
            const [x1, y1] = P(S[a.a]);
            const [x2, y2] = P(S[a.b]);
            return <line key={`${a.a}-${a.b}`} x1={x1} y1={y1} x2={x2} y2={y2} className="geo-arete-cachee" />;
          })}
        {aretes
          .filter((a) => a.visible)
          .map((a) => {
            const [x1, y1] = P(S[a.a]);
            const [x2, y2] = P(S[a.b]);
            return <line key={`${a.a}-${a.b}`} x1={x1} y1={y1} x2={x2} y2={y2} className="geo-arete" />;
          })}
        {Object.entries(coter).map(([dim, [a, b]]) => {
          const [x1, y1] = P(S[a]);
          const [x2, y2] = P(S[b]);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          const n = Math.hypot(mx - centre[0], my - centre[1]) || 1;
          return (
            <text key={dim} x={mx + ((mx - centre[0]) / n) * 18} y={my + ((my - centre[1]) / n) * 18} textAnchor="middle" dominantBaseline="central" className="geo-txt geo-mesure">
              {cm(d[dim])}
            </text>
          );
        })}
        {S.map((p, i) => {
          const [x, y] = P(p);
          const n = Math.hypot(x - centre[0], y - centre[1]) || 1;
          return (
            <text key={i} x={x + ((x - centre[0]) / n) * 13} y={y + ((y - centre[1]) / n) * 13} textAnchor="middle" dominantBaseline="central" className="geo-sommet" opacity={p[2] < -1e-6 && !aretesVisibles(geo.aretes, i) ? 0.55 : 1}>
              {NOMS_SOMMETS[i]}
            </text>
          );
        })}
      </>
    );
  } else {
    const tri = [...geo.faces].map((f) => ({ ...f, z: f.points.reduce((s, p) => s + p[2], 0) / 4 })).sort((a, b) => a.z - b.z);
    dessin = tri.map((f) => <polygon key={f.id} points={f.points.map((p) => P(p).join(',')).join(' ')} className="geo-surface" style={{ fillOpacity: 0.85 }} />);
  }

  return (
    <div className="geo" ref={cadre} data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-champs" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 0.75rem' }}>
          {(cube ? ['longueur'] : ['longueur', 'largeur', 'hauteur']).map((k) => (
            <label key={k} style={{ display: 'grid', gap: '0.25rem', fontWeight: 700, fontSize: '0.9rem' }}>
              {cube ? 'Arête' : DIMS[k]}
              <select
                className="input-sym"
                value={d[k]}
                onChange={(ev) => {
                  const x = Number(ev.target.value);
                  setD(cube ? { longueur: x, largeur: x, hauteur: x } : { ...d, [k]: x });
                }}
              >
                {VALEURS.map((x) => (
                  <option key={x} value={x}>
                    {cm(x)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ) : null}
      <svg
        className="geo-svg"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        tabIndex={0}
        role="img"
        aria-label={`${cube ? 'Cube' : 'Pavé droit'} en perspective${ferme ? '' : ' en train de se déplier'}. Flèches pour le faire tourner.`}
        onKeyDown={auClavier}
        onPointerDown={(ev) => {
          glisse.current = [ev.clientX, ev.clientY];
          ev.currentTarget.setPointerCapture?.(ev.pointerId);
        }}
        onPointerMove={(ev) => {
          if (!glisse.current || !ev.buttons) return;
          const [x0, y0] = glisse.current;
          glisse.current = [ev.clientX, ev.clientY];
          tourne((ev.clientX - x0) * 0.6, (ev.clientY - y0) * 0.6);
        }}
        onPointerUp={() => {
          glisse.current = null;
        }}
        style={{ cursor: 'grab' }}
      >
        <rect x={0} y={0} width={W} height={H} rx={14} className="geo-fond" />
        {dessin}
      </svg>
      <div className="nb-boutons" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setVue(VUE_DEPART)}>
          Vue de départ
        </button>
        {patron ? (
          <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 700, flex: '1 1 14rem' }}>
            Déplier
            <input className="geo-curseur" type="range" min={0} max={100} step={5} value={Math.round(t * 100)} onChange={(ev) => setT(Number(ev.target.value) / 100)} aria-valuetext={`${Math.round(t * 100)} %`} style={{ flex: 1 }} />
          </label>
        ) : null}
      </div>
      <ul className="geo-phrases" aria-live="polite">
        <li>
          Le {cube ? 'cube' : 'pavé droit'} a {nb.faces} faces, {nb.aretes} arêtes et {nb.sommets} sommets. Les arêtes en pointillés sont cachées.
        </li>
        <li>
          {cube
            ? `Ses 6 faces sont des carrés de ${cm(d.longueur)} de côté ; ses 12 arêtes ont la même longueur.`
            : `Ses faces sont des rectangles ; ses faces opposées sont identiques. Ses arêtes mesurent ${cm(d.longueur)}, ${cm(d.largeur)} ou ${cm(d.hauteur)} (4 arêtes de chaque longueur).`}
        </li>
        {ferme && fChoisie ? (
          <li>
            Face {fChoisie.nom} ({fChoisie.libelle}) : {cube ? `carré de ${cm(d.longueur)}` : `rectangle de ${cm(d[fChoisie.dims[0]])} sur ${cm(d[fChoisie.dims[1]])}`}. Sa face opposée est {opposee.nom}.
          </li>
        ) : ferme ? (
          <li>Touche une face visible pour la nommer.</li>
        ) : null}
        {!ferme ? <li>{t < 1 ? 'Les faces tournent autour des arêtes communes.' : 'Le solide est déplié : c’est un patron en croix, six faces reliées par des arêtes.'}</li> : null}
        {volume ? (
          <li>
            Volume : V = {cube ? 'c × c × c' : 'L × l × h'} = {cube ? `${ecrireFr(d.longueur)} × ${ecrireFr(d.longueur)} × ${ecrireFr(d.longueur)}` : `${ecrireFr(d.longueur)} × ${ecrireFr(d.largeur)} × ${ecrireFr(d.hauteur)}`} = {ecrireFr(volumePave(d))} cm³. Aire totale des faces : {ecrireFr(aireTotale(d))} cm².
          </li>
        ) : null}
      </ul>
      {patron && t === 1 ? <Patron2D d={d} largeur={largeur} /> : null}
    </div>
  );
}

// Un sommet est caché quand toutes ses arêtes sont cachées.
function aretesVisibles(aretes, i) {
  return aretes.some((a) => (a.a === i || a.b === i) && a.visible);
}
