import { statut } from '@/modules/content';

// Pastille du statut éditorial d'un chapitre : l'élève et l'enseignant voient tout de
// suite si le contenu a été relu.
// Décision du porteur du projet (2026-12-10) : on n'affiche plus de pastille « brouillon / non
// relu » ; seuls les statuts après relecture, test ou publication restent visibles.
const MASQUES = ['content_draft', 'interactive_draft'];

export default function StatutChapitre({ id, long = false }) {
  const s = statut(id);
  if (MASQUES.includes(s.id)) return null;
  return (
    <span className={`statut statut-${s.ton}`} title={s.label}>
      {long ? s.label : s.court}
    </span>
  );
}
