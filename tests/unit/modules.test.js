// Règles métier des modules (docs/ARCHITECTURE.md), hors paiements (payments.test.js).
import { describe, expect, it } from 'vitest';
import { courses as CATALOGUE } from '@/app/courses/courseData';
import { simulationsCurriculum } from '@/app/simulations/curriculum';
import { LEVELS, PROGRAMMES, findItem, programmeById } from '@/modules/academic';
import { aggregate } from '@/modules/analytics';
import { periodEnd, subscriptionState } from '@/modules/billing';
import { classroomName } from '@/modules/classrooms';
import { editorialProblems } from '@/modules/content';
import { COURSE_PROGRAMMES, COURSE_STATUSES, coursesOfProgramme } from '@/modules/courses';
import { CONSENT_PURPOSES, consentGiver, isAllowed, nextConsentState } from '@/modules/guardians';
import { PERMISSIONS, ROLES, can } from '@/modules/identity';
import { levelsOffered } from '@/modules/institutions';
import { invoiceNumber, invoiceTotals } from '@/modules/invoices';
import { INVESTIGATIONS } from '@/modules/lab';
import { assignSeat, releaseSeat, seatsLeft } from '@/modules/licenses';
import { channelsFor, deliveryTime } from '@/modules/notifications';
import { AUDITED_ACTIONS, auditEntry, maskPhone } from '@/modules/security';
import { createEventBus, formatXOF } from '@/modules/shared';
import { LEVEL_KEYS } from '@/modules/simulations';
import { acknowledge, enqueue, markAttempt, nextBatch, retryDelayMs } from '@/modules/sync';
import { profileProblems } from '@/modules/users';

const PC_SUBJECT = { pc: 'pc', svt: 'svt', ma: 'maths' };

describe('shared : événements et francs CFA', () => {
  it('le bus livre un événement à chaque abonné, même si l’un d’eux échoue', () => {
    const bus = createEventBus();
    const seen = [];
    bus.subscribe('payments.payment-succeeded', (p) => seen.push(p.id));
    bus.subscribe('payments.payment-succeeded', () => { throw new Error('panne'); });
    const off = bus.subscribe('payments.payment-succeeded', (p) => seen.push(`b${p.id}`));
    expect(bus.publish('payments.payment-succeeded', { id: 1 })).toMatchObject({ delivered: 2 });
    off();
    const r = bus.publish('payments.payment-succeeded', { id: 2 });
    expect(r.delivered).toBe(1);
    expect(r.errors).toHaveLength(1);
    expect(seen).toEqual([1, 'b1', 2]);
    expect(() => bus.publish('PaymentSucceeded', {})).toThrow();
  });

  it('les montants s’affichent à la française', () => {
    expect(formatXOF(1500)).toMatch(/^1\s500 FCFA$/);
    expect(formatXOF(-25000)).toMatch(/^-25\s000 FCFA$/);
    expect(() => formatXOF(10.5)).toThrow();
  });
});

describe('identity : rôles et permissions', () => {
  it('publier un contenu exige un administrateur ; un relecteur peut retirer un contenu erroné', () => {
    expect(can('admin', 'contenu.publier')).toBe(true);
    expect(can(['editeur', 'relecteur'], 'contenu.publier')).toBe(false);
    expect(can('relecteur', 'contenu.retirer')).toBe(true);
    expect(can('eleve', 'classe.voir-resultats')).toBe(false);
    expect(() => can('admin', 'tout.faire')).toThrow();
  });

  it('chaque permission ne cite que des rôles connus', () => {
    for (const roles of Object.values(PERMISSIONS)) for (const r of roles) expect(ROLES[r], r).toBeTruthy();
  });
});

describe('users : profil minimal', () => {
  it('un profil valide ne demande que le prénom, la classe et la série couverte', () => {
    expect(profileProblems({ prenom: 'Awa', level: 'Tle', series: 'S2', isAdult: false })).toEqual([]);
    expect(profileProblems({ prenom: 'Moussa', level: '4e' })).toEqual([]);
  });

  it('refuse les séries non couvertes et les données non prévues', () => {
    expect(profileProblems({ prenom: 'Awa', level: 'Tle', series: 'L2' })[0]).toMatch(/S1 ou S2/);
    expect(profileProblems({ prenom: 'Awa', level: '4e', series: 'S' })[0]).toMatch(/collège/);
    expect(profileProblems({ prenom: 'Awa', level: '3e', telephone: '771234567' })).toEqual(['Donnée non prévue dans un profil : telephone.']);
    expect(profileProblems({ level: '3e' })).toEqual(['Le prénom est obligatoire.']);
  });
});

