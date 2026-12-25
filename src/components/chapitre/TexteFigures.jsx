// Texte d'une section de cours où « [[cle]] », seul sur sa ligne, place la figure `figures.cle`.
import Figure from './Figure';
import Texte from './Texte';

export const MARQUE_FIGURE = /^\[\[([a-z0-9-]+)\]\]$/m;

export default function TexteFigures({ children, figures = {} }) {
  const morceaux = String(children).split(MARQUE_FIGURE);
  return morceaux.map((m, i) => (i % 2 ? <Figure key={i} fig={figures[m]} /> : m.trim() ? <Texte key={i}>{m}</Texte> : null));
}
