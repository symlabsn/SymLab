// Greffon rehype, à placer après rehype-katex : la ponctuation, les parenthèses et l’unité
// restent collées à la formule qu’elles suivent ou précèdent. Sans lui, le navigateur peut
// commencer une ligne par « ). » ou séparer « 12 » de « V », surtout sur un téléphone.

const UNITES = '(?:[kmMµnGc]?(?:V|A|W|J|N|Pa|Hz|F|C|K|g|m|s|L|mol|T|H|eV|Wh)|k?Ω|MΩ|h|min|ha|bar|tr|jours?|ans?|°C?|%|F CFA)[²³]?';
const APRES = new RegExp(`^(?:[ \\u00a0\\u202f]${UNITES}(?![\\p{L}\\d]))?[\\u00a0\\u202f]?[).,;:!?»\\]…]*`, 'u');
const APRES_SANS_UNITE = /^[\u00a0\u202f]?[).,;:!?»\]…]*/u;
const AVANT = /[([«’][\u00a0\u202f]?$/u;
const COURTE = 24; // longueur LaTeX d’une formule que l’on peut garder d’un seul tenant

const classes = (n) => n?.properties?.className ?? [];
const estFormule = (n) => n?.type === 'element' && classes(n).includes('katex');
const texte = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(texte).join(''));
const chercher = (n, test) => (test(n) ? n : (n.children ?? []).reduce((r, c) => r ?? chercher(c, test), null));
const colle = (children) => ({ type: 'element', tagName: 'span', properties: { className: ['colle'] }, children });

export default function rehypePonctuation() {
  const visiter = (parent) => {
    const e = parent.children;
    if (!e) return;
    for (let i = 0; i < e.length; i += 1) {
      if (!estFormule(e[i])) { visiter(e[i]); continue; }
      const formule = e[i];
      const tex = texte(chercher(formule, (n) => n.tagName === 'annotation') ?? { type: 'text', value: '' });
      const html = chercher(formule, (n) => classes(n).includes('katex-html'));
      const bases = (html?.children ?? []).filter((n) => classes(n).includes('base'));
      const courte = bases.length <= 1 || tex.length <= COURTE;
      const suite = e[i + 1]?.type === 'text' ? e[i + 1] : null;
      const debut = e[i - 1]?.type === 'text' ? e[i - 1] : null;
      const apres = suite?.value.match(courte && /[\d}]$/.test(tex.trim()) ? APRES : APRES_SANS_UNITE)?.[0].trimEnd() ?? '';
      const avant = courte ? debut?.value.match(AVANT)?.[0] ?? '' : '';
      if (!apres && !avant) continue;
      if (apres) suite.value = suite.value.slice(apres.length);
      if (avant) debut.value = debut.value.slice(0, -avant.length);
      if (courte) {
        e[i] = colle([...(avant ? [{ type: 'text', value: avant }] : []), formule, ...(apres ? [{ type: 'text', value: apres }] : [])]);
      } else {
        const fin = html.children.pop();
        html.children.push(colle([fin, { type: 'element', tagName: 'span', properties: { className: ['colle-ponct'] }, children: [{ type: 'text', value: apres }] }]));
      }
    }
  };
  return visiter;
}
