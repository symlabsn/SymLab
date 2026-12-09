'use client';
// Planche de géométrie (6e) : une planche quadrillée de 12 cm × 8 cm, des points à déplacer
// au doigt, à la souris ou aux flèches (pas de 0,5 cm), et une scène par notion (droites,
// cercle, perpendiculaires et parallèles, symétrie, angle, triangle, quadrilatère, aire).
// Les scènes sont dans ./planche/scenes.jsx ; les calculs dans src/lib/maths/geometrie.js.
import { useId, useMemo, useRef, useState } from 'react';
import { PLANCHE, accrocherPoint, ecrirePoint, memePoint } from '@/lib/maths/geometrie';
import useMonte from '@/components/useMonte';
import useLargeur, { pointSvg } from './useLargeur';
import { Grille, Mesures, NomPoint, creerVue } from './planche/dessin';
import { SCENES } from './planche/scenes';
import './geometrie.css';

const MARGE = 16;

// Options de départ : celles de la scène, remplacées par celles que le chapitre fixe (prop `options`).
function departOptions(scene, imposees = null) {
  const o = Object.fromEntries((scene.options || []).map((x) => [x.id, x.defaut]));
  for (const [k, v] of Object.entries(imposees || {})) if (k in o) o[k] = v;
  return o;
}

export default function PlancheGeometrie({ scene: nomScene = 'droites', points = null, options = null, grille = true, mesures = true }) {
  const scene = SCENES[nomScene] || SCENES.droites;
  const monte = useMonte();
  const cadre = useRef(null);
  const svg = useRef(null);
  const clip = useId().replace(/:/g, '');
  const largeur = useLargeur(cadre);
  const [opts, setOpts] = useState(() => departOptions(scene, options));
  const [pts, setPts] = useState(() => {
    const p = { ...scene.points };
    for (const [k, val] of Object.entries(points || {})) if (k in p) p[k] = accrocherPoint(val);
    return scene.contraindre ? scene.contraindre(p, departOptions(scene, options)) : p;
  });
  const [actif, setActif] = useState(null);

  const s = Math.max(20, Math.min(50, (Math.min(largeur, 640) - 2 * MARGE) / PLANCHE.xmax));
  const v = useMemo(() => creerVue(s, MARGE, MARGE), [s]);
  const W = PLANCHE.xmax * s + 2 * MARGE;
  const H = PLANCHE.ymax * s + MARGE + 34;
  const noms = scene.deplacables || Object.keys(scene.points);
  const centre = useMemo(() => {
    const l = Object.values(pts);
    return [l.reduce((a, p) => a + p[0], 0) / l.length, l.reduce((a, p) => a + p[1], 0) / l.length];
  }, [pts]);

  const placer = (nom, P) => {
    const Q = accrocherPoint(P);
    setPts((p) => {
      if (Object.entries(p).some(([k, X]) => k !== nom && memePoint(X, Q))) return p;
      const suivant = { ...p, [nom]: Q };
      return scene.contraindre ? scene.contraindre(suivant, opts) : suivant;
    });
  };
  const auClavier = (nom) => (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!d) return;
    e.preventDefault();
    placer(nom, [pts[nom][0] + d[0] * PLANCHE.pas, pts[nom][1] + d[1] * PLANCHE.pas]);
  };
  const changerOption = (id, val) => {
    const o = { ...opts, [id]: val };
    setOpts(o);
    if (scene.contraindre) setPts((p) => scene.contraindre(p, o));
  };

  const { phrases, mesures: lignes } = scene.texte({ p: pts, o: opts });

  return (
    <div className="geo" ref={cadre} data-pret={monte ? '' : undefined}>
      {scene.options?.length ? (
        <div className="geo-options" role="group" aria-label="Choix de la figure">
          {scene.options.map((o) =>
            o.type === 'bascule' ? (
              <button key={o.id} type="button" className="chip" aria-pressed={Boolean(opts[o.id])} onClick={() => changerOption(o.id, !opts[o.id])}>
                {o.libelle}
              </button>
            ) : (
              o.choix.map(([val, lib]) => (
                <button key={val} type="button" className="chip" aria-pressed={opts[o.id] === val} onClick={() => changerOption(o.id, val)}>
                  {lib}
                </button>
              ))
            ),
          )}
        </div>
      ) : null}
      <svg
        ref={svg}
        className="geo-svg"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        role="group"
        aria-label="Planche de géométrie quadrillée en centimètres"
        onPointerMove={(e) => {
          if (!actif || !e.buttons) return;
          const [x, y] = pointSvg(svg.current, e);
          placer(actif, [(x - v.ox) / s, PLANCHE.ymax - (y - v.oy) / s]);
        }}
        onPointerUp={() => setActif(null)}
        onPointerCancel={() => setActif(null)}
      >
        <defs>
          <clipPath id={clip}>
            <rect x={v.X(0)} y={v.Y(PLANCHE.ymax)} width={PLANCHE.xmax * s} height={PLANCHE.ymax * s} />
          </clipPath>
        </defs>
        <Grille v={v} grille={grille} />
        <g clipPath={`url(#${clip})`}>{scene.dessin({ v, p: pts, o: opts, centre })}</g>
        {Object.entries(pts).map(([nom, P]) => {
          const mobile = noms.includes(nom);
          const [x, y] = v.P(P);
          return (
            <g
              key={nom}
              className={mobile ? 'geo-poignee' : undefined}
              tabIndex={mobile ? 0 : undefined}
              role={mobile ? 'button' : undefined}
              aria-roledescription={mobile ? 'point déplaçable' : undefined}
              aria-label={`Point ${ecrirePoint(nom, P)}${mobile ? ', flèches pour le déplacer' : ''}`}
              onKeyDown={mobile ? auClavier(nom) : undefined}
              onPointerDown={
                mobile
                  ? (e) => {
                      e.preventDefault();
                      svg.current.setPointerCapture?.(e.pointerId);
                      setActif(nom);
                    }
                  : undefined
              }
            >
              {mobile ? <circle cx={x} cy={y} r={17} className="geo-halo" /> : null}
              <circle cx={x} cy={y} r={mobile ? 6.5 : 4.5} className={mobile ? 'geo-point' : 'geo-point-2'} />
              <NomPoint v={v} P={P} nom={nom} centre={centre} />
            </g>
          );
        })}
      </svg>
      <p className="geo-aide">Fais glisser les points bleus, ou sélectionne-les avec Tab et déplace-les avec les flèches (pas de 0,5 cm).</p>
      <ul className="geo-phrases" aria-live="polite">
        {phrases.map((ph, i) => (
          <li key={i}>{ph}</li>
        ))}
      </ul>
      {mesures && lignes.length ? <Mesures lignes={lignes} /> : null}
    </div>
  );
}
