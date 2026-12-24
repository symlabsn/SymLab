'use client';
// Vue 2D : l'éprouvette vue de près et le tableau des résultats, ou la colonne en coupe.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { LACHERS, M_BECHER, SOLIDES, TABLE, V_EAU, V_VERSE, arret, masseDe, nomLiquide, rangees, rhoLiquide, solideDe } from '@/lab-engine/models/massevol/modele';

const ENCRE = '#16203a';
const TEINTES = { huile: '#e8bf2c', alcool: '#8fd3a0', eau: '#4a96d6', mer: '#7fc0d8', inconnu: '#d9c7ea', sirop: '#a3203f' };
const Texte = ({ x, y, t = 0.42, a = 'middle', c = ENCRE, g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
const nomMatiere = (id) => (id === 'aucune' ? 'aucune' : (TABLE.find((t) => t.id === id)?.nom ?? '—'));

function Loupe({ v, couleur, titre }) {
  const Y = (x) => 10.4 - (x - 38) * 0.21;
  return (
    <>
      <Texte x={2.6} y={0.9} g={700}>{titre}</Texte>
      <rect x="1.4" y={Y(v)} width="2.4" height={10.9 - Y(v)} fill={couleur} opacity="0.55" />
      <path d={`M1.4 ${Y(v) - 0.16}Q2.6 ${Y(v) + 0.16} 3.8 ${Y(v) - 0.16}V${Y(v)}H1.4z`} fill={couleur} opacity="0.55" />
      <path d="M1.4 1.4V10.9M3.8 1.4V10.9" stroke="#5b7a96" strokeWidth="0.1" />
      {Array.from({ length: 43 }, (_, i) => {
        const x = 38 + i;
        const d = x % 10 === 0;
        return (
          <g key={x}>
            <path d={`M3.8 ${Y(x)}h${d ? -1.1 : x % 5 === 0 ? -0.8 : -0.5}`} stroke={ENCRE} strokeWidth={d ? 0.05 : 0.03} />
            {d && (
              <Texte x={2.5} y={Y(x) + 0.15} t={0.42} a="end" g={700}>
                {x}
              </Texte>
            )}
          </g>
        );
      })}
      <path d={`M4.1 ${Y(v)}h0.7`} stroke="#1553c1" strokeWidth="0.06" />
      <path d={`M4.1 ${Y(v)}l0.25 -0.13v0.26z`} fill="#1553c1" />
      <Texte x={2.6} y={11.6} t={0.36}>zoom de 38 à 80 mL</Texte>
    </>
  );
}
function Tableau({ x, y, colonnes, lignes }) {
  const l = colonnes.reduce((s, c) => s + c[1], 0);
  let p = x;
  const X = colonnes.map(([, w]) => {
    p += w;
    return p - w / 2;
  });
  return (
    <g>
      <rect x={x} y={y} width={l} height="0.75" fill="#0a2257" />
      {colonnes.map(([t], i) => (
        <Texte key={t} x={X[i]} y={y + 0.52} t={0.38} c="#fff" g={700}>
          {t}
        </Texte>
      ))}
      {lignes.map((g, j) => (
        <g key={j}>
          <rect x={x} y={y + 0.75 + j * 0.78} width={l} height="0.78" fill={g.actif ? '#dbe8fb' : j % 2 ? '#f3f6fb' : '#ffffff'} stroke="#cddbeb" strokeWidth="0.02" />
          {g.cases.map((t, i) => (
            <Texte key={i} x={X[i]} y={y + 1.26 + j * 0.78} t={0.36} c={g.couleurs?.[i] ?? ENCRE}>
              {t}
            </Texte>
          ))}
        </g>
      ))}
    </g>
  );
}
const VERT = '#1f7a3f';
const ROUGE = '#b0432f';

function Solides({ m, r }) {
  return (
    <>
      <Loupe v={r.niveau} couleur="#5aa7dc" titre={m.ou === 'eprouvette' ? 'Objet plongé' : 'Avant de plonger'} />
      <Tableau
        x={5.3}
        y={0.7}
        colonnes={[['objet', 3.4], ['m (g)', 1.6], ['V (cm³)', 1.6], ['ρ (g/cm³)', 1.8], ['matière', 2]]}
        lignes={SOLIDES.map((s) => {
          const q = m.solides[s.id];
          return {
            actif: s.id === m.objet,
            cases: [s.nom, m.peses.includes(s.id) ? fr(masseDe(s), 1) : '—', q ? fr(q.V) : '—', q ? fr(q.rho) : '—', q?.matiere ? nomMatiere(q.matiere) : '—'],
            couleurs: [null, null, q && (q.V === s.V ? VERT : ROUGE), q && (q.juste ? VERT : ROUGE), q?.matiere && (q.matiereJuste ? VERT : ROUGE)],
          };
        })}
      />
      <Texte x={5.4} y={8.6} a="start" t={0.44} g={700}>
        {m.ou === 'eprouvette' ? `V = niveau lu − ${V_EAU} mL` : m.ou === 'balance' ? `La balance affiche ${fr(r.balance, 1)} g` : 'Pèse l’objet, puis plonge-le'}
      </Texte>
      {m.ou === 'eprouvette' && solideDe(m.objet).rho < 1 && !m.enfonce && (
        <Texte x={5.4} y={9.3} a="start" t={0.38} c={ROUGE}>L’objet flotte : enfonce-le avec l’aiguille.</Texte>
      )}
    </>
  );
}
function Liquides({ m, r }) {
  return (
    <>
      <ellipse cx="3" cy="6.6" rx="2" ry="0.35" fill="#cfd4da" stroke="#5b6b78" strokeWidth="0.05" />
      {m.becher && (
        <>
          {m.verse && <rect x="1.9" y="5" width="2.2" height="1.5" fill={TEINTES[m.liquide]} opacity="0.7" />}
          <path d="M1.8 3.4L1.9 3.6V6.5H4.1V3.6L4.3 3.3" fill="none" stroke="#5b7a96" strokeWidth="0.1" />
        </>
      )}
      <path d="M0.8 7h4.4l0.4 2.6H0.4z" fill="#eef1f4" stroke="#5b6b78" strokeWidth="0.05" />
      <rect x="1.2" y="7.6" width="3.6" height="1.2" rx="0.1" fill="#c6d8b0" stroke="#22303f" strokeWidth="0.08" />
      <text x="4.5" y="8.5" fontSize="0.8" textAnchor="end" fontFamily="DejaVu Sans Mono, Menlo, monospace" fontWeight="700" fill="#16210f">{`${fr(r.balance, 1)} g`}</text>
      <Texte x={0.6} y={10.6} a="start" t={0.38}>{m.tare ? 'tare faite : bécher non compté' : m.becher ? `bécher vide : ${fr(M_BECHER, 1)} g` : 'plateau vide'}</Texte>
      <Tableau
        x={6.4}
        y={1}
        colonnes={[['liquide', 3.8], ['V (cm³)', 1.8], ['ρ (g/cm³)', 2.2]]}
        lignes={['huile', 'alcool', 'eau', 'mer', 'inconnu'].map((id) => {
          const q = m.liquides[id];
          return { actif: id === m.liquide, cases: [nomLiquide(id), fr(V_VERSE), q ? fr(q.rho, 3) : '—'], couleurs: [null, null, q && (q.juste ? VERT : ROUGE)] };
        })}
      />
      <Texte x={6.5} y={6.9} a="start" t={0.44} g={700}>ρ = m ÷ V, avec m sans le bécher</Texte>
    </>
  );
}
function Colonne({ m }) {
  const ordre = rangees(m.colonne);
  const e = 2.15;
  return (
    <>
      {ordre.map((c, i) => (
        <g key={c}>
          <rect x="4" y={10.6 - (i + 1) * e} width="4" height={e} fill={TEINTES[c]} opacity="0.72" />
          <Texte x={3.7} y={10.6 - (i + 0.4) * e} a="end">{nomLiquide(c)}</Texte>
          <Texte x={3.7} y={11.1 - (i + 0.4) * e} a="end" t={0.34}>{`${fr(rhoLiquide(c))} g/cm³`}</Texte>
        </g>
      ))}
      <path d="M4 0.9V10.6H8V0.9" fill="none" stroke="#5b7a96" strokeWidth="0.12" />
      {LACHERS.filter((l) => m.laches.includes(l.id)).map((l) => {
        const c = arret(l.rho, m.colonne);
        const y = c === 'fond' ? 10.3 : 10.6 - (ordre.indexOf(c) + 1) * e;
        const x = 4.5 + LACHERS.indexOf(l) * 0.75;
        return <circle key={l.id} cx={x} cy={y} r="0.27" fill={{ vis: '#8d949c', raisin: '#4a1f45', polyethylene: '#f07a24', bougie: '#f6f1e2', liege: '#c39a63' }[l.id]} stroke={ENCRE} strokeWidth="0.05" />;
      })}
      <Tableau
        x={8.5}
        y={1}
        colonnes={[['objet', 3.5], ['ρ', 1.2], ['prévu', 2.3]]}
        lignes={LACHERS.map((l) => {
          const p = m.previsions[l.id];
          return { actif: l.id === m.lacher, cases: [l.nom, fr(l.rho), p ? (p.choix === 'fond' ? 'au fond' : `sur ${p.choix}`) : '—'], couleurs: [null, null, p && m.laches.includes(l.id) && (p.juste ? VERT : ROUGE)] };
        })}
      />
      <Texte x={8.6} y={6.4} a="start" t={0.38}>Un objet s’enfonce dans un liquide moins</Texte>
      <Texte x={8.6} y={6.95} a="start" t={0.38}>dense que lui et flotte sur un plus dense.</Texte>
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = { solides: Solides, liquides: Liquides, colonne: Colonne }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={{ solides: `Éprouvette au niveau ${r.niveau} mL et tableau des solides`, liquides: `Balance à ${fr(r.balance, 1)} g et tableau des liquides`, colonne: `Colonne de ${m.colonne.length} liquides` }[m.poste]}>
        <rect width="16" height="12" fill="#fdfcf6" />
        <Vue m={m} r={r} />
      </svg>
    </div>
  );
}
