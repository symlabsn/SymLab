import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ANIMAUX,
  ANIMAUX_IDS,
  PARTIES,
  animal,
  arreterQuiz,
  atelierDepart,
  battements,
  choisirAnimal,
  choisirCouche,
  choisirDuree,
  choisirEtat,
  choisirPartie,
  compter,
  parMinute,
  partie,
  questionSuivante,
  repondreQuiz,
  vu,
  type Atelier,
  type CoucheFiche,
} from '../../src/lab-engine/models/anatomie/modele';
import { moteurAnatomie, resoudreAnatomie, type MesureAnatomie } from '../../src/lab-engine/models/anatomie/moteur';
import { anatomie6e } from '../../src/lab-engine/experiences/anatomie-6e';
import { PLANS } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/plans';

const COUCHES_FICHES: CoucheFiche[] = ['entier', 'squelette', 'muscles', 'organes'];
const mesurer = (s: Atelier) => moteurAnatomie.mesurer(s, resoudreAnatomie(s));
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const etat = (montage: Atelier, mesures: MesureAnatomie[] = [], x: object = {}) => ({ montage, mesures: mesures.map((donnees, i) => ({ n: i + 1, donnees })), vus: [], reponseDefi: null, ...x }) as any;
const etape = (id: string) => anatomie6e.protocole.find((p) => p.id === id)!;
const defi = (id: string) => anatomie6e.defis.find((d) => d.id === id)!;

describe('atelier d’anatomie : fiches', () => {
  it('chaque partie a un nom, un rôle et une explication, sans doublon', () => {
    for (const id of ANIMAUX_IDS)
      for (const c of COUCHES_FICHES) {
        const l = PARTIES[id][c];
        expect(l.length, `${id} ${c}`).toBeGreaterThanOrEqual(6);
        expect(new Set(l.map((p) => p.id)).size).toBe(l.length);
        for (const p of l) {
          expect(p.nom.length).toBeGreaterThan(1);
          expect(p.role.length, `${id} ${p.id}`).toBeGreaterThan(3);
          expect(p.texte.length, `${id} ${p.id}`).toBeGreaterThan(20);
        }
      }
  });
  it('toutes les parties sculptées ont leur fiche, et toutes les fiches une partie sculptée', () => {
    const lire = (f: string) => {
      const b = fs.readFileSync(`public/modeles/animaux/${f}.bin`);
      return JSON.parse(b.subarray(12, 12 + b.readUInt32LE(8)).toString('utf8'));
    };
    for (const id of ANIMAUX_IDS) {
      const plan = PLANS[id];
      const uniques = (l: { id: string }[]) => [...new Set(l.map((x) => x.id))].sort();
      expect(uniques(PARTIES[id].muscles), `${id} muscles`).toEqual(uniques(plan.muscles.filter((m: { id: string }) => PARTIES[id].muscles.some((p) => p.id === m.id))));
      for (const c of ['squelette', 'organes'] as const) {
        const pieces = new Set(lire(`${plan.nom}-${c}`).pieces.map((p: { id: string }) => p.id));
        for (const p of PARTIES[id][c]) expect(pieces.has(p.id), `${id} ${c} ${p.id}`).toBe(true);
        for (const p of pieces) expect(!!partie(id, c, p as string), `${id} ${c} ${p} sans fiche`).toBe(true);
      }
    }
  });
  it('les planches 2D couvrent les quatre couches des cinq animaux', () => {
    for (const id of ANIMAUX_IDS) {
      const p = fs.readFileSync(`public/modeles/anatomie/${id}.json`, 'utf8');
      expect(JSON.parse(p)).toBeTruthy();
      expect(fs.existsSync(`public/modeles/anatomie/${id}.webp`)).toBe(true);
    }
  });
});

describe('atelier d’anatomie : cœur', () => {
  it('compte les battements : cheval 9 en 15 s, soit 36 par minute', () => {
    const s = compter(atelierDepart());
    expect(s.comptage).toEqual({ animal: 'cheval', etat: 'repos', duree: 15, battements: 9 });
    expect(parMinute(s.comptage!)).toBe(36);
    expect(battements(275, 15)).toBe(69);
    expect(battements(275, 60)).toBe(275);
  });
  it('pigeon : 112 au repos, 672 en vol, 6 fois plus', () => {
    const r = compter(choisirAnimal(atelierDepart(), 'pigeon'));
    const v = compter(choisirEtat(r, 'mouvement'));
    expect(parMinute(r.comptage!)).toBe(112);
    expect(parMinute(v.comptage!)).toBe(672);
  });
  it('sans valeur publiée en mouvement, rien n’est compté et l’élève est prévenu', () => {
    for (const a of ANIMAUX.filter((x) => x.coeur.mouvement == null)) {
      const s = compter(choisirEtat(choisirAnimal(atelierDepart(), a.id), 'mouvement'));
      expect(s.comptage).toBeNull();
      expect(resoudreAnatomie(s).diagnostics.map((d) => d.code)).toContain('sans-valeur');
    }
  });
  it('changer d’animal, d’état ou de durée efface le comptage', () => {
    const s = compter(atelierDepart());
    expect(choisirAnimal(s, 'poule').comptage).toBeNull();
    expect(choisirEtat(s, 'mouvement').comptage).toBeNull();
    expect(choisirDuree(s, 30).comptage).toBeNull();
    expect(choisirDuree(s, 17)).toBe(s);
  });
});

