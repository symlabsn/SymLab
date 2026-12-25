'use client';
// Exercices progressifs : l'élève répond, reçoit un retour, et ne voit le corrigé
// détaillé qu'après avoir essayé (prompt maître, section 10.4).
import { useState } from 'react';
import { CircleCheck, Lightbulb } from 'lucide-react';
import Texte from './Texte';
import { verifier } from './reponses';
import { useProgressionChapitre } from './useProgressionChapitre';
import useMonte from '@/components/useMonte';

const NIVEAUX = { 1: 'Niveau 1 · Je découvre', 2: 'Niveau 2 · Je m’entraîne', 3: 'Niveau 3 · Je cherche' };
const RETOURS = {
  juste: 'Juste !',
  faux: 'Pas encore. Relis l’énoncé, vérifie ton calcul et réessaie.',
  illisible: 'Écris ta réponse sous la forme attendue (par exemple 3,04).',
};

function Exercice({ ex, numero, refChapitre, figure }) {
  const [saisie, setSaisie] = useState('');
  const [resultat, setResultat] = useState(null);
  const [essais, setEssais] = useState(0);
  const [indice, setIndice] = useState(false);
  const [corrige, setCorrige] = useState(false);
  const [, maj] = useProgressionChapitre(refChapitre);
  const id = `exo-${numero}`;

  const valider = (valeur) => {
    if (ex.reponse.type === 'libre') {
      setEssais((n) => n + 1);
      setResultat('libre');
      return;
    }
    const r = verifier(ex.reponse, valeur);
    setResultat(r);
    if (r !== 'illisible') setEssais((n) => n + 1);
    if (r === 'juste') maj((p) => ({ exercices: { ...(p.exercices || {}), [numero]: true } }));
  };

  return (
    <article className="chap-exo" aria-labelledby={`${id}-titre`}>
      <div className="chap-exo-tete">
        <span id={`${id}-titre`}>Exercice {numero}</span>
        <span className="chap-niveau">{NIVEAUX[ex.niveau]}</span>
      </div>
      <Texte>{ex.enonce}</Texte>
      {figure}

      {ex.reponse.type === 'choix' ? (
        <div className="chap-options" role="group" aria-label={`Réponses de l’exercice ${numero}`}>
          {ex.reponse.options.map((o, i) => (
            <button
              key={i}
              type="button"
              className="chap-option"
              data-etat={resultat && Number(saisie) === i ? (resultat === 'juste' ? 'juste' : 'faux') : undefined}
              onClick={() => {
                setSaisie(String(i));
                valider(String(i));
              }}
            >
              <Texte inline>{o}</Texte>
            </button>
          ))}
        </div>
      ) : ex.reponse.type === 'libre' ? (
        <div className="chap-reponse">
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => valider()}>
            J’ai fini sur mon cahier
          </button>
        </div>
      ) : (
        <form
          className="chap-reponse"
          onSubmit={(e) => {
            e.preventDefault();
            valider(saisie);
          }}
        >
          <label htmlFor={`${id}-saisie`} className="sr-only">
            Ta réponse à l’exercice {numero}
          </label>
          <input
            id={`${id}-saisie`}
            className="input-sym"
            inputMode={ex.reponse.type === 'nombre' ? 'decimal' : 'text'}
            autoComplete="off"
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            placeholder="Ta réponse"
          />
          {ex.reponse.unite ? <span>{ex.reponse.unite}</span> : null}
          <button type="submit" className="btn-sym btn-sym-primary btn-sym-sm">
            Vérifier
          </button>
        </form>
      )}

      <p role="status" className={`chap-retour ${resultat === 'juste' ? 'chap-retour-ok' : resultat ? 'chap-retour-ko' : ''}`}>
        {resultat === 'libre' ? 'Compare maintenant avec le corrigé.' : resultat ? RETOURS[resultat] : ''}
      </p>

      <div className="chap-exo-pied">
        {ex.indice && !indice ? (
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setIndice(true)}>
            <Lightbulb size={16} aria-hidden="true" /> Un indice
          </button>
        ) : null}
        {essais > 0 && !corrige ? (
          <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setCorrige(true)}>
            <CircleCheck size={16} aria-hidden="true" /> Voir le corrigé
          </button>
        ) : null}
        {essais === 0 && !corrige ? (
          <span className="text-sm" style={{ color: 'var(--muted)' }}>
            Le corrigé s’ouvre après un premier essai.
          </span>
        ) : null}
      </div>
      {indice ? (
        <div className="chap-encadre chap-encadre-methode">
          <b>Indice</b>
          <Texte>{ex.indice}</Texte>
        </div>
      ) : null}
      {corrige ? (
        <div className="chap-corrige">
          <b>Corrigé</b>
          <ol className="chap-etapes">
            {ex.corrige.map((etape, i) => (
              <li key={i}>
                <Texte>{etape}</Texte>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </article>
  );
}

export default function Exercices({ exercices, figures = [], refChapitre }) {
  const monte = useMonte();
  return (
    <div className="grid gap-3" data-pret={monte ? '' : undefined}>
      {exercices.map((ex, i) => (
        <Exercice key={i} ex={ex} numero={i + 1} refChapitre={refChapitre} figure={figures[i]} />
      ))}
    </div>
  );
}
