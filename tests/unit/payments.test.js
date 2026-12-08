// Passerelle de paiement : notifications en double, en retard ou dans le désordre,
// échecs, abandons, remboursements partiels et totaux (cas de test du cahier des charges).
import { describe, expect, it } from 'vitest';
import { applyNotification, createPayment, isPaid, netAmount } from '@/modules/payments';

const pay = () => createPayment({ id: 'pay_1', reference: 'cmd_42', amount: 2000 });
const n = (id, type, amount = 2000) => ({ id, type, amount, at: '2026-10-05T10:00:00Z' });

/** Applique une suite de notifications et garde la trace des événements publiés. */
function run(notifications, payment = pay()) {
  const events = [];
  const results = [];
  for (const note of notifications) {
    const r = applyNotification(payment, note);
    payment = r.payment;
    events.push(...r.events);
    results.push(r);
  }
  return { payment, events, results };
}

describe('Création', () => {
  it('un paiement commence en attente, en francs CFA entiers', () => {
    expect(pay()).toMatchObject({ state: 'en-attente', amount: 2000, currency: 'XOF', paid: 0, refunded: 0 });
    expect(() => createPayment({ id: 'p', reference: 'c', amount: 0 })).toThrow();
    expect(() => createPayment({ id: 'p', reference: 'c', amount: 99.5 })).toThrow();
    expect(() => createPayment({ id: 'p', reference: 'c', amount: 100, currency: 'EUR' })).toThrow();
    expect(() => createPayment({ id: 'p', amount: 100 })).toThrow();
  });
});

describe('Notifications du prestataire', () => {
  it('paiement réussi : un seul événement de succès', () => {
    const { payment, events } = run([n('evt_1', 'succeeded')]);
    expect(payment.state).toBe('reussi');
    expect(isPaid(payment)).toBe(true);
    expect(events).toEqual(['payments.payment-succeeded']);
  });

  it('la même notification reçue deux fois ne crédite qu’une fois', () => {
    const { payment, events, results } = run([n('evt_1', 'succeeded'), n('evt_1', 'succeeded')]);
    expect(events).toEqual(['payments.payment-succeeded']);
    expect(results[1]).toMatchObject({ changed: false, reason: 'doublon' });
    expect(payment.paid).toBe(2000);
  });

  it('un succès renvoyé sous un autre identifiant ne crédite pas deux fois', () => {
    const { events, results } = run([n('evt_1', 'succeeded'), n('evt_2', 'succeeded')]);
    expect(events).toEqual(['payments.payment-succeeded']);
    expect(results[1].reason).toBe('deja-reussi');
  });

  it('un échec arrivé en retard n’annule pas un paiement réussi', () => {
    const { payment, events, results } = run([n('evt_1', 'succeeded'), n('evt_2', 'failed')]);
    expect(payment.state).toBe('reussi');
    expect(results[1].reason).toBe('tardive');
    expect(events).toEqual(['payments.payment-succeeded']);
  });

  it('un succès arrivé après un échec est accepté et signalé pour le rapprochement', () => {
    const { payment, events } = run([n('evt_1', 'failed'), n('evt_2', 'succeeded')]);
    expect(payment).toMatchObject({ state: 'reussi', lateSuccess: true });
    expect(events).toEqual(['payments.payment-failed', 'payments.payment-succeeded']);
  });

  it('paiement abandonné : il expire sans rien créditer', () => {
    const { payment, events } = run([n('evt_1', 'expired')]);
    expect(payment.state).toBe('expire');
    expect(isPaid(payment)).toBe(false);
    expect(netAmount(payment)).toBe(0);
    expect(events).toEqual(['payments.payment-expired']);
  });

  it('un montant inattendu n’est jamais crédité : c’est une anomalie à vérifier', () => {
    const { payment, events } = run([n('evt_1', 'succeeded', 200)]);
    expect(payment.state).toBe('en-attente');
    expect(payment.anomalies).toEqual([{ id: 'evt_1', type: 'succeeded', amount: 200, reason: 'montant-incorrect' }]);
    expect(events).toEqual(['payments.anomaly-detected']);
  });

  it('un type de notification inconnu devient une anomalie', () => {
    const { payment } = run([n('evt_1', 'chargeback')]);
    expect(payment.anomalies[0].reason).toBe('type-inconnu');
  });
});

describe('Remboursements', () => {
  it('remboursement partiel, puis total', () => {
    const { payment, events } = run([n('evt_1', 'succeeded'), n('ref_1', 'refunded', 500), n('ref_2', 'refunded', 1500)]);
    expect(payment).toMatchObject({ state: 'rembourse', refunded: 2000 });
    expect(netAmount(payment)).toBe(0);
    expect(events).toEqual(['payments.payment-succeeded', 'payments.payment-refunded', 'payments.payment-refunded']);
  });

  it('un remboursement partiel laisse le reste acquis', () => {
    const { payment } = run([n('evt_1', 'succeeded'), n('ref_1', 'refunded', 500)]);
    expect(payment.state).toBe('rembourse-partiellement');
    expect(netAmount(payment)).toBe(1500);
  });

  it('rembourser plus que le montant payé est refusé', () => {
    const { payment, results } = run([n('evt_1', 'succeeded'), n('ref_1', 'refunded', 1500), n('ref_2', 'refunded', 600)]);
    expect(results[2].reason).toBe('remboursement-excessif');
    expect(payment).toMatchObject({ state: 'rembourse-partiellement', refunded: 1500 });
  });

  it('un remboursement reçu avant le succès est à rejouer, puis s’applique', () => {
    const early = run([n('ref_1', 'refunded', 2000)]);
    expect(early.results[0]).toMatchObject({ changed: false, reason: 'a-rejouer' });
    expect(early.payment.processed).toEqual([]);
    const { payment } = run([n('evt_1', 'succeeded'), n('ref_1', 'refunded', 2000)], early.payment);
    expect(payment.state).toBe('rembourse');
  });

  it('les fonctions ne modifient jamais le paiement reçu', () => {
    const p = pay();
    const copy = structuredClone(p);
    applyNotification(p, n('evt_1', 'succeeded'));
    expect(p).toEqual(copy);
  });
});
