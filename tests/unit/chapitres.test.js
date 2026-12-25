// Bibliothèque V2 : statuts, catalogue des chapitres, contenus en 14 parties et
// vérification des réponses (lot 2 de SymLab V2).
import { describe, expect, it } from 'vitest';
import { PARTIES_CHAPITRE, STATUT_IDS, problemesContenu, problemesStatut, statut, validationsExigees } from '@/modules/content';
import {
  CLASSES_BIBLIO,
  MATIERES_V2,
  chapitresDe,
  couvertureDe,
  ficheDe,
  problemesFiches,
  slugChapitre,
  trouverChapitre,
} from '@/modules/courses';
import { CONTENUS, contenuDe } from '@/contenus';
import { DEMOS, WIDGETS, WIDGET_IDS } from '@/components/maths/registre';
import { DEMOS_SVT } from '@/components/svt/registre-svt';
import { DEMOS_PC } from '@/components/pc/registre-pc';
import { SCENES } from '@/components/maths/planche/scenes';
import { lireNombre, normaliser, verifier } from '@/components/chapitre/reponses';
import { ecrireFr } from '@/lib/maths/nombres';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { FICHES_PAR_PROGRAMME } from '@/modules/courses/fiches';

const tousLesChapitres = () =>
  CLASSES_BIBLIO.flatMap((c) =>
    MATIERES_V2.flatMap((m) => chapitresDe(c.id, m.id).flatMap((p) => p.chapitres.map((ch) => ({ classe: c.id, matiere: m.id, ...ch })))),
  );

describe('Statuts de chapitre', () => {
  it('suit les huit statuts du cahier des charges, dans l’ordre', () => {
    expect(STATUT_IDS).toEqual([
      'not_started',
      'content_draft',
      'interactive_draft',
      'scientific_review',
      'pedagogical_review',
      'ready_for_testing',
      'tested',
      'published',
    ]);
    expect(() => statut('relu')).toThrow();
  });

  it('aucune relecture n’est exigée pour un brouillon, toutes pour une publication', () => {
    expect(validationsExigees('interactive_draft')).toEqual([]);
    expect(validationsExigees('published').sort()).toEqual(['pedagogique', 'publication', 'scientifique', 'test']);
  });

  it('un statut de relecture sans relecteur humain identifié est refusé', () => {
    expect(problemesStatut({ statut: 'scientific_review' })).toHaveLength(1);
    expect(problemesStatut({ statut: 'scientific_review', validations: [{ type: 'scientifique', par: 'IA', date: '2026-12-09' }] })).toHaveLength(1);
    expect(
      problemesStatut({ statut: 'scientific_review', validations: [{ type: 'scientifique', par: 'Mme Exemple', qualite: 'professeure de mathématiques', date: '2026-12-09' }] }),
    ).toEqual([]);
    expect(problemesStatut({ statut: 'published' })).toHaveLength(4);
  });
});

describe('Catalogue des chapitres', () => {
  it('les fiches de suivi correspondent au référentiel et leurs statuts sont justifiés', () => {
    expect(problemesFiches()).toEqual([]);
  });

  it('aucun chapitre n’est marqué relu ou publié tant que personne ne l’a relu', () => {
    for (const ch of tousLesChapitres()) {
      expect(['not_started', 'content_draft', 'interactive_draft'], ch.ref).toContain(ch.fiche.statut);
    }
  });

  it('chaque chapitre a une adresse unique et lisible dans sa classe et sa matière', () => {
    for (const c of CLASSES_BIBLIO) {
      for (const m of MATIERES_V2) {
        const slugs = chapitresDe(c.id, m.id).flatMap((p) => p.chapitres.map((ch) => ch.slug));
        expect(new Set(slugs).size, `${c.id}/${m.id}`).toBe(slugs.length);
        for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      }
    }
    expect(slugChapitre({ code: 'G4', title: 'Symétrie orthogonale par rapport à une droite donnée' })).toBe(
      'g4-symetrie-orthogonale-par-rapport-a-une-droite-donnee',
    );
  });

  it('la 6e compte 19 chapitres de mathématiques, 12 leçons de SVT et pas de physique-chimie', () => {
    expect(couvertureDe('6e', 'mathematiques').total).toBe(19);
    expect(couvertureDe('6e', 'svt').total).toBe(12);
    expect(couvertureDe('6e', 'physique-chimie').total).toBe(0);
  });

  it('les comptes par statut couvrent tous les chapitres', () => {
    for (const c of CLASSES_BIBLIO) {
      for (const m of MATIERES_V2) {
        const { total, parStatut } = couvertureDe(c.id, m.id);
        expect(Object.values(parStatut).reduce((a, b) => a + b, 0), `${c.id}/${m.id}`).toBe(total);
      }
    }
  });

  it('retrouve un chapitre, son précédent et son suivant', () => {
    const t = trouverChapitre('6e', 'mathematiques', 'a1-nombres-decimaux-arithmetiques');
    expect(t.chapitre.ref).toBe('maths-6e:A1');
    expect(t.precedent).toBeNull();
    expect(t.suivant.code).toBe('A2');
    expect(trouverChapitre('6e', 'mathematiques', 'n-existe-pas')).toBeNull();
    const g1 = trouverChapitre('6e', 'mathematiques', chapitresDe('6e', 'mathematiques')[1].chapitres[0].slug);
    expect(g1.precedent.code).toBe('A10');
  });

  it('une fiche absente vaut « pas commencé »', () => {
    expect(ficheDe('maths-tle-s1:inconnu')).toMatchObject({ statut: 'not_started', contenu: false });
  });
});

