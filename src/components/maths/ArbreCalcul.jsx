'use client';
// Arbre de calcul : l'élève écrit un calcul (+ − × :, puissances et parenthèses) et le suit
// pas à pas, dans l'ordre des priorités, avec l'opération effectuée surlignée et l'arbre du calcul.
// Calculs : src/lib/maths/expression.js (valeurs exactes).
import { useMemo, useRef, useState } from 'react';
import { analyserExpression, disposerArbre, etapesDeCalcul, texteSegments, ecrireExpression } from '@/lib/maths/expression';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import { BoutonsPasAPas } from './pose';
import './nombres.css';

function Segments({ segs }) {
  return segs.map((s, i) => (s.actif ? <mark key={i}>{s.t}</mark> : <span key={i}>{s.t}</span>));
}

function Arbre({ arbre, etapes, k, largeur }) {
  const d = useMemo(() => disposerArbre(arbre), [arbre]);
  const faits = new Map(etapes.slice(0, k).map((e) => [e.id, e.valeur]));
  const actif = k < etapes.length ? etapes[k].id : null;
  const pasX = Math.min(90, Math.max(46, (largeur - 20) / Math.max(1, d.colonnes)));
  const pasY = 62;
  const W = Math.max(largeur, pasX * d.colonnes + 20);
  const H = pasY * d.rangs + 10;
  const ox = (W - pasX * (d.colonnes - 1)) / 2;
  const pos = new Map(d.noeuds.map((n) => [n.id, [ox + n.x * pasX, 26 + n.y * pasY]]));
  return (
    <div className="nb-cadre">
      <svg className="nb-arbre" viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ maxWidth: 'none', width: W }} role="img" aria-label="Arbre du calcul : les nombres en haut, chaque opération sous ses deux termes, le résultat en bas.">
        {d.liens.map(([p, e]) => {
          const [x1, y1] = pos.get(p);
          const [x2, y2] = pos.get(e);
          return <line key={`${p}-${e}`} x1={x1} y1={y1} x2={x2} y2={y2} className="nb-arbre-lien" />;
        })}
        {d.noeuds.map((n) => {
          const [x, y] = pos.get(n.id);
          const valeur = n.feuille ? n.texte : faits.get(n.id);
          const t = valeur ?? n.texte;
          const w = Math.max(30, t.length * 9 + 14);
          const cls = n.feuille ? 'nb-arbre-noeud nb-fait' : faits.has(n.id) ? 'nb-arbre-noeud nb-fait' : n.id === actif ? 'nb-arbre-noeud nb-actif' : 'nb-arbre-noeud';
          return (
            <g key={n.id}>
              {n.feuille || faits.has(n.id) ? <rect x={x - w / 2} y={y - 14} width={w} height={28} rx={8} className={cls} /> : <circle cx={x} cy={y} r={15} className={cls} />}
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="nb-arbre-txt">
                {t}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function ArbreCalcul({ expression = '3 + 4 × (5 − 2)', modifiable = true }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const largeur = useLargeur(cadre);
  const [saisie, setSaisie] = useState(expression);
  const champ = useRef(null);
  // Les exposants se tapent mal au téléphone : boutons qui les insèrent à l'emplacement du curseur.
  const inserer = (t) => {
    const el = champ.current;
    const debut = el?.selectionStart ?? saisie.length;
    const fin = el?.selectionEnd ?? saisie.length;
    setSaisie(saisie.slice(0, debut) + t + saisie.slice(fin));
    setK(0);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(debut + t.length, debut + t.length);
    });
  };
  const [k, setK] = useState(0);
  const lu = useMemo(() => analyserExpression(saisie), [saisie]);
  const calcul = useMemo(() => (lu.ok ? etapesDeCalcul(lu.arbre) : null), [lu]);
  const etapes = calcul?.etapes ?? [];
  const total = etapes.length;
  const kk = Math.min(k, total);
  const erreur = !lu.ok ? lu.erreur : calcul && !calcul.ok ? calcul.erreur : null;

  return (
    <div className="nb" ref={cadre} data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-champs">
          <label style={{ flex: '1 1 16rem' }}>
            Calcul (+ − × :, puissances et parenthèses)
            <input
              ref={champ}
              className="input-sym"
              style={{ width: '100%', fontFamily: 'var(--mono)' }}
              value={saisie}
              spellCheck={false}
              onChange={(e) => {
                setSaisie(e.target.value);
                setK(0);
              }}
            />
          </label>
          <div className="nb-boutons" role="group" aria-label="Insérer un exposant">
            {['²', '³', '⁴'].map((t) => (
              <button key={t} type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => inserer(t)} aria-label={`Insérer l’exposant ${t}`}>
                x{t}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {erreur ? (
        <p className="nb-erreur" role="alert">
          {erreur}
        </p>
      ) : null}
      {lu.ok && !erreur ? (
        <>
          <ol className="nb-calcul" aria-label="Calcul pas à pas">
            {etapes.slice(0, kk + 1).map((e, i) => (
              <li key={e.id} className={i < kk ? 'nb-passe' : undefined}>
                {i === 0 ? '' : '= '}
                {i < kk ? texteSegments(e.avant) : <Segments segs={e.avant} />}
              </li>
            ))}
            {total === 0 ? <li>{texteSegments(ecrireExpression(lu.arbre))}</li> : null}
            {kk >= total && total > 0 ? <li>= {etapes[total - 1].apres}</li> : null}
          </ol>
          {total > 0 ? <BoutonsPasAPas k={kk} total={total} setK={setK} /> : null}
          <p className="nb-phrase" aria-live="polite">
            {total === 0
              ? 'Il n’y a aucune opération à effectuer.'
              : `${kk > 0 ? `${etapes[kk - 1].calcul}. ` : ''}${kk < total ? `${etapes[kk].raison} Je calcule ${etapes[kk].calcul.split(/ [=≈] /)[0]}.` : 'Le calcul est terminé.'}`}
          </p>
          {kk >= total && total > 0 ? (
            <p className="nb-conclusion">
              Résultat : {etapes[total - 1].exact ? etapes[total - 1].valeur : `environ ${etapes[total - 1].valeur} (valeur arrondie au millième)`}.
            </p>
          ) : null}
          {total > 0 ? <Arbre arbre={lu.arbre} etapes={etapes} k={kk} largeur={largeur} /> : null}
        </>
      ) : null}
    </div>
  );
}
