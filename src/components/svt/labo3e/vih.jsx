'use client';
// VIH et défenses (SVT 3e, L11) : effet de la date du dépistage sur les T4 ; test fait plus ou moins longtemps après un risque.
import { useMemo, useState } from 'react';
import { DUREE, JOURS_ANTICORPS, SEUIL_SIDA, anneeSida, evolution, minimumT4 } from '@/lab-engine/models/vih/modele';
import { Cadre, Glissiere, Puces, Txt, f } from '@/components/pc/labo3e/cadre';

const JAMAIS = 12;
const [X, Y] = [(t) => 44 + t * 23.4, (T) => 176 - T * 0.142];
const trait = (l) => l.filter((_, i) => i % 6 === 0).map((e, i) => `${i ? 'L' : 'M'}${X(i * 0.12).toFixed(1)} ${Y(e.T).toFixed(1)}`).join('');
export function CompteurT4() {
  const [d, setD] = useState(3); const debut = d >= JAMAIS ? null : d;
  const [sans, avec] = useMemo(() => [trait(evolution(null)), trait(evolution(debut))], [debut]);
  const [fin, mini, sida] = [Math.round(evolution(debut).at(-1).T), Math.round(minimumT4(debut, null)), anneeSida(debut, null)];
  return (
    <Cadre
      vb="0 0 340 214"
      titre={debut === null ? 'Sans traitement pendant douze ans' : `Dépistage et traitement à l’année ${f(d, 1)}`}
      ok={sida === null ? 'oui' : 'non'}
      bilan={debut === null ? `Le sida apparaît vers l’année ${f(sida, 0)}. Au bout de douze ans, il reste ${fin} T4 par mm³.` : sida === null ? `Les T4 ne descendent pas sous ${mini} par mm³. Au bout de douze ans, il y en a ${fin} : le sida est évité.` : `Le sida apparaît à l’année ${f(sida, 0)}, avant le traitement. Les T4 remontent ensuite jusqu’à ${fin} par mm³.`}
      note="Évolution moyenne, calculée par le même modèle que l’atelier 3D. D’une personne à l’autre, les durées changent beaucoup."
      dessin={
        <>
          <rect width="340" height="214" fill="#fbfdff" /><rect x={X(0)} y={Y(SEUIL_SIDA)} width={X(DUREE) - X(0)} height={Y(0) - Y(SEUIL_SIDA)} fill="#fbe1db" />
          {[0, 200, 400, 600, 800, 1000].map((y) => <g key={y}><path d={`M${X(0)} ${Y(y)}H${X(DUREE)}`} stroke="#d7e0ea" /><Txt x={38} y={Y(y) + 4} a="end" p>{y}</Txt></g>)}{[0, 2, 4, 6, 8, 10, 12].map((x) => <Txt key={x} x={X(x)} y={191} p>{x}</Txt>)}<Txt x={X(DUREE)} y={207} a="end" p>années après la contamination</Txt><Txt x={8} y={14} a="start" p>T4 par mm³</Txt><Txt x={X(0.15)} y={Y(60)} a="start" p c="#a02512">sida : moins de 200 T4</Txt>
          <path d={sans} fill="none" stroke="#c2341d" strokeWidth="2.4" strokeDasharray={debut === null ? undefined : '6 4'} />{debut !== null && <><path d={avec} fill="none" stroke="#1f62d6" strokeWidth="3" /><path d={`M${X(d)} ${Y(1000)}V${Y(0)}`} stroke="#1f8f52" strokeWidth="1.8" strokeDasharray="5 4" /><Txt x={X(d) + (d > 8 ? -5 : 5)} y={24} a={d > 8 ? 'end' : 'start'} p c="#1f7a44">début du traitement</Txt></>}
        </>
      }
    >
      <Glissiere nom="Début du traitement" texte={debut === null ? 'jamais' : `année ${f(d, 1)}`} v={d} min={0.5} max={JAMAIS} pas={0.5} onChange={setD} />
    </Cadre>
  );
}
/** Taux d'anticorps anti-VIH, en part du maximum, `j` jours après la contamination : visible au test à partir de 28 jours. */
export const tauxVih = (j) => 100 / (1 + Math.exp(-(j - 42) / 6));
const [XJ, YJ] = [(j) => 40 + j * 2.35, (a) => 118 - a * 0.88];
export function FenetreTest() {
  const [j, setJ] = useState(10); const [p, setP] = useState('oui'); const infecte = p === 'oui'; const visible = infecte && j >= JOURS_ANTICORPS; const sur = visible || j >= 90;
  return (
    <Cadre
      vb="0 0 340 226"
      titre={`Test fait ${j} jour${j > 1 ? 's' : ''} après le risque : ${visible ? 'positif' : 'négatif'}`}
      ok={sur ? 'oui' : 'non'}
      bilan={visible ? 'Les anticorps anti-VIH sont détectés. Un second test confirme, puis le traitement commence.' : sur ? 'Négatif trois mois après le risque : la personne est séronégative.' : infecte ? 'Le test est négatif, et pourtant la personne est infectée. Il est trop tôt : il faut refaire le test.' : 'Le test est négatif. Mais à cette date, on ne peut pas encore en être sûr : il faut refaire le test.'}
      note={`Repère : dans la plupart des cas, les anticorps sont détectables dans les ${JOURS_ANTICORPS} jours. Pour être sûr, on refait le test à trois mois.`}
      dessin={
        <>
          <rect width="340" height="226" fill="#fbfdff" /><rect x={XJ(0)} y={YJ(100)} width={XJ(JOURS_ANTICORPS) - XJ(0)} height={YJ(0) - YJ(100)} fill="#fdebc8" /><rect x={XJ(90)} y={YJ(100)} width={XJ(120) - XJ(90)} height={YJ(0) - YJ(100)} fill="#dff3e5" /><Txt x={XJ(14)} y={22} p c="#8a5a00">trop tôt</Txt><Txt x={XJ(105)} y={22} p c="#1f7a44">résultat sûr</Txt>
          <path d={`M${XJ(0)} ${YJ(100)}V${YJ(0)}H${XJ(120)}`} fill="none" stroke="#33445e" strokeWidth="1.4" />{[0, 30, 60, 90, 120].map((x) => <Txt key={x} x={XJ(x)} y={132} p>{x}</Txt>)}<Txt x={XJ(120)} y={146} a="end" p>jours après le risque</Txt><Txt x={6} y={14} a="start" p>anticorps</Txt>
          <path d={infecte ? Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${XJ(i * 2).toFixed(1)} ${YJ(tauxVih(i * 2)).toFixed(1)}`).join('') : `M${XJ(0)} ${YJ(0)}H${XJ(120)}`} fill="none" stroke="#1f8f52" strokeWidth="3" /><path d={`M${XJ(j)} ${YJ(104)}V${YJ(0)}`} stroke="#10233f" strokeWidth="1.8" /><circle cx={XJ(j)} cy={YJ(infecte ? tauxVih(j) : 0)} r="5" fill="#1f8f52" stroke="#fff" strokeWidth="1.5" />
          <rect x="70" y="156" width="200" height="60" rx="13" fill="#f0f4f8" stroke="#8fa3b8" strokeWidth="1.8" /><circle cx="100" cy="190" r="11" fill="#d98a86" stroke="#b4c1d0" strokeWidth="2.5" /><rect x="136" y="177" width="104" height="26" rx="4" fill="#fff" stroke="#b4c1d0" strokeWidth="1.6" />{visible && <rect x="166" y="179" width="6" height="22" fill="#b01452" />}<rect x="207" y="179" width="6" height="22" fill="#b01452" /><Txt x={169} y={172}>T</Txt><Txt x={210} y={172}>C</Txt><Txt x={100} y={173}>S</Txt>
        </>
      }
    >
      <Glissiere nom="Jours après le risque" texte={`${j} jours`} v={j} min={0} max={120} pas={1} onChange={setJ} />
      <Puces visible nom="La personne est" options={[['oui', 'infectée'], ['non', 'non infectée']]} v={p} onChange={setP} />
    </Cadre>
  );
}
