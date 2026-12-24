'use client';
// Vue 2D : graduation du dynamomètre vue de près et graphique P = f(m), ou balance à plateaux.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ECHELLE_FLECHE, LIEUX, lieuDe } from '@/lab-engine/models/poids/modele';

const ENCRE = '#16203a';
const COULEURS = { dakar: '#1f9d4d', pole: '#1f6fe0', lune: '#7b8794', mars: '#c1512c', jupiter: '#b8862c', cache: '#5b3fa8' };
const Texte = ({ x, y, t = 0.42, a = 'middle', c = ENCRE, g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
function Graduation({ m, r }) {
  const d = r.dynamo;
  const Y = (v) => 1.5 + (v / d.calibre) * 8;
  const n = Math.round(d.calibre / d.pas);
  const v = Math.min(r.P, d.calibre * 1.04);
  return (
    <>
      <rect x="1" y="0.9" width="0.9" height="9.2" rx="0.2" fill="#eef4fa" stroke="#5b7a96" strokeWidth="0.06" />
      <path d={`M1.45 1${Array.from({ length: 26 }, (_, i) => `L${1.45 + (i % 2 ? 0.25 : -0.25)} ${1.1 + ((Y(v) - 1.1) * (i + 0.5)) / 26}`).join('')}L1.45 ${Y(v)}`} fill="none" stroke="#5b6b78" strokeWidth="0.06" />
      <path d={`M1.45 ${Y(v)}V10.9`} stroke="#5b6b78" strokeWidth="0.08" />
      <rect x="2" y="1.2" width="1.7" height="8.6" fill="#fff" stroke="#5b7a96" strokeWidth="0.05" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const x = i * d.pas;
        const g = Math.abs(x / d.chiffre - Math.round(x / d.chiffre)) < 1e-6;
        return (
          <g key={i}>
            <path d={`M2 ${Y(x)}h${g ? 0.65 : 0.38}`} stroke={ENCRE} strokeWidth={g ? 0.05 : 0.028} />
            {g && (
              <Texte x={2.75} y={Y(x) + 0.13} t={0.36} a="start" g={700}>
                {fr(x)}
              </Texte>
            )}
          </g>
        );
      })}
      <path d={`M1.05 ${Y(v)}H2.7`} stroke="#e0261a" strokeWidth="0.09" />
      <Texte x={0.8} y={11.6} a="start" t={0.4}>{r.surcharge ? 'Calibre dépassé !' : r.masse ? `${m.pierreAccrochee ? 'pierre' : `${fr(r.masse)} g`} ; en newtons` : 'rien au crochet'}</Texte>
      {m.fleche > 0 && r.masse > 0 && (
        <g>
          <path d={`M4.6 1.6V${1.6 + m.fleche * 0.55}`} stroke="#e0261a" strokeWidth="0.09" />
          <path d={`M4.6 ${1.75 + m.fleche * 0.55}l-0.17 -0.36h0.34z`} fill="#e0261a" />
          <circle cx="4.6" cy="1.6" r="0.1" fill="#fff" stroke="#e0261a" strokeWidth="0.05" />
          <Texte x={4.6} y={1.25} t={0.36} c="#b3261e">{`G, ${fr(m.fleche * ECHELLE_FLECHE, 1)} N`}</Texte>
        </g>
      )}
    </>
  );
}
function Graphe({ m }) {
  const p = m.lectures;
  const yMax = [5, 10, 20, 30].find((x) => x >= Math.max(1, ...p.map((l) => l.v))) ?? 30;
  const X = (x) => 6.9 + (x / 2) * 8.3;
  const Y = (y) => 9.6 - (y / yMax) * 7.8;
  const lieux = [...LIEUX.map((l) => l.id), 'cache'].filter((l) => p.some((q) => q.lieu === l));
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <path d={`M6.9 ${Y((i * yMax) / 5)}H15.2`} stroke="#d5dfeb" strokeWidth="0.03" />
          <Texte x={6.7} y={Y((i * yMax) / 5) + 0.13} t={0.36} a="end">{fr((i * yMax) / 5)}</Texte>
        </g>
      ))}
      {[0, 0.5, 1, 1.5, 2].map((x) => (
        <g key={x}>
          <path d={`M${X(x)} 1.8V9.6`} stroke="#d5dfeb" strokeWidth="0.03" />
          <Texte x={X(x)} y={10.1} t={0.36}>{fr(x)}</Texte>
        </g>
      ))}
      <path d="M6.9 1.5V9.6H15.4" fill="none" stroke={ENCRE} strokeWidth="0.06" />
      <Texte x={6.4} y={1.2} a="start" t={0.4} g={700}>P (N)</Texte>
      <Texte x={15.4} y={10.7} a="end" t={0.4} g={700}>m (kg)</Texte>
      {lieux.map((l, i) => {
        const justes = p.filter((q) => q.lieu === l && q.juste);
        const g = lieuDe(l).g;
        const b = Math.min(2, yMax / g);
        return (
          <g key={l}>
            {justes.length > 1 && <path d={`M${X(0)} ${Y(0)}L${X(b)} ${Y(b * g)}`} stroke={COULEURS[l]} strokeWidth="0.06" />}
            {p.filter((q) => q.lieu === l).map((q) => (
              <circle key={q.m} cx={X(q.m / 1000)} cy={Y(Math.min(yMax, q.v))} r="0.14" fill={q.juste ? COULEURS[l] : '#fff'} stroke={COULEURS[l]} strokeWidth="0.05" />
            ))}
            <Texte x={8.2 + i * 1.6} y={0.75} t={0.36} c={COULEURS[l]} g={800}>{lieuDe(l).nom}</Texte>
          </g>
        );
      })}
      {!p.length && <Texte x={11} y={5.6} g={500}>Écris tes lectures pour tracer P en fonction de m</Texte>}
    </>
  );
}
function Balance({ m, r }) {
  const a = Math.sign(r.ecart) * Math.min(12, 3 + Math.abs(r.ecart) / 45);
  const dy = Math.sin((a * Math.PI) / 180) * 4.2;
  return (
    <>
      <rect x="4" y="9" width="8" height="0.9" rx="0.15" fill="#5b3a22" />
      <path d="M8 9V5.6" stroke="#8a6315" strokeWidth="0.3" />
      <path d={`M3.8 ${5.6 - dy}L12.2 ${5.6 + dy}`} stroke="#d6a13f" strokeWidth="0.24" />
      <circle cx="8" cy="5.6" r="0.22" fill="#8a6315" />
      {[[3.8, 5.6 - dy], [12.2, 5.6 + dy]].map(([x, y]) => (
        <path key={x} d={`M${x - 1.6} ${y - 0.4}h3.2l-0.4 0.3h-2.4z M${x} ${y - 0.1}V${y}`} fill="#d6a13f" stroke="#8a6315" strokeWidth="0.06" />
      ))}
      <path d={`M2.9 ${5.2 - dy}l0.1 -0.9l0.7 -0.5l0.8 0.3l0.3 1.1z`} fill="#8d8a83" stroke={ENCRE} strokeWidth="0.04" />
      <Texte x={3.8} y={3.3 - dy}>pierre</Texte>
      {m.masses.map((g, i) => {
        const h = 0.5 + g / 1100;
        return (
          <g key={g}>
            <rect x={10.75 + i * 0.6} y={5.2 + dy - h} width="0.54" height={h} fill="#e3b553" stroke="#8a6315" strokeWidth="0.04" />
            <Texte x={11.02 + i * 0.6} y={4.95 + dy - h} t={0.27}>{g}</Texte>
          </g>
        );
      })}
      <Texte x={8} y={1.2} t={0.5} g={700}>{r.equilibre ? `Équilibre : la pierre a une masse de ${m.pierre} g` : r.ecart > 0 ? 'Trop de masses marquées' : 'Pas assez de masses marquées'}</Texte>
      <Texte x={0.8} y={11} a="start">{`Équilibres trouvés : ${m.equilibres.map((l) => lieuDe(l).nom).join(', ') || 'aucun'}`}</Texte>
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={m.poste === 'balance' ? 'Balance à plateaux' : 'Dynamomètre et graphique du poids en fonction de la masse'}>
        <rect width="16" height="12" fill="#fdfcf6" />
        {m.poste === 'balance' ? (
          <Balance m={m} r={r} />
        ) : (
          <>
            <Graduation m={m} r={r} />
            <Graphe m={m} />
          </>
        )}
      </svg>
    </div>
  );
}
