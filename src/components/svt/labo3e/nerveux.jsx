'use client';
// Temps de réaction mesuré par l'élève ; distance d'arrêt d'un véhicule selon l'état du conducteur (SVT 3e, L1).
import { useEffect, useRef, useState } from 'react';
import { ecrireFr } from '@/lib/maths/nombres';
import { Cadre, Glissiere, Puces, Reglages, Txt } from '@/components/pc/labo3e/cadre';

const f = (x, d = 0) => ecrireFr(Math.round(x * 10 ** d) / 10 ** d);
export function Reaction() {
  const [phase, setPhase] = useState('pret');
  const [essais, setEssais] = useState([]);
  const minuterie = useRef();
  const depart = useRef(0);
  useEffect(() => () => clearTimeout(minuterie.current), []);
  const lancer = () => {
    setPhase('attente');
    minuterie.current = setTimeout(() => { depart.current = performance.now(); setPhase('vert'); }, 1200 + Math.random() * 2600);
  };
  const toucher = () => {
    if (phase === 'attente') { clearTimeout(minuterie.current); setPhase('tot'); }
    else if (phase === 'vert') { setEssais((l) => [...l, Math.round(performance.now() - depart.current)].slice(-5)); setPhase('fini'); }
    else lancer();
  };
  const moy = essais.length ? Math.round(essais.reduce((a, b) => a + b, 0) / essais.length) : null;
  const feu = { attente: 0, tot: 0, vert: 2 }[phase] ?? 1;
  const X = (ms) => 118 + (Math.min(600, ms) / 600) * 200;
  return (
    <Cadre
      titre="Feu tricolore et temps de réaction"
      ok={phase === 'tot' ? 'non' : 'oui'}
      bilan={phase === 'attente' ? 'Attends le vert…' : phase === 'vert' ? 'Vert : touche !' : phase === 'tot' ? 'Trop tôt : tu as anticipé, l’essai ne compte pas.' : moy ? `Dernier essai : ${essais[essais.length - 1]} ms. Moyenne de ${essais.length} essai${essais.length > 1 ? 's' : ''} : ${moy} ms.` : 'Prêt pour le premier essai.'}
      note="Trajet du message : rétine, nerf optique, cerveau qui décide, moelle épinière, nerf, muscles du doigt. L’écran ajoute quelques dizaines de millisecondes."
      dessin={
        <>
          <rect width="340" height="210" fill="#e8eef7" />
          <rect x="24" y="20" width="58" height="150" rx="14" fill="#20262e" />
          {['#e5383b', '#f4a300', '#2fbf5b'].map((c, i) => <circle key={c} cx="53" cy={47 + i * 48} r="19" fill={i === feu ? c : '#3a424d'} />)}
          <rect x="49" y="170" width="8" height="34" fill="#20262e" />
          <Txt x={118} y={26} a="start">Mes essais</Txt>
          {essais.map((ms, i) => (
            <g key={i}>
              <rect x="118" y={38 + i * 24} width={Math.max(3, X(ms) - 118)} height="16" rx="4" fill={i === essais.length - 1 ? '#1d5fd1' : '#9fb9e6'} />
              <Txt x={X(ms) + 5} y={51 + i * 24} a="start" p>{`${ms}`}</Txt>
            </g>
          ))}
          {[0, 200, 400, 600].map((v) => <g key={v}><path d={`M${X(v)} 164V170`} stroke="#33415c" /><Txt x={X(v)} y={183} p>{`${v}`}</Txt></g>)}
          <path d="M118 164H318" stroke="#33415c" />
          <Txt x={218} y={200} p>temps de réaction (ms)</Txt>
        </>
      }
    >
      <Reglages>
        <button type="button" className={'btn-sym btn-sym-primary'} style={{ minHeight: 64, width: '100%', touchAction: 'manipulation' }} onPointerDown={(e) => { e.preventDefault(); toucher(); }} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); toucher(); } }}>
          {phase === 'attente' ? 'Attends le vert' : phase === 'vert' ? 'Touche !' : essais.length || phase === 'tot' ? 'Nouvel essai' : 'Commencer'}
        </button>
        {essais.length > 0 && <button type="button" className="btn-sym btn-sym-sm" onClick={() => { clearTimeout(minuterie.current); setEssais([]); setPhase('pret'); }}>Effacer mes essais</button>}
      </Reglages>
    </Cadre>
  );
}

