'use client';
// Ce que l'on voit dans l'oculaire : image calculée (micrographie.js, optique.js) que l'élève peut
// faire glisser et toucher. La mise au point et la lampe changent en douceur ; les préparations
// vivantes bougent. Repères posés par-dessus : trait de mesure, cadre de comptage, échelle.
import { useEffect, useRef, useState } from 'react';
import { CIBLE, FICHE_PREPARATION, NOM_PREPARATION, OCULAIRE, centrer, champ, nette, texteUm } from '@/lab-engine/models/cellules/modele';
import { VueOculaire } from './optique';
import { cadreComptage, structuresEn, vivante } from './micrographie';

const calme = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const modeste = () => typeof window !== 'undefined' && (window.matchMedia?.('(max-width: 899px)').matches || (navigator.hardwareConcurrency ?? 8) <= 4);

/** Longueur ronde d'une barre d'échelle, en µm, pour l'objectif. */
export const ECHELLE = { 4: 1000, 10: 500, 40: 100, 100: 50 };

/**
 * `m` : état du microscope (ou photo) ; `anime` : préparations vivantes en mouvement ;
 * `onCentrer(cx, cy)` : la lame a glissé ; `onToucher({ x, y, structures })` ; `petit` : vignette.
 */
export default function Champ({ m, className = '', reticule = true, echelle = true, anime = true, petit = false, onCentrer = null, onToucher = null, children }) {
  const ref = useRef(null);
  const vue = useRef(null);
  const etat = useRef({ m, vis: m.vis, lum: m.lumiere, glisse: null, demande: 0, t0: 0 });
  const [saisi, setSaisi] = useState(false);
  etat.current.m = m;
  const net = nette(m);

  useEffect(() => {
    const c = ref.current;
    if (!c) return undefined;
    const e = etat.current;
    const fixe = !anime || calme();
    if (!vue.current) vue.current = new VueOculaire(petit ? 512 : modeste() ? 768 : 1024, !!onToucher);
    let vivant = true;
    let visible = true;
    let avant = 0;
    const image = (t) => {
      e.demande = 0;
      if (!vivant) return;
      const mm = e.m;
      const dt = Math.min(0.06, (t - avant) / 1000 || 0.016);
      // Les vies lentes n'ont pas besoin de 60 images par seconde.
      if (!e.glisse && e.vis === mm.vis && e.lum === mm.lumiere && vivante(mm) && t - avant < 32) {
        e.demande = requestAnimationFrame(image);
        return;
      }
      avant = t;
      const k = fixe ? 1 : 1 - Math.exp(-dt * 11);
      e.vis = Math.abs(mm.vis - e.vis) < 0.06 ? mm.vis : e.vis + (mm.vis - e.vis) * k;
      e.lum = Math.abs(mm.lumiere - e.lum) < 0.3 ? mm.lumiere : e.lum + (mm.lumiere - e.lum) * k;
      if (!e.t0) e.t0 = t;
      const temps = fixe ? 0 : (t - e.t0) / 1000 + 0.01;
      const g = e.glisse;
      vue.current.rendre(c, { ...mm, vis: e.vis, lumiere: e.lum, ...(g ? { cx: g.cx, cy: g.cy } : null) }, temps, !!g);
      if (visible && (e.vis !== mm.vis || e.lum !== mm.lumiere || (!fixe && vivante(mm)))) e.demande = requestAnimationFrame(image);
    };
    e.demander = () => {
      if (!e.demande) e.demande = requestAnimationFrame(image);
    };
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting && document.visibilityState !== 'hidden';
      if (visible) e.demander();
    });
    io.observe(c);
    e.demander();
    return () => {
      vivant = false;
      io.disconnect();
      cancelAnimationFrame(e.demande);
      e.demande = 0;
    };
  }, [anime, petit, onToucher]);

  useEffect(() => {
    etat.current.demander?.();
  }, [m]);

  const position = (ev) => {
    const b = ref.current.getBoundingClientRect();
    return { x: (ev.clientX - b.left) / b.width, y: (ev.clientY - b.top) / b.height, w: b.width };
  };
  const bas = (ev) => {
    if (!onCentrer && !onToucher) return;
    ev.currentTarget.setPointerCapture?.(ev.pointerId);
    const p = position(ev);
    etat.current.depart = { ...p, cx: m.cx, cy: m.cy, bouge: false };
  };
  const bouge = (ev) => {
    const d = etat.current.depart;
    if (!d) return;
    const p = position(ev);
    if (!d.bouge && Math.hypot(p.x - d.x, p.y - d.y) * d.w < 6) return;
    d.bouge = true;
    if (!onCentrer) return;
    if (!saisi) setSaisi(true);
    const k = champ(m.objectif);
    const c = centrer({ ...m, prep: m.prep === 'racine' ? null : m.prep }, d.cx - (p.x - d.x) * k, d.cy - (p.y - d.y) * k);
    etat.current.glisse = { cx: c.cx, cy: c.cy };
    etat.current.demander?.();
  };
  const haut = (ev) => {
    const d = etat.current.depart;
    etat.current.depart = null;
    setSaisi(false);
    if (!d) return;
    if (!d.bouge) {
      const p = position(ev);
      if (onToucher && Math.hypot(p.x - 0.5, p.y - 0.5) < 0.5) onToucher({ x: p.x, y: p.y, structures: m.prep ? structuresEn(vue.current.gi, m, vue.current.N, p.x, p.y, 9 / p.w) : [] });
      return;
    }
    const g = etat.current.glisse;
    etat.current.glisse = null;
    if (g && onCentrer) onCentrer(g.cx, g.cy);
    etat.current.demander?.();
  };
  const clavier = (ev) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
    if (!d || !onCentrer) return;
    ev.preventDefault();
    const pas = champ(m.objectif) / 8;
    onCentrer(m.cx + d[0] * pas, m.cy + d[1] * pas);
  };
  const cadre = cadreComptage(m);
  const k = champ(m.objectif);
  const texte = m.prep ? `${NOM_PREPARATION[m.prep]}, grossissement ×${OCULAIRE * m.objectif}${m.colorant ? ', colorée' : ''}, image ${net ? 'nette' : 'à régler'}. ${net ? FICHE_PREPARATION[m.prep].aVoir : ''}` : 'Pas de lame : disque de lumière vide';
  return (
    <div
      className={`cm-champ ${className}${saisi ? ' is-saisi' : ''}${onCentrer ? ' is-glissant' : ''}`}
      data-champ={m.prep ?? 'vide'}
      data-net={net ? 'oui' : 'non'}
      data-ecart={m.vis - CIBLE[m.objectif]}
      role={onCentrer ? 'application' : 'img'}
      aria-roledescription={onCentrer ? 'champ du microscope : flèches pour déplacer la lame' : undefined}
      aria-label={texte}
      tabIndex={onCentrer ? 0 : undefined}
      onPointerDown={bas}
      onPointerMove={bouge}
      onPointerUp={haut}
      onPointerCancel={haut}
      onKeyDown={clavier}
    >
      <canvas key={petit ? 'p' : 'g'} ref={ref} width={petit ? 256 : 720} height={petit ? 256 : 720} />
      {reticule && m.prep === 'oignon' && <span className="cm-reticule" aria-hidden="true" />}
      {reticule && cadre && <span className="cm-cadre" style={{ width: `${cadre * 100}%`, height: `${cadre * 100}%` }} aria-hidden="true" />}
      {echelle && m.prep && (
        <span className="cm-echelle" style={{ width: `${(ECHELLE[m.objectif] / k) * 100}%` }}>
          {texteUm(ECHELLE[m.objectif])}
        </span>
      )}
      {children}
    </div>
  );
}
