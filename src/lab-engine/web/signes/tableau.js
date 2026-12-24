// Lignes du tableau de signes (ou de vérité) dessiné sur l'ardoise 3D et sur la vue 2D.
import { ecrireFacteur } from '@/lab-engine/models/signes/moteur';
import { compare, enonceDe, facteur, membreGauche, racines } from '@/lab-engine/models/signes/modele';
import { fr } from '@/lab-engine/core/atelier';

const s = (v) => (v > 0 ? '+' : v < 0 ? '−' : '0');
/** { bornes: ['−3', '2'], lignes: [{ nom, cases: [...], zeros: [...], teintes }] } ; une case non essayée vaut '?'. */
export function lignesSignes(m) {
  const e = enonceDe(m.enonce);
  const r = racines(e);
  const plantes = r.filter((v) => m.drapeaux.includes(v));
  if (plantes.length < r.length || !r.length) return null;
  const cases = Array.from({ length: r.length + 1 }, (_, i) => m.essais.find((t) => t.rang === i) ?? null);
  const lignes = [];
  if (e.genre === 'produit') {
    e.f.forEach((f) => lignes.push({ nom: ecrireFacteur(f), cases: cases.map((c) => (c ? s(facteur(f, c.x)) : '?')), zeros: r.map((v) => (facteur(f, v) === 0 ? '0' : '|')) }));
    lignes.push({ nom: 'produit', cases: cases.map((c) => (c ? s(membreGauche(e, c.x)) : '?')), zeros: r.map(() => '0') });
  }
  lignes.push({ nom: 'phrase', cases: cases.map((c) => (c ? (c.vrai ? 'vraie' : 'fausse') : '?')), zeros: r.map((v) => (compare(membreGauche(e, v), e.rel, e.c) ? 'oui' : 'non')), teintes: cases.map((c) => (c ? (c.vrai ? 'ok' : 'non') : null)) });
  return { bornes: r.map((v) => fr(v)), lignes };
}
