import { statut } from '@/modules/content';

// Pastille du statut éditorial d'un chapitre : l'élève et l'enseignant voient tout de
// suite si le contenu a été relu.
export default function StatutChapitre({ id, long = false }) {
  const s = statut(id);
  return (
    <span className={`statut statut-${s.ton}`} title={s.label}>
      {long ? s.label : s.court}
    </span>
  );
}
