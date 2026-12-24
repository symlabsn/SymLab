'use client';
// Énergie cinétique d'un véhicule ; énergie électrique et prix d'un appareil (PC 3e, P7).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Trait, Txt, f } from './cadre';

const VEHICULES = { moto: ['Moto', 200, '#c9253a'], voiture: ['Voiture', 1000, '#1f6fe0'], camion: ['Camion', 10000, '#0e8f86'] };
const Dessin = ({ id, c }) => {
  if (id === 'moto')
    return (
      <g>
        <path d="M-20 -9L-6 -22H10L18 -9M-6 -22L2 -9H-20" stroke={c} strokeWidth="5" fill="none" strokeLinejoin="round" />
        <path d="M10 -22l-3 -9h8" stroke="#16203a" strokeWidth="3" fill="none" />
        <path d="M-14 -25h16" stroke="#16203a" strokeWidth="5" strokeLinecap="round" />
        {[-20, 18].map((x) => <circle key={x} cx={x} cy="-9" r="8" fill="#fdfcf6" stroke="#23272d" strokeWidth="4" />)}
      </g>
    );
  const camion = id === 'camion';
  return (
    <g>
      {camion ? <path d="M-52 -46H18V-12H-52ZM22 -36H40L50 -24V-12H22Z" fill={c} /> : <path d="M-34 -12V-22L-22 -24L-12 -36H12L22 -24L36 -21V-12Z" fill={c} />}
      {camion ? <path d="M26 -32H38L45 -24H26Z" fill="#dff0fb" /> : <path d="M-17 -25L-9 -33H0V-25ZM4 -25V-33H11L17 -25Z" fill="#dff0fb" />}
      {(camion ? [-40, -24, 34] : [-20, 21]).map((x) => (
        <g key={x}>
          <circle cx={x} cy="-9" r="9" fill="#23272d" />
          <circle cx={x} cy="-9" r="4" fill="#c3cad0" />
        </g>
      ))}
    </g>
  );
};
const kJ = (E) => (E >= 1e6 ? `${f(E / 1e6, 2)} MJ` : `${f(E / 1000, 1)} kJ`);
export function Cinetique() {
  const [id, setId] = useState('voiture');
  const [v, setV] = useState(36);
  const [nom, masse, c] = VEHICULES[id];
  const ms = v / 3.6;
  const E = (masse * ms * ms) / 2;
  // Hauteur de chute qui donne la même vitesse : m × g × h = ½ m v².
  const h = (ms * ms) / 20;
  const L = Math.min(300, (E / 2.0e6) * 300);
  return (
    <Cadre
      titre="Un véhicule en mouvement et son énergie cinétique"
      bilan={`${nom} de ${f(masse)} kg à ${v} km/h (${f(ms, 1)} m/s) : Ec ≈ ${kJ(E)}.`}
      note={`Quand la vitesse double, Ec est multipliée par 4. Un choc à ${v} km/h ressemble à une chute d’environ ${f(h, 1)} m.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#eaf3fb" />
          <rect y="104" width="340" height="106" fill="#fdfcf6" />
          <rect y="92" width="340" height="14" fill="#5b6069" />
          <path d="M0 99H340" stroke="#fff" strokeWidth="1.6" strokeDasharray="14 10" />
          <g transform="translate(110 94)">
            <Dessin id={id} c={c} />
          </g>
          {v > 0 && <Trait a={[170, 66]} b={[170 + v * 1.2, 66]} c="#0f9d58" l={4} k={1} t={7} />}
          <Txt x={174} y={54} a="start" c="#0f9d58">{`v = ${v} km/h`}</Txt>
          <Txt x={20} y={132} a="start">Énergie cinétique</Txt>
          <rect x="20" y="140" width="300" height="20" fill="#eef2f9" stroke="#8a96ab" />
          <rect x="20" y="140" width={L} height="20" fill="#e8781a" />
          <Txt x={20} y={176} a="start" p>0</Txt>
          <Txt x={320} y={176} a="end" p>2 MJ</Txt>
          {E > 2e6 && <Txt x={170} y={155}>hors de l’échelle</Txt>}
          <Txt x={170} y={198} c="#b45309">{`Ec ≈ ${kJ(E)}`}</Txt>
        </>
      }
    >
      <Reglages>
        <Puces nom="Véhicule" options={Object.entries(VEHICULES).map(([k, x]) => [k, x[0]])} v={id} onChange={setId} />
        <Glissiere nom="Vitesse" texte={`${v} km/h`} v={v} min={0} max={108} pas={9} onChange={setV} />
      </Reglages>
    </Cadre>
  );
}
const APPAREILS = { del: ['Lampe à DEL', 8], ventilateur: ['Ventilateur', 50], tele: ['Télévision', 80], fer: ['Fer à repasser', 1200], clim: ['Climatiseur', 1500] };
/** Première tranche du tarif domestique 2026 (F CFA par kWh, hors taxes). */
const PRIX = 82;
export function Facture() {
  const [id, setId] = useState('ventilateur');
  const [h, setH] = useState(8);
  const [nom, P] = APPAREILS[id];
  const jour = (P * h) / 1000;
  const mois = jour * 30;
  const chiffres = f(mois, 1).padStart(6, '0');
  return (
    <Cadre
      titre="Un appareil électrique, son compteur et le prix de son énergie"
      bilan={`${f(P / 1000, 3)} kW × ${h} h = ${f(jour, 3)} kWh par jour, soit ${f(mois, 2)} kWh en 30 jours : environ ${f(mois * PRIX, 0)} F CFA.`}
      note={`Prix du kWh dans la première tranche du tarif domestique de 2026 : ${PRIX} F CFA, sans les taxes ni la redevance.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <rect x="24" y="20" width="130" height="150" rx="10" fill="#e8ecef" stroke="#5b6b86" strokeWidth="2" />
          <rect x="38" y="36" width="102" height="34" rx="4" fill="#0c1a14" />
          <text x="89" y="60" textAnchor="middle" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" fill="#7dff9a">
            {chiffres}
          </text>
          <Txt x={89} y={88}>kWh en 30 jours</Txt>
          <circle cx="89" cy="126" r="26" fill="#fff" stroke="#5b6b86" strokeWidth="2" />
          <path d={`M89 126L${89 + Math.sin((h / 24) * Math.PI * 2) * 20} ${126 - Math.cos((h / 24) * Math.PI * 2) * 20}`} stroke="#c9253a" strokeWidth="3" />
          <path d={`M89 126L89 104A22 22 0 ${h > 12 ? 1 : 0} 1 ${89 + Math.sin((Math.min(h, 23.9) / 24) * Math.PI * 2) * 22} ${126 - Math.cos((Math.min(h, 23.9) / 24) * Math.PI * 2) * 22}Z`} fill="#ffd95e" opacity="0.7" />
          <Txt x={89} y={166} p>{`${h} h sur 24`}</Txt>
          <Txt x={176} y={40} a="start">Pour un mois</Txt>
          {Object.entries(APPAREILS).map(([k, [n, p]], i) => {
            const e = (p * h * 30) / 1000;
            return (
              <g key={k} opacity={k === id ? 1 : 0.45}>
                <Txt x={176} y={62 + i * 27} a="start" p>{n}</Txt>
                <rect x="176" y={66 + i * 27} width={Math.max(1.5, (e / (1.5 * h * 30 || 1)) * 140)} height="9" fill={k === id ? '#e8590c' : '#5b6b86'} />
              </g>
            );
          })}
        </>
      }
    >
      <Reglages>
        <Puces nom="Appareil" options={Object.entries(APPAREILS).map(([k, [n, p]]) => [k, `${n}, ${f(p)} W`])} v={id} onChange={setId} />
        <Glissiere nom="Marche" texte={`${h} h par jour`} v={h} min={1} max={24} onChange={setH} />
      </Reglages>
    </Cadre>
  );
}
