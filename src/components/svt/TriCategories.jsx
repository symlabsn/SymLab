'use client';
// Activité de tri : l'élève range chaque élément dans une catégorie, puis vérifie.
// Les explications ne s'affichent qu'après une vérification.
import { useMemo, useState } from 'react';
import useMonte from '@/components/useMonte';
import { melanger, verifierTri } from '@/lib/svt/activites';
import './svt.css';

export default function TriCategories({ categories = [], elements = [], graine = 3 }) {
  const monte = useMonte();
  const ordre = useMemo(() => melanger(elements, graine), [elements, graine]);
  const [placement, setPlacement] = useState({});
  const [verifie, setVerifie] = useState(null);
  const nom = Object.fromEntries(categories.map((c) => [c.id, c.nom]));
  const verifier = () => setVerifie(verifierTri(elements, placement));
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <ul className="svt-tri">
        {ordre.map((e) => {
          const etat = verifie ? (verifie.faux.includes(e.id) ? 'faux' : 'juste') : undefined;
          return (
            <li key={e.id} data-etat={etat}>
              <span>{e.nom}</span>
              <select
                aria-label={`Catégorie de : ${e.nom}`}
                value={placement[e.id] || ''}
                onChange={(ev) => {
                  setPlacement({ ...placement, [e.id]: ev.target.value });
                  setVerifie(null);
                }}
              >
                <option value="">Choisir…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>
              {verifie && (etat === 'faux' || e.explication) ? (
                <small>{etat === 'faux' ? `Réponse attendue : ${nom[e.categorie]}. ` : ''}{e.explication || ''}</small>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="svt-barre">
        <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={verifier}>
          Vérifier
        </button>
        <button type="button" className="btn-sym btn-sym-sm" onClick={() => { setPlacement({}); setVerifie(null); }}>
          Recommencer
        </button>
      </div>
      {verifie ? (
        <p className="svt-bilan" role="status" data-ok={verifie.faux.length ? 'non' : 'oui'}>
          {verifie.faux.length ? `${verifie.justes} sur ${verifie.total} bien rangés : corrige les lignes en rouge.` : `Tout est bien rangé : ${verifie.total} sur ${verifie.total}.`}
        </p>
      ) : null}
    </div>
  );
}
