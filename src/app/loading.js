import { Chargement } from '@/components/etats/Etats';

// Affiché pendant qu'une page se prépare (navigation entre deux rubriques).
export default function Loading() {
  return (
    <div className="rub">
      <Chargement texte="Chargement de la page…" />
    </div>
  );
}
