// Espaces, pages réservées et menu selon la classe (lot 1 de SymLab V2).
import { describe, expect, it } from 'vitest';
import { ESPACES, PAGES_RESERVEES, ROLES, ROLES_CONNUS, espacesDu, peutOuvrir, regleDe } from '@/modules/identity';
import { NAV_PRINCIPALE, navigationPour, navTelephonePour } from '@/components/navigation';

describe('Espaces et accès', () => {
  it('les rôles connus des règles d’accès sont exactement ceux du module identity', () => {
    expect([...ROLES_CONNUS].sort()).toEqual(Object.keys(ROLES).sort());
  });

  it('chaque espace et chaque page réservée vise des rôles connus', () => {
    for (const e of ESPACES) for (const r of e.roles) expect(ROLES_CONNUS, e.id).toContain(r);
    for (const p of PAGES_RESERVEES) for (const r of p.roles) expect(ROLES_CONNUS, p.prefixe).toContain(r);
  });

  it('les pages d’apprentissage et la présentation des espaces restent publiques', () => {
    for (const chemin of ['/', '/bibliotheque', '/laboratoire', '/maths', '/programming', '/enseignant', '/parents', '/admin', '/aide']) {
      expect(regleDe(chemin), chemin).toBeNull();
      expect(peutOuvrir([], chemin), chemin).toBe(true);
    }
  });

  it('une page réservée ne s’ouvre qu’avec le bon rôle, sous-pages et paramètres compris', () => {
    expect(peutOuvrir([], '/enseignant/classes')).toBe(false);
    expect(peutOuvrir(['eleve'], '/enseignant/classes/3eB?vue=notes')).toBe(false);
    expect(peutOuvrir(['enseignant'], '/enseignant/classes/3eB')).toBe(true);
    expect(peutOuvrir(['parent'], '/parents/enfants')).toBe(true);
    expect(peutOuvrir(['enseignant'], '/admin/utilisateurs')).toBe(false);
    expect(peutOuvrir(['admin'], '/admin/utilisateurs')).toBe(true);
    // Un préfixe ne doit pas capturer une autre page qui commence pareil.
    expect(regleDe('/enseignant/classes-ouvertes')).toBeNull();
  });

  it('espacesDu donne les espaces d’un rôle et refuse un rôle inconnu', () => {
    expect(espacesDu('eleve').map((e) => e.href)).toEqual(['/espace']);
    expect(espacesDu('direction').map((e) => e.id)).toEqual(['enseignant', 'etablissement']);
    expect(() => espacesDu('pirate')).toThrow(/Rôle inconnu/);
  });
});

describe('Menu selon la classe gardée sur l’appareil', () => {
  const hrefs = (items) => items.map((i) => i.href);

  it('sans classe, tout le plan du site est visible', () => {
    expect(hrefs(navigationPour({}))).toEqual(hrefs(NAV_PRINCIPALE));
    expect(hrefs(navigationPour())).toEqual(hrefs(NAV_PRINCIPALE));
  });

  it('au collège, l’atelier Python sort du menu ; au lycée, il reste', () => {
    for (const classe of ['6e', '5e B', '4e', '3e']) expect(hrefs(navigationPour({ classe })), classe).not.toContain('/programming');
    for (const classe of ['2nde S', '1ère S1', 'Tle S2']) expect(hrefs(navigationPour({ classe })), classe).toContain('/programming');
  });

  it('la barre du téléphone garde cinq liens : Python au lycée, Mon espace au collège', () => {
    expect(hrefs(navTelephonePour({ classe: '6e' }))).toEqual(['/', '/bibliotheque', '/laboratoire', '/maths', '/espace']);
    expect(hrefs(navTelephonePour({ classe: 'Tle S1' }))).toEqual(['/', '/bibliotheque', '/laboratoire', '/maths', '/programming']);
    expect(navTelephonePour({})).toHaveLength(5);
  });
});
