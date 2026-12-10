'use client';
// Matériel virtuel : balance électronique et éprouvette graduée.
// - Solide : peser l'échantillon, mesurer son volume par déplacement d'eau, calculer
//   ρ = m ÷ V et comparer au tableau des masses volumiques.
// - Liquide : tarer la balance avec le bécher, verser 50 mL, peser, calculer ρ et la densité.
// Modèle : src/lib/pc/matiere.js (valeurs usuelles arrondies).
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ECHANTILLONS, LIQUIDES, MATIERES, TABLE_REFERENCE, identifier, mesurerLiquide, mesurerSolide } from '@/lib/pc/matiere';
import { ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import './pc.css';

const COULEURS = { aluminium: '#c9ced6', fer: '#5d636b', cuivre: '#b8683d', laiton: '#d8b23a', verre: '#cfe8f2', liege: '#c99a62' };
const LIQ = { eau: '#8ec3ea', huile: '#e8c84a', alcool: '#d7ecf7', eauSalee: '#a9d3f0' };

/** Éprouvette graduée de 40 à 70 mL (zoom sur la partie utile), liquide jusqu'au niveau `v` (null : vide). */
function Eprouvette({ v, objet, couleur = '#8ec3ea', x = 150 }) {
  const Y = (mL) => 230 - (mL - 40) * 6;
  return (
    <g>
      <rect x={x} y={40} width={56} height={196} rx={6} fill="#fff" stroke="#5b6472" strokeWidth={2} />
      {v === null ? null : (
        <>
          <rect x={x + 2} y={Y(v)} width={52} height={234 - Y(v)} fill={couleur} opacity={0.85} />
          <path d={`M${x + 2} ${Y(v)} Q${x + 28} ${Y(v) + 5} ${x + 54} ${Y(v)}`} fill="none" stroke="#3d6f9a" strokeWidth={1.5} />
        </>
      )}
      {Array.from({ length: 31 }, (_, i) => 40 + i).map((g) => (
        <line key={g} x1={x + (g % 5 ? 40 : 34)} x2={x + 54} y1={Y(g)} y2={Y(g)} stroke="#5b6472" strokeWidth={g % 5 ? 0.7 : 1.2} />
      ))}
      {[40, 45, 50, 55, 60, 65, 70].map((g) => (
        <text key={g} x={x + 60} y={Y(g) + 4} className="pc-txt-petit">
          {g}
        </text>
      ))}
      {objet ? <rect x={x + 16} y={218} width={24} height={14} rx={3} fill={objet} stroke="#1d2433" /> : null}
      <text x={x + 28} y={252} textAnchor="middle" className="pc-txt-petit">
        mL
      </text>
    </g>
  );
}

function Balance({ texte, objet, x = 10 }) {
  return (
    <g>
      <rect x={x} y={170} width={120} height={60} rx={8} fill="#2b3442" />
      <rect x={x + 18} y={196} width={84} height={24} rx={4} fill="#0f1a12" />
      <text x={x + 98} y={214} textAnchor="end" className="pc-afficheur">
        {texte}
      </text>
      <rect x={x + 10} y={160} width={100} height={10} rx={3} fill="#9aa3ad" />
      {objet}
    </g>
  );
}

function Solide({ echantillons }) {
  const [id, setId] = useState(echantillons[0]);
  const [etape, setEtape] = useState(0); // 0 rien, 1 pesé, 2 volume mesuré, 3 calculé
  const [lignes, setLignes] = useState([]);
  const e = ECHANTILLONS[id];
  const r = mesurerSolide(id);
  const matiere = identifier(r.rho);
  const couleur = COULEURS[e.matiere];
  const choisir = (x) => {
    setId(x);
    setEtape(0);
  };
  const calculer = () => {
    setEtape(3);
    setLignes((l) => [...l.filter((x) => x.id !== id), { id, ...r, matiere }]);
  };
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 240 262" role="img" aria-label={`Balance : ${etape === 1 ? `${ecrireFr(r.m)} g` : '0,0 g, rien sur le plateau'} ; éprouvette : ${etape >= 2 ? `${ecrireFr(r.v1)} mL avec l’objet` : `${ecrireFr(r.v0)} mL d’eau`}`}>
        <Balance texte={etape === 1 ? `${ecrireFr(r.m)} g` : '0,0 g'} objet={etape === 1 ? <rect x={48} y={140} width={44} height={20} rx={4} fill={couleur} stroke="#1d2433" /> : null} />
        <Eprouvette v={etape >= 2 ? r.v1 : r.v0} objet={etape >= 2 ? couleur : null} />
        {e.flotte && etape >= 2 ? (
          <text x={178} y={30} textAnchor="middle" className="pc-txt-petit">
            maintenu sous l’eau
          </text>
        ) : null}
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Échantillon">
          {echantillons.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={id === x} onClick={() => choisir(x)}>
              {ECHANTILLONS[x].nom}
            </button>
          ))}
        </div>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setEtape(1)} disabled={etape >= 1}>
            1. Peser
          </button>
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setEtape(2)} disabled={etape !== 1}>
            2. Plonger dans l’éprouvette
          </button>
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={calculer} disabled={etape !== 2}>
            3. Calculer et comparer
          </button>
        </div>
        <ol className="pc-calcul" aria-live="polite">
          {etape >= 1 ? <li>Masse lue : m = {ecrireFr(r.m)} g</li> : <li>Pose l’échantillon sur la balance.</li>}
          {etape >= 2 ? (
            <li>
              Volume : V = {ecrireFr(r.v1)} − {ecrireFr(r.v0)} = {ecrireFr(r.V)} mL, soit {ecrireFr(r.V)} cm³
            </li>
          ) : null}
          {etape >= 3 ? (
            <li>
              ρ = m ÷ V = {ecrireFr(r.m)} ÷ {ecrireFr(r.V)} {Math.abs(r.m / r.V - r.rho) < 1e-9 ? '=' : '≈'} {ecrireFr(r.rho)} g/cm³
            </li>
          ) : null}
        </ol>
        {etape >= 3 ? (
          <p className="svt-bilan" data-ok={matiere === e.matiere ? 'oui' : 'non'}>
            {matiere ? `La masse volumique mesurée est celle du ${MATIERES[matiere].nom} (${ecrireFr(MATIERES[matiere].rho)} g/cm³ dans le tableau).` : 'Aucune matière du tableau n’a cette masse volumique.'}
            {id === 'bracelet' ? ` Ce n’est pas de l’or pur, dont la masse volumique est ${ecrireFr(MATIERES.or.rho)} g/cm³.` : ''}
          </p>
        ) : null}
        {lignes.length ? (
          <div className="svt-tableau-defile">
            <table className="svt-tableau" style={{ minWidth: 0 }}>
              <caption className="svt-note">Tes mesures</caption>
              <thead>
                <tr>
                  <th scope="col">Échantillon</th>
                  <th scope="col">m (g)</th>
                  <th scope="col">V (cm³)</th>
                  <th scope="col">ρ (g/cm³)</th>
                  <th scope="col">Matière</th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((l) => (
                  <tr key={l.id}>
                    <th scope="row">{ECHANTILLONS[l.id].nom}</th>
                    <td>{ecrireFr(l.m)}</td>
                    <td>{ecrireFr(l.V)}</td>
                    <td>{ecrireFr(l.rho)}</td>
                    <td>{l.matiere ? MATIERES[l.matiere].nom : '?'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <Reference />
      </div>
    </div>
  );
}

function Reference() {
  return (
    <details>
      <summary className="svt-note" style={{ cursor: 'pointer' }}>
        Tableau des masses volumiques (g/cm³, valeurs usuelles arrondies)
      </summary>
      <p className="svt-note">{TABLE_REFERENCE.map((x) => `${MATIERES[x].nom} : ${ecrireFr(MATIERES[x].rho)}`).join(' ; ')}.</p>
    </details>
  );
}

function Liquide({ liquides }) {
  const [id, setId] = useState(liquides[0]);
  const [etape, setEtape] = useState(0); // 0 bécher vide non taré, 1 taré, 2 liquide versé
  const r = mesurerLiquide(id);
  const choisir = (x) => {
    setId(x);
    setEtape(0);
  };
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 240 262" role="img" aria-label={`Balance : ${etape === 0 ? 'bécher vide, 48,6 g' : etape === 1 ? '0,0 g après la tare' : `${ecrireFr(r.m)} g de liquide`}`}>
        <Balance
          texte={etape === 0 ? '48,6 g' : etape === 1 ? '0,0 g' : `${ecrireFr(r.m)} g`}
          objet={
            <g>
              <path d="M44 106 V158 H96 V106" fill="#fff" stroke="#5b6472" strokeWidth={2} />
              {etape === 2 ? <rect x={46} y={122} width={48} height={35} fill={LIQ[id]} /> : null}
            </g>
          }
        />
        <Eprouvette v={etape === 2 ? null : 50} couleur={LIQ[id]} />
        <text x={178} y={30} textAnchor="middle" className="pc-txt-petit">
          {etape === 2 ? 'éprouvette vidée' : '50 mL prélevés'}
        </text>
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Liquide">
          {liquides.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={id === x} onClick={() => choisir(x)}>
              {MATIERES[x].nom}
            </button>
          ))}
        </div>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setEtape(1)} disabled={etape !== 0}>
            1. Tarer avec le bécher vide
          </button>
          <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setEtape(2)} disabled={etape !== 1}>
            2. Verser les 50 mL
          </button>
        </div>
        <ol className="pc-calcul" aria-live="polite">
          {etape >= 1 ? <li>Balance tarée : elle n’affichera que la masse du liquide.</li> : <li>Le bécher vide pèse 48,6 g : il faut tarer.</li>}
          {etape >= 2 ? (
            <>
              <li>
                m = {ecrireFr(r.m)} g pour V = {r.V} mL = {r.V} cm³
              </li>
              <li>
                ρ = m ÷ V = {ecrireFr(r.m)} ÷ {r.V} {Math.abs(r.m / r.V - r.rho) < 1e-9 ? '=' : '≈'} {ecrireFr(r.rho)} g/cm³
              </li>
              <li>Densité par rapport à l’eau : d = {ecrireFr(r.d)} (sans unité)</li>
            </>
          ) : null}
        </ol>
        {etape >= 2 ? (
          <p className="svt-bilan" data-ok="oui">
            {r.d < 1 ? `d < 1 : ${/^[aeiouéh]/i.test(MATIERES[id].nom) ? 'l’' : 'le '}${MATIERES[id].nom} est moins dense que l’eau.` : r.d > 1 ? `d > 1 : l’${MATIERES[id].nom} est plus dense que l’eau pure.` : 'd = 1 : c’est la référence des densités.'}
            {id === 'huile' ? ' Versée sur de l’eau, l’huile, qui ne s’y mélange pas, forme la couche du dessus.' : ''}
            {id === 'alcool' ? ' Attention : l’alcool se mélange à l’eau, il ne forme pas de couche.' : ''}
          </p>
        ) : null}
        <Reference />
      </div>
    </div>
  );
}

export default function MasseVolumique({ mode = 'solide', echantillons = null, liquides = null }) {
  const monte = useMonte();
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'liquide' ? (
        <Liquide liquides={(liquides || LIQUIDES).filter((x) => LIQUIDES.includes(x))} />
      ) : (
        <Solide echantillons={(echantillons || Object.keys(ECHANTILLONS)).filter((x) => ECHANTILLONS[x])} />
      )}
      <p className="svt-note">Balance au dixième de gramme, éprouvette graduée au millilitre (lecture au bas du ménisque). Valeurs usuelles arrondies : tes mesures en classe peuvent s’en écarter un peu.</p>
    </div>
  );
}