/** Temps de réaction du conducteur (s) : ordres de grandeur. */
const ETATS = { repose: ['Reposé', 1], telephone: ['Au téléphone', 2], alcool: ['Alcool', 1.5], fatigue: ['Très fatigué', 2] };
/** Décélération d'une voiture en bon état (m/s²). */
const SOL = { sec: ['Route sèche', 7], mouille: ['Route mouillée', 4] };
export function Freinage() {
  const [v, setV] = useState(50);
  const [etat, setEtat] = useState('repose');
  const [sol, setSol] = useState('sec');
  const ms = v / 3.6;
  const reaction = ms * ETATS[etat][1];
  const frein = (ms * ms) / (2 * SOL[sol][1]);
  const total = reaction + frein;
  const X = (d) => 26 + (d / 180) * 304;
  const OBSTACLE = 40;
  const ok = total <= OBSTACLE;
  return (
    <Cadre
      vb="0 0 340 170"
      titre="Distance d’arrêt d’une voiture"
      ok={ok ? 'oui' : 'non'}
      bilan={`Réaction ${f(reaction)} m, freinage ${f(frein)} m : arrêt en ${f(total)} m. ${ok ? 'La voiture s’arrête avant la chèvre, qui est à 40 m.' : 'La chèvre est à 40 m : c’est l’accident.'}`}
      note="Pendant le temps de réaction, le message va de l’œil au cerveau puis au pied, et la voiture continue à la même vitesse. Temps et freinage : ordres de grandeur."
      dessin={
        <>
          <rect width="340" height="170" fill="#dfeaf6" />
          <rect y="64" width="340" height="106" fill="#e3c998" />
          <rect y="72" width="340" height="38" fill={sol === 'sec' ? '#5a6068' : '#414a57'} />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 30 + 4} y="90" width="15" height="2.4" fill="#f5f1e2" />)}
          <g transform={`translate(${X(0) - 24} 74)`}><path d="M0 14V9Q0 7 3 6L7 0H17L21 6Q25 7 25 10V14Z" fill="#1d5fd1" /><path d="M8 2H12V6H6ZM13.5 2H16L18.5 6H13.5Z" fill="#cfe4fb" /><circle cx="6" cy="14" r="3.4" fill="#20262e" /><circle cx="19" cy="14" r="3.4" fill="#20262e" /></g>
          <g transform={`translate(${X(OBSTACLE)} 66)`}><path d="M2 8Q2 4 8 4H16L20 0L25 3L24 6L20 7L19 12V21H17V13H6V21H4V13Q2 12 2 8Z" fill="#fbfaf5" stroke="#5c4630" strokeWidth="1" /><path d="M20 0Q18 -4 15 -4" stroke="#5c4630" fill="none" strokeWidth="1.4" /></g>
          <rect x={X(0)} y="120" width={X(reaction) - X(0)} height="13" fill="#f4a300" />
          <rect x={X(reaction)} y="120" width={X(total) - X(reaction)} height="13" fill="#d23b2a" />
          <path d={`M${X(OBSTACLE)} 112V140`} stroke="#5c4630" strokeWidth="1.6" strokeDasharray="4 3" />
          {[0, 40, 80, 120, 160].map((d) => <g key={d}><path d={`M${X(d)} 141V146`} stroke="#33415c" /><Txt x={X(d)} y={158} p>{`${d} m`}</Txt></g>)}
          <path d={`M${X(0)} 141H${X(178)}`} stroke="#33415c" />
          <Txt x={26} y={18} a="start" c="#9a6200">réaction</Txt><Txt x={96} y={18} a="start" c="#b02a1c">freinage</Txt>
          <Txt x={322} y={18} a="end">{`${v} km/h`}</Txt>
        </>
      }
    >
      <Glissiere nom="Vitesse" texte={`${v} km/h`} v={v} min={30} max={110} pas={10} onChange={setV} />
      <Reglages>
        <Puces nom="État du conducteur" v={etat} onChange={setEtat} options={Object.entries(ETATS).map(([k, [t]]) => [k, t])} />
        <Puces nom="Route" v={sol} onChange={setSol} options={Object.entries(SOL).map(([k, [t]]) => [k, t])} />
      </Reglages>
    </Cadre>
  );
}
