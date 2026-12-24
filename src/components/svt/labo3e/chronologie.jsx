'use client';
// Chronologie en géologie (SVT 3e, L15) : l'élément le plus ancien d'une petite coupe ; part d'atomes restants selon le temps.
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';

const C = { a: '#8f9a93', b: '#e3d6b4', c: '#cf9a5b', g: '#d9a58e', k: '#4c4f55' };
// Chaque situation : éléments [id, nom, centre de l'étiquette], ordre du plus ancien au plus récent, principe, dessin.
const CAS = {
  couches: ['Trois couches', [['a', 'argile', 60, 160], ['b', 'calcaire', 60, 112], ['c', 'grès', 60, 64]], ['a', 'b', 'c'], 'Superposition : chaque couche repose sur une couche plus ancienne.', () => <><rect x="20" y="136" width="300" height="48" fill={C.a} /><rect x="20" y="88" width="300" height="48" fill={C.b} /><rect x="20" y="40" width="300" height="48" fill={C.c} /></>],
  faille: ['Une faille', [['b', 'couches', 70, 112], ['f', 'faille', 172, 60], ['c', 'grès du dessus', 262, 38]], ['b', 'f', 'c'], 'Recoupement : la faille coupe les couches, elle est plus récente. Le grès du dessus n’est pas coupé : il est arrivé après.', () => <><path d="M20 184V140H176L194 184Z" fill={C.a} /><path d="M20 140V96H158L176 140Z" fill={C.b} /><path d="M20 96V62H144L158 96Z" fill={C.a} /><path d="M320 184V162H185L194 184Z" fill={C.a} /><path d="M320 162V118H167L185 162Z" fill={C.b} /><path d="M320 118V62H144L167 118Z" fill={C.a} /><rect x="20" y="26" width="300" height="36" fill={C.c} /><path d="M144 62L194 184" stroke="#d5401e" strokeWidth="4" /></>],
  granite: ['Un granite', [['b', 'calcaire', 60, 88], ['g', 'granite', 170, 146], ['a', 'argile', 60, 40]], ['b', 'g', 'a'], 'Recoupement : le granite traverse et cuit le calcaire. L’argile posée dessus n’est pas cuite : elle est plus récente.', () => <><rect x="20" y="62" width="300" height="122" fill={C.b} /><path d="M92 184C92 40 248 40 248 184V62H92Z" fill="none" /><path d="M84 184C88 96 104 62 118 62H222C236 62 252 96 256 184Z" fill="#7d6a5e" /><path d="M98 184C102 100 116 62 128 62H212C224 62 238 100 242 184Z" fill={C.g} /><rect x="20" y="24" width="300" height="38" fill={C.a} /></>],
  plis: ['Des plis', [['b', 'couches', 66, 150], ['p', 'plis', 170, 108], ['c', 'grès du dessus', 262, 44]], ['b', 'p', 'c'], 'Recoupement : le plissement déforme les couches, il est plus récent. Le grès est resté plat : il est arrivé après.', () => <><rect x="20" y="66" width="300" height="118" fill={C.a} /><path d="M20 130Q57 70 95 130T170 130T245 130T320 130V166Q283 106 245 166T170 166T95 166T20 166Z" fill={C.b} /><path d="M20 98Q57 38 95 98T170 98T245 98T320 98" fill="none" stroke={C.c} strokeWidth="12" /><rect x="20" y="26" width="300" height="40" fill={C.c} /></>],
  filon: ['Un filon', [['b', 'couches', 70, 130], ['k', 'filon', 178, 80], ['c', 'sable', 262, 38]], ['b', 'k', 'c'], 'Recoupement : le filon traverse les couches, il est plus récent qu’elles. Le sable le recouvre : il est arrivé après.', () => <><rect x="20" y="56" width="300" height="42" fill={C.b} /><rect x="20" y="98" width="300" height="44" fill={C.c} /><rect x="20" y="142" width="300" height="42" fill={C.a} /><path d="M158 184L170 56H190L178 184Z" fill={C.k} /><rect x="20" y="24" width="300" height="32" fill="#ecd29a" /></>],
};
export function Avant() {
  const [k, setK] = useState('couches');
  const [choix, setChoix] = useState([]);
  const [, el, ordre, principe, Dessin] = CAS[k];
  const faux = choix.findIndex((x, i) => ordre[i] !== x);
  const fini = choix.length === ordre.length && faux < 0;
  const nom = (id) => el.find((e) => e[0] === id)[1];
  const toucher = (id) => setChoix((l) => (l.includes(id) && l.findIndex((x, i) => ordre[i] !== x) < 0 ? l : l.findIndex((x, i) => ordre[i] !== x) >= 0 ? [id] : [...l, id]));
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Du plus ancien au plus récent"
      ok={faux >= 0 ? 'non' : fini ? 'oui' : undefined}
      bilan={faux >= 0 ? `Non : « ${nom(choix[faux])} » n’est pas le plus ancien de ceux qui restent. Qu’est-ce qui devait déjà être là ? Recommence.` : fini ? principe : choix.length ? `Oui, « ${nom(choix.at(-1))} » d’abord. Et ensuite ?` : 'Touche l’élément le plus ancien, puis les suivants.'}
      note="Les couches dessinées ici n’ont pas été renversées."
      dessin={
        <>
          <rect width="340" height="200" fill="#dcebf7" />
          <Dessin />
          <rect x="20" y="24" width="300" height="160" fill="none" stroke="#16203a" strokeWidth="1.5" opacity=".35" />
          {el.map(([id, n, x, y]) => { const i = choix.indexOf(id); const w = n.length * 6 + 26; return <g key={id} onClick={() => toucher(id)} style={{ cursor: 'pointer' }}><rect x={x - 12} y={y - 12} width={w} height="24" rx="12" fill={i < 0 ? '#ffffff' : ordre[i] === id ? '#1b8a4c' : '#c42a24'} stroke="#16203a" /><circle cx={x} cy={y} r="8.5" fill={i < 0 ? '#e6eefb' : '#ffffff'} /><Txt x={x} y={y + 4} p>{i < 0 ? '?' : `${i + 1}`}</Txt><text x={x + 13} y={y + 4} fontSize="11" fontWeight="700" fill={i < 0 ? '#16203a' : '#ffffff'}>{n}</text></g>; })}
        </>
      }
    >
      <Puces nom="Situation" v={k} onChange={(v) => { setK(v); setChoix([]); }} options={Object.entries(CAS).map(([x, [n]]) => [x, n])} />
      <Puces nom="Le plus ancien, puis…" v={choix.at(-1)} onChange={toucher} options={el.map(([id, n]) => [id, n])} />
    </Cadre>
  );
}

