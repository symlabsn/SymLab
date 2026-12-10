'use client';
// 2D Simulation Engine (circuits) — la paillasse vue de dessus, en SVG. Même montage, mêmes
// gestes et mêmes calculs que la vue 3D (positions x et z de geometrie.js) : c'est la vue de
// secours des téléphones modestes, et une vue claire pour vérifier ses branchements.
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { BORNES, anneaux } from '@/lab-engine/models/circuit/modele';
import { BORNES_INFO, COULEURS_ANNEAUX, COULEURS_FILS, GEOMETRIE, nomBorne, nomCalibre, positionBorne } from './geometrie';

const U = 100; // 1 dm de paillasse = 100 unités SVG
const VUE_DEPART = { cx: 0, cz: 0, l: 880 };
const deg = (rad) => (-rad * 180) / Math.PI;
const nf = (x, d = 1) => x.toFixed(d).replace('.', ',');

function Generateur({ c, gen }) {
  return (
    <>
      <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#eef2f6" stroke="#9aa7b6" strokeWidth={2} />
      <rect x={-80} y={-50} width={160} height={14} rx={6} fill="#1346a8" />
      <rect x={-70} y={-28} width={76} height={34} rx={5} fill="#0d2a22" />
      <text x={-32} y={-4} textAnchor="middle" className="p2-lcd">{nf(c.E ?? 0)} V</text>
      <circle cx={42} cy={-12} r={15} fill="#26303d" />
      <line x1={42} y1={-12} x2={42 + 11 * Math.sin(((c.E ?? 0) / 12) * 4.5 - 2.25)} y2={-12 - 11 * Math.cos(((c.E ?? 0) / 12) * 4.5 - 2.25)} stroke="#f5b000" strokeWidth={3} />
      {gen?.mode === 'CC' && <text x={-32} y={22} textAnchor="middle" className="p2-petit p2-alerte">Courant limité</text>}
      {c.verrouille && <text x={-32} y={36} textAnchor="middle" className="p2-petit">bloqué</text>}
    </>
  );
}

function Pile() {
  return (
    <>
      <rect x={-31} y={-12} width={62} height={24} rx={3} fill="#f2b51d" stroke="#a87b0f" strokeWidth={2} />
      <text x={0} y={5} textAnchor="middle" className="p2-petit">4,5 V</text>
    </>
  );
}

function Resistor({ c }) {
  const bandes = c.cache ? null : anneaux(c.R ?? 100).map((a) => COULEURS_ANNEAUX[a]);
  const xs = [-10, -4.5, 1, 11];
  return (
    <>
      <rect x={-43} y={-18} width={86} height={36} rx={5} fill="#f4f5f1" stroke="#b9bcb4" strokeWidth={2} />
      <line x1={-32} y1={0} x2={32} y2={0} stroke="#9aa3ab" strokeWidth={2} />
      <rect x={-19} y={-6} width={38} height={12} rx={6} fill={c.cache ? '#d9cbb0' : '#e6cf9f'} stroke="#b59a64" />
      {bandes?.map((col, i) => <rect key={i} x={xs[i] - 1.5} y={-6} width={3} height={12} fill={col} />)}
      {c.cache && <text x={0} y={4} textAnchor="middle" className="p2-petit">?</text>}
    </>
  );
}

function Lampe({ c, lampe }) {
  const e = c.grillee ? 0 : Math.min(lampe?.eclat ?? 0, 1.6);
  const couleur = c.grillee ? '#9aa0a6' : e < 0.02 ? '#fff8e6' : e < 0.15 ? '#ffb36b' : '#ffd84d';
  return (
    <>
      <rect x={-28} y={-21} width={56} height={42} rx={5} fill="#f4f5f1" stroke="#b9bcb4" strokeWidth={2} />
      {e > 0.02 && <circle cx={0} cy={-5} r={18 + 16 * e} fill="#ffd36b" opacity={Math.min(0.55, 0.15 + 0.35 * e)} />}
      <circle cx={0} cy={-5} r={14} fill={couleur} stroke="#8c949c" strokeWidth={2} />
      <path d={c.grillee ? 'M-5 -5 l3 -3 M2 -2 l3 3' : 'M-6 -5 q3 -6 6 0 q3 6 6 0'} stroke={c.grillee ? '#3b3b3b' : e > 0.02 ? '#c46a00' : '#6b6b6b'} strokeWidth={1.6} fill="none" />
    </>
  );
}

