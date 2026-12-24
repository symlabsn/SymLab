'use client';
// Dispersion de la lumière et couleur des objets (PC 3e, P2).
import { useState } from 'react';
import { COULEURS, LUMIERES, OBJETS, couleursVues, dispersionDepart, rvb, spectre, traverser } from '@/lab-engine/models/dispersion/modele';
import { Cadre, Glissiere, Puces, Reglages, Trait, Txt, f } from './cadre';

const srgb = (v) => Math.round(255 * Math.min(1, Math.max(0, v)) ** 0.45);
const css = (c) => `rgb(${c.map(srgb).join(',')})`;
const NOMS = { blanche: 'lampe blanche', laser: 'laser rouge', sodium: 'lampe à sodium' };
const RAD = Math.PI / 180;

/** Prisme : la lumière choisie est-elle décomposée ? */
export function Prisme({ source: s0 = 'blanche' }) {
  const [source, setSource] = useState(s0);
  const [i, setI] = useState(62);
  const m = dispersionDepart('prisme', { source, i });
  const vues = spectre(m);
  const lignes = source === 'blanche' ? COULEURS.map((c) => c.lambda) : [source === 'laser' ? 650 : 589];
  const [E, S] = [[128, 96], [160, 108]];
  const bilan = !vues.length ? 'La lumière ne ressort pas vers l’écran : tourne le prisme.' : vues.length === 1 ? `Une seule couleur, ${vues[0]} : lumière monochromatique. Elle est déviée de ${f(traverser(i, lignes[0]).D, 0)}°, mais pas décomposée.` : `${vues.length} couleurs : lumière polychromatique. Rouge dévié de ${f(traverser(i, 660).D, 0)}°${vues.includes('violet') ? `, violet de ${f(traverser(i, 415).D, 0)}°` : ''}.`;
  return (
    <Cadre
      titre="La lumière traverse un prisme et arrive sur un écran"
      bilan={bilan}
      dessin={
        <>
          <rect width="340" height="210" fill="#141a26" />
          <path d="M145 40L196 128H94Z" fill="#bfe3f5" fillOpacity="0.22" stroke="#cdeafa" strokeWidth="1.5" />
          <Trait a={[14, 124]} b={E} c={source === 'blanche' ? '#fff7e0' : css(rvb(lignes[0]))} l={3} />
          {lignes.map((l) => {
            const t = traverser(i, l);
            const y = t ? S[1] + 0.95 * (130 * Math.tan((t.D - 46) * RAD) - 30) : 0;
            return t && <path key={l} d={`M${E.join(' ')}L${S.join(' ')}L300 ${Math.min(204, y)}`} stroke={css(rvb(l))} strokeWidth="3" fill="none" />;
          })}
          <path d="M301 14V204" stroke="#e8edf6" strokeWidth="4" />
          <Txt x={296} y={26} a="end" c="#dfe7f5">écran</Txt>
          <Txt x={14} y={150} a="start" c="#dfe7f5">{NOMS[source]}</Txt>
          <Txt x={145} y={146} c="#dfe7f5">prisme</Txt>
        </>
      }
    >
      <Reglages>
        <Puces nom="Lumière" options={Object.entries(NOMS)} v={source} onChange={setSource} />
        <Glissiere nom="Angle d’incidence" texte={`${i}°`} v={i} min={45} max={75} onChange={setI} />
      </Reglages>
    </Cadre>
  );
}
const TROIS = [['rouge', '#e5231b'], ['vert', '#22a63a'], ['bleu', '#2f6fe8']];
/** Couleur d'un objet : ce qu'il reçoit, absorbe et renvoie. */
export function ObjetColore({ objet: o0 = 'tomate' }) {
  const [objet, setObjet] = useState(o0);
  const [lumiere, setLumiere] = useState('blanche');
  const r = OBJETS[objet].renvoie[0];
  const L = LUMIERES[lumiere].c;
  const vue = couleursVues({ objet, lumiere })[0];
  const recus = TROIS.filter((_, k) => L[k]).map(([n]) => n);
  const renvoyes = TROIS.filter((_, k) => L[k] * r[k] > 0.3).map(([n]) => n);
  return (
    <Cadre
      titre="Lumières reçues, absorbées et renvoyées par un objet"
      ok={vue === 'noir' ? 'non' : 'oui'}
      bilan={`Il reçoit : ${recus.join(', ')}. Il renvoie : ${renvoyes.join(', ') || 'presque rien'}. On le voit ${vue}.`}
      note="La lumière blanche est représentée ici par trois lumières, rouge, verte et bleue, comme dans un écran de téléphone."
      dessin={
        <>
          <rect width="340" height="210" fill="#10141d" />
          <rect x="12" y="14" width="66" height="34" rx="5" fill="#5b6b86" />
          <Txt x={45} y={64} c="#dfe7f5">lampe</Txt>
          <circle cx="292" cy="38" r="17" fill="#ffffff" />
          <circle cx="286" cy="42" r="7" fill="#3b2415" />
          <Txt x={292} y={74} c="#dfe7f5">œil</Txt>
          {TROIS.map(([n, c], k) => L[k] > 0 && <Trait key={n} a={[66 + k * 9, 48 - k * 4]} b={[150 + k * 14, 128 - k * 2]} c={c} l={3.5} />)}
          {TROIS.map(([n, c], k) => L[k] * r[k] > 0.3 && <Trait key={n} a={[176 + k * 12, 126 + k * 3]} b={[268 + k * 7, 52 + k * 6]} c={c} l={3.5} />)}
          <ellipse cx="170" cy="162" rx="52" ry="36" fill={css(r.map((v, k) => v * L[k]))} stroke="#5b6b86" strokeWidth="1.5" />
          <Txt x={170} y={208} c="#dfe7f5">{OBJETS[objet].nom}</Txt>
        </>
      }
    >
      <Reglages>
        <Puces nom="Objet" options={['tomate', 'citron', 'feuille', 'pagne', 'boubou', 'pantalon'].map((k) => [k, OBJETS[k].nom])} v={objet} onChange={setObjet} />
        <Puces nom="Lumière de la lampe" options={Object.entries(LUMIERES).map(([k, v]) => [k, `lumière ${v.nom}`])} v={lumiere} onChange={setLumiere} />
      </Reglages>
    </Cadre>
  );
}
