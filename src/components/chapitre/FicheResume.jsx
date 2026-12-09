// Résumé de la fiche d'activité dans la page du chapitre, avec le lien vers la fiche
// complète (à remplir, puis à imprimer ou enregistrer en PDF).
import Link from 'next/link';
import { ClipboardList } from 'lucide-react';
import Texte from './Texte';

export const TYPES_FICHE_LABEL = {
  tp: 'Fiche de TP',
  observation: 'Fiche d’observation',
  investigation: 'Fiche d’investigation',
  analyse: 'Fiche d’analyse de documents',
};

export default function FicheResume({ fiche, href }) {
  return (
    <div className="rub-carte fiche-resume">
      <p className="fiche-resume-tete">
        <ClipboardList size={18} aria-hidden="true" />
        <b>{TYPES_FICHE_LABEL[fiche.type]}</b>
        <span>· {fiche.duree}</span>
      </p>
      <h3>{fiche.titre}</h3>
      <Texte>{fiche.problematique}</Texte>
      <p className="fiche-resume-pied">
        <Link href={href} prefetch={false} className="btn-sym btn-sym-primary btn-sym-sm">
          Ouvrir la fiche à remplir
        </Link>
        <small>Protocole, tableau, questions et conclusion ; imprimable ou enregistrable en PDF.</small>
      </p>
    </div>
  );
}
