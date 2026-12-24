import { describe, expect, it } from 'vitest';
import { ETAPES, HEURES, LONGUEURS, MASSES, SUBSTANCES, avanceeTrompe, cellulesBoite, etatEmbryon, longueur, masse, stade } from '../../src/lab-engine/models/grossesse/modele';
import { texteMasse } from '../../src/lab-engine/models/grossesse/moteur';
import { jouer } from './outils-4e';

describe('modèle de la grossesse', () => {
  it('il faut les deux gamètes', () => {
    expect(cellulesBoite('ovules', HEURES)).toBe(0);
    expect(cellulesBoite('spermatozoides', HEURES)).toBe(0);
    expect(cellulesBoite('ensemble', HEURES)).toBe(2);
  });
  it('trompe, puis utérus, puis nidation au septième jour', () => {
    expect(etatEmbryon(0)).toBe('oeuf');
    expect(etatEmbryon(5)).toBe('boule');
    expect(etatEmbryon(7)).toBe('nide');
    expect(avanceeTrompe(5)).toBe(1);
  });
  it('croissance continue', () => {
    for (let i = 1; i <= 9; i++) { expect(LONGUEURS[i]).toBeGreaterThan(LONGUEURS[i - 1]); expect(MASSES[i]).toBeGreaterThan(MASSES[i - 1]); }
    expect(longueur(9)).toBe(50);
    expect(masse(4.5)).toBe(325);
    expect(texteMasse(3300)).toBe('3,3 kg');
    expect(stade(2)).toBe('embryon');
    expect(stade(3)).toBe('fœtus');
  });
});
describe('atelier fecondation-naissance-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('fecondation-naissance-4e');
    j.voirTout();
    for (const b of ['ovules', 'spermatozoides', 'ensemble']) { j.a.boite(b); j.a.lecture(); for (let i = 0; i < 60; i++) if (j.m().marche) j.a.passer(0.25); expect(j.m().heure).toBe(HEURES); j.mesurer(); }
    expect(j.m().testees).toHaveLength(3);
    j.a.poste('voyage');
    for (let i = 0; i < 7; i++) j.a.demain();
    expect(j.r().etat).toBe('nide');
    j.mesurer();
    for (const m of [3, 6, 9]) { j.a.mois(m); j.mesurer(); }
    for (const s of SUBSTANCES) { j.a.substance(s.id); expect(j.a.repondre(s.sens === 'non' ? 'bebe' : 'non')).toBe(false); expect(j.a.repondre(s.sens)).toBe(true); }
    j.mesurer();
    j.a.etape('tete');
    expect(j.m().faites).toBe(0);
    for (const e of ETAPES) { j.a.etape(e.id); for (let i = 0; i < 20; i++) j.a.passer(0.25); }
    expect(j.m().naissance).toBe(4);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    const k = j.defi('mille');
    j.a.mois(7); j.mesurer();
    expect(k()).toMatchObject({ ok: true });
    const d = j.defi('dangers');
    for (const s of ['alcool', 'tabac']) { j.a.substance(s); j.a.repondre('bebe'); }
    j.mesurer();
    expect(d()).toMatchObject({ ok: true });
    for (const p of ['rencontre', 'voyage', 'croissance', 'echanges', 'naissance']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});
