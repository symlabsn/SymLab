'use client';
// Matériel virtuel : mettre en évidence le dioxyde de carbone rejeté par la respiration, avec
// l'eau de chaux (qui se trouble) ou le bleu de bromothymol (qui jaunit). On compare un
// montage à son témoin en faisant avancer le temps. Modèle : src/lib/svt/respiration.js.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { MONTAGES_RESPIRATION, etatReactif } from '@/lib/svt/respiration';
import './svt.css';

// Première lettre en minuscule seulement : les sigles (BBT) gardent leurs majuscules.
const minusculeInitiale = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const TEMPS = [0, 0.5, 1, 5, 15, 30, 60, 120];
const texteTemps = (t) => (t === 0 ? 'au départ' : t < 1 ? '30 secondes' : t < 60 ? `${t} min` : `${t / 60} h`);
const COULEURS = {
  limpide: '#e6f2fb',
  'légèrement troublée': '#eef0f2',
  troublée: '#fbfbf8',
  'bleu-vert': '#2f8f9d',
  vert: '#4c9a4a',
  jaune: '#e2be3a',
};

function Bulles({ x, y }) {
  return (
    <g fill="none" stroke="#7aa6c9" strokeWidth={1.2}>
      <circle cx={x} cy={y} r={3} />
      <circle cx={x + 5} cy={y - 14} r={2.5} />
      <circle cx={x - 3} cy={y - 26} r={2} />
    </g>
  );
}

function Tube({ etat }) {
  const trouble = etat === 'troublée' ? 0.9 : etat === 'légèrement troublée' ? 0.45 : 0;
  return (
    <g>
      <path d="M70 40 V150 a20 20 0 0 0 40 0 V40" fill="#fff" stroke="#5b6472" strokeWidth={2} />
      <path d="M72 80 V150 a18 18 0 0 0 36 0 V80 Z" fill={COULEURS[etat] || COULEURS.limpide} />
      {trouble ? <path d="M72 80 V150 a18 18 0 0 0 36 0 V80 Z" fill="#ffffff" opacity={trouble} /> : null}
      {etat === 'troublée' ? <ellipse cx={90} cy={160} rx={14} ry={4} fill="#d7d7d2" /> : null}
    </g>
  );
}

function Schema({ id, t }) {
  const m = MONTAGES_RESPIRATION[id];
  const etat = etatReactif(id, t);
  const enCours = t > 0 && Number.isFinite(m.minutes);
  if (id === 'air-expire' || id === 'air-ambiant') {
    return (
      <svg viewBox="0 0 180 190" role="img" aria-label={`${m.titre} : eau de chaux ${etat}`}>
        <Tube etat={etat} />
        <line x1={92} y1={4} x2={92} y2={146} stroke={id === 'air-expire' ? '#c0504d' : '#5b6472'} strokeWidth={4} strokeLinecap="round" />
        {t > 0 ? <Bulles x={96} y={140} /> : null}
        {id === 'air-ambiant' ? (
          <g>
            <ellipse cx={140} cy={18} rx={26} ry={14} fill="#d9534f" opacity={0.85} />
            <path d="M114 18 H92" stroke="#5b6472" strokeWidth={4} />
            <text x={140} y={46} textAnchor="middle" className="svt-txt">pompe</text>
          </g>
        ) : (
          <text x={140} y={22} textAnchor="middle" className="svt-txt">paille</text>
        )}
      </svg>
    );
  }
  const eau = m.reactif === 'bbt';
  const animal = id === 'bocal-criquets' || id === 'eau-poisson';
  return (
    <svg viewBox="0 0 180 190" role="img" aria-label={`${m.titre} : ${eau ? `BBT ${etat}` : `eau de chaux ${etat}`}`}>
      <rect x={20} y={26} width={140} height={150} rx={14} fill={eau ? COULEURS[etat] : '#f7fbff'} opacity={eau ? 0.75 : 1} stroke="#5b6472" strokeWidth={2} />
      <rect x={14} y={16} width={152} height={14} rx={4} fill="#8a6d4b" />
      {eau ? null : (
        <g>
          <rect x={64} y={132} width={52} height={40} rx={6} fill={COULEURS[etat]} stroke="#5b6472" />
          {etat !== 'limpide' ? <rect x={64} y={132} width={52} height={40} rx={6} fill="#fff" opacity={etat === 'troublée' ? 0.9 : 0.45} /> : null}
          <text x={90} y={126} textAnchor="middle" className="svt-txt">eau de chaux</text>
        </g>
      )}
      {animal && !eau
        ? [
            [48, 70],
            [110, 92],
            [76, 104],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse cx={0} cy={0} rx={14} ry={5} fill="#7b8f3a" />
              <path d="M-6 3 L-14 12 M2 3 L-4 13 M8 2 L16 11" stroke="#5c6b2a" strokeWidth={1.5} />
              <circle cx={13} cy={-2} r={3} fill="#5c6b2a" />
            </g>
          ))
        : null}
      {animal && eau ? (
        <g transform="translate(90 100)">
          <ellipse cx={0} cy={0} rx={24} ry={10} fill="#e08b3b" />
          <path d="M-22 0 L-38 -10 L-38 10 Z" fill="#e08b3b" />
          <circle cx={14} cy={-3} r={2} fill="#1d2433" />
        </g>
      ) : null}
      {enCours && animal && eau ? <Bulles x={110} y={86} /> : null}
    </svg>
  );
}

export default function TestCO2({ montages = ['air-ambiant', 'air-expire'] }) {
  const monte = useMonte();
  const ids = montages.filter((m) => MONTAGES_RESPIRATION[m]);
  const [k, setK] = useState(0);
  const t = TEMPS[k];
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <label className="svt-reglages" style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>
        Temps écoulé : {texteTemps(t)}
        <input className="svt-curseur" type="range" min={0} max={TEMPS.length - 1} value={k} onChange={(e) => setK(Number(e.target.value))} aria-valuetext={texteTemps(t)} />
      </label>
      <div className="svt-pots">
        {ids.map((id) => {
          const m = MONTAGES_RESPIRATION[id];
          const etat = etatReactif(id, t);
          return (
            <section key={id} className="svt-pot" aria-label={m.titre}>
              <b>{m.titre}</b>
              <Schema id={id} t={t} />
              <p className="svt-note">
                {m.reactif === 'bbt' ? 'Bleu de bromothymol (BBT)' : 'Eau de chaux'} : <b>{etat}</b>
                {Number.isFinite(m.minutes) ? '' : ' (témoin)'}
              </p>
            </section>
          );
        })}
      </div>
      <p className="svt-note" aria-live="polite">
        {texteTemps(t)} : {ids.map((id) => `${minusculeInitiale(MONTAGES_RESPIRATION[id].titre)}, ${etatReactif(id, t)}`).join(' ; ')}. Durées indicatives : elles dépendent du débit d’air, du nombre d’animaux et du volume de réactif.
      </p>
      <p className="svt-note">L’eau de chaux se trouble et le BBT devient jaune en présence de dioxyde de carbone.</p>
    </div>
  );
}
