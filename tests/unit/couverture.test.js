// Matrice de couverture du programme (docs/curriculum/coverage-matrix.md).
// Le fichier est généré à partir du catalogue des chapitres ; ce test échoue s'il n'est
// plus à jour. Pour le régénérer :
//   UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STATUTS_CHAPITRE, STATUT_IDS } from '@/modules/content';
import { CLASSES_BIBLIO, MATIERES_V2, chapitresDe, couvertureDe, programmeDe } from '@/modules/courses';
import { SOURCES } from '@/modules/academic';
import { CONTENUS } from '@/contenus';

const FICHIER = path.resolve(process.cwd(), 'docs/curriculum/coverage-matrix.md');
const court = Object.fromEntries(STATUTS_CHAPITRE.map((s) => [s.id, s.court]));
const PLURIEL = {
  not_started: ['à venir', 'à venir'],
  content_draft: ['brouillon', 'brouillons'],
  interactive_draft: ['brouillon interactif', 'brouillons interactifs'],
  scientific_review: ['relu en sciences', 'relus en sciences'],
  pedagogical_review: ['relu en pédagogie', 'relus en pédagogie'],
  ready_for_testing: ['prêt pour un test', 'prêts pour un test'],
  tested: ['testé', 'testés'],
  published: ['publié', 'publiés'],
};
const compte = (s, n) => `${n} ${PLURIEL[s][n > 1 ? 1 : 0]}`;

function cellule(classeId, matiereId) {
  const { total, parStatut } = couvertureDe(classeId, matiereId);
  if (!total) return 'non enseignée';
  const parts = STATUT_IDS.filter((s) => parStatut[s]).map((s) => compte(s, parStatut[s]));
  return `${total} : ${parts.join(', ')}`;
}

function matriceCouverture() {
  const lignes = [
    '# Matrice de couverture du programme',
    '',
    'Fichier généré par `tests/unit/couverture.test.js` à partir du catalogue des chapitres',
    '(`src/modules/courses/chapitres.js`, fiches dans `src/modules/courses/fiches/`, contenus',
    'dans `src/contenus/`). Ne pas le modifier à la main : changer les fiches, puis lancer',
    '`UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`.',
    '',
    'Statuts : ' + STATUTS_CHAPITRE.map((s) => `\`${s.id}\` (${s.label.charAt(0).toLowerCase()}${s.label.slice(1)})`).join(', ') + '.',
    'Aucun chapitre ne peut dépasser « brouillon interactif » sans relecture humaine',
    'enregistrée (qui, qualité, date) : voir `docs/curriculum/validation-log.md`.',
    '',
    '## Vue d’ensemble',
    '',
    '| Classe | ' + MATIERES_V2.map((m) => m.label).join(' | ') + ' |',
    '|---|' + MATIERES_V2.map(() => '---').join('|') + '|',
  ];
  for (const c of CLASSES_BIBLIO) {
    lignes.push(`| ${c.label} | ${MATIERES_V2.map((m) => cellule(c.id, m.id)).join(' | ')} |`);
  }
  const totaux = Object.fromEntries(STATUT_IDS.map((s) => [s, 0]));
  let total = 0;
  const vus = new Set();
  for (const c of CLASSES_BIBLIO) {
    for (const m of MATIERES_V2) {
      const p = programmeDe(c.id, m.id);
      if (!p || vus.has(p.id)) continue;
      vus.add(p.id);
      const cv = couvertureDe(c.id, m.id);
      total += cv.total;
      for (const s of STATUT_IDS) totaux[s] += cv.parStatut[s];
    }
  }
  lignes.push(
    '',
    `Programmes distincts : ${vus.size}. Chapitres : ${total}, dont ${STATUT_IDS.filter((s) => totaux[s])
      .map((s) => compte(s, totaux[s]))
      .join(', ')}.`,
    'Les classes qui partagent un programme (séries non encore séparées) comptent ce programme une seule fois.',
    '« Non enseignée » : le référentiel n’a pas de programme de cette matière pour cette classe (sciences physiques',
    'de la 4e à la Terminale selon le programme d’août 2008, à confirmer par un enseignant).',
    '',
    '## Détail par programme',
  );

  const detailles = new Set();
  for (const c of CLASSES_BIBLIO) {
    for (const m of MATIERES_V2) {
      const p = programmeDe(c.id, m.id);
      if (!p || detailles.has(p.id)) continue;
      detailles.add(p.id);
      const classes = CLASSES_BIBLIO.filter((k) => programmeDe(k.id, m.id)?.id === p.id).map((k) => k.label);
      const source = SOURCES[p.source];
      lignes.push(
        '',
        `### ${m.label}, ${classes.join(' et ')} (\`${p.id}\`)`,
        '',
        `Source : ${source ? source.title : p.source}. Confiance : ${p.confidence === 'officiel' ? 'officiel' : 'à vérifier'}.`,
        '',
        '| Code | Chapitre | Statut | Page V2 | Ancien cours | Simulations | TP |',
        '|---|---|---|---|---|---|---|',
      );
      for (const partie of chapitresDe(c.id, m.id)) {
        for (const ch of partie.chapitres) {
          const f = ch.fiche;
          lignes.push(
            `| ${ch.code} | ${ch.title} | ${court[f.statut]} | ${f.contenu ? 'oui' : 'non'} | ${f.ancienCours ? 'oui' : 'non'} | ${f.simulations.length || '-'} | ${f.tp ? 'oui' : '-'} |`,
          );
        }
      }
    }
  }
  lignes.push('');
  return lignes.join('\n');
}

describe('Matrice de couverture', () => {
  it('docs/curriculum/coverage-matrix.md est à jour', () => {
    const attendu = matriceCouverture();
    if (process.env.UPDATE_COVERAGE) fs.writeFileSync(FICHIER, attendu);
    const actuel = fs.existsSync(FICHIER) ? fs.readFileSync(FICHIER, 'utf8') : '';
    expect(actuel, 'Régénérer avec UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js').toBe(attendu);
  });

  it('chaque page V2 appartient à un programme d’une classe de la bibliothèque', () => {
    for (const ref of Object.keys(CONTENUS)) {
      const [programmeId] = ref.split(':');
      const classe = CLASSES_BIBLIO.find((c) => MATIERES_V2.some((m) => programmeDe(c.id, m.id)?.id === programmeId));
      expect(classe, ref).toBeTruthy();
    }
  });
});
