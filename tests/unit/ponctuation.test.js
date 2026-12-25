import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Texte from '@/components/chapitre/Texte';

const html = (t) => renderToStaticMarkup(createElement(Texte, null, t));

describe('ponctuation collée aux formules', () => {
  it('garde l’unité et le point avec une formule courte', () => {
    expect(html('Il faut $12$ V. Ensuite.')).toMatch(/<span class="colle"><span class="katex">.*<\/span> V\.<\/span> Ensuite\./s);
  });
  it('garde la parenthèse ouvrante et la fermante', () => {
    expect(html('(voir ($+6$) ici)')).toMatch(/<span class="colle">\(<span class="katex">.*<\/span>\)<\/span> ici/s);
  });
  it('ne prend pas un mot pour une unité', () => {
    expect(html('Les $3$ messages')).not.toContain('colle');
    expect(html('Si $x$ m’intéresse')).not.toContain('colle');
  });
  it('ne colle que la ponctuation à une formule longue', () => {
    const h = html('On a $a + b + c + d + e + f = g + h + i + j$, donc');
    expect(h).toContain('<span class="colle-ponct">,</span>');
    expect(h).toContain('</span> donc');
  });
  it('laisse les formules centrées et le texte simple inchangés', () => {
    expect(html('$$\nx = 1\n$$')).not.toContain('colle');
    expect(html('Une phrase (sans formule).')).toContain('Une phrase (sans formule).');
  });
});