const ATOMES = { c14: ['Carbone 14', 5730, 'ans', 1, '#e89a00'], k40: ['Potassium 40', 1250, 'millions d’années', 1, '#a14fd6'], u238: ['Uranium 238', 4470, 'millions d’années', 1, '#5aa81e'] };
export function Moitie() {
  const [a, setA] = useState('c14');
  const [p, setP] = useState(1);
  const [nom, T, unite, , c] = ATOMES[a];
  const part = 2 ** -p * 100;
  const [X, Y] = [(x) => 176 + (x / 5) * 148, (q) => 168 - (q / 100) * 138];
  const vivants = Math.round((part / 100) * 64);
  // Ordre de disparition fixé d'avance, sans régularité visible.
  const rang = (i) => (i * 37 + 11) % 64;
  return (
    <Cadre
      vb="0 0 340 200"
      titre="Part d’atomes restants"
      bilan={`Après ${f(p, 1)} période${p >= 2 ? 's' : ''}, soit ${f(Math.round(p * T), 0)} ${unite}, il reste ${f(part, 1)} % du ${nom.toLowerCase()}.`.replace('du uranium', 'de l’uranium')}
      note="64 atomes dessinés. La courbe a la même forme pour tous les atomes : seule la durée d’une période change."
      dessin={
        <>
          <rect width="340" height="200" fill="#f2f5fa" />
          <rect x="10" y="24" width="142" height="142" rx="8" fill="#ffffff" stroke="#16203a" />
          {Array.from({ length: 64 }, (_, i) => <circle key={i} cx={21 + (i % 8) * 17.2} cy={35 + Math.floor(i / 8) * 17.2} r="6.4" fill={rang(i) < vivants ? c : '#c3cddb'} />)}
          <Txt x={81} y={184} p>{`${vivants} sur 64`}</Txt>
          {[100, 50, 25, 0].map((q) => <g key={q}><path d={`M176 ${Y(q)}H324`} stroke="#cfd8e3" /><text x="172" y={Y(q) + 3.5} fontSize="8.5" textAnchor="end" fill="#16203a">{q}</text></g>)}
          {[0, 1, 2, 3, 4, 5].map((x) => <g key={x}><path d={`M${X(x)} 30V168`} stroke="#cfd8e3" /><Txt x={X(x)} y={180} p>{`${x}`}</Txt></g>)}
          <Txt x={250} y={194} p>périodes</Txt>
          <text x="160" y="20" fontSize="9.5" fontWeight="700" fill="#16203a">part restante (%)</text>
          <path d={`M${Array.from({ length: 51 }, (_, i) => `${X(i / 10)} ${Y(100 * 2 ** (-i / 10))}`).join('L')}`} fill="none" stroke={c} strokeWidth="3" />
          <path d={`M${X(p)} 168V${Y(part)}H176`} fill="none" stroke="#13294b" strokeWidth="1.5" strokeDasharray="4 3" /><circle cx={X(p)} cy={Y(part)} r="5" fill="#13294b" />
        </>
      }
    >
      <Puces nom="Atome radioactif" v={a} onChange={setA} options={Object.entries(ATOMES).map(([k, [n]]) => [k, n])} />
      <Glissiere nom="Temps écoulé" texte={`${f(p, 1)} période${p >= 2 ? 's' : ''}`} v={p} min={0} max={5} pas={0.1} onChange={setP} />
    </Cadre>
  );
}
