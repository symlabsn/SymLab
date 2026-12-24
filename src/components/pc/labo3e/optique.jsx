'use client';
// Lentilles minces (construction de l'image, œil et lunettes). Modèle :
// src/lab-engine/models/lentilles/modele.ts.
import { useId, useState } from 'react';
import { PATIENTS, TROUBLES, conjuguer, vergence, vision } from '@/lab-engine/models/lentilles/modele';
import { Cadre, Glissiere, Puces, Reglages, Trait, Txt, f } from './cadre';

const YA = 105;
const Lentille = ({ x, y = YA, h = 78, conv }) => (
  <path d={`M${x} ${y - h}V${y + h}${conv ? `M${x - 6} ${y - h + 8}L${x} ${y - h}l6 8M${x - 6} ${y + h - 8}L${x} ${y + h}l6 -8` : `M${x - 6} ${y - h - 8}L${x} ${y - h}l6 -8M${x - 6} ${y + h + 8}L${x} ${y + h}l6 8`}`} stroke="#1553c1" strokeWidth="2.6" fill="none" />
);
const RAYONS = [['parallele', 'Parallèle à l’axe'], ['centre', 'Par le centre O'], ['foyer', 'Par le foyer']];
const COULEURS = { parallele: '#c2410c', centre: '#8a6a00', foyer: '#2563eb' };

