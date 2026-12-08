'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Pause, Play } from 'lucide-react';
import { cellule as C } from '@/modules/simulations';
import Sim3DShell from './Sim3DShell';
import { Readout, Segmented, Slider, Switch, fr } from './Controls';

const Scene = dynamic(() => import('./scenes/CelluleScene'), {
  ssr: false,
  loading: () => <div className="s3d-stage-loading">Préparation de la cellule…</div>,
});

const DUREE_LECTURE = 6; // secondes pour une division complète

export default function Cellule3D() {
  const [vue, setVue] = useState('cellule');
  const [type, setType] = useState('animale');
  const [coupe, setCoupe] = useState(true);
  const [selection, setSelection] = useState(null);
  const [division, setDivision] = useState(0);
  const [divisions, setDivisions] = useState(1);
  const [lecture, setLecture] = useState(false);
  const raf = useRef(0);

  // Lecture : la division avance d'elle-même, la scène suit en temps réel.
  useEffect(() => {
    if (!lecture) return undefined;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setDivision((p) => {
        const next = Math.min(1, p + dt / DUREE_LECTURE);
        if (next >= 1) setLecture(false);
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [lecture]);

  const state = useMemo(() => ({ type, selection, division, divisions }), [type, selection, division, divisions]);
  const etape = C.etapeDivision(division);
  const organites = C.organitesDe(type);
  const sel = C.ORGANITES.find((o) => o.id === selection);

  const changeType = (t) => {
    setType(t);
    if (selection && !C.organitesDe(t).some((o) => o.id === selection)) setSelection(null);
  };

  return (
    <Sim3DShell
      simId="cellule-3d"
      state={state}
      hint={vue === 'cellule' ? 'Touche un élément pour le nommer' : undefined}
      stage={<Scene vue={vue} type={type} coupe={coupe} division={division} divisions={divisions} selection={selection} onSelect={setSelection} />}
      hud={(
        <>
          {vue === 'cellule' && <Readout label="Élément" value={sel ? sel.nom : 'touche la cellule'} tone={sel ? 'good' : undefined} />}
          {vue === 'division' && <Readout label="Étape" value={etape.nom} tone={etape.index === 3 ? 'good' : undefined} />}
          {vue === 'division' && <Readout label="Noyaux" value={etape.noyaux} />}
          {vue === 'multiplication' && <Readout label={`Après ${divisions} division${divisions > 1 ? 's' : ''}`} value={`${fr(C.cellulesApres(divisions), 0)} cellules`} />}
        </>
      )}
      controls={(
        <>
          <div className="s3d-group">
            <Segmented label="Vue" value={vue} onChange={(v) => { setVue(v); setLecture(false); }} options={[['cellule', 'Cellule'], ['division', 'Division'], ['multiplication', 'Multiplication']]} />
            <Segmented label="Type de cellule" value={type} onChange={changeType} options={[['animale', 'Animale'], ['vegetale', 'Végétale']]} />
          </div>

          {vue === 'cellule' && (
            <div className="s3d-group">
              <Switch label="Vue en coupe" checked={coupe} onChange={setCoupe} />
              <div>
                <div className="s3d-label"><span>Éléments de la cellule {type === 'animale' ? 'animale' : 'végétale'}</span></div>
                <div className="s3d-chips">
                  {organites.map((o) => (
                    <button key={o.id} type="button" className="s3d-chip-btn" aria-pressed={selection === o.id} onClick={() => setSelection(o.id)}>
                      {o.nom}
                    </button>
                  ))}
                </div>
              </div>
              <div className="s3d-card" aria-live="polite">
                <h3>{sel ? sel.nom : 'Touche un élément'}</h3>
                <p>{sel ? sel.role : 'Touche un élément dans la scène ou dans la liste : il s’allume et son rôle s’affiche ici.'}</p>
                {sel && sel.dans.length === 1 && <p style={{ marginTop: '.4rem', fontWeight: 700, color: 'var(--svt)' }}>Seulement dans la cellule végétale.</p>}
              </div>
            </div>
          )}

          {vue === 'division' && (
            <div className="s3d-group">
              <Slider
                label="Avancement de la division"
                value={Math.round(division * 100)}
                min={0}
                max={100}
                step={1}
                format={(v) => `${v} %`}
                onChange={(v) => { setLecture(false); setDivision(v / 100); }}
              />
              <button
                type="button"
                className="btn-sym btn-sym-primary"
                style={{ minHeight: 48, justifyContent: 'center' }}
                onClick={() => { if (division >= 1) setDivision(0); setLecture((l) => !l); }}
              >
                {lecture ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                {lecture ? 'Pause' : division >= 1 ? 'Rejouer la division' : 'Lancer la division'}
              </button>
              <ol className="s3d-missions" aria-label="Étapes de la division">
                {C.ETAPES_DIVISION.map((e, i) => (
                  <li key={e.nom} className="s3d-mission" data-done={i <= etape.index}>
                    <span className="s3d-mission-ico" aria-hidden="true">{i + 1}</span>
                    <div><b>{e.nom}</b><div style={{ color: 'var(--muted)' }}>{e.texte}</div></div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {vue === 'multiplication' && (
            <div className="s3d-group">
              <Slider label="Nombre de divisions successives" value={divisions} min={0} max={12} step={1} decimals={0} onChange={setDivisions} />
              <div className="s3d-card">
                <h3>{fr(C.cellulesApres(divisions), 0)} cellules</h3>
                <p>
                  Chaque division double le nombre de cellules : 1 → 2 → 4 → 8… Après {divisions} division{divisions > 1 ? 's' : ''}, il y a 2
                  <sup>{divisions}</sup> = {fr(C.cellulesApres(divisions), 0)} cellules. C’est ainsi qu’un être vivant grandit.
                </p>
              </div>
            </div>
          )}
        </>
      )}
      retenir={(
        <>
          <div className="s3d-card">
            <h3>Tous les êtres vivants sont faits de cellules</h3>
            <p>Une cellule comprend une membrane, du cytoplasme et un noyau. On l’observe au microscope.</p>
          </div>
          <div className="s3d-card">
            <h3>Cellule végétale</h3>
            <p>En plus, elle possède une paroi rigide, une grande vacuole et, dans les parties vertes, des chloroplastes.</p>
          </div>
          <div className="s3d-card">
            <h3>La division cellulaire</h3>
            <p>Le noyau se divise d’abord, puis le cytoplasme : une cellule mère donne deux cellules filles identiques. Les divisions successives permettent la croissance.</p>
          </div>
        </>
      )}
    />
  );
}