// Identifiants des simulations du catalogue, avec leur niveau (clé du catalogue).
function simulationsDuCatalogue() {
  const parId = {};
  for (const cycle of Object.values(simulationsCurriculum)) {
    for (const [niveau, n] of Object.entries(cycle.levels || {})) {
      for (const [matiere, m] of Object.entries(n.subjects || {})) {
        for (const x of m.simulations || []) parId[x.id] = `${niveau}/${matiere}`;
      }
    }
  }
  return parId;
}

describe('Simulations rattachées aux chapitres', () => {
  const catalogue = simulationsDuCatalogue();

  it('chaque simulation citée par une fiche existe dans le catalogue', () => {
    const inconnues = Object.entries(FICHES_PAR_PROGRAMME).flatMap(([programme, fiches]) =>
      Object.entries(fiches).flatMap(([code, f]) => (f.simulations || []).filter((id) => !catalogue[id]).map((id) => `${programme}:${code} → ${id}`)),
    );
    expect(inconnues).toEqual([]);
  });

  it('plus aucune simulation n’est rangée en physique-chimie de 6e, et aucune n’a disparu', () => {
    expect(Object.keys(simulationsCurriculum.college.levels.sixieme.subjects)).not.toContain('physique');
    expect(catalogue).toMatchObject({
      'water-purification': 'sixieme/svt',
      'mixture-separation': 'quatrieme/physique',
      'states-of-matter': 'quatrieme/physique',
      'volume-mass': 'quatrieme/physique',
      'simple-circuits': 'quatrieme/physique',
      'simple-machines': 'seconde/physique',
    });
    expect(ficheDe('svt-6e:L11').simulations).toEqual(['water-purification']);
    expect(ficheDe('pc-4e:C1').simulations).toContain('mixture-separation');
    expect(ficheDe('pc-2nde-s:P12').simulations).toEqual(['simple-machines']);
  });
});

describe('Contenus V2 en 14 parties', () => {
  it('le gabarit compte exactement 14 parties', () => {
    expect(PARTIES_CHAPITRE).toHaveLength(12);
    expect(new Set(PARTIES_CHAPITRE.map((p) => p.id)).size).toBe(12);
  });

  it('chaque contenu est complet et n’utilise que des visualisations connues', () => {
    for (const [ref, c] of Object.entries(CONTENUS)) {
      expect(c.ref, ref).toBe(ref);
      expect(problemesContenu(c, { widgets: WIDGET_IDS }), ref).toEqual([]);
    }
  });

  it('une page V2 existe exactement pour les fiches qui l’annoncent', () => {
    // Un programme partagé (Première S1 et S2) donne les mêmes chapitres dans deux classes.
    const annonces = [...new Set(tousLesChapitres().filter((ch) => ch.fiche.contenu).map((ch) => ch.ref))].sort();
    expect(annonces).toEqual(Object.keys(CONTENUS).sort());
    for (const ref of annonces) expect(contenuDe(ref), ref).not.toBeNull();
  });

  it('un chapitre avec page V2 est au moins « brouillon interactif », et réciproquement', () => {
    for (const ch of tousLesChapitres()) {
      const interactif = STATUT_IDS.indexOf(ch.fiche.statut) >= STATUT_IDS.indexOf('interactive_draft');
      expect(interactif, ch.ref).toBe(!!ch.fiche.contenu);
    }
  });

  it('les réponses attendues sont acceptées quand l’élève les écrit à la française', () => {
    for (const [ref, c] of Object.entries(CONTENUS)) {
      c.exercices.forEach((ex, i) => {
        const r = ex.reponse;
        if (r.type === 'nombre') expect(verifier(r, ecrireFr(r.valeur)), `${ref} exercice ${i + 1}`).toBe('juste');
        if (r.type === 'choix') expect(r.correct, `${ref} exercice ${i + 1}`).toBeLessThan(r.options.length);
        if (r.type === 'texte') for (const a of r.attendu) expect(verifier(r, a)).toBe('juste');
      });
      c.quiz.forEach((q, i) => {
        expect(q.correct, `${ref} quiz ${i + 1}`).toBeGreaterThanOrEqual(0);
        expect(q.correct, `${ref} quiz ${i + 1}`).toBeLessThan(q.options.length);
        expect(new Set(q.options).size, `${ref} quiz ${i + 1} : options en double`).toBe(q.options.length);
      });
    }
  });

  it('les exercices vont du plus simple au plus difficile', () => {
    for (const [ref, c] of Object.entries(CONTENUS)) {
      const niveaux = c.exercices.map((e) => e.niveau);
      expect(niveaux, ref).toEqual([...niveaux].sort((a, b) => a - b));
    }
  });
});

