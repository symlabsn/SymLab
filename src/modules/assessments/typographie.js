// Mise en page des textes de la banque, appliquée à l'affichage : les données restent simples à écrire.
// - espaces insécables devant « ; : ! ? % » et entre un nombre et son unité ; pas de point seul en début de ligne ;
// - formules chimiques en caractères droits ($CH_3-COOH$, $H_3O^+$), comme dans les manuels.

const ELEMENT = '(?:Na|Cl|Fe|Zn|Cu|Mn|Al|Ca|Mg|Pb|Ag|Br|[HCNOK])';
const INDICE = '(?:_\\d|_n(?![a-z])|_\\{\\d*n?(?:[+-]\\d)?(?:\\((?:g|s|l|aq)\\))?\\})';
const GROUPE = `(?:${ELEMENT}|\\((?:${ELEMENT}${INDICE}?)+\\))${INDICE}?`;
const CHARGE = '(?:\\^[+-]|\\^\\{\\d?[+-]\\})';
const MOLECULE = new RegExp(`(?<![A-Za-z\\\\_^])(${GROUPE}(?:-?${GROUPE})*${CHARGE}?)(?![A-Za-z^]|_[^{]|_\\{[^(])`, 'g');
const SIMPLES = /^(?:[HONCF]l?_2|Na|Cl|Fe|Zn|Cu|Mn|Al|Ca|Mg|Pb|Ag|Br)$/;

const estMolecule = (m) => (m.match(new RegExp(ELEMENT, 'g')) || []).length > 1 || new RegExp(`${CHARGE}$`).test(m) || SIMPLES.test(m);
// Une longue molécule peut passer à la ligne après la liaison peptidique (téléphones).
const droit = (m) => `\\mathrm{${m.replace(/-(?=[A-Z(])/g, '{-}')}}`.replace(/CO\{-\}(?=NH)/g, 'CO{-}}\\allowbreak\\mathrm{');

/** Formule entre $…$ : molécules et pH en caractères droits. Les \text{…}, \vec{…} et les noms de points restent tels quels. */
function formuleChimique(f) {
  if (/^(?:[HCNO] = \d+|H)$/.test(f)) return `\\mathrm{${f[0]}}${f.slice(1)}`;
  return f.split(/(\\(?:text|mathrm|mathcal|vec|widehat|overline|overrightarrow)\{[^{}]*\})/).map((s, i) => (i % 2 ? s : s
    .replace(MOLECULE, (m) => (estMolecule(m) ? droit(m) : m))
    .replace(/(?<![A-Za-z\\])pH(?![A-Za-z])/g, '\\mathrm{pH}')
    .replace(/(?<![A-Za-z\\])pK/g, '\\mathrm{p}K'))).join('');
}

const UNITE = '(?:[kmcdµn]?(?:m|g|s|A|V|W|J|N|L|Hz|Ω|F|H|mol)|MHz|cM|k?eV|MeV|kPa|Pa|Bq|T|h|min|ans?|jours?|ares?|ha|t|%|°C?|u\\.[av]\\.|FCFA|F|SI|dioptries?|δ)(?=$|[\\s.,;:!?)/²³⁻·])';

/** Texte hors formule : espaces insécables à la française. `apresFormule` : le texte suit une formule. */
const texteFrancais = (s, apresFormule) => (apresFormule ? s.replace(new RegExp(`^ (?=${UNITE})`), '\u00a0').replace(/^(?=[.,)])/, '\u2060') : s)
  .replace(/ (?=[;:!?%»](?:\s|$|[).,*]))/g, '\u00a0')
  .replace(/« /g, '«\u00a0')
  .replace(new RegExp(`(\\d) (?=${UNITE}|\\d{3}(?!\\d))`, 'g'), '$1\u00a0');

/** Texte Markdown prêt à afficher. `chimie` : la matière contient des formules chimiques. */
export function miseEnPage(texte, { chimie = false } = {}) {
  if (typeof texte !== 'string') return texte;
  return texte.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map((s, i, t) => {
    if (i % 2 === 0) return texteFrancais(s, i > 0 && !t[i - 1].startsWith('$$'));
    const bord = s.startsWith('$$') ? 2 : 1;
    return chimie ? s.slice(0, bord) + formuleChimique(s.slice(bord, -bord)) + s.slice(-bord) : s;
  }).join('');
}

/** Exercice dont tous les textes sont mis en page. */
export function exerciceAAfficher(ex) {
  const options = { chimie: ex.subject === 'pc' };
  const m = (s) => miseEnPage(s, options);
  return {
    ...ex, statement: m(ex.statement),
    questions: ex.questions.map((q) => ({
      ...q, text: m(q.text), solution: m(q.solution), ...(q.choix ? { choix: { ...q.choix, options: q.choix.options.map(m) } } : {}),
    })),
  };
}
