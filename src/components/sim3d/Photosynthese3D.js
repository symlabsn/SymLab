'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Moon } from 'lucide-react';
import { photosynthese as P } from '@/modules/simulations';
import Sim3DShell from './Sim3DShell';
import { Readout, Slider, Switch, fr } from './Controls';

const Scene = dynamic(() => import('./scenes/PhotosyntheseScene'), {
  ssr: false,
  loading: () => <div className="s3d-stage-loading">Préparation de la plante…</div>,
});

const PAS = 0.25; // secondes entre deux mises à jour de l'amidon
const HISTO = 120; // 30 s d'historique
const IODE = { 'bleu-noir': '#1F2440', 'bleu léger': '#6C80B8', 'jaune-orangé': '#E0A43A' };

/** Courbe de l'amidon des 30 dernières secondes, seuil du test à l'iode à 40. */
function CourbeAmidon({ points }) {
  const W = 300;
  const H = 110;
  const pad = { l: 28, r: 8, t: 8, b: 18 };
  const x = (i) => pad.l + (i / (HISTO - 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const d = points.map((v, i) => `${i ? 'L' : 'M'}${x(i + HISTO - points.length).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const last = points[points.length - 1] ?? 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Amidon dans la feuille : ${fr(last, 0)} sur 100`} style={{ display: 'block' }}>
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth="1" />
          <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">{v}</text>
        </g>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={y(40)} y2={y(40)} stroke="var(--muted)" strokeWidth="1" strokeDasharray="4 4" />
      <text x={W - pad.r} y={y(40) - 4} textAnchor="end" fontSize="10" fill="var(--muted)">seuil eau iodée</text>
      <path d={d} fill="none" stroke="var(--svt)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <text x={pad.l} y={H - 4} fontSize="10" fill="var(--muted)">− 30 s</text>
      <text x={W - pad.r} y={H - 4} textAnchor="end" fontSize="10" fill="var(--muted)">maintenant</text>
    </svg>
  );
}

export default function Photosynthese3D() {
  const [lumiere, setLumiere] = useState(60);
  const [co2, setCo2] = useState(40);
  const [eau, setEau] = useState(80);
  const [chlorophylle, setChlorophylle] = useState(true);
  const [amidon, setAmidon] = useState(0);
  const [histo, setHisto] = useState([0]);
  const tauxRef = useRef(0);

  const { taux, facteurLimitant } = P.tauxPhotosynthese({ lumiere, co2, eau, chlorophylle });
  tauxRef.current = taux;

  // Horloge de la feuille : l'amidon évolue en continu selon le taux actuel.
  useEffect(() => {
    const id = setInterval(() => {
      setAmidon((a) => {
        const next = P.evoluerAmidon(a, tauxRef.current, PAS);
        setHisto((h) => [...h.slice(-(HISTO - 1)), next]);
        return next;
      });
    }, PAS * 1000);
    return () => clearInterval(id);
  }, []);

  const state = useMemo(() => ({ lumiere, co2, eau, chlorophylle, amidon }), [lumiere, co2, eau, chlorophylle, amidon]);
  const iode = P.testEauIodee(amidon);
  const pct = (v) => `${v} %`;

  return (
    <Sim3DShell
      simId="photosynthese-3d"
      state={state}
      stage={<Scene lumiere={lumiere} co2={co2} eau={eau} chlorophylle={chlorophylle} taux={taux} />}
      hud={(
        <>
          <Readout label="Production" value={`${Math.round(taux * 100)} %`} tone={taux === 1 ? 'good' : undefined} />
          <Readout label="O₂" value={`${P.bullesParMinute(taux)} bulles/min`} />
          <Readout label="Limité par" value={facteurLimitant ? P.FACTEURS[facteurLimitant].replace(' (CO₂)', '') : 'rien'} tone={facteurLimitant ? 'warn' : 'good'} />
        </>
      )}
      controls={(
        <>
          <div className="s3d-group">
            <Slider label="Lumière" value={lumiere} min={0} max={100} step={5} format={pct} onChange={setLumiere} />
            <Slider label="Dioxyde de carbone (CO₂)" value={co2} min={0} max={100} step={5} format={pct} onChange={setCo2} />
            <Slider label="Eau du sol" value={eau} min={0} max={100} step={5} format={pct} onChange={setEau} />
            <Switch label="Feuille verte (avec chlorophylle)" checked={chlorophylle} onChange={setChlorophylle} />
          </div>
          <div className="s3d-group">
            <div className="s3d-card">
              <h3>Amidon dans la feuille : {fr(amidon, 0)} / 100</h3>
              <CourbeAmidon points={histo} />
            </div>
            <div className="s3d-card" style={{ display: 'flex', gap: '.875rem', alignItems: 'center' }}>
              <span
                aria-hidden="true"
                style={{ flex: 'none', width: 44, height: 44, borderRadius: '50%', background: IODE[iode.couleur], border: '2px solid var(--line)' }}
              />
              <div>
                <h3>Test à l’eau iodée : {iode.couleur}</h3>
                <p>{iode.conclusion}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn-sym btn-sym-ghost"
              style={{ minHeight: 48, justifyContent: 'center' }}
              onClick={() => { setAmidon(0); setHisto([0]); }}
            >
              <Moon size={18} aria-hidden="true" /> Placer la plante 48 h à l’obscurité (vider l’amidon)
            </button>
          </div>
        </>
      )}
      retenir={(
        <>
          <div className="s3d-card">
            <h3>Les végétaux chlorophylliens fabriquent leur matière</h3>
            <p>À la lumière, les feuilles vertes produisent de la matière organique (de l’amidon) à partir d’eau et de dioxyde de carbone, et rejettent du dioxygène : c’est la photosynthèse.</p>
          </div>
          <div className="s3d-card">
            <h3>Les conditions nécessaires</h3>
            <p>Lumière, chlorophylle, eau et CO₂ sont tous indispensables. Le facteur le plus insuffisant limite la production : l’augmenter accélère la photosynthèse, augmenter les autres ne sert à rien.</p>
          </div>
          <div className="s3d-card">
            <h3>Mettre l’amidon en évidence</h3>
            <p>L’eau iodée colore l’amidon en bleu-noir. Une feuille gardée à l’obscurité ou la partie blanche d’une feuille panachée ne bleuit pas.</p>
          </div>
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>Modèle simplifié : chaque facteur est exprimé en pourcentage du besoin de la plante ; au-delà de {P.SATURATION} %, il ne limite plus.</p>
        </>
      )}
    />
  );
}
