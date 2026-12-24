'use client';
// Tectonique des plaques (SVT 3e, L12) : deux croûtes et un mouvement donnent un relief ; âge du plancher océanique.
import { useState } from 'react';
import { ecrireFr } from '@/lib/maths/nombres';
import { Cadre, Glissiere, Puces, Reglages, Txt } from '@/components/pc/labo3e/cadre';

const f = (x, d = 0) => ecrireFr(Math.round(x * 10 ** d) / 10 ** d);
const [EAU, CONT, BAS, MANT, ASTH] = ['#7db8e0', '#d7a98a', '#39404a', '#7d9a55', '#e98a4a'];

/** Une plaque au repos entre x0 et x1. */
function Plaque({ genre, x0, x1 }) {
  const l = x1 - x0;
  return genre === 'continent'
    ? <g><rect x={x0} y="70" width={l} height="42" fill={CONT} /><rect x={x0} y="70" width={l} height="4" fill="#5f9a4b" /><rect x={x0} y="112" width={l} height="26" fill={MANT} /></g>
    : <g><rect x={x0} y="78" width={l} height="18" fill={EAU} /><rect x={x0} y="96" width={l} height="8" fill={BAS} /><rect x={x0} y="104" width={l} height="26" fill={MANT} /></g>;
}
const Volcan = ({ x, y }) => <g><path d={`M${x} ${y + 60}Q${x - 3} ${y + 30} ${x} ${y}`} stroke="#ff4d1f" strokeWidth="3" fill="none" strokeDasharray="5 3" /><path d={`M${x - 17} ${y + 4}L${x - 4} ${y - 18}H${x + 4}L${x + 17} ${y + 4}Z`} fill="#6b4a3a" /><path d={`M${x} ${y - 20}q-8 -8 0 -13q9 -6 2 -13`} stroke="#8b929c" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
const Etoile = ({ x, y }) => <path d={`M${x} ${y - 5}l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6z`} fill="#d5121e" stroke="#fff" strokeWidth="0.6" />;
const Fleche = ({ x, s }) => <path d={`M${x - 16 * s} 34H${x + 12 * s}M${x + 4 * s} 27L${x + 14 * s} 34L${x + 4 * s} 41`} stroke="#13294b" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />;

