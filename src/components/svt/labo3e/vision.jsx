'use client';
// Point aveugle à trouver soi-même ; position de l'image selon la longueur de l'œil et le verre (SVT 3e, L2).
import { useState } from 'react';
import { Cadre, Glissiere, Puces, Reglages, Txt, f } from '@/components/pc/labo3e/cadre';

export function PointAveugle() {
  const [d, setD] = useState(20);
  const [vu, setVu] = useState([]);
  const x = 42 + d * 2.6;
  const zone = vu.length ? [Math.min(...vu), Math.max(...vu)] : null;
  return (
    <Cadre
      vb="0 0 340 150"
      titre="Croix à fixer et ballon qui s’éloigne"
      ok={zone ? 'oui' : 'non'}
      bilan={zone ? (zone[1] > zone[0] ? `Pour toi, le ballon disparaît entre ${zone[0]} et ${zone[1]} : son image tombe sur ton point aveugle.` : `Il a disparu à ${zone[0]}. Continue : à quelle distance réapparaît-il ?`) : 'Œil gauche fermé, fixe la croix sans la quitter, à environ 30 cm de l’écran. Le ballon disparaît-il ?'}
      note="La zone où le nerf optique part de la rétine n’a aucune cellule sensible. D’habitude, l’autre œil et le cerveau comblent le trou. Si le ballon ne disparaît pas, rapproche ou éloigne ton visage."
      dessin={
        <>
          <rect width="340" height="150" fill="#ffffff" />
          <path d="M24 62H48M36 50V74" stroke="#16203a" strokeWidth="4" strokeLinecap="round" />
          <g transform={`translate(${x} 62)`}>
            <circle r="11" fill="#ffffff" stroke="#16203a" strokeWidth="2" />
            <path d="M0 -4.6L4.4 -1.4L2.7 3.7H-2.7L-4.4 -1.4Z" fill="#16203a" />
          </g>
          {zone && <rect x={42 + zone[0] * 2.6 - 3} y="96" width={(zone[1] - zone[0]) * 2.6 + 6} height="10" rx="5" fill="#f4a300" />}
          <path d="M42 112H302" stroke="#8b9bb0" strokeWidth="1.5" />
          {[0, 25, 50, 75, 100].map((v) => <Txt key={v} x={42 + v * 2.6} y={128} p>{`${v}`}</Txt>)}
        </>
      }
    >
      <Glissiere nom="Place du ballon" texte={`${d}`} v={d} min={10} max={100} pas={2} onChange={setD} />
      <Reglages>
        <button type="button" className="btn-sym btn-sym-primary" onClick={() => setVu((l) => (l.includes(d) ? l : [...l, d]))}>Il a disparu !</button>
        {zone && <button type="button" className="btn-sym btn-sym-sm" onClick={() => setVu([])}>Recommencer</button>}
      </Reglages>
    </Cadre>
  );
}
/** Arc d'ellipse centré à droite, de −a à +a degrés. */
const arc = (cx, cy, rx, ry, a) => Array.from({ length: 49 }, (_, i) => { const t = ((-a + (i * a) / 24) * Math.PI) / 180; return `${i ? 'L' : 'M'}${(cx + rx * Math.cos(t)).toFixed(1)} ${(cy + ry * Math.sin(t)).toFixed(1)}`; }).join('');
const VERRE = { aucun: 0, convergent: 1, divergent: -1 };
export function OeilVerre() {
  const [trop, setTrop] = useState(2);
  const [objet, setObjet] = useState('loin');
  const [verre, setVerre] = useState('aucun');
  // Accommodation limitée à 4 δ : un adulte d'une quarantaine d'années.
  const besoin = (objet === 'loin' ? 0 : 4) - trop - VERRE[verre] * Math.max(1, Math.abs(trop));
  const effort = Math.max(0, Math.min(4, besoin));
  const e = besoin - effort;
  const net = Math.abs(e) < 0.3;
  const k = 1 + trop * 0.05;
  const [cx, cy] = [196, 104];
  const [xc, xr] = [cx - 50 * k, cx + 66 * k];
  const xf = xr + (net ? 0 : Math.max(-46, Math.min(46, e * 13)));
  const nom = trop > 0 ? 'trop long : myope' : trop < 0 ? 'trop court : hypermétrope' : 'de longueur normale';
  return (
    <Cadre
      titre="Œil en coupe et rayons lumineux"
      ok={net ? 'oui' : 'non'}
      bilan={net ? `Image sur la rétine : vision nette${objet === 'loin' && effort > 0.3 ? ', mais l’œil force déjà de loin' : ''}.` : `Image ${e < 0 ? 'avant' : 'derrière'} la rétine : vision floue ${objet === 'loin' ? 'de loin' : 'de près'}.`}
      note={`Œil ${nom}. Accommodation : ${f(effort, 1)} δ sur 4 δ possibles (adulte d’environ 40 ans). La force du verre s’adapte ici au défaut ; longueurs exagérées.`}
      dessin={
        <>
          <rect width="340" height="210" fill="#fdfcf6" />
          <path d={arc(cx, cy, 72 * k, 70, 138)} fill="#eef7fb" stroke="#d9cdbd" strokeWidth="8" />
          <path d={arc(cx, cy, 66 * k, 64, 128)} fill="none" stroke="#e08a5b" strokeWidth="4" />
          <path d={`M${cx - 54 * k} ${cy - 50}Q${cx - 98 * k} ${cy} ${cx - 54 * k} ${cy + 50}`} fill="#d5eaf4" stroke="#6fa8c4" strokeWidth="3" />
          <path d={`M${cx + 60 * k} ${cy + 24}l26 18`} stroke="#d7b25e" strokeWidth="10" />
          <ellipse cx={xc} cy={cy} rx={8 + effort * 1.8} ry={29 - effort} fill="#fbe9bd" stroke="#c79a3a" strokeWidth="2" />
          {[15, 0, -15].map((h) => {
            const de = objet === 'loin' ? h : 0;
            const xo = objet === 'loin' ? 6 : 28;
            const hv = de + ((h - de) * (92 - xo)) / (xc - xo);
            return <path key={h} d={`M${xo} ${cy + de}L92 ${cy + hv}L${xc} ${cy + h}L${xr} ${cy + h * (1 - (xr - xc) / (xf - xc))}`} fill="none" stroke="#e08a00" strokeWidth="1.8" />;
          })}
          {e > 0.3 && <path d={`M${xr} ${cy}H${xf}`} stroke="#e08a00" strokeWidth="1.4" strokeDasharray="4 3" />}
          <circle cx={xf} cy={cy} r="5" fill={net ? '#1f9d57' : '#d23b2a'} />
          {objet === 'pres' && <rect x="18" y={cy - 22} width="9" height="44" rx="2" fill="#14181f" />}
          {verre === 'convergent' && <path d={`M92 ${cy - 32}Q106 ${cy} 92 ${cy + 32}Q78 ${cy} 92 ${cy - 32}Z`} fill="#dff0fb" fillOpacity="0.85" stroke="#1f7a45" strokeWidth="2" />}
          {verre === 'divergent' && <path d={`M82 ${cy - 32}H102Q93 ${cy} 102 ${cy + 32}H82Q91 ${cy} 82 ${cy - 32}Z`} fill="#dff0fb" fillOpacity="0.85" stroke="#b23a24" strokeWidth="2" />}
          <Txt x={92} y={24} p>{verre === 'aucun' ? '' : `verre ${verre}`}</Txt>
          <Txt x={cx} y={198}>{`Œil ${nom}`}</Txt>
        </>
      }
    >
      <Glissiere nom="Longueur de l’œil" texte={trop === 0 ? 'normale' : trop > 0 ? `trop long (${trop})` : `trop court (${-trop})`} v={trop} min={-3} max={3} onChange={setTrop} />
      <Reglages>
        <Puces nom="Objet" v={objet} onChange={setObjet} options={[['loin', 'Objet loin'], ['pres', 'Objet à 25 cm']]} />
        <Puces nom="Verre" v={verre} onChange={setVerre} options={[['aucun', 'Sans verre'], ['convergent', 'Convergent'], ['divergent', 'Divergent']]} />
      </Reglages>
    </Cadre>
  );
}
