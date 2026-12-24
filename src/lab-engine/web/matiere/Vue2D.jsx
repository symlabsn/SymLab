'use client';
// Vue 2D : échelle des puissances de dix, boîte de particules, formule développée, plateau d'ions.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ATOMES, DESCRIPTIONS, ETAPES, SYMBOLES, ecrireIon, formuleIonique, ionDe, liaisons, moleculeDe, puissance } from '@/lab-engine/models/matiere/modele';
import { alea } from '../svt3d/bruit';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
function Zoom({ m, actions }) {
  return (
    <>
      <path d="M2.6 0.9V11" stroke="#1553c1" strokeWidth="0.08" />
      {ETAPES.map((x, i) => {
        const y = 1.1 + i * 1.02;
        const ici = m.e === x.e;
        return (
          <g key={x.e} onClick={() => actions.zoom(x.e)} style={{ cursor: 'pointer' }}>
            <rect x="0.4" y={y - 0.44} width="10.4" height="0.88" rx="0.16" fill={ici ? '#dcebff' : m.visites.includes(x.e) ? '#eef8f0' : '#ffffff'} fillOpacity={ici ? 1 : 0.7} stroke={ici ? '#1553c1' : 'none'} strokeWidth="0.05" />
            <circle cx="2.6" cy={y} r="0.15" fill={ici ? '#ffb000' : '#1553c1'} />
            <T x={2.25} y={y + 0.14} a="end" g={800}>{`${puissance(x.e)} m`}</T>
            <T x={3.1} y={y + 0.14} a="start" g={ici ? 800 : 600}>{`${x.nom} (${x.taille})`}</T>
          </g>
        );
      })}
    </>
  );
}
function Boite({ m, r }) {
  const x = alea(9);
  const h = 6 * m.V;
  const pts = Array.from({ length: 36 }, (_, i) => {
    if (r.etat === 'solide') return [3.3 + (i % 6) * 0.72, 8.1 - Math.floor(i / 6) * 0.72];
    if (r.etat === 'liquide') return [1.75 + (i % 11) * 0.7 + (Math.floor(i / 11) % 2) * 0.3 + (x() - 0.5) * 0.16, 8.1 - Math.floor(i / 11) * 0.68 + (x() - 0.5) * 0.14];
    return [1.8 + x() * 7.2, 8.15 - x() * (h - 0.7)];
  });
  return (
    <>
      <path d="M1.3 2V8.5H9.7V2" fill="none" stroke="#16203a" strokeWidth="0.1" />
      <path d={`M1.35 ${8.5 - h - 0.1}H9.65M5.5 ${8.5 - h - 0.1}V${8.5 - h - 1}M4.6 ${8.5 - h - 1}H6.4`} stroke="#6d7c90" strokeWidth="0.22" />
      {pts.map(([a, b], i) => <circle key={i} cx={a} cy={b} r="0.33" fill={{ solide: '#2f7fd6', liquide: '#5b8fc4', gaz: '#e8542a' }[r.etat]} stroke="#16203a" strokeWidth="0.03" />)}
      <T x={5.5} y={9.35} g={800}>{`${fr(m.T, 0)} °C : ${r.etat}`}</T>
      {DESCRIPTIONS.map((d, i) => (
        <T key={d.id} x={0.5} y={10.3 + i * 0.55} a="start" t={0.38} c={r.decrits.includes(d.id) ? '#1a7f45' : '#6b7686'}>{`${d.id} : ${r.decrits.includes(d.id) ? d.nom : 'à décrire'}`}</T>
      ))}
    </>
  );
}
function Molecule({ m, r }) {
  const mol = moleculeDe(m.assemblee);
  const k = mol && mol.places.length > 8 ? 1.35 : 1.75;
  // projection oblique : la profondeur part en biais
  const P = (p) => [5.6 + (p[1] + p[3] * 0.32) * k, 4.6 - (p[2] + p[3] * 0.22) * k];
  const libres = SYMBOLES.flatMap((s) => Array.from({ length: m.compte[s] }, () => s));
  return (
    <>
      {mol ? (
        <>
          {!m.compact && liaisons(mol.places).map(([i, j]) => <path key={`${i}${j}`} d={`M${P(mol.places[i]).join(' ')}L${P(mol.places[j]).join(' ')}`} stroke="#8a94a3" strokeWidth="0.16" />)}
          {[...mol.places].sort((a, b) => a[3] - b[3]).map((p, i) => {
            const [x, y] = P(p);
            const ro = (m.compact ? ATOMES[p[0]].rc : ATOMES[p[0]].r * 1.25) * k;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={ro} fill={ATOMES[p[0]].couleur} stroke="#4d5a6c" strokeWidth="0.04" />
                <T x={x} y={y + 0.17} t={0.5} g={800} c={['H', 'S'].includes(p[0]) ? '#16203a' : '#fff'}>{p[0]}</T>
              </g>
            );
          })}
          <T x={5.6} y={8.9} t={0.8} g={800}>{r.formule}</T>
          <T x={5.6} y={9.6}>{mol.nom}</T>
        </>
      ) : (
        <>
          <ellipse cx="5.6" cy="5.4" rx="4.6" ry="2.6" fill="#eef3f9" stroke="#1f3d6d" strokeWidth="0.08" />
          {libres.map((s, i) => {
            const [x, y] = [2.3 + (i % 8) * 0.95, 4.1 + Math.floor(i / 8) * 0.95];
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={ATOMES[s].r * 1.1} fill={ATOMES[s].couleur} stroke="#4d5a6c" strokeWidth="0.04" />
                <T x={x} y={y + 0.13} t={0.36} g={800} c={['H', 'S'].includes(s) ? '#16203a' : '#fff'}>{s}</T>
              </g>
            );
          })}
          <T x={5.6} y={8.9} t={0.6} g={800}>{r.formule || 'choisis des atomes'}</T>
        </>
      )}
    </>
  );
}
function Ions({ m, r }) {
  const [c, a] = [ionDe(m.cation), ionDe(m.anion)];
  const rang = (n, ion, y, l) => Array.from({ length: n }, (_, i) => (
    <g key={ion.id + i}>
      <circle cx={1.6 + (i % l) * 1.5} cy={y + Math.floor(i / l) * 1.5} r={ion.r * 1.9} fill={ion.couleur} stroke="#4d5a6c" strokeWidth="0.04" />
      <T x={1.6 + (i % l) * 1.5} y={y + 0.13 + Math.floor(i / l) * 1.5} t={0.36} g={800} c="#fff">{ecrireIon(ion)}</T>
    </g>
  ));
  return (
    <>
      <T x={0.7} y={1.6} a="start" g={800}>{`${c.nom} × ${m.nc} : charge +${m.nc * c.q}`}</T>
      {rang(m.nc, c, 2.6, 6)}
      <T x={0.7} y={4.7} a="start" g={800}>{`${a.nom} × ${m.na} : charge ${m.na ? `−${m.na * -a.q}` : '0'}`}</T>
      {rang(m.na, a, 5.8, 6)}
      <rect x="0.6" y="8.7" width="7.4" height="1.5" rx="0.2" fill={r.neutre ? '#d9f0df' : '#fdf0dc'} stroke={r.neutre ? '#1a8a4a' : '#d08a1c'} strokeWidth="0.06" />
      <T x={4.3} y={9.62} t={0.5} g={800}>{r.neutre ? `neutre : ${formuleIonique(m.cation, m.anion)}` : `charge totale ${r.charge > 0 ? '+' : r.charge < 0 ? '−' : ''}${Math.abs(r.charge)}`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = { zoom: Zoom, etats: Boite, molecules: Molecule, ions: Ions }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ zoom: 'Échelle des tailles, du verre d’eau à l’atome', etats: 'Boîte de particules vue de face', molecules: 'Molécule dessinée', ions: 'Ions posés et charge totale' }[m.poste]}>
        <Vue m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