describe('guardians : consentement parental', () => {
  it('suit le cycle demande → accord → retrait, et refuse les sauts', () => {
    let s = nextConsentState('aucun', 'demander');
    s = nextConsentState(s, 'accorder');
    expect(s).toBe('accorde');
    expect(nextConsentState(s, 'retirer')).toBe('retire');
    expect(nextConsentState('expire', 'demander')).toBe('demande');
    expect(() => nextConsentState('aucun', 'accorder')).toThrow();
    expect(() => nextConsentState('refuse', 'accorder')).toThrow();
  });

  it('le parent consent pour un mineur, l’élève majeur pour lui-même', () => {
    expect(consentGiver({ isAdult: false })).toBe('parent');
    expect(consentGiver({})).toBe('parent');
    expect(consentGiver({ isAdult: true })).toBe('eleve');
  });

  it('seul un consentement accordé autorise, finalité par finalité', () => {
    const consents = { compte: 'accorde', 'partage-enseignant': 'retire' };
    expect(isAllowed(consents, 'compte')).toBe(true);
    expect(isAllowed(consents, 'partage-enseignant')).toBe(false);
    expect(isAllowed(consents, 'communications')).toBe(false);
    expect(() => isAllowed(consents, 'publicite')).toThrow();
    expect(Object.keys(CONSENT_PURPOSES)).toEqual(['compte', 'partage-enseignant', 'communications']);
  });
});

describe('institutions et classrooms', () => {
  it('un CEM accueille le collège, un lycée le lycée', () => {
    expect(levelsOffered('cem')).toEqual(['6e', '5e', '4e', '3e']);
    expect(levelsOffered('lycee')).toEqual(['2nde', '1ère', 'Tle']);
    expect(levelsOffered('college-lycee')).toEqual(LEVELS);
    expect(levelsOffered('universite')).toEqual([]);
  });

  it('une classe porte un niveau, une série couverte au lycée et un groupe', () => {
    expect(classroomName({ level: '4e', group: 'B' })).toBe('4e B');
    expect(classroomName({ level: 'Tle', series: 'S2', group: 'A' })).toBe('Tle S2 A');
    expect(classroomName({ level: '2nde', series: 'S' })).toBe('2nde S');
    expect(() => classroomName({ level: 'Tle', series: 'L2' })).toThrow();
    expect(() => classroomName({ level: 'Tle' })).toThrow();
  });
});

describe('courses, simulations et lab : rattachement aux programmes', () => {
  it('chaque cours du catalogue est rattaché à des programmes qui existent', () => {
    for (const c of CATALOGUE) {
      const entry = COURSE_PROGRAMMES[c.id];
      expect(entry, c.id).toBeTruthy();
      expect(COURSE_STATUSES[entry.status], c.id).toBeTruthy();
      for (const id of entry.programmes) expect(programmeById(id), `${c.id} → ${id}`).not.toBeNull();
    }
    expect(Object.keys(COURSE_PROGRAMMES).sort()).toEqual(CATALOGUE.map((c) => c.id).sort());
  });

  it('chaque programme, de la 6e à la Terminale, a au moins un cours', () => {
    for (const p of PROGRAMMES) expect(coursesOfProgramme(p.id).length, p.id).toBeGreaterThan(0);
  });

  it('les cours de Terminale à scinder par série sont signalés', () => {
    expect(COURSE_PROGRAMMES['math-ts'].status).toBe('a-restructurer');
    expect(COURSE_PROGRAMMES['svt-ts'].status).toBe('a-restructurer');
  });

  it('chaque clé de niveau du catalogue des simulations correspond à un niveau du programme', () => {
    const keys = Object.values(simulationsCurriculum).flatMap((cycle) => Object.keys(cycle.levels || {}));
    expect(keys.length).toBeGreaterThan(0);
    for (const k of keys) expect(LEVELS, k).toContain(LEVEL_KEYS[k]);
  });

  it('chaque investigation du labo cite des chapitres du programme de ses classes et de sa matière', () => {
    for (const def of INVESTIGATIONS) {
      expect(def.refs?.length, def.id).toBeGreaterThan(0);
      for (const ref of def.refs) {
        const found = findItem(ref);
        expect(found, `${def.id} → ${ref}`).not.toBeNull();
        expect(def.levels, `${def.id} → ${ref}`).toContain(found.programme.level);
        expect(found.programme.subject, `${def.id} → ${ref}`).toBe(PC_SUBJECT[def.subj]);
      }
    }
  });
});

