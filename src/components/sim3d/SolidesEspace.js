'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { solides } from '@/modules/simulations';
import Sim3DShell from './Sim3DShell';
import { Readout, Segmented, Slider, Switch, fr } from './Controls';

const Scene = dynamic(() => import('./scenes/SolidesScene'), {
  ssr: false,
  loading: () => <div className="s3d-stage-loading">Préparation de la scène 3D…</div>,
});

const DIM = { min: 0.5, max: 10, step: 0.5 };
const DEFAULTS = { a: 2, L: 5, l: 3, h: 2, r: 1.5 };
const FORMULES = {
  cube: { v: 'V = a × a × a', al: 'Aₗ = 4 × a × a', at: 'Aₜ = 6 × a × a' },
  pave: { v: 'V = L × l × h', al: 'Aₗ = 2 × (L + l) × h', at: 'Aₜ = 2 × (L×l + L×h + l×h)' },
  cylindre: { v: 'V = π × r × r × h', al: 'Aₗ = 2 × π × r × h', at: 'Aₜ = Aₗ + 2 × π × r × r' },
};

export default function SolidesEspace() {
  const [type, setType] = useState('pave');
  const [all, setAll] = useState(DEFAULTS);
  const [patron, setPatron] = useState(0);
  const [labels, setLabels] = useState(true);

  const keys = solides.SOLIDES[type].dims;
  const dims = useMemo(() => Object.fromEntries(keys.map((k) => [k, all[k]])), [keys, all]);
  const m = solides.mesurerSolide(type, dims);
  const state = useMemo(() => ({ type, dims, patron }), [type, dims, patron]);
  const f = FORMULES[type];

  return (
    <Sim3DShell
      simId="solides-espace"
      state={state}
      stage={<Scene type={type} dims={dims} patron={patron} labels={labels} />}
      hud={(
        <>
          <Readout label="Volume" value={`${fr(m.volume)} cm³`} />
          <Readout label="Aire totale" value={`${fr(m.aireTotale)} cm²`} />
          {patron > 0 && <Readout label="Patron" value={`${Math.round(patron * 100)} %`} tone={patron >= 1 ? 'good' : undefined} />}
        </>
      )}
      controls={(
        <>
          <div className="s3d-group">
            <Segmented
              label="Solide"
              value={type}
              onChange={(t) => { setType(t); }}
              options={Object.entries(solides.SOLIDES).map(([id, s]) => [id, s.nom])}
            />
            {keys.map((k) => (
              <Slider
                key={k}
                label={`${solides.DIMENSIONS[k]} (${k})`}
                value={all[k]}
                {...DIM}
                max={k === 'r' ? 5 : DIM.max}
                unit="cm"
                onChange={(v) => setAll((s) => ({ ...s, [k]: v }))}
              />
            ))}
            <Slider
              label={type === 'cylindre' ? 'Dérouler le cylindre' : 'Déplier le patron'}
              value={Math.round(patron * 100)}
              min={0}
              max={100}
              step={5}
              format={(v) => `${v} %`}
              onChange={(v) => setPatron(v / 100)}
            />
            <Switch label="Afficher les dimensions" checked={labels} onChange={setLabels} />
          </div>
          <div className="s3d-group">
            <div className="s3d-card">
              <h3>Mesures en direct</h3>
              <table className="s3d-table">
                <tbody>
                  <tr><th scope="row">Faces · arêtes · sommets</th><td>{m.faces} · {m.aretes} · {m.sommets}</td></tr>
                  <tr><th scope="row">Aire latérale <small>({f.al})</small></th><td>{fr(m.aireLaterale)} cm²</td></tr>
                  <tr><th scope="row">Aire totale <small>({f.at})</small></th><td>{fr(m.aireTotale)} cm²</td></tr>
                  <tr><th scope="row">Volume <small>({f.v})</small></th><td>{fr(m.volume)} cm³</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
      retenir={(
        <>
          <div className="s3d-card">
            <h3>Le pavé droit et le cube</h3>
            <p>Le pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets. Le cube est un pavé droit dont les 6 faces sont des carrés identiques.</p>
          </div>
          <div className="s3d-card">
            <h3>Le patron</h3>
            <p>Un patron est une figure plane qui, une fois pliée, forme le solide sans trou ni chevauchement. L’aire du patron est l’aire totale du solide.</p>
          </div>
          <div className="s3d-card">
            <h3>Le volume</h3>
            <p>Volume du pavé : V = L × l × h. Volume du cube : V = a × a × a. Volume du cylindre : V = aire de la base × hauteur = π × r × r × h. L’unité est le cm³ quand les longueurs sont en cm.</p>
          </div>
          <div className="s3d-card">
            <h3>Le cylindre déroulé</h3>
            <p>Sa surface latérale déroulée est un rectangle de hauteur h et de longueur le périmètre de la base, 2 × π × r.</p>
          </div>
        </>
      )}
    />
  );
}
