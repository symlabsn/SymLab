'use client';
// Fiche d'activité à remplir : hypothèse, tableau, observations, questions, calculs,
// conclusion et auto-évaluation. Les réponses restent sur l'appareil (progression du
// chapitre, clé « symlab-bibliotheque-v1 ») ; la réponse attendue ne s'affiche qu'après
// un essai de l'élève. Bouton d'impression : la fiche seule, sur fond blanc (PDF possible).
import { useEffect, useRef } from 'react';
import { Lightbulb, Printer } from 'lucide-react';
import useMonte from '@/components/useMonte';
import Texte from './Texte';
import { useProgressionChapitre } from './useProgressionChapitre';

const ESSAI_MIN = 3;

function Zone({ id, valeur, onChange, label, lignes = 2 }) {
  const ref = useRef(null);
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    t.style.height = 'auto';
    t.style.height = `${t.scrollHeight + 2}px`;
  }, [valeur]);
  return <textarea ref={ref} id={id} className="fiche-zone" rows={lignes} value={valeur} onChange={(e) => onChange(e.target.value)} aria-label={label} />;
}

function Corrige({ id, essai, vu, montrer, children, indices = [], indicesVus = 0, montrerIndice }) {
  const peut = essai.trim().length >= ESSAI_MIN;
  return (
    <div className="fiche-aide no-print">
      {indices.slice(0, indicesVus).map((x, i) => (
        <p key={i} className="fiche-indice">
          <Lightbulb size={14} aria-hidden="true" /> Indice {i + 1} : <Texte inline>{x}</Texte>
        </p>
      ))}
      <div className="fiche-aide-boutons">
        {indicesVus < indices.length ? (
          <button type="button" className="btn-sym btn-sym-sm" onClick={montrerIndice}>
            Un indice ({indicesVus + 1}/{indices.length})
          </button>
        ) : null}
        {!vu ? (
          <button type="button" className="btn-sym btn-sym-sm" onClick={montrer} disabled={!peut} aria-describedby={peut ? undefined : `${id}-avant`}>
            Voir la réponse attendue
          </button>
        ) : null}
        {!vu && !peut ? (
          <small id={`${id}-avant`} className="fiche-muet">
            Écris d’abord ta réponse.
          </small>
        ) : null}
      </div>
      {vu ? <div className="fiche-corrige">{children}</div> : null}
    </div>
  );
}

