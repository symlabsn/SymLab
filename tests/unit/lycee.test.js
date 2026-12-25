// Chapitres du lycée : figures bien décrites, formules LaTeX lisibles et résultats recalculés.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CONTENUS } from '@/contenus';
import Texte from '@/components/chapitre/Texte';
import Figure, { DESSINS, TYPES_DIPOLE, couleur, tracer } from '@/components/chapitre/Figure';
import { MARQUE_FIGURE } from '@/components/chapitre/TexteFigures';
import { estLycee } from '@/modules/content';
import { evaluer, verifierCalculs } from './aides/latex-numerique';

const LYCEE = Object.values(CONTENUS).filter((c) => estLycee(c.ref));
const figuresDe = (c) => [
  ...Object.entries(c.figures || {}),
  ...c.exemples.map((e, i) => [`exemple ${i + 1}`, e.fig]),
  ...c.exercices.map((e, i) => [`exercice ${i + 1}`, e.fig]),
].filter(([, f]) => f);

function textes(x, acc = []) {
  if (typeof x === 'string') acc.push(x);
  else if (Array.isArray(x)) x.forEach((y) => textes(y, acc));
  else if (x && typeof x === 'object') Object.entries(x).forEach(([k, y]) => !['fig', 'figures', 'controles', 'references', 'redaction', 'ref'].includes(k) && textes(y, acc));
  return acc;
}

describe('Lecture des calculs écrits en LaTeX', () => {
  it('évalue les expressions numériques et ignore les lettres', () => {
    expect(evaluer('2 \\times 10^{-3} + \\dfrac{1}{4}')).toBeCloseTo(0.252, 12);
    expect(evaluer('\\sqrt{3^2 + 4^2} - 2\\cos 60°')).toBeCloseTo(4, 12);
    expect(evaluer('-2^2 + \\frac32')).toBeCloseTo(-2.5, 12);
    expect(evaluer('1\\,000 + 12 500')).toBe(13500);
    expect(evaluer('2\\pi \\times 0{,}5')).toBeCloseTo(Math.PI, 12);
    expect(evaluer('2x + 1')).toBeNull();
    expect(evaluer('E = 3')).toBeNull();
  });
  it('repère un résultat faux, exact ou arrondi', () => {
    expect(verifierCalculs('$I = \\dfrac{9}{120} = 0{,}075$ A').fautes).toEqual([]);
    expect(verifierCalculs('$I = \\dfrac{9}{120} = 0{,}07$ A').fautes).toHaveLength(1);
    expect(verifierCalculs('$T = 588\\sin 20° \\approx 201$ N').fautes).toEqual([]);
    expect(verifierCalculs('$T = 588\\sin 20° \\approx$ **211 N**').fautes).toHaveLength(1);
    expect(verifierCalculs('$v = \\dfrac{2\\pi}{86400} \\approx$ **$7{,}27 \\times 10^{-5}$ rad/s**').fautes).toEqual([]);
    expect(verifierCalculs('$90 \\text{ km/h} = 25 \\text{ m/s}$').fautes).toEqual([]);
  });
});

describe.each(LYCEE.map((c) => [c.ref, c]))('%s', (ref, c) => {
  it('ses formules sont lisibles', () => {
    const fautes = [];
    for (const t of [...textes(c), ...figuresDe(c).map(([, f]) => f.titre || '')]) {
      const html = renderToStaticMarkup(createElement(Texte, null, t.replace(new RegExp(MARQUE_FIGURE, 'gm'), '')));
      const visible = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
      if (/katex-error/.test(html)) fautes.push(`formule illisible : ${html.match(/katex-error" title="([^"]*)"/)?.[1]} — ${t.slice(0, 80)}`);
      if (/\$|\\[a-zA-Z]{2}|\*\*|\[\[\w+\]\]/.test(visible)) fautes.push(`formule ou marque non rendue : ${visible.match(/.{0,30}(\$|\\[a-zA-Z]{2}|\*\*|\[\[\w+\]\]).{0,40}/)?.[0]}`);
    }
    expect(fautes).toEqual([]);
  });

  it('ses calculs écrits sont justes', () => {
    expect(textes(c).flatMap((t) => verifierCalculs(t).fautes)).toEqual([]);
  });

  it('ses figures sont placées et se dessinent', () => {
    const citees = c.cours.flatMap((s) => s.texte.split(MARQUE_FIGURE).filter((_, i) => i % 2));
    expect([...citees].sort()).toEqual(Object.keys(c.figures).sort());
    for (const [nom, f] of figuresDe(c)) {
      const [xmin, xmax, ymin, ymax] = f.vue;
      expect(xmin < xmax && ymin < ymax, nom).toBe(true);
      expect(f.titre || f.desc, nom).toBeTruthy();
      const [mx, my] = [(xmax - xmin) * 0.04, (ymax - ymin) * 0.04];
      for (const [type, ...o] of f.objets || []) {
        expect(DESSINS[type], `${nom} : ${type}`).toBeTruthy();
        if (type === 'dip') expect(TYPES_DIPOLE, `${nom} : ${o[0]}`).toContain(o[0]);
        const points = { pt: [o], txt: [o], vec: [o, o.slice(2)], seg: [o, o.slice(2)], cer: [o], ell: [o], arc: [o], sect: [o], bloc: [o, [o[0] + o[2], o[1] + o[3]]], rect: [o, [o[0] + o[2], o[1] + o[3]]], dip: [o.slice(1), o.slice(3)], poly: o[0], mol: Array.isArray(o[0]) ? o[0].map((a) => a.slice(1)) : [] }[type] || [];
        for (const [x, y] of points) expect(x >= xmin - mx && x <= xmax + mx && y >= ymin - my && y <= ymax + my, `${nom} : ${type} (${x} ; ${y}) hors du cadre`).toBe(true);
        for (const x of o) if (x && typeof x === 'object' && !Array.isArray(x) && x.c) expect(couleur(x.c), `${nom} : couleur ${x.c}`).toMatch(/^#/);
      }
      for (const [g, o = {}] of f.courbes || []) expect(tracer(g, f.vue, o.de, o.a).length, `${nom} : courbe invisible`).toBeGreaterThan(0);
      const svg = renderToStaticMarkup(createElement(Figure, { fig: f }));
      expect(/NaN|undefined|Infinity|\[object/.test(svg), `${nom} : coordonnée ou étiquette fausse`).toBe(false);
    }
  });

  it('ses résultats numériques se retrouvent par le calcul', () => {
    const proche = (a, b, tol) => Math.abs(a - b) <= (tol ?? 1e-9 * Math.max(1, Math.abs(b)));
    c.exercices.forEach((e, i) => {
      if (e.reponse.type !== 'nombre') return;
      expect(typeof e.calc, `exercice ${i + 1} : calcul de contrôle absent`).toBe('function');
      const v = e.calc();
      expect(proche(v, e.reponse.valeur, e.reponse.tolerance), `exercice ${i + 1} : ${e.reponse.valeur} annoncé, ${v} calculé`).toBe(true);
    });
    // Contrôle : [nom, () => [calculé, annoncé, tolérance]] ou [nom, () => vrai ou faux].
    for (const [nom, f] of c.controles) {
      const r = f();
      if (Array.isArray(r)) expect(proche(...r), `${nom} : ${r[1]} annoncé, ${r[0]} calculé`).toBe(true);
      else expect(r, nom).toBe(true);
    }
  });
});
