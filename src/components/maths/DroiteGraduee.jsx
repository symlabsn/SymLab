'use client';
// Droite graduée manipulable : un point à déplacer (doigt, souris ou flèches du clavier),
// accroché aux graduations ; un zoom ×10 montre les dixièmes, puis les centièmes.
// Le dessin prend la largeur réelle de son cadre : les textes gardent une taille lisible
// sur téléphone, et une graduation sur deux est étiquetée quand la place manque.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { ecrireFr, graduations, nbDecimales, surGraduation, zoomAutour } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';

const MARGE = 32;
const H = 120;

export default function DroiteGraduee({ min = 0, max = 10, pas = 1, valeur = 3, zoomMax = 2, cibles = [] }) {
  const [vues, setVues] = useState([{ min, max, pas }]);
  const vue = vues[vues.length - 1];
  const [v, setV] = useState(() => surGraduation(Math.min(Math.max(valeur, min), max), pas));
  const svg = useRef(null);
  const cadre = useRef(null);
  const [L, setL] = useState(640);
  const monte = useMonte();
  useEffect(() => {
    const el = cadre.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([e]) => setL(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const ticks = useMemo(() => graduations(vue.min, vue.max, vue.pas), [vue]);
  const x = useCallback((val) => MARGE + ((val - vue.min) / (vue.max - vue.min)) * (L - 2 * MARGE), [vue, L]);
  const dansVue = v >= vue.min - 1e-9 && v <= vue.max + 1e-9;
  const d = nbDecimales(vue.pas);

  const placer = useCallback(
    (clientX) => {
      const r = svg.current.getBoundingClientRect();
      const t = ((clientX - r.left) / r.width) * L;
      const brut = vue.min + ((t - MARGE) / (L - 2 * MARGE)) * (vue.max - vue.min);
      setV(surGraduation(Math.min(Math.max(brut, vue.min), vue.max), vue.pas));
    },
    [vue, L],
  );

  const auClavier = (e) => {
    const pasClavier = e.shiftKey ? vue.pas * 10 : vue.pas;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setV((x0) => surGraduation(Math.min(x0 + pasClavier, vue.max), vue.pas));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setV((x0) => surGraduation(Math.max(x0 - pasClavier, vue.min), vue.pas));
    }
  };

  const zoomer = () => {
    if (vues.length > zoomMax) return;
    const z = zoomAutour(Math.min(v, vue.max - vue.pas / 2), vue.pas);
    setVues((l) => [...l, z]);
  };
  const dezoomer = () => setVues((l) => (l.length > 1 ? l.slice(0, -1) : l));

  // Libellés : un par graduation s'il y a la place (environ 34 px chacun), sinon un sur deux, ou un sur cinq.
  const ecart = (L - 2 * MARGE) / Math.max(1, ticks.length - 1);
  const pasLibelle = ecart >= 34 ? 1 : ecart >= 17 ? 2 : 5;

  return (
    <div className="grid gap-3" ref={cadre} data-pret={monte ? '' : undefined}>
      <svg
        ref={svg}
        viewBox={`0 0 ${L} ${H}`}
        width={L}
        height={H}
        style={{ width: '100%', height: H }}
        className="touch-none select-none"
        role="img"
        aria-label={`Droite graduée de ${ecrireFr(vue.min)} à ${ecrireFr(vue.max)}, graduée de ${ecrireFr(vue.pas)} en ${ecrireFr(vue.pas)}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          placer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons) placer(e.clientX);
        }}
      >
        <line x1={MARGE - 14} y1={70} x2={L - MARGE + 14} y2={70} stroke="var(--ink)" strokeWidth={2} />
        <path d={`M${L - MARGE + 14} 64 L${L - MARGE + 24} 70 L${L - MARGE + 14} 76`} fill="none" stroke="var(--ink)" strokeWidth={2} />
        {ticks.map((t, i) => (
          <g key={t}>
            <line x1={x(t)} y1={i % 5 === 0 || ticks.length <= 11 ? 58 : 63} x2={x(t)} y2={i % 5 === 0 || ticks.length <= 11 ? 82 : 77} stroke="var(--ink)" strokeWidth={i % 5 === 0 ? 2 : 1.2} />
            {i % pasLibelle === 0 ? (
              <text x={x(t)} y={102} textAnchor="middle" fontSize={14} fill="var(--muted)">
                {ecrireFr(t, { decimales: d })}
              </text>
            ) : null}
          </g>
        ))}
        {cibles.filter((c) => c >= vue.min && c <= vue.max).map((c) => (
          <circle key={`c${c}`} cx={x(c)} cy={70} r={6} fill="var(--sun)" stroke="var(--on-sun)" strokeWidth={1} />
        ))}
        {dansVue ? (
          <g>
            <line x1={x(v)} y1={30} x2={x(v)} y2={70} stroke="var(--lab)" strokeWidth={2} />
            <rect x={Math.min(Math.max(x(v), 36), L - 36) - 34} y={8} width={68} height={24} rx={8} fill="var(--lab)" />
            <text x={Math.min(Math.max(x(v), 36), L - 36)} y={25} textAnchor="middle" fontSize={14} fontWeight={800} fill="var(--on-lab)">
              {ecrireFr(v)}
            </text>
            <circle cx={x(v)} cy={70} r={11} fill="var(--lab)" stroke="var(--surface)" strokeWidth={3} />
          </g>
        ) : null}
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          role="slider"
          aria-label="Point sur la droite graduée"
          aria-valuemin={vue.min}
          aria-valuemax={vue.max}
          aria-valuenow={v}
          aria-valuetext={ecrireFr(v)}
          onKeyDown={auClavier}
          className="btn-sym btn-sym-ghost btn-sym-sm"
        >
          Point : <b>{ecrireFr(v)}</b> <span className="sr-only">(flèches gauche et droite pour le déplacer)</span>
        </button>
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={zoomer} disabled={vues.length > zoomMax}>
          <ZoomIn size={16} aria-hidden="true" /> Zoomer ×10
        </button>
        <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={dezoomer} disabled={vues.length === 1}>
          <ZoomOut size={16} aria-hidden="true" /> Revenir
        </button>
      </div>
      <p className="text-sm" style={{ color: 'var(--muted)', margin: 0 }} aria-live="polite">
        Graduation : un trait tous les {ecrireFr(vue.pas)}
        {vues.length > 1 ? ` (zoom ×${10 ** (vues.length - 1)} entre ${ecrireFr(vue.min)} et ${ecrireFr(vue.max)})` : ''}.
      </p>
    </div>
  );
}