export default function FicheEleve({ refChapitre, fiche }) {
  const monte = useMonte();
  const [prog, maj] = useProgressionChapitre(refChapitre);
  const etat = prog.fiche || {};
  const champs = etat.champs || {};
  const vus = etat.vus || {};
  const indices = etat.indices || {};
  const val = (k) => champs[k] || '';
  const ecrire = (k) => (v) => maj((a) => ({ fiche: { ...(a.fiche || {}), champs: { ...(a.fiche?.champs || {}), [k]: v } } }));
  const voir = (k) => () => maj((a) => ({ fiche: { ...(a.fiche || {}), vus: { ...(a.fiche?.vus || {}), [k]: true } } }));
  const indice = (k) => () => maj((a) => ({ fiche: { ...(a.fiche || {}), indices: { ...(a.fiche?.indices || {}), [k]: ((a.fiche?.indices || {})[k] || 0) + 1 } } }));
  const effacer = () => maj(() => ({ fiche: {} }));
  const t = fiche.tableau;
  const avecHypothese = fiche.hypotheses?.length > 0;
  let n = 0;
  const titre = (texte) => {
    n += 1;
    return (
      <h2 className="fiche-h">
        <span aria-hidden="true">{n}</span> {texte}
      </h2>
    );
  };

  return (
    <div className="fiche" data-pret={monte ? '' : undefined}>
      <p className="fiche-papier">Nom et prénom : ………………………………………… Classe : ……………… Date : ……………</p>

      <section className="fiche-sec">
        {titre('Objectifs et compétences')}
        <ul>
          {fiche.objectifs.map((x) => (
            <li key={x}>
              <Texte inline>{x}</Texte>
            </li>
          ))}
        </ul>
        <p className="fiche-sous">Prérequis</p>
        <ul>
          {fiche.prerequis.map((x) => (
            <li key={x}>
              <Texte inline>{x}</Texte>
            </li>
          ))}
        </ul>
      </section>

      <section className="fiche-sec">
        {titre('Problème à résoudre')}
        <Texte>{fiche.problematique}</Texte>
        {avecHypothese ? (
          <>
            <label className="fiche-sous" htmlFor="f-hypothese">
              Mon hypothèse
            </label>
            <Zone id="f-hypothese" valeur={val('hypothese')} onChange={ecrire('hypothese')} label="Mon hypothèse" />
            <Corrige id="c-hypothese" essai={val('hypothese')} vu={vus.hypothese} montrer={voir('hypothese')}>
              <p className="fiche-sous">Hypothèses possibles</p>
              <ul>
                {fiche.hypotheses.map((x) => (
                  <li key={x}>
                    <Texte inline>{x}</Texte>
                  </li>
                ))}
              </ul>
              <p className="fiche-muet">Une hypothèse n’est ni juste ni fausse avant l’expérience : l’expérience la confirme ou la rejette.</p>
            </Corrige>
          </>
        ) : null}
      </section>

      <section className="fiche-sec">
        {titre('Matériel et sécurité')}
        <div className="fiche-deux">
          {fiche.materiel.virtuel?.length ? (
            <div>
              <p className="fiche-sous">Dans le laboratoire virtuel</p>
              <ul>
                {fiche.materiel.virtuel.map((x) => (
                  <li key={x}>
                    <Texte inline>{x}</Texte>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {fiche.materiel.reel?.length ? (
            <div>
              <p className="fiche-sous">En classe (si possible)</p>
              <ul>
                {fiche.materiel.reel.map((x) => (
                  <li key={x}>
                    <Texte inline>{x}</Texte>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <p className="fiche-sous">Sécurité</p>
        <ul className="fiche-securite">
          {fiche.securite.map((x) => (
            <li key={x}>
              <Texte inline>{x}</Texte>
            </li>
          ))}
        </ul>
      </section>

      <section className="fiche-sec">
        {titre('Protocole')}
        <ol className="fiche-protocole">
          {fiche.protocole.map((x, i) => (
            <li key={i}>
              <Texte inline>{x}</Texte>
            </li>
          ))}
        </ol>
      </section>

      {t ? (
        <section className="fiche-sec">
          {titre(t.titre || 'Tableau de résultats')}
          <div className="fiche-tableau">
            <table>
              <thead>
                <tr>
                  {t.colonnes.map((c) => (
                    <th key={c.nom} scope="col">
                      {c.nom}
                      {c.unite ? ` (${c.unite})` : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.lignes.map((l, i) => (
                  <tr key={i}>
                    {l.map((cell, j) =>
                      cell === '' ? (
                        <td key={j}>
                          <input
                            className="fiche-case"
                            value={val(`t-${i}-${j}`)}
                            onChange={(e) => ecrire(`t-${i}-${j}`)(e.target.value)}
                            aria-label={`${t.colonnes[j].nom}, ligne ${i + 1}${l[0] ? ` (${l[0]})` : ''}`}
                          />
                        </td>
                      ) : j === 0 ? (
                        <th key={j} scope="row">
                          <Texte inline>{cell}</Texte>
                        </th>
                      ) : (
                        <td key={j}>
                          <Texte inline>{cell}</Texte>
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t.attendu ? (
            <Corrige id="c-tableau" essai={t.lignes.flatMap((l, i) => l.map((cell, j) => (cell === '' ? val(`t-${i}-${j}`) : ''))).join('')} vu={vus.tableau} montrer={voir('tableau')}>
              <p className="fiche-sous">Résultats attendus</p>
              <ul>
                {t.attendu.map((x) => (
                  <li key={x}>
                    <Texte inline>{x}</Texte>
                  </li>
                ))}
              </ul>
            </Corrige>
          ) : null}
        </section>
      ) : null}

      <section className="fiche-sec">
        {titre('Observations')}
        {fiche.observations.map((x, i) => (
          <div key={i} className="fiche-q">
            <label htmlFor={`f-o-${i}`}>
              <Texte inline>{x}</Texte>
            </label>
            <Zone id={`f-o-${i}`} valeur={val(`o-${i}`)} onChange={ecrire(`o-${i}`)} label={x} />
          </div>
        ))}
        {fiche.graphique ? (
          <div className="fiche-q">
            <p className="fiche-sous">Graphique : {fiche.graphique.titre}</p>
            <p className="fiche-muet">
              En abscisse : {fiche.graphique.x} ; en ordonnée : {fiche.graphique.y}. Trace-le sur papier millimétré ou dans le
              laboratoire virtuel.
            </p>
          </div>
        ) : null}
      </section>

      <section className="fiche-sec">
        {titre('Questions d’exploitation')}
        {fiche.questions.map((q, i) => (
          <div key={i} className="fiche-q">
            <label htmlFor={`f-q-${i}`}>
              <b>{i + 1}.</b> <Texte inline>{q.question}</Texte>
            </label>
            <Zone id={`f-q-${i}`} valeur={val(`q-${i}`)} onChange={ecrire(`q-${i}`)} label={`Question ${i + 1}`} />
            <Corrige id={`c-q-${i}`} essai={val(`q-${i}`)} vu={vus[`q-${i}`]} montrer={voir(`q-${i}`)} indices={q.indices} indicesVus={indices[`q-${i}`] || 0} montrerIndice={indice(`q-${i}`)}>
              <Texte>{q.reponse}</Texte>
            </Corrige>
          </div>
        ))}
        {(fiche.calculs || []).map((q, i) => (
          <div key={`k${i}`} className="fiche-q">
            <label htmlFor={`f-k-${i}`}>
              <b>Calcul {i + 1}.</b> <Texte inline>{q.question}</Texte>
            </label>
            <Zone id={`f-k-${i}`} valeur={val(`k-${i}`)} onChange={ecrire(`k-${i}`)} label={`Calcul ${i + 1}`} />
            <Corrige id={`c-k-${i}`} essai={val(`k-${i}`)} vu={vus[`k-${i}`]} montrer={voir(`k-${i}`)}>
              <Texte>{q.reponse}</Texte>
            </Corrige>
          </div>
        ))}
      </section>

      <section className="fiche-sec">
        {titre('Conclusion')}
        <label className="fiche-sous" htmlFor="f-conclusion">
          Ma conclusion (réponse au problème)
        </label>
        <Zone id="f-conclusion" valeur={val('conclusion')} onChange={ecrire('conclusion')} label="Ma conclusion" lignes={3} />
        <Corrige id="c-conclusion" essai={val('conclusion')} vu={vus.conclusion} montrer={voir('conclusion')}>
          <Texte>{fiche.conclusion}</Texte>
        </Corrige>
      </section>

      <section className="fiche-sec">
        {titre('Critères d’évaluation')}
        <ul className="fiche-criteres">
          {fiche.criteres.map((x, i) => (
            <li key={x}>
              <label>
                <input type="checkbox" checked={Boolean(champs[`c-${i}`])} onChange={(e) => ecrire(`c-${i}`)(e.target.checked ? 'oui' : '')} /> <Texte inline>{x}</Texte>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="fiche-sec fiche-sources">
        <p className="fiche-sous">Sources et version du modèle</p>
        <ul>
          {fiche.sources.map((x) => (
            <li key={x}>
              <Texte inline>{x}</Texte>
            </li>
          ))}
        </ul>
      </section>

      <div className="fiche-actions no-print">
        <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> Imprimer ou enregistrer en PDF
        </button>
        <button type="button" className="btn-sym btn-sym-sm" onClick={effacer}>
          Effacer mes réponses
        </button>
        <small className="fiche-muet">Tes réponses restent sur cet appareil ; elles ne sont envoyées nulle part.</small>
      </div>
    </div>
  );
}