function Interrupteur({ c, actions }) {
  return (
    <>
      <rect x={-38} y={-17} width={76} height={34} rx={5} fill="#f4f5f1" stroke="#b9bcb4" strokeWidth={2} />
      <line x1={-28} y1={0} x2={c.ferme ? 28 : 20} y2={c.ferme ? 0 : -16} stroke="#5f6b76" strokeWidth={5} strokeLinecap="round" />
      <circle cx={c.ferme ? 28 : 20} cy={c.ferme ? 0 : -16} r={5} fill="#1d2430" />
      <rect
        x={-20}
        y={-24}
        width={44}
        height={26}
        fill="transparent"
        data-partie="levier"
        role="button"
        tabIndex={0}
        aria-label={`${c.ferme ? 'Ouvrir' : 'Fermer'} l’interrupteur ${c.etiquette}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            actions.toucherComposant(c.id, 'levier');
          }
        }}
      />
    </>
  );
}

function Multimetre({ c, lecture }) {
  const mode = c.mode ?? 'OFF';
  const a = { OFF: -90, V: -30, A: 30, OHM: 180 }[mode];
  return (
    <>
      <rect x={-37} y={-52} width={74} height={70} rx={8} fill="#f2a33a" stroke="#b86f16" strokeWidth={2} />
      <rect x={-30} y={-46} width={60} height={22} rx={3} fill={mode === 'OFF' ? '#55625a' : '#c7d6b0'} />
      {mode !== 'OFF' && (
        <text x={26} y={-30} textAnchor="end" className="p2-lcd p2-lcd--mm">
          {lecture?.texte ?? ''}
        </text>
      )}
      <circle cx={0} cy={-11} r={8} fill="#1d2430" />
      <line x1={0} y1={-11} x2={7 * Math.cos((a * Math.PI) / 180)} y2={-11 + 7 * Math.sin((a * Math.PI) / 180)} stroke="#f5b000" strokeWidth={2.5} />
      <text x={-34} y={-14} className="p2-mini">{mode === 'OFF' ? 'OFF' : mode === 'OHM' ? 'Ω' : `${mode}⎓`}</text>
      <text x={34} y={-14} textAnchor="end" className="p2-mini">{mode === 'OFF' ? '' : nomCalibre(mode, c.calibre)}</text>
    </>
  );
}

const Composant2D = memo(function Composant2D({ c, resultat, selectionne, filDe, actions, versSvg, outil }) {
  const drag = useRef(null);
  const g = GEOMETRIE[c.type];
  const debut = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.stopPropagation();
    const p = versSvg(e.clientX, e.clientY);
    drag.current = { dx: c.x * U - p.x, dz: c.z * U - p.y, x0: e.clientX, y0: e.clientY, bouge: false, partie: e.target.dataset?.partie ?? null };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const deplacer = (e) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    if (!d.bouge && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 6) return;
    if (outil !== 'deplacer') return;
    d.bouge = true;
    const p = versSvg(e.clientX, e.clientY);
    actions.deplacer(c.id, (p.x + d.dx) / U, (p.y + d.dz) / U);
  };
  const fin = (e) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    drag.current = null;
    if (!d.bouge) actions.toucherComposant(c.id, d.partie);
  };
  const lecture = c.type === 'multimetre' ? resultat.lectures[c.id] : null;
  const description =
    c.type === 'generateur'
      ? `${c.etiquette}, générateur réglé sur ${nf(c.E ?? 0)} V`
      : c.type === 'resistor'
        ? `${c.etiquette}, conducteur ohmique ${c.cache ? 'de valeur inconnue' : `de ${c.R} Ω`}`
        : c.type === 'lampe'
          ? `${c.etiquette}, lampe 6 V${c.grillee ? ' grillée' : ''}`
          : c.type === 'interrupteur'
            ? `${c.etiquette}, interrupteur ${c.ferme ? 'fermé' : 'ouvert'}`
            : c.type === 'pile'
              ? `${c.etiquette}, pile 4,5 V`
              : `${c.etiquette}, multimètre ${c.mode === 'OFF' || !c.mode ? 'éteint' : `en ${c.mode === 'V' ? 'voltmètre' : c.mode === 'A' ? 'ampèremètre' : 'ohmmètre'}`}`;
  return (
    <g transform={`translate(${c.x * U} ${c.z * U})`} data-composant={c.id}>
      <g
        transform={`rotate(${deg(c.rot)})`}
        className={`p2-composant${outil === 'deplacer' ? ' p2-composant--glisser' : ''}`}
        onPointerDown={debut}
        onPointerMove={deplacer}
        onPointerUp={fin}
        onPointerCancel={() => (drag.current = null)}
        role="button"
        tabIndex={0}
        aria-label={description}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            actions.toucherComposant(c.id, null);
          }
        }}
      >
        {selectionne && <circle r={g.rayon * U} fill="none" stroke="#1553c1" strokeWidth={3} strokeDasharray="8 6" />}
        {c.type === 'generateur' && <Generateur c={c} gen={resultat.generateurs[c.id]} />}
        {c.type === 'pile' && <Pile />}
        {c.type === 'resistor' && <Resistor c={c} />}
        {c.type === 'lampe' && <Lampe c={c} lampe={resultat.lampes[c.id]} />}
        {c.type === 'interrupteur' && <Interrupteur c={c} actions={actions} />}
        {c.type === 'multimetre' && <Multimetre c={c} lecture={lecture} />}
      </g>
      <text x={0} y={-(g.rayon * U) - 6} textAnchor="middle" className="p2-etiquette">
        {c.etiquette}
        {c.type === 'resistor' ? ` · ${c.cache ? '? Ω' : `${c.R} Ω`}` : ''}
      </text>
    </g>
  );
});

function Bornes({ composants, filDe, actions }) {
  return composants.flatMap((c) =>
    BORNES[c.type].map((b) => {
      const [x, , z] = positionBorne(c, b);
      const active = filDe?.c === c.id && filDe?.b === b;
      const cible = Boolean(filDe) && !active;
      const nom = nomBorne(composants, { c: c.id, b });
      const toucher = (e) => {
        e.stopPropagation();
        actions.toucherBorne({ c: c.id, b });
      };
      return (
        <g key={`${c.id}:${b}`} transform={`translate(${x * U} ${z * U})`}>
          {(active || cible) && <circle r={12} fill="none" stroke={active ? '#f5b000' : '#1553c1'} strokeWidth={active ? 4 : 2} opacity={active ? 1 : 0.6} className={active ? 'p2-pulse' : ''} />}
          <circle r={6.5} fill={BORNES_INFO[b].couleur} stroke="#ffffff" strokeWidth={1.5} />
          <circle
            r={17}
            fill="transparent"
            className="p2-borne"
            role="button"
            tabIndex={0}
            aria-label={active ? `${nom} : fil en cours, touche une autre borne` : nom}
            aria-pressed={active}
            data-borne={`${c.id}:${b}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={toucher}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') toucher(e);
            }}
          />
        </g>
      );
    }),
  );
}