const CAS = {
  'rapprochement:oo': ['Subduction', 'La plaque la plus vieille, donc la plus lourde, plonge. Des îles volcaniques s’alignent.', 'Exemple : les îles Mariannes, dans le Pacifique.'],
  'rapprochement:oc': ['Subduction', 'La plaque océanique plonge sous le continent : fosse, séismes profonds, volcans, montagnes.', 'Exemple : la cordillère des Andes.'],
  'rapprochement:cc': ['Collision', 'Aucune ne plonge vraiment : les roches se plissent, se cassent et s’empilent.', 'Exemple : l’Himalaya, entre l’Inde et l’Asie.'],
  'ecartement:oo': ['Dorsale', 'Le magma monte et fabrique de la croûte neuve : l’océan s’élargit.', 'Exemple : la dorsale au milieu de l’Atlantique.'],
  'ecartement:cc': ['Rift continental', 'Le continent s’amincit et un fossé s’effondre entre des failles normales.', 'Exemple : le rift est-africain.'],
  'ecartement:oc': ['Pas d’exemple', 'Les plaques se séparent au milieu d’un continent ou au milieu d’un océan, pas à la jonction des deux.', 'Choisis deux croûtes semblables.'],
  coulissage: ['Coulissage', 'Les plaques glissent côte à côte : de forts séismes, mais ni volcan ni croûte neuve.', 'Exemple : la faille de San Andreas, en Californie.'],
};
export function Rencontre() {
  const [g, setG] = useState('ocean');
  const [d, setD] = useState('continent');
  const [mvt, setMvt] = useState('rapprochement');
  const paire = g === d ? (g === 'ocean' ? 'oo' : 'cc') : 'oc';
  const [nom, dit, ex] = CAS[mvt === 'coulissage' ? mvt : `${mvt}:${paire}`];
  const miroir = mvt === 'rapprochement' && paire === 'oc' && g === 'continent';
  const vide = mvt === 'ecartement' && paire === 'oc';
  return (
    <Cadre
      vb="0 0 340 214"
      titre="Coupe à la limite de deux plaques"
      ok={vide ? 'non' : 'oui'}
      bilan={`${nom}. ${dit}`}
      note={`${ex} Coupe simplifiée, sans échelle : la croûte continentale mesure 30 à 40 km d’épaisseur, la croûte océanique environ 7 km.`}
      dessin={
        <>
          <rect width="340" height="214" fill="#eaf3fb" />
          <rect y="110" width="340" height="104" fill={ASTH} />
          <g transform={miroir ? 'translate(340 0) scale(-1 1)' : undefined}>
            {mvt === 'rapprochement' && paire !== 'cc' && (
              <>
                <Plaque genre={paire === 'oo' ? 'ocean' : 'continent'} x0={170} x1={340} />
                <path d={paire === 'oc' ? 'M0 78H165L154 97H0Z' : 'M0 78H172V97H0Z'} fill={EAU} />
                <path d="M0 104H150Q166 106 178 120L238 196L218 212L160 140Q152 130 140 130H0Z" fill={MANT} />
                <path d="M0 96H150Q170 98 184 114L244 190L238 196L178 120Q166 106 150 104H0Z" fill={BAS} />
                {paire === 'oc' ? <path d="M170 70L154 96Q172 100 186 116L190 112H171V70Z" fill={CONT} /> : <path d="M171 96L160 99Q172 104 180 112L171 104Z" fill={BAS} />}
                {[[176, 108], [196, 132], [212, 153], [228, 174]].map(([x, y]) => <Etoile key={x} x={x} y={y} />)}
                <Volcan x={236} y={paire === 'oo' ? 78 : 68} />
              </>
            )}
            {mvt === 'rapprochement' && paire === 'cc' && (
              <>
                <path d="M0 70H96Q112 66 122 54L134 62L150 34L162 50L172 22L186 48L198 36L210 60L222 52Q232 68 248 70H340V112H250Q214 118 172 158Q130 118 92 112H0Z" fill={CONT} />
                <path d="M0 112H92Q130 118 172 158Q214 118 250 112H340V138H258Q218 146 172 184Q126 146 84 138H0Z" fill={MANT} />
                {[84, 96].map((y) => <path key={y} d={`M0 ${y}H96Q114 ${y - 30} 128 ${y}T152 ${y - 6}T176 ${y - 8}T200 ${y - 4}T224 ${y}Q236 ${y - 12} 250 ${y}H340`} stroke="#8a4f30" strokeWidth="2.4" fill="none" />)}
                <path d="M122 104L148 42M172 116L190 46M206 104L222 58" stroke="#20262e" strokeWidth="1.8" />
                <path d="M166 32L172 22L179 33L172 30Z" fill="#fff" />
                {[[140, 92], [180, 104], [214, 88]].map(([x, y]) => <Etoile key={x} x={x} y={y} />)}
              </>
            )}
            {mvt !== 'rapprochement' && <><Plaque genre={g} x0={0} x1={170} /><Plaque genre={d} x0={170} x1={340} /></>}
            {mvt === 'ecartement' && !vide && (paire === 'oo' ? (
              <>
                <path d="M110 97Q150 92 162 84L170 90L178 84Q190 92 230 97V106H110Z" fill={BAS} />
                <path d="M122 131L170 98L218 131Z" fill={ASTH} />
                <path d="M170 88L160 118Q170 126 180 118Z" fill="#ff4d1f" />
                {[[164, 104], [177, 107]].map(([x, y]) => <Etoile key={x} x={x} y={y} />)}
              </>
            ) : (
              <>
                <path d="M118 68L130 82H138L150 96H190L202 82H210L222 68Z" fill="#eaf3fb" />
                <path d="M112 139L156 120H184L228 139Z" fill={ASTH} />
                <path d="M124 68L160 122M216 68L180 122M138 82L166 122M202 82L174 122" stroke="#20262e" strokeWidth="1.8" />
                <rect x="150" y="92" width="40" height="4" fill="#5f9a4b" />
                <path d="M170 95V126" stroke="#ff4d1f" strokeWidth="3" strokeDasharray="5 3" />
                {[[146, 104], [195, 104]].map(([x, y]) => <Etoile key={x} x={x} y={y} />)}
              </>
            ))}
            {mvt === 'coulissage' && (
              <>
                <path d="M170 66V140" stroke="#20262e" strokeWidth="2.6" />
                <g stroke="#13294b" strokeWidth="2.4" fill="#fff"><circle cx="132" cy="88" r="10" /><circle cx="208" cy="88" r="10" /><path d="M202 82L214 94M214 82L202 94" /></g>
                <circle cx="132" cy="88" r="3" fill="#13294b" />
                {[[170, 92], [170, 112]].map(([x, y]) => <Etoile key={y} x={x} y={y} />)}
              </>
            )}
          </g>
          {mvt !== 'coulissage' && <><Fleche x={60} s={mvt === 'rapprochement' ? 1 : -1} /><Fleche x={280} s={mvt === 'rapprochement' ? -1 : 1} /></>}
          <Txt x={10} y={204} a="start">asthénosphère</Txt>
          <Etoile x={262} y={200} /><Txt x={270} y={204} a="start" p>séisme</Txt>
          <Txt x={170} y={16}>{nom}</Txt>
          {mvt === 'coulissage' && <Txt x={170} y={34} p>● vers toi, × vers le fond</Txt>}
        </>
      }
    >
      <Reglages>
        <Puces nom="Croûte de gauche" v={g} onChange={setG} options={[['ocean', 'Océan'], ['continent', 'Continent']]} />
        <Puces nom="Croûte de droite" v={d} onChange={setD} options={[['ocean', 'Océan'], ['continent', 'Continent']]} />
        <Puces nom="Mouvement" v={mvt} onChange={setMvt} options={[['rapprochement', 'Se rapprochent'], ['ecartement', 'S’écartent'], ['coulissage', 'Coulissent']]} />
      </Reglages>
    </Cadre>
  );
}

