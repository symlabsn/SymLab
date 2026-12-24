import { describe, expect, it } from 'vitest';
import { COUPES, FAITS, FALAISES, INSTANTS, N_ATOMES, ageJuste, bienPlace, chronologieDepart, contredite, estimer, juste, mesurerPart, partDe, ranger, relier, restants, tic, tourner, verifier, type Coupe, type Echantillon, type Fait } from '@/lab-engine/models/chronologie/modele';
import { BLOC, FORMES, cotes, hautBloc, profilCouche } from '@/lab-engine/web/chronologie/noms';
import { jouer } from './outils-4e';

const ordre = (c: Coupe) => COUPES[c].evenements.map((e) => e.id);
describe('chronologie en géologie (SVT 3e, L15)', () => {
  it('chaque coupe n’a qu’un seul ordre possible', () => {
    const permut = (l: string[]): string[][] => (l.length < 2 ? [l] : l.flatMap((x, i) => permut([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
    for (const c of Object.keys(COUPES) as Coupe[]) expect(permut(ordre(c)).filter((o) => !contredite(c, o))).toEqual([ordre(c)]);
  });
  it('la vérification explique la première erreur, le film attend une liste juste', () => {
    let m = chronologieDepart('coupe');
    expect(verifier(m).refus).toContain('Il manque 6');
    for (const id of ['A', 'B', 'F', 'C', 'S', 'D']) m = ranger(m, id);
    m = verifier(m);
    expect([juste(m), contredite('falaise', m.ordre)?.recent, tourner(m).refus.length > 10]).toEqual([false, 'F', true]);
    m = chronologieDepart('coupe', { coupe: 'plis' });
    for (const id of ordre('plis')) m = ranger(m, id);
    m = tourner(verifier(m));
    expect([m.film, m.marche]).toEqual([0, 'film']);
    for (let i = 0; i < 100 && m.marche; i++) m = tic(m, 0.25);
    expect([m.film, m.marche]).toEqual([7, '']);
  });
  it('le bloc dessiné respecte les principes : couches empilées, sans trou, dans le cadre', () => {
    for (const c of Object.keys(COUPES) as Coupe[]) {
      const n = COUPES[c].evenements.length;
      for (const t of [n, n - 0.5, n - 1, 3.5]) for (const id of ['A', 'B', 'C', 'D']) for (const s of cotes(c, id)) for (let u = 0; u <= 1; u += 0.05) { const p = [0, 0, 0, 0, 0, 1, 0]; profilCouche(c, id, s, u, p, t); expect(p.every(Number.isFinite)).toBe(true); expect(p[1]).toBeGreaterThanOrEqual(p[3] - 1e-9); expect(p[3]).toBeGreaterThanOrEqual(-1e-9); expect(p[1]).toBeLessThan(2.4); }
      expect(hautBloc(c, 0, n)).toBeGreaterThan(FORMES[c].E + 0.3);
      expect(BLOC.x1).toBeGreaterThan(BLOC.x0);
    }
  });
  it('fossiles : trois liens justes, et la même roche ne prouve rien', () => {
    let m = chronologieDepart('fossiles');
    expect(relier(m, 'N1', 'S1').refus).toContain('Fouille');
    m = { ...m, vues: [...FALAISES.nord.couches, ...FALAISES.sud.couches].map((c) => c.id) };
    const ok = FALAISES.nord.couches.flatMap((a) => FALAISES.sud.couches.filter((b) => a.fossile === b.fossile).map((b) => `${a.id}${b.id}`));
    expect(ok).toEqual(['N1S1', 'N3S2', 'N4S3']);
    m = relier(relier(m, 'N1', 'S1'), 'N1', 'S2');
    expect(m.liens).toEqual([['N1', 'S2']]);
  });
  it('désintégration : la moitié à chaque période, à peu près, et jamais de retour', () => {
    expect(INSTANTS.length).toBe(N_ATOMES);
    for (const [x, q] of [[1, 200], [2, 100], [3, 50]]) expect(Math.abs(restants(x) - q)).toBeLessThan(6);
    for (let x = 0; x < 6; x += 0.1) expect(restants(x + 0.1)).toBeLessThanOrEqual(restants(x));
    expect(partDe('charbon')).toBeCloseTo(0.25, 6);
    for (const [e, x] of [['charbon', 2], ['os', 0.45], ['cendre', 0.07], ['zircon', 0.47]] as [Echantillon, number][]) { const m = mesurerPart(chronologieDepart('atomes', { echantillon: e })); expect(ageJuste(estimer(m, x))).toBe(true); expect(ageJuste(estimer(m, x + 0.4))).toBe(false); }
  });
  it('corde : 1 m vaut 100 millions d’années', () => {
    for (const f of Object.keys(FAITS) as Fait[]) { expect(bienPlace(f, FAITS[f].ma / 100)).toBe(true); expect(bienPlace(f, (FAITS[f].ma / 100) * 1.2 + 0.01)).toBe(false); }
  });
  it('protocole et défis', async () => {
    const j = await jouer('chronologie-3e');
    j.voirTout();
    for (const c of ['falaise', 'granite'] as Coupe[]) { j.a.coupe(c); ordre(c).forEach((id) => j.a.ranger(id)); j.a.verifier(); expect(j.r().message).toContain('Juste'); j.mesurer(); }
    j.a.poste('fossiles'); ['N1', 'N2', 'N3', 'N4', 'S1', 'S2', 'S3', 'S4'].forEach((c) => j.a.fouiller(c));
    j.a.relier('N1', 'S4'); expect(j.r().message).toContain('La même roche ne prouve rien');
    j.a.relier('N1', 'S1'); j.a.relier('N3', 'S2'); j.a.relier('N4', 'S3'); expect(j.r().message).toContain('Les trois liens'); j.mesurer();
    j.a.poste('atomes'); for (let i = 0; i < 3; i++) { j.a.periode(); j.mesurer(); }
    j.a.mesurerPart(); j.a.estimer(2); expect(j.r().message).toContain('11'); j.mesurer(); j.a.prendre('os'); j.a.mesurerPart(); j.a.estimer(0.45); j.mesurer();
    j.a.poste('corde');
    const placer = (l: Fait[]) => l.forEach((f) => { j.a.fait(f); j.a.loupe(FAITS[f].ma > 600 ? 'corde' : FAITS[f].ma > 10 ? 'metres' : 'centimetres'); j.a.avancer(FAITS[f].ma / 100); j.a.planter(); });
    placer(['terre', 'vie', 'coquilles', 'fin', 'sapiens']); j.mesurer();
    expect(j.reste()).toEqual([]);
    let d = j.defi('plis'); expect(d().ok).toBe(false); ordre('plis').forEach((id) => j.a.ranger(id)); j.a.verifier(); j.mesurer(); expect(d().ok).toBe(true);
    d = j.defi('ammonites'); j.a.mesurerPart(); j.a.estimer(0.07); j.mesurer(); expect(d().ok).toBe(true);
    d = j.defi('dix-piquets'); placer(Object.keys(FAITS) as Fait[]); expect(j.r().message).toContain('dix piquets'); j.mesurer(); expect(d().ok).toBe(true);
  });
});
