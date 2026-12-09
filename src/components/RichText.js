import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
// Feuille de style servie par le site (et non par un CDN) : les formules restent lisibles hors connexion.
import 'katex/dist/katex.min.css';

// Texte enrichi (Markdown et formules KaTeX). Les couleurs viennent des jetons du thème :
// lisible sur fond clair, et sous [data-theme="dark"] (page Python) sur fond sombre.
export default function RichText({ children, className }) {
    if (!children) return null;

    const finalClass = className !== undefined ? className : 'max-w-none leading-relaxed';

    return (
        <>
            <style jsx global>{`
                .katex-display {
                    display: flex;
                    justify-content: center;
                    padding: 1rem;
                    margin: 1.25rem 0;
                    background: color-mix(in srgb, var(--lab) 5%, transparent);
                    border: 1px solid var(--lab-soft);
                    border-radius: 0.75rem;
                    overflow-x: auto;
                }
                .katex-display > .katex {
                    text-align: center;
                    color: var(--lab-strong);
                }
                .katex {
                    font-size: 1.1em;
                }
            `}</style>
            <div className={finalClass}>
                <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                    components={{
                        h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-[var(--ink)] mt-10 mb-4" {...props} />,
                        h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-[var(--ink)] mt-8 mb-4 pb-2 border-b border-[var(--line)]" {...props} />,
                        h4: ({ node, ...props }) => <h4 className="text-lg font-bold text-[var(--lab)] mt-6 mb-3 border-l-4 border-[var(--lab)] pl-3" {...props} />,
                        p: ({ node, ...props }) => <div className="leading-relaxed my-3" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-bold text-[var(--ink)]" {...props} />,
                        code: ({ node, inline, className, children, ...props }) => {
                            return inline ? (
                                <code className="bg-[var(--surface-2)] text-[var(--sun-ink)] px-1 rounded font-mono text-sm" {...props}>
                                    {children}
                                </code>
                            ) : (
                                <code className={className} {...props}>
                                    {children}
                                </code>
                            );
                        }
                    }}
                >
                    {children}
                </ReactMarkdown>
            </div>
        </>
    );

}