function Fils({ composants, fils, selection, actions }) {
  return fils.map((f) => {
    const ca = composants.find((x) => x.id === f.de.c);
    const cb = composants.find((x) => x.id === f.a.c);
    if (!ca || !cb) return null;
    const [ax, , az] = positionBorne(ca, f.de.b).map((v) => v * U);
    const [bx, , bz] = positionBorne(cb, f.a.b).map((v) => v * U);
    const mx = (ax + bx) / 2;
    const mz = (az + bz) / 2 + Math.min(60, 0.12 * Math.hypot(bx - ax, bz - az));
    const choisi = selection === f.id;
    const d = `M${ax} ${az} Q${mx} ${mz} ${bx} ${bz}`;
    return (
      <g key={f.id}>
        {choisi && <path d={d} stroke="#1553c1" strokeWidth={11} fill="none" opacity={0.35} strokeLinecap="round" />}
        <path d={d} stroke={COULEURS_FILS[f.couleur] ?? '#d6332b'} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <path
          d={d}
          stroke="transparent"
          strokeWidth={16}
          fill="none"
          className="p2-fil"
          role="button"
          tabIndex={0}
          aria-label={`Fil ${f.couleur} entre ${nomBorne(composants, f.de)} et ${nomBorne(composants, f.a)}`}
          data-fil={f.id}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            actions.toucherFil(f.id);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') actions.toucherFil(f.id);
          }}
        />
      </g>
    );
  });
}

