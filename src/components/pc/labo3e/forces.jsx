'use client';
// Représenter une force, équilibre d'un solide soumis à deux forces (PC 3e, P3).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from './cadre';

const RAD = Math.PI / 180;
/** Vecteur force : flèche pleine partant du point d'application marqué. */
export function Force({ a, l, angle, c = '#e8590c', nom, dy = -8 }) {
  const b = [a[0] + l * Math.cos(angle * RAD), a[1] - l * Math.sin(angle * RAD)];
  return (
    <g>
      <circle cx={a[0]} cy={a[1]} r="4" fill={c} />
      {l > 4 && (
        <>
          <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth="3.5" />
          <path d="M2 0L-11 -6V6Z" transform={`translate(${b.join(' ')}) rotate(${-angle})`} fill={c} />
          {nom && <Txt x={b[0]} y={b[1] + dy} c={c}>{nom}</Txt>}
        </>
      )}
    </g>
  );
}
const DIRS = { 0: ['horizontale', 'vers la droite'], 90: ['verticale', 'vers le haut'], 180: ['horizontale', 'vers la gauche'], 270: ['verticale', 'vers le bas'], 30: ['inclinée de 30° sur l’horizontale', 'vers le haut et la droite'], 150: ['inclinée de 30° sur l’horizontale', 'vers le haut et la gauche'] };
/** Les quatre caractéristiques d'une force et sa longueur à l'échelle. */
export function VecteurForce() {
  const [F, setF] = useState(30);
  const [angle, setAngle] = useState('0');
  const [ech, setEch] = useState('10');
  const [pt, setPt] = useState('D');
  const cm = F / Number(ech);
  const k = 26;
  const P = { G: [120, 128], M: [160, 128], D: [200, 128], H: [160, 106] }[pt];
  const [dir, sens] = DIRS[angle];
  const [cx, cy] = [160, 128];
  const l = cm * k;
  return (
    <Cadre
      titre="Une caisse et le vecteur qui représente la force"
      bilan={`Point d’application : ${pt}. Direction : ${dir}. Sens : ${sens}. Valeur : ${F} N, soit une flèche de ${f(cm, 1)} cm.`}
      note="Change une seule caractéristique à la fois et repère ce qui change sur la flèche."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${4 + i * k} 0V210`} stroke="#dbe5f3" strokeWidth="1" />)}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${24 + i * k}H340`} stroke="#dbe5f3" strokeWidth="1" />)}
          <path d="M0 150H340" stroke="#7a4d26" strokeWidth="3" />
          <rect x={cx - 40} y={cy - 22} width="80" height="44" fill="#e2c08f" stroke="#7a4d26" strokeWidth="2" />
          {Object.entries({ G: [120, 128], M: [160, 128], D: [200, 128], H: [160, 106] }).map(([n, q]) => (
            <g key={n}>
              <circle cx={q[0]} cy={q[1]} r="2.5" fill="#475569" />
              <Txt x={q[0] + (n === 'G' ? 9 : n === 'D' ? -9 : 9)} y={q[1] + (n === 'H' ? 14 : -5)} p>{n}</Txt>
            </g>
          ))}
          <Force a={P} l={l} angle={Number(angle)} nom={`${F} N`} dy={Number(angle) === 270 ? 16 : -8} />
          <path d={`M14 196h${k}M14 192v8M${14 + k} 192v8`} stroke="#16203a" strokeWidth="1.5" />
          <Txt x={14 + k + 8} y={200} a="start">{`1 cm pour ${ech} N`}</Txt>
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Valeur" texte={`${F} N`} v={F} min={10} max={50} pas={5} onChange={setF} />
        <Puces nom="Point d’application" options={['G', 'M', 'D', 'H'].map((x) => [x, `point ${x}`])} v={pt} onChange={setPt} />
        <Puces nom="Direction et sens" options={[['0', '→'], ['180', '←'], ['90', '↑'], ['270', '↓'], ['30', '↗'], ['150', '↖']]} v={angle} onChange={setAngle} />
        <Puces nom="Échelle" options={[['10', '1 cm pour 10 N'], ['20', '1 cm pour 20 N']]} v={ech} onChange={setEch} />
      </Reglages>
    </Cadre>
  );
}
/** Deux forces sur une plaque : quelles conditions pour l'équilibre ? */
export function Equilibre() {
  const [F1, setF1] = useState(3);
  const [F2, setF2] = useState(2);
  const [d, setD] = useState(20);
  const [sens, setSens] = useState('contraires');
  const val = F1 === F2;
  const droite = d === 0;
  const contr = sens === 'contraires';
  const ok = val && droite && contr;
  const effet = ok ? 'Les trois conditions sont réunies : la plaque reste en équilibre.' : !contr ? 'Les deux forces ont le même sens : la plaque est entraînée.' : !val && !droite ? 'Valeurs différentes et droites différentes : la plaque se déplace et tourne.' : !val ? 'Même droite et sens contraires, mais la plus grande force l’emporte : la plaque se déplace.' : 'Mêmes valeurs, mais deux droites d’action différentes : la plaque tourne.';
  const [x, y] = [170, 100];
  return (
    <Cadre
      titre="Plaque soumise à deux forces horizontales"
      ok={ok ? 'oui' : 'non'}
      bilan={effet}
      note="Le poids de la plaque est négligé."
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <rect x={x - 55} y={y - 42} width="110" height="84" rx="4" fill="#e7eef6" stroke="#5b6b86" strokeWidth="2" />
          <path d={`M10 ${y + d}H330`} stroke="#1f6fe0" strokeWidth="1.2" strokeDasharray="6 5" />
          <path d={`M10 ${y - d}H330`} stroke="#e8590c" strokeWidth="1.2" strokeDasharray="6 5" />
          <Force a={[x - 45, y + d]} l={F1 * 20} angle={contr ? 180 : 0} c="#1f6fe0" nom={`F₁ = ${F1} N`} dy={d > 0 ? 20 : -10} />
          <Force a={[x + 45, y - d]} l={F2 * 20} angle={0} nom={`F₂ = ${F2} N`} dy={-10} />
          {[['même droite', droite], ['sens contraires', contr], ['même valeur', val]].map(([t, v], i) => (
            <g key={t}>
              <circle cx={26 + i * 112} cy="190" r="7" fill={v ? '#15a34a' : '#c9253a'} />
              <path d={v ? `M${22 + i * 112} 190l3 3l5 -6` : `M${23 + i * 112} 187l6 6m0 -6l-6 6`} stroke="#ffffff" strokeWidth="2" fill="none" />
              <Txt x={38 + i * 112} y={194} a="start" p>{t}</Txt>
            </g>
          ))}
        </>
      }
    >
      <Reglages>
        <Glissiere nom="Force F₁" texte={`${F1} N`} v={F1} min={1} max={5} onChange={setF1} />
        <Glissiere nom="Force F₂" texte={`${F2} N`} v={F2} min={1} max={5} onChange={setF2} />
        <Glissiere nom="Écart entre les droites d’action" texte={d === 0 ? 'aucun' : `${f(d / 10, 1)} cm`} v={d} min={0} max={35} pas={5} onChange={setD} />
        <Puces nom="Sens des deux forces" options={[['contraires', 'sens contraires'], ['meme', 'même sens']]} v={sens} onChange={setSens} />
      </Reglages>
    </Cadre>
  );
}