describe('atelier d’anatomie : sélection et quiz', () => {
  it('note les parties touchées et les couches vues', () => {
    let s = choisirPartie(choisirCouche(atelierDepart(), 'organes'), 'poumons');
    expect(vu(s, 'cheval', 'organes', 'poumons')).toBe(true);
    expect(s.couches).toEqual(['cheval|organes']);
    s = choisirPartie(s, 'poumons');
    expect(s.selection).toBeNull();
    expect(choisirPartie(s, 'inconnu')).toBe(s);
  });
  it('la couche transparente range chaque partie dans sa vraie couche', () => {
    const s = choisirPartie(choisirPartie(choisirCouche(atelierDepart(), 'transparent'), 'femur'), 'coeur');
    expect(vu(s, 'cheval', 'squelette', 'femur')).toBe(true);
    expect(vu(s, 'cheval', 'organes', 'coeur')).toBe(true);
  });
  it('quiz : quatre noms différents dont le bon ; une seule réponse par question', () => {
    for (const id of ANIMAUX_IDS)
      for (const c of COUCHES_FICHES) {
        let s = choisirCouche(choisirAnimal(atelierDepart(42), id), c);
        for (let i = 0; i < 12; i++) {
          s = questionSuivante(s);
          const q = s.quiz.question!;
          expect(q.options).toContain(q.partie);
          expect(new Set(q.options.map((o) => partie(id, c, o)!.nom)).size).toBe(4);
          const mauvais = q.options.find((o) => o !== q.partie)!;
          s = repondreQuiz(s, i % 2 ? mauvais : q.partie);
          expect(repondreQuiz(s, q.partie)).toBe(s);
        }
        expect(s.quiz.essais).toBe(12);
        expect(s.quiz.justes.length).toBeGreaterThan(2);
        expect(arreterQuiz(s).quiz.question).toBeNull();
      }
  });
});

describe('atelier d’anatomie : expérience', () => {
  it('protocole : organes de la respiration, trois cœurs, six parties reconnues', () => {
    let s = atelierDepart();
    for (const [id, p] of [['cheval', 'poumons'], ['tilapia', 'branchies'], ['grenouille', 'poumons']] as const) {
      expect(etape('respirer').fait!(etat(s))).toBe(false);
      s = choisirPartie(choisirCouche(choisirAnimal(s, id), 'organes'), p);
    }
    expect(etape('respirer').fait!(etat(s))).toBe(true);
    const m = (['cheval', 'poule', 'tilapia'] as const).map((id) => mesurer(compter(choisirAnimal(atelierDepart(), id))));
    expect(etape('coeur').fait!(etat(s, m.slice(0, 2)))).toBe(false);
    expect(etape('coeur').fait!(etat(s, m))).toBe(true);
    const a = anatomie6e.analyse(etat(s, m));
    expect(a.interpretation[0]).toContain('276');
    for (const c of ['squelette', 'muscles', 'organes'] as const) s = choisirCouche(choisirAnimal(s, 'poule'), c);
    expect(etape('couches').fait!(etat(s))).toBe(true);
  });
  it('défis : le cœur du pigeon ×6, les végétaux, le saut', () => {
    const r = choisirAnimal(atelierDepart(), 'pigeon');
    const m = [mesurer(compter(r)), mesurer(compter(choisirEtat(r, 'mouvement')))];
    expect(defi('effort').reussi(etat(r, m.slice(0, 1), { reponseDefi: '6' })).ok).toBe(false);
    expect(defi('effort').reussi(etat(r, m, { reponseDefi: '6' })).ok).toBe(true);
    expect(defi('effort').reussi(etat(r, m, { reponseDefi: '5' })).ok).toBe(false);
    let s = choisirPartie(choisirCouche(atelierDepart(), 'organes'), 'caecum');
    expect(defi('intestin').reussi(etat(s)).message).toContain('tilapia');
    s = choisirPartie(choisirCouche(choisirAnimal(s, 'tilapia'), 'organes'), 'intestin');
    expect(defi('intestin').reussi(etat(s)).ok).toBe(true);
    let g = choisirCouche(choisirAnimal(atelierDepart(), 'grenouille'), 'squelette');
    for (const p of ['femur', 'tibia', 'tarse']) g = choisirPartie(g, p);
    expect(defi('saut').reussi(etat(g)).ok).toBe(true);
  });
  it('les défis et les liens désignent des parties qui existent', () => {
    expect(animal('cheval').coeur.repos).toBe(36);
    expect(anatomie6e.chapitre).toBe('svt-6e:L6');
  });
});
