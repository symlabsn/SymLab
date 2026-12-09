'use client';
// Repérage sur la sphère : globe en projection orthographique (on le fait tourner au doigt
// ou aux flèches) ou planisphère en quadrillage ; parallèles et méridiens tous les 15°,
// équateur et méridien de Greenwich mis en évidence ; points déplaçables, coordonnées
// « 15° N ; 17° O ». Aucun contour de continent. Calculs : src/lib/maths/sphere.js.
import { useMemo, useRef, useState } from 'react';
import {
  accrocherLatLon,
  decrireLatLon,
  ecrireLatLon,
  graticule,
  inverserEquirectangulaire,
  inverserOrthographique,
  projeterEquirectangulaire,
  projeterOrthographique,
  tournerVue,
  troncons,
  vueInitiale,
} from '@/lib/maths/sphere';
import useMonte from '@/components/useMonte';
import useLargeur, { pointSvg } from './useLargeur';
import './nombres.css';
import './geometrie.css';

const GRILLE = graticule(15, 5);
const chemin = (lignes, P) => lignes.map((l) => `M${l.map((p) => P(p).join(' ')).join(' L')}`).join(' ');

export default function SphereReperage({ points = [{ nom: 'P', lat: 15, lon: -17 }], deplacable = true, vue = 'globe' }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const svg = useRef(null);
  const glisse = useRef(null);
  const largeur = useLargeur(cadre);
  const [pts, setPts] = useState(points);
  const [rot, setRot] = useState(() => vueInitiale(points));
  const [mode, setMode] = useState(vue === 'carte' ? 'carte' : 'globe');
  const [actif, setActif] = useState(null);

  const W = Math.min(largeur, 560);
  const globe = mode === 'globe';
  const H = globe ? Math.min(W, 380) : Math.round(W / 2) + 34;
  const R = Math.min(W, H) / 2 - 18;
  const c = [W / 2, H / 2];
  const Pg = ([x, y]) => [c[0] + x * R, c[1] - y * R];
  const carte = { largeur: W - 52, hauteur: (W - 52) / 2 };
  const Pc = (lat, lon) => {
    const p = projeterEquirectangulaire(lat, lon, carte);
    return [44 + p.x, 8 + p.y];
  };

  const lignes = useMemo(() => {
    if (!globe) return null;
    const t = (l) => troncons(l.points, rot);
    return {
      paralleles: GRILLE.paralleles.filter((l) => !l.equateur).flatMap(t),
      meridiens: GRILLE.meridiens.filter((l) => !l.greenwich).flatMap(t),
      equateur: GRILLE.paralleles.filter((l) => l.equateur).flatMap(t),
      greenwich: GRILLE.meridiens.filter((l) => l.greenwich).flatMap(t),
    };
  }, [globe, rot]);

  const deplacer = (i, lat, lon) => setPts((l) => l.map((p, j) => (j === i ? { ...p, ...accrocherLatLon(lat, lon, 1) } : p)));
  const auClavierPoint = (i) => (e) => {
    const d = { ArrowLeft: [0, -5], ArrowRight: [0, 5], ArrowUp: [5, 0], ArrowDown: [-5, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    deplacer(i, pts[i].lat + d[0], pts[i].lon + d[1]);
  };
  const auClavierGlobe = (e) => {
    const d = { ArrowLeft: [0, -15], ArrowRight: [0, 15], ArrowUp: [15, 0], ArrowDown: [-15, 0] }[e.key];
    if (!d || !globe) return;
    e.preventDefault();
    setRot((r) => tournerVue(r, d[0], d[1]));
  };

  const surPointeur = (e) => {
    if (!e.buttons) return;
    const [x, y] = pointSvg(svg.current, e);
    if (actif != null) {
      if (globe) {
        const q = inverserOrthographique((x - c[0]) / R, (c[1] - y) / R, rot);
        if (q) deplacer(actif, q.lat, q.lon);
      } else {
        const q = inverserEquirectangulaire(x - 44, y - 8, carte);
        deplacer(actif, q.lat, q.lon);
      }
      return;
    }
    if (glisse.current && globe) {
      const [x0, y0] = glisse.current;
      glisse.current = [x, y];
      setRot((r) => tournerVue(r, ((y - y0) / R) * 57, (-(x - x0) / R) * 57));
    }
  };

  const latTxt = [-60, -30, 0, 30, 60];
  const lonTxt = W < 420 ? [-120, -60, 0, 60, 120] : [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];

  return (
    <div className="geo" ref={cadre} data-pret={monte ? '' : undefined}>
      <div className="geo-options" role="group" aria-label="Vue">
        <button type="button" className="chip" aria-pressed={globe} onClick={() => setMode('globe')}>
          Globe
        </button>
        <button type="button" className="chip" aria-pressed={!globe} onClick={() => setMode('carte')}>
          Planisphère
        </button>
      </div>
      <svg
        ref={svg}
        className="geo-svg"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        tabIndex={0}
        role="group"
        aria-label={globe ? 'Globe quadrillé par les parallèles et les méridiens. Flèches pour le faire tourner.' : 'Planisphère quadrillé par les parallèles et les méridiens.'}
        onKeyDown={auClavierGlobe}
        onPointerDown={(e) => {
          svg.current.setPointerCapture?.(e.pointerId);
          glisse.current = pointSvg(svg.current, e);
        }}
        onPointerMove={surPointeur}
        onPointerUp={() => {
          glisse.current = null;
          setActif(null);
        }}
        style={{ cursor: globe ? 'grab' : 'default' }}
      >
        {globe ? (
          <>
            <circle cx={c[0]} cy={c[1]} r={R} className="geo-globe" />
            <path d={chemin(lignes.paralleles, Pg)} className="geo-graticule" />
            <path d={chemin(lignes.meridiens, Pg)} className="geo-graticule" />
            <path d={chemin(lignes.equateur, Pg)} className="geo-equateur" />
            <path d={chemin(lignes.greenwich, Pg)} className="geo-greenwich" />
            {[
              ['N', 90],
              ['S', -90],
            ].map(([n, lat]) => {
              const p = projeterOrthographique(lat, 0, rot);
              if (!p.visible) return null;
              const [x, y] = Pg([p.x, p.y]);
              return (
                <text key={n} x={x} y={y + (lat > 0 ? -10 : 14)} textAnchor="middle" className="geo-txt geo-nom">
                  {`Pôle ${n === 'N' ? 'Nord' : 'Sud'}`}
                </text>
              );
            })}
          </>
        ) : (
          <>
            <rect x={44} y={8} width={carte.largeur} height={carte.hauteur} className="geo-globe" />
            {GRILLE.paralleles.map((l) => {
              const [x1, y] = Pc(l.lat, -180);
              return <line key={`p${l.lat}`} x1={x1} y1={y} x2={44 + carte.largeur} y2={y} className={l.equateur ? 'geo-equateur' : 'geo-graticule'} />;
            })}
            {GRILLE.meridiens.map((l) => {
              const [x, y1] = Pc(90, l.lon);
              return <line key={`m${l.lon}`} x1={x} y1={y1} x2={x} y2={8 + carte.hauteur} className={l.greenwich ? 'geo-greenwich' : 'geo-graticule'} />;
            })}
            {latTxt.map((lat) => (
              <text key={`tl${lat}`} x={40} y={Pc(lat, 0)[1]} textAnchor="end" dominantBaseline="central" className="geo-txt">
                {lat === 0 ? '0°' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`}
              </text>
            ))}
            {lonTxt.map((lon) => (
              <text key={`tn${lon}`} x={Pc(0, lon)[0]} y={8 + carte.hauteur + 16} textAnchor="middle" className="geo-txt">
                {lon === 0 ? '0°' : `${Math.abs(lon)}° ${lon > 0 ? 'E' : 'O'}`}
              </text>
            ))}
          </>
        )}
        {pts.map((p, i) => {
          let xy;
          if (globe) {
            const q = projeterOrthographique(p.lat, p.lon, rot);
            if (!q.visible) return null;
            xy = Pg([q.x, q.y]);
          } else {
            xy = Pc(p.lat, p.lon);
          }
          return (
            <g
              key={p.nom}
              className={deplacable ? 'geo-poignee' : undefined}
              tabIndex={deplacable ? 0 : undefined}
              role={deplacable ? 'button' : undefined}
              aria-roledescription={deplacable ? 'point déplaçable' : undefined}
              aria-label={`Point ${p.nom} : ${ecrireLatLon(p.lat, p.lon)}${deplacable ? '. Flèches pour le déplacer de 5°.' : ''}`}
              onKeyDown={deplacable ? auClavierPoint(i) : undefined}
              onPointerDown={
                deplacable
                  ? (e) => {
                      e.stopPropagation();
                      svg.current.setPointerCapture?.(e.pointerId);
                      setActif(i);
                    }
                  : undefined
              }
            >
              <circle cx={xy[0]} cy={xy[1]} r={16} className="geo-halo" />
              <circle cx={xy[0]} cy={xy[1]} r={6.5} className="geo-point" />
              <text x={xy[0] + 10} y={xy[1] - 10} className="geo-sommet">
                {p.nom}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="geo-phrases" aria-live="polite">
        {pts.map((p) => (
          <li key={p.nom}>
            <b style={{ fontFamily: 'var(--mono)' }}>
              {p.nom} : {ecrireLatLon(p.lat, p.lon)}
            </b>{' '}
            ({decrireLatLon(p.lat, p.lon)}).
          </li>
        ))}
        <li>La latitude se lit à partir de l’équateur (en rouge), de 0° à 90° vers le nord (N) ou vers le sud (S).</li>
        <li>La longitude se lit à partir du méridien de Greenwich (en vert), de 0° à 180° vers l’est (E) ou vers l’ouest (O).</li>
        {globe && pts.some((p) => !projeterOrthographique(p.lat, p.lon, rot).visible) ? <li>Un point est caché derrière le globe : fais tourner le globe pour le voir.</li> : null}
      </ul>
    </div>
  );
}