function Plan2D({ store, actions, api }) {
  const composants = useStore(store, (s) => s.montage.composants);
  const fils = useStore(store, (s) => s.montage.fils);
  const resultat = useStore(store, (s) => s.resultat);
  const selection = useStore(store, (s) => s.selection);
  const outil = useStore(store, (s) => s.outil);
  const filDe = useStore(store, (s) => s.extra.filDe ?? null);
  const svg = useRef(null);
  const [vue, setVue] = useState(VUE_DEPART);
  const pan = useRef(null);

  const versSvg = useCallback((x, y) => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return { x: 0, y: 0 };
    const p = el.createSVGPoint();
    p.x = x;
    p.y = y;
    const r = p.matrixTransform(m.inverse());
    return { x: r.x, y: r.y };
  }, []);

  useEffect(() => {
    if (!api) return;
    api.current = {
      zoom: (f) => setVue((v) => ({ ...v, l: Math.max(260, Math.min(1100, v.l * f)) })),
      vueDessus: () => setVue(VUE_DEPART),
      recentrer: () => setVue(VUE_DEPART),
    };
  }, [api]);

  const h = vue.l * (560 / 880);
  const viewBox = `${vue.cx - vue.l / 2} ${vue.cz - h / 2} ${vue.l} ${h}`;

  return (
    <svg
      ref={svg}
      className="p2"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="Paillasse vue de dessus"
      onPointerDown={(e) => {
        pan.current = { x0: e.clientX, y0: e.clientY, cx: vue.cx, cz: vue.cz, bouge: false };
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        const p = pan.current;
        if (!p || vue.l >= VUE_DEPART.l) return;
        const el = svg.current;
        const k = vue.l / (el?.clientWidth || 880);
        if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 5) p.bouge = true;
        setVue((v) => ({ ...v, cx: p.cx - (e.clientX - p.x0) * k, cz: p.cz - (e.clientY - p.y0) * k }));
      }}
      onPointerUp={() => {
        if (pan.current && !pan.current.bouge) actions.toucherVide();
        pan.current = null;
      }}
    >
      <defs>
        <pattern id="p2-bois" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="#e2c39c" />
          <path d="M0 20 Q30 14 60 20 M0 44 Q30 50 60 44" stroke="#d4b088" strokeWidth="2" fill="none" />
        </pattern>
      </defs>
      <rect x={-410} y={-260} width={820} height={520} rx={18} fill="url(#p2-bois)" stroke="#b98d62" strokeWidth={4} />
      <text x={-396} y={250} className="p2-petit p2-repere">Vue de dessus · l’élève est en bas</text>
      <Fils composants={composants} fils={fils} selection={selection} actions={actions} />
      {composants.map((c) => (
        <Composant2D key={c.id} c={c} resultat={resultat} selectionne={selection === c.id} filDe={filDe} actions={actions} versSvg={versSvg} outil={outil} />
      ))}
      <Bornes composants={composants} filDe={filDe} actions={actions} />
    </svg>
  );
}

export default memo(Plan2D);