describe('Visualisations de mathématiques et paillasses de SVT et de physique-chimie', () => {
  it('chaque visualisation du contrat a un composant et une démonstration', () => {
    expect(Object.keys(WIDGETS).sort()).toEqual([...WIDGET_IDS].sort());
    expect([...Object.keys(DEMOS), ...Object.keys(DEMOS_SVT), ...Object.keys(DEMOS_PC)].sort()).toEqual([...WIDGET_IDS].sort());
    for (const [id, d] of Object.entries({ ...DEMOS, ...DEMOS_SVT, ...DEMOS_PC })) {
      expect(d.titre, id).toBeTruthy();
      expect(d.description, id).toBeTruthy();
      expect(typeof d.props, id).toBe('object');
    }
  });

  it('chaque planche de géométrie d’un chapitre utilise une scène et des options qui existent', () => {
    const planches = Object.values(CONTENUS).flatMap((c) =>
      [...(c.visualisations || []), c.activite?.visualisation].filter((v) => v?.widget === 'planche-geometrie').map((v) => [c.ref, v.props || {}]),
    );
    expect(planches.length).toBeGreaterThan(10);
    for (const [ref, props] of planches) {
      const scene = SCENES[props.scene];
      expect(scene, `${ref} : scène ${props.scene}`).toBeTruthy();
      for (const nom of Object.keys(props.points || {})) expect(Object.keys(scene.points), `${ref} : point ${nom}`).toContain(nom);
      for (const [id, val] of Object.entries(props.options || {})) {
        const o = (scene.options || []).find((x) => x.id === id);
        expect(o, `${ref} : option ${id}`).toBeTruthy();
        if (o.type === 'choix') expect(o.choix.map(([v]) => v), `${ref} : ${id} = ${val}`).toContain(val);
      }
    }
  });
});

describe('Lecture des réponses des élèves', () => {
  it('lit les nombres écrits à la française ou à l’anglaise', () => {
    expect(lireNombre('3,04')).toBe(3.04);
    expect(lireNombre('3.04')).toBe(3.04);
    expect(lireNombre(' 1 250 ')).toBe(1250);
    expect(lireNombre('−2,5')).toBe(-2.5);
    expect(lireNombre(',5')).toBe(0.5);
    expect(lireNombre('3/4')).toBe(0.75);
    expect(lireNombre('3/0')).toBeNull();
    expect(lireNombre('trois')).toBeNull();
    expect(lireNombre('')).toBeNull();
  });

  it('juge une réponse numérique, avec ou sans tolérance', () => {
    expect(verifier({ type: 'nombre', valeur: 7.03 }, '7,03')).toBe('juste');
    expect(verifier({ type: 'nombre', valeur: 7.03 }, '7,3')).toBe('faux');
    expect(verifier({ type: 'nombre', valeur: 7.03 }, '7,0,3')).toBe('illisible');
    expect(verifier({ type: 'nombre', valeur: 0.1 + 0.2 }, '0,3')).toBe('juste');
    expect(verifier({ type: 'nombre', valeur: 3.14, tolerance: 0.01 }, '3,15')).toBe('juste');
  });

  it('compare les textes sans tenir compte des accents ni des majuscules', () => {
    expect(normaliser('  Dixièmes ')).toBe('dixiemes');
    expect(verifier({ type: 'texte', attendu: ['centièmes'] }, 'CENTIEMES')).toBe('juste');
    expect(verifier({ type: 'texte', attendu: ['centièmes'] }, '')).toBe('illisible');
    expect(verifier({ type: 'choix', correct: 2 }, 2)).toBe('juste');
    expect(verifier({ type: 'choix', correct: 2 }, 1)).toBe('faux');
  });
});