describe('content : circuit éditorial', () => {
  it('toutes les investigations passent les contrôles éditoriaux', () => {
    for (const def of INVESTIGATIONS) expect(editorialProblems(def), def.id).toEqual([]);
  });

  it('signale une version mal formée, un retrait sans explication et un historique en avance', () => {
    expect(editorialProblems({ version: 'v2' })).toContain('version absente ou mal formée');
    expect(editorialProblems({ version: '1.0', status: 'retiree' })).toContain('retrait sans explication (statusNote)');
    expect(editorialProblems({ version: '1.0', changelog: [{ version: '1.2' }] })[0]).toMatch(/en avance/);
  });
});

describe('billing : périodes calées sur l’année scolaire', () => {
  it('un mois plus tard, sans déborder sur le mois suivant', () => {
    expect(periodEnd('2027-01-31T10:00:00Z', 'mois').toISOString()).toBe('2027-02-28T10:00:00.000Z');
    expect(periodEnd('2026-12-15T00:00:00Z', 'mois').toISOString()).toBe('2027-01-15T00:00:00.000Z');
  });

  it('l’abonnement annuel finit avec l’année scolaire, le 31 juillet au soir', () => {
    expect(periodEnd('2026-10-05T08:00:00Z', 'annee-scolaire').toISOString()).toBe('2027-08-01T00:00:00.000Z');
    expect(periodEnd('2027-03-01T08:00:00Z', 'annee-scolaire').toISOString()).toBe('2027-08-01T00:00:00.000Z');
    expect(periodEnd('2027-08-20T08:00:00Z', 'annee-scolaire').toISOString()).toBe('2028-08-01T00:00:00.000Z');
  });

  it('un abonnement n’est actif qu’une fois payé, et jusqu’à la fin de sa période', () => {
    const sub = { paidAt: '2026-10-05T08:00:00Z', endsAt: '2027-08-01T00:00:00Z' };
    expect(subscriptionState({}, '2026-10-05')).toBe('en-attente');
    expect(subscriptionState(sub, '2027-07-31T23:59:59Z')).toBe('active');
    expect(subscriptionState(sub, '2027-08-01T00:00:00Z')).toBe('expiree');
    expect(subscriptionState({ ...sub, cancelledAt: '2027-01-10' }, '2027-03-01')).toBe('active');
    expect(subscriptionState({ ...sub, cancelledAt: '2027-01-10' }, '2027-09-01')).toBe('annulee');
  });
});

describe('licenses : places d’un établissement', () => {
  const license = { id: 'lic', institutionId: 'lycee-1', schoolYear: '2026-2027', seats: 2, assigned: [] };
  const now = new Date('2026-11-02T09:00:00Z');

  it('attribue les places dans la limite, sans doublon', () => {
    let r = assignSeat(license, 'e1', now);
    r = assignSeat(r.license, 'e1', now);
    expect(r).toMatchObject({ ok: true, reason: 'deja-attribuee' });
    r = assignSeat(r.license, 'e2', now);
    expect(seatsLeft(r.license)).toBe(0);
    expect(assignSeat(r.license, 'e3', now)).toMatchObject({ ok: false, reason: 'plus-de-place' });
    r = releaseSeat(r.license, 'e1');
    expect(assignSeat(r.license, 'e3', now).ok).toBe(true);
  });

  it('une licence ne vaut que pour son année scolaire', () => {
    expect(assignSeat(license, 'e1', new Date('2027-08-02T09:00:00Z'))).toMatchObject({ ok: false, reason: 'licence-expiree' });
  });
});

describe('invoices : numérotation et totaux', () => {
  it('numérote factures et avoirs en continu', () => {
    expect(invoiceNumber('facture', 2026, 42)).toBe('FA-2026-000042');
    expect(invoiceNumber('avoir', 2027, 3)).toBe('AV-2027-000003');
    expect(() => invoiceNumber('devis', 2026, 1)).toThrow();
    expect(() => invoiceNumber('facture', 2026, 0)).toThrow();
  });

  it('calcule les totaux en francs entiers, TVA arrondie sur le total', () => {
    const lines = [{ label: 'Abonnement annuel', quantity: 1, unitPrice: 10000 }, { label: 'Cahier', quantity: 3, unitPrice: 333 }];
    expect(invoiceTotals(lines, 0.18)).toEqual({ ht: 10999, vat: 1980, ttc: 12979 });
    expect(invoiceTotals(lines, 0)).toEqual({ ht: 10999, vat: 0, ttc: 10999 });
    expect(() => invoiceTotals([{ quantity: 1, unitPrice: 10.5 }], 0.18)).toThrow();
    expect(() => invoiceTotals(lines, 18)).toThrow();
  });
});

