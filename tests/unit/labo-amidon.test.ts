// Modèle « amidon d'une feuille » : déamidonnage, cache, partie blanche, décoloration nécessaire.
import { describe, expect, it } from 'vitest';
import { attendre, basculerCache, basculerLampe, mettreObscurite, paillasseDepart, prelever, traiter, type EtapeTest } from '../../src/lab-engine/models/amidon/modele';
import { moteurAmidon, resoudreAmidon } from '../../src/lab-engine/models/amidon/moteur';

const testComplet = (p: ReturnType<typeof paillasseDepart>, etapes: EtapeTest[] = ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee']) => etapes.reduce(traiter, p);

describe('amidon d’une feuille éclairée', () => {
  it('protocole complet : bleu-noir seulement dans la partie verte éclairée', () => {
    let p = mettreObscurite(paillasseDepart());
    p = basculerCache(p, 'F1');
    p = attendre(basculerLampe(p), 6);
    p = testComplet(prelever(p, 'F1'));
    const z = resoudreAmidon(p).couleurs.F1;
    expect(z).toEqual({ 'verte-eclairee': 'bleu-noir', 'verte-cachee': 'brun-jaune', blanche: 'brun-jaune' });
    const obs = moteurAmidon.mesurer(p, resoudreAmidon(p));
    expect(obs).toMatchObject({ feuille: 'F1', obscuritePrealable: true, cache: true, heuresLumiere: 6, lisible: true });
  });

  it('sans obscurité préalable, la partie verte cachée contient encore de l’amidon', () => {
    let p = basculerCache(paillasseDepart(), 'F1');
    p = attendre(basculerLampe(p), 6);
    p = testComplet(prelever(p, 'F1'));
    expect(resoudreAmidon(p).couleurs.F1['verte-cachee']).toBe('bleu-noir');
  });

  it('moins de 4 h de lumière après l’obscurité : pas encore d’amidon décelable', () => {
    let p = mettreObscurite(paillasseDepart());
    p = attendre(basculerLampe(p), 2);
    p = testComplet(prelever(p, 'F2'));
    expect(resoudreAmidon(p).couleurs.F2['verte-eclairee']).toBe('brun-jaune');
  });

  it('lampe éteinte : le temps passe mais la feuille ne reçoit pas de lumière', () => {
    let p = mettreObscurite(paillasseDepart());
    p = attendre(p, 8);
    p = testComplet(prelever(p, 'F3'));
    expect(resoudreAmidon(p).couleurs.F3['verte-eclairee']).toBe('brun-jaune');
  });

  it('eau iodée sans décoloration : la chlorophylle masque le résultat', () => {
    let p = attendre(basculerLampe(mettreObscurite(paillasseDepart())), 6);
    p = testComplet(prelever(p, 'F1'), ['eau-iodee']);
    const r = resoudreAmidon(p);
    expect(r.couleurs.F1['verte-eclairee']).toBe('verte-masquee');
    expect(r.diagnostics.map((d) => d.code)).toContain('feuille-non-decoloree');
    expect(moteurAmidon.mesurer(p, r)?.lisible).toBe(false);
  });

  it('une feuille prélevée ne reçoit plus de lumière', () => {
    let p = basculerLampe(mettreObscurite(paillasseDepart()));
    p = prelever(p, 'F1');
    p = attendre(p, 6);
    expect(p.feuilles.find((f) => f.id === 'F1')!.heuresLumiere).toBe(0);
    expect(p.feuilles.find((f) => f.id === 'F2')!.heuresLumiere).toBe(6);
  });
});
