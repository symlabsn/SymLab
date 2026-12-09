// Texte d'un contenu (Markdown et formules entre $…$), utilisable côté serveur comme
// côté client : pas de style embarqué, les règles sont dans src/app/bibliotheque/chapitre.css.
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';

export default function Texte({ children, inline = false, className = '' }) {
  if (!children) return null;
  const Conteneur = inline ? 'span' : 'div';
  return (
    <Conteneur className={`texte ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeKatex]}
        components={inline ? { p: ({ node, ...props }) => <span {...props} /> } : undefined}
      >
        {String(children)}
      </ReactMarkdown>
    </Conteneur>
  );
}
