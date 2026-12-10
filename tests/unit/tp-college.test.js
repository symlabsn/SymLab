// Chaque TP guidé du collège est relié à un chapitre de cours du programme (demande du 10 décembre 2026).
import { describe, expect, it } from 'vitest';
import { TP_COLLEGE, tpDuChapitre } from '../../src/app/bibliotheque/classes.js';
import { chapitreParRef, slugChapitre } from '../../src/modules/courses/chapitres.js';
import { contenuDe } from '../../src/contenus/index.js';

describe('TP guidés du collège', () => {
  it.each(TP_COLLEGE.map((t) => [t.id, t]))('%s est relié à un chapitre existant', (_, t) => {
    const trouve = chapitreParRef(t.chapitre.ref);
    expect(trouve).toBeTruthy();
    expect(trouve.classe.id).toBe(t.classe);
    expect(trouve.chapitre.code).toBe(t.chapitre.code);
    expect(trouve.chapitre.title).toBe(t.chapitre.titre);
    const page = `/bibliotheque/${trouve.classe.id}/${trouve.matiere.id}/${slugChapitre(trouve.chapitre)}`;
    // La page n'est annoncée que si le chapitre a un contenu rédigé.
    if (contenuDe(t.chapitre.ref) && trouve.chapitre.fiche.contenu) expect(t.chapitre.page).toBe(page);
    else expect(t.chapitre.page).toBeNull();
  });

  it('retrouve les TP d’un chapitre', () => {
    expect(tpDuChapitre('svt-6e:L8').map((t) => t.id)).toEqual(['germination']);
    expect(tpDuChapitre('maths-6e:A1')).toEqual([]);
  });
});