/** Construction de l'image d'un objet : 1 carreau = 1 cm. */
export function Construction({ f0 = 3, d0 = 9 }) {
  const id = useId().replace(/:/g, '');
  const [foc, setFoc] = useState(f0);
  const [d, setD] = useState(d0);
  const [r, setR] = useState(['parallele', 'centre', 'foyer']);
  const k = 13;
  const X = (c) => 170 + c * k;
  const Y = (c) => YA - c * k;
  const AB = 2;
  const di = conjuguer(foc, d);
  const g = di === null ? null : -di / d;
  const conv = foc > 0;
  const y = (h, x) => (di === null ? h - (AB * x) / foc : h + (g * AB - h) * (x / di));
  const hauteur = { parallele: AB, centre: 0, foyer: conv ? (-AB * foc) / (d - foc) : g * AB };
  const loin = 13;
  const nature = di === null ? '' : di > 0 ? 'réelle et renversée' : 'virtuelle et droite';
  const bilan = di === null ? 'L’objet est au foyer : les rayons ressortent parallèles entre eux, l’image est à l’infini.' : `OA = ${f(d)} cm ; OA′ = ${f(Math.abs(di), 1)} cm, ${di > 0 ? 'après' : 'avant'} la lentille. Image ${nature}, ${Math.abs(Math.abs(g) - 1) < 0.01 ? 'de même taille que l’objet' : Math.abs(g) > 1 ? `${f(Math.abs(g), 1)} fois plus grande` : `${f(1 / Math.abs(g), 1)} fois plus petite`}.`;
  return (
    <Cadre
      titre={`Lentille ${conv ? 'convergente' : 'divergente'}, objet à ${f(d)} cm. ${bilan}`}
      bilan={bilan}
      note={`Vergence : C = 1 ÷ f′, soit ${f(vergence(foc), 1)} δ pour f′ = ${f(foc)} cm. Un carreau représente 1 cm.`}
      dessin={
        <>
          <defs>
            <clipPath id={id}><rect width="340" height="210" /></clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            {Array.from({ length: 27 }, (_, i) => <path key={i} d={`M${X(i - 13)} 0V210`} stroke="#dfe6ef" strokeWidth=".7" />)}
            {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M0 ${Y(i - 8)}H340`} stroke="#dfe6ef" strokeWidth=".7" />)}
            <path d={`M0 ${YA}H340`} stroke="#5b6472" strokeDasharray="8 4 2 4" />
            {RAYONS.filter(([n]) => r.includes(n) && Number.isFinite(hauteur[n]) && Math.abs(hauteur[n]) < 12).map(([n]) => {
              const h = hauteur[n];
              return (
                <g key={n}>
                  <Trait a={[X(-d), Y(AB)]} b={[X(0), Y(h)]} c={COULEURS[n]} l={1.8} />
                  <Trait a={[X(0), Y(h)]} b={[X(loin), Y(y(h, loin))]} c={COULEURS[n]} l={1.8} k={0.3} />
                  {di !== null && di < 0 && <Trait a={[X(Math.max(di, -13)), Y(y(h, Math.max(di, -13)))]} b={[X(0), Y(h)]} c={COULEURS[n]} l={1.1} tirets />}
                  {n === 'foyer' && !conv && <Trait a={[X(0), Y(h)]} b={[X(-foc), YA]} c={COULEURS[n]} l={1.1} tirets />}
                  {n === 'foyer' && conv && d < foc && <Trait a={[X(-foc), YA]} b={[X(-d), Y(AB)]} c={COULEURS[n]} l={1.1} tirets />}
                </g>
              );
            })}
            <Lentille x={X(0)} conv={conv} />
            {[[foc, 'F′'], [-foc, 'F']].map(([x, t]) => (
              <g key={t}>
                <circle cx={X(x)} cy={YA} r="3" fill="#d92d20" />
                <Txt x={X(x)} y={YA + 15} c="#d92d20">{t}</Txt>
              </g>
            ))}
            <Txt x={X(0) + 8} y={YA + 15} a="start">O</Txt>
            <Trait a={[X(-d), YA]} b={[X(-d), Y(AB)]} c="#1d2433" l={3} k={1} />
            <Txt x={X(-d)} y={Y(AB) - 5}>B</Txt>
            <Txt x={X(-d)} y={YA + 14}>A</Txt>
            {di !== null && Math.abs(di) < 13 && Math.abs(g * AB) < 8 && (
              <>
                <Trait a={[X(di), YA]} b={[X(di), Y(g * AB)]} c="#7c3aed" l={3} k={1} />
                <Txt x={X(di)} y={Y(g * AB) + (g < 0 ? 14 : -5)} c="#7c3aed">B′</Txt>
                <Txt x={X(di) + (g < 0 ? 0 : -9)} y={YA + (g < 0 ? -5 : 14)} c="#7c3aed">A′</Txt>
              </>
            )}
          </g>
        </>
      }
    >
      <Puces nom="Type de lentille" options={[['c', 'Convergente'], ['d', 'Divergente']]} v={conv ? 'c' : 'd'} onChange={(t) => setFoc(t === 'c' ? Math.abs(foc) : -Math.abs(foc))} />
      <Reglages>
        <Glissiere nom="Distance focale" texte={`${f(foc)} cm`} v={Math.abs(foc)} min={2} max={6} pas={0.5} onChange={(v) => setFoc(conv ? v : -v)} />
        <Glissiere nom="Distance objet-lentille OA" texte={`${f(d)} cm`} v={d} min={1} max={12} pas={0.5} onChange={setD} />
      </Reglages>
      <Puces nom="Rayons à tracer" options={RAYONS} v={r} onChange={(n) => setR((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]))} />
    </Cadre>
  );
}

const TEXTES = { loin: ['Physique : les lentilles', 'C = 1 / f′', 'Exercice 3, page 12'], pres: ['Un matin, un lièvre', 'regarda le ciel et vit', 'un petit nuage.'] };
/** Œil normal, myope, hypermétrope ou presbyte, sans ou avec un verre. */
export function Oeil() {
  const id = useId().replace(/:/g, '');
  const [p, setP] = useState('awa');
  const [vue, setVue] = useState('loin');
  const [verre, setVerre] = useState(0);
  const v = vision(p, vue, verre);
  const [cx, cy, R] = [235, 68, 50];
  const [xv, xc, xr] = [118, cx - 32, cx + R - 3];
  const xf = xr + Math.max(-30, Math.min(26, v.ecart * 9));
  const s = verre > 0 ? '+' : '';
  return (
    <Cadre
      titre={`${PATIENTS[p].nom} regarde ${vue === 'loin' ? 'au loin' : 'un livre'} : vision ${v.nette ? 'nette' : 'floue'}`}
      ok={v.nette ? 'oui' : 'non'}
      bilan={v.nette ? `Vision nette : l’image se forme sur la rétine${v.effort ? `, avec un effort de ${f(v.effort)} δ` : ', sans effort'}.` : v.ecart < 0 ? 'Vision floue : l’image se forme avant la rétine.' : 'Vision floue : l’image se formerait derrière la rétine.'}
      note={`${PATIENTS[p].plainte} ${v.nette && verre !== 0 ? `${TROUBLES[PATIENTS[p].trouble]} : essaie aussi l’autre distance.` : ''}`}
      dessin={
        <>
          <circle cx={cx} cy={cy} r={R} fill="#fbe9df" stroke="#a34b32" strokeWidth="3" />
          <path d={`M${cx - R + 6} ${cy - 23}Q${cx - R - 13} ${cy} ${cx - R + 6} ${cy + 23}`} fill="#d7eef8" stroke="#5aa7c7" strokeWidth="2" />
          <path d={`M${xc} ${cy - 20}q13 20 0 40q-13 -20 0 -40`} fill="#cde9f7" stroke="#2f7fd6" strokeWidth="1.4" />
          <path d={`M${cx + R - 2} ${cy + 17}l22 8`} stroke="#d9b25a" strokeWidth="9" />
          {[10, 0, -10].map((h) => {
            const hc = h * (1 - 0.05 * verre);
            const fin = hc * (1 - (xr - xc) / (xf - xc));
            const a = vue === 'pres' ? 0 : h;
            const m = vue === 'pres' ? h * 0.75 : h;
            return (
              <g key={h}>
                <Trait a={[14, cy - a]} b={[xv, cy - m]} l={1.8} />
                <Trait a={[xv, cy - m]} b={[xc, cy - hc]} l={1.8} />
                <Trait a={[xc, cy - hc]} b={[xr, cy - fin]} l={1.8} />
                {v.ecart > 0 && <Trait a={[xr, cy - fin]} b={[xf, cy]} l={1} tirets />}
              </g>
            );
          })}
          {verre !== 0 && <Lentille x={xv} y={cy} h={32} conv={verre > 0} />}
          <Txt x={xv} y={cy + 50} c="#1553c1">{verre === 0 ? 'sans verre' : `${s}${f(verre)} δ`}</Txt>
          <circle cx={xf} cy={cy} r="3.4" fill={v.nette ? '#15a34a' : '#d92d20'} />
          <Txt x={cx + 6} y={cy - R - 6} p>rétine à droite, cristallin à gauche</Txt>
          <defs>
            <filter id={id}><feGaussianBlur stdDeviation={Math.max(0.0001, Math.abs(v.ecart) * 1.5)} /></filter>
          </defs>
          <rect x="14" y="134" width="312" height="70" rx="5" fill={vue === 'loin' ? '#1f4738' : '#fbf5e4'} stroke="#7a4d26" strokeWidth="3" />
          <g filter={v.nette ? undefined : `url(#${id})`}>
            {TEXTES[vue].map((t, i) => (
              <text key={t} x="26" y={154 + i * 19} fontSize="14" fontWeight="600" fill={vue === 'loin' ? '#f6f4e8' : '#221a12'}>{t}</text>
            ))}
          </g>
        </>
      }
    >
      <Puces nom="Personne" options={Object.entries(PATIENTS).map(([k, x]) => [k, k === 'temoin' ? 'Œil sans défaut' : x.nom])} v={p} onChange={(x) => (setP(x), setVerre(0))} />
      <Puces nom="Ce qu’elle regarde" options={[['loin', 'Le tableau'], ['pres', 'Un livre']]} v={vue} onChange={setVue} />
      <Reglages>
        <Glissiere nom="Verre" texte={verre === 0 ? 'aucun' : `${s}${f(verre)} δ`} v={verre} min={-4} max={4} onChange={setVerre} />
      </Reglages>
    </Cadre>
  );
}