/** Âge maximal du plancher des grands océans (Ma), ordre de grandeur. */
const AGE_MAX = 180;
const TEINTES = ['#d7301f', '#ef6548', '#fc8d59', '#fdbb84', '#fee08b', '#d9ef8b', '#91cf60', '#4dac8b', '#4393c3'];
export function Plancher() {
  const [v, setV] = useState(2);
  const [km, setKm] = useState(400);
  const age = km / (10 * v);
  const X = (d) => 170 + d * 0.1;
  const ok = age <= AGE_MAX;
  const demi = Math.min(1500, AGE_MAX * 10 * v);
  return (
    <Cadre
      vb="0 0 340 190"
      titre="Le plancher de l’océan vu de dessus, sans l’eau"
      ok={ok ? 'oui' : 'non'}
      bilan={`${f(v, 1)} cm par an = ${f(10 * v)} km par million d’années. À ${f(km)} km de l’axe, le basalte a ${f(age, 1)} millions d’années. ${ok ? 'Il a le même âge de l’autre côté.' : `Aucun grand plancher océanique n’est aussi vieux (environ ${AGE_MAX} millions d’années au plus) : il a déjà plongé dans une fosse.`}`}
      note="Une couleur représente 20 millions d’années. La vitesse est celle d’un seul côté : l’océan s’élargit deux fois plus vite. On suppose la vitesse constante."
      dessin={
        <>
          <rect width="340" height="190" fill="#cfe3f3" />
          <clipPath id="plancher3e"><rect x={X(-demi)} y="34" width={demi * 0.2} height="104" /></clipPath>
          <g clipPath="url(#plancher3e)">
            {TEINTES.map((c, i) => 8 - i).map((i) => <rect key={i} x={X(-(i + 1) * 200 * v)} y="34" width={(i + 1) * 40 * v} height="104" fill={TEINTES[i]} />)}
            {[58, 84, 112].map((y) => <path key={y} d={`M20 ${y}H320`} stroke="#33415c" strokeOpacity="0.25" />)}
          </g>
          {demi < 1500 && [-1, 1].map((s) => <rect key={s} x={s < 0 ? 20 : X(demi)} y="34" width={150 - demi * 0.1} height="104" fill="#c8b48c" />)}
          <path d="M170 34V138" stroke="#7a0e0a" strokeWidth="4" />
          <Txt x={170} y={24}>dorsale</Txt>
          {[-1, 1].map((s) => (
            <g key={s}>
              <circle cx={X(s * km)} cy="86" r="7" fill="#fff" stroke="#13294b" strokeWidth="2.4" />
              <path d={`M${170 + s * 22} 150H${170 + s * 52}M${170 + s * 45} 145L${170 + s * 53} 150L${170 + s * 45} 155`} stroke="#13294b" strokeWidth="3" fill="none" />
            </g>
          ))}
          {[-1500, -1000, -500, 0, 500, 1000, 1500].map((d) => <g key={d}><path d={`M${X(d)} 138V143`} stroke="#33415c" /><Txt x={Math.max(26, Math.min(314, X(d)))} y={168} p>{`${f(Math.abs(d))}`}</Txt></g>)}
          <Txt x={170} y={183} p>distance à la dorsale (km)</Txt>
          <Txt x={330} y={16} a="end">{`${f(age, 1)} Ma`}</Txt>
        </>
      }
    >
      <Glissiere nom="Vitesse de chaque côté" texte={`${f(v, 1)} cm/an`} v={v} min={0.5} max={6} pas={0.5} onChange={setV} />
      <Glissiere nom="Distance à la dorsale" texte={`${f(km)} km`} v={km} min={0} max={1500} pas={50} onChange={setKm} />
    </Cadre>
  );
}
