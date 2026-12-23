import { describe, expect, it } from 'vitest';
import { EXPERIENCES } from '../../src/lab-engine/experiences';
import { MOTEURS_AVEC_KIT, chargerKit } from '../../src/lab-engine/web/kits';

describe('kits du laboratoire', () => {
  it('chaque expérience a un kit à charger', () => {
    for (const e of Object.values(EXPERIENCES)) expect(MOTEURS_AVEC_KIT, e.id).toContain(e.moteur);
  });
  it('un moteur inconnu est refusé, sans planter', async () => {
    await expect(chargerKit('inconnu')).rejects.toThrow('kit inconnu');
  });
});
