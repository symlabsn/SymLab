// Architecture modulaire (docs/ARCHITECTURE.md) : chaque domaine est un module de
// src/modules, avec un manifeste (module.js) et une API publique. Ce test fait
// respecter les frontières : on n'entre dans un module que par ses entrées
// publiques, un module ne dépend que des modules qu'il déclare, sans cycle, et
// jamais de l'interface (src/app, src/components).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EVENT_NAME, MODULE_STATUSES } from '@/modules/shared';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SRC = path.join(ROOT, 'src');
const MODULES_DIR = path.join(SRC, 'modules');

/** Les 20 domaines demandés, et le module qui porte chacun. */
const DOMAINS = {
  identity: 'Identity and Access Management',
  users: 'Users and Profiles',
  guardians: 'Guardian and Parental Consent',
  institutions: 'Institution Management',
  academic: 'Academic Management',
  classrooms: 'Classroom Management',
  courses: 'Course Management',
  lab: 'Scientific Laboratory Engine',
  simulations: 'Simulation Management',
  experiments: 'Experiment Sessions',
  assessments: 'Assessments and Evaluations',
  billing: 'Subscription and Billing',
  payments: 'Payment Gateway',
  licenses: 'License Management',
  invoices: 'Invoice Management',
  sync: 'Offline Synchronization',
  notifications: 'Notification Service',
  analytics: 'Analytics and Reporting',
  content: 'Content Management',
  security: 'Security and Audit',
};

const MANIFESTS = Object.fromEntries(
  Object.entries(import.meta.glob('../../src/modules/*/module.js', { eager: true, import: 'default' }))
    .map(([file, manifest]) => [file.split('/').at(-2), manifest]),
);
const IDS = Object.keys(MANIFESTS).sort();

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(m?jsx?)$/.test(e.name)) out.push(p);
  }
  return out;
}

const IMPORT_RE = /^\s*(?:import|export)\b[^;]*?\bfrom\s*['"]([^'"]+)['"]|^\s*import\s*['"]([^'"]+)['"]|\bimport\(\s*['"]([^'"]+)['"]\s*\)/gm;

function resolveImport(fromFile, spec) {
  let base;
  if (spec.startsWith('@/')) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(fromFile), spec);
  else return null;
  for (const c of [base, `${base}.js`, `${base}.jsx`, `${base}.mjs`, path.join(base, 'index.js'), path.join(base, 'index.jsx')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

/** Toutes les importations résolues du code source : { from, to, spec }. */
const IMPORTS = walk(SRC).flatMap((file) => {
  const text = fs.readFileSync(file, 'utf8');
  return [...text.matchAll(IMPORT_RE)]
    .map((m) => ({ from: file, spec: m[1] || m[2] || m[3] }))
    .map((imp) => ({ ...imp, to: resolveImport(imp.from, imp.spec) }))
    .filter((imp) => imp.to);
});

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const moduleOf = (file) => {
  const r = path.relative(MODULES_DIR, file).split(path.sep);
  return r[0] !== '..' && r.length > 1 ? r[0] : null;
};
const isEntry = (file) => {
  const m = moduleOf(file);
  return !!m && MANIFESTS[m].entries.includes(path.relative(path.join(MODULES_DIR, m), file).split(path.sep).join('/'));
};

describe('Les modules et leurs manifestes', () => {
  it('chacun des 20 domaines a son module, plus le noyau partagé', () => {
    expect(IDS).toEqual([...Object.keys(DOMAINS), 'shared'].sort());
    for (const [id, domain] of Object.entries(DOMAINS)) expect(MANIFESTS[id].domain, id).toBe(domain);
  });

  it('chaque manifeste est complet et cohérent', () => {
    for (const id of IDS) {
      const m = MANIFESTS[id];
      expect(m.id, id).toBe(id);
      expect(m.name.length, id).toBeGreaterThan(3);
      expect(m.summary.length, id).toBeGreaterThan(20);
      expect(MODULE_STATUSES, id).toContain(m.status);
      expect(Array.isArray(m.owns), id).toBe(true);
      expect(m.entries, id).toContain('index.js');
      for (const entry of m.entries) expect(fs.existsSync(path.join(MODULES_DIR, id, entry)), `${id}/${entry}`).toBe(true);
      for (const dep of m.dependsOn) {
        expect(IDS, `${id} dépend de ${dep}`).toContain(dep);
        expect(dep, id).not.toBe(id);
      }
    }
  });

  it('les dépendances déclarées ne forment aucun cycle', () => {
    const state = {};
    const visit = (id, trail) => {
      if (state[id] === 'fini') return;
      if (state[id] === 'en-cours') throw new Error(`Cycle : ${[...trail, id].join(' → ')}`);
      state[id] = 'en-cours';
      for (const dep of MANIFESTS[id].dependsOn) visit(dep, [...trail, id]);
      state[id] = 'fini';
    };
    for (const id of IDS) expect(() => visit(id, [])).not.toThrow();
  });

  it('chaque événement est nommé « module.fait » et chaque abonnement vise un événement publié', () => {
    for (const id of IDS) {
      for (const ev of MANIFESTS[id].publishes) {
        expect(ev, id).toMatch(EVENT_NAME);
        expect(ev.split('.')[0], ev).toBe(id);
      }
      for (const ev of MANIFESTS[id].subscribes) {
        const publisher = MANIFESTS[ev.split('.')[0]];
        expect(publisher?.publishes || [], `${id} écoute ${ev}`).toContain(ev);
        expect(ev.split('.')[0], `${id} s’écoute lui-même`).not.toBe(id);
      }
    }
  });

  it('docs/ARCHITECTURE.md présente chaque module', () => {
    const doc = fs.readFileSync(path.join(ROOT, 'docs/ARCHITECTURE.md'), 'utf8');
    for (const id of IDS) expect(doc, id).toContain(`\`${id}\``);
  });
});

describe('Les frontières entre modules', () => {
  it('l’analyse des importations voit bien le code (contrôle du test lui-même)', () => {
    expect(IMPORTS.length).toBeGreaterThan(100);
    expect(IMPORTS.some((i) => rel(i.from) === 'src/modules/experiments/report.js' && rel(i.to) === 'src/modules/lab/index.js')).toBe(true);
  });

  it('un module n’importe un autre module que s’il l’a déclaré, et par ses entrées publiques', () => {
    const violations = IMPORTS.filter((i) => {
      const a = moduleOf(i.from);
      const b = moduleOf(i.to);
      return a && b && a !== b && (!MANIFESTS[a].dependsOn.includes(b) || !isEntry(i.to));
    }).map((i) => `${rel(i.from)} → ${i.spec}`);
    expect(violations).toEqual([]);
  });

  it('les modules ne dépendent jamais de l’interface (src/app, src/components)', () => {
    const ui = [path.join(SRC, 'app'), path.join(SRC, 'components')];
    const violations = IMPORTS.filter((i) => moduleOf(i.from) && ui.some((d) => i.to.startsWith(d + path.sep)))
      .map((i) => `${rel(i.from)} → ${i.spec}`);
    expect(violations).toEqual([]);
  });

  it('l’interface n’entre dans un module que par ses entrées publiques', () => {
    const violations = IMPORTS.filter((i) => !moduleOf(i.from) && moduleOf(i.to) && !isEntry(i.to))
      .map((i) => `${rel(i.from)} → ${i.spec}`);
    expect(violations).toEqual([]);
  });
});
