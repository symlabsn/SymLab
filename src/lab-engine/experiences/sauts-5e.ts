/**
 * Mathématiques 5e, chapitre A5 « Nombres décimaux relatifs ».
 * Atelier : un pion saute sur la droite des relatifs. Ajouter, soustraire (ajouter l'opposé),
 * enchaîner des sauts (somme algébrique), répéter un saut (règle des signes du produit), trouver le
 * saut manquant (équation). Positions calculées par le modèle.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { sautsDepart, texteNb, type Sauts } from '../models/sauts/modele';
import type { MesureSauts, ResultatSauts } from '../models/sauts/moteur';

type Etat = EtatSession<Sauts, ResultatSauts, MesureSauts>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureSauts => !!d);
const un = (d: MesureSauts, op: string, b: number, k?: number) => d.sauts.length === 1 && d.sauts[0].op === op && d.sauts[0].b === b && (k === undefined || d.sauts[0].k === k);

export const sauts5e: DefinitionExperience<Sauts, ResultatSauts, MesureSauts> = {
  id: 'sauts-relatifs-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'sauts-relatifs',
  modele: { id: 'sauts-relatifs', version: '1.0.0', documentation: 'docs/lab/modeles/sauts-relatifs.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A5',
  chapitreTitre: 'A5 · Nombres décimaux relatifs',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a5-nombres-decimaux-relatifs',
  titre: 'Les sauts du pion sur la droite des relatifs',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Pourquoi 2 − (−5) donne-t-il 7, et pourquoi (−3) × (−2) est-il positif ?',
  objectifs: ['Additionner deux relatifs en se déplaçant sur la droite.', 'Comprendre que soustraire, c’est ajouter l’opposé.', 'Calculer une somme algébrique.', 'Retrouver la règle des signes du produit.', 'Trouver un terme manquant (équation a + x = b).'],
  competences: ['Additionner et soustraire des relatifs', 'Calculer une somme algébrique', 'Appliquer la règle des signes', 'Résoudre a + x = b'],
  prerequis: ['Repérer un relatif sur une droite graduée (6e, A9).'],
  materiel: [
    { equipement: 'droite-sauts', quantite: 1, role: 'La droite graduée de −20 à 20.' },
    { equipement: 'pion-sauteur', quantite: 1, role: 'Le pion qui saute selon le calcul écrit.' },
  ],
  securite: [],
  hypothese: { question: '2 − (−5) est égal à…', propositions: ['−3', '7', '−7'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la droite et le pion pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['droite-sauts', 'pion-sauteur'].every((x) => s.vus.includes(x)) },
    { id: 'ajouter', titre: 'Ajouter un négatif', consigne: 'Départ 2 : ajoute −5 et enregistre.', aide: 'Ajouter un négatif fait aller vers la gauche.', fait: (s) => toutes(s).some((d) => d.depart === 2 && un(d, '+', -5)) },
    { id: 'soustraire', titre: 'Soustraire un négatif', consigne: 'Départ 2 : soustrais −5 et enregistre. Puis, toujours depuis 2, ajoute +5 et enregistre. Compare.', aide: '« Effacer les sauts » garde le départ.', fait: (s) => toutes(s).some((d) => d.depart === 2 && un(d, '−', -5)) && toutes(s).some((d) => d.depart === 2 && un(d, '+', 5)) },
    { id: 'somme', titre: 'Une somme algébrique', consigne: 'Départ −3,5 : ajoute +6, soustrais +4,5, ajoute −2. Enregistre et lis la somme algébrique.', aide: 'Chaque saut devient un terme : −3,5 + 6 − 4,5 − 2.', fait: (s) => toutes(s).some((d) => d.depart === -3.5 && d.sauts.length >= 3 && d.position === -4) },
    { id: 'signes', titre: 'La règle des signes', consigne: 'Départ 0 : répète 3 fois le saut −2 et enregistre ; puis, depuis 0, répète −3 fois le saut −2 et enregistre.', aide: 'Un nombre de sauts négatif fait sauter en sens contraire.', fait: (s) => toutes(s).some((d) => d.depart === 0 && un(d, '×', -2, 3)) && toutes(s).some((d) => d.depart === 0 && un(d, '×', -2, -3)) },
  ],
  questions: [
    { id: 'q1', question: '(+2) + (−5) = ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => -3, explication: 'Depuis 2, 5 unités vers la gauche : −3.' },
    { id: 'q2', question: '2 − (−5) = ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 7, explication: 'Soustraire −5, c’est ajouter son opposé +5 : 2 + 5 = 7.' },
    { id: 'q3', question: '(−3) × (−2) = ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 6, explication: 'Deux facteurs de même signe : le produit est positif, 3 × 2 = 6.' },
    { id: 'q4', question: 'Quel nombre x vérifie (−4) + x = 2,5 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 6.5, explication: 'x = 2,5 − (−4) = 2,5 + 4 = 6,5.' },
  ],
  conclusionAttendue: 'Ajouter un nombre positif fait avancer vers la droite, ajouter un nombre négatif vers la gauche. Soustraire un nombre, c’est ajouter son opposé : 2 − (−5) = 2 + 5 = 7. Une suite d’additions et de soustractions s’écrit comme une somme algébrique. Le produit de deux nombres de même signe est positif, celui de deux nombres de signes contraires est négatif. Pour trouver x dans a + x = b, on calcule x = b − a.',
  defis: [
    {
      id: 'equation',
      titre: 'Le saut manquant',
      enonce: 'Départ −4 : trouve le seul saut « ajouter » qui amène le pion en 2,5, puis enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.depart === -4 && x.sauts.length === 1 && x.sauts[0].op === '+' && x.position === 2.5);
        return d ? { ok: true, message: `Bravo : (−4) + ${texteNb(d.sauts[0].b)} = 2,5, donc x = 6,5.` } : { ok: false, message: 'Il faut un départ −4, un seul saut « ajouter » et une arrivée en 2,5, enregistrés.' };
      },
    },
    {
      id: 'zero',
      titre: 'Retour à zéro',
      enonce: 'Départ −7,5 : reviens exactement à 0 en deux sauts, dont une soustraction. Enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.depart === -7.5 && d.sauts.length === 2 && d.sauts.some((x) => x.op === '−') && d.position === 0) ? { ok: true, message: 'Bravo : le pion est revenu à zéro.' } : { ok: false, message: 'Il faut un départ −7,5, deux sauts dont une soustraction, et une arrivée en 0.' }),
    },
  ],
  limites: ['Droite de −20 à 20, nombres au dixième.', 'Le produit est montré comme un saut répété k fois (k entier de −5 à 5) ; le produit de deux décimaux quelconques se travaille dans le cours.', 'La distributivité se travaille dans le cours.'],
  pistesLibres: ['Compare 5 − 8 et 8 − 5.', 'Depuis 0, répète −4 fois le saut +1,5.', 'Écris une somme algébrique de quatre termes égale à 0.'],
  exercicesComplementaires: [
    { titre: 'Somme algébrique', enonce: 'Calcule −6 + 2,5 − (−3) + (−1,5).', reponse: '−6 + 2,5 + 3 − 1,5 = −2.' },
    { titre: 'Produit', enonce: 'Calcule (−2,5) × 4 et (−0,5) × (−6).', reponse: '−10 et 3.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Expression', 'Somme algébrique', 'Position'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—'];
      return [String(m.n), d.expression, d.somme, texteNb(d.position)];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => `${d.expression} = ${d.somme} = ${texteNb(d.position)}.`),
  }),
  montageInitial: () => sautsDepart(2),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
