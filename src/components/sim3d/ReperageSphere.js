'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { sphere as S } from '@/modules/simulations';
import Sim3DShell from './Sim3DShell';
import { Readout, Slider, Switch, fr } from './Controls';

const Scene = dynamic(() => import('./scenes/SphereScene'), {
  ssr: false,
  loading: () => <div className="s3d-stage-loading">Préparation du globe…</div>,
});

const fmtLat = (v) => (v === 0 ? '0°' : `${Math.abs(v)}° ${v > 0 ? 'N' : 'S'}`);
const fmtLon = (v) => (v === 0 || Math.abs(v) === 180 ? `${Math.abs(v)}°` : `${Math.abs(v)}° ${v > 0 ? 'E' : 'O'}`);
const dakar = S.LIEUX.find((l) => l.id === 'dakar');

export default function ReperageSphere() {
  const [lat, setLat] = useState(30);
  const [lon, setLon] = useState(20);
  const [follow, setFollow] = useState(true);
  const [labels, setLabels] = useState(true);

  const state = useMemo(() => ({ lat, lon }), [lat, lon]);
  const h = S.hemispheres(lat, lon);
  const proche = S.lieuProche(lat, lon, 150);
  const dDakar = S.distanceKm(state, dakar);

  return (
    <Sim3DShell
      simId="reperage-sphere"
      state={state}
      stage={<Scene lat={lat} lon={lon} follow={follow} labels={labels} />}
      hud={(
        <>
          <Readout label="P" value={S.formaterCoordonnees(lat, lon)} />
          {proche && <Readout label="Près de" value={proche.nom} tone="good" />}
        </>
      )}
      controls={(
        <>
          <div className="s3d-group">
            <Slider label="Latitude (angle depuis l’équateur)" value={lat} min={-90} max={90} step={1} format={fmtLat} onChange={setLat} />
            <Slider label="Longitude (angle depuis Greenwich)" value={lon} min={-180} max={180} step={1} format={fmtLon} onChange={setLon} />
            <div>
              <div className="s3d-label"><span>Aller à (Dakar, c’est à toi de le trouver !)</span></div>
              <div className="s3d-chips">
                {S.LIEUX.filter((l) => l.id !== 'dakar').map((l) => {
                  const on = Math.round(l.lat) === lat && Math.round(l.lon) === lon;
                  return (
                    <button key={l.id} type="button" className="s3d-chip-btn" aria-pressed={on} onClick={() => { setLat(Math.round(l.lat)); setLon(Math.round(l.lon)); }}>
                      {l.nom}
                    </button>
                  );
                })}
              </div>
            </div>
            <Switch label="Tourner le globe vers P" checked={follow} onChange={setFollow} />
            <Switch label="Afficher les noms" checked={labels} onChange={setLabels} />
          </div>
          <div className="s3d-group">
            <div className="s3d-card">
              <h3>Le point P en direct</h3>
              <table className="s3d-table">
                <tbody>
                  <tr><th scope="row">Coordonnées</th><td>{S.formaterCoordonnees(lat, lon)}</td></tr>
                  <tr><th scope="row">Hémisphère</th><td>{h.ns === 'Équateur' ? 'Sur l’équateur' : h.ns} · {lon === 0 || Math.abs(lon) === 180 ? (lon === 0 ? 'Greenwich' : 'Antiméridien') : h.eo}</td></tr>
                  <tr><th scope="row">Longueur de son parallèle</th><td>{fr(S.longueurParallele(lat), 0)} km</td></tr>
                  <tr><th scope="row">Distance à Dakar</th><td>{fr(dDakar, 0)} km</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
      retenir={(
        <>
          <div className="s3d-card">
            <h3>Parallèles et équateur</h3>
            <p>Les parallèles sont des cercles parallèles à l’équateur (en bleu). Ils rétrécissent vers les pôles. La latitude se mesure de 0° (équateur) à 90° Nord ou Sud (pôles).</p>
          </div>
          <div className="s3d-card">
            <h3>Méridiens et Greenwich</h3>
            <p>Les méridiens sont des demi-cercles qui vont d’un pôle à l’autre. Le méridien de Greenwich (en rouge) est la référence : la longitude se mesure de 0° à 180° Est ou Ouest.</p>
          </div>
          <div className="s3d-card">
            <h3>Repérer un point</h3>
            <p>Un point de la sphère est repéré par deux angles : sa latitude puis sa longitude. Dakar : environ 14° 41′ N ; 17° 27′ O. Aux pôles, tous les méridiens se rejoignent : la longitude n’y a plus de sens.</p>
          </div>
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>Contours des continents très simplifiés, pour se repérer seulement.</p>
        </>
      )}
    />
  );
}
