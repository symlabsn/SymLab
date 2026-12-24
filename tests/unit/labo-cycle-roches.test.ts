import { describe, expect, it } from 'vitest';
import { FLECHES, agir, attendre, chauffer, cycleDepart, familles, forcer, justes, poserCarte, presser, raper, recommencerCire, temperatureDe, tic, tourComplet, transformer, type Cycle, type Matiere, type Processus } from '@/lab-engine/models/cycle/modele';
import { jouer } from './outils-4e';

const suite = (l: Processus[], m = cycleDepart()) => l.reduce<Cycle>((x, p) => agir(x, p), m);
describe('cycle des roches (SVT 3e, L14)', () => {
  it('chaque transformation donne la bonne roche', () => {
    expect(suite(['refroidir']).matiere).toBe('granite');
    expect(suite(['jaillir']).matiere).toBe('basalte');
    expect(suite(['refroidir', 'soulever', 'eroder', 'enfouir', 'serrer']).matiere).toBe('quartzite');
    expect(suite(['jaillir', 'eroder', 'enfouir', 'serrer', 'serrer']).matiere).toBe('gneiss');
    expect(suite(['jaillir', 'serrer']).matiere).toBe('amphibolite');
  });
  it('les gestes impossibles sont expliqués et ne changent rien', () => {
    const m = suite(['refroidir']);
    for (const p of ['refroidir', 'jaillir', 'eroder', 'enfouir'] as Processus[]) { const x = agir(m, p); expect(x.refus.length).toBeGreaterThan(20); expect([x.matiere, x.lieu, x.ma]).toEqual(['granite', 'pluton', 1]); }
    expect(agir(suite(['jaillir']), 'fondre').refus).toContain('trop froid');
    expect(transformer('sable', 'mer', 'serrer').ok).toBe(false);
  });
  it('aucune impasse : toute matière peut encore se transformer et revenir au magma', () => {
    const P: Processus[] = ['refroidir', 'jaillir', 'soulever', 'eroder', 'enfouir', 'serrer', 'fondre'];
    const vus = new Set<string>(); const file: Cycle[] = [cycleDepart()]; const vers = new Map<string, string[]>();
    while (file.length) { const m = file.pop() as Cycle; const k = `${m.matiere}|${m.lieu}`; if (vus.has(k)) continue; vus.add(k); const l = P.map((p) => agir(m, p)).filter((x) => !x.refus); vers.set(k, l.map((x) => `${x.matiere}|${x.lieu}`)); file.push(...l); }
    expect(new Set([...vus].map((k) => k.split('|')[0])).size).toBe(11);
    for (const k of vus) { const q = new Set([k]); let n = 0; while (n !== q.size) { n = q.size; for (const x of [...q]) (vers.get(x) ?? []).forEach((y) => q.add(y)); } expect(q.has('magma|chambre')).toBe(true); }
  });
  it('tour complet et durées', () => {
    const m = suite(['refroidir', 'soulever', 'eroder', 'enfouir', 'serrer', 'fondre']);
    expect([m.ma, tourComplet(m), familles(m).length]).toEqual([91, true, 5]);
    expect(tourComplet(suite(['refroidir', 'serrer', 'fondre']))).toBe(false);
    expect([temperatureDe('magma', 'chambre'), temperatureDe('gneiss' as Matiere, 'racine'), temperatureDe('gres', 'sommet')]).toEqual([1000, 615, 15]);
  });
  it('cire : il faut chaleur et serrage pour faire des feuillets', () => {
    let m = presser(raper(cycleDepart('cire')));
    expect(m.forme).toBe('presse');
    expect(presser(m).refus).toContain('chaleur');
    m = attendre(chauffer(m, 45));
    expect(presser(forcer(m, 20)).refus).toContain('pas assez serrée');
    expect(presser(m).forme).toBe('feuillets');
    expect(raper(m).refus).toContain('molle');
    m = chauffer(m, 70);
    for (let i = 0; i < 600 && m.marche; i++) m = tic(m, 0.05);
    expect([m.forme, m.Tc]).toEqual(['fondue', 70]);
    expect(presser(m).refus).toContain('liquide');
    m = attendre(chauffer(m, 25));
    expect(m.forme).toBe('refroidie');
    expect(recommencerCire(m).formes).toEqual(['crayons']);
  });
  it('schéma : les cartes passent à la flèche suivante', () => {
    let m = cycleDepart('schema');
    for (const [id, , , c] of FLECHES) { expect(m.fleche).toBe(id); m = poserCarte(m, c); }
    expect(justes(m)).toBe(8);
  });
  it('protocole et défis', async () => {
    const j = await jouer('cycle-roches-3e');
    j.voirTout();
    j.a.agir('refroidir'); j.mesurer(); j.a.recommencer(); j.a.agir('jaillir'); j.mesurer();
    j.a.agir('eroder'); j.mesurer(); j.a.agir('enfouir'); j.mesurer(); j.a.agir('serrer'); j.mesurer(); j.a.agir('fondre'); j.mesurer();
    expect(j.r().message).toContain('Le tour est complet');
    j.a.poste('cire'); j.a.raper(); j.a.presser(); j.mesurer(); j.a.chauffer(45); j.a.attendre(); j.a.presser(); j.mesurer(); j.a.chauffer(70); j.a.attendre(); j.a.chauffer(25); j.a.attendre(); j.mesurer();
    j.a.poste('schema'); for (const [, , , c] of FLECHES) j.a.carte(c); j.a.verifier(); j.mesurer();
    expect(j.reste()).toEqual([]);
    const c = j.defi('raccourci');
    j.a.poste('voyage'); j.a.recommencer(); for (const p of ['jaillir', 'eroder', 'enfouir', 'serrer']) j.a.agir(p); j.mesurer();
    expect(c().ok).toBe(false);
    j.a.recommencer(); j.a.agir('refroidir'); j.a.agir('serrer'); j.mesurer();
    expect(c().ok).toBe(true);
    const d = j.defi('retour');
    for (const p of ['refroidir', 'soulever', 'eroder', 'enfouir', 'soulever']) j.a.agir(p); j.mesurer();
    expect(d().ok).toBe(false);
    j.a.agir('eroder'); j.mesurer();
    expect(d().ok).toBe(true);
    const s = j.defi('sans-faute');
    j.a.poste('schema'); j.a.vider(); j.a.carte('fusion'); j.a.verifier(); j.mesurer();
    expect(s().ok).toBe(false);
    j.a.vider(); for (const [, , , k] of FLECHES) j.a.carte(k); j.a.verifier(); j.mesurer();
    expect(s().ok).toBe(true);
  });
});