describe('sync : file des changements hors connexion', () => {
  it('garde l’ordre, ignore un changement déjà en file et retire ce qui est confirmé', () => {
    let q = [];
    q = enqueue(q, { id: 'c1', collection: 'cahier', op: 'put' });
    q = enqueue(q, { id: 'c2', collection: 'cahier', op: 'put' });
    q = enqueue(q, { id: 'c1', collection: 'cahier', op: 'put' });
    expect(q.map((c) => c.id)).toEqual(['c1', 'c2']);
    expect(nextBatch(q, 1).map((c) => c.id)).toEqual(['c1']);
    q = markAttempt(q, ['c1']);
    expect(q[0].attempts).toBe(1);
    expect(acknowledge(q, ['c1']).map((c) => c.id)).toEqual(['c2']);
    expect(() => enqueue(q, { id: 'c3' })).toThrow();
  });

  it('espace les nouvelles tentatives, jusqu’à 10 minutes', () => {
    expect([1, 2, 3].map(retryDelayMs)).toEqual([5000, 10000, 20000]);
    expect(retryDelayMs(20)).toBe(600000);
  });
});

describe('notifications : canaux et heures', () => {
  it('les messages essentiels passent toujours, les autres suivent les préférences', () => {
    expect(channelsFor('consentement', ['sms', 'whatsapp'])).toEqual(['sms', 'whatsapp', 'email']);
    expect(channelsFor('rappel', ['whatsapp'])).toEqual(['in-app', 'push']);
    expect(() => channelsFor('publicite')).toThrow();
  });

  it('rien hors de l’application entre 21 h et 7 h : le message attend le matin', () => {
    expect(deliveryTime('2026-11-02T22:30:00Z', 'sms').toISOString()).toBe('2026-11-03T07:00:00.000Z');
    expect(deliveryTime('2026-11-02T05:10:00Z', 'whatsapp').toISOString()).toBe('2026-11-02T07:00:00.000Z');
    expect(deliveryTime('2026-11-02T14:00:00Z', 'sms').toISOString()).toBe('2026-11-02T14:00:00.000Z');
    expect(deliveryTime('2026-11-02T23:00:00Z', 'in-app').toISOString()).toBe('2026-11-02T23:00:00.000Z');
  });
});

describe('analytics : pas de groupe assez petit pour reconnaître un élève', () => {
  it('masque les groupes de moins de 5 élèves', () => {
    const rows = [
      ...['a', 'b', 'c', 'd', 'e'].map((s, i) => ({ student: s, key: 'Tle S2 A', value: 10 + i })),
      { student: 'f', key: 'Tle S1 A', value: 18 },
      { student: 'g', key: 'Tle S1 A', value: 12 },
    ];
    expect(aggregate(rows)).toEqual({ groups: [{ key: 'Tle S2 A', students: 5, mean: 12 }], hidden: 1 });
  });
});

describe('security : journal d’audit', () => {
  it('une entrée nomme l’auteur, l’action et la cible, et elle est figée', () => {
    const e = auditEntry({ actor: 'u1', action: 'contenu.retire', target: 'investigation:pendule', details: { version: '1.1' } });
    expect(Object.isFrozen(e)).toBe(true);
    expect(() => { e.details.version = '9'; }).toThrow();
    expect(() => auditEntry({ actor: 'u1', action: 'contenu.efface', target: 'x' })).toThrow();
    expect(() => auditEntry({ action: 'contenu.retire', target: 'x' })).toThrow();
    expect(AUDITED_ACTIONS['consentement.modifie']).toBeTruthy();
  });

  it('refuse les secrets et les coordonnées dans le journal', () => {
    expect(() => auditEntry({ actor: 'u1', action: 'connexion.refusee', target: 'u2', details: { otp: '123456' } })).toThrow();
    expect(() => auditEntry({ actor: 'u1', action: 'role.attribue', target: 'u2', details: { telephone: '771234567' } })).toThrow();
  });

  it('masque les numéros de téléphone à l’affichage', () => {
    expect(maskPhone('+221 77 123 45 67')).toBe('+221 77 *** ** 67');
    expect(maskPhone('781234567')).toBe('+221 78 *** ** 67');
    expect(maskPhone('0033612345678')).toBe('***********78');
  });
});
